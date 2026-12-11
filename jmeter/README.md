# JMeter da fase 2

Planos para Apache JMeter 5.6.3 e Java 21. Execute somente contra a aplicação local e restaure a massa antes de cada rodada. As senhas de usuarios.csv pertencem às contas fictícias fornecidas no projeto.

## Preparação

Com Docker: `docker compose up --build -d`; restaurar: `docker compose exec api npm run seed`.

Alternativa local utilizada nesta máquina: `./scripts/iniciar-local.ps1`. Para restaurar a instância isolada: `./scripts/iniciar-local.ps1 -RestaurarDados`. Registre a diferença de ambiente no documento: uma execução sem Docker não produz o print de docker stats exigido pelo roteiro.

Abra carga.jmx na interface do JMeter para conferir a árvore e capturar seu print. O listener View Results Tree está desativado para não comprometer os testes grandes. As execuções devem ocorrer no terminal, dentro de jmeter/.

```powershell
# Ajustar o caminho à instalação do JMeter.
$jmeter = '../.runtime/apache-jmeter-5.6.3/bin/jmeter.bat'
# Diagnóstico: este teste curto não comprova o RNF03.
& $jmeter -n -t carga.jmx -Jusuarios=1 -Jrampa=1 -Jduracao=20 -l resultados/diagnostico.jtl
# Carga: 50 usuários, 30s de ramp-up, 300s no total, pausas de 1–3s.
& $jmeter -n -t carga.jmx -l resultados/carga.jtl -e -o relatorios/carga '-Jjmeter.reportgenerator.overall_granularity=5000'
# Restaurar os dados antes de iniciar a próxima rodada.
& $jmeter -n -t stress.jmx -l resultados/stress.jtl -e -o relatorios/stress '-Jjmeter.reportgenerator.overall_granularity=10000'
```

Use nomes de saída novos a cada execução para preservar evidências. O stress dura 900s: degraus de 50, 100, 200, 400, 600 e 800 usuários, com 120s por degrau; recuperação com 50 usuários de 720s a 900s. Se o gerador de carga saturar antes da API, registre a limitação e ajuste o perfil conforme o enunciado.

Ambos os planos executam login uma vez por usuário e repetem painel, contador de notificações, médicos, horários de amanhã e agenda de hoje. O id do médico vem da resposta da API; datas são calculadas; todas as requisições exigem HTTP 200.

## Análise obrigatória

- Carga: p95 < 800ms e erros < 1% separadamente em horários livres e agenda do dia.
- Capacidade: maior degrau em que ambas as rotas atendem os limites.
- Ruptura adotada: erros > 5% ou p95 > 5000ms; registrar a rota e a janela usadas.
- Recuperação: observar os 180s finais com 50 usuários.
- Gargalo: cruzar latência, vazão, erros e recursos de API/banco; distinguir hipótese de causa comprovada.
- Documento: ambiente e versões, árvore do JMeter, cenário, Statistics, gráficos de stress, recursos no pico, tabelas e conclusões do grupo.

Fontes: [download oficial](https://jmeter.apache.org/download_jmeter.cgi), [manual](https://jmeter.apache.org/usermanual/index.html), [dashboard](https://jmeter.apache.org/usermanual/generating-dashboard.html).

## Rodadas finais em Docker

Carga em Docker: 7062 amostras, 0 erros; RNF03 atendido. Stress: 102932 amostras, até 800 usuários; capacidade RNF03 de 400; recuperação atendida. Manifesto: execucoes-docker.json. Coleta real: resultados/docker-stats-docker-20261211-135255.jsonl. Ver docs/entrega-2/resultados-jmeter-docker.md para as tabelas e figuras.
