| Campo | Descrição |
| --- | --- |
| ID | CT-057 |
| Requisito | RF08, RN11 |
| Título | `[ATENDIMENTO / INÍCIO] - Falha ao restringir início do atendimento ao dia da consulta` |
| Técnica | Transição de estados. |
| Pré-condições | Token do médico responsável; consulta CONFIRMADA amanhã. Ambiente local: Windows 11, Node.js 20.20.2 e MongoDB 7.0.24; aplicação original sem alterações e sem Docker. A preparação específica está descrita abaixo. |
| Passo-a-passo | 1. Preparar a massa fictícia descrita nas pré-condições e na seção de preparação abaixo.<br>2. Autenticar como médica responsável (Helena), usando a conta fictícia `helena.costa@medagenda.dev / Medico@2026`.<br>3. Configurar Authorization → Bearer Token com o token do perfil indicado; os exemplos omitem o valor do token.<br>4. Enviar `PATCH http://localhost:3000/api/consultas/6b1c10f3e9454aab1466f6ab/iniciar`, com os headers e o body apresentados na evidência.<br>5. Conferir o status e os campos retornados e comparar com o resultado esperado.<br>6. Para repetir automaticamente com uma nova massa, executar `./.runtime/node.exe tests/verificar-api.cjs 57`. Os IDs devem ser obtidos da nova rodada, pois a massa descartável é removida ao final. |
| Resultado esperado | 422; status permanece CONFIRMADA. |
| Resultado obtido | HTTP 200; esperado 422. |
| Situação | **Falhou** |

## Evidência

Reprodução em 11/12/2026, 12:04:19 (Brasília). Headers configurados são mostrados com o token omitido; os dados são fictícios.

**PATCH http://localhost:3000/api/consultas/6b1c10f3e9454aab1466f6ab/iniciar**

**Request headers**

```http
Content-Type: application/json
Authorization: Bearer <TOKEN_DO_PERFIL>
```

**Request body**

```json
{
  "motivo": "Teste"
}
```

**Resposta obtida**

HTTP **200**

```json
{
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
}
```

<details>
<summary>Preparação da massa fictícia usada nesta reprodução</summary>

A preparação abaixo foi feita diretamente no MongoDB pelo script de teste; não representa requisições HTTP. Os IDs e datas são os da rodada registrada e devem ser recalculados ao repetir. Hashes e tokens foram omitidos.

```json
[
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Paciente",
    "dados": {
      "nome": "Paciente Fase Dois",
      "cpf": "761.459.900-40",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "sexo": "OUTRO",
      "telefone": "(83) 99999-9999",
      "email": "",
      "convenio": "Particular",
      "carteirinha": "",
      "alergias": "",
      "observacoes": "",
      "_id": "6b1c10f3e9454aab1466f6a9",
      "createdAt": "2026-12-11T15:04:19.883Z",
      "updatedAt": "2026-12-11T15:04:19.883Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Consulta",
    "dados": {
      "paciente": "6b1c10f3e9454aab1466f6a9",
      "medico": "6b1c0469012b0d61b5e5136c",
      "inicio": "2027-02-15T17:00:00.000Z",
      "fim": "2027-02-15T17:30:00.000Z",
      "tipo": "PRIMEIRA",
      "status": "CONFIRMADA",
      "motivo": "",
      "valor": 200,
      "convenio": "Particular",
      "motivoCancelamento": "",
      "prontuario": null,
      "lembreteEnviado": false,
      "_id": "6b1c10f3e9454aab1466f6ab",
      "createdAt": "2026-12-11T15:04:19.885Z",
      "updatedAt": "2026-12-11T15:04:19.885Z",
      "__v": 0
    }
  }
]
```

</details>
