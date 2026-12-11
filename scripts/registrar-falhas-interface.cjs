const fs=require('node:fs'),path=require('node:path'),{execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),dir=path.join(root,'docs/entrega-2'),ev=path.join(dir,'evidencias');
const file=fs.readdirSync(ev).filter(f=>f.startsWith('verificacao-complementar-')).sort().at(-1),d=JSON.parse(fs.readFileSync(path.join(ev,file),'utf8'));
const casos=require('../tests/casos-fase2.cjs'),gh=path.join(process.env.LOCALAPPDATA,'Programs/GitHubCLI/bin/gh.exe');
function cmd(args){return execFileSync(gh,args,{cwd:root,encoding:'utf8',windowsHide:true}).trim();}
const lista=JSON.parse(cmd(['issue','list','--repo','igorxdd/medagenda-testes','--state','all','--limit','100','--json','number,title,url']));
const manifesto=JSON.parse(fs.readFileSync(path.join(dir,'issues-registradas.json'),'utf8'));
for(const [id,area,titulo,pre,passos] of [
 ['CT-110','ACESSIBILIDADE / NOTIFICAÇÕES','Falha ao fornecer nome acessível ao botão de notificações','Sessão autenticada; Chrome for Testing; largura 1280px.','1. Entrar como administrador.<br>2. Abrir Agendar consulta, Notificações e Assistente virtual.<br>3. Percorrer os controles com Tab e inspecionar o nome acessível do botão do sino.<br>4. Executar axe button-name.'],
 ['CT-115','PACIENTES / VALIDAÇÃO','Falha ao identificar erros junto aos campos do cadastro','Sessão de recepção; formulário de novo paciente. Dados fictícios.','1. Entrar como recepção.<br>2. Abrir Novo paciente.<br>3. Preencher nome AB, CPF 123 e nascimento 15/05/1995.<br>4. Enviar o formulário.<br>5. Conferir aviso geral, mensagens junto aos campos e preservação dos valores.']]){
 const r=d.resultados.find(r=>r.id===id);if(r.situacao!=='Falhou')throw Error('Falha não confirmada: '+id);
 const c=casos.find(c=>c.id===id),regs=d.registros.filter(r=>r.caso===id),title='[BUG] - ['+area+'] - '+titulo;
 let body='| Campo | Descrição |\n| --- | --- |\n'+Object.entries({ID:id,Requisito:c.requisitos.join(', '),'Título':'`['+area+'] - '+titulo+'`','Técnica':c.tecnica,'Pré-condições':pre,'Passo-a-passo':passos,'Resultado esperado':c.esperado,'Resultado obtido':id==='CT-110'?'O axe retorna button-name para .sino nas três telas; o controle não tem nome acessível.':'A API retorna 400 e os valores são preservados, mas os erros aparecem apenas no aviso geral. Nome e CPF não têm aria-invalid nem associação por aria-describedby.','Situação':'**Falhou**'}).map(([k,v])=>'| '+k+' | '+v.replaceAll('|','\\|')+' |').join('\n')+'\n\n## Evidência\n\nExecução real: '+r.inicio+' (UTC). Via interface automatizada; aplicação original preservada.\n\n';
 if(id==='CT-115'){
  const q=regs.find(r=>r.request);body+='**'+q.request.metodo+' '+q.request.url+'**\n\nRequest headers:\n```http\n'+Object.entries(q.request.headers).map(([k,v])=>k+': '+v).join('\n')+'\n```\n\nRequest body:\n```json\n'+JSON.stringify(q.request.body,null,2)+'\n```\n\nResposta HTTP '+q.status+':\n```json\n'+JSON.stringify(q.resposta,null,2)+'\n```\n\nCampos após o envio:\n```json\n'+JSON.stringify(q.campos,null,2)+'\n```\n';
 }else body+='Regra axe executada: `button-name`. Elemento: `.sino`. É um defeito da interface, sem request body associado ao nome acessível.\n\n```json\n'+JSON.stringify(regs.find(r=>r.violacoes)?.violacoes,null,2)+'\n```\n';
 body+='\nRegistro: `docs/entrega-2/evidencias/'+file+'`.\n\nCapturas:\n'+regs.filter(r=>r.evidencia).map(r=>'- `docs/entrega-2/evidencias/'+r.evidencia+'`').join('\n')+'\n';
 const bodyFile='docs/entrega-2/issues/'+id+'-interface.md';fs.writeFileSync(path.join(root,bodyFile),body);
 let issue=lista.find(i=>i.title===title);if(!issue){const url=cmd(['issue','create','--repo','igorxdd/medagenda-testes','--title',title,'--type','Bug','--assignee','igorxdd','--body-file',bodyFile]);issue={url,number:Number(url.split('/').at(-1))};}
 const conf=JSON.parse(cmd(['issue','view',String(issue.number),'--repo','igorxdd/medagenda-testes','--json','body']));if(conf.body.trim()!==body.trim())throw Error('Corpo divergente');
 if(!manifesto.some(i=>i.number===issue.number))manifesto.push({ids:[id],title,bodyFile,reproducao:file,number:issue.number,url:issue.url,verificadoEm:new Date().toISOString()});
 fs.writeFileSync(path.join(dir,'issues-registradas.json'),JSON.stringify(manifesto,null,2));console.log(issue.url);
}
