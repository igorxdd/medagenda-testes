| Campo | Descrição |
| --- | --- |
| ID | CT-085 |
| Requisito | RF15, RN17 |
| Título | `[RELATÓRIOS / PERÍODO] - Falha ao limitar o relatório financeiro a um ano` |
| Técnica | Análise de valor limite. |
| Pré-condições | Token admin. Ambiente local: Windows 11, Node.js 20.20.2 e MongoDB 7.0.24; aplicação original sem alterações e sem Docker. A preparação específica está descrita abaixo. |
| Passo-a-passo | 1. Preparar a massa fictícia descrita nas pré-condições e na seção de preparação abaixo.<br>2. Autenticar como administrador, usando a conta fictícia `admin@medagenda.dev / Admin@2026`.<br>3. Configurar Authorization → Bearer Token com o token do perfil indicado; os exemplos omitem o valor do token.<br>4. Enviar `GET http://localhost:3000/api/relatorios/financeiro?inicio=2025-01-01&fim=2026-01-02`, com os headers e o body apresentados na evidência.<br>5. Conferir o status e os campos retornados e comparar com o resultado esperado.<br>6. Para repetir automaticamente com uma nova massa, executar `./.runtime/node.exe tests/verificar-api.cjs 85`. Os IDs devem ser obtidos da nova rodada, pois a massa descartável é removida ao final. |
| Resultado esperado | 400; período maior que um ano recusado; mensagem explica o limite. |
| Resultado obtido | HTTP 200; esperado 400. |
| Situação | **Falhou** |

## Evidência

Reprodução em 11/12/2026, 12:04:20 (Brasília). Headers configurados são mostrados com o token omitido; os dados são fictícios.

**GET http://localhost:3000/api/relatorios/financeiro?inicio=2025-01-01&fim=2026-01-02**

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
    "inicio": "2025-01-01",
    "fim": "2026-01-02"
  },
  "receita": 0,
  "atendimentos": 0,
  "ticketMedio": 0,
  "porMedico": [],
  "porConvenio": []
}
```

<details>
<summary>Preparação da massa fictícia usada nesta reprodução</summary>

A preparação abaixo foi feita diretamente no MongoDB pelo script de teste; não representa requisições HTTP. Os IDs e datas são os da rodada registrada e devem ser recalculados ao repetir. Hashes e tokens foram omitidos.

</details>
