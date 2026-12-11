# Pontos para a conclusão do grupo

Este registro reúne evidências e perguntas para o grupo redigir a conclusão; não substitui a análise autoral exigida.

## Parecer técnico inicial

Os resultados atuais não sustentam recomendar a liberação do MedAgenda para a clínica. Houve reprodução de acesso indevido a prontuário, alteração por outro médico, acesso a consultas de terceiros, login de conta desativada e falhas em regras de agenda e relatórios. O critério de ausência de defeitos críticos e altos está descumprido. A conclusão deve continuar baseada nas evidências e não apenas na quantidade de respostas HTTP 200.

## O que já foi observado funcionando

Na consolidação de 107 casos de API e integração, 74 passaram e 33 falharam. Entre os aprovados: recusa de senha incorreta, proteção sem token ou com token expirado, várias restrições por perfil, limites de nome, validações de cadastro médico, confirmação válida, diagnóstico obrigatório para finalizar, conteúdo dos PDFs de comprovante/receita/atestado e token com duração de oito horas. Esses resultados se limitam às entradas e à via registradas. As 100 combinações adicionais da matriz de permissões tiveram 98 aprovações e duas falhas, que repetem problemas já identificados em casos do catálogo.

## Dificuldades que precisam ser relatadas

- Docker ausente; a execução inicial usou a alternativa local e não gera docker stats. Não misturar resultados locais com um suposto ambiente Docker.
- O prazo e o envio por PDF vêm do aviso recente, diferente dos textos anteriores dos anexos.
- Algumas regras dependem do relógio; fronteiras exatas precisam ser preparadas sem confundir atraso da chamada com defeito.
- Teste de API e captura de navegador não substituem duas sessões reais de 45–60min nem a revisão manual de teclado.
- Ausência de erro automático no axe não comprova atendimento integral à WCAG.

## Dados do JMeter para a análise do grupo

Na carga de 50 usuários, o p95 foi 6ms nos horários livres e 8ms na agenda, sem erros nessas duas rotas. Incluindo o ramp-up de cada degrau, ambas atenderam ao RNF03 até 400 usuários; em 600 e 800 os limites de latência foram ultrapassados. Com 800 usuários, o painel teve p95 de 8124ms e 13 timeouts de leitura. Nos três minutos finais com 50 usuários, as rotas RNF03 voltaram aos limites, sem reiniciar a aplicação. Consultar resultados-jmeter.md para a distinção entre janelas completas e estáveis, ruptura por rota e limitações do ambiente local.

As sugestões para a equipe de desenvolvimento devem ser hipóteses fundamentadas: revisar filtros e cálculos, autorizações por recurso, validações, conflitos e idempotência; para desempenho, investigar a rota e o recurso identificados pelos dados. O grupo não altera a aplicação original.
