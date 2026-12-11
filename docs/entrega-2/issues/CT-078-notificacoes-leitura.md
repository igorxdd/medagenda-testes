| Campo | Descrição |
| --- | --- |
| ID | CT-078 |
| Requisito | RF11, RN15 |
| Título | `[NOTIFICAÇÕES / LEITURA] - Falha ao marcar todas as notificações como lidas` |
| Técnica | Análise de valor limite. |
| Pré-condições | Paciente com 14 notificações não lidas; registrar contagem inicial. Ambiente local: Windows 11, Node.js 20.20.2 e MongoDB 7.0.24; aplicação original sem alterações e sem Docker. A preparação específica está descrita abaixo. |
| Passo-a-passo | 1. Preparar a massa fictícia descrita nas pré-condições e na seção de preparação abaixo.<br>2. Autenticar como o paciente da ficha preparada (nesta rodada, `fase2.1797001460136.24@teste.invalid`, senha fictícia `Teste@2026`).<br>3. Configurar Authorization → Bearer Token com o token do perfil indicado; os exemplos omitem o valor do token.<br>4. Enviar `PATCH http://localhost:3000/api/notificacoes/lidas`, com os headers e o body apresentados na evidência.<br>5. Enviar `GET http://localhost:3000/api/notificacoes/contagem`, com os headers e o body apresentados na evidência.<br>6. Conferir o status e os campos retornados e comparar com o resultado esperado.<br>7. Para repetir automaticamente com uma nova massa, executar `./.runtime/node.exe tests/verificar-api.cjs 78`. Os IDs devem ser obtidos da nova rodada, pois a massa descartável é removida ao final. |
| Resultado esperado | 200; contador=0; todas as 14 ficam lidas. |
| Resultado obtido | Depois de marcar todas, o contador permaneceu em 4, embora o esperado fosse 0. Apenas dez das 14 notificações ficaram lidas. |
| Situação | **Falhou** |

## Evidência

Reprodução em 11/12/2026, 12:04:20 (Brasília). Headers configurados são mostrados com o token omitido; os dados são fictícios.

**PATCH http://localhost:3000/api/notificacoes/lidas**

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
  "marcadas": 10
}
```

**GET http://localhost:3000/api/notificacoes/contagem**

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
  "naoLidas": 4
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
      "cpf": "761.460.157-25",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "sexo": "OUTRO",
      "telefone": "(83) 99999-9999",
      "email": "",
      "convenio": "Particular",
      "carteirinha": "",
      "alergias": "",
      "observacoes": "",
      "_id": "6b1c10f4e9454aab1466f6d8",
      "createdAt": "2026-12-11T15:04:20.135Z",
      "updatedAt": "2026-12-11T15:04:20.135Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Usuario",
    "dados": {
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
      "_id": "6b1c10f4e9454aab1466f6da",
      "agenda": [],
      "createdAt": "2026-12-11T15:04:20.203Z",
      "updatedAt": "2026-12-11T15:04:20.203Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Notificacao",
    "dados": {
      "usuario": "6b1c10f4e9454aab1466f6da",
      "tipo": "INFO",
      "titulo": "Teste",
      "lida": false,
      "_id": "6b1c10f4e9454aab1466f6dc",
      "createdAt": "2026-12-11T15:04:20.285Z",
      "updatedAt": "2026-12-11T15:04:20.285Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Notificacao",
    "dados": {
      "usuario": "6b1c10f4e9454aab1466f6da",
      "tipo": "INFO",
      "titulo": "Teste",
      "lida": false,
      "_id": "6b1c10f4e9454aab1466f6de",
      "createdAt": "2026-12-11T15:04:20.288Z",
      "updatedAt": "2026-12-11T15:04:20.288Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Notificacao",
    "dados": {
      "usuario": "6b1c10f4e9454aab1466f6da",
      "tipo": "INFO",
      "titulo": "Teste",
      "lida": false,
      "_id": "6b1c10f4e9454aab1466f6e0",
      "createdAt": "2026-12-11T15:04:20.289Z",
      "updatedAt": "2026-12-11T15:04:20.289Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Notificacao",
    "dados": {
      "usuario": "6b1c10f4e9454aab1466f6da",
      "tipo": "INFO",
      "titulo": "Teste",
      "lida": false,
      "_id": "6b1c10f4e9454aab1466f6e2",
      "createdAt": "2026-12-11T15:04:20.290Z",
      "updatedAt": "2026-12-11T15:04:20.290Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Notificacao",
    "dados": {
      "usuario": "6b1c10f4e9454aab1466f6da",
      "tipo": "INFO",
      "titulo": "Teste",
      "lida": false,
      "_id": "6b1c10f4e9454aab1466f6e4",
      "createdAt": "2026-12-11T15:04:20.291Z",
      "updatedAt": "2026-12-11T15:04:20.291Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Notificacao",
    "dados": {
      "usuario": "6b1c10f4e9454aab1466f6da",
      "tipo": "INFO",
      "titulo": "Teste",
      "lida": false,
      "_id": "6b1c10f4e9454aab1466f6e6",
      "createdAt": "2026-12-11T15:04:20.292Z",
      "updatedAt": "2026-12-11T15:04:20.292Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Notificacao",
    "dados": {
      "usuario": "6b1c10f4e9454aab1466f6da",
      "tipo": "INFO",
      "titulo": "Teste",
      "lida": false,
      "_id": "6b1c10f4e9454aab1466f6e8",
      "createdAt": "2026-12-11T15:04:20.294Z",
      "updatedAt": "2026-12-11T15:04:20.294Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Notificacao",
    "dados": {
      "usuario": "6b1c10f4e9454aab1466f6da",
      "tipo": "INFO",
      "titulo": "Teste",
      "lida": false,
      "_id": "6b1c10f4e9454aab1466f6ea",
      "createdAt": "2026-12-11T15:04:20.295Z",
      "updatedAt": "2026-12-11T15:04:20.295Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Notificacao",
    "dados": {
      "usuario": "6b1c10f4e9454aab1466f6da",
      "tipo": "INFO",
      "titulo": "Teste",
      "lida": false,
      "_id": "6b1c10f4e9454aab1466f6ec",
      "createdAt": "2026-12-11T15:04:20.296Z",
      "updatedAt": "2026-12-11T15:04:20.296Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Notificacao",
    "dados": {
      "usuario": "6b1c10f4e9454aab1466f6da",
      "tipo": "INFO",
      "titulo": "Teste",
      "lida": false,
      "_id": "6b1c10f4e9454aab1466f6ee",
      "createdAt": "2026-12-11T15:04:20.297Z",
      "updatedAt": "2026-12-11T15:04:20.297Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Notificacao",
    "dados": {
      "usuario": "6b1c10f4e9454aab1466f6da",
      "tipo": "INFO",
      "titulo": "Teste",
      "lida": false,
      "_id": "6b1c10f4e9454aab1466f6f0",
      "createdAt": "2026-12-11T15:04:20.298Z",
      "updatedAt": "2026-12-11T15:04:20.298Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Notificacao",
    "dados": {
      "usuario": "6b1c10f4e9454aab1466f6da",
      "tipo": "INFO",
      "titulo": "Teste",
      "lida": false,
      "_id": "6b1c10f4e9454aab1466f6f2",
      "createdAt": "2026-12-11T15:04:20.299Z",
      "updatedAt": "2026-12-11T15:04:20.299Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Notificacao",
    "dados": {
      "usuario": "6b1c10f4e9454aab1466f6da",
      "tipo": "INFO",
      "titulo": "Teste",
      "lida": false,
      "_id": "6b1c10f4e9454aab1466f6f4",
      "createdAt": "2026-12-11T15:04:20.299Z",
      "updatedAt": "2026-12-11T15:04:20.299Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Notificacao",
    "dados": {
      "usuario": "6b1c10f4e9454aab1466f6da",
      "tipo": "INFO",
      "titulo": "Teste",
      "lida": false,
      "_id": "6b1c10f4e9454aab1466f6f6",
      "createdAt": "2026-12-11T15:04:20.300Z",
      "updatedAt": "2026-12-11T15:04:20.300Z",
      "__v": 0
    }
  }
]
```

</details>
