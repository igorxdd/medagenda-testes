| Campo | Descrição |
| --- | --- |
| ID | CT-044 |
| Requisito | RF06, RN08 |
| Título | `[PORTAL / AGENDAMENTO] - Falha ao exigir duas horas de antecedência` |
| Técnica | Análise de valor limite. |
| Pré-condições | Paciente com menos de 3 consultas; médico de teste com bloco amplo; relógio controlado na massa; sem conflito. Ambiente local: Windows 11, Node.js 20.20.2 e MongoDB 7.0.24; aplicação original sem alterações e sem Docker. A preparação específica está descrita abaixo. |
| Passo-a-passo | 1. Preparar a massa fictícia descrita nas pré-condições e na seção de preparação abaixo.<br>2. Autenticar como o paciente da ficha preparada (nesta rodada, `fase2.1797001459534.12@teste.invalid`, senha fictícia `Teste@2026`).<br>3. Configurar Authorization → Bearer Token com o token do perfil indicado; os exemplos omitem o valor do token.<br>4. Enviar `POST http://localhost:3000/api/consultas`, com os headers e o body apresentados na evidência.<br>5. Conferir o status e os campos retornados e comparar com o resultado esperado.<br>6. Para repetir automaticamente com uma nova massa, executar `./.runtime/node.exe tests/verificar-api.cjs 44`. Os IDs devem ser obtidos da nova rodada, pois a massa descartável é removida ao final. |
| Resultado esperado | 422; nenhuma consulta criada; medir a antecedência no instante da requisição para evitar ambiguidade no limite. |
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
  "pacienteId": "6b1c10f3e9454aab1466f67f",
  "medicoId": "6b1c10f3e9454aab1466f683",
  "inicio": "2026-12-11T17:03:19.760Z"
}
```

**Resposta obtida**

HTTP **201**

```json
{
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
      "cpf": "761.459.542-48",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "sexo": "OUTRO",
      "telefone": "(83) 99999-9999",
      "email": "",
      "convenio": "Particular",
      "carteirinha": "",
      "alergias": "",
      "observacoes": "",
      "_id": "6b1c10f3e9454aab1466f67f",
      "createdAt": "2026-12-11T15:04:19.532Z",
      "updatedAt": "2026-12-11T15:04:19.532Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Usuario",
    "dados": {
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
      "_id": "6b1c10f3e9454aab1466f681",
      "agenda": [],
      "createdAt": "2026-12-11T15:04:19.612Z",
      "updatedAt": "2026-12-11T15:04:19.612Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Usuario",
    "dados": {
      "nome": "Médico Teste Fase Dois",
      "email": "medico.1797001459688.13@teste.invalid",
      "perfil": "MEDICO",
      "telefone": "",
      "ativo": true,
      "crm": "CRM/PB 99999",
      "especialidade": "Teste",
      "valorConsulta": 200,
      "duracaoConsulta": 30,
      "agenda": [
        {
          "diaSemana": 0,
          "inicio": "00:00",
          "fim": "23:59"
        },
        {
          "diaSemana": 1,
          "inicio": "00:00",
          "fim": "23:59"
        },
        {
          "diaSemana": 2,
          "inicio": "00:00",
          "fim": "23:59"
        },
        {
          "diaSemana": 3,
          "inicio": "00:00",
          "fim": "23:59"
        },
        {
          "diaSemana": 4,
          "inicio": "00:00",
          "fim": "23:59"
        },
        {
          "diaSemana": 5,
          "inicio": "00:00",
          "fim": "23:59"
        },
        {
          "diaSemana": 6,
          "inicio": "00:00",
          "fim": "23:59"
        }
      ],
      "_id": "6b1c10f3e9454aab1466f683",
      "createdAt": "2026-12-11T15:04:19.757Z",
      "updatedAt": "2026-12-11T15:04:19.757Z",
      "__v": 0
    }
  }
]
```

</details>
