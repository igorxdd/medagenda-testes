| Campo | Descrição |
| --- | --- |
| ID | CT-110 |
| Requisito | RNF04 |
| Título | `[ACESSIBILIDADE / NOTIFICAÇÕES] - Falha ao fornecer nome acessível ao botão de notificações` |
| Técnica | Suposição de erro |
| Pré-condições | Sessão autenticada; Chrome for Testing; largura 1280px. |
| Passo-a-passo | 1. Entrar como administrador.<br>2. Abrir Agendar consulta, Notificações e Assistente virtual.<br>3. Percorrer os controles com Tab e inspecionar o nome acessível do botão do sino.<br>4. Executar axe button-name. |
| Resultado esperado | Todos os controles têm nome acessível, foco visível e operação completa sem mouse. |
| Resultado obtido | O axe retorna button-name para .sino nas três telas; o controle não tem nome acessível. |
| Situação | **Falhou** |

## Evidência

Execução real: 2026-12-11T15:56:47.593Z (UTC). Via interface automatizada; aplicação original preservada.

Regra axe executada: `button-name`. Elemento: `.sino`. É um defeito da interface, sem request body associado ao nome acessível.

```json
[
  {
    "rota": "/consultas/nova",
    "id": "button-name",
    "nodes": [
      [
        ".sino"
      ]
    ]
  },
  {
    "rota": "/notificacoes",
    "id": "button-name",
    "nodes": [
      [
        ".sino"
      ]
    ]
  },
  {
    "rota": "/assistente",
    "id": "button-name",
    "nodes": [
      [
        ".sino"
      ]
    ]
  },
  {
    "rota": "/assistente",
    "id": "scrollable-region-focusable",
    "nodes": [
      [
        ".chat-mensagens"
      ]
    ]
  }
]
```

Registro: `docs/entrega-2/evidencias/verificacao-complementar-2026-12-11T16-00-13-979Z.json`.

Capturas:
- `docs/entrega-2/evidencias/interface/complementar-2026-12-11T16-00-13-979Z/teclado-nova.png`
- `docs/entrega-2/evidencias/interface/complementar-2026-12-11T16-00-13-979Z/teclado-notificacoes.png`
- `docs/entrega-2/evidencias/interface/complementar-2026-12-11T16-00-13-979Z/teclado-assistente.png`
