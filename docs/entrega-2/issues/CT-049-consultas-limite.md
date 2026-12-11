| Campo | Descrição |
| --- | --- |
| ID | CT-049 |
| Requisito | RF05, RF06, RN09 |
| Título | `[CONSULTAS / LIMITE] - Falha ao contar consultas confirmadas no limite de futuras` |
| Técnica | Análise de valor limite. |
| Pré-condições | Paciente com 2 agendadas e 1 confirmada futuras; horário livre. Ambiente local: Windows 11, Node.js 20.20.2 e MongoDB 7.0.24; aplicação original sem alterações e sem Docker. A preparação específica está descrita abaixo. |
| Passo-a-passo | 1. Preparar a massa fictícia descrita nas pré-condições e na seção de preparação abaixo.<br>2. Autenticar como recepção, usando a conta fictícia `joana.lima@medagenda.dev / Secretaria@2026`.<br>3. Configurar Authorization → Bearer Token com o token do perfil indicado; os exemplos omitem o valor do token.<br>4. Enviar `POST http://localhost:3000/api/consultas`, com os headers e o body apresentados na evidência.<br>5. Conferir o status e os campos retornados e comparar com o resultado esperado.<br>6. Para repetir automaticamente com uma nova massa, executar `./.runtime/node.exe tests/verificar-api.cjs 49`. Os IDs devem ser obtidos da nova rodada, pois a massa descartável é removida ao final. |
| Resultado esperado | 422; total continua 3. |
| Resultado obtido | HTTP 201; esperado 422. |
| Situação | **Falhou** |

## Evidência

Reprodução em 11/12/2026, 12:04:19 (Brasília). Headers configurados são mostrados com o token omitido; os dados são fictícios.

**POST http://localhost:3000/api/consultas**

**Request headers**

```http
Content-Type: application/json
Authorization: Bearer <TOKEN_DO_PERFIL>
```

**Request body**

```json
{
  "pacienteId": "6b1c10f3e9454aab1466f68a",
  "medicoId": "6b1c0469012b0d61b5e5136c",
  "inicio": "2027-02-15T17:00:00.000Z"
}
```

**Resposta obtida**

HTTP **201**

```json
{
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
      "cpf": "761.459.797-47",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "sexo": "OUTRO",
      "telefone": "(83) 99999-9999",
      "email": "",
      "convenio": "Particular",
      "carteirinha": "",
      "alergias": "",
      "observacoes": "",
      "_id": "6b1c10f3e9454aab1466f68a",
      "createdAt": "2026-12-11T15:04:19.783Z",
      "updatedAt": "2026-12-11T15:04:19.783Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Consulta",
    "dados": {
      "paciente": "6b1c10f3e9454aab1466f68a",
      "medico": "6b1c0469012b0d61b5e5136c",
      "inicio": "2027-03-01T17:00:00.000Z",
      "fim": "2027-03-01T17:30:00.000Z",
      "tipo": "PRIMEIRA",
      "status": "AGENDADA",
      "motivo": "",
      "valor": 200,
      "convenio": "Particular",
      "motivoCancelamento": "",
      "prontuario": null,
      "lembreteEnviado": false,
      "_id": "6b1c10f3e9454aab1466f68c",
      "createdAt": "2026-12-11T15:04:19.786Z",
      "updatedAt": "2026-12-11T15:04:19.786Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Consulta",
    "dados": {
      "paciente": "6b1c10f3e9454aab1466f68a",
      "medico": "6b1c0469012b0d61b5e5136c",
      "inicio": "2027-03-08T17:00:00.000Z",
      "fim": "2027-03-08T17:30:00.000Z",
      "tipo": "PRIMEIRA",
      "status": "AGENDADA",
      "motivo": "",
      "valor": 200,
      "convenio": "Particular",
      "motivoCancelamento": "",
      "prontuario": null,
      "lembreteEnviado": false,
      "_id": "6b1c10f3e9454aab1466f68e",
      "createdAt": "2026-12-11T15:04:19.788Z",
      "updatedAt": "2026-12-11T15:04:19.788Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Consulta",
    "dados": {
      "paciente": "6b1c10f3e9454aab1466f68a",
      "medico": "6b1c0469012b0d61b5e5136c",
      "inicio": "2027-03-15T17:00:00.000Z",
      "fim": "2027-03-15T17:30:00.000Z",
      "tipo": "PRIMEIRA",
      "status": "CONFIRMADA",
      "motivo": "",
      "valor": 200,
      "convenio": "Particular",
      "motivoCancelamento": "",
      "prontuario": null,
      "lembreteEnviado": false,
      "_id": "6b1c10f3e9454aab1466f690",
      "createdAt": "2026-12-11T15:04:19.789Z",
      "updatedAt": "2026-12-11T15:04:19.789Z",
      "__v": 0
    }
  }
]
```

</details>
