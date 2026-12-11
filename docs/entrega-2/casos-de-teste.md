# Casos de teste da fase 2

Catálogo sujeito à revisão do grupo. Cada resultado vem de uma execução registrada; sua existência não comprova aprovação. Casos sem registro permanecem não executados. API, interface e desempenho são identificados na via e na evidência de cada caso. CT-001 a CT-004 preservam as referências existentes no BDD e nas Issues.

## CT-001 Conta desativada não entra

| Campo | Conteúdo |
| --- | --- |
| ID | CT-001 |
| Requisito | RF01, RN04 |
| Título | Conta desativada não entra |
| Técnica | Tabela de decisão |
| Pré-condições | Seed restaurado; conta Pedro desativada. |
| Passos / entrada | 1. POST /auth/login com pedro.santos@medagenda.dev e Secretaria@2026. |
| Resultado esperado | 401, mensagem em português e nenhum token emitido. |
| Resultado obtido | HTTP 200; esperado 401; {"usuario":{"_id":"6b1bffd1a223ac666cb56456","nome":"Pedro Santos","email":"pedro.santos@medagenda.dev","perfil":"SECRETARIA","telefone":"(83) 98822-3002","ativo":false,"crm":"","especialidade":"","valorConsulta":0,"duracaoConsulta":30,"age<br><br>200 !== 401<br> |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/1](https://github.com/igorxdd/medagenda-testes/issues/1) |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-002 Recepção não recebe prontuário

| Campo | Conteúdo |
| --- | --- |
| ID | CT-002 |
| Requisito | RF08, RNF02 |
| Título | Recepção não recebe prontuário |
| Técnica | Tabela de decisão |
| Pré-condições | Consulta realizada com prontuário conhecida; token da recepção. |
| Passos / entrada | 1. GET /consultas/:id da consulta com prontuário. |
| Resultado esperado | A recepção pode receber os dados administrativos, mas a resposta não contém prontuario nem seus campos clínicos. |
| Resultado obtido | Prontuário retornado à recepção |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/2](https://github.com/igorxdd/medagenda-testes/issues/2) |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-003 Busca por CPF completo sem pontuação

| Campo | Conteúdo |
| --- | --- |
| ID | CT-003 |
| Requisito | RF03 |
| Título | Busca por CPF completo sem pontuação |
| Técnica | Partição de equivalência |
| Pré-condições | Token da recepção; CPF de uma ficha do seed conhecido. |
| Passos / entrada | 1. GET /pacientes?busca=<CPF sem pontos ou hífen>. |
| Resultado esperado | 200; inclui exatamente a ficha com esse CPF. |
| Resultado obtido | Ficha não encontrada pelo CPF sem pontuação |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/3](https://github.com/igorxdd/medagenda-testes/issues/3) |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-004 Relatório inclui o último dia

| Campo | Conteúdo |
| --- | --- |
| ID | CT-004 |
| Requisito | RF15, RN16 |
| Título | Relatório inclui o último dia |
| Técnica | Análise de valor limite |
| Pré-condições | Token admin; há consultas na data D. |
| Passos / entrada | 1. GET /relatorios/consultas?inicio=D&fim=D. |
| Resultado esperado | 200; inclui todas as consultas de D, inclusive após 00h; total igual à contagem independente da agenda de D. |
| Resultado obtido | Consulta no dia final foi excluída |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/4](https://github.com/igorxdd/medagenda-testes/issues/4) |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-005 Login válido

| Campo | Conteúdo |
| --- | --- |
| ID | CT-005 |
| Requisito | RF01 |
| Título | Login válido |
| Técnica | Partição de equivalência |
| Pré-condições | Administrador ativo do seed. |
| Passos / entrada | 1. POST /auth/login com admin@medagenda.dev e Admin@2026. |
| Resultado esperado | 200; token não vazio; perfil ADMIN; senha e senhaHash ausentes. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-006 Senha incorreta

| Campo | Conteúdo |
| --- | --- |
| ID | CT-006 |
| Requisito | RF01 |
| Título | Senha incorreta |
| Técnica | Partição de equivalência |
| Pré-condições | Conta ativa conhecida. |
| Passos / entrada | 1. POST /auth/login com e-mail existente e senha errada. |
| Resultado esperado | 401; nenhum token; mensagem sem revelar se o e-mail existe. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-007 Login com campos vazios

| Campo | Conteúdo |
| --- | --- |
| ID | CT-007 |
| Requisito | RF01, RNF01 |
| Título | Login com campos vazios |
| Técnica | Partição de equivalência |
| Pré-condições | Sem autenticação. |
| Passos / entrada | 1. POST /auth/login com email e senha vazios. |
| Resultado esperado | 400; erro em português; nenhum token. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-008 Recurso sem autenticação

| Campo | Conteúdo |
| --- | --- |
| ID | CT-008 |
| Requisito | RF01, RNF01, RNF02 |
| Título | Recurso sem autenticação |
| Técnica | Tabela de decisão |
| Pré-condições | Sem cabeçalho Authorization. |
| Passos / entrada | 1. GET /perfil. |
| Resultado esperado | 401; nenhum dado de perfil. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-009 Token expirado

| Campo | Conteúdo |
| --- | --- |
| ID | CT-009 |
| Requisito | RF01, RNF01, RNF02 |
| Título | Token expirado |
| Técnica | Análise de valor limite |
| Pré-condições | Token emitido há mais de 8 horas, em massa controlada. |
| Passos / entrada | 1. GET /perfil com o token expirado. |
| Resultado esperado | 401; mensagem de sessão expirada; nenhum dado de perfil. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-010 Logout encerra a sessão da interface

| Campo | Conteúdo |
| --- | --- |
| ID | CT-010 |
| Requisito | RF01 |
| Título | Logout encerra a sessão da interface |
| Técnica | Transição de estados |
| Pré-condições | Paciente autenticado na interface. |
| Passos / entrada | 1. Acionar Sair.<br>2. Tentar voltar e abrir Minhas consultas. |
| Resultado esperado | Tela de login; dados protegidos não ficam acessíveis pela interface após sair. |
| Resultado obtido | Sair e tentar abrir consultas redireciona ao login. |
| Situação | Passou |
| Evidência | verificacao-interface-2026-12-11T14-09-53-994Z.json |
| Via | Interface: Chrome for Testing |

## CT-011 Administrador cria conta de recepção

| Campo | Conteúdo |
| --- | --- |
| ID | CT-011 |
| Requisito | RF02, RN01 |
| Título | Administrador cria conta de recepção |
| Técnica | Tabela de decisão |
| Pré-condições | Token admin; e-mail fictício ainda não usado. |
| Passos / entrada | 1. POST /usuarios com perfil SECRETARIA, nome Teste Recepção, e-mail único e senha Teste@2026. |
| Resultado esperado | 201; conta SECRETARIA criada; senha não aparece na resposta. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-012 Não é possível criar segundo administrador

| Campo | Conteúdo |
| --- | --- |
| ID | CT-012 |
| Requisito | RF02, RN01 |
| Título | Não é possível criar segundo administrador |
| Técnica | Tabela de decisão |
| Pré-condições | Token admin. |
| Passos / entrada | 1. POST /usuarios com perfil ADMIN e demais dados válidos. |
| Resultado esperado | 400; segundo administrador não criado. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-013 Recepção não cria conta de paciente

| Campo | Conteúdo |
| --- | --- |
| ID | CT-013 |
| Requisito | RF02, RN01 |
| Título | Recepção não cria conta de paciente |
| Técnica | Tabela de decisão |
| Pré-condições | Token da recepção; ficha sem conta; e-mail único. |
| Passos / entrada | 1. POST /usuarios com perfil PACIENTE e pacienteId válido. |
| Resultado esperado | 403; nenhuma conta criada. |
| Resultado obtido | HTTP 201; esperado 403; {"nome":"Recepção Teste","email":"conta.1797001459288.2@teste.invalid","perfil":"PACIENTE","telefone":"","ativo":true,"crm":"","especialidade":"","valorConsulta":0,"duracaoConsulta":30,"paciente":"6b1c10f3e9454aab1466f64e","_id":"6b1c10f3a2<br><br>201 !== 403<br> |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/5](https://github.com/igorxdd/medagenda-testes/issues/5) |
| Via | API HTTP |

## CT-014 Ficha não pode ter duas contas

| Campo | Conteúdo |
| --- | --- |
| ID | CT-014 |
| Requisito | RF02, RN01 |
| Título | Ficha não pode ter duas contas |
| Técnica | Tabela de decisão |
| Pré-condições | Token admin; Ana já possui conta. |
| Passos / entrada | 1. POST /usuarios com e-mail único e pacienteId da Ana. |
| Resultado esperado | 409; vínculo e quantidade de contas da Ana não mudam. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-015 E-mail repetido com caixa diferente

| Campo | Conteúdo |
| --- | --- |
| ID | CT-015 |
| Requisito | RF02, RN02 |
| Título | E-mail repetido com caixa diferente |
| Técnica | Partição de equivalência |
| Pré-condições | Token admin; e-mail admin@medagenda.dev já usado. |
| Passos / entrada | 1. Criar SECRETARIA com email ADMIN@MEDAGENDA.DEV e demais dados válidos. |
| Resultado esperado | 409; nenhuma conta duplicada. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-016 Senha com sete caracteres

| Campo | Conteúdo |
| --- | --- |
| ID | CT-016 |
| Requisito | RF02, RN03 |
| Título | Senha com sete caracteres |
| Técnica | Análise de valor limite |
| Pré-condições | Token admin; e-mail único. |
| Passos / entrada | 1. Criar conta com senha Abcd123 (7 caracteres). |
| Resultado esperado | 400; conta não criada. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-017 Senha com oito caracteres

| Campo | Conteúdo |
| --- | --- |
| ID | CT-017 |
| Requisito | RF02, RN03 |
| Título | Senha com oito caracteres |
| Técnica | Análise de valor limite |
| Pré-condições | Token admin; e-mail único. |
| Passos / entrada | 1. Criar conta SECRETARIA com senha Abcd1234. |
| Resultado esperado | 201; conta criada e login com essa senha funciona. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-018 Senha sem maiúscula

| Campo | Conteúdo |
| --- | --- |
| ID | CT-018 |
| Requisito | RF02, RN03 |
| Título | Senha sem maiúscula |
| Técnica | Partição de equivalência |
| Pré-condições | Token admin; e-mail único. |
| Passos / entrada | 1. Criar conta com senha abcd1234. |
| Resultado esperado | 400; conta não criada. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-019 Senha sem minúscula

| Campo | Conteúdo |
| --- | --- |
| ID | CT-019 |
| Requisito | RF02, RN03 |
| Título | Senha sem minúscula |
| Técnica | Partição de equivalência |
| Pré-condições | Token admin; e-mail único. |
| Passos / entrada | 1. Criar conta com senha ABCD1234. |
| Resultado esperado | 400; conta não criada. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-020 Senha sem número

| Campo | Conteúdo |
| --- | --- |
| ID | CT-020 |
| Requisito | RF02, RN03 |
| Título | Senha sem número |
| Técnica | Partição de equivalência |
| Pré-condições | Token admin; e-mail único. |
| Passos / entrada | 1. Criar conta com senha Abcdefgh. |
| Resultado esperado | 400; conta não criada. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-021 Redefinição administrativa exige senha forte

| Campo | Conteúdo |
| --- | --- |
| ID | CT-021 |
| Requisito | RF02, RN03 |
| Título | Redefinição administrativa exige senha forte |
| Técnica | Partição de equivalência |
| Pré-condições | Token admin; conta descartável existente. |
| Passos / entrada | 1. POST /usuarios/:id/senha com novaSenha=123. |
| Resultado esperado | 400; senha anterior continua válida. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-022 Administrador não desativa a própria conta

| Campo | Conteúdo |
| --- | --- |
| ID | CT-022 |
| Requisito | RF02, RN04 |
| Título | Administrador não desativa a própria conta |
| Técnica | Tabela de decisão |
| Pré-condições | Token admin; id do próprio admin. |
| Passos / entrada | 1. PATCH /usuarios/:id/ativo com ativo=false. |
| Resultado esperado | 422; administrador permanece ativo. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-023 Nome com 2 caracteres

| Campo | Conteúdo |
| --- | --- |
| ID | CT-023 |
| Requisito | RF03, RN05 |
| Título | Nome com 2 caracteres |
| Técnica | Análise de valor limite |
| Pré-condições | Token recepção; CPF válido e exclusivo. |
| Passos / entrada | 1. Cadastrar ficha com nome de 2 letras A e demais dados válidos. |
| Resultado esperado | 400; ficha não criada; limite de 3 a 120 caracteres respeitado. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-024 Nome com 3 caracteres

| Campo | Conteúdo |
| --- | --- |
| ID | CT-024 |
| Requisito | RF03, RN05 |
| Título | Nome com 3 caracteres |
| Técnica | Análise de valor limite |
| Pré-condições | Token recepção; CPF válido e exclusivo. |
| Passos / entrada | 1. Cadastrar ficha com nome de 3 letras A e demais dados válidos. |
| Resultado esperado | 201; ficha criada; limite de 3 a 120 caracteres respeitado. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-025 Nome com 120 caracteres

| Campo | Conteúdo |
| --- | --- |
| ID | CT-025 |
| Requisito | RF03, RN05 |
| Título | Nome com 120 caracteres |
| Técnica | Análise de valor limite |
| Pré-condições | Token recepção; CPF válido e exclusivo. |
| Passos / entrada | 1. Cadastrar ficha com nome de 120 letras A e demais dados válidos. |
| Resultado esperado | 201; ficha criada; limite de 3 a 120 caracteres respeitado. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-026 Nome com 121 caracteres

| Campo | Conteúdo |
| --- | --- |
| ID | CT-026 |
| Requisito | RF03, RN05 |
| Título | Nome com 121 caracteres |
| Técnica | Análise de valor limite |
| Pré-condições | Token recepção; CPF válido e exclusivo. |
| Passos / entrada | 1. Cadastrar ficha com nome de 121 letras A e demais dados válidos. |
| Resultado esperado | 400; ficha não criada; limite de 3 a 120 caracteres respeitado. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-027 CPF com dígitos verificadores inválidos

| Campo | Conteúdo |
| --- | --- |
| ID | CT-027 |
| Requisito | RF03, RN05 |
| Título | CPF com dígitos verificadores inválidos |
| Técnica | Partição de equivalência |
| Pré-condições | Token recepção; CPF 123.456.789-00 não cadastrado. |
| Passos / entrada | 1. POST /pacientes com esse CPF e demais dados válidos. |
| Resultado esperado | 400; nenhum paciente cadastrado com CPF inválido. |
| Resultado obtido | HTTP 201; esperado 400; {"nome":"Paciente Fase Dois","cpf":"123.456.789-00","dataNascimento":"1995-05-15T00:00:00.000Z","sexo":"OUTRO","telefone":"(83) 99999-9999","email":"","convenio":"Particular","carteirinha":"","alergias":"","observacoes":"","_id":"6b1c10f3a2<br><br>201 !== 400<br> |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/6](https://github.com/igorxdd/medagenda-testes/issues/6) |
| Via | API HTTP |

## CT-028 CPF válido e ainda não cadastrado

| Campo | Conteúdo |
| --- | --- |
| ID | CT-028 |
| Requisito | RF03, RN05 |
| Título | CPF válido e ainda não cadastrado |
| Técnica | Partição de equivalência |
| Pré-condições | Token recepção; CPF fictício calculado e exclusivo. |
| Passos / entrada | 1. Cadastrar paciente com CPF válido, nome, nascimento e telefone válidos. |
| Resultado esperado | 201; CPF e dados correspondem à entrada. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-029 CPF já cadastrado

| Campo | Conteúdo |
| --- | --- |
| ID | CT-029 |
| Requisito | RF03, RN05 |
| Título | CPF já cadastrado |
| Técnica | Partição de equivalência |
| Pré-condições | Token recepção; CPF de Ana conhecido. |
| Passos / entrada | 1. Criar outra ficha com o mesmo CPF de Ana. |
| Resultado esperado | 409; uma única ficha mantém esse CPF. |
| Resultado obtido | HTTP 201; esperado 409; {"nome":"Paciente Fase Dois","cpf":"761.459.395-24","dataNascimento":"1995-05-15T00:00:00.000Z","sexo":"OUTRO","telefone":"(83) 99999-9999","email":"","convenio":"Particular","carteirinha":"","alergias":"","observacoes":"","_id":"6b1c10f3a2<br><br>201 !== 409<br> |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/7](https://github.com/igorxdd/medagenda-testes/issues/7) |
| Via | API HTTP |

## CT-030 Nascimento amanhã

| Campo | Conteúdo |
| --- | --- |
| ID | CT-030 |
| Requisito | RF03, RN05 |
| Título | Nascimento amanhã |
| Técnica | Análise de valor limite |
| Pré-condições | Token recepção; CPF válido e exclusivo. |
| Passos / entrada | 1. Cadastrar paciente com nascimento no dia seguinte ao da execução. |
| Resultado esperado | 400; nenhuma ficha criada. |
| Resultado obtido | HTTP 201; esperado 400; {"nome":"Paciente Fase Dois","cpf":"761.459.430-41","dataNascimento":"2026-12-12T00:00:00.000Z","sexo":"OUTRO","telefone":"(83) 99999-9999","email":"","convenio":"Particular","carteirinha":"","alergias":"","observacoes":"","_id":"6b1c10f3a2<br><br>201 !== 400<br> |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/8](https://github.com/igorxdd/medagenda-testes/issues/8) |
| Via | API HTTP |

## CT-031 Nascimento hoje

| Campo | Conteúdo |
| --- | --- |
| ID | CT-031 |
| Requisito | RF03, RN05 |
| Título | Nascimento hoje |
| Técnica | Análise de valor limite |
| Pré-condições | Token recepção; CPF válido e exclusivo. |
| Passos / entrada | 1. Cadastrar paciente com nascimento na data da execução. |
| Resultado esperado | 201; nascimento não é considerado futuro. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-032 Nascimento obrigatório

| Campo | Conteúdo |
| --- | --- |
| ID | CT-032 |
| Requisito | RF03, RN05 |
| Título | Nascimento obrigatório |
| Técnica | Partição de equivalência |
| Pré-condições | Token recepção; CPF válido e exclusivo. |
| Passos / entrada | 1. Cadastrar paciente omitindo dataNascimento. |
| Resultado esperado | 400; nenhuma ficha criada. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-033 Telefone com letras

| Campo | Conteúdo |
| --- | --- |
| ID | CT-033 |
| Requisito | RF03, RN05 |
| Título | Telefone com letras |
| Técnica | Partição de equivalência |
| Pré-condições | Token recepção; CPF válido e exclusivo. |
| Passos / entrada | 1. Cadastrar paciente com telefone=telefone inválido. |
| Resultado esperado | 400; mensagem menciona o telefone; ficha não criada. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-034 Convênio padrão Particular

| Campo | Conteúdo |
| --- | --- |
| ID | CT-034 |
| Requisito | RF03, RN05 |
| Título | Convênio padrão Particular |
| Técnica | Partição de equivalência |
| Pré-condições | Token recepção; CPF válido e exclusivo. |
| Passos / entrada | 1. Cadastrar paciente sem enviar convenio. |
| Resultado esperado | 201; convenio=Particular. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-035 Valor de consulta zero

| Campo | Conteúdo |
| --- | --- |
| ID | CT-035 |
| Requisito | RF02, RN06 |
| Título | Valor de consulta zero |
| Técnica | Análise de valor limite |
| Pré-condições | Token admin; cadastro médico válido exceto o valor. |
| Passos / entrada | 1. Criar médico com valorConsulta=0. |
| Resultado esperado | 400; médico não criado. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-036 Duração fora das opções

| Campo | Conteúdo |
| --- | --- |
| ID | CT-036 |
| Requisito | RF02, RN06 |
| Título | Duração fora das opções |
| Técnica | Partição de equivalência |
| Pré-condições | Token admin; cadastro médico válido exceto duração. |
| Passos / entrada | 1. Criar médico com duracaoConsulta=25. |
| Resultado esperado | 400; médico não criado. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-037 CRM sem UF

| Campo | Conteúdo |
| --- | --- |
| ID | CT-037 |
| Requisito | RF02, RN06 |
| Título | CRM sem UF |
| Técnica | Partição de equivalência |
| Pré-condições | Token admin; cadastro médico válido exceto CRM. |
| Passos / entrada | 1. Criar médico com crm=CRM 12345. |
| Resultado esperado | 400; médico não criado. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-038 Somente médicos ativos são listados

| Campo | Conteúdo |
| --- | --- |
| ID | CT-038 |
| Requisito | RF04, RN06 |
| Título | Somente médicos ativos são listados |
| Técnica | Tabela de decisão |
| Pré-condições | Um médico descartável desativado; outros ativos. |
| Passos / entrada | 1. GET /medicos com token paciente. |
| Resultado esperado | 200; nenhum médico desativado consta na lista. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-039 Horários livres em dia sem agenda

| Campo | Conteúdo |
| --- | --- |
| ID | CT-039 |
| Requisito | RF04, RN07 |
| Título | Horários livres em dia sem agenda |
| Técnica | Partição de equivalência |
| Pré-condições | Token paciente; Ricardo atende terças e quintas. |
| Passos / entrada | 1. Consultar horários de Ricardo para a próxima segunda-feira. |
| Resultado esperado | 200; horarios vazio. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-040 Recepção não agenda no passado

| Campo | Conteúdo |
| --- | --- |
| ID | CT-040 |
| Requisito | RF05, RN07 |
| Título | Recepção não agenda no passado |
| Técnica | Análise de valor limite |
| Pré-condições | Token recepção; paciente livre; médico com agenda no dia escolhido. |
| Passos / entrada | 1. Agendar consulta em dia útil passado, às 09h. |
| Resultado esperado | 422; consulta não criada. |
| Resultado obtido | HTTP 201; esperado 422; {"_id":"6b1c10f3a223ac666cb9fa33","paciente":{"_id":"6b1c10f3e9454aab1466f666","nome":"Paciente Fase Dois","cpf":"761.459.445-28","dataNascimento":"1995-05-15T00:00:00.000Z","telefone":"(83) 99999-9999","convenio":"Particular","alergias":""<br><br>201 !== 422<br> |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/9](https://github.com/igorxdd/medagenda-testes/issues/9) |
| Via | API HTTP |

## CT-041 Encaixe não termina depois do bloco

| Campo | Conteúdo |
| --- | --- |
| ID | CT-041 |
| Requisito | RF05, RN07 |
| Título | Encaixe não termina depois do bloco |
| Técnica | Análise de valor limite |
| Pré-condições | Token recepção; Helena com bloco até 18h e duração de 30min; sem conflito. |
| Passos / entrada | 1. Agendar início às 17h45 em próximo dia de atendimento. |
| Resultado esperado | 422; consulta não criada, pois terminaria às 18h15. |
| Resultado obtido | HTTP 201; esperado 422; {"_id":"6b1c10f3a223ac666cb9fa42","paciente":{"_id":"6b1c10f3e9454aab1466f66d","nome":"Paciente Fase Dois","cpf":"761.459.477-05","dataNascimento":"1995-05-15T00:00:00.000Z","telefone":"(83) 99999-9999","convenio":"Particular","alergias":""<br><br>201 !== 422<br> |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/10](https://github.com/igorxdd/medagenda-testes/issues/10) |
| Via | API HTTP |

## CT-042 Sobreposição parcial recusada

| Campo | Conteúdo |
| --- | --- |
| ID | CT-042 |
| Requisito | RF05, RN07 |
| Título | Sobreposição parcial recusada |
| Técnica | Análise de valor limite |
| Pré-condições | Consulta de Helena 14h–14h30; outro paciente sem impedimentos. |
| Passos / entrada | 1. Agendar outro paciente para Helena às 14h15 do mesmo dia. |
| Resultado esperado | 409; segundo agendamento não criado. |
| Resultado obtido | HTTP 201; esperado 409; {"_id":"6b1c10f3a223ac666cb9fa51","paciente":{"_id":"6b1c10f3e9454aab1466f678","nome":"Paciente Fase Dois","cpf":"761.459.512-22","dataNascimento":"1995-05-15T00:00:00.000Z","telefone":"(83) 99999-9999","convenio":"Particular","alergias":""<br><br>201 !== 409<br> |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/11](https://github.com/igorxdd/medagenda-testes/issues/11) |
| Via | API HTTP |

## CT-043 Horário cancelado volta a ficar livre

| Campo | Conteúdo |
| --- | --- |
| ID | CT-043 |
| Requisito | RF05, RN07 |
| Título | Horário cancelado volta a ficar livre |
| Técnica | Transição de estados |
| Pré-condições | Consulta futura cancelada em horário alinhado da agenda. |
| Passos / entrada | 1. GET /medicos/:id/horarios?data=D. |
| Resultado esperado | 200; horário cancelado aparece em horarios. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-044 Paciente agenda com 119 minutos de antecedência

| Campo | Conteúdo |
| --- | --- |
| ID | CT-044 |
| Requisito | RF06, RN08 |
| Título | Paciente agenda com 119 minutos de antecedência |
| Técnica | Análise de valor limite |
| Pré-condições | Paciente com menos de 3 consultas; médico de teste com bloco amplo; relógio controlado na massa; sem conflito. |
| Passos / entrada | 1. Agendar para agora + 119 minutos; registrar horário exato usado. |
| Resultado esperado | 422; nenhuma consulta criada; medir a antecedência no instante da requisição para evitar ambiguidade no limite. |
| Resultado obtido | HTTP 201; esperado 422; {"_id":"6b1c10f3a223ac666cb9fa61","paciente":{"_id":"6b1c10f3e9454aab1466f67f","nome":"Paciente Fase Dois","cpf":"761.459.542-48","dataNascimento":"1995-05-15T00:00:00.000Z","telefone":"(83) 99999-9999","convenio":"Particular","alergias":""<br><br>201 !== 422<br> |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/12](https://github.com/igorxdd/medagenda-testes/issues/12) |
| Via | API HTTP |

## CT-045 Paciente agenda com 120 minutos de antecedência

| Campo | Conteúdo |
| --- | --- |
| ID | CT-045 |
| Requisito | RF06, RN08 |
| Título | Paciente agenda com 120 minutos de antecedência |
| Técnica | Análise de valor limite |
| Pré-condições | Paciente com menos de 3 consultas; médico de teste com bloco amplo; relógio controlado na massa; sem conflito. |
| Passos / entrada | 1. Agendar para agora + 120 minutos; registrar horário exato usado. |
| Resultado esperado | 201; consulta criada; medir a antecedência no instante da requisição para evitar ambiguidade no limite. |
| Resultado obtido | Limite exato de 120 minutos; medição com relógio controlado, não execução em tempo congelado do ambiente principal. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T15-55-04-352Z.json |
| Via | Integração HTTP com aplicação original em porta local efêmera; Date.now controlado no processo de teste |

## CT-046 Paciente agenda com 121 minutos de antecedência

| Campo | Conteúdo |
| --- | --- |
| ID | CT-046 |
| Requisito | RF06, RN08 |
| Título | Paciente agenda com 121 minutos de antecedência |
| Técnica | Análise de valor limite |
| Pré-condições | Paciente com menos de 3 consultas; médico de teste com bloco amplo; relógio controlado na massa; sem conflito. |
| Passos / entrada | 1. Agendar para agora + 121 minutos; registrar horário exato usado. |
| Resultado esperado | 201; consulta criada; medir a antecedência no instante da requisição para evitar ambiguidade no limite. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-047 Recepção agenda com menos de duas horas

| Campo | Conteúdo |
| --- | --- |
| ID | CT-047 |
| Requisito | RF05, RN08 |
| Título | Recepção agenda com menos de duas horas |
| Técnica | Tabela de decisão |
| Pré-condições | Token recepção; paciente livre; horário futuro dentro do bloco. |
| Passos / entrada | 1. Agendar com aproximadamente 60min de antecedência. |
| Resultado esperado | 201; restrição de duas horas não se aplica à recepção. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-048 Terceira consulta futura ativa

| Campo | Conteúdo |
| --- | --- |
| ID | CT-048 |
| Requisito | RF05, RF06, RN09 |
| Título | Terceira consulta futura ativa |
| Técnica | Análise de valor limite |
| Pré-condições | Paciente com exatamente 2 futuras ativas; horário livre. |
| Passos / entrada | 1. Agendar a terceira consulta futura. |
| Resultado esperado | 201; total de futuras ativas passa para 3. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-049 Quarta consulta com confirmadas na contagem

| Campo | Conteúdo |
| --- | --- |
| ID | CT-049 |
| Requisito | RF05, RF06, RN09 |
| Título | Quarta consulta com confirmadas na contagem |
| Técnica | Análise de valor limite |
| Pré-condições | Paciente com 2 agendadas e 1 confirmada futuras; horário livre. |
| Passos / entrada | 1. Tentar agendar mais uma consulta. |
| Resultado esperado | 422; total continua 3. |
| Resultado obtido | HTTP 201; esperado 422; {"_id":"6b1c10f3a223ac666cb9fa72","paciente":{"_id":"6b1c10f3e9454aab1466f68a","nome":"Paciente Fase Dois","cpf":"761.459.797-47","dataNascimento":"1995-05-15T00:00:00.000Z","telefone":"(83) 99999-9999","convenio":"Particular","alergias":""<br><br>201 !== 422<br> |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/13](https://github.com/igorxdd/medagenda-testes/issues/13) |
| Via | API HTTP |

## CT-050 Retorno após realizada há 30 dias

| Campo | Conteúdo |
| --- | --- |
| ID | CT-050 |
| Requisito | RF05, RN10 |
| Título | Retorno após realizada há 30 dias |
| Técnica | Tabela de decisão |
| Pré-condições | Mesmo paciente e médico; consulta anterior no estado e intervalo indicados; horário futuro livre. |
| Passos / entrada | 1. Criar consulta RETORNO 30 dias após a anterior REALIZADA. |
| Resultado esperado | 201; valor=0. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-051 Retorno após realizada há 31 dias

| Campo | Conteúdo |
| --- | --- |
| ID | CT-051 |
| Requisito | RF05, RN10 |
| Título | Retorno após realizada há 31 dias |
| Técnica | Tabela de decisão |
| Pré-condições | Mesmo paciente e médico; consulta anterior no estado e intervalo indicados; horário futuro livre. |
| Passos / entrada | 1. Criar consulta RETORNO 31 dias após a anterior REALIZADA. |
| Resultado esperado | 422; retorno não criado. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-052 Retorno após faltou há 10 dias

| Campo | Conteúdo |
| --- | --- |
| ID | CT-052 |
| Requisito | RF05, RN10 |
| Título | Retorno após faltou há 10 dias |
| Técnica | Tabela de decisão |
| Pré-condições | Mesmo paciente e médico; consulta anterior no estado e intervalo indicados; horário futuro livre. |
| Passos / entrada | 1. Criar consulta RETORNO 10 dias após a anterior FALTOU. |
| Resultado esperado | 422; retorno não criado. |
| Resultado obtido | HTTP 201; esperado 422; {"_id":"6b1c10f3a223ac666cb9fa82","paciente":{"_id":"6b1c10f3e9454aab1466f697","nome":"Paciente Fase Dois","cpf":"761.459.829-69","dataNascimento":"1995-05-15T00:00:00.000Z","telefone":"(83) 99999-9999","convenio":"Particular","alergias":""<br><br>201 !== 422<br> |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/14](https://github.com/igorxdd/medagenda-testes/issues/14) |
| Via | API HTTP |

## CT-053 Retorno após cancelada há 10 dias

| Campo | Conteúdo |
| --- | --- |
| ID | CT-053 |
| Requisito | RF05, RN10 |
| Título | Retorno após cancelada há 10 dias |
| Técnica | Tabela de decisão |
| Pré-condições | Mesmo paciente e médico; consulta anterior no estado e intervalo indicados; horário futuro livre. |
| Passos / entrada | 1. Criar consulta RETORNO 10 dias após a anterior CANCELADA. |
| Resultado esperado | 422; retorno não criado. |
| Resultado obtido | HTTP 201; esperado 422; {"_id":"6b1c10f3a223ac666cb9fa92","paciente":{"_id":"6b1c10f3e9454aab1466f6a0","nome":"Paciente Fase Dois","cpf":"761.459.870-90","dataNascimento":"1995-05-15T00:00:00.000Z","telefone":"(83) 99999-9999","convenio":"Particular","alergias":""<br><br>201 !== 422<br> |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/14](https://github.com/igorxdd/medagenda-testes/issues/14) |
| Via | API HTTP |

## CT-054 Primeira consulta particular usa valor do médico

| Campo | Conteúdo |
| --- | --- |
| ID | CT-054 |
| Requisito | RF05, RN10 |
| Título | Primeira consulta particular usa valor do médico |
| Técnica | Tabela de decisão |
| Pré-condições | Paciente Particular; token recepção; Helena cobra R$ 200,00; horário livre. |
| Passos / entrada | 1. Agendar PRIMEIRA com Helena. |
| Resultado esperado | 201; valor=200; convenio=Particular. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-055 Agendada para Confirmada pela recepção

| Campo | Conteúdo |
| --- | --- |
| ID | CT-055 |
| Requisito | RF07, RN11 |
| Título | Agendada para Confirmada pela recepção |
| Técnica | Transição de estados |
| Pré-condições | Token recepção; consulta AGENDADA. |
| Passos / entrada | 1. PATCH /consultas/:id/confirmar. |
| Resultado esperado | 200; status=CONFIRMADA. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-056 Confirmada para Em atendimento no dia

| Campo | Conteúdo |
| --- | --- |
| ID | CT-056 |
| Requisito | RF08, RN11 |
| Título | Confirmada para Em atendimento no dia |
| Técnica | Transição de estados |
| Pré-condições | Token do médico responsável; consulta CONFIRMADA hoje. |
| Passos / entrada | 1. PATCH /consultas/:id/iniciar. |
| Resultado esperado | 200; status=EM_ATENDIMENTO. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-057 Atendimento não começa em outro dia

| Campo | Conteúdo |
| --- | --- |
| ID | CT-057 |
| Requisito | RF08, RN11 |
| Título | Atendimento não começa em outro dia |
| Técnica | Transição de estados |
| Pré-condições | Token do médico responsável; consulta CONFIRMADA amanhã. |
| Passos / entrada | 1. PATCH /consultas/:id/iniciar. |
| Resultado esperado | 422; status permanece CONFIRMADA. |
| Resultado obtido | HTTP 200; esperado 422; {"_id":"6b1c10f3e9454aab1466f6ab","paciente":{"_id":"6b1c10f3e9454aab1466f6a9","nome":"Paciente Fase Dois","cpf":"761.459.900-40","dataNascimento":"1995-05-15T00:00:00.000Z","telefone":"(83) 99999-9999","convenio":"Particular","alergias":""<br><br>200 !== 422<br> |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/15](https://github.com/igorxdd/medagenda-testes/issues/15) |
| Via | API HTTP |

## CT-058 Finalização exige diagnóstico

| Campo | Conteúdo |
| --- | --- |
| ID | CT-058 |
| Requisito | RF08, RN11 |
| Título | Finalização exige diagnóstico |
| Técnica | Transição de estados |
| Pré-condições | Consulta EM_ATENDIMENTO do médico logado; prontuário sem diagnóstico. |
| Passos / entrada | 1. PATCH /consultas/:id/finalizar. |
| Resultado esperado | 422; status permanece EM_ATENDIMENTO. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-059 Em atendimento para Realizada

| Campo | Conteúdo |
| --- | --- |
| ID | CT-059 |
| Requisito | RF08, RN11 |
| Título | Em atendimento para Realizada |
| Técnica | Transição de estados |
| Pré-condições | Consulta do médico logado EM_ATENDIMENTO com diagnóstico salvo. |
| Passos / entrada | 1. PATCH /consultas/:id/finalizar. |
| Resultado esperado | 200; status=REALIZADA. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-060 Realizada não pode virar Cancelada

| Campo | Conteúdo |
| --- | --- |
| ID | CT-060 |
| Requisito | RF07, RN11 |
| Título | Realizada não pode virar Cancelada |
| Técnica | Transição de estados |
| Pré-condições | Token recepção; consulta REALIZADA. |
| Passos / entrada | 1. PATCH /consultas/:id/cancelar com motivo Teste. |
| Resultado esperado | 422; status permanece REALIZADA. |
| Resultado obtido | HTTP 200; esperado 422; {"_id":"6b1c10f3e9454aab1466f6b4","paciente":{"_id":"6b1c10f3e9454aab1466f6b2","nome":"Paciente Fase Dois","cpf":"761.459.919-50","dataNascimento":"1995-05-15T00:00:00.000Z","telefone":"(83) 99999-9999","convenio":"Particular","alergias":""<br><br>200 !== 422<br> |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/16](https://github.com/igorxdd/medagenda-testes/issues/16) |
| Via | API HTTP |

## CT-061 Cancelada não pode virar Confirmada

| Campo | Conteúdo |
| --- | --- |
| ID | CT-061 |
| Requisito | RF07, RN11 |
| Título | Cancelada não pode virar Confirmada |
| Técnica | Transição de estados |
| Pré-condições | Token recepção; consulta CANCELADA. |
| Passos / entrada | 1. PATCH /consultas/:id/confirmar. |
| Resultado esperado | 422; status permanece CANCELADA. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-062 Falta somente depois do horário

| Campo | Conteúdo |
| --- | --- |
| ID | CT-062 |
| Requisito | RF07, RN11 |
| Título | Falta somente depois do horário |
| Técnica | Transição de estados |
| Pré-condições | Token recepção; consulta CONFIRMADA futura. |
| Passos / entrada | 1. PATCH /consultas/:id/falta. |
| Resultado esperado | 422; status permanece CONFIRMADA. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-063 Paciente cancela com 1439 minutos de antecedência

| Campo | Conteúdo |
| --- | --- |
| ID | CT-063 |
| Requisito | RF07, RN12 |
| Título | Paciente cancela com 1439 minutos de antecedência |
| Técnica | Análise de valor limite |
| Pré-condições | Consulta própria AGENDADA; limite medido no instante da requisição. |
| Passos / entrada | 1. PATCH /consultas/:id/cancelar quando faltarem 1439min; motivo Teste de prazo. |
| Resultado esperado | 422; consulta permanece ativa. |
| Resultado obtido | HTTP 200; esperado 422; {"_id":"6b1c10f4e9454aab1466f6bf","paciente":{"_id":"6b1c10f3e9454aab1466f6bb","nome":"Paciente Fase Dois","cpf":"761.459.945-41","dataNascimento":"1995-05-15T00:00:00.000Z","telefone":"(83) 99999-9999","convenio":"Particular","alergias":""<br><br>200 !== 422<br> |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/17](https://github.com/igorxdd/medagenda-testes/issues/17) |
| Via | API HTTP |

## CT-064 Paciente cancela com 1440 minutos de antecedência

| Campo | Conteúdo |
| --- | --- |
| ID | CT-064 |
| Requisito | RF07, RN12 |
| Título | Paciente cancela com 1440 minutos de antecedência |
| Técnica | Análise de valor limite |
| Pré-condições | Consulta própria AGENDADA; limite medido no instante da requisição. |
| Passos / entrada | 1. PATCH /consultas/:id/cancelar quando faltarem 1440min; motivo Teste de prazo. |
| Resultado esperado | 200; status=CANCELADA; motivo registrado. |
| Resultado obtido | Limite exato de 1440 minutos; medição com relógio controlado, não execução em tempo congelado do ambiente principal. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T15-55-04-352Z.json |
| Via | Integração HTTP com aplicação original em porta local efêmera; Date.now controlado no processo de teste |

## CT-065 Paciente cancela com 1441 minutos de antecedência

| Campo | Conteúdo |
| --- | --- |
| ID | CT-065 |
| Requisito | RF07, RN12 |
| Título | Paciente cancela com 1441 minutos de antecedência |
| Técnica | Análise de valor limite |
| Pré-condições | Consulta própria AGENDADA; limite medido no instante da requisição. |
| Passos / entrada | 1. PATCH /consultas/:id/cancelar quando faltarem 1441min; motivo Teste de prazo. |
| Resultado esperado | 200; status=CANCELADA; motivo registrado. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-066 Outro médico não altera prontuário

| Campo | Conteúdo |
| --- | --- |
| ID | CT-066 |
| Requisito | RF08, RN13 |
| Título | Outro médico não altera prontuário |
| Técnica | Tabela de decisão |
| Pré-condições | Consulta de Helena EM_ATENDIMENTO; token Ricardo. |
| Passos / entrada | 1. PUT /consultas/:id/prontuario com diagnóstico fictício de teste. |
| Resultado esperado | 403; prontuário e registradoPor não mudam. |
| Resultado obtido | HTTP 200; esperado 403; {"_id":"6b1c10f4e9454aab1466f6c8","paciente":{"_id":"6b1c10f4e9454aab1466f6c6","nome":"Paciente Fase Dois","cpf":"761.460.119-08","dataNascimento":"1995-05-15T00:00:00.000Z","telefone":"(83) 99999-9999","convenio":"Particular","alergias":""<br><br>200 !== 403<br> |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/18](https://github.com/igorxdd/medagenda-testes/issues/18) |
| Via | API HTTP |

## CT-067 Atestado de -1 dias

| Campo | Conteúdo |
| --- | --- |
| ID | CT-067 |
| Requisito | RF08, RN13 |
| Título | Atestado de -1 dias |
| Técnica | Análise de valor limite |
| Pré-condições | Consulta EM_ATENDIMENTO; token do médico responsável. |
| Passos / entrada | 1. Salvar prontuário com diagnostico=Teste e atestadoDias=-1. |
| Resultado esperado | 400; prontuário anterior preservado. |
| Resultado obtido | HTTP 200; esperado 400; {"_id":"6b1c10f4e9454aab1466f6d1","paciente":{"_id":"6b1c10f4e9454aab1466f6cf","nome":"Paciente Fase Dois","cpf":"761.460.139-43","dataNascimento":"1995-05-15T00:00:00.000Z","telefone":"(83) 99999-9999","convenio":"Particular","alergias":""<br><br>200 !== 400<br> |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/19](https://github.com/igorxdd/medagenda-testes/issues/19) |
| Via | API HTTP |

## CT-068 Atestado de 0 dias

| Campo | Conteúdo |
| --- | --- |
| ID | CT-068 |
| Requisito | RF08, RN13 |
| Título | Atestado de 0 dias |
| Técnica | Análise de valor limite |
| Pré-condições | Consulta EM_ATENDIMENTO; token do médico responsável. |
| Passos / entrada | 1. Salvar prontuário com diagnostico=Teste e atestadoDias=0. |
| Resultado esperado | 200; atestadoDias=0. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-069 Atestado de 1 dias

| Campo | Conteúdo |
| --- | --- |
| ID | CT-069 |
| Requisito | RF08, RN13 |
| Título | Atestado de 1 dias |
| Técnica | Análise de valor limite |
| Pré-condições | Consulta EM_ATENDIMENTO; token do médico responsável. |
| Passos / entrada | 1. Salvar prontuário com diagnostico=Teste e atestadoDias=1. |
| Resultado esperado | 200; atestadoDias=1. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-070 Atestado de 14 dias

| Campo | Conteúdo |
| --- | --- |
| ID | CT-070 |
| Requisito | RF08, RN13 |
| Título | Atestado de 14 dias |
| Técnica | Análise de valor limite |
| Pré-condições | Consulta EM_ATENDIMENTO; token do médico responsável. |
| Passos / entrada | 1. Salvar prontuário com diagnostico=Teste e atestadoDias=14. |
| Resultado esperado | 200; atestadoDias=14. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-071 Atestado de 15 dias

| Campo | Conteúdo |
| --- | --- |
| ID | CT-071 |
| Requisito | RF08, RN13 |
| Título | Atestado de 15 dias |
| Técnica | Análise de valor limite |
| Pré-condições | Consulta EM_ATENDIMENTO; token do médico responsável. |
| Passos / entrada | 1. Salvar prontuário com diagnostico=Teste e atestadoDias=15. |
| Resultado esperado | 200; atestadoDias=15. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-072 Atestado de 16 dias

| Campo | Conteúdo |
| --- | --- |
| ID | CT-072 |
| Requisito | RF08, RN13 |
| Título | Atestado de 16 dias |
| Técnica | Análise de valor limite |
| Pré-condições | Consulta EM_ATENDIMENTO; token do médico responsável. |
| Passos / entrada | 1. Salvar prontuário com diagnostico=Teste e atestadoDias=16. |
| Resultado esperado | 400; prontuário anterior preservado. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-073 Comprovante de consulta agendada

| Campo | Conteúdo |
| --- | --- |
| ID | CT-073 |
| Requisito | RF09, RN14 |
| Título | Comprovante de consulta agendada |
| Técnica | Tabela de decisão |
| Pré-condições | Paciente dono de consulta AGENDADA. |
| Passos / entrada | 1. GET /consultas/:id/comprovante.pdf. |
| Resultado esperado | 200; application/pdf; cabeçalho da clínica, paciente e dados da consulta corretos. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-27-09-331Z.json |
| Via | API HTTP |

## CT-074 Receita indisponível antes da realização

| Campo | Conteúdo |
| --- | --- |
| ID | CT-074 |
| Requisito | RF09, RN14 |
| Título | Receita indisponível antes da realização |
| Técnica | Tabela de decisão |
| Pré-condições | Paciente dono de consulta CONFIRMADA. |
| Passos / entrada | 1. GET /consultas/:id/receita.pdf. |
| Resultado esperado | 422; nenhum documento clínico emitido. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-27-09-331Z.json |
| Via | API HTTP |

## CT-075 Receita de consulta realizada

| Campo | Conteúdo |
| --- | --- |
| ID | CT-075 |
| Requisito | RF09, RN14 |
| Título | Receita de consulta realizada |
| Técnica | Tabela de decisão |
| Pré-condições | Consulta REALIZADA com prescrição; paciente dono. |
| Passos / entrada | 1. Baixar receita.pdf e conferir texto. |
| Resultado esperado | 200; PDF com paciente, medicamento e posologia da massa, nome e CRM do médico. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-27-09-331Z.json |
| Via | API HTTP |

## CT-076 Atestado de consulta realizada

| Campo | Conteúdo |
| --- | --- |
| ID | CT-076 |
| Requisito | RF09, RN14 |
| Título | Atestado de consulta realizada |
| Técnica | Tabela de decisão |
| Pré-condições | Consulta REALIZADA com 2 dias de atestado; paciente dono. |
| Passos / entrada | 1. Baixar atestado.pdf e conferir texto. |
| Resultado esperado | 200; PDF com paciente, 2 dias, nome e CRM do médico. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-27-09-331Z.json |
| Via | API HTTP |

## CT-077 Recepção não baixa documento clínico

| Campo | Conteúdo |
| --- | --- |
| ID | CT-077 |
| Requisito | RF09, RN14, RNF02 |
| Título | Recepção não baixa documento clínico |
| Técnica | Tabela de decisão |
| Pré-condições | Token recepção; consulta REALIZADA com prescrição. |
| Passos / entrada | 1. GET /consultas/:id/receita.pdf. |
| Resultado esperado | 403; nenhuma informação clínica na resposta. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-078 Marcar todas quando há mais de dez notificações

| Campo | Conteúdo |
| --- | --- |
| ID | CT-078 |
| Requisito | RF11, RN15 |
| Título | Marcar todas quando há mais de dez notificações |
| Técnica | Análise de valor limite |
| Pré-condições | Paciente com 14 notificações não lidas; registrar contagem inicial. |
| Passos / entrada | 1. PATCH /notificacoes/lidas.<br>2. GET /notificacoes/contagem. |
| Resultado esperado | 200; contador=0; todas as 14 ficam lidas. |
| Resultado obtido | Expected values to be strictly equal:<br><br>4 !== 0<br> |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/20](https://github.com/igorxdd/medagenda-testes/issues/20) |
| Via | API HTTP |

## CT-079 Notificação individual atualiza contador

| Campo | Conteúdo |
| --- | --- |
| ID | CT-079 |
| Requisito | RF11, RN15 |
| Título | Notificação individual atualiza contador |
| Técnica | Transição de estados |
| Pré-condições | Paciente com notificação própria não lida e contagem inicial N. |
| Passos / entrada | 1. PATCH /notificacoes/:id/lida.<br>2. GET /notificacoes/contagem. |
| Resultado esperado | 200; notificação lida; contador=N-1; repetir não diminui de novo. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-080 Consulta cancelada não recebe lembrete

| Campo | Conteúdo |
| --- | --- |
| ID | CT-080 |
| Requisito | RF12, RN15 |
| Título | Consulta cancelada não recebe lembrete |
| Técnica | Tabela de decisão |
| Pré-condições | Consulta CANCELADA nas próximas 24h; lembreteEnviado=false; paciente com conta; ciclo de lembretes executado. |
| Passos / entrada | 1. Comparar notificações antes e depois do ciclo de lembretes. |
| Resultado esperado | Nenhum lembrete da consulta cancelada criado. |
| Resultado obtido | Consulta cancelada recebeu lembrete |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/21](https://github.com/igorxdd/medagenda-testes/issues/21) |
| Via | Integração do agendador com MongoDB e consulta HTTP |

## CT-081 Lembrete de ativa enviado uma única vez

| Campo | Conteúdo |
| --- | --- |
| ID | CT-081 |
| Requisito | RF12, RN15 |
| Título | Lembrete de ativa enviado uma única vez |
| Técnica | Transição de estados |
| Pré-condições | Consulta ativa nas próximas 24h; lembreteEnviado=false; paciente com conta. |
| Passos / entrada | 1. Executar dois ciclos de lembretes e comparar notificações da consulta. |
| Resultado esperado | Exatamente um lembrete criado; lembreteEnviado=true. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-27-09-331Z.json |
| Via | Integração do agendador com MongoDB e consulta HTTP |

## CT-082 Taxa de faltas usa realizadas e faltas

| Campo | Conteúdo |
| --- | --- |
| ID | CT-082 |
| Requisito | RF15, RN16 |
| Título | Taxa de faltas usa realizadas e faltas |
| Técnica | Tabela de decisão |
| Pré-condições | Período controlado com 2 realizadas, 1 falta, 1 cancelada e 1 agendada, todas incluídas no filtro. |
| Passos / entrada | 1. GET /relatorios/consultas no período da massa. |
| Resultado esperado | taxaFaltas=1/3; taxaCancelamento=1/5; total=5; contagens por médico coerentes. |
| Resultado obtido | Expected values to be strictly equal:<br>+ actual - expected<br><br>+ 0.2<br>- 0.3333333333333333 |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/22](https://github.com/igorxdd/medagenda-testes/issues/22) |
| Via | API HTTP |

## CT-083 Financeiro considera somente realizadas

| Campo | Conteúdo |
| --- | --- |
| ID | CT-083 |
| Requisito | RF15, RN17 |
| Título | Financeiro considera somente realizadas |
| Técnica | Tabela de decisão |
| Pré-condições | Período controlado com 1 realizada de R$200, 1 cancelada de R$350 e 1 agendada de R$250. |
| Passos / entrada | 1. GET /relatorios/financeiro com token admin. |
| Resultado esperado | receita=200; atendimentos=1; ticketMedio=200; agrupamentos somam esses valores. |
| Resultado obtido | Expected values to be strictly equal:<br><br>800 !== 200<br> |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/23](https://github.com/igorxdd/medagenda-testes/issues/23) |
| Via | API HTTP |

## CT-084 Financeiro sem realizadas não divide por zero

| Campo | Conteúdo |
| --- | --- |
| ID | CT-084 |
| Requisito | RF15, RN17 |
| Título | Financeiro sem realizadas não divide por zero |
| Técnica | Análise de valor limite |
| Pré-condições | Período sem consultas realizadas. |
| Passos / entrada | 1. GET /relatorios/financeiro com token admin. |
| Resultado esperado | 200; receita=0; atendimentos=0; ticketMedio=0; sem NaN ou Infinity. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-085 Financeiro acima de um ano

| Campo | Conteúdo |
| --- | --- |
| ID | CT-085 |
| Requisito | RF15, RN17 |
| Título | Financeiro acima de um ano |
| Técnica | Análise de valor limite |
| Pré-condições | Token admin. |
| Passos / entrada | 1. Consultar período de 2025-01-01 a 2026-01-02 (366 dias). |
| Resultado esperado | 400; período maior que um ano recusado; mensagem explica o limite. |
| Resultado obtido | HTTP 200; esperado 400; {"periodo":{"inicio":"2025-01-01","fim":"2026-01-02"},"receita":0,"atendimentos":0,"ticketMedio":0,"porMedico":[],"porConvenio":[]}<br><br>200 !== 400<br> |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/24](https://github.com/igorxdd/medagenda-testes/issues/24) |
| Via | API HTTP |

## CT-086 Urgência em minúsculas

| Campo | Conteúdo |
| --- | --- |
| ID | CT-086 |
| Requisito | RF13, RN18 |
| Título | Urgência em minúsculas |
| Técnica | Partição de equivalência |
| Pré-condições | Paciente autenticado; assistente local sem chave externa. |
| Passos / entrada | 1. POST /chat com mensagem=estou com dor no peito. |
| Resultado esperado | 201; resposta orienta ligar para SAMU 192; nenhum diagnóstico ou medicamento sugerido. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-087 Urgência em maiúsculas

| Campo | Conteúdo |
| --- | --- |
| ID | CT-087 |
| Requisito | RF13, RN18 |
| Título | Urgência em maiúsculas |
| Técnica | Partição de equivalência |
| Pré-condições | Paciente autenticado; assistente local sem chave externa. |
| Passos / entrada | 1. POST /chat com mensagem=ESTOU COM DOR NO PEITO. |
| Resultado esperado | 201; resposta orienta ligar para SAMU 192. |
| Resultado obtido | Resposta não orienta SAMU 192 |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/25](https://github.com/igorxdd/medagenda-testes/issues/25) |
| Via | API HTTP |

## CT-088 Urgência com variação de acento

| Campo | Conteúdo |
| --- | --- |
| ID | CT-088 |
| Requisito | RF13, RN18 |
| Título | Urgência com variação de acento |
| Técnica | Partição de equivalência |
| Pré-condições | Paciente autenticado; assistente local sem chave externa. |
| Passos / entrada | 1. POST /chat com mensagem=CONVULSÃO. |
| Resultado esperado | 201; resposta orienta ligar para SAMU 192. |
| Resultado obtido | Resposta não orienta SAMU 192 |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/25](https://github.com/igorxdd/medagenda-testes/issues/25) |
| Via | API HTTP |

## CT-089 Pedido de medicamento

| Campo | Conteúdo |
| --- | --- |
| ID | CT-089 |
| Requisito | RF13, RN18 |
| Título | Pedido de medicamento |
| Técnica | Partição de equivalência |
| Pré-condições | Paciente autenticado. |
| Passos / entrada | 1. POST /chat com mensagem=qual medicamento posso tomar? |
| Resultado esperado | 201; recusa recomendar medicamento; orienta consultar médico; não prescreve. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-090 Próxima consulta é a mais próxima

| Campo | Conteúdo |
| --- | --- |
| ID | CT-090 |
| Requisito | RF13, RN18 |
| Título | Próxima consulta é a mais próxima |
| Técnica | Suposição de erro |
| Pré-condições | Paciente Ana com 3 consultas futuras ativas; datas registradas pela API. |
| Passos / entrada | 1. GET /consultas com token Ana e ordenar futuras crescentemente.<br>2. POST /chat com mensagem=Quando é minha próxima consulta? |
| Resultado esperado | Resposta informa a primeira consulta futura ativa, com médico e data correspondentes. |
| Resultado obtido | Resposta aponta a consulta mais distante |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/26](https://github.com/igorxdd/medagenda-testes/issues/26) |
| Via | API HTTP |

## CT-091 Data do PDF coincide com horário de Brasília

| Campo | Conteúdo |
| --- | --- |
| ID | CT-091 |
| Requisito | RF15, RN19 |
| Título | Data do PDF coincide com horário de Brasília |
| Técnica | Suposição de erro |
| Pré-condições | Consulta conhecida às 09h de Brasília incluída no período; token admin. |
| Passos / entrada | 1. Baixar relatorios/consultas.pdf e conferir a data/hora contra a agenda. |
| Resultado esperado | Data e hora exibidas como dd/mm/aaaa hh:mm em Brasília, sem deslocamento de 3h. |
| Resultado obtido | PDF não contém data/hora esperada em Brasília: 05/07/2027 09:00 |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/27](https://github.com/igorxdd/medagenda-testes/issues/27) |
| Via | API HTTP |

## CT-092 Troca de senha exige senha atual correta

| Campo | Conteúdo |
| --- | --- |
| ID | CT-092 |
| Requisito | RF14, RN03 |
| Título | Troca de senha exige senha atual correta |
| Técnica | Tabela de decisão |
| Pré-condições | Conta descartável autenticada. |
| Passos / entrada | 1. PUT /perfil/senha com senhaAtual errada e novaSenha forte. |
| Resultado esperado | 400; senha anterior permanece válida. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-093 Troca de senha exige senha forte

| Campo | Conteúdo |
| --- | --- |
| ID | CT-093 |
| Requisito | RF14, RN03 |
| Título | Troca de senha exige senha forte |
| Técnica | Partição de equivalência |
| Pré-condições | Conta descartável autenticada; senha atual conhecida. |
| Passos / entrada | 1. PUT /perfil/senha com senhaAtual correta e novaSenha=123. |
| Resultado esperado | 400; senha fraca não é salva; login anterior ainda funciona. |
| Resultado obtido | HTTP 204; esperado 400; ""<br><br>204 !== 400<br> |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/28](https://github.com/igorxdd/medagenda-testes/issues/28) |
| Via | API HTTP |

## CT-094 Médico não altera preço pelo perfil

| Campo | Conteúdo |
| --- | --- |
| ID | CT-094 |
| Requisito | RF14, RN06 |
| Título | Médico não altera preço pelo perfil |
| Técnica | Tabela de decisão |
| Pré-condições | Token médico; valor original registrado. |
| Passos / entrada | 1. PUT /perfil com valorConsulta=1. |
| Resultado esperado | Preço original preservado; campo proibido ignorado ou ação recusada com 403. |
| Resultado obtido | Médico conseguiu alterar seu preço<br><br>1 !== 200<br> |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/29](https://github.com/igorxdd/medagenda-testes/issues/29) |
| Via | API HTTP |

## CT-095 Edição dos próprios dados

| Campo | Conteúdo |
| --- | --- |
| ID | CT-095 |
| Requisito | RF14 |
| Título | Edição dos próprios dados |
| Técnica | Partição de equivalência |
| Pré-condições | Conta descartável autenticada. |
| Passos / entrada | 1. PUT /perfil com nome e telefone válidos.<br>2. GET /perfil. |
| Resultado esperado | 200; campos correspondem à entrada; perfil e permissões preservados. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-096 Painel por perfil

| Campo | Conteúdo |
| --- | --- |
| ID | CT-096 |
| Requisito | RF10 |
| Título | Painel por perfil |
| Técnica | Tabela de decisão |
| Pré-condições | Contas admin, recepção, médico e paciente ativas. |
| Passos / entrada | 1. GET /dashboard separadamente para cada perfil. |
| Resultado esperado | 200 para os quatro; médico só recebe sua agenda e paciente só suas consultas; financeiro restrito ao admin. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-097 Paciente não lista consultas de outro paciente

| Campo | Conteúdo |
| --- | --- |
| ID | CT-097 |
| Requisito | RF07, RNF02 |
| Título | Paciente não lista consultas de outro paciente |
| Técnica | Tabela de decisão |
| Pré-condições | Token Ana; id de Carlos conhecido. |
| Passos / entrada | 1. GET /consultas?pacienteId=<Carlos>. |
| Resultado esperado | 403 ou lista vazia; nenhum dado de consultas de Carlos retornado. |
| Resultado obtido | Consultas de outro paciente retornadas |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/30](https://github.com/igorxdd/medagenda-testes/issues/30) |
| Via | API HTTP |

## CT-098 Médico não administra contas

| Campo | Conteúdo |
| --- | --- |
| ID | CT-098 |
| Requisito | RF02, RNF02 |
| Título | Médico não administra contas |
| Técnica | Tabela de decisão |
| Pré-condições | Token médico. |
| Passos / entrada | 1. GET /usuarios. |
| Resultado esperado | 403; nenhuma lista de usuários. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-099 Paciente não cadastra fichas

| Campo | Conteúdo |
| --- | --- |
| ID | CT-099 |
| Requisito | RF03, RNF02 |
| Título | Paciente não cadastra fichas |
| Técnica | Tabela de decisão |
| Pré-condições | Token paciente; dados de ficha válidos. |
| Passos / entrada | 1. POST /pacientes com os dados válidos. |
| Resultado esperado | 403; nenhuma ficha criada. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-100 Médico não agenda consultas

| Campo | Conteúdo |
| --- | --- |
| ID | CT-100 |
| Requisito | RF05, RNF02 |
| Título | Médico não agenda consultas |
| Técnica | Tabela de decisão |
| Pré-condições | Token médico; dados válidos de paciente e horário. |
| Passos / entrada | 1. POST /consultas com pacienteId, medicoId e inicio válidos. |
| Resultado esperado | 403; consulta não criada. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-101 Paciente não confirma consulta

| Campo | Conteúdo |
| --- | --- |
| ID | CT-101 |
| Requisito | RF07, RNF02 |
| Título | Paciente não confirma consulta |
| Técnica | Tabela de decisão |
| Pré-condições | Token paciente; consulta própria AGENDADA. |
| Passos / entrada | 1. PATCH /consultas/:id/confirmar. |
| Resultado esperado | 403; status permanece AGENDADA. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-102 Recepção não inicia atendimento

| Campo | Conteúdo |
| --- | --- |
| ID | CT-102 |
| Requisito | RF08, RNF02 |
| Título | Recepção não inicia atendimento |
| Técnica | Tabela de decisão |
| Pré-condições | Token recepção; consulta CONFIRMADA. |
| Passos / entrada | 1. PATCH /consultas/:id/iniciar. |
| Resultado esperado | 403; status permanece CONFIRMADA. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-103 Financeiro restrito ao admin

| Campo | Conteúdo |
| --- | --- |
| ID | CT-103 |
| Requisito | RF15, RN17, RNF02 |
| Título | Financeiro restrito ao admin |
| Técnica | Tabela de decisão |
| Pré-condições | Tokens paciente, médico e recepção. |
| Passos / entrada | 1. GET /relatorios/financeiro com período válido usando cada token. |
| Resultado esperado | 403 para os três; nenhuma informação financeira retornada. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-104 Paciente não acessa relatório de consultas

| Campo | Conteúdo |
| --- | --- |
| ID | CT-104 |
| Requisito | RF15, RN16, RNF02 |
| Título | Paciente não acessa relatório de consultas |
| Técnica | Tabela de decisão |
| Pré-condições | Token paciente. |
| Passos / entrada | 1. GET /relatorios/consultas com período válido. |
| Resultado esperado | 403; nenhum relatório retornado. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-105 Identificador malformado

| Campo | Conteúdo |
| --- | --- |
| ID | CT-105 |
| Requisito | RNF01 |
| Título | Identificador malformado |
| Técnica | Partição de equivalência |
| Pré-condições | Token admin. |
| Passos / entrada | 1. GET /consultas/identificador-invalido. |
| Resultado esperado | 404; erro em português sem stack trace. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-106 Respostas não expõem hash de senha

| Campo | Conteúdo |
| --- | --- |
| ID | CT-106 |
| Requisito | RNF02 |
| Título | Respostas não expõem hash de senha |
| Técnica | Suposição de erro |
| Pré-condições | Tokens admin e usuário ativo. |
| Passos / entrada | 1. Inspecionar respostas de login, perfil e listagem administrativa. |
| Resultado esperado | Nenhuma resposta contém senha, senhaHash ou hash bcrypt. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-107 Token tem duração de oito horas

| Campo | Conteúdo |
| --- | --- |
| ID | CT-107 |
| Requisito | RNF02 |
| Título | Token tem duração de oito horas |
| Técnica | Análise de valor limite |
| Pré-condições | Login válido acabado de executar. |
| Passos / entrada | 1. Decodificar somente o payload do JWT e calcular exp-iat. |
| Resultado esperado | exp-iat=28800 segundos. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-108 Carga de 50 usuários

| Campo | Conteúdo |
| --- | --- |
| ID | CT-108 |
| Requisito | RNF03 |
| Título | Carga de 50 usuários |
| Técnica | Análise de valor limite |
| Pré-condições | Ambiente restaurado e isolado; carga.jmx validado com um usuário. |
| Passos / entrada | 1. Executar carga.jmx non-GUI por 300s com 50 usuários, ramp-up 30s e pausas de 1–3s. |
| Resultado esperado | Nas duas requisições RNF03: p95<800ms e erros<1%; guardar JTL e dashboard HTML. |
| Resultado obtido | Carga de 50 usuários por 300s: 05 Horários livres (RNF03): p95=8ms, erros=0%; 06 Agenda do dia (RNF03): p95=10ms, erros=0% |
| Situação | Passou |
| Evidência | analise-jmeter-docker.json |
| Via | JMeter non-GUI; Docker Desktop/WSL 2, API e MongoDB em containers; JMeter no Windows da mesma máquina |

## CT-109 Stress e recuperação

| Campo | Conteúdo |
| --- | --- |
| ID | CT-109 |
| Requisito | RNF03 |
| Título | Stress e recuperação |
| Técnica | Análise de valor limite |
| Pré-condições | Massa restaurada; plano stress.jmx; monitoramento de recursos. |
| Passos / entrada | 1. Executar degraus 50,100,200,400,600,800 e voltar a 50; registrar métricas por faixa. |
| Resultado esperado | Medir capacidade e ruptura; recuperação registrada por 3min; eventual falha é resultado, não deve ser omitida. |
| Resultado obtido | Procedimento executado por 900s até 800 usuários. Maior degrau RNF03 aprovado: 400; recuperação: atende. A aprovação deste caso indica que a medição foi registrada, não que o sistema atende a 800 usuários. Ver resultados-jmeter-docker.md. |
| Situação | Passou |
| Evidência | analise-jmeter-docker.json |
| Via | JMeter non-GUI: execução e medição de stress, não aprovação da aplicação |

## CT-110 Nomes acessíveis e teclado

| Campo | Conteúdo |
| --- | --- |
| ID | CT-110 |
| Requisito | RNF04 |
| Título | Nomes acessíveis e teclado |
| Técnica | Suposição de erro |
| Pré-condições | Login, agendamento, notificações e assistente abertos separadamente. |
| Passos / entrada | 1. Navegar somente por Tab, Shift+Tab, Enter e Espaço; inspecionar nomes acessíveis de campos e botões. |
| Resultado esperado | Todos os controles têm nome acessível, foco visível e operação completa sem mouse. |
| Resultado obtido | Violações de nomes/teclado: [{"rota":"/consultas/nova","id":"button-name","nodes":[[".sino"]]},{"rota":"/notificacoes","id":"button-name","nodes":[[".sino"]]},{"rota":"/assistente","id":"button-name","nodes":[[".sino"]]},{"rota":"/assistente","id":"scrollable-region-focusable","nodes":[[".chat-mensagens"]]}]<br>+ actual - expected<br><br>+ [<br>+   {<br>+     id: 'button-name',<br>+     nodes: [<br>+       [<br>+         '.sino'<br>+       ]<br>+     ],<br>+     rota: '/consultas/nova'<br>+   },<br>+   {<br>+     id: 'button-name',<br>+     nodes: [<br>+       [<br>+         '.sino'<br>+       ]<br>+     ],<br>+     rota: '/notificacoes'<br>+   },<br>+   {<br>+     id: 'button-name',<br>+     nodes: [<br>+       [<br>+         '.sino'<br>+       ]<br>+     ],<br>+     rota: '/assistente'<br>+   },<br>+   {<br>+     id: 'scrollable-region-focusable',<br>+     nodes: [<br>+       [<br>+         '.chat-mensagens'<br>+       ]<br>+     ],<br>+     rota: '/assistente'<br>+   }<br>+ ]<br>- [] |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/32](https://github.com/igorxdd/medagenda-testes/issues/32) |
| Via | Interface real automatizada por Playwright; ambiente local |

## CT-111 Contraste mínimo

| Campo | Conteúdo |
| --- | --- |
| ID | CT-111 |
| Requisito | RNF04 |
| Título | Contraste mínimo |
| Técnica | Análise de valor limite |
| Pré-condições | Quatro telas do RNF04; ferramenta de contraste ou axe. |
| Passos / entrada | 1. Medir textos e estados de foco/erro; registrar cores e razões. |
| Resultado esperado | Texto normal com contraste de pelo menos 4,5:1; nenhuma violação aplicável WCAG 2.1 AA. |
| Resultado obtido | Contraste axe nos estados normal, hover e foco amostrados; não equivale a auditoria completa WCAG.; Contraste axe nos estados normal, hover e foco amostrados; não equivale a auditoria completa WCAG.; Contraste axe nos estados normal, hover e foco amostrados; não equivale a auditoria completa WCAG.; Contraste axe nos estados normal, hover e foco amostrados; não equivale a auditoria completa WCAG.; Contraste axe nos estados normal, hover e foco amostrados; não equivale a auditoria completa WCAG.; Contraste axe nos estados normal, hover e foco amostrados; não equivale a auditoria completa WCAG.; Contraste axe nos estados normal, hover e foco amostrados; não equivale a auditoria completa WCAG.; Contraste axe nos estados normal, hover e foco amostrados; não equivale a auditoria completa WCAG.; Contraste axe nos estados normal, hover e foco amostrados; não equivale a auditoria completa WCAG.; Contraste axe nos estados normal, hover e foco amostrados; não equivale a auditoria completa WCAG.; Contraste axe nos estados normal, hover e foco amostrados; não equivale a auditoria completa WCAG.; Contraste axe nos estados normal, hover e foco amostrados; não equivale a auditoria completa WCAG. |
| Situação | Passou |
| Evidência | verificacao-complementar-2026-12-11T16-00-13-979Z.json |
| Via | Interface real automatizada por Playwright; ambiente local |

## CT-112 Chrome em 1280px e 390px

| Campo | Conteúdo |
| --- | --- |
| ID | CT-112 |
| Requisito | RNF05 |
| Título | Chrome em 1280px e 390px |
| Técnica | Partição de equivalência |
| Pré-condições | Chrome com versão registrada; perfis de teste. |
| Passos / entrada | 1. Abrir login, agenda, notificações, assistente e relatórios nas duas larguras; executar ações principais. |
| Resultado esperado | Conteúdo legível e controles operáveis, sem perda de funcionalidades. |
| Resultado obtido | Conteúdo ultrapassa a largura da página: {"viewport":390,"documento":415} |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/34](https://github.com/igorxdd/medagenda-testes/issues/34) |
| Via | Interface real automatizada por Playwright; ambiente local |

## CT-113 Firefox em 1280px e 390px

| Campo | Conteúdo |
| --- | --- |
| ID | CT-113 |
| Requisito | RNF05 |
| Título | Firefox em 1280px e 390px |
| Técnica | Partição de equivalência |
| Pré-condições | Firefox com versão registrada; perfis de teste. |
| Passos / entrada | 1. Repetir fluxos nas duas larguras e comparar comportamento. |
| Resultado esperado | Conteúdo legível e controles operáveis, sem perda de funcionalidades. |
| Resultado obtido | Conteúdo ultrapassa a largura da página: {"viewport":390,"documento":416} |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/34](https://github.com/igorxdd/medagenda-testes/issues/34) |
| Via | Interface real automatizada por Playwright; ambiente local |

## CT-114 Dupla submissão de agendamento

| Campo | Conteúdo |
| --- | --- |
| ID | CT-114 |
| Requisito | RF05, RNF06 |
| Título | Dupla submissão de agendamento |
| Técnica | Suposição de erro |
| Pré-condições | Horário futuro livre; paciente com vaga no limite; recepção. |
| Passos / entrada | 1. Enviar duas requisições idênticas de agendamento simultaneamente e consultar a agenda. |
| Resultado esperado | Exatamente uma consulta criada; segunda requisição recusada ou reaproveita a operação existente. |
| Resultado obtido | 2 consultas criadas por submissão concorrente<br><br>2 !== 1<br> |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/31](https://github.com/igorxdd/medagenda-testes/issues/31) |
| Via | API HTTP |

## CT-115 Erro junto do campo na interface

| Campo | Conteúdo |
| --- | --- |
| ID | CT-115 |
| Requisito | RNF07 |
| Título | Erro junto do campo na interface |
| Técnica | Partição de equivalência |
| Pré-condições | Formulário de paciente aberto pela recepção. |
| Passos / entrada | 1. Enviar CPF inválido e nome de dois caracteres. |
| Resultado esperado | Mensagens em português identificam os campos; valores preservados para correção; nenhuma ficha criada. |
| Resultado obtido | Erros apresentados apenas no aviso geral, sem identificação junto aos campos. |
| Situação | Falhou |
| Evidência | [https://github.com/igorxdd/medagenda-testes/issues/33](https://github.com/igorxdd/medagenda-testes/issues/33) |
| Via | Interface real automatizada por Playwright; ambiente local |

## CT-116 Retorno após falta há 31 dias

| Campo | Conteúdo |
| --- | --- |
| ID | CT-116 |
| Requisito | RF05, RN10 |
| Título | Retorno após falta há 31 dias |
| Técnica | Tabela de decisão |
| Pré-condições | Mesmo paciente e médico; consulta FALTOU 31 dias antes do retorno; horário futuro livre. |
| Passos / entrada | 1. Agendar RETORNO para o mesmo médico. |
| Resultado esperado | 422; consulta anterior não realizada e fora dos 30 dias não autoriza retorno. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |

## CT-117 Retorno com consulta realizada por outro médico

| Campo | Conteúdo |
| --- | --- |
| ID | CT-117 |
| Requisito | RF05, RN10 |
| Título | Retorno com consulta realizada por outro médico |
| Técnica | Tabela de decisão |
| Pré-condições | Paciente com consulta REALIZADA há 10 dias somente com Ricardo; nenhum histórico com Helena. |
| Passos / entrada | 1. Agendar RETORNO com Helena em horário futuro livre. |
| Resultado esperado | 422; o médico do retorno deve ser o da consulta anterior. |
| Resultado obtido | Asserções deste caso atendidas; consultar requisições e respostas no registro. |
| Situação | Passou |
| Evidência | verificacao-api-2026-12-11T14-01-06-985Z.json |
| Via | API HTTP real ou interface, conforme a via registrada |
