# Problemas para evidenciar na interface

Aplicação: http://localhost:8080. As senhas abaixo são exclusivamente as contas fictícias do projeto. As primeiras reproduções foram feitas em 11/12/2026, com Node 20.20.2, MongoDB 7.0.24 e execução local, sem Docker. As capturas automatizadas ficam em evidencias/interface/; o grupo pode repetir os passos e registrar sua própria gravação.

## 1 Urgência em maiúsculas RN18

1. Entrar como ana.souza@email.dev, senha Paciente@2026.
2. Abrir Assistente virtual.
3. Enviar `falta de ar` e registrar a resposta.
4. Enviar `FALTA DE AR` e registrar a resposta.

Esperado: ambas orientam ligar para SAMU 192. Observado: minúsculas recebem a orientação; maiúsculas recebem “Não entendi”. A mesma divergência foi reproduzida com dor no peito, desmaio, sangramento e convulsão. Mostrar as duas respostas e o perfil no mesmo registro.

Evidência já capturada: [comparação](evidencias/interface/bug-urgencia-maiusculas.png). Casos CT-086, CT-087 e CT-088.

## 2 Próxima consulta RN18

1. Usar a mesma conta Ana.
2. Abrir Minhas consultas e identificar todas as futuras com situação Agendada ou Confirmada. Ordenar as datas ao comparar: a tela pode mostrar a mais distante primeiro.
3. Abrir Assistente virtual e perguntar `Quando é minha próxima consulta?`.
4. Comparar a resposta com a consulta futura ativa mais próxima.

Observado na massa de 11/12: consultas futuras em 14/12, 17/12 e 23/12; o assistente informou 23/12 em vez de 14/12. As datas mudam se o seed for executado em outro dia; reproduzir a comparação, não depender desses valores fixos.

Evidências: [agenda da Ana](evidencias/interface/comparacao-proximas-consultas.png) e [resposta do assistente](evidencias/interface/bug-proxima-consulta-assistente.png). Caso CT-090.

## 3 Relatório exclui a data final RN16

1. Entrar como admin@medagenda.dev, senha Admin@2026.
2. Abrir Agenda, escolher um dia com consultas e capturar a lista e a data.
3. Abrir Relatórios, aba Consultas.
4. Preencher De e Até com esse mesmo dia e clicar Aplicar.
5. Capturar os filtros e o total.

Esperado: incluir as consultas daquele dia. Observado: relatório vazio/zero, embora a agenda contenha consultas. Conferir também se o PDF reproduz o mesmo filtro incorreto. Já relacionado à Issue #4; evitar registrar duplicata sem revisar a Issue existente.

Evidências: [agenda do dia](evidencias/interface/agenda-do-dia.png) e [relatório](evidencias/interface/bug-relatorio-mesmo-dia.png). Caso CT-004.

## 4 Conta desativada entra RN04

1. Sair da sessão atual.
2. Entrar com pedro.santos@medagenda.dev, senha Secretaria@2026.
3. Registrar o acesso permitido, apesar de a conta estar desativada no seed.

Esperado: login recusado, sem emissão de token. A API retornou HTTP 200 com token e ativo=false. Relacionado à Issue #1 e ao CT-001. Para evidência de interface, registrar o login e confirmar a condição desativada no cadastro como administrador.

## Outros achados

O registro de API contém falhas de autorização, validação, conflitos e relatórios. Algumas exigem preparação de massa e chamadas diretas, por isso não devem ser descritas como reproduzidas na interface. Os dados descartáveis dos testes automatizados são removidos no final; use os scripts para repetir as mesmas condições e guardar novos registros.

Uma falha de caso não significa necessariamente um defeito diferente: agrupar a mesma causa e conferir as Issues #1–#4 antes de abrir novos registros. Capturas de segurança devem mostrar somente os dados fictícios do projeto.
