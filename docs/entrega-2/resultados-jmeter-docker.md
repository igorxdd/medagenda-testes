# JMeter em Docker — rodada final

Carga em Docker: 7062 amostras, 0 erros; RNF03 atendido. Stress: 102932 amostras, até 800 usuários; capacidade RNF03 de 400; recuperação atendida.

Ambiente: Docker Desktop 4.102.0 (247973); Engine 29.10.1; Compose 5.8.1; WSL 2; 12 CPUs lógicas e 7.70 GiB disponibilizados ao Docker. Java 21.0.11 e JMeter 5.6.3 no Windows da mesma máquina.

## Resultados por degrau

| Fase | Usuários | Rota | Amostras | p95 ms | Erros % | req/s | RNF03 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Degrau 1 | 50 | 05 Horários livres (RNF03) | 525 | 8 | 0.00 | 4.38 | Atende |
| Degrau 1 | 50 | 06 Agenda do dia (RNF03) | 512 | 9 | 0.00 | 4.27 | Atende |
| Degrau 2 | 100 | 05 Horários livres (RNF03) | 1133 | 9 | 0.00 | 9.44 | Atende |
| Degrau 2 | 100 | 06 Agenda do dia (RNF03) | 1120 | 10 | 0.00 | 9.33 | Atende |
| Degrau 3 | 200 | 05 Horários livres (RNF03) | 2236 | 17 | 0.00 | 18.63 | Atende |
| Degrau 3 | 200 | 06 Agenda do dia (RNF03) | 2215 | 21 | 0.00 | 18.46 | Atende |
| Degrau 4 | 400 | 05 Horários livres (RNF03) | 4356 | 217 | 0.00 | 36.30 | Atende |
| Degrau 4 | 400 | 06 Agenda do dia (RNF03) | 4322 | 185 | 0.00 | 36.02 | Atende |
| Degrau 5 | 600 | 05 Horários livres (RNF03) | 5479 | 647 | 4.62 | 45.66 | Não atende |
| Degrau 5 | 600 | 06 Agenda do dia (RNF03) | 5437 | 635 | 3.99 | 45.31 | Não atende |
| Degrau 6 | 800 | 05 Horários livres (RNF03) | 5646 | 9302 | 16.68 | 47.05 | Não atende |
| Degrau 6 | 800 | 06 Agenda do dia (RNF03) | 5600 | 8895 | 14.55 | 46.67 | Não atende |
| Recuperação | 50 | 05 Horários livres (RNF03) | 914 | 10 | 0.55 | 5.08 | Atende |
| Recuperação | 50 | 06 Agenda do dia (RNF03) | 909 | 11 | 0.33 | 5.05 | Atende |

## Erros e recursos

- 121 ocorrência(s): 01 Login — Non HTTP response code: java.net.SocketTimeoutException
- 214 ocorrência(s): 04 Médicos ativos — Non HTTP response code: java.net.SocketTimeoutException
- 186 ocorrência(s): 05 Horários livres (RNF03) — Non HTTP response code: java.net.SocketTimeoutException
- 237 ocorrência(s): 03 Notificações não lidas — Non HTTP response code: java.net.SocketTimeoutException
- 164 ocorrência(s): 06 Agenda do dia (RNF03) — Non HTTP response code: java.net.SocketTimeoutException
- 240 ocorrência(s): 02 Painel inicial — Non HTTP response code: java.net.SocketTimeoutException
- 897 ocorrência(s): 02 Painel inicial — 401
- 121 ocorrência(s): 05 Horários livres (RNF03) — 404
- 921 ocorrência(s): 03 Notificações não lidas — 401
- 911 ocorrência(s): 04 Médicos ativos — 401
- 893 ocorrência(s): 05 Horários livres (RNF03) — 401
- 871 ocorrência(s): 06 Agenda do dia (RNF03) — 401

Coleta bruta: `jmeter/resultados/docker-stats-docker-20261211-135255.jsonl`. O snapshot exportado seleciona um instante real do degrau de 800 usuários, com os três containers. A imagem é uma visualização da coleta, não uma simulação de terminal. A árvore é exportada dos componentes Swing reais do JMeter, com os JMX carregados.

Gerador e aplicação compartilham recursos; a massa é a do seed. Os dados das rodadas locais anteriores permanecem em analise-jmeter.json e execucoes.json, sem mistura com esta rodada.

Versões verificadas nos containers após os ensaios: Node.js 20.20.2; MongoDB 7.0.50.
