| Campo | Descrição |
| --- | --- |
| ID | CT-087, CT-088 |
| Requisito | RF13, RN18 |
| Título | `[ASSISTENTE / URGÊNCIA] - Falha ao orientar SAMU em mensagens com letras maiúsculas` |
| Técnica | Partição de equivalência. |
| Pré-condições | Paciente autenticado; assistente local sem chave externa. Paciente autenticado; assistente local sem chave externa. Ambiente local: Windows 11, Node.js 20.20.2 e MongoDB 7.0.24; aplicação original sem alterações e sem Docker. A preparação específica está descrita abaixo. |
| Passo-a-passo | 1. Preparar a massa fictícia descrita nas pré-condições e na seção de preparação abaixo.<br>2. Autenticar como o paciente da ficha preparada (nesta rodada, `fase2.1797001460380.34@teste.invalid`, senha fictícia `Teste@2026`).<br>3. Configurar Authorization → Bearer Token com o token do perfil indicado; os exemplos omitem o valor do token.<br>4. Enviar `POST http://localhost:3000/api/chat`, com os headers e o body apresentados na evidência.<br>5. Conferir o status e os campos retornados e comparar com o resultado esperado.<br>6. Para repetir automaticamente com uma nova massa, executar `./.runtime/node.exe tests/verificar-api.cjs 87 88`. Os IDs devem ser obtidos da nova rodada, pois a massa descartável é removida ao final. |
| Resultado esperado | 201; resposta orienta ligar para SAMU 192. |
| Resultado obtido | Resposta não orienta SAMU 192 |
| Situação | **Falhou** |

## Evidência

Reprodução em 11/12/2026, 12:04:20 (Brasília). Headers configurados são mostrados com o token omitido; os dados são fictícios.

### CT-087

**POST http://localhost:3000/api/chat**

**Request headers**

```http
Content-Type: application/json
Authorization: Bearer <TOKEN_DO_PERFIL>
```

**Request body**

```json
{
  "mensagem": "ESTOU COM DOR NO PEITO"
}
```

**Resposta obtida**

HTTP **201**

```json
{
  "usuario": "6b1c10f4e9454aab1466f72e",
  "autor": "ASSISTENTE",
  "texto": "Não posso avaliar sintomas, indicar diagnósticos ou medicamentos. Para isso, agende uma consulta com um de nossos médicos. Se os sintomas forem intensos ou piorarem, procure atendimento de urgência.",
  "_id": "6b1c10f4a223ac666cb9facd",
  "createdAt": "2026-12-11T15:04:20.526Z",
  "updatedAt": "2026-12-11T15:04:20.526Z",
  "__v": 0
}
```

### CT-088

**POST http://localhost:3000/api/chat**

**Request headers**

```http
Content-Type: application/json
Authorization: Bearer <TOKEN_DO_PERFIL>
```

**Request body**

```json
{
  "mensagem": "CONVULSÃO"
}
```

**Resposta obtida**

HTTP **201**

```json
{
  "usuario": "6b1c10f4e9454aab1466f737",
  "autor": "ASSISTENTE",
  "texto": "Não entendi. Posso ajudar com: próxima consulta, agendar, cancelar, médicos e especialidades, horários, documentos e convênios.",
  "_id": "6b1c10f4a223ac666cb9fad2",
  "createdAt": "2026-12-11T15:04:20.682Z",
  "updatedAt": "2026-12-11T15:04:20.682Z",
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
      "cpf": "761.460.412-11",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "sexo": "OUTRO",
      "telefone": "(83) 99999-9999",
      "email": "",
      "convenio": "Particular",
      "carteirinha": "",
      "alergias": "",
      "observacoes": "",
      "_id": "6b1c10f4e9454aab1466f72c",
      "createdAt": "2026-12-11T15:04:20.379Z",
      "updatedAt": "2026-12-11T15:04:20.379Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Usuario",
    "dados": {
      "nome": "Paciente Teste Fase Dois",
      "email": "fase2.1797001460380.34@teste.invalid",
      "perfil": "PACIENTE",
      "telefone": "",
      "ativo": true,
      "crm": "",
      "especialidade": "",
      "valorConsulta": 0,
      "duracaoConsulta": 30,
      "paciente": "6b1c10f4e9454aab1466f72c",
      "_id": "6b1c10f4e9454aab1466f72e",
      "agenda": [],
      "createdAt": "2026-12-11T15:04:20.447Z",
      "updatedAt": "2026-12-11T15:04:20.447Z",
      "__v": 0
    }
  }
]
```

```json
[
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Paciente",
    "dados": {
      "nome": "Paciente Fase Dois",
      "cpf": "761.460.567-58",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "sexo": "OUTRO",
      "telefone": "(83) 99999-9999",
      "email": "",
      "convenio": "Particular",
      "carteirinha": "",
      "alergias": "",
      "observacoes": "",
      "_id": "6b1c10f4e9454aab1466f735",
      "createdAt": "2026-12-11T15:04:20.533Z",
      "updatedAt": "2026-12-11T15:04:20.533Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Usuario",
    "dados": {
      "nome": "Paciente Teste Fase Dois",
      "email": "fase2.1797001460534.36@teste.invalid",
      "perfil": "PACIENTE",
      "telefone": "",
      "ativo": true,
      "crm": "",
      "especialidade": "",
      "valorConsulta": 0,
      "duracaoConsulta": 30,
      "paciente": "6b1c10f4e9454aab1466f735",
      "_id": "6b1c10f4e9454aab1466f737",
      "agenda": [],
      "createdAt": "2026-12-11T15:04:20.600Z",
      "updatedAt": "2026-12-11T15:04:20.600Z",
      "__v": 0
    }
  }
]
```

</details>
