| Campo | Descrição |
| --- | --- |
| ID | CT-090 |
| Requisito | RF13, RN18 |
| Título | `[ASSISTENTE / CONSULTAS] - Falha ao identificar a consulta futura ativa mais próxima` |
| Técnica | Suposição de erro. |
| Pré-condições | Paciente fictício preparado com 3 consultas futuras ativas; datas registradas pela API. Ambiente local: Windows 11, Node.js 20.20.2 e MongoDB 7.0.24; aplicação original sem alterações e sem Docker. A preparação específica está descrita abaixo. |
| Passo-a-passo | 1. Preparar a massa fictícia descrita nas pré-condições e na seção de preparação abaixo.<br>2. Autenticar como o paciente da ficha preparada (nesta rodada, `fase2.1797001460692.38@teste.invalid`, senha fictícia `Teste@2026`).<br>3. Configurar Authorization → Bearer Token com o token do perfil indicado; os exemplos omitem o valor do token.<br>4. Enviar `POST http://localhost:3000/api/chat`, com os headers e o body apresentados na evidência.<br>5. Conferir o status e os campos retornados e comparar com o resultado esperado.<br>6. Para repetir automaticamente com uma nova massa, executar `./.runtime/node.exe tests/verificar-api.cjs 90`. Os IDs devem ser obtidos da nova rodada, pois a massa descartável é removida ao final. |
| Resultado esperado | Resposta informa a primeira consulta futura ativa, com médico e data correspondentes. |
| Resultado obtido | Resposta aponta a consulta mais distante |
| Situação | **Falhou** |

## Evidência

Reprodução em 11/12/2026, 12:04:20 (Brasília). Headers configurados são mostrados com o token omitido; os dados são fictícios.

**POST http://localhost:3000/api/chat**

**Request headers**

```http
Content-Type: application/json
Authorization: Bearer <TOKEN_DO_PERFIL>
```

**Request body**

```json
{
  "mensagem": "Quando é minha próxima consulta?"
}
```

**Resposta obtida**

HTTP **201**

```json
{
  "usuario": "6b1c10f4e9454aab1466f740",
  "autor": "ASSISTENTE",
  "texto": "Sua próxima consulta é em 01/03/2027, 14:00, com Dra. Helena Costa (Clínica Geral). Status: agendada.",
  "_id": "6b1c10f4a223ac666cb9fad9",
  "createdAt": "2026-12-11T15:04:20.850Z",
  "updatedAt": "2026-12-11T15:04:20.850Z",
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
      "cpf": "761.460.727-96",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "sexo": "OUTRO",
      "telefone": "(83) 99999-9999",
      "email": "",
      "convenio": "Particular",
      "carteirinha": "",
      "alergias": "",
      "observacoes": "",
      "_id": "6b1c10f4e9454aab1466f73e",
      "createdAt": "2026-12-11T15:04:20.691Z",
      "updatedAt": "2026-12-11T15:04:20.691Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Usuario",
    "dados": {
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
      "_id": "6b1c10f4e9454aab1466f740",
      "agenda": [],
      "createdAt": "2026-12-11T15:04:20.763Z",
      "updatedAt": "2026-12-11T15:04:20.763Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Consulta",
    "dados": {
      "paciente": "6b1c10f4e9454aab1466f73e",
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
      "_id": "6b1c10f4e9454aab1466f742",
      "createdAt": "2026-12-11T15:04:20.840Z",
      "updatedAt": "2026-12-11T15:04:20.840Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Consulta",
    "dados": {
      "paciente": "6b1c10f4e9454aab1466f73e",
      "medico": "6b1c0469012b0d61b5e5136c",
      "inicio": "2027-02-22T17:00:00.000Z",
      "fim": "2027-02-22T17:30:00.000Z",
      "tipo": "PRIMEIRA",
      "status": "AGENDADA",
      "motivo": "",
      "valor": 200,
      "convenio": "Particular",
      "motivoCancelamento": "",
      "prontuario": null,
      "lembreteEnviado": false,
      "_id": "6b1c10f4e9454aab1466f744",
      "createdAt": "2026-12-11T15:04:20.841Z",
      "updatedAt": "2026-12-11T15:04:20.841Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Consulta",
    "dados": {
      "paciente": "6b1c10f4e9454aab1466f73e",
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
      "_id": "6b1c10f4e9454aab1466f746",
      "createdAt": "2026-12-11T15:04:20.843Z",
      "updatedAt": "2026-12-11T15:04:20.843Z",
      "__v": 0
    }
  }
]
```

</details>
