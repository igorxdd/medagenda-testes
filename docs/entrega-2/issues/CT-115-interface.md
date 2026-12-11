| Campo | Descrição |
| --- | --- |
| ID | CT-115 |
| Requisito | RNF07 |
| Título | `[PACIENTES / VALIDAÇÃO] - Falha ao identificar erros junto aos campos do cadastro` |
| Técnica | Partição de equivalência |
| Pré-condições | Sessão de recepção; formulário de novo paciente. Dados fictícios. |
| Passo-a-passo | 1. Entrar como recepção.<br>2. Abrir Novo paciente.<br>3. Preencher nome AB, CPF 123 e nascimento 15/05/1995.<br>4. Enviar o formulário.<br>5. Conferir aviso geral, mensagens junto aos campos e preservação dos valores. |
| Resultado esperado | Mensagens em português identificam os campos; valores preservados para correção; nenhuma ficha criada. |
| Resultado obtido | A API retorna 400 e os valores são preservados, mas os erros aparecem apenas no aviso geral. Nome e CPF não têm aria-invalid nem associação por aria-describedby. |
| Situação | **Falhou** |

## Evidência

Execução real: 2026-12-11T15:56:52.841Z (UTC). Via interface automatizada; aplicação original preservada.

**POST http://127.0.0.1:8080/api/pacientes**

Request headers:
```http
Content-Type: application/json
Authorization: Bearer <TOKEN_OMITIDO>
```

Request body:
```json
{
  "nome": "AB",
  "cpf": "123",
  "dataNascimento": "1995-05-15",
  "sexo": "F",
  "telefone": "",
  "email": "",
  "convenio": "Particular",
  "carteirinha": "",
  "alergias": "",
  "observacoes": ""
}
```

Resposta HTTP 400:
```json
{
  "erro": "Dados inválidos",
  "detalhes": [
    "nome: de 3 a 120 caracteres",
    "cpf: CPF inválido"
  ]
}
```

Campos após o envio:
```json
[
  {
    "id": "nome",
    "valor": "AB",
    "ariaInvalid": null,
    "descricao": null,
    "mensagemLocal": "Nome completo"
  },
  {
    "id": "cpf",
    "valor": "123",
    "ariaInvalid": null,
    "descricao": null,
    "mensagemLocal": "CPF\nSomente números ou 000.000.000-00"
  }
]
```

Registro: `docs/entrega-2/evidencias/verificacao-complementar-2026-12-11T15-56-35-123Z.json`.

Capturas:
- `docs/entrega-2/evidencias/interface/complementar-2026-12-11T15-56-35-123Z/erro-campos.png`
