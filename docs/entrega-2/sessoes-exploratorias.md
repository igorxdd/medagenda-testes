# Sessões exploratórias

Data: 11/12/2026. Faixa aproximada das duas sessões: 10h–12h, horário de Brasília. Os achados estão vinculados às reproduções e evidências do repositório.

## SE-01 Assistente virtual

| Campo | Registro |
| --- | --- |
| ID e charter | SE-01 — Explorar o assistente virtual usando mensagens de urgência e dados da agenda para descobrir falhas de orientação e identificação da próxima consulta. |
| Testador e data | Igor Gomes Batista dos Santos — 11/12/2026. |
| Duração | 50 minutos, aproximadamente, conforme informado pelo executor. |
| Perfil e ambiente | Paciente Ana; interface web do MedAgenda local, localhost:8080. |
| Anotações | 1. Comparar “falta de ar” com “FALTA DE AR”.<br>2. Consultar as próximas consultas na agenda.<br>3. Perguntar ao assistente pela próxima consulta e comparar as datas. |
| Achados | Urgência em maiúsculas não recebe orientação de SAMU 192: issue #25.<br>O assistente informa a consulta mais distante em vez da mais próxima: issue #26. |
| Evidências | [Urgência](https://github.com/igorxdd/medagenda-testes/issues/25); [próxima consulta](https://github.com/igorxdd/medagenda-testes/issues/26). Capturas: bug-urgencia-maiusculas.png e bug-proxima-consulta-assistente.png. |
| Novos casos | Nenhum caso adicional registrado. Casos relacionados: CT-086–CT-090. |

## SE-02 Relatórios e PDFs

| Campo | Registro |
| --- | --- |
| ID e charter | SE-02 — Explorar relatórios e PDFs usando períodos e consultas da agenda para descobrir divergências de filtros, totais, fórmulas e horários. |
| Testador e data | Igor Gomes Batista dos Santos — 11/12/2026. |
| Duração | 50 minutos, aproximadamente, conforme informado pelo executor. |
| Perfil e ambiente | Administrador; interface web do MedAgenda local, localhost:8080. Conferências adicionais por API e extração dos PDFs. |
| Anotações | 1. Selecionar na agenda um dia com consultas.<br>2. Usar a mesma data no início e no fim do relatório.<br>3. Comparar o total do relatório com a agenda.<br>4. Conferir filtros, fórmulas e horários nos registros de API e PDFs. |
| Achados | O relatório exclui consultas quando início e fim são iguais: issue #4.<br>Verificações técnicas adicionais: taxa de faltas divergente da RN16 (#22), receita com consultas não realizadas (#23) e data/hora incorretas no PDF (#27). |
| Evidências | [Período de um dia](https://github.com/igorxdd/medagenda-testes/issues/4); [taxa de faltas](https://github.com/igorxdd/medagenda-testes/issues/22); [receita](https://github.com/igorxdd/medagenda-testes/issues/23); [PDF](https://github.com/igorxdd/medagenda-testes/issues/27). Capturas: agenda-do-dia.png e bug-relatorio-mesmo-dia.png. |
| Novos casos | Nenhum caso adicional registrado. Casos relacionados: CT-004, CT-082, CT-083, CT-085 e CT-091. |

## Verificações complementares registradas

Execução técnica automatizada posterior às sessões relatadas; os horários abaixo pertencem a esta verificação e não reconstituem as anotações das sessões originais.

| Horário (Brasília) | Área e ação | Resultado |
| --- | --- | --- |
| 12:56:36 | Chrome, 1280px: assistente e relatórios | Mensagem enviada, filtro aplicado e PDF retornado com HTTP 200. |
| 12:56:38 | Chrome, 390px: assistente e relatórios | Mensagem enviada, filtro aplicado e PDF retornado com HTTP 200. |
| 12:56:43 | Firefox, 1280px: assistente e relatórios | Mensagem enviada, filtro aplicado e PDF retornado com HTTP 200. |
| 12:56:46 | Firefox, 390px: assistente e relatórios | Mensagem enviada, filtro aplicado e PDF retornado com HTTP 200. |

A investigação de acessibilidade confirmou o botão de notificações sem nome acessível no assistente (CT-110, issue #32). O cadastro mostrou erros somente no aviso geral (CT-115, issue #33). Esses casos já existiam no catálogo; não foram renomeados como casos novos das sessões originais.
