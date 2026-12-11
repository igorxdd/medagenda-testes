| Campo | Descrição |
| --- | --- |
| ID | CT-080 |
| Requisito | RF12, RN15 |
| Título | `[NOTIFICAÇÕES / LEMBRETES] - Falha ao impedir lembrete de consulta cancelada` |
| Técnica | Tabela de decisão. |
| Pré-condições | Consulta CANCELADA nas próximas 24h; lembreteEnviado=false; paciente com conta; ciclo de lembretes executado. Ambiente local: Windows 11, Node.js 20.20.2 e MongoDB 7.0.24; aplicação original sem alterações e sem Docker. A preparação específica está descrita abaixo. |
| Passo-a-passo | 1. Preparar a massa fictícia descrita nas pré-condições e na seção de preparação abaixo.<br>2. Autenticar como o paciente da ficha preparada (nesta rodada, `fase2.1797001461374.46@teste.invalid`, senha fictícia `Teste@2026`).<br>3. Configurar Authorization → Bearer Token com o token do perfil indicado; os exemplos omitem o valor do token.<br>4. Preparar uma consulta CANCELADA nas próximas 24 horas, com lembreteEnviado=false, e executar um ciclo de lembretes. Na reprodução de integração, foi chamada a função enviarLembretes() com o MongoDB real; na aplicação, aguardar o ciclo periódico.<br>5. Enviar `GET http://localhost:3000/api/notificacoes`, com os headers e o body apresentados na evidência.<br>6. Enviar `GET http://localhost:3000/api/notificacoes`, com os headers e o body apresentados na evidência.<br>7. Conferir o status e os campos retornados e comparar com o resultado esperado.<br>8. Para repetir automaticamente com uma nova massa, executar `./.runtime/node.exe tests/verificar-api.cjs 80`. Os IDs devem ser obtidos da nova rodada, pois a massa descartável é removida ao final. |
| Resultado esperado | Nenhum lembrete da consulta cancelada criado. |
| Resultado obtido | Consulta cancelada recebeu lembrete |
| Situação | **Falhou** |

## Evidência

Reprodução em 11/12/2026, 12:04:21 (Brasília). Headers configurados são mostrados com o token omitido; os dados são fictícios.

**GET http://localhost:3000/api/notificacoes**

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
[]
```

**Execução real de enviarLembretes(), com MongoDB local**

Quantidade processada: 1.

**GET http://localhost:3000/api/notificacoes**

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
      "cpf": "761.461.418-60",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "sexo": "OUTRO",
      "telefone": "(83) 99999-9999",
      "email": "",
      "convenio": "Particular",
      "carteirinha": "",
      "alergias": "",
      "observacoes": "",
      "_id": "6b1c10f5e9454aab1466f773",
      "createdAt": "2026-12-11T15:04:21.373Z",
      "updatedAt": "2026-12-11T15:04:21.373Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Usuario",
    "dados": {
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
      "_id": "6b1c10f5e9454aab1466f775",
      "agenda": [],
      "createdAt": "2026-12-11T15:04:21.448Z",
      "updatedAt": "2026-12-11T15:04:21.448Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Consulta",
    "dados": {
      "paciente": "6b1c10f5e9454aab1466f773",
      "medico": "6b1c0469012b0d61b5e5136c",
      "inicio": "2026-12-11T21:04:21.529Z",
      "fim": "2026-12-11T21:34:21.529Z",
      "tipo": "PRIMEIRA",
      "status": "CANCELADA",
      "motivo": "",
      "valor": 200,
      "convenio": "Particular",
      "motivoCancelamento": "",
      "prontuario": null,
      "lembreteEnviado": false,
      "_id": "6b1c10f5e9454aab1466f777",
      "createdAt": "2026-12-11T15:04:21.530Z",
      "updatedAt": "2026-12-11T15:04:21.530Z",
      "__v": 0
    }
  }
]
```

</details>
