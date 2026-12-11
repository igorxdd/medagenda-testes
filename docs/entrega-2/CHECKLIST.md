# Checklist de conclusão — Fase 2

Atualizado em 11/12/2026 após os ensaios em Docker. Prazo: 14/12/2026, às 23h59 (Brasília). Entrega: um PDF no Canvas e artefatos no repositório público.

## Concluído

- [x] Plano revisado com oito seções, 16 riscos, cronograma e nota das mudanças.
- [x] Catálogo com 117 casos no modelo: 80 passaram e 37 falharam; nenhum sem execução registrada.
- [x] Exemplos das quatro técnicas, incluindo diagrama de estados.
- [x] Matriz de rastreabilidade: 41 requisitos associados a casos, 100% de cobertura de projeto.
- [x] Verificação complementar de 100 combinações de permissões: 98 aprovações e duas falhas já relacionadas ao catálogo.
- [x] Defeitos vinculados a 34 issues publicadas, agrupando as 37 reprovações.
- [x] Evidências simplificadas: falhas com somente o link da issue; aprovações com somente o nome do arquivo.
- [x] Referências com título e URL; conclusão, dificuldades e trabalhos futuros no PDF.
- [x] Docker funcionando e aplicação original preservada.
- [x] JMeter em Docker: diagnóstico, carga de 5min, stress de 15min e recuperação concluídos.
- [x] JMX, CSV, JTL, relatórios HTML, gráficos e coleta bruta de docker stats disponíveis localmente.
- [x] Árvores dos planos exportadas dos componentes reais do JMeter e visualização da coleta real do pico incorporadas ao PDF; métodos identificados nas legendas.
- [x] PDF consolidado com 61 páginas; conferência de conteúdo e geometria sem erros.
- [x] Identificação confirmada: Igor Gomes Batista dos Santos, matrícula 2313080031, sem outros integrantes.

## Pendências para fechar

- [ ] **Completar a documentação exploratória.** Há duas sessões declaradas de aproximadamente 50 minutos e verificações técnicas complementares com horários próprios. Faltam horários por ação das sessões originais e casos efetivamente derivados delas. Recuperar gravações/anotações ou realizar novas sessões documentadas de 45–60min; adicionar ao catálogo os novos casos que surgirem e atualizar a rastreabilidade. Não reutilizar os horários das verificações posteriores como se fossem das sessões originais.
- [ ] **Revisar autoria e atendimento ao limite de 30%.** O registro de contribuições existe, mas não há contagem por trecho nem certificação da proporção. O responsável deve revisar o conteúdo, registrar sua participação e conferir a regra do professor. Fonte: docs/auditoria/contribuicoes.md.
- [ ] **Publicar os artefatos no GitHub.** Há arquivos modificados e não rastreados; não houve commit/push da fase 2. Conferir o conjunto a versionar, manter ferramentas e dados temporários fora do Git, publicar PDF, documentos, testes e pasta jmeter/ e validar acesso público às evidências.
- [ ] **Fazer a revisão final do PDF.** Após completar as sessões, regenerar, conferir figuras/exportações, links, anotações, casos derivados, totais e listas dos capítulos 2 e 3. As limitações das sessões ainda aparecem na versão atual.
- [ ] **Enviar o PDF no Canvas até 14/12 às 23h59.** O envio ainda não foi realizado. Abrir o arquivo anexado e confirmar o recebimento na atividade.

## O que não é pendência desta entrega

Corrigir os 37 casos reprovados no código original não é requisito para concluir o trabalho de testes. Os defeitos devem permanecer registrados; o parecer atual é não liberar o MedAgenda para a clínica. Retestar correções é trabalho posterior da equipe responsável.

## Evidências de conferência

- Catálogo e totais: evidencias/resumo-casos.json.
- Ensaios Docker: ../../jmeter/execucoes-docker.json e evidencias/analise-jmeter-docker.json.
- Issues: issues-registradas.md.
- Documento: ../../output/pdf/MedAgenda_Entrega_2.pdf.
- Git local e remoto main ainda em d447bcbbd1339121bd97036c3f546b48fb193c4d na conferência desta atualização.
