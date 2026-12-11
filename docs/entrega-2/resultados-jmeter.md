# Resultados do JMeter

Execução local Windows, sem Docker; aplicação original preservada. Gerador e aplicação compartilham a máquina. Não generalizar os números para outra máquina, versão, base de dados ou perfil de uso. O print de docker stats permanece pendente, pois esse ambiente não tem Docker.

## Carga

50 usuários, ramp-up 30s, 300s de duração total e pausas de 1–3s. Massa restaurada antes da rodada. Login uma vez; cinco leituras por ciclo.

| Requisição | Amostras | Média ms | p95 ms | Erros % | Vazão req/s | RNF03 |
| --- | --- | --- | --- | --- | --- | --- |
| 01 Login | 50 | 74,14 | 117,00 | 0,00 | 1,72 | — |
| 02 Painel inicial | 1436 | 9,28 | 13,00 | 0,00 | 4,85 | — |
| 03 Notificações não lidas | 1420 | 3,25 | 5,00 | 0,00 | 4,82 | — |
| 04 Médicos ativos | 1416 | 3,86 | 5,00 | 0,00 | 4,85 | — |
| 05 Horários livres (RNF03) | 1403 | 4,53 | 6,00 | 0,00 | 4,83 | Atende neste ambiente |
| 06 Agenda do dia (RNF03) | 1393 | 5,20 | 8,00 | 0,00 | 4,85 | Atende neste ambiente |

Conclusão da medição: RNF03 atendido nesta rodada local. [Relatório HTML](../../jmeter/relatorios/carga-20261211-110352/index.html) e [JTL](../../jmeter/resultados/carga-20261211-110352.jtl). O diagnóstico de 20s e a rodada interrompida de aproximadamente 30s não entram nessa conclusão.

Em 11/12/2026, a consulta de horários usa amanhã (sábado), que pode retornar uma lista vazia. O roteiro permite esse cenário; ele exige menos retorno de dados que uma agenda extensa. A agenda do dia usa a data real da execução.

## Stress e recuperação

Degraus de dois minutos: 50, 100, 200, 400, 600 e 800 usuários. De 720s a 900s, somente 50 usuários. Massa restaurada antes da execução. A tabela principal inclui a entrada de usuários no início de cada degrau.

| Fase | Usuários alvo | Janela s | Rota | Amostras | Média ms | p95 ms | Erros % | Vazão req/s | RNF03 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Degrau 1 | 50 | 0–120 | 05 Horários livres (RNF03) | 530 | 5,05 | 6,00 | 0,00 | 4,42 | Atende |
| Degrau 1 | 50 | 0–120 | 06 Agenda do dia (RNF03) | 523 | 5,44 | 8,00 | 0,00 | 4,36 | Atende |
| Degrau 2 | 100 | 120–240 | 05 Horários livres (RNF03) | 1129 | 5,10 | 7,00 | 0,00 | 9,41 | Atende |
| Degrau 2 | 100 | 120–240 | 06 Agenda do dia (RNF03) | 1116 | 6,13 | 9,00 | 0,00 | 9,30 | Atende |
| Degrau 3 | 200 | 240–360 | 05 Horários livres (RNF03) | 2242 | 8,61 | 16,00 | 0,00 | 18,68 | Atende |
| Degrau 3 | 200 | 240–360 | 06 Agenda do dia (RNF03) | 2219 | 8,84 | 16,00 | 0,00 | 18,49 | Atende |
| Degrau 4 | 400 | 360–480 | 05 Horários livres (RNF03) | 4277 | 79,52 | 747,00 | 0,00 | 35,64 | Atende |
| Degrau 4 | 400 | 360–480 | 06 Agenda do dia (RNF03) | 4249 | 69,77 | 597,00 | 0,00 | 35,41 | Atende |
| Degrau 5 | 600 | 480–600 | 05 Horários livres (RNF03) | 6109 | 203,65 | 1350,00 | 0,00 | 50,91 | Não atende |
| Degrau 5 | 600 | 480–600 | 06 Agenda do dia (RNF03) | 6069 | 177,30 | 1272,00 | 0,00 | 50,58 | Não atende |
| Degrau 6 | 800 | 600–720 | 05 Horários livres (RNF03) | 6411 | 754,14 | 2673,00 | 0,00 | 53,42 | Não atende |
| Degrau 6 | 800 | 600–720 | 06 Agenda do dia (RNF03) | 6387 | 707,71 | 2267,00 | 0,00 | 53,23 | Não atende |
| Recuperação | 50 | 720–900 | 05 Horários livres (RNF03) | 904 | 9,41 | 7,00 | 0,00 | 5,02 | Atende |
| Recuperação | 50 | 720–900 | 06 Agenda do dia (RNF03) | 903 | 11,25 | 8,00 | 0,00 | 5,02 | Atende |

### Comparação com períodos estáveis

Esta tabela complementar não apaga os picos de entrada da tabela principal. Ela ajuda a distinguir filas durante login/ramp-up de comportamento sustentado com o número alvo de usuários.

| Fase | Usuários | Janela estável s | p95 horários ms | p95 agenda ms | RNF03 nas duas rotas |
| --- | --- | --- | --- | --- | --- |
| Degrau 1 | 50 | 35–120 | 6,00 | 8,00 | Atende |
| Degrau 2 | 100 | 155–240 | 7,00 | 8,00 | Atende |
| Degrau 3 | 200 | 275–360 | 9,00 | 10,00 | Atende |
| Degrau 4 | 400 | 395–480 | 21,00 | 20,00 | Atende |
| Degrau 5 | 600 | 515–600 | 220,00 | 162,00 | Atende |
| Degrau 6 | 800 | 635–720 | 1147,00 | 1116,00 | Não atende |
| Recuperação | 50 | 735–900 | 6,00 | 8,00 | Atende |

Maior degrau que atendeu o RNF03 nas duas rotas, incluindo ramp-up: **400 usuários**. Nos períodos estáveis, o maior degrau aprovado foi 600. Nas duas rotas RNF03, não houve p95 acima de 5s nem mais de 5% de erros até 800 usuários; isso não significa ausência de degradação ou de ruptura em outra rota. A recuperação atendeu novamente aos limites do RNF03. A aplicação permaneceu em execução sem reinício.

**Análise adicional de todas as requisições:** o critério de 5s/5% foi cruzado com 800 usuários nas rotas: 02 Painel inicial (p95 8124,00ms; erros 0,20%). Essa ruptura fora das rotas RNF03 é apresentada separadamente para preservar o escopo do critério principal definido no plano.

### Recursos no pico

Monitoramento de processos locais entre 600s e 720s, em amostras a cada 5s. CPU percentual relativa a um núcleo, calculada pela diferença do tempo acumulado do processo; não equivale ao percentual normalizado do computador nem a docker stats.

| Processo | Amostras no pico | Memória máxima MiB | CPU média % de um núcleo | CPU máxima % de um núcleo |
| --- | --- | --- | --- | --- |
| api | 24 | 255,64 | 107,63 | 113,99 |
| mongo | 24 | 70,50 | 33,48 | 42,01 |

[Relatório HTML de stress](../../jmeter/relatorios/stress-20261211-111052/index.html), [JTL](../../jmeter/resultados/stress-20261211-111052.jtl) e [recursos locais](../../jmeter/resultados/recursos-stress-20261211-111052.csv).

### Erros e hipótese de gargalo

13 ocorrência(s): 02 Painel inicial — Non HTTP response code: java.net.SocketTimeoutException.

No degrau de 800 usuários, o painel teve p95 de 8124,00ms, maior que os p95 de 2673,00ms e 2267,00ms das duas rotas RNF03. A piora é mais forte na entrada de novos usuários e no painel. No pico, a API usou em média 107,63% de um núcleo e o MongoDB 33,48%; a memória da API chegou a 255,64MiB. Isso sustenta a hipótese de limitação de processamento/fila na API antes de saturação de memória do banco. Não comprova a causa: faltam perfil de CPU/event loop, planos das consultas e medição do próprio gerador. Isolar login e painel em novos ensaios ajudaria a separar seus custos.

### Limites da análise

A rota mais lenta deve ser comparada por degrau, junto da vazão e dos recursos. Um teste sem ruptura não comprova ausência de gargalos. Se todos os degraus passarem, a capacidade observada é um limite inferior e novos degraus só devem ser executados distinguindo saturação do gerador de saturação da API. A base pequena, as consultas de leitura, as pausas e o compartilhamento da máquina limitam a interpretação.

Melhorias devem ser propostas com base na medição: examinar consultas e índices das rotas mais lentas, paginação e tamanho dos retornos, limites de conexão e custo do login durante os ramp-ups. Essas são hipóteses para investigação, não correções comprovadamente necessárias. O grupo não altera o código fornecido.

## Método e pendências

Carga: percentis do statistics.json do JMeter (p95=pct2ResTime). Stress: percentil por posto mais próximo sobre elapsed. A tabela principal usa a janela completa de cada degrau, incluindo o ramp-up; classificação por timeStamp de início da amostra. Análise complementar: janelas estáveis após 35s do início do degrau e 15s na recuperação, somente com allThreads igual ao alvo. Erros e p95 incluem todas as respostas; p95 de sucessos também é preservado no JSON. Vazão = amostras/duração da janela; não confundir com média de percentis.

O grupo deve inserir a árvore do plano na interface do JMeter e os gráficos reais do dashboard com legendas. A conclusão autoral precisa dizer o que os dados sustentam e o que falta medir.
