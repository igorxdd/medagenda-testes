# Técnicas de projeto

Exemplos para revisão do grupo. O resultado esperado vem da especificação, mesmo quando a aplicação aceita a entrada indevida.

## Partição de equivalência RN05

| Classe do CPF | Entrada | Esperado | Caso |
| --- | --- | --- | --- |
| Válido e exclusivo | CPF fictício calculado, não cadastrado | 201 | CT-028 |
| Dígito verificador inválido | 123.456.789-00 | 400 | CT-027 |
| Já cadastrado | CPF da ficha preparada | 409 | CT-029 |

São classes distintas: ter 11 dígitos não basta para pertencer à classe válida.

## Valores limite RN13

| Dias | Posição no intervalo | Esperado | Caso |
| --- | --- | --- | --- |
| -1 | Fora, abaixo do mínimo | 400 | CT-067 |
| 0 | Mínimo | 200 | CT-068 |
| 1 | Vizinho interno | 200 | CT-069 |
| 14 | Vizinho interno | 200 | CT-070 |
| 15 | Máximo | 200 | CT-071 |
| 16 | Fora, acima do máximo | 400 | CT-072 |

O diagnóstico e os demais campos permanecem válidos para isolar o campo investigado. RN08 e RN12 exigem registrar o relógio usado na chamada; atrasos de rede podem deslocar um teste exatamente sobre a fronteira.

## Tabela de decisão RN10

| Condição ou ação | Regra A | Regra B | Regra C | Regra D |
| --- | --- | --- | --- | --- |
| Consulta anterior realizada com mesmo médico | Sim | Sim | Não | Não |
| Consulta anterior dentro de 30 dias do retorno | Sim | Não | Sim | Não |
| Retorno aceito | Sim | Não | Não | Não |
| Valor / resposta | R$0,00 / 201 | 422 | 422 | 422 |
| Caso | CT-050 | CT-051 | CT-052 e CT-053 | CT-116 |

A falta ou o cancelamento da consulta anterior não satisfazem a condição de consulta realizada. CT-117 verifica também a identidade do médico: a consulta anterior realizada por outro médico não autoriza o retorno.

## Transição de estados RN11

O grupo deve revisar o desenho, completar suas próprias observações e inserir uma figura com legenda no documento. O código Mermaid abaixo é uma fonte editável para esse desenho.

![Ciclo de vida da consulta conforme RN11](figuras/estados-consulta.png)

Fonte para edição: [draw.io](figuras/estados-consulta.drawio) ou [SVG](figuras/estados-consulta.svg). Revisar autoria e conteúdo antes de inserir a figura no PDF.

```mermaid
stateDiagram-v2
  [*] --> Agendada
  Agendada --> Confirmada: recepção ou admin confirma
  Confirmada --> EmAtendimento: médico responsável no dia
  EmAtendimento --> Realizada: médico responsável com diagnóstico
  Agendada --> Cancelada: perfil autorizado e prazo aplicável
  Confirmada --> Cancelada: perfil autorizado e prazo aplicável
  Agendada --> Faltou: recepção ou admin após horário
  Confirmada --> Faltou: recepção ou admin após horário
  Realizada --> [*]
  Cancelada --> [*]
  Faltou --> [*]
```

Figura 1 — Estados e transições permitidas da consulta conforme RN11. Realizada, Cancelada e Faltou são finais; novas ações de alteração devem ser recusadas. Em atendimento não pode voltar a confirmada nem ser finalizada sem diagnóstico.

| Verificação | Casos |
| --- | --- |
| Confirmação e início válidos | CT-055, CT-056 |
| Início em outro dia | CT-057 |
| Finalização sem e com diagnóstico | CT-058, CT-059 |
| Saídas proibidas de estados finais | CT-060, CT-061 |
| Falta antes do horário | CT-062 |

A cobertura das transições deve ser ampliada para as demais arestas e tentativas proibidas durante a revisão do grupo.
