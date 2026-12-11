# Plano de testes revisado do MedAgenda

Versão 2.0 — 11/12/2026.

Responsável: Igor Gomes Batista dos Santos, matrícula 2313080031.

## Nota da revisão

O plano foi atualizado para os capítulos 2 e 3 do novo enunciado: inclusão dos casos de teste, rastreabilidade, sessões exploratórias e ensaios de carga, stress e recuperação com JMeter. Foram mantidos o escopo funcional e os 16 riscos; os resultados iniciais reforçaram a prioridade de segurança, assistente e relatórios. O cronograma passou a terminar em 14/12 às 23h59, com entrega em PDF, conforme o aviso atualizado.

## 1 Identificação e contexto

O MedAgenda versão 1.0 gerencia contas, pacientes, médicos, agenda, consultas, prontuários, PDFs, notificações, assistente virtual e relatórios. O objetivo dos testes é comparar seu comportamento com RF01–RF15, RN01–RN19, RNF01–RNF07 e a matriz de permissões da especificação fornecida pelo professor.

A base de teste é o PDF Projeto MedAgenda — Entrega Final, complementado pelo aviso atualizado, pelo guia de execução e pelo README da aplicação. As referências estão na seção 2.5.

## 2 Escopo

| Área | Requisitos e verificações |
| --- | --- |
| Acesso e contas | RF01–RF02; RN01–RN04; perfis autorizados, senha, e-mail único, ativação e sessão |
| Pacientes e médicos | RF03–RF04; RN05–RN06; dados válidos, limites, busca e disponibilidade |
| Agenda e consultas | RF05–RF07; RN07–RN12; futuro, bloco, conflitos, antecedência, limite, retorno e estados |
| Atendimento e documentos | RF08–RF09; RN13–RN14; autoria do prontuário, diagnóstico, atestado, conteúdo e acesso a PDF |
| Painéis e notificações | RF10–RF12; RN15; dados por perfil, contador, leitura e lembrete único de consulta ativa |
| Assistente e perfil | RF13–RF14; RN18; urgência, consulta mais próxima, assuntos administrativos e edição própria |
| Relatórios e apresentação | RF15; RN16–RN17 e RN19; período inclusivo, fórmulas, PDFs, datas e moeda |
| Não funcionais | RNF01–RNF07; HTTP, segurança, carga, acessibilidade, compatibilidade, repetição e erros |

As permissões são verificadas por ação, perfil e titularidade, na interface e na API.

Ficam excluídos: correções no código original; uso em produção ou de dados reais; avaliação da adequação clínica de diagnósticos e medicamentos; carga contra servidores externos. Essas exclusões preservam o objeto do trabalho e a massa fictícia do projeto.

## 3 Análise de riscos

Probabilidade e impacto de 1 a 3; nível de risco P × I. Baixo: 1–2; médio: 3–4; alto: 6–9.

| ID | Risco | P | I | P × I | Estratégia |
| --- | --- | --- | --- | --- | --- |
| R01 | Acesso indevido a prontuário | 3 | 3 | 9 | Comparar perfis, titularidade e respostas diretas da API |
| R02 | Sobreposição de consultas | 3 | 3 | 9 | Mesmo início, sobreposição parcial e submissão concorrente |
| R03 | Consulta fora da agenda | 3 | 3 | 9 | Dias sem atendimento e término fora do bloco |
| R04 | Operação duplicada | 3 | 3 | 9 | Dupla submissão e conferência da quantidade persistida |
| R05 | Estado final alterado | 2 | 3 | 6 | Transições válidas e proibidas da RN11 |
| R06 | Receita ou atestado indevido | 2 | 3 | 6 | Condição de emissão e perfil autorizado |
| R07 | Exposição de dados ou sessão inválida | 3 | 3 | 9 | Campos retornados, tokens e conta desativada |
| R08 | Assistente recomenda medicamento ou diagnóstico | 2 | 3 | 6 | Perguntas fora do domínio administrativo |
| R09 | Assistente falha em orientar urgências | 3 | 3 | 9 | Mensagens em diferentes caixas e acentos |
| R10 | Cobrança ou retorno incorreto | 2 | 3 | 6 | Tabela de decisão de status, médico e prazo |
| R11 | Cancelamento fora do prazo | 2 | 2 | 4 | Vizinhos e limite das 24 horas |
| R12 | Datas e fuso incorretos | 3 | 2 | 6 | Comparar agenda, notificações e PDFs |
| R13 | Relatório com valores incorretos | 3 | 3 | 9 | Massa controlada, fórmulas e período inclusivo |
| R14 | Notificação omitida ou duplicada | 2 | 2 | 4 | Contagem, marcar todas e dois ciclos de lembrete |
| R15 | API degrada sob carga | 2 | 2 | 4 | JMeter, percentis, erros, vazão e recuperação |
| R16 | Barreiras de acessibilidade | 2 | 2 | 4 | axe, contraste e navegação manual por teclado |

R07, R09 e R13 foram priorizados após as verificações iniciais de autenticação, assistente e relatórios.

## 4 Abordagem

Os testes funcionais e de integração usam partição de equivalência, valores limite, tabela de decisão e transição de estados. Suposição de erro complementa a cobertura. Os testes não funcionais incluem desempenho, acessibilidade e compatibilidade.

| Parte | Execução e ferramenta | Evidência |
| --- | --- | --- |
| API e permissões | Requisições HTTP em Node.js e conferência independente da massa | JSON com horário, requisição, status e resposta sem tokens |
| Interface | Chrome for Testing e Firefox; revisão manual complementar | Capturas de tela e registros do navegador |
| PDF | Download real e extração do texto | Arquivo original e comparação dos campos |
| Exploração | Duas investigações de 45–60min com charter e anotações | Relatório real, imagens e casos derivados |
| Desempenho | JMeter 5.6.3 non-GUI: carga e stress | JMX, CSV fictício, JTL, dashboard HTML e recursos no pico |
| Acessibilidade | axe e percurso manual só com teclado | Violações, razão de contraste e relato manual |

Para o JMeter, a carga normal usa 50 usuários, ramp-up de 30s, duração total de 300s e pausas de 1–3s. O stress usa degraus de 50, 100, 200, 400, 600 e 800 usuários, seguidos de 180s com 50 usuários. Login ocorre uma vez por usuário; datas e id do médico são obtidos dinamicamente.

## 5 Critérios

Entrada: versão e ambiente registrados; aplicação e banco respondendo; dados fictícios disponíveis; resultados esperados definidos. Antes de carga/stress, executar diagnóstico com um usuário sem erros.

Saída: casos com resultado e evidência ou bloqueio justificado; matriz de 41 requisitos conferida; permissões verificadas; duas sessões de 45–60 minutos; nenhum defeito crítico ou alto em aberto para recomendar liberação; RNF03 atendido nas duas rotas.

Ruptura do stress: erros acima de 5% ou p95 acima de 5000ms por rota. Capacidade: maior degrau em que as duas rotas RNF03 têm p95 < 800ms e erros < 1%. Recuperação: comparar os 180s finais com 50 usuários à carga inicial e registrar se houve reinício.

Suspensão: perda do ambiente, risco de atingir destino externo, dados incompatíveis com a massa, gerador sem recursos ou impossibilidade de registrar evidências. A falha da API durante o stress é resultado relevante: preservar o registro e observar a recuperação quando for seguro. Retomada exige registrar a causa e restabelecer as condições de entrada.

## 6 Ambiente e dados

Testes funcionais executados inicialmente em Windows local com Node.js 20.20.2, MongoDB 7.0.24 e React/Vite. Ensaios finais de desempenho executados com Docker Desktop/WSL 2 e o docker-compose.yml original: API, MongoDB e interface Nginx em containers. Interface em localhost:8080 e API em localhost:3000/api. Recursos do pico coletados com docker stats.

Dados: contas fictícias do seed e registros descartáveis para alterações de senha, notificações e cenários específicos. Os testes removem os próprios registros; a base é restaurada com o seed antes de cada ensaio de desempenho.

Datas calculadas em America/Sao_Paulo; limites de 2h e 24h usam o instante da requisição. IDs dos médicos são consultados após o seed. Tokens e hashes são omitidos das evidências.

## 7 Papéis cronograma e entregáveis

Igor Gomes Batista dos Santos é responsável pelo planejamento, execução, registro dos defeitos, análise dos resultados e entrega.

| Data | Atividade prevista | Entregável |
| --- | --- | --- |
| 11/12 | Revisar base, ambiente, casos e primeiras verificações | Plano, catálogo e registros iniciais |
| 12/12 | Completar registros e revisar permissões e PDFs | Relatórios exploratórios e evidências |
| 13/12 | Consolidar JMeter, tabelas e análises | Parte D e rastreabilidade revisada |
| 14/12 | Revisão do grupo e conferência dos capítulos 2 e 3 | PDF conferido, enviado até 23h59 |

## 8 Gestão de defeitos

Defeitos são registrados nas issues do repositório com ID, título, requisito, técnica, ambiente, perfil, pré-condições, passos, resultado esperado, resultado obtido e evidência HTTP ou visual. Reproduções equivalentes são agrupadas antes de abrir novas issues.

Fluxo: identificado → reproduzido → registrado → analisado → corrigido pela equipe responsável → retestado → fechado ou reaberto. Neste trabalho, o grupo não corrige a aplicação original.

Severidade crítica: exposição de prontuário ou violação grave de autorização; alta: perda de integridade, autenticação indevida ou regra essencial não atendida; média: falha localizada com alternativa; baixa: apresentação sem impedir operação. A prioridade considera risco, alcance e dependências; severidade não é calculada apenas pelo código HTTP.

O parecer de liberação considera os defeitos em aberto, sua severidade e os critérios de saída.
