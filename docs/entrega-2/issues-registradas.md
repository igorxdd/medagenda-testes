# Defeitos registrados no GitHub

30 novas issues abertas em 11/12/2026, além das quatro existentes. Os 37 casos reprovados estão ligados a 34 issues; CT-052/CT-053 e CT-087/CT-088 foram agrupados. As duas falhas da verificação adicional de permissões repetem problemas do catálogo.

As novas issues mantêm o padrão de título e tabela do repositório, o tipo Bug e a atribuição a igorxdd. A evidência inclui método, URL, request headers, request body e resposta obtida, com token omitido. A massa é fictícia e sua preparação está em bloco recolhível; os dados descartáveis são removidos depois da execução.

| Caso(s) | Issue | Título |
| --- | --- | --- |
| CT-001 | [#1](https://github.com/igorxdd/medagenda-testes/issues/1) | Conta desativada entra |
| CT-002 | [#2](https://github.com/igorxdd/medagenda-testes/issues/2) | Recepção visualiza prontuário |
| CT-003 | [#3](https://github.com/igorxdd/medagenda-testes/issues/3) | Busca por CPF |
| CT-004 | [#4](https://github.com/igorxdd/medagenda-testes/issues/4) | Relatório de um dia |
| CT-013 | [#5](https://github.com/igorxdd/medagenda-testes/issues/5) | [BUG] - [USUÁRIOS / PERMISSÕES] - Falha ao restringir criação de conta de paciente pela recepção |
| CT-027 | [#6](https://github.com/igorxdd/medagenda-testes/issues/6) | [BUG] - [PACIENTES / CADASTRO] - Falha ao validar dígitos verificadores do CPF |
| CT-029 | [#7](https://github.com/igorxdd/medagenda-testes/issues/7) | [BUG] - [PACIENTES / CADASTRO] - Falha ao impedir cadastro de CPF duplicado |
| CT-030 | [#8](https://github.com/igorxdd/medagenda-testes/issues/8) | [BUG] - [PACIENTES / CADASTRO] - Falha ao recusar data de nascimento futura |
| CT-040 | [#9](https://github.com/igorxdd/medagenda-testes/issues/9) | [BUG] - [CONSULTAS / AGENDAMENTO] - Falha ao recusar agendamento em data passada |
| CT-041 | [#10](https://github.com/igorxdd/medagenda-testes/issues/10) | [BUG] - [CONSULTAS / AGENDA] - Falha ao impedir consulta com término fora do bloco da agenda |
| CT-042 | [#11](https://github.com/igorxdd/medagenda-testes/issues/11) | [BUG] - [CONSULTAS / CONFLITOS] - Falha ao impedir sobreposição parcial de consultas |
| CT-044 | [#12](https://github.com/igorxdd/medagenda-testes/issues/12) | [BUG] - [PORTAL / AGENDAMENTO] - Falha ao exigir duas horas de antecedência |
| CT-049 | [#13](https://github.com/igorxdd/medagenda-testes/issues/13) | [BUG] - [CONSULTAS / LIMITE] - Falha ao contar consultas confirmadas no limite de futuras |
| CT-052, CT-053 | [#14](https://github.com/igorxdd/medagenda-testes/issues/14) | [BUG] - [CONSULTAS / RETORNO] - Falha ao exigir consulta anterior realizada para autorizar retorno |
| CT-057 | [#15](https://github.com/igorxdd/medagenda-testes/issues/15) | [BUG] - [ATENDIMENTO / INÍCIO] - Falha ao restringir início do atendimento ao dia da consulta |
| CT-060 | [#16](https://github.com/igorxdd/medagenda-testes/issues/16) | [BUG] - [CONSULTAS / ESTADOS] - Falha ao impedir cancelamento de consulta realizada |
| CT-063 | [#17](https://github.com/igorxdd/medagenda-testes/issues/17) | [BUG] - [PORTAL / CANCELAMENTO] - Falha ao aplicar prazo mínimo de 24 horas |
| CT-066 | [#18](https://github.com/igorxdd/medagenda-testes/issues/18) | [BUG] - [PRONTUÁRIO / PERMISSÕES] - Falha ao impedir alteração do prontuário por outro médico |
| CT-067 | [#19](https://github.com/igorxdd/medagenda-testes/issues/19) | [BUG] - [PRONTUÁRIO / ATESTADO] - Falha ao recusar quantidade negativa de dias de atestado |
| CT-078 | [#20](https://github.com/igorxdd/medagenda-testes/issues/20) | [BUG] - [NOTIFICAÇÕES / LEITURA] - Falha ao marcar todas as notificações como lidas |
| CT-080 | [#21](https://github.com/igorxdd/medagenda-testes/issues/21) | [BUG] - [NOTIFICAÇÕES / LEMBRETES] - Falha ao impedir lembrete de consulta cancelada |
| CT-082 | [#22](https://github.com/igorxdd/medagenda-testes/issues/22) | [BUG] - [RELATÓRIOS / CONSULTAS] - Falha ao calcular a taxa de faltas conforme RN16 |
| CT-083 | [#23](https://github.com/igorxdd/medagenda-testes/issues/23) | [BUG] - [RELATÓRIOS / FINANCEIRO] - Falha ao considerar somente consultas realizadas na receita |
| CT-085 | [#24](https://github.com/igorxdd/medagenda-testes/issues/24) | [BUG] - [RELATÓRIOS / PERÍODO] - Falha ao limitar o relatório financeiro a um ano |
| CT-087, CT-088 | [#25](https://github.com/igorxdd/medagenda-testes/issues/25) | [BUG] - [ASSISTENTE / URGÊNCIA] - Falha ao orientar SAMU em mensagens com letras maiúsculas |
| CT-090 | [#26](https://github.com/igorxdd/medagenda-testes/issues/26) | [BUG] - [ASSISTENTE / CONSULTAS] - Falha ao identificar a consulta futura ativa mais próxima |
| CT-091 | [#27](https://github.com/igorxdd/medagenda-testes/issues/27) | [BUG] - [RELATÓRIOS / PDF] - Falha ao exibir data e hora da consulta no horário de Brasília |
| CT-093 | [#28](https://github.com/igorxdd/medagenda-testes/issues/28) | [BUG] - [PERFIL / SENHA] - Falha ao exigir senha forte na alteração pelo usuário |
| CT-094 | [#29](https://github.com/igorxdd/medagenda-testes/issues/29) | [BUG] - [PERFIL / PERMISSÕES] - Falha ao impedir médico de alterar o valor da consulta |
| CT-097 | [#30](https://github.com/igorxdd/medagenda-testes/issues/30) | [BUG] - [CONSULTAS / PERMISSÕES] - Falha ao impedir paciente de listar consultas de terceiros |
| CT-114 | [#31](https://github.com/igorxdd/medagenda-testes/issues/31) | [BUG] - [CONSULTAS / DUPLICIDADE] - Falha ao impedir dois agendamentos simultâneos no mesmo horário |
| CT-110 | [#32](https://github.com/igorxdd/medagenda-testes/issues/32) | [BUG] - [ACESSIBILIDADE / NOTIFICAÇÕES] - Falha ao fornecer nome acessível ao botão de notificações |
| CT-115 | [#33](https://github.com/igorxdd/medagenda-testes/issues/33) | [BUG] - [PACIENTES / VALIDAÇÃO] - Falha ao identificar erros junto aos campos do cadastro |
| CT-112, CT-113 | [#34](https://github.com/igorxdd/medagenda-testes/issues/34) | [BUG] - [INTERFACE / RELATÓRIOS] - Falha ao manter o relatório dentro da largura de 390px |
