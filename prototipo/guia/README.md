# Guia interativo do e-DUC

**[Abrir o protótipo guiado](../Guia-e-DUC.html)** · [Prévia da primeira tela](../../docs/revisao-p04/guia-inicio.png) · [Plano e auditorias](../../docs/revisao-p04/README.md)

O HTML reúne o protótipo existente, as instruções e os recursos do ensaio. Abra o arquivo da pasta prototipo com o navegador. Não é preciso instalar dependências para a apresentação. O guia já entra como Helena na turma 4º B. As mudanças são locais à sessão da aba. Fechar a aba pode encerrar a sessão. Use somente exemplos fictícios.

## Como apresentar

- **Roteiro** acompanha os cliques na tela real. O contorno laranja marca a ação sugerida. **Localizar na tela** traz o elemento de volta. **Próxima etapa** permite pular sem executar nem simular o clique anterior.
- **Telas** abre 33 atalhos agrupados e pesquisáveis. A lista inclui variantes como perfil, boletim e fechamento do mesmo aluno, além das rotas anteriores da passagem. O item Escolha de aluno abre o login da família. Selecione Cláudia para ver os dois filhos. O menu recolhe em janelas de até 1030 px.
- **Instruções** oculta ou recupera a orientação. Clique no perfil no alto à direita para sair e escolher outra conta. Os atalhos do índice usam as contas de exemplo Helena, Cláudia com Lucas e Marta. Para acompanhar uma conta diferente, use a navegação interna depois do login.
- **Reiniciar demonstração** pede confirmação e restaura os exemplos desta cópia. **Voltar ao início** no fim do percurso apenas volta ao primeiro passo e preserva a sessão. Se a leitura já estiver confirmada, o roteiro mostra o registro existente.

| Etapa | Ação no protótipo | O que conferir |
|---|---|---|
| 1 · Turma | Tocar no + ao lado de Lucas | O formulário mostra o aluno escolhido |
| 2 · Registro | Aprendizagem → leitura → Linha do tempo | O marcador é salvo no último toque, com opção de desfazer |
| 3 · Histórico | Filtrar Aprendizagem e escolher Ver boletim | Os registros ganham contexto por ano e docente |
| 4 · Boletim | Conferir as notas e tocar em Fechamento | Abas de quatro bimestres e fechamento final |
| 5 · Transição | Selecionar Fechamento Final, visitar talentos e estratégias e, se quiser, exportar o PDF | O PDF escolar contém informações internas. Evite projetá-las |
| 6 · Família | Selecionar Ver como família e tocar em Fechamento | Cláudia acompanha Lucas. O exemplo usa um parecer anterior já publicado |
| 7 · Ciência | Ler o 3º bimestre e confirmar. Opcionalmente, Ver na escola → Retomar roteiro | A escola vê a confirmação de Cláudia no mesmo período |
| 8 · Gestão | Abrir gestão e clicar no cartão de risco | Os motivos e a cobertura dos dados precisam ser explicados |
| 9 · Acompanhamento | Abrir uma ação de Valentina, digitar um encaminhamento fictício, salvar e consultar o histórico | O sistema guarda o exemplo nesta aba. Nenhum contato externo é realizado |

## Fontes compartilhados e camada de orientação

As duas versões usam os mesmos fontes em `prototipo/`, revisados a partir do commit `6559a30`. As regras ficam em [js](../js/) e o visual comum em [css](../css/). [guia.js](guia.js) e [guia.css](guia.css) acrescentam o roteiro e o índice.

- O índice, a ajuda e o destaque acompanham a interface por perfil. Ajustei as larguras do painel de gestão e o comportamento do teclado em diálogos. A busca de risco mantém o foco durante a digitação.
- A cópia usa armazenamento separado por aba. Na troca de conta ou aluno, limpa o estado temporário do portal e do mural. Ao sair de um mural docente para outro, descarta rascunhos. Dentro do formulário, mudar público ou destinatário com conteúdo pede confirmação. O feed familiar filtra os avisos gerais pela turma ou escola.
- No diário, salvar sem edição preserva os valores. O diário envia ao salvamento apenas linhas alteradas. Alterar o modo de uma linha efetivamente editada ainda pode substituir a forma anterior de avaliação. Não há histórico de versões. No registro em lote, a troca de dimensão preserva as exceções já selecionadas.
- A marca, bibliotecas de PDF e vídeo de exemplo estão incorporados. Os quatro documentos de exemplo que continham texto simples com extensões incorretas passam a ser apresentados como TXT. Os PDFs de fechamento continuam sendo gerados pelo próprio protótipo.
- Na ficha da gestão, o acesso a observações, mensagens e dossiês exige abertura explícita e fica registrado no exemplo local. Não inserir dados reais ou apresentar a simulação como controle efetivo de acesso.

## Limites e testes

A auditoria anterior à adaptação está nos relatórios de [professor](../../docs/revisao-p04/telas-professor.md), [família](../../docs/revisao-p04/telas-familia.md) e [gestão](../../docs/revisao-p04/telas-gestao.md).

No Chromium com a rede desativada, o [teste do guia](testar.py) percorreu as nove etapas em 390 e 1366 px com download do PDF, salvamento de uma ação e reinício. Verificou os 33 atalhos em 360, 390, 768, 1040 e 1366 px, sem erro JavaScript capturado ou excesso de largura no documento e na área principal. Algumas tabelas e seletores têm rolagem interna. Também conferiu a busca, a troca de família com rascunhos, o carregamento do vídeo e a preservação das notas sem edição. O caminho de volta à escola e os atalhos de talentos e estratégias foram exercitados à parte. A verificação complementar percorreu as fichas dos 48 alunos do 4º A e 4º B e os cinco períodos. A cobertura não inclui todas as combinações de contas, leitores de tela, dispositivos físicos ou outros navegadores.

Para reconstruir os dois arquivos, execute o primeiro comando na raiz com Python. Para os demais, instale Playwright para Python e o Chromium do Playwright. Os testes abrem perfis temporários e desligam a rede. As capturas são gravadas na pasta da revisão.

```powershell
python prototipo/build_single.py
python prototipo/guia/testar.py
python prototipo/guia/qa/validar.py
python prototipo/guia/qa/alunos.py
python prototipo/guia/qa/visual.py
```

Consulte o [relatório da versão integrada](../../docs/revisao-p04/06-revisao.md) para distinguir evidências atuais e auditorias anteriores.
