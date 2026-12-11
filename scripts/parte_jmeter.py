"""Parte D do relatório, baseada exclusivamente nas rodadas Docker registradas."""
from datetime import datetime, timezone, timedelta


def montar(story, root, env, p, head, table, figure, PageBreak, load):
    docs = root / 'docs/entrega-2'
    dados = load(docs / 'evidencias/analise-jmeter-docker.json')
    meta = load(root / 'jmeter/execucoes-docker.json')
    figuras = docs / 'evidencias/jmeter/docker'
    n = lambda x: '-' if x is None else f'{x:.2f}'.replace('.', ',')
    horario = lambda s: datetime.fromisoformat(s.replace('Z', '+00:00')).astimezone(timezone(timedelta(hours=-3))).strftime('%d/%m/%Y %H:%M:%S')
    rn = lambda r: 'Atende' if r['p95Ms'] is not None and r['p95Ms'] < 800 and r['errosPct'] < 1 else 'Não atende'
    stress = dados['stress']
    story.append(PageBreak())
    head('3 Testes de carga e stress com JMeter', 1)
    head('3.1 Objetivo e critérios', 2)
    p('Avaliar a API com 50 usuários e identificar capacidade, ruptura e recuperação. O RNF03 exige p95 abaixo de 800ms e erros abaixo de 1% nas requisições de horários livres e agenda do dia. Ruptura: p95 acima de 5000ms ou erros acima de 5%, por rota.')
    p('Os percentis por degrau usam todas as amostras iniciadas na janela, incluindo o ramp-up. A recuperação corresponde aos 180s finais com 50 usuários. Gerador e servidor compartilham o computador.')
    head('3.2 Ambiente e execução', 2)
    table(['Componente', 'Configuração'], [
        ['Computador', env['cpu'] + f"; {env['nucleos']} núcleos / {env['processadoresLogicos']} processadores lógicos"],
        ['Memória do computador', f"{env['memoriaFisicaBytes']/1024**3:.2f} GiB"],
        ['Sistema', env['sistema'] + '; versão ' + env['versaoWindows']],
        ['Java / JMeter', 'Temurin 21.0.11 / Apache JMeter 5.6.3'],
        ['Docker Desktop', meta['versaoDesktop']],
        ['Docker Engine / Compose', meta['versaoDocker'] + ' / ' + meta['versaoCompose']],
        ['WSL e recursos do Docker', f"WSL 2; {meta['recursosDocker']['cpus']} CPUs lógicas; {meta['recursosDocker']['memoriaBytes']/1024**3:.2f} GiB disponíveis à VM"],
        ['Aplicação', 'Node.js ' + meta['versoesAplicacao']['node'] + '; MongoDB ' + meta['versoesAplicacao']['mongo'] + '; interface Nginx. Containers do docker-compose.yml original'],
        ['Destino', 'http://127.0.0.1:3000/api; somente ambiente local'],
    ], [130, 370])
    p('A base foi restaurada com o seed antes de cada rodada. O diagnóstico com um usuário terminou sem erros. Carga iniciada em ' + horario(meta['carga']['inicioUTC']) + '; stress iniciado em ' + horario(meta['stress']['inicioUTC']) + ', horário de Brasília. Os ensaios locais anteriores permanecem arquivados e não foram misturados aos números Docker.')
    table(['Cenário', 'Usuários', 'Ramp-up', 'Duração', 'Pausas'], [
        ['Carga', '50', '30s', '300s', '1–3s'],
        ['Stress', '50, 100, 200, 400, 600, 800', '20s por grupo adicional', '120s por degrau', '1–3s'],
        ['Recuperação', '50', 'Redução aos 720s', '180s; total de 900s', '1–3s'],
    ], [75, 150, 100, 110, 65], dense=True)
    head('3.2.1 Plano e roteiro de requisições', 3)
    table(['Requisição', 'Método e rota', 'Execução'], [
        ['01 Login', 'POST /api/auth/login', 'Uma vez por usuário; extrai token'],
        ['02 Painel inicial', 'GET /api/dashboard', 'Repetido no ciclo'],
        ['03 Notificações', 'GET /api/notificacoes/contagem', 'Repetido no ciclo'],
        ['04 Médicos', 'GET /api/medicos', 'Extrai id de médico'],
        ['05 Horários livres', 'GET /api/medicos/${medicoId}/horarios?data=amanhã', 'RNF03'],
        ['06 Agenda do dia', 'GET /api/consultas?data=hoje', 'RNF03'],
    ], [115, 285, 100], dense=True)
    p('O CSV contém contas fictícias do seed. Token e médico são obtidos das respostas; datas são calculadas na execução. Asserção: HTTP 200. View Results Tree permanece desativado durante os ensaios.')
    figure(docs/'evidencias/jmeter/arvore-carga-jmeter.png', 'Figura 2 - Plano carga.jmx carregado na interface real do JMeter; exportação dos componentes Swing, com árvore expandida.', 300)
    figure(docs/'evidencias/jmeter/arvore-stress-jmeter.png', 'Figura 3 - Plano stress.jmx no JMeter: seis grupos de usuários e recuperação definida pela duração dos grupos. Exportação dos componentes Swing.', 300)

    story.append(PageBreak())
    head('3.3 Resultados', 2)
    head('3.3.1 Carga com 50 usuários', 3)
    table(['Requisição', 'Usuár.', 'Amostras', 'Média ms', 'p95 ms', 'Erros %', 'req/s', 'RNF03'], [
        [r['rota'], '50', str(r['amostras']), n(r['mediaMs']), n(r['p95Ms']), n(r['errosPct']), n(r['vazao']), rn(r) if 'RNF03' in r['rota'] else '-'] for r in dados['carga']
    ], [146, 45, 60, 57, 50, 47, 50, 45], dense=True)
    p(f"Total: {dados['amostrasCarga']} amostras; {dados['errosCarga']} erros. RNF03: {'atendido' if dados['rnf03Carga'] else 'não atendido'} nas duas rotas. A consulta de horários usa amanhã, sábado, podendo retornar lista vazia; uma massa maior pode aumentar o custo.")
    figure(figuras/'carga-statistics.png', 'Figura 4 - Statistics da rodada de carga em Docker.', 230)
    story.append(PageBreak())
    head('3.3.2 Stress por degrau e recuperação', 3)
    for rota in ['05 Horários livres (RNF03)', '06 Agenda do dia (RNF03)']:
        head(rota, 3)
        linhas = []
        for fase in stress['estagios']:
            r = next(r for r in fase['porRota'] if r['rota'] == rota)
            linhas.append([fase['fase'], str(fase['usuarios']), str(r['amostras']), n(r['mediaMs']), n(r['p95Ms']), n(r['errosPct']), n(r['vazao']), rn(r)])
        table(['Fase', 'Usuários', 'Amostras', 'Média ms', 'p95 ms', 'Erros %', 'req/s', 'RNF03'], linhas, [80, 54, 64, 65, 55, 54, 60, 68], dense=True, keep=True)
    p(f"Total do stress: {stress['amostras']} amostras; máximo de {stress['maxUsuarios']} usuários. Capacidade observada: {stress['capacidade']} usuários considerando a janela completa de cada degrau.")
    story.append(PageBreak())
    head('3.3.3 Gráficos do stress', 3)
    for nome, legenda in [
        ('stress-activeThreadsOverTime.png', 'Figura 5 - Usuários ativos: degraus e retorno a 50 usuários na recuperação.'),
        ('stress-responseTimesOverTime.png', 'Figura 6 - Tempos de resposta: evolução da latência e comportamento após reduzir a carga.'),
        ('stress-responseTimePercentilesOverTime.png', 'Figura 7 - Percentis ao longo do tempo: variação durante os degraus e a recuperação.'),
        ('stress-totalTPS.png', 'Figura 8 - Vazão ao longo do tempo: crescimento e variações conforme a carga.'),
        ('stress-codesPerSecond.png', 'Figura 9 - Códigos de resposta: sucessos e eventuais erros durante o ensaio.'),
    ]:
        figure(figuras/nome, legenda, 285)
    head('3.3.4 Docker stats no pico', 3)
    table(['Container', 'Amostras', 'CPU média %', 'CPU máxima %', 'Memória máxima MiB'], [[r['nome'].replace('medagenda-testes-', ''), str(r['amostras']), n(r['cpuMedia']), n(r['cpuMax']), n(r['memoriaMaxMiB'])] for r in dados['recursos']], [155, 65, 90, 90, 100], dense=True)
    p('Amostras do comando docker stats coletadas durante o degrau de 800 usuários, entre 600s e 720s. CPU e memória seguem os valores reportados pelo Docker; a memória corresponde ao uso mostrado pelo comando, não ao tamanho total da VM.')
    figure(figuras/'docker-stats-pico.png', 'Figura 10 - Registro real de docker stats no pico: visualização exportada da coleta, com instante e containers identificados.', 230)
    p('Arquivo bruto: ' + dados['origemRecursos'], 'small')

    story.append(PageBreak())
    head('3.4 Análise e recomendações', 2)
    pico = stress['estagios'][5]
    pior = max((r for r in pico['porRota'] if r['amostras']), key=lambda r: r['p95Ms'])
    erros = sum(stress['erros'].values())
    table(['Pergunta', 'Resultado'], [
        ['RNF03 com 50 usuários', 'Atendido.' if dados['rnf03Carga'] else 'Não atendido.'],
        ['Capacidade', f"{stress['capacidade']} usuários nas duas rotas RNF03, incluindo ramp-up."],
        ['Ruptura nas rotas RNF03', f"Observada em {stress['rupturaRNF03']} usuários." if stress['rupturaRNF03'] else 'Não atingiu 5s/5% até 800 usuários.'],
        ['Ruptura considerando todas as rotas', f"Observada em {stress['rupturaGeral']} usuários." if stress['rupturaGeral'] else 'Não atingiu 5s/5% até 800 usuários.'],
        ['Recuperação', ('Atendeu' if stress['recuperacaoAtende'] else 'Não atendeu') + ' aos limites nas duas rotas, nos 180s finais com 50 usuários; sem reinício da aplicação.'],
        ['Erros', f"{erros} amostras com erro no stress."],
        ['Rota mais lenta em 800 usuários', pior['rota'] + ': p95 de ' + n(pior['p95Ms']) + 'ms.'],
    ], [140, 360])
    agrupados = {}
    for tipo, qtd in stress['erros'].items():
        codigo = tipo.split(' — ', 1)[1]
        agrupados[codigo] = agrupados.get(codigo, 0) + qtd
    table(['Erro observado', 'Quantidade'], [[codigo, str(qtd)] for codigo, qtd in agrupados.items()], [380, 120], dense=True)
    p('Os timeouts de login são acompanhados de respostas 401 nas chamadas seguintes e 404 na busca de horários. O plano extrai token e id do médico das respostas anteriores e continua após erros; os registros são compatíveis com falhas em cascata. As taxas incluem essas ocorrências, além das chamadas autenticadas com sucesso.')
    p('A degradação deve ser avaliada por rota e degrau, considerando p95, erros, vazão e recursos dos containers. A requisição mais lenta e o consumo de CPU orientam a investigação de gargalo, mas a causa exige perfil de execução e análise das consultas ao banco.')
    p('Recomenda-se medir separadamente a rota mais lenta e o login; analisar consultas, índices, paginação e custo da autenticação. Depois das mudanças, repetir o mesmo cenário e comparar os resultados. A execução compartilhada com o gerador e a massa do seed limitam a generalização da capacidade.')
    head('3.5 Lista de conferência', 2)
    table(['Item', 'Situação'], [
        ['Ambiente e versões', 'Registrados em 3.2.'],
        ['Plano e cenário', 'JMX, CSV, tabela e árvore carregada no JMeter incluídos.'],
        ['Carga: tabela, Statistics e RNF03', 'Incluídos em 3.3.1.'],
        ['Stress: degraus, gráficos e recuperação', 'Incluídos em 3.3.2–3.3.3.'],
        ['Docker stats no pico', 'Coleta real, tabela e visualização incluídas em 3.3.4.'],
        ['Capacidade, ruptura, gargalo e erros', 'Analisados em 3.4.'],
        ['Arquivos JMX, CSV, JTL e HTML', 'Disponíveis em jmeter/; manifestos identificam as rodadas locais e Docker.'],
    ], [235, 265])
