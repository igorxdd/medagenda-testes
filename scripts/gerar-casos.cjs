const fs = require('node:fs');
const path = require('node:path');
const casos = require('../tests/casos-fase2.cjs');
const out = path.join(__dirname, '../docs/entrega-2');
const evidencias = path.join(out,'evidencias');
const ultimo = fs.existsSync(evidencias) ? fs.readdirSync(evidencias).filter(f=>/^verificacao-(?:api|complementar)-.*\.json$/.test(f)).sort().at(-1) : null;
const mapaResultados = new Map();
if(ultimo)for(const arquivo of fs.readdirSync(evidencias).filter(f=>/^verificacao-(?:api|complementar)-.*\.json$/.test(f)).sort())for(const r of JSON.parse(fs.readFileSync(path.join(evidencias,arquivo),'utf8')).resultados)mapaResultados.set(r.id,{...r,arquivo});
if(fs.existsSync(evidencias)){
 const ui=fs.readdirSync(evidencias).filter(f=>/^verificacao-interface-.*\.json$/.test(f)).sort().at(-1);
 if(ui){const d=JSON.parse(fs.readFileSync(path.join(evidencias,ui),'utf8'));const logout=d.registros.find(r=>r.id==='CT-010');if(logout)mapaResultados.set('CT-010',{...logout,arquivo:ui,inicio:d.inicio,via:'Interface: Chrome for Testing',observacao:logout.teste});}
 const nomeMetricas=fs.existsSync(path.join(evidencias,'analise-jmeter-docker.json'))?'analise-jmeter-docker.json':'analise-jmeter.json';
 const metricas=path.join(evidencias,nomeMetricas);
 if(fs.existsSync(metricas)){const d=JSON.parse(fs.readFileSync(metricas,'utf8'));mapaResultados.set('CT-108',{id:'CT-108',arquivo:nomeMetricas,inicio:d.cargaInicioUTC||d.cargaStamp,situacao:d.rnf03Carga?'Passou':'Falhou',via:'JMeter non-GUI; '+d.ambiente,observacao:'Carga de 50 usuários por 300s: '+d.carga.filter(r=>r.rota.includes('RNF03')).map(r=>`${r.rota}: p95=${r.p95Ms}ms, erros=${r.errosPct}%`).join('; ')});if(d.stress)mapaResultados.set('CT-109',{id:'CT-109',arquivo:nomeMetricas,inicio:d.stress.inicioUTC,situacao:'Passou',via:'JMeter non-GUI: execução e medição de stress, não aprovação da aplicação',observacao:`Procedimento executado por 900s até 800 usuários. Maior degrau RNF03 aprovado: ${d.stress.capacidadeObservada}; recuperação: ${d.stress.recuperacaoAtende?'atende':'não atende'}. A aprovação deste caso indica que a medição foi registrada, não que o sistema atende a 800 usuários. Ver resultados-jmeter.md.`});}
}
const resultados = [...mapaResultados.values()];
const escape = s => String(s).replaceAll('|', '\\|').replaceAll('\n', '<br>');
const tipos = { RF: ['Login e logout','Contas de acesso','Fichas de pacientes','Médicos e horários','Agendamento pela recepção','Agendamento pelo paciente','Confirmação, falta e cancelamento','Atendimento e prontuário','Documentos PDF','Painéis por perfil','Notificações','Lembretes','Assistente virtual','Meu perfil','Relatórios'], RN: ['Administrador único e criação de contas','E-mail único','Senha forte','Contas desativadas','Validação da ficha de paciente','Dados do médico','Agenda e conflitos','Antecedência de duas horas','Limite de consultas futuras','Retorno e cobrança','Estados da consulta','Cancelamento em 24 horas','Prontuário e atestado','Condições dos documentos PDF','Notificações e lembretes','Relatório de consultas','Relatório financeiro','Assistente e urgência','Datas e moeda'], RNF: ['Códigos HTTP','Segurança e privacidade','Desempenho','Acessibilidade','Compatibilidade','Confiabilidade','Mensagens de erro'] };
const ids = Object.entries(tipos).flatMap(([prefix, nomes]) => nomes.map((descricao,i) => ({id:`${prefix}${String(i+1).padStart(2,'0')}`,descricao})));
const validos = new Set(ids.map(r=>r.id));
const usados = new Set();
for (const c of casos) {
  if (usados.has(c.id)) throw Error(`ID duplicado: ${c.id}`);
  usados.add(c.id);
  for (const r of c.requisitos) if (!validos.has(r)) throw Error(`Requisito desconhecido: ${r}`);
  if (!c.esperado || !c.passos.length || !c.precondicoes) throw Error(`Caso incompleto: ${c.id}`);
}
if (casos.length<50) throw Error('Menos de 50 casos.');
fs.writeFileSync(path.join(out,'casos-de-teste.md'), '# Casos de teste da fase 2\n\nCatálogo sujeito à revisão do grupo. Cada resultado vem de uma execução registrada; sua existência não comprova aprovação. Casos sem registro permanecem não executados. API, interface e desempenho são identificados na via e na evidência de cada caso. CT-001 a CT-004 preservam as referências existentes no BDD e nas Issues.\n\n'+casos.map(c=>{const r=resultados.find(r=>r.id===c.id);return `## ${c.id} ${c.titulo}\n\n| Campo | Conteúdo |\n| --- | --- |\n`+Object.entries({'ID':c.id,'Requisito':c.requisitos.join(', '),'Título':c.titulo,'Técnica':c.tecnica,'Pré-condições':c.precondicoes,'Passos / entrada':c.passos.map((s,i)=>`${i+1}. ${s}`).join('<br>'),'Resultado esperado':c.esperado,'Resultado obtido':r?(r.erro||r.observacao||'Asserções deste caso atendidas; consultar requisições e respostas no registro.'):'Pendente de execução ou consolidação do registro específico.','Situação':r?.situacao||'Não executado','Evidência':r?`[Registro ${c.id}](evidencias/${r.arquivo}) — ${r.inicio}`:'Pendente de execução','Via':r?(r.via||'API HTTP real ou interface, conforme a via registrada'):c.via}).map(([k,v])=>`| ${escape(k)} | ${escape(v)} |`).join('\n');}).join('\n\n')+'\n');
const cobertos=ids.filter(r=>casos.some(c=>c.requisitos.includes(r.id))).length;
fs.writeFileSync(path.join(out,'matriz-rastreabilidade.md'), '# Matriz de rastreabilidade\n\nCobertura de projeto: vincula requisitos a casos planejados. Não representa porcentagem de testes aprovados nem comprova cobertura integral de cada sub-regra. A matriz de permissões deve ser conferida também por ação e perfil.\n\n| Requisito | Descrição resumida | Casos | Cobertura de projeto |\n| --- | --- | --- | --- |\n'+ids.map(r=>{const cs=casos.filter(c=>c.requisitos.includes(r.id));return `| ${r.id} | ${r.descricao} | ${cs.map(c=>c.id).join(', ')||'—'} | ${cs.length?'Coberto por casos planejados':'Não coberto: caso ainda não projetado'} |`;}).join('\n')+`\n\nTotal: ${ids.length} requisitos; ${cobertos} vinculados a pelo menos um caso; cobertura de projeto: ${(100*cobertos/ids.length).toFixed(2)}%.\n\nQuantidade de casos: ${casos.length}. Campos de resultado e evidência devem ser atualizados a partir das execuções reais.\n`);
const situacoes=Object.fromEntries(['Passou','Falhou','Bloqueado','Não executado'].map(s=>[s,casos.filter(c=>(resultados.find(r=>r.id===c.id)?.situacao||'Não executado')===s).length]));
fs.writeFileSync(path.join(evidencias,'resumo-casos.json'),JSON.stringify({casos:casos.length,requisitos:ids.length,coberturaDeProjeto:100*cobertos/ids.length,situacoes,pendentes:casos.filter(c=>!resultados.some(r=>r.id===c.id)).map(c=>({id:c.id,titulo:c.titulo,via:c.via}))},null,2));
console.log(JSON.stringify({casos:casos.length,requisitos:ids.length,cobertos,situacoes}));
