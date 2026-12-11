const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const mongoose=require('../api/node_modules/mongoose'),jwt=require('../api/node_modules/jsonwebtoken');
const {Usuario,Paciente,Consulta,Notificacao}=require('../api/src/models');
const {gerarCpf}=require('../api/src/seed');
const inicio=new Date(),resultados=[],cs=[];let p,u,m,server;
const clock=new Date();clock.setHours(10,0,0,0);const t=+clock;
const originalNow=Date.now;
(async()=>{
 await mongoose.connect('mongodb://127.0.0.1:27017/medagenda');
 p=await Paciente.create({nome:'Paciente Limites',cpf:gerarCpf(originalNow()%800000000+100000000),dataNascimento:'1995-05-15'});
 u=await Usuario.create({nome:'Paciente Limites',email:'limites.'+originalNow()+'@teste.invalid',perfil:'PACIENTE',paciente:p._id,senhaHash:'conta-sem-login-por-senha'});
 m=await Usuario.create({nome:'Médico Limites',email:'limites.med.'+originalNow()+'@teste.invalid',perfil:'MEDICO',senhaHash:'conta-sem-login-por-senha',crm:'CRM/PB 99999',especialidade:'Teste',valorConsulta:200,duracaoConsulta:30,agenda:Array.from({length:7},(_,diaSemana)=>({diaSemana,inicio:'00:00',fim:'23:59'}))});
 const token=jwt.sign({sub:String(u._id),perfil:'PACIENTE',nome:u.nome,paciente:String(p._id),iat:Math.floor(t/1000)},require('../api/src/config').JWT_SECRET,{expiresIn:'8h'});
 server=require('../api/src/app').listen(0,'127.0.0.1');await new Promise(r=>server.once('listening',r));
 for(const [id,min] of [['CT-045',120],['CT-064',1440]]){
  const start=new Date(),log=[];let situacao='Passou',erro;const ini=new Date(t+min*60000);let rota='/consultas',metodo='POST',body={medicoId:String(m._id),inicio:ini.toISOString()};
  if(id==='CT-064'){const c=await Consulta.create({paciente:p._id,medico:m._id,inicio:ini,fim:new Date(+ini+1800000),status:'AGENDADA',tipo:'PRIMEIRA',valor:200});cs.push(c._id);rota+='/'+c._id+'/cancelar';metodo='PATCH';body={motivo:'Limite exato de 24 horas'};}
  try{
   Date.now=()=>t;
   const r=await fetch('http://127.0.0.1:'+server.address().port+'/api'+rota,{method:metodo,headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify(body)});const d=await r.json();if(metodo==='POST'&&d._id)cs.push(d._id);
   log.push({hora:new Date().toISOString(),metodo,rota,headers:{'Content-Type':'application/json',Authorization:'Bearer <TOKEN_DO_PERFIL>'},entrada:body,status:r.status,resposta:d,controleDeTempo:{DateNow:clock.toISOString(),antecedenciaMinutos:min,escopo:'Processo isolado de teste; relógio do Windows inalterado'}});
   assert.equal(r.status,id==='CT-045'?201:200);assert.equal(d.status,id==='CT-045'?'AGENDADA':'CANCELADA');
  }catch(e){situacao=e instanceof assert.AssertionError?'Falhou':'Bloqueado';erro=e.message;}finally{Date.now=originalNow;}
  resultados.push({id,inicio:start.toISOString(),fim:new Date().toISOString(),via:'Integração HTTP com aplicação original em porta local efêmera; Date.now controlado no processo de teste',situacao,erro,requisicoes:log,observacao:'Limite exato de '+min+' minutos; medição com relógio controlado, não execução em tempo congelado do ambiente principal.'});console.log(id+' '+situacao);
 }
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(async()=>{
 Date.now=originalNow;if(server)await new Promise(r=>server.close(r));
 if(mongoose.connection.readyState){await Notificacao.deleteMany({consulta:{$in:cs}});await Consulta.deleteMany({_id:{$in:cs}});if(u)await Usuario.deleteOne({_id:u._id});if(m)await Usuario.deleteOne({_id:m._id});if(p)await Paciente.deleteOne({_id:p._id});await mongoose.disconnect();}
 const file='verificacao-api-'+inicio.toISOString().replaceAll(':','-').replaceAll('.','-')+'.json';fs.writeFileSync(path.join(__dirname,'../docs/entrega-2/evidencias',file),JSON.stringify({inicio:inicio.toISOString(),fim:new Date().toISOString(),ambiente:{node:process.version,api:'Instância HTTP efêmera local com relógio controlado'},resumo:Object.fromEntries(['Passou','Falhou','Bloqueado'].map(s=>[s,resultados.filter(r=>r.situacao===s).length])),resultados},null,2));console.log(file);
});
