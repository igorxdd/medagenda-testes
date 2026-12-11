const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),j=path.join(root,'jmeter');
const ler=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'');
function normalizar(v){if(Array.isArray(v))return v.map(normalizar);if(v&&typeof v==='object')return Object.fromEntries(Object.entries(v).map(([k,x])=>[k,normalizar(x)]));return typeof v==='string'&&/[ÃÂ]/.test(v)?Buffer.from(v,'latin1').toString('utf8'):v;}
const meta=normalizar(JSON.parse(ler(path.join(j,'execucoes-docker.json'))));
if(meta.estado!=='Concluído')throw Error('Aguardar conclusão dos dois ensaios Docker.');
fs.writeFileSync(path.join(j,'execucoes-docker.json'),JSON.stringify(meta,null,2));
function csv(t){const rows=[];let row=[],v='',q=false;for(let i=0;i<t.length;i++){const c=t[i];if(c==='"'){if(q&&t[i+1]==='"'){v+='"';i++;}else q=!q;}else if(c===','&&!q){row.push(v);v='';}else if(c==='\n'&&!q){row.push(v.replace(/\r$/,''));if(row.some(Boolean))rows.push(row);row=[];v='';}else v+=c;}if(v||row.length){row.push(v);rows.push(row);}const h=rows.shift();return rows.filter(r=>r.length===h.length).map(r=>Object.fromEntries(h.map((k,i)=>[k,r[i]])));}
function p95(v){v.sort((a,b)=>a-b);return v.length?v[Math.ceil(v.length*.95)-1]:null;}
function metric(rs,sec){return {amostras:rs.length,mediaMs:rs.length?rs.reduce((s,r)=>s+Number(r.elapsed),0)/rs.length:null,p95Ms:p95(rs.map(r=>Number(r.elapsed))),errosPct:rs.length?100*rs.filter(r=>r.success!=='true').length/rs.length:null,vazao:rs.length/sec};}
const cargaStats=JSON.parse(ler(path.join(j,meta.carga.relatorio,'statistics.json')));
const nomes=Object.keys(cargaStats).filter(n=>n!=='Total').sort();
const carga=nomes.map(rota=>{const r=cargaStats[rota];return {rota,amostras:r.sampleCount,mediaMs:r.meanResTime,p95Ms:r.pct2ResTime,errosPct:r.errorPct,vazao:r.throughput};});
const rows=csv(ler(path.join(j,meta.stress.arquivo))),inicio=Date.parse(meta.stress.inicioUTC);
const estagios=[[50,0,120],[100,120,240],[200,240,360],[400,360,480],[600,480,600],[800,600,720],[50,720,900]].map(([usuarios,de,ate],i)=>{
 const rs=rows.filter(r=>Number(r.timeStamp)>=inicio+de*1000&&Number(r.timeStamp)<inicio+ate*1000);
 const porRota=nomes.map(rota=>({rota,...metric(rs.filter(r=>r.label===rota),ate-de)}));const rn=porRota.filter(r=>r.rota.includes('RNF03'));
 return {fase:i===6?'Recuperação':'Degrau '+(i+1),usuarios,de,ate,porRota,rnf03:rn.length===2&&rn.every(r=>r.amostras>0&&r.p95Ms<800&&r.errosPct<1),rupturaRNF03:rn.some(r=>r.amostras>0&&(r.p95Ms>5000||r.errosPct>5)),rupturaGeral:porRota.some(r=>r.amostras>0&&(r.p95Ms>5000||r.errosPct>5))};
});
const amostras=ler(meta.stress.dockerStats).trim().split(/\r?\n/).map(x=>JSON.parse(x));
const pico=amostras.filter(r=>Date.parse(r.instanteUTC)>=inicio+600000&&Date.parse(r.instanteUTC)<inicio+720000);
function mib(s){const m=s.match(/([\d.]+)\s*(KiB|MiB|GiB|B)/);return m?Number(m[1])*({B:1/1048576,KiB:1/1024,MiB:1,GiB:1024}[m[2]]):null;}
const recursos=[...new Set(pico.map(r=>r.dados.Name))].map(nome=>{const rs=pico.filter(r=>r.dados.Name===nome);const cpu=rs.map(r=>Number(r.dados.CPUPerc.replace('%',''))),ram=rs.map(r=>mib(r.dados.MemUsage.split('/')[0]));return {nome,amostras:rs.length,cpuMedia:cpu.reduce((s,v)=>s+v,0)/cpu.length,cpuMax:Math.max(...cpu),memoriaMaxMiB:Math.max(...ram)};});
const instantePico=pico.reduce((a,b)=>!a||Number(b.dados.CPUPerc.replace('%',''))>Number(a.dados.CPUPerc.replace('%',''))?b:a,null)?.instanteUTC;
const snapshot=pico.filter(r=>r.instanteUTC===instantePico);
const analise={ambiente:meta.ambiente,carga,amostrasCarga:cargaStats.Total.sampleCount,errosCarga:cargaStats.Total.errorCount,rnf03Carga:carga.filter(r=>r.rota.includes('RNF03')).every(r=>r.p95Ms<800&&r.errosPct<1),stress:{inicioUTC:meta.stress.inicioUTC,amostras:rows.length,maxUsuarios:Math.max(...rows.map(r=>Number(r.allThreads))),estagios,capacidade:Math.max(0,...estagios.slice(0,6).filter(r=>r.rnf03).map(r=>r.usuarios)),rupturaRNF03:estagios.slice(0,6).find(r=>r.rupturaRNF03)?.usuarios||null,rupturaGeral:estagios.slice(0,6).find(r=>r.rupturaGeral)?.usuarios||null,recuperacaoAtende:estagios.at(-1).rnf03,erros:rows.filter(r=>r.success!=='true').reduce((a,r)=>{const k=r.label+' — '+r.responseCode;a[k]=(a[k]||0)+1;return a;},{})},recursos,snapshotPico:snapshot,origemRecursos:path.relative(root,meta.stress.dockerStats).replaceAll('\\','/')};
analise.cargaStamp=meta.carga.stamp;analise.cargaInicioUTC=meta.carga.inicioUTC;
analise.stress.capacidadeObservada=analise.stress.capacidade;
fs.writeFileSync(path.join(root,'docs/entrega-2/evidencias/analise-jmeter-docker.json'),JSON.stringify(analise,null,2));
console.log(JSON.stringify({carga:analise.rnf03Carga,capacidade:analise.stress.capacidade,ruptura:analise.stress.rupturaGeral,recuperacao:analise.stress.recuperacaoAtende,recursos,snapshot:instantePico},null,2));
