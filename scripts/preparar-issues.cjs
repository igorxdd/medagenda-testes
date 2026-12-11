const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),dir=path.join(root,'docs/entrega-2/evidencias');
const arquivo=fs.readdirSync(dir).filter(f=>/^verificacao-api-.*\.json$/.test(f)).sort().at(-1);
const rodada=JSON.parse(fs.readFileSync(path.join(dir,arquivo),'utf8'));
const casos=require('../tests/casos-fase2.cjs');
const out=path.join(root,'docs/entrega-2/issues');fs.mkdirSync(out,{recursive:true});
const grupos=[
 [[13],'USUÁRIOS / PERMISSÕES','Falha ao restringir criação de conta de paciente pela recepção'],
 [[27],'PACIENTES / CADASTRO','Falha ao validar dígitos verificadores do CPF'],
 [[29],'PACIENTES / CADASTRO','Falha ao impedir cadastro de CPF duplicado'],
 [[30],'PACIENTES / CADASTRO','Falha ao recusar data de nascimento futura'],
 [[40],'CONSULTAS / AGENDAMENTO','Falha ao recusar agendamento em data passada'],
 [[41],'CONSULTAS / AGENDA','Falha ao impedir consulta com término fora do bloco da agenda'],
 [[42],'CONSULTAS / CONFLITOS','Falha ao impedir sobreposição parcial de consultas'],
 [[44],'PORTAL / AGENDAMENTO','Falha ao exigir duas horas de antecedência'],
 [[49],'CONSULTAS / LIMITE','Falha ao contar consultas confirmadas no limite de futuras'],
 [[52,53],'CONSULTAS / RETORNO','Falha ao exigir consulta anterior realizada para autorizar retorno'],
 [[57],'ATENDIMENTO / INÍCIO','Falha ao restringir início do atendimento ao dia da consulta'],
 [[60],'CONSULTAS / ESTADOS','Falha ao impedir cancelamento de consulta realizada'],
 [[63],'PORTAL / CANCELAMENTO','Falha ao aplicar prazo mínimo de 24 horas'],
 [[66],'PRONTUÁRIO / PERMISSÕES','Falha ao impedir alteração do prontuário por outro médico'],
 [[67],'PRONTUÁRIO / ATESTADO','Falha ao recusar quantidade negativa de dias de atestado'],
 [[78],'NOTIFICAÇÕES / LEITURA','Falha ao marcar todas as notificações como lidas'],
 [[80],'NOTIFICAÇÕES / LEMBRETES','Falha ao impedir lembrete de consulta cancelada'],
 [[82],'RELATÓRIOS / CONSULTAS','Falha ao calcular a taxa de faltas conforme RN16'],
 [[83],'RELATÓRIOS / FINANCEIRO','Falha ao considerar somente consultas realizadas na receita'],
 [[85],'RELATÓRIOS / PERÍODO','Falha ao limitar o relatório financeiro a um ano'],
 [[87,88],'ASSISTENTE / URGÊNCIA','Falha ao orientar SAMU em mensagens com letras maiúsculas'],
 [[90],'ASSISTENTE / CONSULTAS','Falha ao identificar a consulta futura ativa mais próxima'],
 [[91],'RELATÓRIOS / PDF','Falha ao exibir data e hora da consulta no horário de Brasília'],
 [[93],'PERFIL / SENHA','Falha ao exigir senha forte na alteração pelo usuário'],
 [[94],'PERFIL / PERMISSÕES','Falha ao impedir médico de alterar o valor da consulta'],
 [[97],'CONSULTAS / PERMISSÕES','Falha ao impedir paciente de listar consultas de terceiros'],
 [[114],'CONSULTAS / DUPLICIDADE','Falha ao impedir dois agendamentos simultâneos no mesmo horário'],
];
const perfis={admin:'administrador',recepcao:'recepção',helena:'médica responsável (Helena)',ricardo:'outro médico (Ricardo)',teste:'paciente fictício preparado para o caso'};
const contas={admin:'admin@medagenda.dev / Admin@2026',recepcao:'joana.lima@medagenda.dev / Secretaria@2026',helena:'helena.costa@medagenda.dev / Medico@2026',ricardo:'ricardo.alves@medagenda.dev / Medico@2026'};
const limparTexto=s=>String(s).replaceAll('|','\\|').replaceAll('\n','<br>');
function obtido(r){
 const especiais={
 'CT-078':'Depois de marcar todas, o contador permaneceu em 4, embora o esperado fosse 0. Apenas dez das 14 notificações ficaram lidas.',
 'CT-082':'A API retornou taxaFaltas=0.20 (20%). O esperado era 1/3, aproximadamente 33,33%.',
 'CT-083':'A API retornou receita=800. O esperado era 200, considerando somente a consulta realizada da massa.',
 'CT-094':'A médica conseguiu alterar o próprio valorConsulta de 200 para 1 pelo endpoint de perfil.',
 'CT-114':'As duas requisições simultâneas retornaram 201 e criaram duas consultas para o mesmo horário; o esperado era uma.',
 };
 return especiais[r.id]||r.erro.replace(/;\s*\{[\s\S]*/,'.').replace(/\s+/g,' ').trim();
}
function resposta(d){
 if(Array.isArray(d))return d.map(resposta);
 if(!d||typeof d!=='object')return d;
 const privados=/^(senha|senhaHash|password|passwordHash|token|accessToken|refreshToken|authorization)$/i;
 return Object.fromEntries(Object.entries(d).filter(([k])=>!privados.test(k)).map(([k,v])=>[k,typeof v==='object'?resposta(v):v]));
}
const manifesto=[];
for(const [numeros,area,frase]of grupos){
 const ids=numeros.map(n=>'CT-'+String(n).padStart(3,'0'));
 const rs=ids.map(id=>rodada.resultados.find(r=>r.id===id));
 if(rs.some(r=>!r||r.situacao!=='Falhou'||!r.requisicoes.some(q=>q.headers)))throw Error('Reprodução recente incompleta: '+ids.join(','));
 const cs=ids.map(id=>casos.find(c=>c.id===id));
 const titulo='[BUG] - ['+area+'] - '+frase;
 const principal=rs[0].requisicoes.filter(q=>q.metodo&&q.rota!=='/auth/login');
 const perfil=principal[0]?.perfil;
 const fixtureUser=rs[0].preparacoes?.find(p=>p.modelo==='Usuario'&&p.dados.perfil==='PACIENTE')?.dados;
 let pre=cs.map(c=>c.precondicoes).join(' ');
 if(perfil==='teste')pre=pre.replace(/Token Ana/gi,'Token do paciente fictício preparado').replace(/Paciente Ana/gi,'Paciente fictício preparado');
 pre+=' Ambiente local: Windows 11, Node.js 20.20.2 e MongoDB 7.0.24; aplicação original sem alterações e sem Docker. A preparação específica está descrita abaixo.';
 let passos=[
  'Preparar a massa fictícia descrita nas pré-condições e na seção de preparação abaixo.',
  contas[perfil]?`Autenticar como ${perfis[perfil]}, usando a conta fictícia \`${contas[perfil]}\`.`:`Autenticar como o paciente da ficha preparada${fixtureUser?` (nesta rodada, \`${fixtureUser.email}\`, senha fictícia \`Teste@2026\`)`:''}.`,
  'Configurar Authorization → Bearer Token com o token do perfil indicado; os exemplos omitem o valor do token.',
 ];
 if(ids.includes('CT-080'))passos.push('Preparar uma consulta CANCELADA nas próximas 24 horas, com lembreteEnviado=false, e executar um ciclo de lembretes. Na reprodução de integração, foi chamada a função enviarLembretes() com o MongoDB real; na aplicação, aguardar o ciclo periódico.');
 if(ids.includes('CT-114'))passos.push('Enviar as duas requisições de agendamento simultaneamente para o mesmo paciente, médico e início; não enviá-las sequencialmente.');
 else for(const q of principal)passos.push(`Enviar \`${q.metodo} http://localhost:3000/api${q.rota}\`, com os headers e o body apresentados na evidência.`);
 passos.push('Conferir o status e os campos retornados e comparar com o resultado esperado.');
 passos.push('Para repetir automaticamente com uma nova massa, executar `./.runtime/node.exe tests/verificar-api.cjs '+numeros.join(' ')+'`. Os IDs devem ser obtidos da nova rodada, pois a massa descartável é removida ao final.');
 const rows=[['ID',ids.join(', ')],['Requisito',[...new Set(cs.flatMap(c=>c.requisitos))].join(', ')],['Título','`['+area+'] - '+frase+'`'],['Técnica',[...new Set(cs.map(c=>c.tecnica))].join('; ')+'.'],['Pré-condições',pre],['Passo-a-passo',passos.map((p,i)=>`${i+1}. ${p}`).join('<br>')],['Resultado esperado',cs.map(c=>c.esperado).filter((v,i,a)=>a.indexOf(v)===i).join(' ')],['Resultado obtido',rs.map(r=>obtido(r)).filter((v,i,a)=>a.indexOf(v)===i).join(' ')],['Situação','**Falhou**']];
 let body='| Campo | Descrição |\n| --- | --- |\n'+rows.map(([k,v])=>'| '+k+' | '+limparTexto(v)+' |').join('\n')+'\n\n## Evidência\n\nReprodução em '+new Date(rs[0].inicio).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo'})+' (Brasília). Headers configurados são mostrados com o token omitido; os dados são fictícios.\n\n';
 for(const r of rs){
  if(rs.length>1)body+='### '+r.id+'\n\n';
  for(const q of r.requisicoes){
   if(q.rota==='/auth/login')continue;
   if(q.metodo){
    let entrada=q.entrada;
    if(q.metodo==='POST'&&q.rota==='/usuarios'&&entrada&&!entrada.senha)entrada={...entrada,senha:'Teste@2026'};
    if(q.rota==='/perfil/senha'&&q.metodo==='PUT')entrada={senhaAtual:'Teste@2026',novaSenha:'123'};
    body+='**'+q.metodo+' http://localhost:3000/api'+q.rota+'**\n\n**Request headers**\n\n```http\n'+Object.entries(q.headers||{}).map(([k,v])=>k+': '+v).join('\n')+'\n```\n\n**Request body**\n\n'+(entrada==null?'Sem corpo de requisição.\n\n':'```json\n'+JSON.stringify(entrada,null,2)+'\n```\n\n');
    body+='**Resposta obtida**\n\nHTTP **'+q.status+'**'+(q.contentType?' — '+q.contentType:'')+'\n\n';
    if(q.resposta!==undefined)body+='```json\n'+JSON.stringify(resposta(q.resposta),null,2)+'\n```\n\n';
   }else if(q.acao)body+='**'+q.acao+'**\n\n'+(q.texto?'```text\n'+q.texto+'\n```\n\n':'Quantidade processada: '+q.processadas+'.\n\n');
  }
 }
 body+='<details>\n<summary>Preparação da massa fictícia usada nesta reprodução</summary>\n\nA preparação abaixo foi feita diretamente no MongoDB pelo script de teste; não representa requisições HTTP. Os IDs e datas são os da rodada registrada e devem ser recalculados ao repetir. Hashes e tokens foram omitidos.\n\n';
 for(const r of rs)if(r.preparacoes?.length)body+='```json\n'+JSON.stringify(r.preparacoes,null,2)+'\n```\n\n';
 body+='</details>\n';
 if(/eyJ[A-Za-z0-9_-]+\./.test(body)||/\$2[aby]\$/.test(body))throw Error('Segredo de sessão/hash encontrado no corpo.');
 const filename=ids[0]+'-'+area.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-')+'.md';
 fs.writeFileSync(path.join(out,filename),body);
 manifesto.push({ids,title:titulo,bodyFile:path.relative(root,path.join(out,filename)).replaceAll('\\','/'),reproducao:arquivo});
}
fs.writeFileSync(path.join(out,'manifesto.json'),JSON.stringify(manifesto,null,2));
console.log(JSON.stringify({issuesPreparadas:manifesto.length,casosAgrupados:manifesto.reduce((s,m)=>s+m.ids.length,0),reproducao:arquivo,titulos:manifesto.map(m=>m.title)},null,2));
