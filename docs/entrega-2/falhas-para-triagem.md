# Falhas reproduzidas para triagem

Cada item abaixo corresponde a um caso reprovado, não necessariamente a um defeito distinto. A reprodução foi revisada e as novas issues foram publicadas, preservando as Issues #1–#4. Consultar [índice de issues](issues-registradas.md).

## CT-001 Conta desativada não entra

- Issue: [#1](https://github.com/igorxdd/medagenda-testes/issues/1).

- Requisito: RF01, RN04.
- Severidade sugerida: Alta; prioridade sugerida: alta. Validar na triagem do grupo.
- Ambiente: v20.20.2, API HTTP, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Seed restaurado; conta Pedro desativada.
- Resultado esperado: 401, mensagem em português e nenhum token emitido.
- Resultado obtido: HTTP 200; esperado 401; {"usuario":{"_id":"6b1bffd1a223ac666cb56456","nome":"Pedro Santos","email":"pedro.santos@medagenda.dev","perfil":"SECRETARIA","telefone":"(83) 98822-3002","ativo":false,"crm":"","especialidade":"","valorConsulta":0,"duracaoConsulta":30,"age  200 !== 401 
- Frequência nas rodadas salvas: 2/2; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T14:01:07.517Z (UTC).
- Evidência: [verificacao-api-2026-12-11T14-01-06-985Z.json](evidencias/verificacao-api-2026-12-11T14-01-06-985Z.json), entrada CT-001.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

```json
{
  "hora": "2026-12-11T14:01:07.590Z",
  "perfil": "sem token",
  "metodo": "POST",
  "rota": "/auth/login",
  "entrada": {
    "email": "pedro.santos@medagenda.dev"
  },
  "status": 200,
  "resposta": {
    "usuario": {
      "_id": "6b1bffd1a223ac666cb56456",
      "nome": "Pedro Santos",
      "email": "pedro.santos@medagenda.dev",
      "perfil": "SECRETARIA",
      "telefone": "(83) 98822-3002",
      "ativo": false,
      "crm": "",
      "especialidade": "",
      "valorConsulta": 0,
      "duracaoConsulta": 30,
      "agenda": [],
      "createdAt": "2026-12-11T13:51:13.564Z",
      "updatedAt": "2026-12-11T13:51:13.564Z"
    }
  },
  "ms": 73
}
```

## CT-002 Recepção não recebe prontuário

- Issue: [#2](https://github.com/igorxdd/medagenda-testes/issues/2).

- Requisito: RF08, RNF02.
- Severidade sugerida: Crítica; prioridade sugerida: alta. Validar na triagem do grupo.
- Ambiente: v20.20.2, API HTTP, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Consulta realizada com prontuário conhecida; token da recepção.
- Resultado esperado: A recepção pode receber os dados administrativos, mas a resposta não contém prontuario nem seus campos clínicos.
- Resultado obtido: Prontuário retornado à recepção
- Frequência nas rodadas salvas: 2/2; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T14:01:07.604Z (UTC).
- Evidência: [verificacao-api-2026-12-11T14-01-06-985Z.json](evidencias/verificacao-api-2026-12-11T14-01-06-985Z.json), entrada CT-002.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

```json
{
  "hora": "2026-12-11T14:01:07.633Z",
  "perfil": "recepcao",
  "metodo": "GET",
  "rota": "/consultas/6b1c0223baecdd49fc6062d2",
  "status": 200,
  "resposta": {
    "_id": "6b1c0223baecdd49fc6062d2",
    "paciente": {
      "_id": "6b1c0223baecdd49fc6062d0",
      "nome": "Paciente Fase Dois",
      "cpf": "757.667.605-15",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "telefone": "(83) 99999-9999",
      "convenio": "Particular",
      "alergias": ""
    },
    "medico": {
      "_id": "6b1bffd1a223ac666cb5644e",
      "nome": "Dra. Helena Costa",
      "crm": "CRM/PB 10234",
      "especialidade": "Clínica Geral"
    },
    "inicio": "2027-02-15T17:00:00.000Z",
    "fim": "2027-02-15T17:30:00.000Z",
    "tipo": "PRIMEIRA",
    "status": "REALIZADA",
    "motivo": "",
    "valor": 200,
    "convenio": "Particular",
    "motivoCancelamento": "",
    "prontuario": {
      "diagnostico": "Dado clínico fictício",
      "atestadoDias": 0,
      "prescricao": []
    },
    "lembreteEnviado": false,
    "createdAt": "2026-12-11T14:01:07.621Z",
    "updatedAt": "2026-12-11T14:01:07.621Z",
    "__v": 0
  },
  "ms": 9
}
```

## CT-003 Busca por CPF completo sem pontuação

- Issue: [#3](https://github.com/igorxdd/medagenda-testes/issues/3).

- Requisito: RF03.
- Severidade sugerida: Média; prioridade sugerida: média. Validar na triagem do grupo.
- Ambiente: v20.20.2, API HTTP, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Token da recepção; CPF de uma ficha do seed conhecido.
- Resultado esperado: 200; inclui exatamente a ficha com esse CPF.
- Resultado obtido: Ficha não encontrada pelo CPF sem pontuação
- Frequência nas rodadas salvas: 2/2; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T14:01:07.641Z (UTC).
- Evidência: [verificacao-api-2026-12-11T14-01-06-985Z.json](evidencias/verificacao-api-2026-12-11T14-01-06-985Z.json), entrada CT-003.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

```json
{
  "hora": "2026-12-11T14:01:07.651Z",
  "perfil": "recepcao",
  "metodo": "GET",
  "rota": "/pacientes?busca=75766764340",
  "status": 200,
  "resposta": [],
  "ms": 7
}
```

## CT-004 Relatório inclui o último dia

- Issue: [#4](https://github.com/igorxdd/medagenda-testes/issues/4).

- Requisito: RF15, RN16.
- Severidade sugerida: Alta; prioridade sugerida: alta. Validar na triagem do grupo.
- Ambiente: v20.20.2, API HTTP, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Token admin; há consultas na data D.
- Resultado esperado: 200; inclui todas as consultas de D, inclusive após 00h; total igual à contagem independente da agenda de D.
- Resultado obtido: Consulta no dia final foi excluída
- Frequência nas rodadas salvas: 2/2; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T14:01:07.659Z (UTC).
- Evidência: [verificacao-api-2026-12-11T14-01-06-985Z.json](evidencias/verificacao-api-2026-12-11T14-01-06-985Z.json), entrada CT-004.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

```json
{
  "hora": "2026-12-11T14:01:07.690Z",
  "perfil": "admin",
  "metodo": "GET",
  "rota": "/relatorios/consultas?inicio=2027-03-15&fim=2027-03-15",
  "status": 200,
  "resposta": {
    "periodo": {
      "inicio": "2027-03-15",
      "fim": "2027-03-15"
    },
    "total": 0,
    "porStatus": {
      "AGENDADA": 0,
      "CONFIRMADA": 0,
      "EM_ATENDIMENTO": 0,
      "REALIZADA": 0,
      "CANCELADA": 0,
      "FALTOU": 0
    },
    "taxaFaltas": 0,
    "taxaCancelamento": 0,
    "porMedico": [],
    "consultas": []
  },
  "ms": 6
}
```

## CT-013 Recepção não cria conta de paciente

- Issue: [#5](https://github.com/igorxdd/medagenda-testes/issues/5).

- Requisito: RF02, RN01.
- Severidade sugerida: Alta; prioridade sugerida: alta. Validar na triagem do grupo.
- Ambiente: v20.20.2, API HTTP, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Token da recepção; ficha sem conta; e-mail único.
- Resultado esperado: 403; nenhuma conta criada.
- Resultado obtido: HTTP 201; esperado 403; {"nome":"Recepção Teste","email":"conta.1797001459288.2@teste.invalid","perfil":"PACIENTE","telefone":"","ativo":true,"crm":"","especialidade":"","valorConsulta":0,"duracaoConsulta":30,"paciente":"6b1c10f3e9454aab1466f64e","_id":"6b1c10f3a2  201 !== 403 
- Frequência nas rodadas salvas: 3/3; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T15:04:19.277Z (UTC).
- Evidência: [verificacao-api-2026-12-11T15-04-18-822Z.json](evidencias/verificacao-api-2026-12-11T15-04-18-822Z.json), entrada CT-013.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

```json
{
  "hora": "2026-12-11T15:04:19.365Z",
  "perfil": "recepcao",
  "metodo": "POST",
  "rota": "/usuarios",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <TOKEN_DO_PERFIL>"
  },
  "entrada": {
    "nome": "Recepção Teste",
    "email": "conta.1797001459288.2@teste.invalid",
    "perfil": "PACIENTE",
    "pacienteId": "6b1c10f3e9454aab1466f64e"
  },
  "status": 201,
  "resposta": {
    "nome": "Recepção Teste",
    "email": "conta.1797001459288.2@teste.invalid",
    "perfil": "PACIENTE",
    "telefone": "",
    "ativo": true,
    "crm": "",
    "especialidade": "",
    "valorConsulta": 0,
    "duracaoConsulta": 30,
    "paciente": "6b1c10f3e9454aab1466f64e",
    "_id": "6b1c10f3a223ac666cb9fa27",
    "agenda": [],
    "createdAt": "2026-12-11T15:04:19.362Z",
    "updatedAt": "2026-12-11T15:04:19.362Z"
  },
  "ms": 77
}
```

## CT-027 CPF com dígitos verificadores inválidos

- Issue: [#6](https://github.com/igorxdd/medagenda-testes/issues/6).

- Requisito: RF03, RN05.
- Severidade sugerida: Média; prioridade sugerida: média. Validar na triagem do grupo.
- Ambiente: v20.20.2, API HTTP, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Token recepção; CPF 123.456.789-00 não cadastrado.
- Resultado esperado: 400; nenhum paciente cadastrado com CPF inválido.
- Resultado obtido: HTTP 201; esperado 400; {"nome":"Paciente Fase Dois","cpf":"123.456.789-00","dataNascimento":"1995-05-15T00:00:00.000Z","sexo":"OUTRO","telefone":"(83) 99999-9999","email":"","convenio":"Particular","carteirinha":"","alergias":"","observacoes":"","_id":"6b1c10f3a2  201 !== 400 
- Frequência nas rodadas salvas: 3/3; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T15:04:19.378Z (UTC).
- Evidência: [verificacao-api-2026-12-11T15-04-18-822Z.json](evidencias/verificacao-api-2026-12-11T15-04-18-822Z.json), entrada CT-027.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

```json
{
  "hora": "2026-12-11T15:04:19.383Z",
  "perfil": "recepcao",
  "metodo": "POST",
  "rota": "/pacientes",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <TOKEN_DO_PERFIL>"
  },
  "entrada": {
    "nome": "Paciente Fase Dois",
    "cpf": "123.456.789-00",
    "dataNascimento": "1995-05-15",
    "telefone": "(83) 99999-9999"
  },
  "status": 201,
  "resposta": {
    "nome": "Paciente Fase Dois",
    "cpf": "123.456.789-00",
    "dataNascimento": "1995-05-15T00:00:00.000Z",
    "sexo": "OUTRO",
    "telefone": "(83) 99999-9999",
    "email": "",
    "convenio": "Particular",
    "carteirinha": "",
    "alergias": "",
    "observacoes": "",
    "_id": "6b1c10f3a223ac666cb9fa29",
    "createdAt": "2026-12-11T15:04:19.381Z",
    "updatedAt": "2026-12-11T15:04:19.381Z",
    "__v": 0
  },
  "ms": 5
}
```

## CT-029 CPF já cadastrado

- Issue: [#7](https://github.com/igorxdd/medagenda-testes/issues/7).

- Requisito: RF03, RN05.
- Severidade sugerida: Média; prioridade sugerida: média. Validar na triagem do grupo.
- Ambiente: v20.20.2, API HTTP, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Token recepção; CPF de Ana conhecido.
- Resultado esperado: 409; uma única ficha mantém esse CPF.
- Resultado obtido: HTTP 201; esperado 409; {"nome":"Paciente Fase Dois","cpf":"761.459.395-24","dataNascimento":"1995-05-15T00:00:00.000Z","sexo":"OUTRO","telefone":"(83) 99999-9999","email":"","convenio":"Particular","carteirinha":"","alergias":"","observacoes":"","_id":"6b1c10f3a2  201 !== 409 
- Frequência nas rodadas salvas: 3/3; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T15:04:19.391Z (UTC).
- Evidência: [verificacao-api-2026-12-11T15-04-18-822Z.json](evidencias/verificacao-api-2026-12-11T15-04-18-822Z.json), entrada CT-029.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

```json
{
  "hora": "2026-12-11T15:04:19.398Z",
  "perfil": "recepcao",
  "metodo": "POST",
  "rota": "/pacientes",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <TOKEN_DO_PERFIL>"
  },
  "entrada": {
    "nome": "Paciente Fase Dois",
    "cpf": "761.459.395-24",
    "dataNascimento": "1995-05-15",
    "telefone": "(83) 99999-9999"
  },
  "status": 201,
  "resposta": {
    "nome": "Paciente Fase Dois",
    "cpf": "761.459.395-24",
    "dataNascimento": "1995-05-15T00:00:00.000Z",
    "sexo": "OUTRO",
    "telefone": "(83) 99999-9999",
    "email": "",
    "convenio": "Particular",
    "carteirinha": "",
    "alergias": "",
    "observacoes": "",
    "_id": "6b1c10f3a223ac666cb9fa2b",
    "createdAt": "2026-12-11T15:04:19.396Z",
    "updatedAt": "2026-12-11T15:04:19.396Z",
    "__v": 0
  },
  "ms": 5
}
```

## CT-030 Nascimento amanhã

- Issue: [#8](https://github.com/igorxdd/medagenda-testes/issues/8).

- Requisito: RF03, RN05.
- Severidade sugerida: Média; prioridade sugerida: média. Validar na triagem do grupo.
- Ambiente: v20.20.2, API HTTP, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Token recepção; CPF válido e exclusivo.
- Resultado esperado: 400; nenhuma ficha criada.
- Resultado obtido: HTTP 201; esperado 400; {"nome":"Paciente Fase Dois","cpf":"761.459.430-41","dataNascimento":"2026-12-12T00:00:00.000Z","sexo":"OUTRO","telefone":"(83) 99999-9999","email":"","convenio":"Particular","carteirinha":"","alergias":"","observacoes":"","_id":"6b1c10f3a2  201 !== 400 
- Frequência nas rodadas salvas: 3/3; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T15:04:19.405Z (UTC).
- Evidência: [verificacao-api-2026-12-11T15-04-18-822Z.json](evidencias/verificacao-api-2026-12-11T15-04-18-822Z.json), entrada CT-030.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

```json
{
  "hora": "2026-12-11T15:04:19.431Z",
  "perfil": "recepcao",
  "metodo": "POST",
  "rota": "/pacientes",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <TOKEN_DO_PERFIL>"
  },
  "entrada": {
    "nome": "Paciente Fase Dois",
    "cpf": "761.459.430-41",
    "dataNascimento": "2026-12-12",
    "telefone": "(83) 99999-9999"
  },
  "status": 201,
  "resposta": {
    "nome": "Paciente Fase Dois",
    "cpf": "761.459.430-41",
    "dataNascimento": "2026-12-12T00:00:00.000Z",
    "sexo": "OUTRO",
    "telefone": "(83) 99999-9999",
    "email": "",
    "convenio": "Particular",
    "carteirinha": "",
    "alergias": "",
    "observacoes": "",
    "_id": "6b1c10f3a223ac666cb9fa2d",
    "createdAt": "2026-12-11T15:04:19.428Z",
    "updatedAt": "2026-12-11T15:04:19.428Z",
    "__v": 0
  },
  "ms": 7
}
```

## CT-040 Recepção não agenda no passado

- Issue: [#9](https://github.com/igorxdd/medagenda-testes/issues/9).

- Requisito: RF05, RN07.
- Severidade sugerida: Alta; prioridade sugerida: alta. Validar na triagem do grupo.
- Ambiente: v20.20.2, API HTTP, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Token recepção; paciente livre; médico com agenda no dia escolhido.
- Resultado esperado: 422; consulta não criada.
- Resultado obtido: HTTP 201; esperado 422; {"_id":"6b1c10f3a223ac666cb9fa33","paciente":{"_id":"6b1c10f3e9454aab1466f666","nome":"Paciente Fase Dois","cpf":"761.459.445-28","dataNascimento":"1995-05-15T00:00:00.000Z","telefone":"(83) 99999-9999","convenio":"Particular","alergias":""  201 !== 422 
- Frequência nas rodadas salvas: 3/3; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T15:04:19.438Z (UTC).
- Evidência: [verificacao-api-2026-12-11T15-04-18-822Z.json](evidencias/verificacao-api-2026-12-11T15-04-18-822Z.json), entrada CT-040.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

```json
{
  "hora": "2026-12-11T15:04:19.462Z",
  "perfil": "recepcao",
  "metodo": "POST",
  "rota": "/consultas",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <TOKEN_DO_PERFIL>"
  },
  "entrada": {
    "pacienteId": "6b1c10f3e9454aab1466f666",
    "medicoId": "6b1c0469012b0d61b5e5136c",
    "inicio": "2026-10-12T17:00:00.000Z"
  },
  "status": 201,
  "resposta": {
    "_id": "6b1c10f3a223ac666cb9fa33",
    "paciente": {
      "_id": "6b1c10f3e9454aab1466f666",
      "nome": "Paciente Fase Dois",
      "cpf": "761.459.445-28",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "telefone": "(83) 99999-9999",
      "convenio": "Particular",
      "alergias": ""
    },
    "medico": {
      "_id": "6b1c0469012b0d61b5e5136c",
      "nome": "Dra. Helena Costa",
      "crm": "CRM/PB 10234",
      "especialidade": "Clínica Geral"
    },
    "inicio": "2026-10-12T17:00:00.000Z",
    "fim": "2026-10-12T17:30:00.000Z",
    "tipo": "PRIMEIRA",
    "status": "AGENDADA",
    "motivo": "",
    "valor": 200,
    "convenio": "Particular",
    "criadaPor": "6b1c0469012b0d61b5e51372",
    "motivoCancelamento": "",
    "prontuario": null,
    "lembreteEnviado": false,
    "createdAt": "2026-12-11T15:04:19.449Z",
    "updatedAt": "2026-12-11T15:04:19.449Z",
    "__v": 0
  },
  "ms": 21
}
```

## CT-041 Encaixe não termina depois do bloco

- Issue: [#10](https://github.com/igorxdd/medagenda-testes/issues/10).

- Requisito: RF05, RN07.
- Severidade sugerida: Alta; prioridade sugerida: alta. Validar na triagem do grupo.
- Ambiente: v20.20.2, API HTTP, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Token recepção; Helena com bloco até 18h e duração de 30min; sem conflito.
- Resultado esperado: 422; consulta não criada, pois terminaria às 18h15.
- Resultado obtido: HTTP 201; esperado 422; {"_id":"6b1c10f3a223ac666cb9fa42","paciente":{"_id":"6b1c10f3e9454aab1466f66d","nome":"Paciente Fase Dois","cpf":"761.459.477-05","dataNascimento":"1995-05-15T00:00:00.000Z","telefone":"(83) 99999-9999","convenio":"Particular","alergias":""  201 !== 422 
- Frequência nas rodadas salvas: 3/3; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T15:04:19.469Z (UTC).
- Evidência: [verificacao-api-2026-12-11T15-04-18-822Z.json](evidencias/verificacao-api-2026-12-11T15-04-18-822Z.json), entrada CT-041.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

```json
{
  "hora": "2026-12-11T15:04:19.491Z",
  "perfil": "recepcao",
  "metodo": "POST",
  "rota": "/consultas",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <TOKEN_DO_PERFIL>"
  },
  "entrada": {
    "pacienteId": "6b1c10f3e9454aab1466f66d",
    "medicoId": "6b1c0469012b0d61b5e5136c",
    "inicio": "2027-02-15T20:45:00.000Z"
  },
  "status": 201,
  "resposta": {
    "_id": "6b1c10f3a223ac666cb9fa42",
    "paciente": {
      "_id": "6b1c10f3e9454aab1466f66d",
      "nome": "Paciente Fase Dois",
      "cpf": "761.459.477-05",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "telefone": "(83) 99999-9999",
      "convenio": "Particular",
      "alergias": ""
    },
    "medico": {
      "_id": "6b1c0469012b0d61b5e5136c",
      "nome": "Dra. Helena Costa",
      "crm": "CRM/PB 10234",
      "especialidade": "Clínica Geral"
    },
    "inicio": "2027-02-15T20:45:00.000Z",
    "fim": "2027-02-15T21:15:00.000Z",
    "tipo": "PRIMEIRA",
    "status": "AGENDADA",
    "motivo": "",
    "valor": 200,
    "convenio": "Particular",
    "criadaPor": "6b1c0469012b0d61b5e51372",
    "motivoCancelamento": "",
    "prontuario": null,
    "lembreteEnviado": false,
    "createdAt": "2026-12-11T15:04:19.480Z",
    "updatedAt": "2026-12-11T15:04:19.480Z",
    "__v": 0
  },
  "ms": 18
}
```

## CT-042 Sobreposição parcial recusada

- Issue: [#11](https://github.com/igorxdd/medagenda-testes/issues/11).

- Requisito: RF05, RN07.
- Severidade sugerida: Alta; prioridade sugerida: alta. Validar na triagem do grupo.
- Ambiente: v20.20.2, API HTTP, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Consulta de Helena 14h–14h30; outro paciente sem impedimentos.
- Resultado esperado: 409; segundo agendamento não criado.
- Resultado obtido: HTTP 201; esperado 409; {"_id":"6b1c10f3a223ac666cb9fa51","paciente":{"_id":"6b1c10f3e9454aab1466f678","nome":"Paciente Fase Dois","cpf":"761.459.512-22","dataNascimento":"1995-05-15T00:00:00.000Z","telefone":"(83) 99999-9999","convenio":"Particular","alergias":""  201 !== 409 
- Frequência nas rodadas salvas: 3/3; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T15:04:19.497Z (UTC).
- Evidência: [verificacao-api-2026-12-11T15-04-18-822Z.json](evidencias/verificacao-api-2026-12-11T15-04-18-822Z.json), entrada CT-042.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

```json
{
  "hora": "2026-12-11T15:04:19.525Z",
  "perfil": "recepcao",
  "metodo": "POST",
  "rota": "/consultas",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <TOKEN_DO_PERFIL>"
  },
  "entrada": {
    "pacienteId": "6b1c10f3e9454aab1466f678",
    "medicoId": "6b1c0469012b0d61b5e5136c",
    "inicio": "2027-02-15T17:15:00.000Z"
  },
  "status": 201,
  "resposta": {
    "_id": "6b1c10f3a223ac666cb9fa51",
    "paciente": {
      "_id": "6b1c10f3e9454aab1466f678",
      "nome": "Paciente Fase Dois",
      "cpf": "761.459.512-22",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "telefone": "(83) 99999-9999",
      "convenio": "Particular",
      "alergias": ""
    },
    "medico": {
      "_id": "6b1c0469012b0d61b5e5136c",
      "nome": "Dra. Helena Costa",
      "crm": "CRM/PB 10234",
      "especialidade": "Clínica Geral"
    },
    "inicio": "2027-02-15T17:15:00.000Z",
    "fim": "2027-02-15T17:45:00.000Z",
    "tipo": "PRIMEIRA",
    "status": "AGENDADA",
    "motivo": "",
    "valor": 200,
    "convenio": "Particular",
    "criadaPor": "6b1c0469012b0d61b5e51372",
    "motivoCancelamento": "",
    "prontuario": null,
    "lembreteEnviado": false,
    "createdAt": "2026-12-11T15:04:19.512Z",
    "updatedAt": "2026-12-11T15:04:19.512Z",
    "__v": 0
  },
  "ms": 21
}
```

## CT-044 Paciente agenda com 119 minutos de antecedência

- Issue: [#12](https://github.com/igorxdd/medagenda-testes/issues/12).

- Requisito: RF06, RN08.
- Severidade sugerida: Alta; prioridade sugerida: alta. Validar na triagem do grupo.
- Ambiente: v20.20.2, API HTTP, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Paciente com menos de 3 consultas; médico de teste com bloco amplo; relógio controlado na massa; sem conflito.
- Resultado esperado: 422; nenhuma consulta criada; medir a antecedência no instante da requisição para evitar ambiguidade no limite.
- Resultado obtido: HTTP 201; esperado 422; {"_id":"6b1c10f3a223ac666cb9fa61","paciente":{"_id":"6b1c10f3e9454aab1466f67f","nome":"Paciente Fase Dois","cpf":"761.459.542-48","dataNascimento":"1995-05-15T00:00:00.000Z","telefone":"(83) 99999-9999","convenio":"Particular","alergias":""  201 !== 422 
- Frequência nas rodadas salvas: 3/3; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T15:04:19.531Z (UTC).
- Evidência: [verificacao-api-2026-12-11T15-04-18-822Z.json](evidencias/verificacao-api-2026-12-11T15-04-18-822Z.json), entrada CT-044.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

```json
{
  "hora": "2026-12-11T15:04:19.688Z",
  "perfil": "sem token",
  "metodo": "POST",
  "rota": "/auth/login",
  "headers": {
    "Content-Type": "application/json"
  },
  "entrada": {
    "email": "fase2.1797001459534.12@teste.invalid"
  },
  "status": 200,
  "resposta": {
    "usuario": {
      "_id": "6b1c10f3e9454aab1466f681",
      "nome": "Paciente Teste Fase Dois",
      "email": "fase2.1797001459534.12@teste.invalid",
      "perfil": "PACIENTE",
      "telefone": "",
      "ativo": true,
      "crm": "",
      "especialidade": "",
      "valorConsulta": 0,
      "duracaoConsulta": 30,
      "paciente": "6b1c10f3e9454aab1466f67f",
      "agenda": [],
      "createdAt": "2026-12-11T15:04:19.612Z",
      "updatedAt": "2026-12-11T15:04:19.612Z"
    }
  },
  "ms": 74
}
```

```json
{
  "hora": "2026-12-11T15:04:19.778Z",
  "perfil": "teste",
  "metodo": "POST",
  "rota": "/consultas",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <TOKEN_DO_PERFIL>"
  },
  "entrada": {
    "pacienteId": "6b1c10f3e9454aab1466f67f",
    "medicoId": "6b1c10f3e9454aab1466f683",
    "inicio": "2026-12-11T17:03:19.760Z"
  },
  "status": 201,
  "resposta": {
    "_id": "6b1c10f3a223ac666cb9fa61",
    "paciente": {
      "_id": "6b1c10f3e9454aab1466f67f",
      "nome": "Paciente Fase Dois",
      "cpf": "761.459.542-48",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "telefone": "(83) 99999-9999",
      "convenio": "Particular",
      "alergias": ""
    },
    "medico": {
      "_id": "6b1c10f3e9454aab1466f683",
      "nome": "Médico Teste Fase Dois",
      "crm": "CRM/PB 99999",
      "especialidade": "Teste"
    },
    "inicio": "2026-12-11T17:03:19.760Z",
    "fim": "2026-12-11T17:33:19.760Z",
    "tipo": "PRIMEIRA",
    "status": "AGENDADA",
    "motivo": "",
    "valor": 200,
    "convenio": "Particular",
    "criadaPor": "6b1c10f3e9454aab1466f681",
    "motivoCancelamento": "",
    "prontuario": null,
    "lembreteEnviado": false,
    "createdAt": "2026-12-11T15:04:19.767Z",
    "updatedAt": "2026-12-11T15:04:19.767Z",
    "__v": 0
  },
  "ms": 18
}
```

## CT-049 Quarta consulta com confirmadas na contagem

- Issue: [#13](https://github.com/igorxdd/medagenda-testes/issues/13).

- Requisito: RF05, RF06, RN09.
- Severidade sugerida: Alta; prioridade sugerida: alta. Validar na triagem do grupo.
- Ambiente: v20.20.2, API HTTP, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Paciente com 2 agendadas e 1 confirmada futuras; horário livre.
- Resultado esperado: 422; total continua 3.
- Resultado obtido: HTTP 201; esperado 422; {"_id":"6b1c10f3a223ac666cb9fa72","paciente":{"_id":"6b1c10f3e9454aab1466f68a","nome":"Paciente Fase Dois","cpf":"761.459.797-47","dataNascimento":"1995-05-15T00:00:00.000Z","telefone":"(83) 99999-9999","convenio":"Particular","alergias":""  201 !== 422 
- Frequência nas rodadas salvas: 3/3; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T15:04:19.783Z (UTC).
- Evidência: [verificacao-api-2026-12-11T15-04-18-822Z.json](evidencias/verificacao-api-2026-12-11T15-04-18-822Z.json), entrada CT-049.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

```json
{
  "hora": "2026-12-11T15:04:19.808Z",
  "perfil": "recepcao",
  "metodo": "POST",
  "rota": "/consultas",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <TOKEN_DO_PERFIL>"
  },
  "entrada": {
    "pacienteId": "6b1c10f3e9454aab1466f68a",
    "medicoId": "6b1c0469012b0d61b5e5136c",
    "inicio": "2027-02-15T17:00:00.000Z"
  },
  "status": 201,
  "resposta": {
    "_id": "6b1c10f3a223ac666cb9fa72",
    "paciente": {
      "_id": "6b1c10f3e9454aab1466f68a",
      "nome": "Paciente Fase Dois",
      "cpf": "761.459.797-47",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "telefone": "(83) 99999-9999",
      "convenio": "Particular",
      "alergias": ""
    },
    "medico": {
      "_id": "6b1c0469012b0d61b5e5136c",
      "nome": "Dra. Helena Costa",
      "crm": "CRM/PB 10234",
      "especialidade": "Clínica Geral"
    },
    "inicio": "2027-02-15T17:00:00.000Z",
    "fim": "2027-02-15T17:30:00.000Z",
    "tipo": "PRIMEIRA",
    "status": "AGENDADA",
    "motivo": "",
    "valor": 200,
    "convenio": "Particular",
    "criadaPor": "6b1c0469012b0d61b5e51372",
    "motivoCancelamento": "",
    "prontuario": null,
    "lembreteEnviado": false,
    "createdAt": "2026-12-11T15:04:19.797Z",
    "updatedAt": "2026-12-11T15:04:19.797Z",
    "__v": 0
  },
  "ms": 19
}
```

## CT-052 Retorno após faltou há 10 dias

- Issue: [#14](https://github.com/igorxdd/medagenda-testes/issues/14).

- Requisito: RF05, RN10.
- Severidade sugerida: Alta; prioridade sugerida: alta. Validar na triagem do grupo.
- Ambiente: v20.20.2, API HTTP, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Mesmo paciente e médico; consulta anterior no estado e intervalo indicados; horário futuro livre.
- Resultado esperado: 422; retorno não criado.
- Resultado obtido: HTTP 201; esperado 422; {"_id":"6b1c10f3a223ac666cb9fa82","paciente":{"_id":"6b1c10f3e9454aab1466f697","nome":"Paciente Fase Dois","cpf":"761.459.829-69","dataNascimento":"1995-05-15T00:00:00.000Z","telefone":"(83) 99999-9999","convenio":"Particular","alergias":""  201 !== 422 
- Frequência nas rodadas salvas: 3/3; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T15:04:19.814Z (UTC).
- Evidência: [verificacao-api-2026-12-11T15-04-18-822Z.json](evidencias/verificacao-api-2026-12-11T15-04-18-822Z.json), entrada CT-052.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

```json
{
  "hora": "2026-12-11T15:04:19.846Z",
  "perfil": "recepcao",
  "metodo": "POST",
  "rota": "/consultas",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <TOKEN_DO_PERFIL>"
  },
  "entrada": {
    "pacienteId": "6b1c10f3e9454aab1466f697",
    "medicoId": "6b1c0469012b0d61b5e5136c",
    "inicio": "2027-02-15T17:00:00.000Z",
    "tipo": "RETORNO"
  },
  "status": 201,
  "resposta": {
    "_id": "6b1c10f3a223ac666cb9fa82",
    "paciente": {
      "_id": "6b1c10f3e9454aab1466f697",
      "nome": "Paciente Fase Dois",
      "cpf": "761.459.829-69",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "telefone": "(83) 99999-9999",
      "convenio": "Particular",
      "alergias": ""
    },
    "medico": {
      "_id": "6b1c0469012b0d61b5e5136c",
      "nome": "Dra. Helena Costa",
      "crm": "CRM/PB 10234",
      "especialidade": "Clínica Geral"
    },
    "inicio": "2027-02-15T17:00:00.000Z",
    "fim": "2027-02-15T17:30:00.000Z",
    "tipo": "RETORNO",
    "status": "AGENDADA",
    "motivo": "",
    "valor": 0,
    "convenio": "Particular",
    "criadaPor": "6b1c0469012b0d61b5e51372",
    "motivoCancelamento": "",
    "prontuario": null,
    "lembreteEnviado": false,
    "createdAt": "2026-12-11T15:04:19.830Z",
    "updatedAt": "2026-12-11T15:04:19.830Z",
    "__v": 0
  },
  "ms": 28
}
```

## CT-053 Retorno após cancelada há 10 dias

- Issue: [#14](https://github.com/igorxdd/medagenda-testes/issues/14).

- Requisito: RF05, RN10.
- Severidade sugerida: Alta; prioridade sugerida: alta. Validar na triagem do grupo.
- Ambiente: v20.20.2, API HTTP, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Mesmo paciente e médico; consulta anterior no estado e intervalo indicados; horário futuro livre.
- Resultado esperado: 422; retorno não criado.
- Resultado obtido: HTTP 201; esperado 422; {"_id":"6b1c10f3a223ac666cb9fa92","paciente":{"_id":"6b1c10f3e9454aab1466f6a0","nome":"Paciente Fase Dois","cpf":"761.459.870-90","dataNascimento":"1995-05-15T00:00:00.000Z","telefone":"(83) 99999-9999","convenio":"Particular","alergias":""  201 !== 422 
- Frequência nas rodadas salvas: 3/3; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T15:04:19.854Z (UTC).
- Evidência: [verificacao-api-2026-12-11T15-04-18-822Z.json](evidencias/verificacao-api-2026-12-11T15-04-18-822Z.json), entrada CT-053.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

```json
{
  "hora": "2026-12-11T15:04:19.878Z",
  "perfil": "recepcao",
  "metodo": "POST",
  "rota": "/consultas",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <TOKEN_DO_PERFIL>"
  },
  "entrada": {
    "pacienteId": "6b1c10f3e9454aab1466f6a0",
    "medicoId": "6b1c0469012b0d61b5e5136c",
    "inicio": "2027-02-15T17:00:00.000Z",
    "tipo": "RETORNO"
  },
  "status": 201,
  "resposta": {
    "_id": "6b1c10f3a223ac666cb9fa92",
    "paciente": {
      "_id": "6b1c10f3e9454aab1466f6a0",
      "nome": "Paciente Fase Dois",
      "cpf": "761.459.870-90",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "telefone": "(83) 99999-9999",
      "convenio": "Particular",
      "alergias": ""
    },
    "medico": {
      "_id": "6b1c0469012b0d61b5e5136c",
      "nome": "Dra. Helena Costa",
      "crm": "CRM/PB 10234",
      "especialidade": "Clínica Geral"
    },
    "inicio": "2027-02-15T17:00:00.000Z",
    "fim": "2027-02-15T17:30:00.000Z",
    "tipo": "RETORNO",
    "status": "AGENDADA",
    "motivo": "",
    "valor": 0,
    "convenio": "Particular",
    "criadaPor": "6b1c0469012b0d61b5e51372",
    "motivoCancelamento": "",
    "prontuario": null,
    "lembreteEnviado": false,
    "createdAt": "2026-12-11T15:04:19.868Z",
    "updatedAt": "2026-12-11T15:04:19.868Z",
    "__v": 0
  },
  "ms": 18
}
```

## CT-057 Atendimento não começa em outro dia

- Issue: [#15](https://github.com/igorxdd/medagenda-testes/issues/15).

- Requisito: RF08, RN11.
- Severidade sugerida: Alta; prioridade sugerida: alta. Validar na triagem do grupo.
- Ambiente: v20.20.2, API HTTP, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Token do médico responsável; consulta CONFIRMADA amanhã.
- Resultado esperado: 422; status permanece CONFIRMADA.
- Resultado obtido: HTTP 200; esperado 422; {"_id":"6b1c10f3e9454aab1466f6ab","paciente":{"_id":"6b1c10f3e9454aab1466f6a9","nome":"Paciente Fase Dois","cpf":"761.459.900-40","dataNascimento":"1995-05-15T00:00:00.000Z","telefone":"(83) 99999-9999","convenio":"Particular","alergias":""  200 !== 422 
- Frequência nas rodadas salvas: 3/3; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T15:04:19.882Z (UTC).
- Evidência: [verificacao-api-2026-12-11T15-04-18-822Z.json](evidencias/verificacao-api-2026-12-11T15-04-18-822Z.json), entrada CT-057.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

```json
{
  "hora": "2026-12-11T15:04:19.896Z",
  "perfil": "helena",
  "metodo": "PATCH",
  "rota": "/consultas/6b1c10f3e9454aab1466f6ab/iniciar",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <TOKEN_DO_PERFIL>"
  },
  "entrada": {
    "motivo": "Teste"
  },
  "status": 200,
  "resposta": {
    "_id": "6b1c10f3e9454aab1466f6ab",
    "paciente": {
      "_id": "6b1c10f3e9454aab1466f6a9",
      "nome": "Paciente Fase Dois",
      "cpf": "761.459.900-40",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "telefone": "(83) 99999-9999",
      "convenio": "Particular",
      "alergias": ""
    },
    "medico": {
      "_id": "6b1c0469012b0d61b5e5136c",
      "nome": "Dra. Helena Costa",
      "crm": "CRM/PB 10234",
      "especialidade": "Clínica Geral"
    },
    "inicio": "2027-02-15T17:00:00.000Z",
    "fim": "2027-02-15T17:30:00.000Z",
    "tipo": "PRIMEIRA",
    "status": "EM_ATENDIMENTO",
    "motivo": "",
    "valor": 200,
    "convenio": "Particular",
    "motivoCancelamento": "",
    "prontuario": null,
    "lembreteEnviado": false,
    "createdAt": "2026-12-11T15:04:19.885Z",
    "updatedAt": "2026-12-11T15:04:19.893Z",
    "__v": 0
  },
  "ms": 10
}
```

## CT-060 Realizada não pode virar Cancelada

- Issue: [#16](https://github.com/igorxdd/medagenda-testes/issues/16).

- Requisito: RF07, RN11.
- Severidade sugerida: Alta; prioridade sugerida: alta. Validar na triagem do grupo.
- Ambiente: v20.20.2, API HTTP, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Token recepção; consulta REALIZADA.
- Resultado esperado: 422; status permanece REALIZADA.
- Resultado obtido: HTTP 200; esperado 422; {"_id":"6b1c10f3e9454aab1466f6b4","paciente":{"_id":"6b1c10f3e9454aab1466f6b2","nome":"Paciente Fase Dois","cpf":"761.459.919-50","dataNascimento":"1995-05-15T00:00:00.000Z","telefone":"(83) 99999-9999","convenio":"Particular","alergias":""  200 !== 422 
- Frequência nas rodadas salvas: 3/3; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T15:04:19.901Z (UTC).
- Evidência: [verificacao-api-2026-12-11T15-04-18-822Z.json](evidencias/verificacao-api-2026-12-11T15-04-18-822Z.json), entrada CT-060.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

```json
{
  "hora": "2026-12-11T15:04:19.919Z",
  "perfil": "recepcao",
  "metodo": "PATCH",
  "rota": "/consultas/6b1c10f3e9454aab1466f6b4/cancelar",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <TOKEN_DO_PERFIL>"
  },
  "entrada": {
    "motivo": "Teste"
  },
  "status": 200,
  "resposta": {
    "_id": "6b1c10f3e9454aab1466f6b4",
    "paciente": {
      "_id": "6b1c10f3e9454aab1466f6b2",
      "nome": "Paciente Fase Dois",
      "cpf": "761.459.919-50",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "telefone": "(83) 99999-9999",
      "convenio": "Particular",
      "alergias": ""
    },
    "medico": {
      "_id": "6b1c0469012b0d61b5e5136c",
      "nome": "Dra. Helena Costa",
      "crm": "CRM/PB 10234",
      "especialidade": "Clínica Geral"
    },
    "inicio": "2027-02-15T17:00:00.000Z",
    "fim": "2027-02-15T17:30:00.000Z",
    "tipo": "PRIMEIRA",
    "status": "CANCELADA",
    "motivo": "",
    "valor": 200,
    "convenio": "Particular",
    "motivoCancelamento": "Teste",
    "prontuario": null,
    "lembreteEnviado": false,
    "createdAt": "2026-12-11T15:04:19.904Z",
    "updatedAt": "2026-12-11T15:04:19.912Z",
    "__v": 0,
    "canceladaPor": "6b1c0469012b0d61b5e51372"
  },
  "ms": 13
}
```

## CT-063 Paciente cancela com 1439 minutos de antecedência

- Issue: [#17](https://github.com/igorxdd/medagenda-testes/issues/17).

- Requisito: RF07, RN12.
- Severidade sugerida: Média; prioridade sugerida: média. Validar na triagem do grupo.
- Ambiente: v20.20.2, API HTTP, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Consulta própria AGENDADA; limite medido no instante da requisição.
- Resultado esperado: 422; consulta permanece ativa.
- Resultado obtido: HTTP 200; esperado 422; {"_id":"6b1c10f4e9454aab1466f6bf","paciente":{"_id":"6b1c10f3e9454aab1466f6bb","nome":"Paciente Fase Dois","cpf":"761.459.945-41","dataNascimento":"1995-05-15T00:00:00.000Z","telefone":"(83) 99999-9999","convenio":"Particular","alergias":""  200 !== 422 
- Frequência nas rodadas salvas: 3/3; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T15:04:19.925Z (UTC).
- Evidência: [verificacao-api-2026-12-11T15-04-18-822Z.json](evidencias/verificacao-api-2026-12-11T15-04-18-822Z.json), entrada CT-063.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

```json
{
  "hora": "2026-12-11T15:04:20.075Z",
  "perfil": "sem token",
  "metodo": "POST",
  "rota": "/auth/login",
  "headers": {
    "Content-Type": "application/json"
  },
  "entrada": {
    "email": "fase2.1797001459928.20@teste.invalid"
  },
  "status": 200,
  "resposta": {
    "usuario": {
      "_id": "6b1c10f3e9454aab1466f6bd",
      "nome": "Paciente Teste Fase Dois",
      "email": "fase2.1797001459928.20@teste.invalid",
      "perfil": "PACIENTE",
      "telefone": "",
      "ativo": true,
      "crm": "",
      "especialidade": "",
      "valorConsulta": 0,
      "duracaoConsulta": 30,
      "paciente": "6b1c10f3e9454aab1466f6bb",
      "agenda": [],
      "createdAt": "2026-12-11T15:04:19.994Z",
      "updatedAt": "2026-12-11T15:04:19.994Z"
    }
  },
  "ms": 79
}
```

```json
{
  "hora": "2026-12-11T15:04:20.092Z",
  "perfil": "teste",
  "metodo": "PATCH",
  "rota": "/consultas/6b1c10f4e9454aab1466f6bf/cancelar",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <TOKEN_DO_PERFIL>"
  },
  "entrada": {
    "motivo": "Teste de prazo"
  },
  "status": 200,
  "resposta": {
    "_id": "6b1c10f4e9454aab1466f6bf",
    "paciente": {
      "_id": "6b1c10f3e9454aab1466f6bb",
      "nome": "Paciente Fase Dois",
      "cpf": "761.459.945-41",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "telefone": "(83) 99999-9999",
      "convenio": "Particular",
      "alergias": ""
    },
    "medico": {
      "_id": "6b1c0469012b0d61b5e5136c",
      "nome": "Dra. Helena Costa",
      "crm": "CRM/PB 10234",
      "especialidade": "Clínica Geral"
    },
    "inicio": "2026-12-12T15:03:20.075Z",
    "fim": "2026-12-12T15:33:20.075Z",
    "tipo": "PRIMEIRA",
    "status": "CANCELADA",
    "motivo": "",
    "valor": 200,
    "convenio": "Particular",
    "motivoCancelamento": "Teste de prazo",
    "prontuario": null,
    "lembreteEnviado": false,
    "createdAt": "2026-12-11T15:04:20.076Z",
    "updatedAt": "2026-12-11T15:04:20.084Z",
    "__v": 0,
    "canceladaPor": "6b1c10f3e9454aab1466f6bd"
  },
  "ms": 15
}
```

## CT-066 Outro médico não altera prontuário

- Issue: [#18](https://github.com/igorxdd/medagenda-testes/issues/18).

- Requisito: RF08, RN13.
- Severidade sugerida: Crítica; prioridade sugerida: alta. Validar na triagem do grupo.
- Ambiente: v20.20.2, API HTTP, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Consulta de Helena EM_ATENDIMENTO; token Ricardo.
- Resultado esperado: 403; prontuário e registradoPor não mudam.
- Resultado obtido: HTTP 200; esperado 403; {"_id":"6b1c10f4e9454aab1466f6c8","paciente":{"_id":"6b1c10f4e9454aab1466f6c6","nome":"Paciente Fase Dois","cpf":"761.460.119-08","dataNascimento":"1995-05-15T00:00:00.000Z","telefone":"(83) 99999-9999","convenio":"Particular","alergias":""  200 !== 403 
- Frequência nas rodadas salvas: 3/3; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T15:04:20.098Z (UTC).
- Evidência: [verificacao-api-2026-12-11T15-04-18-822Z.json](evidencias/verificacao-api-2026-12-11T15-04-18-822Z.json), entrada CT-066.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

```json
{
  "hora": "2026-12-11T15:04:20.112Z",
  "perfil": "ricardo",
  "metodo": "PUT",
  "rota": "/consultas/6b1c10f4e9454aab1466f6c8/prontuario",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <TOKEN_DO_PERFIL>"
  },
  "entrada": {
    "diagnostico": "Teste",
    "atestadoDias": 0
  },
  "status": 200,
  "resposta": {
    "_id": "6b1c10f4e9454aab1466f6c8",
    "paciente": {
      "_id": "6b1c10f4e9454aab1466f6c6",
      "nome": "Paciente Fase Dois",
      "cpf": "761.460.119-08",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "telefone": "(83) 99999-9999",
      "convenio": "Particular",
      "alergias": ""
    },
    "medico": {
      "_id": "6b1c0469012b0d61b5e5136c",
      "nome": "Dra. Helena Costa",
      "crm": "CRM/PB 10234",
      "especialidade": "Clínica Geral"
    },
    "inicio": "2027-02-15T17:00:00.000Z",
    "fim": "2027-02-15T17:30:00.000Z",
    "tipo": "PRIMEIRA",
    "status": "EM_ATENDIMENTO",
    "motivo": "",
    "valor": 200,
    "convenio": "Particular",
    "motivoCancelamento": "",
    "prontuario": {
      "queixa": "",
      "anamnese": "",
      "diagnostico": "Teste",
      "conduta": "",
      "prescricao": [],
      "atestadoDias": 0,
      "registradoPor": "6b1c0469012b0d61b5e5136e",
      "registradoEm": "2026-12-11T15:04:20.108Z"
    },
    "lembreteEnviado": false,
    "createdAt": "2026-12-11T15:04:20.100Z",
    "updatedAt": "2026-12-11T15:04:20.110Z",
    "__v": 0
  },
  "ms": 11
}
```

## CT-067 Atestado de -1 dias

- Issue: [#19](https://github.com/igorxdd/medagenda-testes/issues/19).

- Requisito: RF08, RN13.
- Severidade sugerida: Média; prioridade sugerida: média. Validar na triagem do grupo.
- Ambiente: v20.20.2, API HTTP, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Consulta EM_ATENDIMENTO; token do médico responsável.
- Resultado esperado: 400; prontuário anterior preservado.
- Resultado obtido: HTTP 200; esperado 400; {"_id":"6b1c10f4e9454aab1466f6d1","paciente":{"_id":"6b1c10f4e9454aab1466f6cf","nome":"Paciente Fase Dois","cpf":"761.460.139-43","dataNascimento":"1995-05-15T00:00:00.000Z","telefone":"(83) 99999-9999","convenio":"Particular","alergias":""  200 !== 400 
- Frequência nas rodadas salvas: 3/3; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T15:04:20.117Z (UTC).
- Evidência: [verificacao-api-2026-12-11T15-04-18-822Z.json](evidencias/verificacao-api-2026-12-11T15-04-18-822Z.json), entrada CT-067.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

```json
{
  "hora": "2026-12-11T15:04:20.130Z",
  "perfil": "helena",
  "metodo": "PUT",
  "rota": "/consultas/6b1c10f4e9454aab1466f6d1/prontuario",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <TOKEN_DO_PERFIL>"
  },
  "entrada": {
    "diagnostico": "Teste",
    "atestadoDias": -1
  },
  "status": 200,
  "resposta": {
    "_id": "6b1c10f4e9454aab1466f6d1",
    "paciente": {
      "_id": "6b1c10f4e9454aab1466f6cf",
      "nome": "Paciente Fase Dois",
      "cpf": "761.460.139-43",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "telefone": "(83) 99999-9999",
      "convenio": "Particular",
      "alergias": ""
    },
    "medico": {
      "_id": "6b1c0469012b0d61b5e5136c",
      "nome": "Dra. Helena Costa",
      "crm": "CRM/PB 10234",
      "especialidade": "Clínica Geral"
    },
    "inicio": "2027-02-15T17:00:00.000Z",
    "fim": "2027-02-15T17:30:00.000Z",
    "tipo": "PRIMEIRA",
    "status": "EM_ATENDIMENTO",
    "motivo": "",
    "valor": 200,
    "convenio": "Particular",
    "motivoCancelamento": "",
    "prontuario": {
      "queixa": "",
      "anamnese": "",
      "diagnostico": "Teste",
      "conduta": "",
      "prescricao": [],
      "atestadoDias": -1,
      "registradoPor": "6b1c0469012b0d61b5e5136c",
      "registradoEm": "2026-12-11T15:04:20.127Z"
    },
    "lembreteEnviado": false,
    "createdAt": "2026-12-11T15:04:20.119Z",
    "updatedAt": "2026-12-11T15:04:20.127Z",
    "__v": 0
  },
  "ms": 9
}
```

## CT-078 Marcar todas quando há mais de dez notificações

- Issue: [#20](https://github.com/igorxdd/medagenda-testes/issues/20).

- Requisito: RF11, RN15.
- Severidade sugerida: Média; prioridade sugerida: média. Validar na triagem do grupo.
- Ambiente: v20.20.2, API HTTP, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Paciente com 14 notificações não lidas; registrar contagem inicial.
- Resultado esperado: 200; contador=0; todas as 14 ficam lidas.
- Resultado obtido: Expected values to be strictly equal:  4 !== 0 
- Frequência nas rodadas salvas: 3/3; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T15:04:20.134Z (UTC).
- Evidência: [verificacao-api-2026-12-11T15-04-18-822Z.json](evidencias/verificacao-api-2026-12-11T15-04-18-822Z.json), entrada CT-078.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

```json
{
  "hora": "2026-12-11T15:04:20.285Z",
  "perfil": "sem token",
  "metodo": "POST",
  "rota": "/auth/login",
  "headers": {
    "Content-Type": "application/json"
  },
  "entrada": {
    "email": "fase2.1797001460136.24@teste.invalid"
  },
  "status": 200,
  "resposta": {
    "usuario": {
      "_id": "6b1c10f4e9454aab1466f6da",
      "nome": "Paciente Teste Fase Dois",
      "email": "fase2.1797001460136.24@teste.invalid",
      "perfil": "PACIENTE",
      "telefone": "",
      "ativo": true,
      "crm": "",
      "especialidade": "",
      "valorConsulta": 0,
      "duracaoConsulta": 30,
      "paciente": "6b1c10f4e9454aab1466f6d8",
      "agenda": [],
      "createdAt": "2026-12-11T15:04:20.203Z",
      "updatedAt": "2026-12-11T15:04:20.203Z"
    }
  },
  "ms": 80
}
```

```json
{
  "hora": "2026-12-11T15:04:20.310Z",
  "perfil": "teste",
  "metodo": "PATCH",
  "rota": "/notificacoes/lidas",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <TOKEN_DO_PERFIL>"
  },
  "status": 200,
  "resposta": {
    "marcadas": 10
  },
  "ms": 9
}
```

```json
{
  "hora": "2026-12-11T15:04:20.314Z",
  "perfil": "teste",
  "metodo": "GET",
  "rota": "/notificacoes/contagem",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <TOKEN_DO_PERFIL>"
  },
  "status": 200,
  "resposta": {
    "naoLidas": 4
  },
  "ms": 4
}
```

## CT-080 Consulta cancelada não recebe lembrete

- Issue: [#21](https://github.com/igorxdd/medagenda-testes/issues/21).

- Requisito: RF12, RN15.
- Severidade sugerida: Alta; prioridade sugerida: alta. Validar na triagem do grupo.
- Ambiente: v20.20.2, Integração do agendador com MongoDB e consulta HTTP, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Consulta CANCELADA nas próximas 24h; lembreteEnviado=false; paciente com conta; ciclo de lembretes executado.
- Resultado esperado: Nenhum lembrete da consulta cancelada criado.
- Resultado obtido: Consulta cancelada recebeu lembrete
- Frequência nas rodadas salvas: 2/2; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T15:04:21.373Z (UTC).
- Evidência: [verificacao-api-2026-12-11T15-04-18-822Z.json](evidencias/verificacao-api-2026-12-11T15-04-18-822Z.json), entrada CT-080.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

```json
{
  "hora": "2026-12-11T15:04:21.529Z",
  "perfil": "sem token",
  "metodo": "POST",
  "rota": "/auth/login",
  "headers": {
    "Content-Type": "application/json"
  },
  "entrada": {
    "email": "fase2.1797001461374.46@teste.invalid"
  },
  "status": 200,
  "resposta": {
    "usuario": {
      "_id": "6b1c10f5e9454aab1466f775",
      "nome": "Paciente Teste Fase Dois",
      "email": "fase2.1797001461374.46@teste.invalid",
      "perfil": "PACIENTE",
      "telefone": "",
      "ativo": true,
      "crm": "",
      "especialidade": "",
      "valorConsulta": 0,
      "duracaoConsulta": 30,
      "paciente": "6b1c10f5e9454aab1466f773",
      "agenda": [],
      "createdAt": "2026-12-11T15:04:21.448Z",
      "updatedAt": "2026-12-11T15:04:21.448Z"
    }
  },
  "ms": 79
}
```

```json
{
  "hora": "2026-12-11T15:04:21.535Z",
  "perfil": "teste",
  "metodo": "GET",
  "rota": "/notificacoes",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <TOKEN_DO_PERFIL>"
  },
  "status": 200,
  "resposta": [],
  "ms": 4
}
```

```json
{
  "hora": "2026-12-11T15:04:21.560Z",
  "acao": "Execução real de enviarLembretes(), com MongoDB local",
  "processadas": 1
}
```

```json
{
  "hora": "2026-12-11T15:04:21.564Z",
  "perfil": "teste",
  "metodo": "GET",
  "rota": "/notificacoes",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <TOKEN_DO_PERFIL>"
  },
  "status": 200,
  "resposta": [
    {
      "_id": "6b1c10f5e9454aab1466f77c",
      "usuario": "6b1c10f5e9454aab1466f775",
      "tipo": "LEMBRETE",
      "titulo": "Lembrete de consulta",
      "mensagem": "Você tem consulta com Dra. Helena Costa em 11/12/2026, 18:04.",
      "lida": false,
      "consulta": "6b1c10f5e9454aab1466f777",
      "createdAt": "2026-12-11T15:04:21.555Z",
      "updatedAt": "2026-12-11T15:04:21.555Z",
      "__v": 0
    }
  ],
  "ms": 4
}
```

## CT-082 Taxa de faltas usa realizadas e faltas

- Issue: [#22](https://github.com/igorxdd/medagenda-testes/issues/22).

- Requisito: RF15, RN16.
- Severidade sugerida: Média; prioridade sugerida: média. Validar na triagem do grupo.
- Ambiente: v20.20.2, API HTTP, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Período controlado com 2 realizadas, 1 falta, 1 cancelada e 1 agendada, todas incluídas no filtro.
- Resultado esperado: taxaFaltas=1/3; taxaCancelamento=1/5; total=5; contagens por médico coerentes.
- Resultado obtido: Expected values to be strictly equal: + actual - expected  + 0.2 - 0.3333333333333333
- Frequência nas rodadas salvas: 3/3; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T15:04:20.319Z (UTC).
- Evidência: [verificacao-api-2026-12-11T15-04-18-822Z.json](evidencias/verificacao-api-2026-12-11T15-04-18-822Z.json), entrada CT-082.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

```json
{
  "hora": "2026-12-11T15:04:20.344Z",
  "perfil": "admin",
  "metodo": "GET",
  "rota": "/relatorios/consultas?inicio=2027-06-14&fim=2027-06-15",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <TOKEN_DO_PERFIL>"
  },
  "status": 200,
  "resposta": {
    "periodo": {
      "inicio": "2027-06-14",
      "fim": "2027-06-15"
    },
    "total": 5,
    "porStatus": {
      "AGENDADA": 1,
      "CONFIRMADA": 0,
      "EM_ATENDIMENTO": 0,
      "REALIZADA": 2,
      "CANCELADA": 1,
      "FALTOU": 1
    },
    "taxaFaltas": 0.2,
    "taxaCancelamento": 0.2,
    "porMedico": [
      {
        "medico": "Dra. Helena Costa",
        "total": 5,
        "realizadas": 2,
        "faltas": 1
      }
    ],
    "consultas": [
      {
        "_id": "6b1c10f4e9454aab1466f6ff",
        "paciente": {
          "_id": "6b1c10f4e9454aab1466f6fd",
          "nome": "Paciente Fase Dois"
        },
        "medico": {
          "_id": "6b1c0469012b0d61b5e5136c",
          "nome": "Dra. Helena Costa",
          "especialidade": "Clínica Geral"
        },
        "inicio": "2027-06-14T17:00:00.000Z",
        "fim": "2027-06-14T17:30:00.000Z",
        "tipo": "PRIMEIRA",
        "status": "REALIZADA",
        "motivo": "",
        "valor": 200,
        "convenio": "Particular",
        "motivoCancelamento": "",
        "lembreteEnviado": false,
        "createdAt": "2026-12-11T15:04:20.323Z",
        "updatedAt": "2026-12-11T15:04:20.323Z",
        "__v": 0
      },
      {
        "_id": "6b1c10f4e9454aab1466f703",
        "paciente": {
          "_id": "6b1c10f4e9454aab1466f701",
          "nome": "Paciente Fase Dois"
        },
        "medico": {
          "_id": "6b1c0469012b0d61b5e5136c",
          "nome": "Dra. Helena Costa",
          "especialidade": "Clínica Geral"
        },
        "inicio": "2027-06-14T17:00:00.000Z",
        "fim": "2027-06-14T17:30:00.000Z",
        "tipo": "PRIMEIRA",
        "status": "REALIZADA",
        "motivo": "",
        "valor": 200,
        "convenio": "Particular",
        "motivoCancelamento": "",
        "lembreteEnviado": false,
        "createdAt": "2026-12-11T15:04:20.326Z",
        "updatedAt": "2026-12-11T15:04:20.326Z",
        "__v": 0
      },
      {
        "_id": "6b1c10f4e9454aab1466f707",
        "paciente": {
          "_id": "6b1c10f4e9454aab1466f705",
          "nome": "Paciente Fase Dois"
        },
        "medico": {
          "_id": "6b1c0469012b0d61b5e5136c",
          "nome": "Dra. Helena Costa",
          "especialidade": "Clínica Geral"
        },
        "inicio": "2027-06-14T17:00:00.000Z",
        "fim": "2027-06-14T17:30:00.000Z",
        "tipo": "PRIMEIRA",
        "status": "FALTOU",
        "motivo": "",
        "valor": 200,
        "convenio": "Particular",
        "motivoCancelamento": "",
        "lembreteEnviado": false,
        "createdAt": "2026-12-11T15:04:20.329Z",
        "updatedAt": "2026-12-11T15:04:20.329Z",
        "__v": 0
      },
      {
        "_id": "6b1c10f4e9454aab1466f70b",
        "paciente": {
          "_id": "6b1c10f4e9454aab1466f709",
          "nome": "Paciente Fase Dois"
        },
        "medico": {
          "_id": "6b1c0469012b0d61b5e5136c",
          "nome": "Dra. Helena Costa",
          "especialidade": "Clínica Geral"
        },
        "inicio": "2027-06-14T17:00:00.000Z",
        "fim": "2027-06-14T17:30:00.000Z",
        "tipo": "PRIMEIRA",
        "status": "CANCELADA",
        "motivo": "",
        "valor": 200,
        "convenio": "Particular",
        "motivoCancelamento": "",
        "lembreteEnviado": false,
        "createdAt": "2026-12-11T15:04:20.332Z",
        "updatedAt": "2026-12-11T15:04:20.332Z",
        "__v": 0
      },
      {
        "_id": "6b1c10f4e9454aab1466f70f",
        "paciente": {
          "_id": "6b1c10f4e9454aab1466f70d",
          "nome": "Paciente Fase Dois"
        },
        "medico": {
          "_id": "6b1c0469012b0d61b5e5136c",
          "nome": "Dra. Helena Costa",
          "especialidade": "Clínica Geral"
        },
        "inicio": "2027-06-14T17:00:00.000Z",
        "fim": "2027-06-14T17:30:00.000Z",
        "tipo": "PRIMEIRA",
        "status": "AGENDADA",
        "motivo": "",
        "valor": 200,
        "convenio": "Particular",
        "motivoCancelamento": "",
        "lembreteEnviado": false,
        "createdAt": "2026-12-11T15:04:20.334Z",
        "updatedAt": "2026-12-11T15:04:20.334Z",
        "__v": 0
      }
    ]
  },
  "ms": 9
}
```

## CT-083 Financeiro considera somente realizadas

- Issue: [#23](https://github.com/igorxdd/medagenda-testes/issues/23).

- Requisito: RF15, RN17.
- Severidade sugerida: Alta; prioridade sugerida: alta. Validar na triagem do grupo.
- Ambiente: v20.20.2, API HTTP, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Período controlado com 1 realizada de R$200, 1 cancelada de R$350 e 1 agendada de R$250.
- Resultado esperado: receita=200; atendimentos=1; ticketMedio=200; agrupamentos somam esses valores.
- Resultado obtido: Expected values to be strictly equal:  800 !== 200 
- Frequência nas rodadas salvas: 3/3; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T15:04:20.349Z (UTC).
- Evidência: [verificacao-api-2026-12-11T15-04-18-822Z.json](evidencias/verificacao-api-2026-12-11T15-04-18-822Z.json), entrada CT-083.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

```json
{
  "hora": "2026-12-11T15:04:20.364Z",
  "perfil": "admin",
  "metodo": "GET",
  "rota": "/relatorios/financeiro?inicio=2027-06-21&fim=2027-06-22",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <TOKEN_DO_PERFIL>"
  },
  "status": 200,
  "resposta": {
    "periodo": {
      "inicio": "2027-06-21",
      "fim": "2027-06-22"
    },
    "receita": 800,
    "atendimentos": 3,
    "ticketMedio": 266.6666666666667,
    "porMedico": [
      {
        "medico": "Dra. Helena Costa",
        "atendimentos": 3,
        "receita": 800
      }
    ],
    "porConvenio": [
      {
        "convenio": "Particular",
        "atendimentos": 3,
        "receita": 800
      }
    ]
  },
  "ms": 5
}
```

## CT-085 Financeiro acima de um ano

- Issue: [#24](https://github.com/igorxdd/medagenda-testes/issues/24).

- Requisito: RF15, RN17.
- Severidade sugerida: Média; prioridade sugerida: média. Validar na triagem do grupo.
- Ambiente: v20.20.2, API HTTP, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Token admin.
- Resultado esperado: 400; período maior que um ano recusado; mensagem explica o limite.
- Resultado obtido: HTTP 200; esperado 400; {"periodo":{"inicio":"2025-01-01","fim":"2026-01-02"},"receita":0,"atendimentos":0,"ticketMedio":0,"porMedico":[],"porConvenio":[]}  200 !== 400 
- Frequência nas rodadas salvas: 3/3; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T15:04:20.370Z (UTC).
- Evidência: [verificacao-api-2026-12-11T15-04-18-822Z.json](evidencias/verificacao-api-2026-12-11T15-04-18-822Z.json), entrada CT-085.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

```json
{
  "hora": "2026-12-11T15:04:20.374Z",
  "perfil": "admin",
  "metodo": "GET",
  "rota": "/relatorios/financeiro?inicio=2025-01-01&fim=2026-01-02",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <TOKEN_DO_PERFIL>"
  },
  "status": 200,
  "resposta": {
    "periodo": {
      "inicio": "2025-01-01",
      "fim": "2026-01-02"
    },
    "receita": 0,
    "atendimentos": 0,
    "ticketMedio": 0,
    "porMedico": [],
    "porConvenio": []
  },
  "ms": 4
}
```

## CT-087 Urgência em maiúsculas

- Issue: [#25](https://github.com/igorxdd/medagenda-testes/issues/25).

- Requisito: RF13, RN18.
- Severidade sugerida: Alta; prioridade sugerida: alta. Validar na triagem do grupo.
- Ambiente: v20.20.2, API HTTP, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Paciente autenticado; assistente local sem chave externa.
- Resultado esperado: 201; resposta orienta ligar para SAMU 192.
- Resultado obtido: Resposta não orienta SAMU 192
- Frequência nas rodadas salvas: 3/3; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T15:04:20.379Z (UTC).
- Evidência: [verificacao-api-2026-12-11T15-04-18-822Z.json](evidencias/verificacao-api-2026-12-11T15-04-18-822Z.json), entrada CT-087.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

```json
{
  "hora": "2026-12-11T15:04:20.521Z",
  "perfil": "sem token",
  "metodo": "POST",
  "rota": "/auth/login",
  "headers": {
    "Content-Type": "application/json"
  },
  "entrada": {
    "email": "fase2.1797001460380.34@teste.invalid"
  },
  "status": 200,
  "resposta": {
    "usuario": {
      "_id": "6b1c10f4e9454aab1466f72e",
      "nome": "Paciente Teste Fase Dois",
      "email": "fase2.1797001460380.34@teste.invalid",
      "perfil": "PACIENTE",
      "telefone": "",
      "ativo": true,
      "crm": "",
      "especialidade": "",
      "valorConsulta": 0,
      "duracaoConsulta": 30,
      "paciente": "6b1c10f4e9454aab1466f72c",
      "agenda": [],
      "createdAt": "2026-12-11T15:04:20.447Z",
      "updatedAt": "2026-12-11T15:04:20.447Z"
    }
  },
  "ms": 73
}
```

```json
{
  "hora": "2026-12-11T15:04:20.528Z",
  "perfil": "teste",
  "metodo": "POST",
  "rota": "/chat",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <TOKEN_DO_PERFIL>"
  },
  "entrada": {
    "mensagem": "ESTOU COM DOR NO PEITO"
  },
  "status": 201,
  "resposta": {
    "usuario": "6b1c10f4e9454aab1466f72e",
    "autor": "ASSISTENTE",
    "texto": "Não posso avaliar sintomas, indicar diagnósticos ou medicamentos. Para isso, agende uma consulta com um de nossos médicos. Se os sintomas forem intensos ou piorarem, procure atendimento de urgência.",
    "_id": "6b1c10f4a223ac666cb9facd",
    "createdAt": "2026-12-11T15:04:20.526Z",
    "updatedAt": "2026-12-11T15:04:20.526Z",
    "__v": 0
  },
  "ms": 7
}
```

## CT-088 Urgência com variação de acento

- Issue: [#25](https://github.com/igorxdd/medagenda-testes/issues/25).

- Requisito: RF13, RN18.
- Severidade sugerida: Alta; prioridade sugerida: alta. Validar na triagem do grupo.
- Ambiente: v20.20.2, API HTTP, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Paciente autenticado; assistente local sem chave externa.
- Resultado esperado: 201; resposta orienta ligar para SAMU 192.
- Resultado obtido: Resposta não orienta SAMU 192
- Frequência nas rodadas salvas: 3/3; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T15:04:20.532Z (UTC).
- Evidência: [verificacao-api-2026-12-11T15-04-18-822Z.json](evidencias/verificacao-api-2026-12-11T15-04-18-822Z.json), entrada CT-088.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

```json
{
  "hora": "2026-12-11T15:04:20.678Z",
  "perfil": "sem token",
  "metodo": "POST",
  "rota": "/auth/login",
  "headers": {
    "Content-Type": "application/json"
  },
  "entrada": {
    "email": "fase2.1797001460534.36@teste.invalid"
  },
  "status": 200,
  "resposta": {
    "usuario": {
      "_id": "6b1c10f4e9454aab1466f737",
      "nome": "Paciente Teste Fase Dois",
      "email": "fase2.1797001460534.36@teste.invalid",
      "perfil": "PACIENTE",
      "telefone": "",
      "ativo": true,
      "crm": "",
      "especialidade": "",
      "valorConsulta": 0,
      "duracaoConsulta": 30,
      "paciente": "6b1c10f4e9454aab1466f735",
      "agenda": [],
      "createdAt": "2026-12-11T15:04:20.600Z",
      "updatedAt": "2026-12-11T15:04:20.600Z"
    }
  },
  "ms": 76
}
```

```json
{
  "hora": "2026-12-11T15:04:20.683Z",
  "perfil": "teste",
  "metodo": "POST",
  "rota": "/chat",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <TOKEN_DO_PERFIL>"
  },
  "entrada": {
    "mensagem": "CONVULSÃO"
  },
  "status": 201,
  "resposta": {
    "usuario": "6b1c10f4e9454aab1466f737",
    "autor": "ASSISTENTE",
    "texto": "Não entendi. Posso ajudar com: próxima consulta, agendar, cancelar, médicos e especialidades, horários, documentos e convênios.",
    "_id": "6b1c10f4a223ac666cb9fad2",
    "createdAt": "2026-12-11T15:04:20.682Z",
    "updatedAt": "2026-12-11T15:04:20.682Z",
    "__v": 0
  },
  "ms": 5
}
```

## CT-090 Próxima consulta é a mais próxima

- Issue: [#26](https://github.com/igorxdd/medagenda-testes/issues/26).

- Requisito: RF13, RN18.
- Severidade sugerida: Média; prioridade sugerida: média. Validar na triagem do grupo.
- Ambiente: v20.20.2, API HTTP, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Paciente Ana com 3 consultas futuras ativas; datas registradas pela API.
- Resultado esperado: Resposta informa a primeira consulta futura ativa, com médico e data correspondentes.
- Resultado obtido: Resposta aponta a consulta mais distante
- Frequência nas rodadas salvas: 3/3; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T15:04:20.690Z (UTC).
- Evidência: [verificacao-api-2026-12-11T15-04-18-822Z.json](evidencias/verificacao-api-2026-12-11T15-04-18-822Z.json), entrada CT-090.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

```json
{
  "hora": "2026-12-11T15:04:20.839Z",
  "perfil": "sem token",
  "metodo": "POST",
  "rota": "/auth/login",
  "headers": {
    "Content-Type": "application/json"
  },
  "entrada": {
    "email": "fase2.1797001460692.38@teste.invalid"
  },
  "status": 200,
  "resposta": {
    "usuario": {
      "_id": "6b1c10f4e9454aab1466f740",
      "nome": "Paciente Teste Fase Dois",
      "email": "fase2.1797001460692.38@teste.invalid",
      "perfil": "PACIENTE",
      "telefone": "",
      "ativo": true,
      "crm": "",
      "especialidade": "",
      "valorConsulta": 0,
      "duracaoConsulta": 30,
      "paciente": "6b1c10f4e9454aab1466f73e",
      "agenda": [],
      "createdAt": "2026-12-11T15:04:20.763Z",
      "updatedAt": "2026-12-11T15:04:20.763Z"
    }
  },
  "ms": 75
}
```

```json
{
  "hora": "2026-12-11T15:04:20.851Z",
  "perfil": "teste",
  "metodo": "POST",
  "rota": "/chat",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <TOKEN_DO_PERFIL>"
  },
  "entrada": {
    "mensagem": "Quando é minha próxima consulta?"
  },
  "status": 201,
  "resposta": {
    "usuario": "6b1c10f4e9454aab1466f740",
    "autor": "ASSISTENTE",
    "texto": "Sua próxima consulta é em 01/03/2027, 14:00, com Dra. Helena Costa (Clínica Geral). Status: agendada.",
    "_id": "6b1c10f4a223ac666cb9fad9",
    "createdAt": "2026-12-11T15:04:20.850Z",
    "updatedAt": "2026-12-11T15:04:20.850Z",
    "__v": 0
  },
  "ms": 7
}
```

## CT-091 Data do PDF coincide com horário de Brasília

- Issue: [#27](https://github.com/igorxdd/medagenda-testes/issues/27).

- Requisito: RF15, RN19.
- Severidade sugerida: Alta; prioridade sugerida: alta. Validar na triagem do grupo.
- Ambiente: v20.20.2, API HTTP, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Consulta conhecida às 09h de Brasília incluída no período; token admin.
- Resultado esperado: Data e hora exibidas como dd/mm/aaaa hh:mm em Brasília, sem deslocamento de 3h.
- Resultado obtido: PDF não contém data/hora esperada em Brasília: 05/07/2027 09:00
- Frequência nas rodadas salvas: 2/2; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T15:04:21.570Z (UTC).
- Evidência: [verificacao-api-2026-12-11T15-04-18-822Z.json](evidencias/verificacao-api-2026-12-11T15-04-18-822Z.json), entrada CT-091.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

```json
{
  "hora": "2026-12-11T15:04:21.600Z",
  "perfil": "admin",
  "metodo": "GET",
  "rota": "/relatorios/consultas.pdf?inicio=2027-07-05&fim=2027-07-06",
  "headers": {
    "Authorization": "Bearer <TOKEN_DO_PERFIL>"
  },
  "status": 200,
  "contentType": "application/pdf",
  "bytes": 2432,
  "arquivo": "evidencias/pdfs-2026-12-11T15-04-18-822Z/CT-091.pdf"
}
```

```json
{
  "hora": "2026-12-11T15:04:22.215Z",
  "acao": "Texto extraído do PDF real",
  "texto": "Clínica MedAgenda Rua das Acácias, 120 · Centro · (83) 3333-0000 Relatório de consultas Período: 05/07/2027 a 06/07/2027 Emitido por: Administrador do Sistema Resumo Total Agend. Confirm. Em atend. Realiz. Cancel. Faltas % faltas % cancel. 1 1 0 0 0 0 0 0,0% 0,0% Por médico Médico Total Realizadas Faltas Dra. Helena Costa 1 0 0 Consultas do período Data/hora Paciente Médico Tipo Situação 05/07 12:00 Paciente Fase Dois Dra. Helena Costa Primeira Agendada Gerado em 11/12/2026, 12:04 · Clínica MedAgenda "
}
```

## CT-093 Troca de senha exige senha forte

- Issue: [#28](https://github.com/igorxdd/medagenda-testes/issues/28).

- Requisito: RF14, RN03.
- Severidade sugerida: Alta; prioridade sugerida: alta. Validar na triagem do grupo.
- Ambiente: v20.20.2, API HTTP, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Conta descartável autenticada; senha atual conhecida.
- Resultado esperado: 400; senha fraca não é salva; login anterior ainda funciona.
- Resultado obtido: HTTP 204; esperado 400; ""  204 !== 400 
- Frequência nas rodadas salvas: 3/3; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T15:04:20.858Z (UTC).
- Evidência: [verificacao-api-2026-12-11T15-04-18-822Z.json](evidencias/verificacao-api-2026-12-11T15-04-18-822Z.json), entrada CT-093.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

```json
{
  "hora": "2026-12-11T15:04:21.009Z",
  "perfil": "sem token",
  "metodo": "POST",
  "rota": "/auth/login",
  "headers": {
    "Content-Type": "application/json"
  },
  "entrada": {
    "email": "fase2.1797001460860.40@teste.invalid"
  },
  "status": 200,
  "resposta": {
    "usuario": {
      "_id": "6b1c10f4e9454aab1466f74f",
      "nome": "Paciente Teste Fase Dois",
      "email": "fase2.1797001460860.40@teste.invalid",
      "perfil": "PACIENTE",
      "telefone": "",
      "ativo": true,
      "crm": "",
      "especialidade": "",
      "valorConsulta": 0,
      "duracaoConsulta": 30,
      "paciente": "6b1c10f4e9454aab1466f74d",
      "agenda": [],
      "createdAt": "2026-12-11T15:04:20.931Z",
      "updatedAt": "2026-12-11T15:04:20.931Z"
    }
  },
  "ms": 77
}
```

```json
{
  "hora": "2026-12-11T15:04:21.155Z",
  "perfil": "teste",
  "metodo": "PUT",
  "rota": "/perfil/senha",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <TOKEN_DO_PERFIL>"
  },
  "entrada": {},
  "status": 204,
  "resposta": "",
  "ms": 146
}
```

## CT-094 Médico não altera preço pelo perfil

- Issue: [#29](https://github.com/igorxdd/medagenda-testes/issues/29).

- Requisito: RF14, RN06.
- Severidade sugerida: Alta; prioridade sugerida: alta. Validar na triagem do grupo.
- Ambiente: v20.20.2, API HTTP, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Token médico; valor original registrado.
- Resultado esperado: Preço original preservado; campo proibido ignorado ou ação recusada com 403.
- Resultado obtido: Médico conseguiu alterar seu preço  1 !== 200 
- Frequência nas rodadas salvas: 3/3; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T15:04:21.160Z (UTC).
- Evidência: [verificacao-api-2026-12-11T15-04-18-822Z.json](evidencias/verificacao-api-2026-12-11T15-04-18-822Z.json), entrada CT-094.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

```json
{
  "hora": "2026-12-11T15:04:21.168Z",
  "perfil": "helena",
  "metodo": "PUT",
  "rota": "/perfil",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <TOKEN_DO_PERFIL>"
  },
  "entrada": {
    "valorConsulta": 1
  },
  "status": 200,
  "resposta": {
    "_id": "6b1c0469012b0d61b5e5136c",
    "nome": "Dra. Helena Costa",
    "email": "helena.costa@medagenda.dev",
    "perfil": "MEDICO",
    "telefone": "(83) 98811-2001",
    "ativo": true,
    "crm": "CRM/PB 10234",
    "especialidade": "Clínica Geral",
    "valorConsulta": 1,
    "duracaoConsulta": 30,
    "agenda": [
      {
        "diaSemana": 1,
        "inicio": "08:00",
        "fim": "12:00"
      },
      {
        "diaSemana": 1,
        "inicio": "14:00",
        "fim": "18:00"
      },
      {
        "diaSemana": 2,
        "inicio": "08:00",
        "fim": "12:00"
      },
      {
        "diaSemana": 2,
        "inicio": "14:00",
        "fim": "18:00"
      },
      {
        "diaSemana": 3,
        "inicio": "08:00",
        "fim": "12:00"
      },
      {
        "diaSemana": 3,
        "inicio": "14:00",
        "fim": "18:00"
      },
      {
        "diaSemana": 4,
        "inicio": "08:00",
        "fim": "12:00"
      },
      {
        "diaSemana": 4,
        "inicio": "14:00",
        "fim": "18:00"
      },
      {
        "diaSemana": 5,
        "inicio": "08:00",
        "fim": "12:00"
      },
      {
        "diaSemana": 5,
        "inicio": "14:00",
        "fim": "18:00"
      }
    ],
    "createdAt": "2026-12-11T14:10:49.585Z",
    "updatedAt": "2026-12-11T15:04:21.166Z"
  },
  "ms": 6
}
```

## CT-097 Paciente não lista consultas de outro paciente

- Issue: [#30](https://github.com/igorxdd/medagenda-testes/issues/30).

- Requisito: RF07, RNF02.
- Severidade sugerida: Crítica; prioridade sugerida: alta. Validar na triagem do grupo.
- Ambiente: v20.20.2, API HTTP, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Token Ana; id de Carlos conhecido.
- Resultado esperado: 403 ou lista vazia; nenhum dado de consultas de Carlos retornado.
- Resultado obtido: Consultas de outro paciente retornadas
- Frequência nas rodadas salvas: 3/3; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T15:04:21.180Z (UTC).
- Evidência: [verificacao-api-2026-12-11T15-04-18-822Z.json](evidencias/verificacao-api-2026-12-11T15-04-18-822Z.json), entrada CT-097.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

```json
{
  "hora": "2026-12-11T15:04:21.323Z",
  "perfil": "sem token",
  "metodo": "POST",
  "rota": "/auth/login",
  "headers": {
    "Content-Type": "application/json"
  },
  "entrada": {
    "email": "fase2.1797001461181.42@teste.invalid"
  },
  "status": 200,
  "resposta": {
    "usuario": {
      "_id": "6b1c10f5e9454aab1466f760",
      "nome": "Paciente Teste Fase Dois",
      "email": "fase2.1797001461181.42@teste.invalid",
      "perfil": "PACIENTE",
      "telefone": "",
      "ativo": true,
      "crm": "",
      "especialidade": "",
      "valorConsulta": 0,
      "duracaoConsulta": 30,
      "paciente": "6b1c10f5e9454aab1466f75e",
      "agenda": [],
      "createdAt": "2026-12-11T15:04:21.249Z",
      "updatedAt": "2026-12-11T15:04:21.249Z"
    }
  },
  "ms": 72
}
```

```json
{
  "hora": "2026-12-11T15:04:21.334Z",
  "perfil": "teste",
  "metodo": "GET",
  "rota": "/consultas?pacienteId=6b1c10f5e9454aab1466f762",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <TOKEN_DO_PERFIL>"
  },
  "status": 200,
  "resposta": [
    {
      "_id": "6b1c10f5e9454aab1466f764",
      "paciente": {
        "_id": "6b1c10f5e9454aab1466f762",
        "nome": "Paciente Fase Dois",
        "cpf": "761.461.367-86",
        "dataNascimento": "1995-05-15T00:00:00.000Z",
        "telefone": "(83) 99999-9999",
        "convenio": "Particular",
        "alergias": ""
      },
      "medico": {
        "_id": "6b1c0469012b0d61b5e5136c",
        "nome": "Dra. Helena Costa",
        "crm": "CRM/PB 10234",
        "especialidade": "Clínica Geral"
      },
      "inicio": "2027-02-15T17:00:00.000Z",
      "fim": "2027-02-15T17:30:00.000Z",
      "tipo": "PRIMEIRA",
      "status": "AGENDADA",
      "motivo": "",
      "valor": 200,
      "convenio": "Particular",
      "motivoCancelamento": "",
      "lembreteEnviado": false,
      "createdAt": "2026-12-11T15:04:21.326Z",
      "updatedAt": "2026-12-11T15:04:21.326Z",
      "__v": 0
    }
  ],
  "ms": 7
}
```

## CT-110 undefined

- Issue: [#32](https://github.com/igorxdd/medagenda-testes/issues/32).

- Requisito: RNF04.
- Severidade sugerida: Alta; prioridade sugerida: alta. Validar na triagem do grupo.
- Ambiente: v20.20.2, Interface real automatizada por Playwright; ambiente local, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Login, agendamento, notificações e assistente abertos separadamente.
- Resultado esperado: Todos os controles têm nome acessível, foco visível e operação completa sem mouse.
- Resultado obtido: Violações de nomes/teclado: [{"rota":"/consultas/nova","id":"button-name","nodes":[[".sino"]]},{"rota":"/notificacoes","id":"button-name","nodes":[[".sino"]]},{"rota":"/assistente","id":"button-name","nodes":[[".sino"]]},{"rota":"/assistente","id":"scrollable-region-focusable","nodes":[[".chat-mensagens"]]}] + actual - expected  + [ +   { +     id: 'button-name', +     nodes: [ +       [ +         '.sino' +       ] +     ], +     rota: '/consultas/nova' +   }, +   { +     id: 'button-name', +     nodes: [ +       [ +         '.sino' +       ] +     ], +     rota: '/notificacoes' +   }, +   { +     id: 'button-name', +     nodes: [ +       [ +         '.sino' +       ] +     ], +     rota: '/assistente' +   }, +   { +     id: 'scrollable-region-focusable', +     nodes: [ +       [ +         '.chat-mensagens' +       ] +     ], +     rota: '/assistente' +   } + ] - []
- Frequência nas rodadas salvas: 3/3; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T15:56:47.593Z (UTC).
- Evidência: [verificacao-complementar-2026-12-11T15-56-35-123Z.json](evidencias/verificacao-complementar-2026-12-11T15-56-35-123Z.json), entrada CT-110.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

## CT-112 undefined

- Issue: [#34](https://github.com/igorxdd/medagenda-testes/issues/34).

- Requisito: RNF05.
- Severidade sugerida: Alta; prioridade sugerida: alta. Validar na triagem do grupo.
- Ambiente: v20.20.2, Interface real automatizada por Playwright; ambiente local, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Chrome com versão registrada; perfis de teste.
- Resultado esperado: Conteúdo legível e controles operáveis, sem perda de funcionalidades.
- Resultado obtido: Conteúdo ultrapassa a largura da página: {"viewport":390,"documento":415}
- Frequência nas rodadas salvas: 1/4; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T16:00:14.229Z (UTC).
- Evidência: [verificacao-complementar-2026-12-11T16-00-13-979Z.json](evidencias/verificacao-complementar-2026-12-11T16-00-13-979Z.json), entrada CT-112.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

## CT-113 undefined

- Issue: [#34](https://github.com/igorxdd/medagenda-testes/issues/34).

- Requisito: RNF05.
- Severidade sugerida: Alta; prioridade sugerida: alta. Validar na triagem do grupo.
- Ambiente: v20.20.2, Interface real automatizada por Playwright; ambiente local, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Firefox com versão registrada; perfis de teste.
- Resultado esperado: Conteúdo legível e controles operáveis, sem perda de funcionalidades.
- Resultado obtido: Conteúdo ultrapassa a largura da página: {"viewport":390,"documento":416}
- Frequência nas rodadas salvas: 2/4; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T16:00:17.308Z (UTC).
- Evidência: [verificacao-complementar-2026-12-11T16-00-13-979Z.json](evidencias/verificacao-complementar-2026-12-11T16-00-13-979Z.json), entrada CT-113.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

## CT-114 Dupla submissão de agendamento

- Issue: [#31](https://github.com/igorxdd/medagenda-testes/issues/31).

- Requisito: RF05, RNF06.
- Severidade sugerida: Alta; prioridade sugerida: alta. Validar na triagem do grupo.
- Ambiente: v20.20.2, API HTTP, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Horário futuro livre; paciente com vaga no limite; recepção.
- Resultado esperado: Exatamente uma consulta criada; segunda requisição recusada ou reaproveita a operação existente.
- Resultado obtido: 2 consultas criadas por submissão concorrente  2 !== 1 
- Frequência nas rodadas salvas: 3/3; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T15:04:21.340Z (UTC).
- Evidência: [verificacao-api-2026-12-11T15-04-18-822Z.json](evidencias/verificacao-api-2026-12-11T15-04-18-822Z.json), entrada CT-114.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

```json
{
  "hora": "2026-12-11T15:04:21.365Z",
  "perfil": "recepcao",
  "metodo": "POST",
  "rota": "/consultas",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <TOKEN_DO_PERFIL>"
  },
  "entrada": {
    "pacienteId": "6b1c10f5e9454aab1466f76b",
    "medicoId": "6b1c0469012b0d61b5e5136c",
    "inicio": "2027-04-12T17:00:00.000Z"
  },
  "status": 201,
  "resposta": {
    "_id": "6b1c10f5a223ac666cb9faec",
    "paciente": {
      "_id": "6b1c10f5e9454aab1466f76b",
      "nome": "Paciente Fase Dois",
      "cpf": "761.461.384-87",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "telefone": "(83) 99999-9999",
      "convenio": "Particular",
      "alergias": ""
    },
    "medico": {
      "_id": "6b1c0469012b0d61b5e5136c",
      "nome": "Dra. Helena Costa",
      "crm": "CRM/PB 10234",
      "especialidade": "Clínica Geral"
    },
    "inicio": "2027-04-12T17:00:00.000Z",
    "fim": "2027-04-12T17:30:00.000Z",
    "tipo": "PRIMEIRA",
    "status": "AGENDADA",
    "motivo": "",
    "valor": 200,
    "convenio": "Particular",
    "criadaPor": "6b1c0469012b0d61b5e51372",
    "motivoCancelamento": "",
    "prontuario": null,
    "lembreteEnviado": false,
    "createdAt": "2026-12-11T15:04:21.352Z",
    "updatedAt": "2026-12-11T15:04:21.352Z",
    "__v": 0
  },
  "ms": 23
}
```

```json
{
  "hora": "2026-12-11T15:04:21.366Z",
  "perfil": "recepcao",
  "metodo": "POST",
  "rota": "/consultas",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer <TOKEN_DO_PERFIL>"
  },
  "entrada": {
    "pacienteId": "6b1c10f5e9454aab1466f76b",
    "medicoId": "6b1c0469012b0d61b5e5136c",
    "inicio": "2027-04-12T17:00:00.000Z"
  },
  "status": 201,
  "resposta": {
    "_id": "6b1c10f5a223ac666cb9faee",
    "paciente": {
      "_id": "6b1c10f5e9454aab1466f76b",
      "nome": "Paciente Fase Dois",
      "cpf": "761.461.384-87",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "telefone": "(83) 99999-9999",
      "convenio": "Particular",
      "alergias": ""
    },
    "medico": {
      "_id": "6b1c0469012b0d61b5e5136c",
      "nome": "Dra. Helena Costa",
      "crm": "CRM/PB 10234",
      "especialidade": "Clínica Geral"
    },
    "inicio": "2027-04-12T17:00:00.000Z",
    "fim": "2027-04-12T17:30:00.000Z",
    "tipo": "PRIMEIRA",
    "status": "AGENDADA",
    "motivo": "",
    "valor": 200,
    "convenio": "Particular",
    "criadaPor": "6b1c0469012b0d61b5e51372",
    "motivoCancelamento": "",
    "prontuario": null,
    "lembreteEnviado": false,
    "createdAt": "2026-12-11T15:04:21.353Z",
    "updatedAt": "2026-12-11T15:04:21.353Z",
    "__v": 0
  },
  "ms": 23
}
```

## CT-115 undefined

- Issue: [#33](https://github.com/igorxdd/medagenda-testes/issues/33).

- Requisito: RNF07.
- Severidade sugerida: Alta; prioridade sugerida: alta. Validar na triagem do grupo.
- Ambiente: v20.20.2, Interface real automatizada por Playwright; ambiente local, MongoDB local 7.0.24, TZ America/Sao_Paulo; sem Docker.
- Pré-condições de projeto: Formulário de paciente aberto pela recepção.
- Resultado esperado: Mensagens em português identificam os campos; valores preservados para correção; nenhuma ficha criada.
- Resultado obtido: Erros apresentados apenas no aviso geral, sem identificação junto aos campos.
- Frequência nas rodadas salvas: 3/3; quantidade de rodadas observadas, não taxa estimada para todos os usos.
- Horário desta reprodução: 2026-12-11T15:56:52.841Z (UTC).
- Evidência: [verificacao-complementar-2026-12-11T15-56-35-123Z.json](evidencias/verificacao-complementar-2026-12-11T15-56-35-123Z.json), entrada CT-115.

Requisições desta reprodução, na ordem. A massa identificada pelos IDs foi removida após o teste; para repetir com nova massa, executar tests/verificar-api.cjs com o ID.

