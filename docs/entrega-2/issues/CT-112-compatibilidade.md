| Campo | Descrição |
| --- | --- |
| ID | CT-112, CT-113 |
| Requisito | RNF05 |
| Título | `[INTERFACE / RELATÓRIOS] - Falha ao manter o relatório dentro da largura de 390px` |
| Técnica | Partição de equivalência — navegador e largura móvel. |
| Pré-condições | MedAgenda local; administrador autenticado; relatório com dados por médico. |
| Passo-a-passo | 1. Entrar como administrador.<br>2. Abrir Relatórios em Chrome ou Firefox.<br>3. Usar viewport de 390px.<br>4. Selecionar um período com consultas e aplicar.<br>5. Comparar window.innerWidth com document.documentElement.scrollWidth e observar a tabela por médico. |
| Resultado esperado | Conteúdo legível e controles operáveis, dentro da largura da página; tabelas largas devem ter rolagem interna. |
| Resultado obtido | Chrome: viewport=390px e documento=415px. Firefox: viewport=390px e documento=416px. O relatório gera transbordamento horizontal da página. Os demais fluxos principais foram concluídos. |
| Situação | **Falhou** |

## Evidência

Reprodução automatizada real em Chrome for Testing e Firefox, com dados fictícios. Medição na página de Relatórios:

```json
{"viewport":390,"documento":415}
```

Via interface: `/relatorios`. Sem request body específico: a falha ocorre no layout após carregar a resposta da API. As capturas e o registro JSON estão em `docs/entrega-2/evidencias/`, na última rodada `verificacao-complementar-*.json`. A captura móvel mostra a tabela por médico excedendo a largura útil.

Para repetir: `./.runtime/node.exe tests/verificar-interface-complementar.cjs CT-112 CT-113`.
