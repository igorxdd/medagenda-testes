| Campo | Descrição |
| --- | --- |
| ID | CT-013 |
| Requisito | RF02, RN01 |
| Título | `[USUÁRIOS / PERMISSÕES] - Falha ao restringir criação de conta de paciente pela recepção` |
| Técnica | Tabela de decisão. |
| Pré-condições | Token da recepção; ficha sem conta; e-mail único. Ambiente local: Windows 11, Node.js 20.20.2 e MongoDB 7.0.24; aplicação original sem alterações e sem Docker. A preparação específica está descrita abaixo. |
| Passo-a-passo | 1. Preparar a massa fictícia descrita nas pré-condições e na seção de preparação abaixo.<br>2. Autenticar como recepção, usando a conta fictícia `joana.lima@medagenda.dev / Secretaria@2026`.<br>3. Configurar Authorization → Bearer Token com o token do perfil indicado; os exemplos omitem o valor do token.<br>4. Enviar `POST http://localhost:3000/api/usuarios`, com os headers e o body apresentados na evidência.<br>5. Conferir o status e os campos retornados e comparar com o resultado esperado.<br>6. Para repetir automaticamente com uma nova massa, executar `./.runtime/node.exe tests/verificar-api.cjs 13`. Os IDs devem ser obtidos da nova rodada, pois a massa descartável é removida ao final. |
| Resultado esperado | 403; nenhuma conta criada. |
| Resultado obtido | HTTP 201; esperado 403. |
| Situação | **Falhou** |

## Evidência

Reprodução em 11/12/2026, 12:04:19 (Brasília). Headers configurados são mostrados com o token omitido; os dados são fictícios.

**POST http://localhost:3000/api/usuarios**

**Request headers**

```http
Content-Type: application/json
Authorization: Bearer <TOKEN_DO_PERFIL>
```

**Request body**

```json
{
  "nome": "Recepção Teste",
  "email": "conta.1797001459288.2@teste.invalid",
  "perfil": "PACIENTE",
  "pacienteId": "6b1c10f3e9454aab1466f64e",
  "senha": "Teste@2026"
}
```

**Resposta obtida**

HTTP **201**

```json
{
  "nome": "Recepção Teste",
  "email": "conta.1797001459288.2@teste.invalid",
  "perfil": "PACIENTE",
  "telefone": "",
  "ativo": true,
  "crm": "",
  "especialidade": "",
  "valorConsulta": 0,
  "duracaoConsulta": 30,
  "paciente": "6b1c10f3e9454aab1466f64e",
  "_id": "6b1c10f3a223ac666cb9fa27",
  "agenda": [],
  "createdAt": "2026-12-11T15:04:19.362Z",
  "updatedAt": "2026-12-11T15:04:19.362Z"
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
      "cpf": "761.459.278-60",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "sexo": "OUTRO",
      "telefone": "(83) 99999-9999",
      "email": "",
      "convenio": "Particular",
      "carteirinha": "",
      "alergias": "",
      "observacoes": "",
      "_id": "6b1c10f3e9454aab1466f64e",
      "createdAt": "2026-12-11T15:04:19.283Z",
      "updatedAt": "2026-12-11T15:04:19.283Z",
      "__v": 0
    }
  }
]
```

</details>
