| Campo | Descrição |
| --- | --- |
| ID | CT-063 |
| Requisito | RF07, RN12 |
| Título | `[PORTAL / CANCELAMENTO] - Falha ao aplicar prazo mínimo de 24 horas` |
| Técnica | Análise de valor limite. |
| Pré-condições | Consulta própria AGENDADA; limite medido no instante da requisição. Ambiente local: Windows 11, Node.js 20.20.2 e MongoDB 7.0.24; aplicação original sem alterações e sem Docker. A preparação específica está descrita abaixo. |
| Passo-a-passo | 1. Preparar a massa fictícia descrita nas pré-condições e na seção de preparação abaixo.<br>2. Autenticar como o paciente da ficha preparada (nesta rodada, `fase2.1797001459928.20@teste.invalid`, senha fictícia `Teste@2026`).<br>3. Configurar Authorization → Bearer Token com o token do perfil indicado; os exemplos omitem o valor do token.<br>4. Enviar `PATCH http://localhost:3000/api/consultas/6b1c10f4e9454aab1466f6bf/cancelar`, com os headers e o body apresentados na evidência.<br>5. Conferir o status e os campos retornados e comparar com o resultado esperado.<br>6. Para repetir automaticamente com uma nova massa, executar `./.runtime/node.exe tests/verificar-api.cjs 63`. Os IDs devem ser obtidos da nova rodada, pois a massa descartável é removida ao final. |
| Resultado esperado | 422; consulta permanece ativa. |
| Resultado obtido | HTTP 200; esperado 422. |
| Situação | **Falhou** |

## Evidência

Reprodução em 11/12/2026, 12:04:19 (Brasília). Headers configurados são mostrados com o token omitido; os dados são fictícios.

**PATCH http://localhost:3000/api/consultas/6b1c10f4e9454aab1466f6bf/cancelar**

**Request headers**

```http
Content-Type: application/json
Authorization: Bearer <TOKEN_DO_PERFIL>
```

**Request body**

```json
{
  "motivo": "Teste de prazo"
}
```

**Resposta obtida**

HTTP **200**

```json
{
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
      "cpf": "761.459.945-41",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "sexo": "OUTRO",
      "telefone": "(83) 99999-9999",
      "email": "",
      "convenio": "Particular",
      "carteirinha": "",
      "alergias": "",
      "observacoes": "",
      "_id": "6b1c10f3e9454aab1466f6bb",
      "createdAt": "2026-12-11T15:04:19.926Z",
      "updatedAt": "2026-12-11T15:04:19.926Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Usuario",
    "dados": {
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
      "_id": "6b1c10f3e9454aab1466f6bd",
      "agenda": [],
      "createdAt": "2026-12-11T15:04:19.994Z",
      "updatedAt": "2026-12-11T15:04:19.994Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Consulta",
    "dados": {
      "paciente": "6b1c10f3e9454aab1466f6bb",
      "medico": "6b1c0469012b0d61b5e5136c",
      "inicio": "2026-12-12T15:03:20.075Z",
      "fim": "2026-12-12T15:33:20.075Z",
      "tipo": "PRIMEIRA",
      "status": "AGENDADA",
      "motivo": "",
      "valor": 200,
      "convenio": "Particular",
      "motivoCancelamento": "",
      "prontuario": null,
      "lembreteEnviado": false,
      "_id": "6b1c10f4e9454aab1466f6bf",
      "createdAt": "2026-12-11T15:04:20.076Z",
      "updatedAt": "2026-12-11T15:04:20.076Z",
      "__v": 0
    }
  }
]
```

</details>
