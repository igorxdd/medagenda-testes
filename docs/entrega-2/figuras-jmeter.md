# Figuras dos relatórios do JMeter

Capturas dos dashboards reais gerados após as execuções. A origem exata de cada captura está em [origens.json](evidencias/jmeter/origens.json). Conferir a numeração global ao montar o PDF. O diagrama de estados usa Figura 1.

![Statistics da carga](evidencias/jmeter/carga-statistics.png)

Figura 2 — Statistics do teste de carga de 50 usuários: 7.118 amostras; horários livres com p95 de 6ms e agenda com p95 de 8ms, ambas sem erros. RNF03 atendido nesta execução local.

![Statistics do stress](evidencias/jmeter/stress-statistics.png)

Figura 3 — Statistics global do stress: resume toda a rodada; não substitui a tabela por degrau para determinar capacidade ou ruptura.

![Usuários ativos](evidencias/jmeter/stress-activeThreadsOverTime.png)

Figura 4 — Active Threads Over Time: perfil em degraus até 800 usuários e retorno a 50 nos três minutos finais. A legenda identifica os grupos que se somam à carga.

![Tempos ao longo do stress](evidencias/jmeter/stress-responseTimesOverTime.png)

Figura 5 — Response Times Over Time: médias por janela de 10s; o painel apresenta a maior piora nos picos e as rotas voltam a tempos menores na recuperação. Média não é p95.

![Percentis ao longo do stress](evidencias/jmeter/stress-responseTimePercentilesOverTime.png)

Figura 6 — Response Time Percentiles Over Time: percentis agregados das respostas bem-sucedidas por janela. Os picos evidenciam degradação, mas a classificação do RNF03 foi calculada separadamente para cada uma de suas duas rotas no JTL.

![Vazão do stress](evidencias/jmeter/stress-totalTPS.png)

Figura 7 — Total Transactions Per Second: crescimento da vazão, quedas durante a entrada de usuários e retorno ao patamar da carga com 50 usuários. As falhas são poucas no total e podem parecer próximas de zero na escala do gráfico.

![Códigos de resposta](evidencias/jmeter/stress-codesPerSecond.png)

Figura 8 — Response Codes Per Second: predominam respostas 200; no pico ocorreram 13 timeouts de leitura no painel. O registro exato está no JTL, mesmo quando a série é pouco visível na escala.

## Evidências ainda necessárias

- Print da árvore de carga.jmx/stress.jmx aberta na interface do JMeter.
- Print de docker stats no pico, se o grupo executar no ambiente Docker exigido pelo roteiro. O [registro local de recursos](evidencias/recursos-pico-20261211-111052.json) não é apresentado como substituto desse print.

Os JMX, JTL, relatórios HTML e CSV de recursos locais estão em jmeter/. O documento precisa registrar a diferença de ambiente e as conclusões do grupo.
