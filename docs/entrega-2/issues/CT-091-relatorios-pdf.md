| Campo | Descrição |
| --- | --- |
| ID | CT-091 |
| Requisito | RF15, RN19 |
| Título | `[RELATÓRIOS / PDF] - Falha ao exibir data e hora da consulta no horário de Brasília` |
| Técnica | Suposição de erro. |
| Pré-condições | Consulta conhecida às 09h de Brasília incluída no período; token admin. Ambiente local: Windows 11, Node.js 20.20.2 e MongoDB 7.0.24; aplicação original sem alterações e sem Docker. A preparação específica está descrita abaixo. |
| Passo-a-passo | 1. Preparar a massa fictícia descrita nas pré-condições e na seção de preparação abaixo.<br>2. Autenticar como administrador, usando a conta fictícia `admin@medagenda.dev / Admin@2026`.<br>3. Configurar Authorization → Bearer Token com o token do perfil indicado; os exemplos omitem o valor do token.<br>4. Enviar `GET http://localhost:3000/api/relatorios/consultas.pdf?inicio=2027-07-05&fim=2027-07-06`, com os headers e o body apresentados na evidência.<br>5. Conferir o status e os campos retornados e comparar com o resultado esperado.<br>6. Para repetir automaticamente com uma nova massa, executar `./.runtime/node.exe tests/verificar-api.cjs 91`. Os IDs devem ser obtidos da nova rodada, pois a massa descartável é removida ao final. |
| Resultado esperado | Data e hora exibidas como dd/mm/aaaa hh:mm em Brasília, sem deslocamento de 3h. |
| Resultado obtido | PDF não contém data/hora esperada em Brasília: 05/07/2027 09:00 |
| Situação | **Falhou** |

## Evidência

Reprodução em 11/12/2026, 12:04:21 (Brasília). Headers configurados são mostrados com o token omitido; os dados são fictícios.

**GET http://localhost:3000/api/relatorios/consultas.pdf?inicio=2027-07-05&fim=2027-07-06**

**Request headers**

```http
Authorization: Bearer <TOKEN_DO_PERFIL>
```

**Request body**

Sem corpo de requisição.

**Resposta obtida**

HTTP **200** — application/pdf

**Texto extraído do PDF real**

```text
Clínica MedAgenda Rua das Acácias, 120 · Centro · (83) 3333-0000 Relatório de consultas Período: 05/07/2027 a 06/07/2027 Emitido por: Administrador do Sistema Resumo Total Agend. Confirm. Em atend. Realiz. Cancel. Faltas % faltas % cancel. 1 1 0 0 0 0 0 0,0% 0,0% Por médico Médico Total Realizadas Faltas Dra. Helena Costa 1 0 0 Consultas do período Data/hora Paciente Médico Tipo Situação 05/07 12:00 Paciente Fase Dois Dra. Helena Costa Primeira Agendada Gerado em 11/12/2026, 12:04 · Clínica MedAgenda 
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
      "cpf": "761.461.617-05",
      "dataNascimento": "1995-05-15T00:00:00.000Z",
      "sexo": "OUTRO",
      "telefone": "(83) 99999-9999",
      "email": "",
      "convenio": "Particular",
      "carteirinha": "",
      "alergias": "",
      "observacoes": "",
      "_id": "6b1c10f5e9454aab1466f784",
      "createdAt": "2026-12-11T15:04:21.571Z",
      "updatedAt": "2026-12-11T15:04:21.571Z",
      "__v": 0
    }
  },
  {
    "origem": "Preparação direta no MongoDB",
    "modelo": "Consulta",
    "dados": {
      "paciente": "6b1c10f5e9454aab1466f784",
      "medico": "6b1c0469012b0d61b5e5136c",
      "inicio": "2027-07-05T12:00:00.000Z",
      "fim": "2027-07-05T12:30:00.000Z",
      "tipo": "PRIMEIRA",
      "status": "AGENDADA",
      "motivo": "",
      "valor": 200,
      "convenio": "Particular",
      "motivoCancelamento": "",
      "prontuario": null,
      "lembreteEnviado": false,
      "_id": "6b1c10f5e9454aab1466f786",
      "createdAt": "2026-12-11T15:04:21.573Z",
      "updatedAt": "2026-12-11T15:04:21.573Z",
      "__v": 0
    }
  }
]
```

</details>
