const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const {chromium}=require('../.runtime/test-tools/node_modules/playwright');
const root=path.join(__dirname,'..'),meta=JSON.parse(fs.readFileSync(path.join(root,'jmeter/execucoes.json'),'utf8'));
const pasta=path.join(root,'docs/entrega-2/evidencias/jmeter');fs.mkdirSync(pasta,{recursive:true});
const registros=[];
(async()=>{
 const browser=await chromium.launch({headless:true});const page=await browser.newPage({viewport:{width:1700,height:1100},locale:'pt-BR',timezoneId:'America/Sao_Paulo'});
 await page.route(/^https?:\/\//,r=>r.abort());
 for(const tipo of ['carga','stress']){
  const rel=path.join(root,`jmeter/relatorios/${tipo}-${meta[tipo].stamp}`);
  await page.goto(pathToFileURL(path.join(rel,'index.html')).href);
  await page.locator('#statisticsTable tbody tr').first().waitFor();
  const nome=`${tipo}-statistics.png`;await page.locator('#statisticsTable').locator('xpath=ancestor::div[contains(@class,"panel")][1]').screenshot({path:path.join(pasta,nome)});registros.push({arquivo:nome,origem:path.relative(root,path.join(rel,'index.html')).replaceAll('\\','/'),instante:new Date().toISOString()});
  if(tipo==='stress')for(const [html,ids]of[['OverTime.html',['responseTimesOverTime','responseTimePercentilesOverTime','activeThreadsOverTime']],['Throughput.html',['totalTPS','codesPerSecond']]]){
   await page.goto(pathToFileURL(path.join(rel,'content/pages',html)).href);
   for(const id of ids){const card=page.locator('#'+id),body=card.locator('.portlet-content');if(!await body.isVisible())await card.locator('.span-title').first().click();await card.locator('canvas.flot-base').first().waitFor({state:'visible'});await card.scrollIntoViewIfNeeded();const nome=`stress-${id}.png`;await card.screenshot({path:path.join(pasta,nome)});registros.push({arquivo:nome,origem:path.relative(root,path.join(rel,'content/pages',html)).replaceAll('\\','/')+'#'+id,instante:new Date().toISOString()});}
  }
 }
 await page.goto(pathToFileURL(path.join(root,'docs/entrega-2/figuras/estados-consulta.svg')).href);
 await page.locator('svg').screenshot({path:path.join(root,'docs/entrega-2/figuras/estados-consulta.png')});
 await browser.close();
})().catch(e=>{registros.push({erro:e.message});process.exitCode=1;}).finally(()=>{fs.writeFileSync(path.join(pasta,'origens.json'),JSON.stringify(registros,null,2));console.log(JSON.stringify(registros,null,2));});
