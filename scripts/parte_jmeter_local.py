"""Parte D preservada para os ensaios locais anteriores ao Docker."""

def montar_local(story, ROOT, env, p, head, table, figure, PageBreak, load, metrics, runs, EVID):
    story.append(PageBreak())
    head('3 Testes de carga e stress com JMeter',1)
    head('3.1 Objetivo e critérios',2)
    p('Os ensaios avaliaram o backend local do MedAgenda. A carga verifica o RNF03 com 50 usuários simultâneos: p95 abaixo de 800ms e menos de 1% de erros, separadamente em horários livres e agenda do dia. O stress identifica degradação, capacidade observada, ruptura e recuperação após reduzir a carga.')
    p('Os percentis são calculados por rota, usando a janela completa de cada degrau, incluindo o ramp-up. O critério de ruptura é erro acima de 5% ou p95 acima de 5000ms.')
    head('3.2 Ambiente plano e execução',2)
    table(['Componente','Configuração registrada'],[
        ['Processador',env['cpu']+f"; {env['nucleos']} núcleos e {env['processadoresLogicos']} processadores lógicos"],
        ['Memória física',f"{env['memoriaFisicaBytes']/1024**3:.2f} GiB disponíveis ao sistema, aproximadamente 16GB instalados"],
        ['Sistema operacional',env['sistema']+'; versão '+env['versaoWindows']],
        ['Java','Temurin 21.0.11'],['JMeter','Apache JMeter 5.6.3'],
        ['Aplicação','Node.js 20.20.2, MongoDB 7.0.24, React 18 e Vite em localhost:8080'],
        ['Docker','Indisponível; execução local conforme o README.'],
        ['Destino','API local em http://127.0.0.1:3000/api; nenhuma carga contra servidor externo.'],
    ],[115,385])
    p('A base foi restaurada com o seed antes dos ensaios. O diagnóstico de um usuário por 20s terminou sem erros. Rodadas válidas de 11/12: carga de 11h03min58s a 11h08min58s; stress de 11h10min58s a 11h25min58s, horário de Brasília.')
    table(['Cenário','Usuários','Ramp-up','Duração','Pausa'],[
        ['Carga','50','30s','300s','1 a 3s antes de cada requisição'],
        ['Stress','50, 100, 200, 400, 600 e 800','20s em cada grupo adicional','900s; degraus de 120s','1 a 3s'],
        ['Recuperação','50','Redução após 720s','180s finais do stress','1 a 3s'],
    ],[78,150,90,95,87],dense=True)
    head('3.2.1 Roteiro de requisições',3)
    table(['Nome','Método e rota','Frequência'],[
        ['01 Login','POST /api/auth/login','Uma vez por usuário; token extraído da resposta'],
        ['02 Painel inicial','GET /api/dashboard','Repetido no ciclo'],
        ['03 Notificações não lidas','GET /api/notificacoes/contagem','Repetido no ciclo'],
        ['04 Médicos ativos','GET /api/medicos','Extrai um id aleatório da resposta'],
        ['05 Horários livres','GET /api/medicos/${medicoId}/horarios?data=amanhã','Repetido; rota RNF03'],
        ['06 Agenda do dia','GET /api/consultas?data=hoje','Repetido; rota RNF03'],
    ],[125,280,95],dense=True)
    p('O CSV contém somente as contas fictícias fornecidas no projeto. Os tokens são extraídos do login, as datas são calculadas e o médico vem da lista da API. Uma asserção exige HTTP 200 nas requisições. O listener View Results Tree foi mantido desativado durante as rodadas de carga e stress.')
    head('3.2.2 Degraus do stress',3)
    table(['Grupo','Threads adicionais','Atraso inicial s','Duração s','Total alvo'],[[str(i+1),str(n),str(delay),str(dur),str(total)] for i,(n,delay,dur,total) in enumerate([(50,0,900,50),(50,120,600,100),(100,240,480,200),(200,360,360,400),(200,480,240,600),(200,600,120,800)])],[60,125,105,100,110])
    p('Os grupos 2 a 6 terminam aos 720s. O grupo inicial continua até 900s para observar a recuperação com 50 usuários. O gerador e a aplicação dividiram a mesma máquina; os demais scripts de testes foram executados fora dessas rodadas.')

    story.append(PageBreak())
    head('3.3 Resultados de carga stress e recuperação',2)
    head('3.3.1 Teste de carga',3)
    table(['Requisição','Usuár.','Amostras','Média ms','p95 ms','Erros %','req/s','RNF03'],[[r['rota'],'50',str(r['amostras']),f"{r['mediaMs']:.2f}",f"{r['p95Ms']:.2f}",f"{r['errosPct']:.2f}",f"{r['vazao']:.2f}",'Atende' if 'RNF03' in r['rota'] and r['p95Ms']<800 and r['errosPct']<1 else '-'] for r in metrics['carga']],[146,45,60,57,50,47,50,45],dense=True)
    p('Foram 7118 requisições, sem erros. O RNF03 foi atendido: p95 de 6ms em horários livres e 8ms na agenda. A consulta de horários usou o sábado seguinte, com lista possivelmente vazia; uma agenda extensa pode gerar custo maior.')
    figure(EVID/'jmeter/carga-statistics.png','Figura 2 - Statistics da carga de 50 usuários: nenhum erro nas requisições.',230)
    head('3.3.2 Stress por degrau',3)
    for n,route in enumerate(['05 Horários livres (RNF03)','06 Agenda do dia (RNF03)']):
        if n == 1:
            story.append(PageBreak())
        head(route,3)
        rows=[]
        for stage in metrics['stress']['estagios']:
            r=next(x for x in stage['porRota'] if x['rota']==route)
            rows.append([stage['fase'],str(stage['usuarios']),str(r['amostras']),f"{r['mediaMs']:.2f}",str(r['p95Ms']),f"{r['errosPct']:.2f}",f"{r['vazao']:.2f}",'Atende' if r['p95Ms']<800 and r['errosPct']<1 else 'Não atende'])
        table(['Fase','Usuários','Amostras','Média ms','p95 ms','Erros %','req/s','RNF03'],rows,[80,54,64,65,55,54,60,68],dense=True,keep=True)
    p('Foram 109628 amostras no stress. Cada degrau tem 120s e a recuperação tem 180s. O maior degrau que atendeu ao RNF03 nas duas rotas foi de 400 usuários.')

    story.append(PageBreak())
    head('3.3.3 Gráficos do stress',3)
    for file,caption in [
        ('stress-activeThreadsOverTime.png','Figura 3 - Active Threads Over Time: degraus até 800 usuários e retorno a 50 na recuperação.'),
        ('stress-responseTimesOverTime.png','Figura 4 - Response Times Over Time: o painel apresenta os maiores picos; a latência cai após a redução da carga.'),
        ('stress-responseTimePercentilesOverTime.png','Figura 5 - Percentis ao longo do tempo: piora no estágio de maior carga e redução na recuperação.'),
        ('stress-totalTPS.png','Figura 6 - Total Transactions Per Second: a vazão cresce com a carga, apresenta quedas durante os aumentos e retorna ao patamar inicial.'),
        ('stress-codesPerSecond.png','Figura 7 - Response Codes Per Second: predomínio de HTTP 200, com timeouts no pico.'),
    ]:
        figure(EVID/'jmeter'/file,caption,285)
    head('3.3.4 Recursos no pico',3)
    table(['Processo','Amostras no pico','Memória máxima MiB','CPU média % de um núcleo','CPU máxima % de um núcleo'],[[r['processo'],str(r['amostrasPico']),f"{r['memoriaPicoMiB']:.2f}",f"{r['cpuMedioPorCentoUmNucleo']:.2f}",f"{r['cpuPicoPorCentoUmNucleo']:.2f}"] for r in metrics['stress']['recursos']],[70,80,110,120,120],dense=True)
    p('Monitoramento dos processos no Windows a cada 5s, com 24 amostras por processo no intervalo de 600s a 720s. CPU relativa a um núcleo. Registro: jmeter/resultados/recursos-stress-20261211-111052.csv.')

    story.append(PageBreak())
    head('3.4 Análise final e recomendações',2)
    table(['Pergunta','Conclusão sustentada pelos registros'],[
        ['RNF03 com 50 usuários','Atendido: p95 de 6ms e 8ms, sem erros nas duas rotas.'],
        ['Capacidade observada','400 usuários nas duas rotas RNF03, incluindo o ramp-up.'],
        ['Ruptura','Nas rotas RNF03, o critério de p95 > 5s ou erros > 5% não foi atingido. Na análise das demais rotas, o painel cruzou o critério de latência em 800 usuários: p95 de 8124ms.'],
        ['Erros','13 timeouts de leitura, todos no painel inicial, com SocketTimeoutException. No degrau de 800, foram 13 de 6549 amostras do painel, aproximadamente 0,20%.'],
        ['Recuperação','Atendida nas duas rotas RNF03: p95 de 7ms e 8ms considerando os 180s finais; sem reinício da aplicação.'],
        ['Hipótese de gargalo','API com maior utilização de CPU e painel mais lento. Faltam perfil de CPU/event loop, planos de consultas e medição do gerador para comprovar a causa.'],
    ],[125,375])
    p('A latência cresceu com a entrada de novos usuários e permaneceu acima do limite do RNF03 no estágio de 800. O painel foi a requisição mais afetada, com p95 de 8124ms, enquanto horários livres e agenda chegaram a 2673ms e 2267ms na janela completa desse degrau. A vazão já não cresceu na mesma proporção que o número de usuários.')
    p('No pico, a API utilizou em média 107,63% de um núcleo, contra 33,48% do MongoDB, e sua memória atingiu 255,64MiB. Esses dados sustentam investigar processamento e filas na API antes de atribuir o problema à falta de memória do banco. A hipótese permanece limitada pela ausência de perfil detalhado e pelo uso da mesma máquina como gerador e servidor.')
    p('Recomenda-se medir separadamente login e painel, examinar o custo da autenticação e do event loop e analisar as consultas do painel para avaliar índices e paginação. As mudanças devem ser comparadas com nova rodada sob o mesmo cenário.')
    p('Os resultados se limitam à configuração local e à massa do seed. Como gerador e servidor compartilharam a máquina, o próximo ensaio deve controlar os recursos, monitorar também o JMeter e usar um volume representativo de consultas.')

    head('3.5 Lista de conferência do JMeter',2)
    table(['Exigência','Situação'],[
        ['Ambiente e versões','Registrados nesta seção e em evidencias/ambiente.json.'],
        ['Plano, cenário e carga','JMX e tabela do cenário incluídos; print da árvore não incluído.'],
        ['Tabela e Statistics da carga','Incluídas em 3.3.1, com conclusão do RNF03.'],
        ['Stress, recuperação e gráficos','Rodada de 900s, tabelas e cinco gráficos incluídos.'],
        ['Recursos no pico','CSV e snapshot locais incluídos; docker stats indisponível.'],
        ['Capacidade, ruptura, recuperação, gargalo e erros','Analisados em 3.4, distinguindo medições e hipóteses.'],
        ['Pasta jmeter/ com JMX, CSV, JTL e HTML','Arquivos disponíveis localmente na pasta jmeter/.'],
        ['README para execução','Disponível em jmeter/README.md.'],
    ],[235,265])
