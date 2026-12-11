| Campo | Descrição |
| --- | --- |
| ID | CT-097 |
| Requisito | RF07, RNF02 |
| Título | `[CONSULTAS / PERMISSÕES] - Falha ao impedir paciente de listar consultas de terceiros` |
| Técnica | Tabela de decisão. |
| Pré-condições | Token do paciente fictício preparado; id de Carlos conhecido. Ambiente local: Windows 11, Node.js 20.20.2 e MongoDB 7.0.24; aplicação original sem alterações e sem Docker. A preparação específica está descrita abaixo. |
| Passo-a-passo | 1. Preparar a massa fictícia descrita nas pré-condições e na seção de preparação abaixo.<br>2. Autenticar como o paciente da ficha preparada (nesta rodada, `fase2.1797001461181.42@teste.invalid`, senha fictícia `Teste@2026`).<br>3. Configurar Authorization → Bearer Token com o token do perfil indicado; os exemplos omitem o valor do token.<br>4. Enviar `GET http://localhost:3000/api/consultas?pacienteId=6b1c10f5e9454aab1466f762`, com os headers e o body apresentados na evidência.<br>5. Conferir o status e os campos retornados e comparar com o resultado esperado.<br>6. Para repetir automaticamente com uma nova massa, executar `./.runtime/node.exe tests/verificar-api.cjs 97`. Os IDs devem ser obtidos da nova rodada, pois a massa descartável é removida ao final. |
| Resultado esperado | 403 ou lista vazia; nenhum dado de consultas de Carlos retornado. |
| Resultado obtido | Consultas de outro paciente retornadas |
| Situação | **Falhou** |

## Evidência

Reprodução em 11/12/2026, 12:04:21 (Brasília). Headers configurados são mostrados com o token omitido; os dados são fictícios.

**GET http://localhost:3000/api/consultas?pacienteId=6b1c10f5e9454aab1466f762**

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
[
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
]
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
      "cpf": "761.461.221-30",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "sexo": "OUTRO",
      "telefone": "(83) 99999-9999",
      "email": "",
      "convenio": "Particular",
      "carteirinha": "",
      "alergias": "",
      "observacoes": "",
      "_id": "6b1c10f5e9454aab1466f75e",
      "createdAt": "2026-12-11T15:04:21.180Z",
      "updatedAt": "2026-12-11T15:04:21.180Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Usuario",
    "dados": {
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
      "_id": "6b1c10f5e9454aab1466f760",
      "agenda": [],
      "createdAt": "2026-12-11T15:04:21.249Z",
      "updatedAt": "2026-12-11T15:04:21.249Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Paciente",
    "dados": {
      "nome": "Paciente Fase Dois",
      "cpf": "761.461.367-86",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "sexo": "OUTRO",
      "telefone": "(83) 99999-9999",
      "email": "",
      "convenio": "Particular",
      "carteirinha": "",
      "alergias": "",
      "observacoes": "",
      "_id": "6b1c10f5e9454aab1466f762",
      "createdAt": "2026-12-11T15:04:21.324Z",
      "updatedAt": "2026-12-11T15:04:21.324Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Consulta",
    "dados": {
      "paciente": "6b1c10f5e9454aab1466f762",
      "medico": "6b1c0469012b0d61b5e5136c",
      "inicio": "2027-02-15T17:00:00.000Z",
      "fim": "2027-02-15T17:30:00.000Z",
      "tipo": "PRIMEIRA",
      "status": "AGENDADA",
      "motivo": "",
      "valor": 200,
      "convenio": "Particular",
      "motivoCancelamento": "",
      "prontuario": null,
      "lembreteEnviado": false,
      "_id": "6b1c10f5e9454aab1466f764",
      "createdAt": "2026-12-11T15:04:21.326Z",
      "updatedAt": "2026-12-11T15:04:21.326Z",
      "__v": 0
    }
  }
]
```

</details>
