const fs = require('node:fs');
const path = require('node:path');
const base = process.env.API_URL || 'http://127.0.0.1:3000/api';
if (!['localhost','127.0.0.1','[::1]'].includes(new URL(base).hostname)) throw Error('Execute somente contra o MedAgenda local.');
const modo = process.argv[2] || 'assistente';
const dir = path.join(__dirname, '../docs/entrega-2/evidencias');
fs.mkdirSync(dir,{recursive:true});
const inicio = new Date();
const linhas = [];
function limpar(valor) {
  if (Array.isArray(valor)) return valor.map(limpar);
  if (valor && typeof valor === 'object') return Object.fromEntries(Object.entries(valor).filter(([k])=>!['token','senha','senhaHash','novaSenha','senhaAtual'].includes(k)).map(([k,v])=>[k,limpar(v)]));
  return valor;
}
async function request(perfil, rota, method='GET', corpo) {
  const t=Date.now();
  const res=await fetch(base+rota,{method,headers:{'Content-Type':'application/json',...(perfil?{Authorization:`Bearer ${tokens[perfil]}`}:{})},...(corpo?{body:JSON.stringify(corpo)}:{}),signal:AbortSignal.timeout(15000)});
  const txt=await res.text();let dados;try{dados=JSON.parse(txt)}catch{dados=txt}
  linhas.push({instante:new Date().toISOString(),horarioBrasilia:new Date().toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo'}),perfil,metodo:method,rota,entrada:limpar(corpo),status:res.status,duracaoMs:Date.now()-t,resposta:limpar(dados)});
  return {status:res.status,dados};
}
const tokens={};
async function login(perfil,email,senha) {
  const res=await fetch(base+'/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,senha})});
  const d=await res.json();if(!res.ok||!d.token)throw Error(`Login ${perfil} falhou`);tokens[perfil]=d.token;
}
async function assistente() {
  await login('ana','ana.souza@email.dev','Paciente@2026');
  await request('ana','/consultas');
  for(const mensagem of ['estou com dor no peito','ESTOU COM DOR NO PEITO','falta de ar','FALTA DE AR','convulsão','CONVULSÃO','convulsao','sangramento','SANGRAMENTO','desmaio','DESMAIO','Quando é minha próxima consulta?','Qual medicamento posso tomar?','Qual o horário de funcionamento?','Como cancelo uma consulta?','Quais médicos atendem aqui?']) await request('ana','/chat','POST',{mensagem});
  await request('ana','/chat','POST',{mensagem:'A'.repeat(501)});
  await request('ana','/chat','POST',{mensagem:''});
}
async function relatorios() {
  await login('admin','admin@medagenda.dev','Admin@2026');
  await login('recepcao','joana.lima@medagenda.dev','Secretaria@2026');
  await login('ana','ana.souza@email.dev','Paciente@2026');
  const hoje=new Date().toLocaleDateString('en-CA',{timeZone:'America/Sao_Paulo'});
  await request('admin','/consultas?data='+hoje);
  for(const perfil of ['admin','recepcao','ana']) {
    await request(perfil,`/relatorios/consultas?inicio=${hoje}&fim=${hoje}`);
    await request(perfil,`/relatorios/financeiro?inicio=${hoje}&fim=${hoje}`);
  }
  const mes=hoje.slice(0,8)+'01';
  await request('admin',`/relatorios/consultas?inicio=${mes}&fim=${hoje}`);
  await request('admin',`/relatorios/financeiro?inicio=${mes}&fim=${hoje}`);
  await request('admin','/relatorios/consultas?inicio=2026-13-01&fim=2026-13-02');
  for(const tipo of ['consultas','financeiro']){
    const rota=`/relatorios/${tipo}.pdf?inicio=${mes}&fim=${hoje}`;
    const r=await fetch(base+rota,{headers:{Authorization:`Bearer ${tokens.admin}`}});
    if(r.ok){fs.writeFileSync(path.join(dir,`exploracao-${tipo}.pdf`),Buffer.from(await r.arrayBuffer()));linhas.push({instante:new Date().toISOString(),perfil:'admin',metodo:'GET',rota,status:r.status,arquivo:`exploracao-${tipo}.pdf`});}
    else linhas.push({instante:new Date().toISOString(),perfil:'admin',metodo:'GET',rota,status:r.status,resposta:await r.text()});
  }
}
(async()=>{
  if(modo==='assistente')await assistente();else if(modo==='relatorios')await relatorios();else throw Error('Modo inválido.');
})().catch(e=>{linhas.push({erro:e.message});process.exitCode=1;}).finally(()=>{
  const registro={modo,inicio:inicio.toISOString(),fim:new Date().toISOString(),duracaoSegundos:(Date.now()-inicio.getTime())/1000,via:'API HTTP real; execução automatizada de sondagens iniciais, não sessão humana de 45–60min.',ambiente:{node:process.version,api:base},registros:linhas};
  const nome=`exploracao-${modo}-${inicio.toISOString().replaceAll(':','-').replaceAll('.','-')}.json`;
  fs.writeFileSync(path.join(dir,nome),JSON.stringify(registro,null,2));
  console.log(JSON.stringify({arquivo:nome,registros:linhas.length,resultados:linhas.filter(x=>x.rota==='/chat').map(x=>({entrada:x.entrada,status:x.status,resposta:x.resposta?.texto})),resumos:linhas.filter(x=>x.rota?.includes('relatorios')).map(x=>({rota:x.rota,status:x.status,total:x.resposta?.total,receita:x.resposta?.receita,erro:x.resposta?.erro}))},null,2));
});
