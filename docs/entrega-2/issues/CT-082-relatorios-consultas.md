| Campo | Descrição |
| --- | --- |
| ID | CT-082 |
| Requisito | RF15, RN16 |
| Título | `[RELATÓRIOS / CONSULTAS] - Falha ao calcular a taxa de faltas conforme RN16` |
| Técnica | Tabela de decisão. |
| Pré-condições | Período controlado com 2 realizadas, 1 falta, 1 cancelada e 1 agendada, todas incluídas no filtro. Ambiente local: Windows 11, Node.js 20.20.2 e MongoDB 7.0.24; aplicação original sem alterações e sem Docker. A preparação específica está descrita abaixo. |
| Passo-a-passo | 1. Preparar a massa fictícia descrita nas pré-condições e na seção de preparação abaixo.<br>2. Autenticar como administrador, usando a conta fictícia `admin@medagenda.dev / Admin@2026`.<br>3. Configurar Authorization → Bearer Token com o token do perfil indicado; os exemplos omitem o valor do token.<br>4. Enviar `GET http://localhost:3000/api/relatorios/consultas?inicio=2027-06-14&fim=2027-06-15`, com os headers e o body apresentados na evidência.<br>5. Conferir o status e os campos retornados e comparar com o resultado esperado.<br>6. Para repetir automaticamente com uma nova massa, executar `./.runtime/node.exe tests/verificar-api.cjs 82`. Os IDs devem ser obtidos da nova rodada, pois a massa descartável é removida ao final. |
| Resultado esperado | taxaFaltas=1/3; taxaCancelamento=1/5; total=5; contagens por médico coerentes. |
| Resultado obtido | A API retornou taxaFaltas=0.20 (20%). O esperado era 1/3, aproximadamente 33,33%. |
| Situação | **Falhou** |

## Evidência

Reprodução em 11/12/2026, 12:04:20 (Brasília). Headers configurados são mostrados com o token omitido; os dados são fictícios.

**GET http://localhost:3000/api/relatorios/consultas?inicio=2027-06-14&fim=2027-06-15**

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
      "cpf": "761.460.344-36",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "sexo": "OUTRO",
      "telefone": "(83) 99999-9999",
      "email": "",
      "convenio": "Particular",
      "carteirinha": "",
      "alergias": "",
      "observacoes": "",
      "_id": "6b1c10f4e9454aab1466f6fd",
      "createdAt": "2026-12-11T15:04:20.320Z",
      "updatedAt": "2026-12-11T15:04:20.320Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Consulta",
    "dados": {
      "paciente": "6b1c10f4e9454aab1466f6fd",
      "medico": "6b1c0469012b0d61b5e5136c",
      "inicio": "2027-06-14T17:00:00.000Z",
      "fim": "2027-06-14T17:30:00.000Z",
      "tipo": "PRIMEIRA",
      "status": "REALIZADA",
      "motivo": "",
      "valor": 200,
      "convenio": "Particular",
      "motivoCancelamento": "",
      "prontuario": null,
      "lembreteEnviado": false,
      "_id": "6b1c10f4e9454aab1466f6ff",
      "createdAt": "2026-12-11T15:04:20.323Z",
      "updatedAt": "2026-12-11T15:04:20.323Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Paciente",
    "dados": {
      "nome": "Paciente Fase Dois",
      "cpf": "761.460.350-84",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "sexo": "OUTRO",
      "telefone": "(83) 99999-9999",
      "email": "",
      "convenio": "Particular",
      "carteirinha": "",
      "alergias": "",
      "observacoes": "",
      "_id": "6b1c10f4e9454aab1466f701",
      "createdAt": "2026-12-11T15:04:20.325Z",
      "updatedAt": "2026-12-11T15:04:20.325Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Consulta",
    "dados": {
      "paciente": "6b1c10f4e9454aab1466f701",
      "medico": "6b1c0469012b0d61b5e5136c",
      "inicio": "2027-06-14T17:00:00.000Z",
      "fim": "2027-06-14T17:30:00.000Z",
      "tipo": "PRIMEIRA",
      "status": "REALIZADA",
      "motivo": "",
      "valor": 200,
      "convenio": "Particular",
      "motivoCancelamento": "",
      "prontuario": null,
      "lembreteEnviado": false,
      "_id": "6b1c10f4e9454aab1466f703",
      "createdAt": "2026-12-11T15:04:20.326Z",
      "updatedAt": "2026-12-11T15:04:20.326Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Paciente",
    "dados": {
      "nome": "Paciente Fase Dois",
      "cpf": "761.460.354-08",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "sexo": "OUTRO",
      "telefone": "(83) 99999-9999",
      "email": "",
      "convenio": "Particular",
      "carteirinha": "",
      "alergias": "",
      "observacoes": "",
      "_id": "6b1c10f4e9454aab1466f705",
      "createdAt": "2026-12-11T15:04:20.328Z",
      "updatedAt": "2026-12-11T15:04:20.328Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Consulta",
    "dados": {
      "paciente": "6b1c10f4e9454aab1466f705",
      "medico": "6b1c0469012b0d61b5e5136c",
      "inicio": "2027-06-14T17:00:00.000Z",
      "fim": "2027-06-14T17:30:00.000Z",
      "tipo": "PRIMEIRA",
      "status": "FALTOU",
      "motivo": "",
      "valor": 200,
      "convenio": "Particular",
      "motivoCancelamento": "",
      "prontuario": null,
      "lembreteEnviado": false,
      "_id": "6b1c10f4e9454aab1466f707",
      "createdAt": "2026-12-11T15:04:20.329Z",
      "updatedAt": "2026-12-11T15:04:20.329Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Paciente",
    "dados": {
      "nome": "Paciente Fase Dois",
      "cpf": "761.460.358-31",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "sexo": "OUTRO",
      "telefone": "(83) 99999-9999",
      "email": "",
      "convenio": "Particular",
      "carteirinha": "",
      "alergias": "",
      "observacoes": "",
      "_id": "6b1c10f4e9454aab1466f709",
      "createdAt": "2026-12-11T15:04:20.330Z",
      "updatedAt": "2026-12-11T15:04:20.330Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Consulta",
    "dados": {
      "paciente": "6b1c10f4e9454aab1466f709",
      "medico": "6b1c0469012b0d61b5e5136c",
      "inicio": "2027-06-14T17:00:00.000Z",
      "fim": "2027-06-14T17:30:00.000Z",
      "tipo": "PRIMEIRA",
      "status": "CANCELADA",
      "motivo": "",
      "valor": 200,
      "convenio": "Particular",
      "motivoCancelamento": "",
      "prontuario": null,
      "lembreteEnviado": false,
      "_id": "6b1c10f4e9454aab1466f70b",
      "createdAt": "2026-12-11T15:04:20.332Z",
      "updatedAt": "2026-12-11T15:04:20.332Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Paciente",
    "dados": {
      "nome": "Paciente Fase Dois",
      "cpf": "761.460.362-18",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "sexo": "OUTRO",
      "telefone": "(83) 99999-9999",
      "email": "",
      "convenio": "Particular",
      "carteirinha": "",
      "alergias": "",
      "observacoes": "",
      "_id": "6b1c10f4e9454aab1466f70d",
      "createdAt": "2026-12-11T15:04:20.333Z",
      "updatedAt": "2026-12-11T15:04:20.333Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Consulta",
    "dados": {
      "paciente": "6b1c10f4e9454aab1466f70d",
      "medico": "6b1c0469012b0d61b5e5136c",
      "inicio": "2027-06-14T17:00:00.000Z",
      "fim": "2027-06-14T17:30:00.000Z",
      "tipo": "PRIMEIRA",
      "status": "AGENDADA",
      "motivo": "",
      "valor": 200,
      "convenio": "Particular",
      "motivoCancelamento": "",
      "prontuario": null,
      "lembreteEnviado": false,
      "_id": "6b1c10f4e9454aab1466f70f",
      "createdAt": "2026-12-11T15:04:20.334Z",
      "updatedAt": "2026-12-11T15:04:20.334Z",
      "__v": 0
    }
  }
]
```

</details>
