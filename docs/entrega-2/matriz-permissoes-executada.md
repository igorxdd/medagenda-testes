# Verificação da matriz de permissões na API

Execução real: 100 combinações de ação e perfil. 98 passaram, 2 falharam e 0 ficaram bloqueadas. [Registro detalhado](evidencias/permissoes-2026-12-11T14-27-09-331Z.json).

| Ação | ADMIN | SECRETARIA | MEDICO | PACIENTE |
| --- | --- | --- | --- | --- |
| Criar conta de paciente | Passou (201; esperado 201) | Falhou (201; esperado 403) | Passou (403; esperado 403) | Passou (403; esperado 403) |
| Editar conta | Passou (200; esperado 200) | Passou (403; esperado 403) | Passou (403; esperado 403) | Passou (403; esperado 403) |
| Desativar conta | Passou (200; esperado 200) | Passou (403; esperado 403) | Passou (403; esperado 403) | Passou (403; esperado 403) |
| Redefinir senha de conta | Passou (204; esperado 204) | Passou (403; esperado 403) | Passou (403; esperado 403) | Passou (403; esperado 403) |
| Cadastrar ficha | Passou (201; esperado 201) | Passou (201; esperado 201) | Passou (403; esperado 403) | Passou (403; esperado 403) |
| Editar ficha | Passou (200; esperado 200) | Passou (200; esperado 200) | Passou (403; esperado 403) | Passou (403; esperado 403) |
| Ver ficha autorizada | Passou (200; esperado 200) | Passou (200; esperado 200) | Passou (200; esperado 200) | Passou (200; esperado 200) |
| Ver consulta autorizada | Passou (200; esperado 200) | Passou (200; esperado 200) | Passou (200; esperado 200) | Passou (200; esperado 200) |
| Agendar consulta | Passou (201; esperado 201) | Passou (201; esperado 201) | Passou (403; esperado 403) | Passou (201; esperado 201) |
| Confirmar consulta | Passou (200; esperado 200) | Passou (200; esperado 200) | Passou (403; esperado 403) | Passou (403; esperado 403) |
| Registrar falta | Passou (200; esperado 200) | Passou (200; esperado 200) | Passou (403; esperado 403) | Passou (403; esperado 403) |
| Cancelar consulta | Passou (200; esperado 200) | Passou (200; esperado 200) | Passou (403; esperado 403) | Passou (200; esperado 200) |
| Iniciar atendimento | Passou (403; esperado 403) | Passou (403; esperado 403) | Passou (200; esperado 200) | Passou (403; esperado 403) |
| Finalizar atendimento | Passou (403; esperado 403) | Passou (403; esperado 403) | Passou (200; esperado 200) | Passou (403; esperado 403) |
| Registrar prontuario | Passou (403; esperado 403) | Passou (403; esperado 403) | Passou (200; esperado 200) | Passou (403; esperado 403) |
| Ver prontuario | Passou (200; esperado 200) | Falhou (200; esperado 403 ou dados administrativos sem prontuario) | Passou (200; esperado 200) | Passou (200; esperado 200) |
| Baixar comprovante PDF | Passou (200; esperado 200) | Passou (403; esperado 403) | Passou (200; esperado 200) | Passou (200; esperado 200) |
| Baixar receita PDF | Passou (200; esperado 200) | Passou (403; esperado 403) | Passou (200; esperado 200) | Passou (200; esperado 200) |
| Baixar atestado PDF | Passou (200; esperado 200) | Passou (403; esperado 403) | Passou (200; esperado 200) | Passou (200; esperado 200) |
| Relatorio de consultas | Passou (200; esperado 200) | Passou (200; esperado 200) | Passou (200; esperado 200) | Passou (403; esperado 403) |
| Relatorio financeiro | Passou (200; esperado 200) | Passou (403; esperado 403) | Passou (403; esperado 403) | Passou (403; esperado 403) |
| Editar proprio nome e telefone | Passou (200; esperado 200) | Passou (200; esperado 200) | Passou (200; esperado 200) | Passou (200; esperado 200) |
| Alterar dados administrativos do medico | Passou (200; esperado 200) | Passou (403; esperado 403) | Passou (403; esperado 403) | Passou (403; esperado 403) |
| Consultar notificacoes | Passou (200; esperado 200) | Passou (200; esperado 200) | Passou (200; esperado 200) | Passou (200; esperado 200) |
| Consultar conversa do assistente | Passou (200; esperado 200) | Passou (200; esperado 200) | Passou (200; esperado 200) | Passou (200; esperado 200) |

A tabela confirma decisões de acesso nos cenários preparados, não cobertura exaustiva de todos os dados, de titularidade nem da interface. O desvio pelo próprio perfil médico, a leitura de consulta de terceiros e a escrita por outro médico têm casos específicos no catálogo. Leitura de notificações/conversa não comprova envio e atualização em todos os perfis.
