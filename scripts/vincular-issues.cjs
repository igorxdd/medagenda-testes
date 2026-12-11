const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),dir=path.join(root,'docs/entrega-2');
const novas=JSON.parse(fs.readFileSync(path.join(dir,'issues-registradas.json'),'utf8'));
const antigas=[1,2,3,4].map(n=>({ids:['CT-'+String(n).padStart(3,'0')],number:n,url:'https://github.com/igorxdd/medagenda-testes/issues/'+n,title:['Conta desativada entra','Recepção visualiza prontuário','Busca por CPF','Relatório de um dia'][n-1]}));
const todas=[...antigas,...novas],mapa=new Map(todas.flatMap(i=>i.ids.map(id=>[id,i])));
const e=s=>s.replaceAll('|','\\|');
fs.writeFileSync(path.join(dir,'issues-registradas.md'),'# Defeitos registrados no GitHub\n\n30 novas issues abertas em 11/12/2026, além das quatro existentes. Os 37 casos reprovados estão ligados a 34 issues; CT-052/CT-053 e CT-087/CT-088 foram agrupados. As duas falhas da verificação adicional de permissões repetem problemas do catálogo.\n\nAs novas issues mantêm o padrão de título e tabela do repositório, o tipo Bug e a atribuição a igorxdd. A evidência inclui método, URL, request headers, request body e resposta obtida, com token omitido. A massa é fictícia e sua preparação está em bloco recolhível; os dados descartáveis são removidos depois da execução.\n\n| Caso(s) | Issue | Título |\n| --- | --- | --- |\n'+todas.map(i=>`| ${i.ids.join(', ')} | [#${i.number}](${i.url}) | ${e(i.title)} |`).join('\n')+'\n');
let casos=fs.readFileSync(path.join(dir,'casos-de-teste.md'),'utf8');
casos=casos.replace(/(## (CT-\d{3})[^\n]*\n)([\s\S]*?)(?=\n## CT-|$)/g,(all,h,id,body)=>{
 const issue=mapa.get(id);
 body=body.replace(/^\| Evidência \| (.*) \|$/gm,(linha,v)=>{
  if(body.includes('| Situação | Falhou |')&&issue)return `| Evidência | [${issue.url}](${issue.url}) |`;
  const arquivo=v.match(/evidencias\/([^\s)]+)/);
  return arquivo?`| Evidência | ${arquivo[1]} |`:linha;
 });
 body=body.replace(/^\| Issue \|.*\n?/gm,'');
 return h+body.trimEnd()+'\n';
});
fs.writeFileSync(path.join(dir,'casos-de-teste.md'),casos);
let falhas=fs.readFileSync(path.join(dir,'falhas-para-triagem.md'),'utf8');
falhas=falhas.replace('Revisar duplicidades e classificação antes de abrir Issues. Não foram criadas Issues novas por este script. CT-001–CT-004 já têm referências às Issues #1–#4.','A reprodução foi revisada e as novas issues foram publicadas, preservando as Issues #1–#4. Consultar [índice de issues](issues-registradas.md).');
falhas=falhas.replace(/(## (CT-\d{3})[^\n]*\n)(?!\n- Issue:)/g,(all,h,id)=>mapa.has(id)?h+`\n- Issue: [#${mapa.get(id).number}](${mapa.get(id).url}).\n`:all);
fs.writeFileSync(path.join(dir,'falhas-para-triagem.md'),falhas);
console.log(JSON.stringify({issues:todas.length,casosReprovadosVinculados:mapa.size}));
