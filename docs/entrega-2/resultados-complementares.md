# Verificações complementares

CT-045 e CT-064: aprovados em integração HTTP local com Date.now controlado apenas no processo de teste. O relógio do Windows e a aplicação principal não foram alterados.

CT-112 e CT-113: fluxos operáveis, mas casos reprovados por transbordamento da página em 390px (415px no Chrome, 416px no Firefox), issue #34. Verificações realizadas em Chrome for Testing e Firefox, nas larguras 1280px e 390px. Fluxos: login, criação de consulta, agenda filtrada, filtro de notificações, mensagem ao assistente, filtro de relatório, exportação de PDF e logout.

CT-111: aprovado na amostragem automatizada de contraste das quatro telas, incluindo normal, hover e foco. Os resultados incomplete do axe permanecem no JSON para revisão; não se afirma certificação WCAG completa.

CT-110: reprovado, botão do sino sem nome acessível (#32). Percursos reais com Tab e login por Enter registrados. CT-115: reprovado, erros somente no aviso geral, sem associação aos campos (#33); valores preservados e HTTP 400.

Docker: executável/serviço ausentes; nenhuma distribuição WSL disponível e hipervisor não ativo. Captura nativa do JMeter indisponível: o cliente de Computer Use não conseguiu conectar ao pipe nativo. Não foram produzidas capturas substitutas ou resultados Docker.

Dados e capturas: evidencias/verificacao-complementar-2026-12-11T16-00-13-979Z.json; limites em evidencias/verificacao-api-2026-12-11T15-55-04-352Z.json.
