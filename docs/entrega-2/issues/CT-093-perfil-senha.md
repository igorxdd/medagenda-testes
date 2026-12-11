| Campo | Descrição |
| --- | --- |
| ID | CT-093 |
| Requisito | RF14, RN03 |
| Título | `[PERFIL / SENHA] - Falha ao exigir senha forte na alteração pelo usuário` |
| Técnica | Partição de equivalência. |
| Pré-condições | Conta descartável autenticada; senha atual conhecida. Ambiente local: Windows 11, Node.js 20.20.2 e MongoDB 7.0.24; aplicação original sem alterações e sem Docker. A preparação específica está descrita abaixo. |
| Passo-a-passo | 1. Preparar a massa fictícia descrita nas pré-condições e na seção de preparação abaixo.<br>2. Autenticar como o paciente da ficha preparada (nesta rodada, `fase2.1797001460860.40@teste.invalid`, senha fictícia `Teste@2026`).<br>3. Configurar Authorization → Bearer Token com o token do perfil indicado; os exemplos omitem o valor do token.<br>4. Enviar `PUT http://localhost:3000/api/perfil/senha`, com os headers e o body apresentados na evidência.<br>5. Conferir o status e os campos retornados e comparar com o resultado esperado.<br>6. Para repetir automaticamente com uma nova massa, executar `./.runtime/node.exe tests/verificar-api.cjs 93`. Os IDs devem ser obtidos da nova rodada, pois a massa descartável é removida ao final. |
| Resultado esperado | 400; senha fraca não é salva; login anterior ainda funciona. |
| Resultado obtido | HTTP 204; esperado 400; "" 204 !== 400 |
| Situação | **Falhou** |

## Evidência

Reprodução em 11/12/2026, 12:04:20 (Brasília). Headers configurados são mostrados com o token omitido; os dados são fictícios.

**PUT http://localhost:3000/api/perfil/senha**

**Request headers**

```http
Content-Type: application/json
Authorization: Bearer <TOKEN_DO_PERFIL>
```

**Request body**

```json
{
  "senhaAtual": "Teste@2026",
  "novaSenha": "123"
}
```

**Resposta obtida**

HTTP **204**

```json
""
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
      "cpf": "761.460.897-61",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "sexo": "OUTRO",
      "telefone": "(83) 99999-9999",
      "email": "",
      "convenio": "Particular",
      "carteirinha": "",
      "alergias": "",
      "observacoes": "",
      "_id": "6b1c10f4e9454aab1466f74d",
      "createdAt": "2026-12-11T15:04:20.859Z",
      "updatedAt": "2026-12-11T15:04:20.859Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Usuario",
    "dados": {
      "nome": "Paciente Teste Fase Dois",
      "email": "fase2.1797001460860.40@teste.invalid",
      "perfil": "PACIENTE",
      "telefone": "",
      "ativo": true,
      "crm": "",
      "especialidade": "",
      "valorConsulta": 0,
      "duracaoConsulta": 30,
      "paciente": "6b1c10f4e9454aab1466f74d",
      "_id": "6b1c10f4e9454aab1466f74f",
      "agenda": [],
      "createdAt": "2026-12-11T15:04:20.931Z",
      "updatedAt": "2026-12-11T15:04:20.931Z",
      "__v": 0
    }
  }
]
```

</details>
