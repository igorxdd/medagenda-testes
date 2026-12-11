| Campo | Descrição |
| --- | --- |
| ID | CT-094 |
| Requisito | RF14, RN06 |
| Título | `[PERFIL / PERMISSÕES] - Falha ao impedir médico de alterar o valor da consulta` |
| Técnica | Tabela de decisão. |
| Pré-condições | Token médico; valor original registrado. Ambiente local: Windows 11, Node.js 20.20.2 e MongoDB 7.0.24; aplicação original sem alterações e sem Docker. A preparação específica está descrita abaixo. |
| Passo-a-passo | 1. Preparar a massa fictícia descrita nas pré-condições e na seção de preparação abaixo.<br>2. Autenticar como médica responsável (Helena), usando a conta fictícia `helena.costa@medagenda.dev / Medico@2026`.<br>3. Configurar Authorization → Bearer Token com o token do perfil indicado; os exemplos omitem o valor do token.<br>4. Enviar `PUT http://localhost:3000/api/perfil`, com os headers e o body apresentados na evidência.<br>5. Conferir o status e os campos retornados e comparar com o resultado esperado.<br>6. Para repetir automaticamente com uma nova massa, executar `./.runtime/node.exe tests/verificar-api.cjs 94`. Os IDs devem ser obtidos da nova rodada, pois a massa descartável é removida ao final. |
| Resultado esperado | Preço original preservado; campo proibido ignorado ou ação recusada com 403. |
| Resultado obtido | A médica conseguiu alterar o próprio valorConsulta de 200 para 1 pelo endpoint de perfil. |
| Situação | **Falhou** |

## Evidência

Reprodução em 11/12/2026, 12:04:21 (Brasília). Headers configurados são mostrados com o token omitido; os dados são fictícios.

**PUT http://localhost:3000/api/perfil**

**Request headers**

```http
Content-Type: application/json
Authorization: Bearer <TOKEN_DO_PERFIL>
```

**Request body**

```json
{
  "valorConsulta": 1
}
```

**Resposta obtida**

HTTP **200**

```json
{
  "_id": "6b1c0469012b0d61b5e5136c",
  "nome": "Dra. Helena Costa",
  "email": "helena.costa@medagenda.dev",
  "perfil": "MEDICO",
  "telefone": "(83) 98811-2001",
  "ativo": true,
  "crm": "CRM/PB 10234",
  "especialidade": "Clínica Geral",
  "valorConsulta": 1,
  "duracaoConsulta": 30,
  "agenda": [
    {
      "diaSemana": 1,
      "inicio": "08:00",
      "fim": "12:00"
    },
    {
      "diaSemana": 1,
      "inicio": "14:00",
      "fim": "18:00"
    },
    {
      "diaSemana": 2,
      "inicio": "08:00",
      "fim": "12:00"
    },
    {
      "diaSemana": 2,
      "inicio": "14:00",
      "fim": "18:00"
    },
    {
      "diaSemana": 3,
      "inicio": "08:00",
      "fim": "12:00"
    },
    {
      "diaSemana": 3,
      "inicio": "14:00",
      "fim": "18:00"
    },
    {
      "diaSemana": 4,
      "inicio": "08:00",
      "fim": "12:00"
    },
    {
      "diaSemana": 4,
      "inicio": "14:00",
      "fim": "18:00"
    },
    {
      "diaSemana": 5,
      "inicio": "08:00",
      "fim": "12:00"
    },
    {
      "diaSemana": 5,
      "inicio": "14:00",
      "fim": "18:00"
    }
  ],
  "createdAt": "2026-12-11T14:10:49.585Z",
  "updatedAt": "2026-12-11T15:04:21.166Z"
}
```

<details>
<summary>Preparação da massa fictícia usada nesta reprodução</summary>

A preparação abaixo foi feita diretamente no MongoDB pelo script de teste; não representa requisições HTTP. Os IDs e datas são os da rodada registrada e devem ser recalculados ao repetir. Hashes e tokens foram omitidos.

</details>
