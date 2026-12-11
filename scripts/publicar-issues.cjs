const fs=require('node:fs'),path=require('node:path'),{execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..');
const gh=path.join(process.env.LOCALAPPDATA,'Programs/GitHubCLI/bin/gh.exe');
function cmd(args){return execFileSync(gh,args,{cwd:root,encoding:'utf8',windowsHide:true}).trim();}
const repo='igorxdd/medagenda-testes';
const manifesto=JSON.parse(fs.readFileSync(path.join(root,'docs/entrega-2/issues/manifesto.json'),'utf8'));
const existentes=JSON.parse(cmd(['issue','list','--repo',repo,'--state','all','--limit','500','--json','number,title,url']));
const registros=[];
for(const m of manifesto){
 const body=fs.readFileSync(path.join(root,m.bodyFile),'utf8');
 if(body.length>65000)throw Error('Corpo excede limite: '+m.bodyFile);
 let issue=existentes.find(e=>e.title===m.title);
 if(!issue){
  const url=cmd(['issue','create','--repo',repo,'--title',m.title,'--type','Bug','--assignee','igorxdd','--body-file',m.bodyFile]);
  issue={url,number:Number(url.split('/').at(-1)),title:m.title};
  existentes.push(issue);
 }
 const ver=JSON.parse(cmd(['issue','view',String(issue.number),'--repo',repo,'--json','body,title,assignees,url']));
 if(ver.body.replace(/\r\n/g,'\n').trim()!==body.trim()||!ver.assignees.some(a=>a.login==='igorxdd'))throw Error('Publicação divergente: '+issue.url);
 registros.push({...m,number:issue.number,url:issue.url,verificadoEm:new Date().toISOString()});
 fs.writeFileSync(path.join(root,'docs/entrega-2/issues-registradas.json'),JSON.stringify(registros,null,2)+'\n');
 console.log(m.ids.join(', ')+' → '+issue.url);
}
console.log('Issues conferidas: '+registros.length);
