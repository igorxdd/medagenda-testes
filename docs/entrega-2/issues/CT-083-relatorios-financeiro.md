| Campo | Descrição |
| --- | --- |
| ID | CT-083 |
| Requisito | RF15, RN17 |
| Título | `[RELATÓRIOS / FINANCEIRO] - Falha ao considerar somente consultas realizadas na receita` |
| Técnica | Tabela de decisão. |
| Pré-condições | Período controlado com 1 realizada de R$200, 1 cancelada de R$350 e 1 agendada de R$250. Ambiente local: Windows 11, Node.js 20.20.2 e MongoDB 7.0.24; aplicação original sem alterações e sem Docker. A preparação específica está descrita abaixo. |
| Passo-a-passo | 1. Preparar a massa fictícia descrita nas pré-condições e na seção de preparação abaixo.<br>2. Autenticar como administrador, usando a conta fictícia `admin@medagenda.dev / Admin@2026`.<br>3. Configurar Authorization → Bearer Token com o token do perfil indicado; os exemplos omitem o valor do token.<br>4. Enviar `GET http://localhost:3000/api/relatorios/financeiro?inicio=2027-06-21&fim=2027-06-22`, com os headers e o body apresentados na evidência.<br>5. Conferir o status e os campos retornados e comparar com o resultado esperado.<br>6. Para repetir automaticamente com uma nova massa, executar `./.runtime/node.exe tests/verificar-api.cjs 83`. Os IDs devem ser obtidos da nova rodada, pois a massa descartável é removida ao final. |
| Resultado esperado | receita=200; atendimentos=1; ticketMedio=200; agrupamentos somam esses valores. |
| Resultado obtido | A API retornou receita=800. O esperado era 200, considerando somente a consulta realizada da massa. |
| Situação | **Falhou** |

## Evidência

Reprodução em 11/12/2026, 12:04:20 (Brasília). Headers configurados são mostrados com o token omitido; os dados são fictícios.

**GET http://localhost:3000/api/relatorios/financeiro?inicio=2027-06-21&fim=2027-06-22**

**Request headers**

```http
Content-Type: application/json
Authorization: Bearer <TOKEN_DO_PERFIL>
```

**Request body**

Sem corpo de requisição.

**Resposta obtida**

HTTP **200**

```json
{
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
      "cpf": "761.460.380-08",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "sexo": "OUTRO",
      "telefone": "(83) 99999-9999",
      "email": "",
      "convenio": "Particular",
      "carteirinha": "",
      "alergias": "",
      "observacoes": "",
      "_id": "6b1c10f4e9454aab1466f716",
      "createdAt": "2026-12-11T15:04:20.350Z",
      "updatedAt": "2026-12-11T15:04:20.350Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Consulta",
    "dados": {
      "paciente": "6b1c10f4e9454aab1466f716",
      "medico": "6b1c0469012b0d61b5e5136c",
      "inicio": "2027-06-21T17:00:00.000Z",
      "fim": "2027-06-21T17:30:00.000Z",
      "tipo": "PRIMEIRA",
      "status": "REALIZADA",
      "motivo": "",
      "valor": 200,
      "convenio": "Particular",
      "motivoCancelamento": "",
      "prontuario": null,
      "lembreteEnviado": false,
      "_id": "6b1c10f4e9454aab1466f718",
      "createdAt": "2026-12-11T15:04:20.352Z",
      "updatedAt": "2026-12-11T15:04:20.352Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Paciente",
    "dados": {
      "nome": "Paciente Fase Dois",
      "cpf": "761.460.384-23",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "sexo": "OUTRO",
      "telefone": "(83) 99999-9999",
      "email": "",
      "convenio": "Particular",
      "carteirinha": "",
      "alergias": "",
      "observacoes": "",
      "_id": "6b1c10f4e9454aab1466f71a",
      "createdAt": "2026-12-11T15:04:20.353Z",
      "updatedAt": "2026-12-11T15:04:20.353Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Consulta",
    "dados": {
      "paciente": "6b1c10f4e9454aab1466f71a",
      "medico": "6b1c0469012b0d61b5e5136c",
      "inicio": "2027-06-21T17:00:00.000Z",
      "fim": "2027-06-21T17:30:00.000Z",
      "tipo": "PRIMEIRA",
      "status": "CANCELADA",
      "motivo": "",
      "valor": 350,
      "convenio": "Particular",
      "motivoCancelamento": "",
      "prontuario": null,
      "lembreteEnviado": false,
      "_id": "6b1c10f4e9454aab1466f71c",
      "createdAt": "2026-12-11T15:04:20.355Z",
      "updatedAt": "2026-12-11T15:04:20.355Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Paciente",
    "dados": {
      "nome": "Paciente Fase Dois",
      "cpf": "761.460.388-57",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "sexo": "OUTRO",
      "telefone": "(83) 99999-9999",
      "email": "",
      "convenio": "Particular",
      "carteirinha": "",
      "alergias": "",
      "observacoes": "",
      "_id": "6b1c10f4e9454aab1466f71e",
      "createdAt": "2026-12-11T15:04:20.356Z",
      "updatedAt": "2026-12-11T15:04:20.356Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Consulta",
    "dados": {
      "paciente": "6b1c10f4e9454aab1466f71e",
      "medico": "6b1c0469012b0d61b5e5136c",
      "inicio": "2027-06-21T17:00:00.000Z",
      "fim": "2027-06-21T17:30:00.000Z",
      "tipo": "PRIMEIRA",
      "status": "AGENDADA",
      "motivo": "",
      "valor": 250,
      "convenio": "Particular",
      "motivoCancelamento": "",
      "prontuario": null,
      "lembreteEnviado": false,
      "_id": "6b1c10f4e9454aab1466f720",
      "createdAt": "2026-12-11T15:04:20.357Z",
      "updatedAt": "2026-12-11T15:04:20.357Z",
      "__v": 0
    }
  }
]
```

</details>
