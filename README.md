# MedAgenda Testes

Base do projeto de Teste de Software 2026.2 da UNIFACISA. O repositório reúne a aplicação original, os documentos das entregas e as pastas onde os testes serão desenvolvidos.

## Executar o sistema

Com o Docker e o Docker Compose instalados, execute na raiz:

```sh
docker compose up --build -d
```

- Interface: http://localhost:8080
- API: http://localhost:3000/api
- Saúde da API: http://localhost:3000/api/saude

Para parar mantendo os dados:

```sh
docker compose down
```

As instruções completas e as contas fictícias estão no [README original](docs/referencias/README-aplicacao.md) e nos [documentos de referência](docs/referencias/).

## Organização dos testes

| Pasta | Ferramentas previstas |
| --- | --- |
| `tests/api-postman/` | Postman e Newman |
| `tests/interface-playwright/` | Playwright e TypeScript |
| `tests/bdd-cucumber/` | Cucumber.js e TypeScript |
| `tests/shared/` | Page Objects e apoio compartilhados |
| `jmeter/` | JMeter: carga e stress da fase 2 atualizada |
| `tests/desempenho-k6/` | Reserva do planejamento anterior |
| `tests/acessibilidade/` | axe e Playwright |

O [BDD](tests/bdd-cucumber/) contém cenários do planejamento anterior. O escopo atual da fase 2 está em [docs/entrega-2](docs/entrega-2/): plano revisado, casos, técnicas, exploração, rastreabilidade e JMeter. Os scripts de verificação e os registros de execução ficam separados do código original.

### Execução local preparada nesta máquina

Os testes funcionais foram executados localmente com Node.js 20.20.2, MongoDB e Vite. Os ensaios de desempenho da fase 2 foram executados com Docker Desktop e WSL 2. A interface mantém o endereço http://localhost:8080.

```powershell
./scripts/iniciar-local.ps1
# Somente para restaurar a massa da instância local isolada:
./scripts/iniciar-local.ps1 -RestaurarDados
# Gerar o catálogo e a matriz:
./.runtime/node.exe scripts/gerar-casos.cjs
# Verificações de API, com massa própria e limpeza ao final:
./.runtime/node.exe tests/verificar-api.cjs
```

O script exige os binários em `.runtime/` e as dependências de `api/` e `web/` instaladas com `npm ci`. Ele recusa restaurar uma instância MongoDB diferente da preparada para este projeto. Binários, dados do banco e logs de serviço não são versionados.

Para preparar outra máquina Windows com npm já disponível: `./scripts/preparar-local.ps1 -FerramentasInterface` baixa os binários oficiais e valida os hashes. Java 21 precisa estar instalado para o JMeter. As verificações complementares usam `tests/verificar-permissoes.cjs` e `tests/verificar-interface.cjs`. O catálogo e os resultados são consolidados por `scripts/consolidar-resultados.cjs` e `scripts/gerar-casos.cjs`.

## Pipeline

O [GitHub Actions](.github/workflows/testes.yml) executa em push, pull request e acionamento manual. Ele valida o Docker Compose, constrói e inicia a aplicação, aguarda a API responder e disponibiliza os logs como artefato por 14 dias.

As suítes serão acrescentadas conforme forem desenvolvidas. O sucesso desta pipeline confirma a inicialização do ambiente, não a aprovação dos requisitos do sistema.

## Entregas

| Entrega | Prazo | Material |
| --- | --- | --- |
| 1 | 19/11/2026 | [Plano de testes](docs/entrega-1/) |
| 2 / final, escopo atualizado | 14/12/2026 às 23h59 | [Capítulos 2 e 3: documento em PDF e JMeter](docs/entrega-2/) |

Conferir identificação, links, figuras, evidências e análises antes do envio.

## Aplicação original

O código em `api/`, `web/` e o `docker-compose.yml` foram extraídos do ZIP fornecido pelo professor. A aplicação deve ser testada como foi entregue, sem correções no seu código. Os testes e documentos do grupo ficam separados.
