const fs=require('node:fs'),path=require('node:path');
const {chromium,firefox}=require('../.runtime/test-tools/node_modules/playwright');
const {expect}=require('../.runtime/test-tools/node_modules/@playwright/test');
const {default:AxeBuilder}=require('../.runtime/test-tools/node_modules/@axe-core/playwright');
const base=process.env.WEB_URL||'http://127.0.0.1:8080';
if(!['localhost','127.0.0.1','[::1]'].includes(new URL(base).hostname))throw Error('Somente aplicação local.');
const dir=path.join(__dirname,'../docs/entrega-2/evidencias/interface');fs.mkdirSync(dir,{recursive:true});
const registros=[],inicio=new Date();
const runDir=path.join(dir,inicio.toISOString().replaceAll(':','-').replaceAll('.','-'));fs.mkdirSync(runDir,{recursive:true});
async function entrar(page,email='ana.souza@email.dev',senha='Paciente@2026'){
 await page.goto(base+'/login');await page.getByLabel('E-mail',{exact:true}).fill(email);await page.getByLabel('Senha',{exact:true}).fill(senha);await Promise.all([page.waitForURL(base+'/'),page.getByRole('button',{name:'Entrar',exact:true}).click()]);
 await page.getByRole('button',{name:'Sair',exact:true}).waitFor();
}
async function navegar(page,rota,titulo){
 const endpoint={'/assistente':'/api/chat','/relatorios':'/api/relatorios/consultas'}[rota];
 const pronta=endpoint?page.waitForResponse(r=>new URL(r.url()).pathname===endpoint&&r.request().method()==='GET'):null;
 await page.goto(base+rota);await page.getByRole('heading',{name:titulo,exact:true}).waitFor();
 if(pronta){const resposta=await pronta;const dados=await resposta.json();if(rota==='/assistente')await expect(page.locator('.balao')).toHaveCount(dados.length);if(rota==='/relatorios')await expect(page.locator('.indicador-valor').first()).toHaveText(String(dados.total));}
}
async function foto(page,nome){await page.screenshot({path:path.join(runDir,nome),fullPage:true});fs.copyFileSync(path.join(runDir,nome),path.join(dir,nome));return 'interface/'+path.basename(runDir)+'/'+nome;}
(async()=>{
 for(const [motor,nome]of[[chromium,'Chrome for Testing'],[firefox,'Firefox']]){
  const browser=await motor.launch({headless:true});
  for(const width of [1280,390]){
   const context=await browser.newContext({viewport:{width,height:900},timezoneId:'America/Sao_Paulo',locale:'pt-BR'});const page=await context.newPage();const erros=[];page.on('pageerror',e=>erros.push(e.message));
   try{
    await page.goto(base+'/login');await page.getByLabel('E-mail',{exact:true}).waitFor();
    for(const [rota,titulo]of[['/login','Entrar']]){const ax=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();registros.push({instante:new Date().toISOString(),navegador:nome,versao:browser.version(),width,tela:rota,violacoes:ax.violations.map(v=>({id:v.id,impact:v.impact,description:v.description,helpUrl:v.helpUrl,nodes:v.nodes.map(n=>({html:n.html,target:n.target,failureSummary:n.failureSummary}))})),evidencia:await foto(page,`${nome.startsWith('Chrome')?'chrome':'firefox'}-${width}-login.png`)});}
    await entrar(page);
    for(const [rota,titulo]of[['/consultas/nova','Agendar consulta'],['/notificacoes','Notificações'],['/assistente','Assistente virtual']]){
     await navegar(page,rota,titulo);await page.locator('main').waitFor();
     const ax=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
     registros.push({instante:new Date().toISOString(),navegador:nome,versao:browser.version(),width,tela:rota,violacoes:ax.violations.map(v=>({id:v.id,impact:v.impact,description:v.description,helpUrl:v.helpUrl,nodes:v.nodes.map(n=>({html:n.html,target:n.target,failureSummary:n.failureSummary}))})),evidencia:await foto(page,`${nome.startsWith('Chrome')?'chrome':'firefox'}-${width}-${rota.split('/').pop()}.png`),errosJS:[...erros]});
    }
    if(nome==='Chrome for Testing'&&width===1280){
     for(const mensagem of ['falta de ar','FALTA DE AR','Quando é minha próxima consulta?']){
      await page.getByPlaceholder('Escreva sua pergunta…').fill(mensagem);
      const [r]=await Promise.all([page.waitForResponse(r=>r.url().endsWith('/api/chat')&&r.request().method()==='POST'),page.getByRole('button',{name:'Enviar',exact:true}).click()]);
      const resposta=await r.json();await expect(page.locator('.balao-ASSISTENTE').last()).toContainText(resposta.texto);await page.locator('.chat-mensagens').evaluate(el=>{el.style.scrollBehavior='auto';el.scrollTop=el.scrollHeight;});await page.locator('.balao-ASSISTENTE').last().scrollIntoViewIfNeeded();registros.push({instante:new Date().toISOString(),navegador:nome,width,mensagem,status:r.status(),resposta:resposta.texto});
      if(mensagem==='FALTA DE AR')registros.push({evidencia:await foto(page,'bug-urgencia-maiusculas.png')});
     }
     registros.push({evidencia:await foto(page,'bug-proxima-consulta-assistente.png')});
     await navegar(page,'/consultas','Minhas consultas');await page.getByLabel('Situação',{exact:true}).selectOption('AGENDADA');await page.getByRole('cell',{name:'Agendada',exact:true}).first().waitFor();registros.push({evidencia:await foto(page,'comparacao-proximas-consultas.png')});
     await page.getByRole('button',{name:'Sair',exact:true}).click();await page.waitForURL(base+'/login');await page.goto(base+'/consultas');await page.waitForURL(base+'/login');registros.push({id:'CT-010',situacao:'Passou',navegador:nome,teste:'Sair e tentar abrir consultas redireciona ao login.'});
     await entrar(page,'admin@medagenda.dev','Admin@2026');
     const hoje=new Date().toLocaleDateString('en-CA',{timeZone:'America/Sao_Paulo'});
     await navegar(page,'/consultas','Agenda');await page.getByLabel('Data',{exact:true}).fill(hoje);await page.getByRole('cell',{name:/Dra\. Helena Costa/}).first().waitFor();registros.push({evidencia:await foto(page,'agenda-do-dia.png')});
     await navegar(page,'/relatorios','Relatórios');await page.getByLabel('De',{exact:true}).fill(hoje);await page.getByLabel('Até',{exact:true}).fill(hoje);await Promise.all([page.waitForResponse(r=>r.url().includes('/api/relatorios/consultas?')&&r.url().includes('inicio='+hoje)&&r.url().includes('fim='+hoje)),page.getByRole('button',{name:'Aplicar',exact:true}).click()]);await expect(page.locator('.indicador-valor').first()).toHaveText('0');await page.getByText('Sem dados no período.',{exact:true}).waitFor();registros.push({evidencia:await foto(page,'bug-relatorio-mesmo-dia.png')});
    }
   }catch(e){registros.push({instante:new Date().toISOString(),navegador:nome,width,erro:e.message,situacao:'Bloqueado'});}finally{await context.close();}
  }
  await browser.close();
 }
})().catch(e=>{registros.push({erro:e.message});process.exitCode=1;}).finally(()=>{const nome='verificacao-interface-'+inicio.toISOString().replaceAll(':','-').replaceAll('.','-')+'.json';fs.writeFileSync(path.join(dir,'../'+nome),JSON.stringify({inicio:inicio.toISOString(),fim:new Date().toISOString(),via:'Navegadores de teste headless; não substitui inspeção visual nem sessão manual de teclado.',registros},null,2));console.log(JSON.stringify({arquivo:nome,telas:registros.filter(r=>r.tela).length,violacoes:registros.filter(r=>r.violacoes).map(r=>({navegador:r.navegador,width:r.width,tela:r.tela,ids:r.violacoes.map(v=>v.id)})),bloqueios:registros.filter(r=>r.erro)},null,2));});
