const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium,firefox}=require('../.runtime/test-tools/node_modules/playwright');
const {default:AxeBuilder}=require('../.runtime/test-tools/node_modules/@axe-core/playwright');
const mongoose=require('../api/node_modules/mongoose');
const {Paciente,Usuario,Consulta,Notificacao,MensagemChat}=require('../api/src/models');
const {gerarCpf}=require('../api/src/seed');
const bcrypt=require('../api/node_modules/bcryptjs');
const inicio=new Date(),resultados=[],registros=[],ids=[];
const dir=path.resolve(__dirname,'../docs/entrega-2/evidencias');
const pasta='interface/complementar-'+inicio.toISOString().replaceAll(':','-').replaceAll('.','-');
fs.mkdirSync(path.join(dir,pasta),{recursive:true});
const base='http://127.0.0.1:8080';
let medico,paciente,conta;
const data=new Date();data.setDate(data.getDate()+21);const dia=data.toLocaleDateString('en-CA',{timeZone:'America/Sao_Paulo'});
async function foto(p,n){const f=pasta+'/'+n+'.png';await p.screenshot({path:path.join(dir,f),fullPage:true});return f;}
async function acao(p,rota){await p.goto(base+rota);if(rota==='/login')await p.getByRole('heading',{name:'Entrar',exact:true}).waitFor();else await p.locator('main h1').first().waitFor();}
async function login(p,keyboard=false){await acao(p,'/login');if(keyboard){await p.keyboard.press('Tab');await p.keyboard.type('admin@medagenda.dev');await p.keyboard.press('Tab');await p.keyboard.type('Admin@2026');await p.keyboard.press('Tab');await p.keyboard.press('Enter');}else{await p.getByLabel('E-mail',{exact:true}).fill('admin@medagenda.dev');await p.getByLabel('Senha',{exact:true}).fill('Admin@2026');await p.getByRole('button',{name:'Entrar',exact:true}).click();}await p.getByRole('button',{name:'Sair',exact:true}).waitFor();}
async function registrar(id,fn){if(process.argv.length>2&&!process.argv.slice(2).includes(id))return;const start=new Date();let situacao='Passou',erro;try{await fn();}catch(e){situacao=e instanceof assert.AssertionError?'Falhou':'Bloqueado';erro=e.message;}resultados.push({id,inicio:start.toISOString(),fim:new Date().toISOString(),via:'Interface real automatizada por Playwright; ambiente local',situacao,erro,requisicoes:[],observacao:registros.filter(r=>r.caso===id).map(r=>r.resumo||r.evidencia).filter(Boolean).join('; ')});console.log(id+' '+situacao+(erro?' '+erro.slice(0,160):''));}
(async()=>{
 await mongoose.connect('mongodb://127.0.0.1:27017/medagenda');
 paciente=await Paciente.create({nome:'Paciente Compatibilidade',cpf:gerarCpf(Date.now()%800000000+100000000),dataNascimento:'1995-05-15',telefone:'(83) 99999-9999'});
 medico=await Usuario.create({nome:'Médico Compatibilidade',email:'compat.'+Date.now()+'@teste.invalid',perfil:'MEDICO',senhaHash:await bcrypt.hash('Teste@2026',10),crm:'CRM/PB 99999',especialidade:'Teste',valorConsulta:200,duracaoConsulta:30,agenda:Array.from({length:7},(_,diaSemana)=>({diaSemana,inicio:'08:00',fim:'18:00'}))});
 conta=await Usuario.create({nome:'Recepção Compatibilidade',email:'compat.rec.'+Date.now()+'@teste.invalid',perfil:'SECRETARIA',senhaHash:await bcrypt.hash('Teste@2026',10)});
 for(const [motor,id,nome] of [[chromium,'CT-112','Chrome'],[firefox,'CT-113','Firefox']]){
  await registrar(id,async()=>{
   const b=await motor.launch({headless:true});try{
    for(const width of [1280,390]){
     const ctx=await b.newContext({viewport:{width,height:900},locale:'pt-BR',timezoneId:'America/Sao_Paulo'}),p=await ctx.newPage(),erros=[];
     p.on('pageerror',e=>erros.push(e.message));
     try{
      await login(p);
      await acao(p,'/consultas/nova');
      await p.getByLabel('Paciente',{exact:true}).selectOption(String(paciente._id));
      await p.getByLabel('Médico',{exact:true}).selectOption(String(medico._id));
      await p.getByLabel('Data',{exact:true}).fill(dia);
      await p.locator('.horario').first().waitFor();await p.locator('.horario').first().click();
      const [ag]=await Promise.all([p.waitForResponse(r=>new URL(r.url()).pathname==='/api/consultas'&&r.request().method()==='POST'),p.getByRole('button',{name:'Confirmar agendamento',exact:true}).click()]);
      const consulta=await ag.json();if(consulta._id)ids.push(consulta._id);assert.equal(ag.status(),201);await p.waitForURL(/\/consultas\/[a-f0-9]+$/);
      await p.getByText('Paciente Compatibilidade',{exact:true}).first().waitFor();
      registros.push({caso:id,nome,versao:b.version(),width,instante:new Date().toISOString(),resumo:'Agendamento pela interface retornou 201 e abriu o detalhe.',evidencia:await foto(p,`${nome}-${width}-agendamento`)});
      await acao(p,'/consultas');await p.getByLabel('Data',{exact:true}).fill(dia);await p.getByLabel('Médico',{exact:true}).selectOption(String(medico._id));await p.getByRole('cell',{name:'Paciente Compatibilidade',exact:true}).first().waitFor();
      await acao(p,'/notificacoes');await p.getByLabel('Somente não lidas',{exact:false}).check();
      await acao(p,'/assistente');await p.getByPlaceholder('Escreva sua pergunta…').fill('Qual o horário de funcionamento?');
      const [chat]=await Promise.all([p.waitForResponse(r=>new URL(r.url()).pathname==='/api/chat'&&r.request().method()==='POST'),p.getByRole('button',{name:'Enviar',exact:true}).click()]);assert.equal(chat.status(),201);await p.locator('.balao-ASSISTENTE').last().waitFor();
      await acao(p,'/relatorios');await p.getByLabel('De',{exact:true}).fill(dia);const fim=new Date(data);fim.setDate(fim.getDate()+1);await p.getByLabel('Até',{exact:true}).fill(fim.toLocaleDateString('en-CA',{timeZone:'America/Sao_Paulo'}));
      await Promise.all([p.waitForResponse(r=>new URL(r.url()).pathname==='/api/relatorios/consultas'&&r.url().includes('inicio='+dia)),p.getByRole('button',{name:'Aplicar',exact:true}).click()]);
      const [pdf]=await Promise.all([p.waitForResponse(r=>new URL(r.url()).pathname==='/api/relatorios/consultas.pdf'),p.getByRole('button',{name:'Exportar PDF',exact:true}).click()]);assert.equal(pdf.status(),200);assert((pdf.headers()['content-type']||'').includes('application/pdf'));
      registros.push({caso:id,nome,width,instante:new Date().toISOString(),resumo:'Agenda filtrada; notificações filtradas; mensagem enviada; relatório filtrado e PDF exportado.',evidencia:await foto(p,`${nome}-${width}-relatorio`)});
      const geometria=await p.evaluate(()=>({viewport:innerWidth,documento:document.documentElement.scrollWidth}));registros.push({caso:id,nome,width,tela:'relatorios',geometria});assert(geometria.documento<=geometria.viewport+1,'Conteúdo ultrapassa a largura da página: '+JSON.stringify(geometria));
      assert.deepEqual(erros,[],'Erros JavaScript');
      await p.getByRole('button',{name:'Sair',exact:true}).click();await p.waitForURL(base+'/login');
     }finally{await ctx.close();await Notificacao.deleteMany({consulta:{$in:ids}});await Consulta.deleteMany({_id:{$in:ids}});}
    }
   }finally{await b.close();}
  });
 }
 const b=await chromium.launch({headless:true});try{
 const ctx=await b.newContext({viewport:{width:1280,height:900},locale:'pt-BR'}),p=await ctx.newPage();
 await registrar('CT-110',async()=>{
  await login(p,true);const problemas=[];
  for(const rota of ['/consultas/nova','/notificacoes','/assistente']){
   await acao(p,rota);const ax=await new AxeBuilder({page:p}).withRules(['button-name','link-name','label','select-name','aria-input-field-name','scrollable-region-focusable']).analyze();problemas.push(...ax.violations.map(v=>({rota,id:v.id,nodes:v.nodes.map(n=>n.target)})));
   const focos=[];for(let i=0;i<30;i++){await p.keyboard.press('Tab');focos.push(await p.evaluate(()=>({tag:document.activeElement.tagName,texto:(document.activeElement.innerText||document.activeElement.getAttribute('aria-label')||document.activeElement.id||'').slice(0,90)})));}
   registros.push({caso:'CT-110',rota,instante:new Date().toISOString(),focos,resumo:'Percurso real com Tab; login ativado por Enter.',evidencia:await foto(p,'teclado-'+rota.split('/').pop())});
  }
  registros.push({caso:'CT-110',violacoes:problemas});assert.deepEqual(problemas,[],'Violações de nomes/teclado: '+JSON.stringify(problemas));
 });
 await registrar('CT-111',async()=>{
  const problemas=[];for(const rota of ['/login','/consultas/nova','/notificacoes','/assistente']){
   if(rota==='/login'&&await p.getByRole('button',{name:'Sair',exact:true}).count()){await p.getByRole('button',{name:'Sair',exact:true}).click();await p.waitForURL(base+'/login');}
   if(rota!='/login'&&p.url().endsWith('/login'))await login(p);
   await acao(p,rota);
   for(const estado of ['normal','hover','foco']){
    const controle=p.locator('button:visible').first();if(estado==='hover')await controle.hover();if(estado==='foco')await controle.focus();
    const ax=await new AxeBuilder({page:p}).withRules(['color-contrast']).analyze();problemas.push(...ax.violations.map(v=>({rota,estado,id:v.id,nodes:v.nodes.map(n=>({target:n.target,resumo:n.failureSummary}))})));
    registros.push({caso:'CT-111',rota,estado,instante:new Date().toISOString(),violacoes:ax.violations,incompletos:ax.incomplete,resumo:'Contraste axe nos estados normal, hover e foco amostrados; não equivale a auditoria completa WCAG.'});
   }
  }assert.deepEqual(problemas,[],'Contraste insuficiente: '+JSON.stringify(problemas));
 });
 await registrar('CT-115',async()=>{
  await p.getByRole('button',{name:'Sair',exact:true}).click();await p.waitForURL(base+'/login');
  await p.getByLabel('E-mail',{exact:true}).fill(conta.email);await p.getByLabel('Senha',{exact:true}).fill('Teste@2026');await p.getByRole('button',{name:'Entrar',exact:true}).click();await p.getByRole('button',{name:'Sair',exact:true}).waitFor();
  await acao(p,'/pacientes/novo');await p.getByLabel('Nome completo',{exact:true}).fill('AB');await p.getByLabel('CPF',{exact:true}).fill('123');await p.getByLabel('Data de nascimento',{exact:true}).fill('1995-05-15');
  const [r]=await Promise.all([p.waitForResponse(r=>new URL(r.url()).pathname==='/api/pacientes'&&r.request().method()==='POST'),p.getByRole('button',{name:'Cadastrar paciente',exact:true}).click()]);assert.equal(r.status(),400);await p.getByRole('alert').waitFor();
  const campos=await p.locator('#nome,#cpf').evaluateAll(es=>es.map(e=>({id:e.id,valor:e.value,ariaInvalid:e.getAttribute('aria-invalid'),descricao:e.getAttribute('aria-describedby'),mensagemLocal:e.closest('.campo')?.innerText||''})));
  registros.push({caso:'CT-115',instante:new Date().toISOString(),request:{metodo:'POST',url:r.url(),headers:{'Content-Type':'application/json',Authorization:'Bearer <TOKEN_OMITIDO>'},body:r.request().postDataJSON()},status:r.status(),resposta:await r.json(),alerta:await p.getByRole('alert').innerText(),campos,resumo:'API recusou os dados; mensagens e associação aos campos foram inspecionadas.',evidencia:await foto(p,'erro-campos')});
  assert.equal(await p.locator('#nome').inputValue(),'AB');assert.equal(await p.locator('#cpf').inputValue(),'123');assert(campos.every(c=>c.descricao||c.ariaInvalid==='true'||/inválid|mínim|caracteres/i.test(c.mensagemLocal)),'Erros apresentados apenas no aviso geral, sem identificação junto aos campos.');
 });
 await ctx.close();}finally{await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(async()=>{
 if(mongoose.connection.readyState){await Notificacao.deleteMany({consulta:{$in:ids}});await Consulta.deleteMany({_id:{$in:ids}});if(conta){await MensagemChat.deleteMany({usuario:conta._id});await Usuario.deleteOne({_id:conta._id});}if(medico)await Usuario.deleteOne({_id:medico._id});if(paciente)await Paciente.deleteOne({_id:paciente._id});await mongoose.disconnect();}
 const arquivo='verificacao-complementar-'+inicio.toISOString().replaceAll(':','-').replaceAll('.','-')+'.json';fs.writeFileSync(path.join(dir,arquivo),JSON.stringify({inicio:inicio.toISOString(),fim:new Date().toISOString(),ambiente:{node:process.version,api:base},resultados,registros},null,2));console.log(arquivo);
});
