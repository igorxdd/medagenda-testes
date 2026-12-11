# Verificações da interface

Registro de 2026-12-11T14:09:53.994Z a 2026-12-11T14:10:10.957Z (UTC). [JSON detalhado](evidencias/verificacao-interface-2026-12-11T14-09-53-994Z.json). Os navegadores foram executados em modo headless contra a aplicação local.

| Navegador | Versão | Largura px | Tela | Violações automáticas | Captura |
| --- | --- | --- | --- | --- | --- |
| Chrome for Testing | 160.0.8195.19 | 1280 | /login | Nenhuma nesta execução | [PNG](evidencias/interface/2026-12-11T14-09-53-994Z/chrome-1280-login.png) |
| Chrome for Testing | 160.0.8195.19 | 1280 | /consultas/nova | Nenhuma nesta execução | [PNG](evidencias/interface/2026-12-11T14-09-53-994Z/chrome-1280-nova.png) |
| Chrome for Testing | 160.0.8195.19 | 1280 | /notificacoes | Nenhuma nesta execução | [PNG](evidencias/interface/2026-12-11T14-09-53-994Z/chrome-1280-notificacoes.png) |
| Chrome for Testing | 160.0.8195.19 | 1280 | /assistente | Nenhuma nesta execução | [PNG](evidencias/interface/2026-12-11T14-09-53-994Z/chrome-1280-assistente.png) |
| Chrome for Testing | 160.0.8195.19 | 390 | /login | Nenhuma nesta execução | [PNG](evidencias/interface/2026-12-11T14-09-53-994Z/chrome-390-login.png) |
| Chrome for Testing | 160.0.8195.19 | 390 | /consultas/nova | Nenhuma nesta execução | [PNG](evidencias/interface/2026-12-11T14-09-53-994Z/chrome-390-nova.png) |
| Chrome for Testing | 160.0.8195.19 | 390 | /notificacoes | Nenhuma nesta execução | [PNG](evidencias/interface/2026-12-11T14-09-53-994Z/chrome-390-notificacoes.png) |
| Chrome for Testing | 160.0.8195.19 | 390 | /assistente | scrollable-region-focusable | [PNG](evidencias/interface/2026-12-11T14-09-53-994Z/chrome-390-assistente.png) |
| Firefox | 162.0 | 1280 | /login | Nenhuma nesta execução | [PNG](evidencias/interface/2026-12-11T14-09-53-994Z/firefox-1280-login.png) |
| Firefox | 162.0 | 1280 | /consultas/nova | Nenhuma nesta execução | [PNG](evidencias/interface/2026-12-11T14-09-53-994Z/firefox-1280-nova.png) |
| Firefox | 162.0 | 1280 | /notificacoes | Nenhuma nesta execução | [PNG](evidencias/interface/2026-12-11T14-09-53-994Z/firefox-1280-notificacoes.png) |
| Firefox | 162.0 | 1280 | /assistente | scrollable-region-focusable | [PNG](evidencias/interface/2026-12-11T14-09-53-994Z/firefox-1280-assistente.png) |
| Firefox | 162.0 | 390 | /login | Nenhuma nesta execução | [PNG](evidencias/interface/2026-12-11T14-09-53-994Z/firefox-390-login.png) |
| Firefox | 162.0 | 390 | /consultas/nova | Nenhuma nesta execução | [PNG](evidencias/interface/2026-12-11T14-09-53-994Z/firefox-390-nova.png) |
| Firefox | 162.0 | 390 | /notificacoes | Nenhuma nesta execução | [PNG](evidencias/interface/2026-12-11T14-09-53-994Z/firefox-390-notificacoes.png) |
| Firefox | 162.0 | 390 | /assistente | scrollable-region-focusable | [PNG](evidencias/interface/2026-12-11T14-09-53-994Z/firefox-390-assistente.png) |

## Interpretação

Foram verificadas quatro telas nas duas larguras, em Chrome for Testing e Firefox, totalizando 16 combinações. Não houve erro de JavaScript registrado nessas telas. Isso não comprova todos os fluxos da RNF05. O assistente com histórico suficiente para rolagem apresentou scrollable-region-focusable em parte das combinações: conferir se o histórico pode receber foco e ser percorrido por teclado. O resultado depende do conteúdo e do tamanho disponível, por isso uma tela sem violação em outra combinação não invalida o achado.

O teste automático de contraste não apontou violações nessas capturas. Ainda faltam a revisão manual por teclado, estados de erro/foco e conferência visual completa para concluir RNF04. Não apresentar “zero violações” como certificado de WCAG.

## Interações registradas

- Mensagem: falta de ar. Resposta HTTP 201: Isso pode ser uma emergência. Ligue agora para o SAMU (192) ou procure a UPA ou o pronto-socorro mais próximo. O agendamento de consultas não é indicado para situações de urgência.
- Mensagem: FALTA DE AR. Resposta HTTP 201: Não entendi. Posso ajudar com: próxima consulta, agendar, cancelar, médicos e especialidades, horários, documentos e convênios.
- Mensagem: Quando é minha próxima consulta?. Resposta HTTP 201: Sua próxima consulta é em 23/12/2026, 14:30, com Dra. Helena Costa (Clínica Geral). Status: agendada.

O teste de sair e tentar reabrir consultas redirecionou ao login no Chrome for Testing.

Bloqueios registrados: 0.

## Complemento de 11/12/2026

Os cinco casos de interface antes pendentes foram executados. CT-111 passou na amostragem de contraste; CT-110, CT-112, CT-113 e CT-115 falharam, com registros nas issues #32–#34. Os fluxos principais operaram em Chrome e Firefox; a geometria confirmou transbordamento no relatório móvel. Consultar resultados-complementares.md e os logs verificacao-complementar-*.json.

