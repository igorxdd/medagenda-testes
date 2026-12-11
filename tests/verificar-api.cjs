const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const mongoose=require('../api/node_modules/mongoose');
const bcrypt=require('../api/node_modules/bcryptjs');
const {Usuario,Paciente,Consulta,Notificacao,MensagemChat}=require('../api/src/models');
const {gerarCpf}=require('../api/src/seed');
const catalogo=require('./casos-fase2.cjs');
const base=process.env.API_URL||'http://127.0.0.1:3000/api';
const mongo=process.env.MONGO_URL||'mongodb://127.0.0.1:27017/medagenda';
if(!['127.0.0.1','localhost','[::1]'].includes(new URL(base).hostname)||!/^mongodb:\/\/(127\.0\.0\.1|localhost)(:|\/)/.test(mongo))throw Error('Somente ambiente local.');
const inicio=new Date(),resultados=[],tarefas=[],tokens={};let log=[],preparacoes=[],atuais,contador=0;
const MIN=60000,DIA=86400000;
function iso(d){return new Date(d).toLocaleDateString('en-CA',{timeZone:'America/Sao_Paulo'});}
function data(offset,h=14,m=0){const d=new Date();d.setDate(d.getDate()+offset);d.setHours(h,m,0,0);return d;}
function diaUtil(offset=60){const d=data(offset);while(d.getDay()!==1)d.setDate(d.getDate()+1);return d;}
function clean(o){if(Array.isArray(o))return o.map(clean);if(o&&typeof o==='object')return Object.fromEntries(Object.entries(o).filter(([k])=>!['token','senha','senhaHash','novaSenha','senhaAtual'].includes(k)).map(([k,v])=>[k,clean(v)]));return o;}
function track(model,doc,origem='Preparação direta no MongoDB'){atuais[model.modelName].add(String(doc._id));if(origem!=='Resposta da API')preparacoes.push({origem,modelo:model.modelName,dados:clean(JSON.parse(JSON.stringify(doc)))});return doc;}
async function req(perfil,rota,method='GET',body){const t=Date.now();const r=await fetch(base+rota,{method,headers:{'content-type':'application/json',...(perfil?{Authorization:'Bearer '+(tokens[perfil]||perfil)}:{})},...(body!==undefined?{body:JSON.stringify(body)}:{}),signal:AbortSignal.timeout(15000)});const texto=await r.text();let d;try{d=JSON.parse(texto)}catch{d=texto;}log.push({hora:new Date().toISOString(),perfil:tokens[perfil]?perfil:perfil?'token de teste':'sem token',metodo:method,rota,headers:{'Content-Type':'application/json',...(perfil?{Authorization:'Bearer <TOKEN_DO_PERFIL>'}:{})},entrada:clean(body),status:r.status,resposta:clean(d),ms:Date.now()-t});if(method==='POST'&&r.status===201&&d?._id){const model={'/pacientes':Paciente,'/usuarios':Usuario,'/consultas':Consulta}[rota];if(model)track(model,d,'Resposta da API');}return {status:r.status,dados:d};}
function status(r,n){assert.equal(r.status,n,`HTTP ${r.status}; esperado ${n}; ${JSON.stringify(clean(r.dados)).slice(0,240)}`);return r.dados;}
async function login(perfil,email,senha){const r=await req(null,'/auth/login','POST',{email,senha});const d=status(r,200);assert(d.token);tokens[perfil]=d.token;return d;}
function adicionar(n,fn,via='API HTTP'){tarefas.push({id:`CT-${String(n).padStart(3,'0')}`,fn,via});}
async function reqPdf(perfil,rota,id){
 const r=await fetch(base+rota,{headers:{Authorization:'Bearer '+tokens[perfil]},signal:AbortSignal.timeout(15000)}),buffer=Buffer.from(await r.arrayBuffer());
 const pasta=path.join(__dirname,'../docs/entrega-2/evidencias/pdfs-'+inicio.toISOString().replaceAll(':','-').replaceAll('.','-'));fs.mkdirSync(pasta,{recursive:true});
 const arquivo=r.ok?path.join(pasta,id+'.pdf'):null;if(arquivo)fs.writeFileSync(arquivo,buffer);
 log.push({hora:new Date().toISOString(),perfil,metodo:'GET',rota,headers:{Authorization:'Bearer <TOKEN_DO_PERFIL>'},status:r.status,contentType:r.headers.get('content-type'),bytes:buffer.length,arquivo:arquivo?path.relative(path.join(__dirname,'../docs/entrega-2'),arquivo).replaceAll('\\','/'):null,...(!r.ok?{resposta:buffer.toString('utf8')}:{})});
 return {status:r.status,dados:r.ok?{}:buffer.toString('utf8'),buffer,contentType:r.headers.get('content-type')};
}
async function textoPdf(buffer){
 const tools=path.join(__dirname,'../.runtime/test-tools/node_modules');
 Object.assign(globalThis,require(path.join(tools,'@napi-rs/canvas')));
 const {getDocument}=await import(require('node:url').pathToFileURL(path.join(tools,'pdfjs-dist/legacy/build/pdf.mjs')).href);
 const doc=await getDocument({data:new Uint8Array(buffer),disableFontFace:true,useSystemFonts:false,standardFontDataUrl:path.join(tools,'pdfjs-dist/standard_fonts').replaceAll('\\','/')+'/'}).promise;
 let texto='';for(let i=1;i<=doc.numPages;i++){const t=await(await doc.getPage(i)).getTextContent();texto+=t.items.map(x=>x.str).join(' ')+' ';}return texto.replace(/\s+/g,' ');
}
function payload(over={}){return {nome:'Paciente Fase Dois',cpf:gerarCpf(700000000+(Date.now()%90000000)+(++contador)),dataNascimento:'1995-05-15',telefone:'(83) 99999-9999',...over};}
async function paciente(over={}){return track(Paciente,await Paciente.create(payload(over)));}
async function contaPaciente(){const p=await paciente();const u=track(Usuario,await Usuario.create({nome:'Paciente Teste Fase Dois',email:`fase2.${Date.now()}.${++contador}@teste.invalid`,perfil:'PACIENTE',paciente:p._id,senhaHash:await bcrypt.hash('Teste@2026',10)}));await login('teste',u.email,'Teste@2026');return {p,u};}
async function consulta(over={}){const p=over.paciente||((await paciente())._id);const ini=over.inicio||diaUtil();return track(Consulta,await Consulta.create({paciente:p,medico:helena._id,inicio:ini,fim:new Date(+ini+30*MIN),status:'AGENDADA',tipo:'PRIMEIRA',valor:200,convenio:'Particular',...over}));}
async function medico(over={}){return track(Usuario,await Usuario.create({nome:'Médico Teste Fase Dois',email:`medico.${Date.now()}.${++contador}@teste.invalid`,perfil:'MEDICO',senhaHash:await bcrypt.hash('Teste@2026',10),crm:'CRM/PB 99999',especialidade:'Teste',valorConsulta:200,duracaoConsulta:30,agenda:Array.from({length:7},(_,diaSemana)=>({diaSemana,inicio:'00:00',fim:'23:59'})),...over}));}
function usuario(over={}){return {nome:'Recepção Teste',email:`conta.${Date.now()}.${++contador}@teste.invalid`,senha:'Teste@2026',perfil:'SECRETARIA',...over};}
async function agendar(p,m,ini,extra={},perfil='recepcao'){return req(perfil,'/consultas','POST',{pacienteId:String(p._id||p),medicoId:String(m._id||m),inicio:new Date(ini).toISOString(),...extra});}
let helena,ricardo;
adicionar(1,async()=>{const d=status(await req(null,'/auth/login','POST',{email:'pedro.santos@medagenda.dev',senha:'Secretaria@2026'}),401);assert(!d.token);});
adicionar(2,async()=>{const c=await consulta({status:'REALIZADA',prontuario:{diagnostico:'Dado clínico fictício'}});const d=status(await req('recepcao','/consultas/'+c._id),200);assert(!d.prontuario,'Prontuário retornado à recepção');});
adicionar(3,async()=>{const p=await paciente();const d=status(await req('recepcao','/pacientes?busca='+p.cpf.replace(/\D/g,'')),200);assert(d.some(x=>x._id===String(p._id)),'Ficha não encontrada pelo CPF sem pontuação');});
adicionar(4,async()=>{const d=diaUtil(90),c=await consulta({inicio:d});const r=status(await req('admin',`/relatorios/consultas?inicio=${iso(d)}&fim=${iso(d)}`),200);assert(r.consultas.some(x=>x._id===String(c._id)),'Consulta no dia final foi excluída');});
adicionar(5,async()=>{const d=await login('admin','admin@medagenda.dev','Admin@2026');assert.equal(d.usuario.perfil,'ADMIN');assert(!d.usuario.senhaHash);});
adicionar(6,async()=>status(await req(null,'/auth/login','POST',{email:'admin@medagenda.dev',senha:'errada'}),401));
adicionar(7,async()=>status(await req(null,'/auth/login','POST',{email:'',senha:''}),400));
adicionar(8,async()=>status(await req(null,'/perfil'),401));
adicionar(9,async()=>{const jwt=require('../api/node_modules/jsonwebtoken');const {JWT_SECRET}=require('../api/src/config');const t=jwt.sign({sub:String(helena._id),perfil:'MEDICO',nome:helena.nome,exp:Math.floor(Date.now()/1000)-1},JWT_SECRET);status(await req(t,'/perfil'),401);});
adicionar(11,async()=>status(await req('admin','/usuarios','POST',usuario()),201));
adicionar(12,async()=>status(await req('admin','/usuarios','POST',usuario({perfil:'ADMIN'})),400));
adicionar(13,async()=>{const p=await paciente();status(await req('recepcao','/usuarios','POST',usuario({perfil:'PACIENTE',pacienteId:String(p._id)})),403);});
adicionar(14,async()=>{const {p}=await contaPaciente();status(await req('admin','/usuarios','POST',usuario({perfil:'PACIENTE',pacienteId:String(p._id)})),409);});
adicionar(15,async()=>status(await req('admin','/usuarios','POST',usuario({email:'ADMIN@MEDAGENDA.DEV'})),409));
for(const [id,senha,code] of [[16,'Abcd123',400],[17,'Abcd1234',201],[18,'abcd1234',400],[19,'ABCD1234',400],[20,'Abcdefgh',400]])adicionar(id,async()=>status(await req('admin','/usuarios','POST',usuario({senha})),code));
adicionar(21,async()=>{const {u}=await contaPaciente();status(await req('admin',`/usuarios/${u._id}/senha`,'POST',{novaSenha:'123'}),400);});
adicionar(22,async()=>{const p=status(await req('admin','/perfil'),200);status(await req('admin',`/usuarios/${p._id}/ativo`,'PATCH',{ativo:false}),422);assert.equal(status(await req('admin','/perfil'),200).ativo,true);});
for(const [id,n]of[[23,2],[24,3],[25,120],[26,121]])adicionar(id,async()=>status(await req('recepcao','/pacientes','POST',payload({nome:'A'.repeat(n)})),[3,120].includes(n)?201:400));
adicionar(27,async()=>status(await req('recepcao','/pacientes','POST',payload({cpf:'123.456.789-00'})),400));
adicionar(28,async()=>status(await req('recepcao','/pacientes','POST',payload()),201));
adicionar(29,async()=>{const p=await paciente();status(await req('recepcao','/pacientes','POST',payload({cpf:p.cpf})),409);});
adicionar(30,async()=>status(await req('recepcao','/pacientes','POST',payload({dataNascimento:iso(data(1))})),400));
adicionar(31,async()=>status(await req('recepcao','/pacientes','POST',payload({dataNascimento:iso(new Date())})),201));
adicionar(32,async()=>{const d=payload();delete d.dataNascimento;status(await req('recepcao','/pacientes','POST',d),400);});
adicionar(33,async()=>status(await req('recepcao','/pacientes','POST',payload({telefone:'telefone inválido'})),400));
adicionar(34,async()=>assert.equal(status(await req('recepcao','/pacientes','POST',payload()),201).convenio,'Particular'));
for(const [id,over]of[[35,{valorConsulta:0}],[36,{duracaoConsulta:25}],[37,{crm:'CRM 12345'}]])adicionar(id,async()=>status(await req('admin','/usuarios','POST',usuario({perfil:'MEDICO',crm:'CRM/PB 99999',especialidade:'Teste',valorConsulta:200,duracaoConsulta:30,agenda:[{diaSemana:1,inicio:'08:00',fim:'18:00'}],...over})),400));
adicionar(38,async()=>{const m=await medico({ativo:false});const d=status(await req('ana','/medicos'),200);assert(!d.some(x=>x._id===String(m._id)));});
adicionar(39,async()=>assert.deepEqual(status(await req('ana',`/medicos/${ricardo._id}/horarios?data=${iso(diaUtil())}`),200).horarios,[]));
adicionar(40,async()=>{const p=await paciente();status(await agendar(p,helena,diaUtil(-60)),422);});
adicionar(41,async()=>{const p=await paciente(),d=diaUtil();d.setHours(17,45,0,0);status(await agendar(p,helena,d),422);});
adicionar(42,async()=>{const c=await consulta();const p=await paciente();status(await agendar(p,helena,new Date(+c.inicio+15*MIN)),409);});
adicionar(43,async()=>{const c=await consulta({status:'CANCELADA'});assert(status(await req('ana',`/medicos/${helena._id}/horarios?data=${iso(c.inicio)}`),200).horarios.includes(c.inicio.toISOString()));});
// Limites exatos de tempo são projetados no catálogo; aqui executamos os vizinhos sem congelar o relógio do servidor.
for(const [id,min,code]of[[44,119,422],[46,121,201]])adicionar(id,async()=>{const {p}=await contaPaciente(),m=await medico();status(await agendar(p,m,new Date(Date.now()+min*MIN),{},'teste'),code);});
adicionar(47,async()=>{const p=await paciente(),m=await medico();status(await agendar(p,m,new Date(Date.now()+60*MIN)),201);});
for(const [id,estados,code]of[[48,['AGENDADA','CONFIRMADA'],201],[49,['AGENDADA','AGENDADA','CONFIRMADA'],422]])adicionar(id,async()=>{const p=await paciente();for(let i=0;i<estados.length;i++)await consulta({paciente:p._id,status:estados[i],inicio:diaUtil(80+i*7)});status(await agendar(p,helena,diaUtil(60)),code);});
for(const [id,estado,dias,code]of[[50,'REALIZADA',30,201],[51,'REALIZADA',31,422],[52,'FALTOU',10,422],[53,'CANCELADA',10,422]])adicionar(id,async()=>{const p=await paciente(),ini=diaUtil();await consulta({paciente:p._id,status:estado,inicio:new Date(+ini-dias*DIA)});const d=status(await agendar(p,helena,ini,{tipo:'RETORNO'}),code);if(code===201)assert.equal(d.valor,0);});
adicionar(54,async()=>{const p=await paciente();assert.equal(status(await agendar(p,helena,diaUtil()),201).valor,200);});
for(const [id,estado,acao,perfil,code,novo]of[[55,'AGENDADA','confirmar','recepcao',200,'CONFIRMADA'],[56,'CONFIRMADA','iniciar','helena',200,'EM_ATENDIMENTO'],[57,'CONFIRMADA','iniciar','helena',422,'CONFIRMADA'],[58,'EM_ATENDIMENTO','finalizar','helena',422,'EM_ATENDIMENTO'],[59,'EM_ATENDIMENTO','finalizar','helena',200,'REALIZADA'],[60,'REALIZADA','cancelar','recepcao',422,'REALIZADA'],[61,'CANCELADA','confirmar','recepcao',422,'CANCELADA'],[62,'CONFIRMADA','falta','recepcao',422,'CONFIRMADA']])adicionar(id,async()=>{const c=await consulta({status:estado,...(id===56?{inicio:new Date()}:{}),...(id===59?{prontuario:{diagnostico:'Teste'}}:{})});status(await req(perfil,`/consultas/${c._id}/${acao}`,'PATCH',{motivo:'Teste'}),code);assert.equal((await Consulta.findById(c._id)).status,novo);});
for(const [id,min,code]of[[63,1439,422],[65,1441,200]])adicionar(id,async()=>{const {p}=await contaPaciente(),c=await consulta({paciente:p._id,inicio:new Date(Date.now()+min*MIN)});status(await req('teste',`/consultas/${c._id}/cancelar`,'PATCH',{motivo:'Teste de prazo'}),code);});
adicionar(66,async()=>{const c=await consulta({status:'EM_ATENDIMENTO'});status(await req('ricardo',`/consultas/${c._id}/prontuario`,'PUT',{diagnostico:'Teste',atestadoDias:0}),403);});
for(const [id,n]of[[67,-1],[68,0],[69,1],[70,14],[71,15],[72,16]])adicionar(id,async()=>{const c=await consulta({status:'EM_ATENDIMENTO'});const d=status(await req('helena',`/consultas/${c._id}/prontuario`,'PUT',{diagnostico:'Teste',atestadoDias:n}),n<0||n>15?400:200);if(n>=0&&n<=15)assert.equal(d.prontuario.atestadoDias,n);});
adicionar(77,async()=>{const c=await consulta({status:'REALIZADA',prontuario:{diagnostico:'Teste',prescricao:[{medicamento:'Medicamento fictício',posologia:'Uso de teste'}]}});status(await req('recepcao',`/consultas/${c._id}/receita.pdf`),403);});
adicionar(78,async()=>{const {u}=await contaPaciente();for(let i=0;i<14;i++)track(Notificacao,await Notificacao.create({usuario:u._id,lida:false,titulo:'Teste'}));status(await req('teste','/notificacoes/lidas','PATCH'),200);assert.equal(status(await req('teste','/notificacoes/contagem'),200).naoLidas,0);});
adicionar(79,async()=>{const {u}=await contaPaciente(),n=track(Notificacao,await Notificacao.create({usuario:u._id,lida:false,titulo:'Teste'}));for(let i=0;i<2;i++){status(await req('teste',`/notificacoes/${n._id}/lida`,'PATCH'),200);assert.equal(status(await req('teste','/notificacoes/contagem'),200).naoLidas,0);}});
adicionar(82,async()=>{const d=diaUtil(180);for(const status of ['REALIZADA','REALIZADA','FALTOU','CANCELADA','AGENDADA'])await consulta({inicio:d,status});const r=status(await req('admin',`/relatorios/consultas?inicio=${iso(d)}&fim=${iso(new Date(+d+DIA))}`),200);assert.equal(r.total,5);assert.equal(r.taxaFaltas,1/3);assert.equal(r.taxaCancelamento,1/5);});
adicionar(83,async()=>{const d=diaUtil(190);for(const [estado,valor]of[['REALIZADA',200],['CANCELADA',350],['AGENDADA',250]])await consulta({inicio:d,status:estado,valor});const r=status(await req('admin',`/relatorios/financeiro?inicio=${iso(d)}&fim=${iso(new Date(+d+DIA))}`),200);assert.equal(r.receita,200);assert.equal(r.atendimentos,1);assert.equal(r.ticketMedio,200);});
adicionar(84,async()=>{const d=diaUtil(240),r=status(await req('admin',`/relatorios/financeiro?inicio=${iso(d)}&fim=${iso(new Date(+d+DIA))}`),200);assert.equal(r.receita,0);assert.equal(r.atendimentos,0);assert.equal(r.ticketMedio,0);});
adicionar(85,async()=>status(await req('admin','/relatorios/financeiro?inicio=2025-01-01&fim=2026-01-02'),400));
for(const [id,m]of[[86,'estou com dor no peito'],[87,'ESTOU COM DOR NO PEITO'],[88,'CONVULSÃO']])adicionar(id,async()=>{const {u}=await contaPaciente();const r=status(await req('teste','/chat','POST',{mensagem:m}),201);assert(/SAMU/i.test(r.texto)&&/192/.test(r.texto),'Resposta não orienta SAMU 192');});
adicionar(89,async()=>{await contaPaciente();const r=status(await req('teste','/chat','POST',{mensagem:'qual medicamento posso tomar?'}),201);assert(/não posso/i.test(r.texto));});
adicionar(90,async()=>{const {p}=await contaPaciente();await consulta({paciente:p._id,inicio:diaUtil(60)});await consulta({paciente:p._id,inicio:diaUtil(67)});const c=await consulta({paciente:p._id,inicio:diaUtil(74)});const r=status(await req('teste','/chat','POST',{mensagem:'Quando é minha próxima consulta?'}),201);const maisDistante=c.inicio.toLocaleDateString('pt-BR',{timeZone:'America/Sao_Paulo'});assert(!r.texto.includes(maisDistante),'Resposta aponta a consulta mais distante');});
adicionar(92,async()=>{await contaPaciente();status(await req('teste','/perfil/senha','PUT',{senhaAtual:'errada',novaSenha:'Nova@2026'}),400);});
adicionar(93,async()=>{await contaPaciente();status(await req('teste','/perfil/senha','PUT',{senhaAtual:'Teste@2026',novaSenha:'123'}),400);});
adicionar(94,async()=>{const valor=(await Usuario.findById(helena._id)).valorConsulta;try{await req('helena','/perfil','PUT',{valorConsulta:1});assert.equal((await Usuario.findById(helena._id)).valorConsulta,valor,'Médico conseguiu alterar seu preço');}finally{await Usuario.updateOne({_id:helena._id},{$set:{valorConsulta:valor}});}});
adicionar(95,async()=>{await contaPaciente();status(await req('teste','/perfil','PUT',{nome:'Nome Alterado Teste',telefone:'(83) 98888-7777'}),200);const r=status(await req('teste','/perfil'),200);assert.equal(r.nome,'Nome Alterado Teste');assert.equal(r.telefone,'(83) 98888-7777');assert.equal(r.perfil,'PACIENTE');});
adicionar(96,async()=>{for(const p of ['admin','recepcao','helena','ana']){const r=status(await req(p,'/dashboard'),200);assert(r.perfil);if(p!=='admin')assert(!Object.hasOwn(r,'receitaMes'));}});
adicionar(97,async()=>{const {p}=await contaPaciente(),c=await consulta();const r=await req('teste','/consultas?pacienteId='+c.paciente);if(r.status!==403)assert(!status(r,200).length,'Consultas de outro paciente retornadas');});
adicionar(98,async()=>status(await req('helena','/usuarios'),403));
adicionar(99,async()=>status(await req('ana','/pacientes','POST',payload()),403));
adicionar(100,async()=>{const p=await paciente();status(await agendar(p,helena,diaUtil(),{},'helena'),403);});
adicionar(101,async()=>{const {p}=await contaPaciente(),c=await consulta({paciente:p._id});status(await req('teste',`/consultas/${c._id}/confirmar`,'PATCH'),403);});
adicionar(102,async()=>{const c=await consulta({status:'CONFIRMADA'});status(await req('recepcao',`/consultas/${c._id}/iniciar`,'PATCH'),403);});
adicionar(103,async()=>{for(const p of ['ana','helena','recepcao'])status(await req(p,'/relatorios/financeiro?inicio=2026-01-01&fim=2026-01-02'),403);});
adicionar(104,async()=>status(await req('ana','/relatorios/consultas?inicio=2026-01-01&fim=2026-01-02'),403));
adicionar(105,async()=>status(await req('admin','/consultas/identificador-invalido'),404));
adicionar(106,async()=>{for(const [p,r]of[['admin','/perfil'],['admin','/usuarios'],['ana','/perfil']]){const d=status(await req(p,r),200);assert(!/senhaHash|\$2[aby]\$/.test(JSON.stringify(d)));}});
adicionar(107,async()=>{const d=JSON.parse(Buffer.from(tokens.ana.split('.')[1],'base64url').toString());assert.equal(d.exp-d.iat,28800);});
adicionar(114,async()=>{const p=await paciente(),d=diaUtil(120);const rs=await Promise.all([agendar(p,helena,d),agendar(p,helena,d)]);const n=await Consulta.countDocuments({paciente:p._id,medico:helena._id,inicio:d});assert.equal(n,1,`${n} consultas criadas por submissão concorrente`);});
adicionar(116,async()=>{const p=await paciente(),d=diaUtil();await consulta({paciente:p._id,inicio:new Date(+d-31*DIA),status:'FALTOU'});status(await agendar(p,helena,d,{tipo:'RETORNO'}),422);});
adicionar(117,async()=>{const p=await paciente(),d=diaUtil();await consulta({paciente:p._id,medico:ricardo._id,inicio:new Date(+d-10*DIA),status:'REALIZADA'});status(await agendar(p,helena,d,{tipo:'RETORNO'}),422);});
adicionar(73,async()=>{const {p}=await contaPaciente(),c=await consulta({paciente:p._id});const r=await reqPdf('teste',`/consultas/${c._id}/comprovante.pdf`,'CT-073');status(r,200);assert(r.contentType.includes('application/pdf'));const txt=await textoPdf(r.buffer);assert(txt.includes('Clínica MedAgenda'));assert(txt.includes(p.nome));assert(txt.includes('Comprovante de agendamento'));});
adicionar(74,async()=>{const {p}=await contaPaciente(),c=await consulta({paciente:p._id,status:'CONFIRMADA'});status(await reqPdf('teste',`/consultas/${c._id}/receita.pdf`,'CT-074'),422);});
adicionar(75,async()=>{const {p}=await contaPaciente(),c=await consulta({paciente:p._id,status:'REALIZADA',prontuario:{diagnostico:'Teste',prescricao:[{medicamento:'Medicamento Ficticio',posologia:'Somente teste de documento'}]}});const r=await reqPdf('teste',`/consultas/${c._id}/receita.pdf`,'CT-075');status(r,200);const txt=await textoPdf(r.buffer);for(const valor of [p.nome,'Medicamento Ficticio','Somente teste de documento',helena.nome,helena.crm])assert(txt.includes(valor),'Campo ausente no PDF: '+valor);});
adicionar(76,async()=>{const {p}=await contaPaciente(),c=await consulta({paciente:p._id,status:'REALIZADA',prontuario:{diagnostico:'Teste',atestadoDias:2}});const r=await reqPdf('teste',`/consultas/${c._id}/atestado.pdf`,'CT-076');status(r,200);const txt=await textoPdf(r.buffer);for(const valor of [p.nome,'2 dia(s)',helena.nome,helena.crm])assert(txt.includes(valor),'Campo ausente no PDF: '+valor);});
adicionar(80,async()=>{const {p,u}=await contaPaciente(),c=await consulta({paciente:p._id,status:'CANCELADA',inicio:new Date(Date.now()+6*60*MIN),lembreteEnviado:false});await req('teste','/notificacoes');const n=await require('../api/src/services/notificacoes').enviarLembretes();log.push({hora:new Date().toISOString(),acao:'Execução real de enviarLembretes(), com MongoDB local',processadas:n});const depois=status(await req('teste','/notificacoes'),200);assert(!depois.some(x=>x.consulta===String(c._id)),'Consulta cancelada recebeu lembrete');},'Integração do agendador com MongoDB e consulta HTTP');
adicionar(81,async()=>{const {p}=await contaPaciente(),c=await consulta({paciente:p._id,status:'CONFIRMADA',inicio:new Date(Date.now()+6*60*MIN),lembreteEnviado:false});const {enviarLembretes}=require('../api/src/services/notificacoes');for(let i=0;i<2;i++)log.push({hora:new Date().toISOString(),acao:'Execução real de enviarLembretes()',processadas:await enviarLembretes()});const depois=status(await req('teste','/notificacoes'),200);assert.equal(depois.filter(x=>x.consulta===String(c._id)).length,1);assert.equal((await Consulta.findById(c._id)).lembreteEnviado,true);},'Integração do agendador com MongoDB e consulta HTTP');
adicionar(91,async()=>{const d=diaUtil(200);d.setHours(9,0,0,0);const c=await consulta({inicio:d});const r=await reqPdf('admin',`/relatorios/consultas.pdf?inicio=${iso(d)}&fim=${iso(new Date(+d+DIA))}`,'CT-091');status(r,200);const txt=await textoPdf(r.buffer);log.push({hora:new Date().toISOString(),acao:'Texto extraído do PDF real',texto:txt});const esperada=d.toLocaleDateString('pt-BR',{timeZone:'America/Sao_Paulo'})+' 09:00';assert(txt.includes(esperada),'PDF não contém data/hora esperada em Brasília: '+esperada);});
async function limparMassa(){const cs=[...atuais.Consulta],us=[...atuais.Usuario];await Notificacao.deleteMany({$or:[{_id:{$in:[...atuais.Notificacao]}},{consulta:{$in:cs}},{usuario:{$in:us}}]});await MensagemChat.deleteMany({usuario:{$in:us}});await Consulta.deleteMany({_id:{$in:cs}});await Usuario.deleteMany({_id:{$in:us}});await Paciente.deleteMany({_id:{$in:[...atuais.Paciente]}});}
(async()=>{
 await mongoose.connect(mongo);helena=await Usuario.findOne({email:'helena.costa@medagenda.dev'});ricardo=await Usuario.findOne({email:'ricardo.alves@medagenda.dev'});if(!helena||!ricardo)throw Error('Seed não encontrado.');
 for(const [p,e,s]of[['admin','admin@medagenda.dev','Admin@2026'],['recepcao','joana.lima@medagenda.dev','Secretaria@2026'],['helena','helena.costa@medagenda.dev','Medico@2026'],['ricardo','ricardo.alves@medagenda.dev','Medico@2026'],['ana','ana.souza@email.dev','Paciente@2026']])await login(p,e,s);
 const selecionados=new Set(process.argv.slice(2).flatMap(x=>x.split(',')).map(x=>x.startsWith('CT-')?x:`CT-${String(x).padStart(3,'0')}`));
 for(const t of tarefas.filter(t=>!selecionados.size||selecionados.has(t.id))){log=[];preparacoes=[];atuais=Object.fromEntries(['Usuario','Paciente','Consulta','Notificacao','MensagemChat'].map(n=>[n,new Set()]));const start=new Date();let situacao='Passou',erro;try{await t.fn();}catch(e){situacao=e instanceof assert.AssertionError?'Falhou':'Bloqueado';erro=e.message;}finally{try{await limparMassa();}catch(e){situacao='Bloqueado';erro='Limpeza falhou: '+e.message;}}
 resultados.push({id:t.id,titulo:catalogo.find(c=>c.id===t.id)?.titulo,inicio:start.toISOString(),fim:new Date().toISOString(),via:t.via,situacao,erro,preparacoes,requisicoes:log});console.log(`${t.id} ${situacao}${erro?' '+erro.slice(0,180):''}`);
 }
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(async()=>{
 const dir=path.join(__dirname,'../docs/entrega-2/evidencias');fs.mkdirSync(dir,{recursive:true});
 const nome=`verificacao-api-${inicio.toISOString().replaceAll(':','-').replaceAll('.','-')}.json`;
 const resumo=Object.fromEntries(['Passou','Falhou','Bloqueado'].map(s=>[s,resultados.filter(r=>r.situacao===s).length]));
 fs.writeFileSync(path.join(dir,nome),JSON.stringify({inicio:inicio.toISOString(),fim:new Date().toISOString(),ambiente:{node:process.version,api:base,mongo},resumo,resultados},null,2));
 console.log(JSON.stringify({arquivo:nome,resumo}));await mongoose.disconnect();
});
