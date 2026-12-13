# Professor · revisão por tarefa e tela

**Escopo** — versão `6559a30`, cópia de [ensaio offline](historico/e-DUC-ensaio.html), antes do guia. Usei o Chromium 153 com Playwright em sessões descartáveis, principalmente a 390 × 820 px e 1366 × 820 px. Examinei a apresentação visual e interagi com as rotas abaixo. Os exemplos têm dados fictícios. Os tempos de automação não medem o desempenho de professoras.

**Decisão de apresentação** — começar com Helena e Lucas, mostrar o registro, localizar a evidência no histórico e abrir o fechamento já publicado do 3º bimestre. Reservar o anual para consulta do dossiê. Evitar enviar mensagens, publicar, trocar turmas ou salvar lotes durante uma demonstração livre até conferir os bloqueios. Para o ensaio com usuários que mede autonomia, ocultar as instruções.

## 1. O que precisa de atenção imediata

| Impacto | Reprodução observada | Ajuste e condição de aceite |
|---|---|---|
| **Publicação na audiência errada** | No perfil do Lucas, abrir Mural e começar uma postagem privada. Tocar em Mural na barra inferior. O texto segue preenchido em “Para Todos”. Tocar em Aluno específico no mural geral volta a “Para Todos”. No teste local, publicar gravou `ALL` com destinatário nulo. O filtro privado desse mural também retornou a Todos. | Em `views-mural.js:456–471`, normalizar o parâmetro de rota antes de comparar. A rota sem aluno fornece `undefined` e a tela armazena `null`. Separar rascunhos por autoria, turma e destinatário. Uma mudança de tela jamais deve ampliar a audiência de um texto já digitado. Confirmar o destino imediatamente antes do envio. |
| **Registro de participação para ausente** | Salvar falta de Lucas em 03/12 e abrir Lote. O resumo mostra 23 registros e 1 ausente. Clicar em Aprendizagem faz o total voltar a 24. Salvar criou uma observação de participação para Lucas. | Em `views-prof.js:257–268,312–332`, preservar ausências ao mudar dimensão e rever os ausentes ao retornar de uma chamada alterada. Manter o total em 23 até uma ação explícita sobre Lucas. |
| **Outra regente** | Entrar como Patrícia do 4º A. O cabeçalho amplo identifica Patrícia. Minha turma abre 4º B e um registro rápido fica assinado por Helena. | Carregar turma e autoria da sessão em todas as telas, inclusive lote e chamada. Conferir a mesma informação no cartão, na linha do tempo e no CSV. O CSV atual não inclui turma nem docente. |
| **Nota em edição e mensagem de sucesso** | Em Matemática, 4º bimestre, filtrar Lucas e preencher a prova. A legenda fixa ainda indica que todas as notas estão salvas. Trocar para o 3º e voltar perde o rascunho. O valor 11 mostra erro na tentativa de salvar, mas a legenda pode anunciar sucesso antes dessa tentativa. | Atualizar o rodapé a cada alteração. Ao trocar o período, modo ou disciplina, oferecer manter ou descartar. Ver também [R03 e R13](03-regras.md) para perda das notas já salvas e restauração. |
| **Período incoerente** | Os cartões dos quatro bimestres mostram 91% de frequência para Lucas. As chamadas da base estão em novembro/dezembro. No 4º bimestre, Gerar devolutiva produziu texto sobre o 3º trimestre. | Usar o próprio intervalo do período nos cálculos e no gerador. Mostrar “Sem chamadas” nos períodos sem cobertura. Preservar publicação e leitura por versão conforme [R04 e R07](03-regras.md). |

## 2. Percurso de verificação

Os endereços abaixo são caminhos de navegação após `#/`. A coluna de teste relata ações feitas nesta auditoria. A última coluna indica como ajudar o visitante ou ajustar a interface.

| Tela | O que exercitei | Orientação e leitura crítica |
|---|---|---|
| Entrada e `turma` | Acesso rápido com duas regentes, filtro dos oito estudantes sem registro e busca por Lucas. A lista filtrou para uma linha. | Explicar que o nome abre o perfil e o + inicia o registro. A faixa da turma anuncia seis postagens, enquanto o mural da mesma professora abre com cinco. Derivar o contador da mesma consulta do feed. |
| `registrar` | Abrir a lista em grade, trocar aluno e escolher Lucas. | Há 24 opções e abreviações, com dois avatares LF próximos. Destacar Lucas F. e permitir achar pelo nome. O atalho de lote aparece antes da lista. |
| `registrar/lucas` | Selecionar Aprendizagem e leitura. A contagem geral passou de 228 para 229 e voltou a 228 com Desfazer. Testei Trocar dimensão, Mais um registro, modo detalhado, combinação de leitura e escrita, ditado simulado e salvamento. | Avisar antes do toque que o marcador salva imediatamente. Para combinar marcadores, primeiro abrir a opção de nota. Não confundir esse campo de texto com nota de avaliação. O ditado inseriu uma frase preparada. |
| `presenca`, `presenca/2026-11-12` e `presenca/2026-12-03` | Trocar dia pelo seletor e pelo calendário, buscar, marcar F, A e J, preencher sugestões, filtrar exceções, salvar e voltar a Todos presentes. | A 390 px, o dia selecionado de 03/12 começa em x = 808 px. A faixa inicia em 12/11. Centralizar o dia ativo ao abrir e ao mudar de data. Os botões P/F/A/J mediram 28 × 30 px internos. Ampliar e incluir nome do aluno e estado por extenso no nome acessível. |
| `lote` | Selecionar atividade, dimensão e marcadores, aplicar exceção, salvar e iniciar outro lote. Testei a passagem das ausências da chamada. | Explicar o ciclo de toque antes da lista. Um toque muda para exceção, dois para ausente, três para padrão. Reforçar o total e os nomes excluídos antes de salvar. |
| `notas` | Alternar disciplina, período e modo, filtrar Lucas, inserir nota inválida, descartar e salvar consolidada válida. | Identificar o diário da turma, diferenciar de Notas no perfil e deixar visível que o salvamento percorre a turma inteira, mesmo com a busca ativa. |
| `aluno/lucas` | Ver dados gerais, filtrar a linha do tempo e enviar uma resposta fictícia à família. No cenário com dois novos registros, o bloco de 2026 passou de 22 observações para 12 ao filtrar Aprendizagem. | Oferecer atalhos para estratégias e linha do tempo. Dados sensíveis estão na primeira tela. Para a apresentação, posicionar diretamente na seção de estratégias ou registros. |
| `aluno/lucas/notas` | Abrir boletim e exibir as notas parciais. | O boletim do celular emulado no computador contém 458 px de tabela para 302 px internos. Indicar rolagem horizontal e manter visível o nome da disciplina. |
| `aluno/lucas/fechamento`, bimestres | Conferir 1º, 2º e 3º publicados, 4º em rascunho. No quarto, editar observação, salvar, gerar, publicar e reabrir. | Destacar “3º Bimestre” para a conversa com a família. Na carga inicial, são 0 de 3 confirmações nesse período. Evitar o texto automático do quarto até a correção. |
| Mesma rota, Fechamento Final | Alternar validação, editar sugestão, adicionar talento próprio, remover e reanalisar. Salvar, consolidar, receber e reabrir o dossiê. Exportar PDF com download concluído. | Em repetição sem exclusão, Reanalisar apagou o título editado de uma sugestão automática. O item manual sobreviveu. A mesma regente pôde consolidar e confirmar o recebimento. Preservar alterações e reservar o recebimento à regente destinatária. |
| `mural` | Publicar vazio exibiu orientação. Abri uma foto, testei Escape e fechei pelo X. Experimentei escopo e filtro privados no mural geral. | O diálogo deixa o foco fora dele e não fecha com Escape. Mover o foco para Fechar, tratar Escape e devolvê-lo à miniatura. Suspender o destaque do guia durante a ampliação. |
| `mural/lucas` | Anexar e remover PNG, anexar TXT de teste e publicar. Confirmei o destino privado `STUDENT_SPECIFIC` para Lucas. Filtrei o tipo de mídia. | A tela individual também permite mudar para Todos sem alterar o título “Mural · Lucas”. Pedir confirmação ao ampliar a audiência e limpar rascunhos nas trocas. |
| `teste` | Ver resumo e tabela, inserir código, exportar e ler CSV, confirmar Zerar tempos e verificar botão de exportação desativado. Em outra sessão, confirmar Restaurar, entrar e tentar mudar o bimestre das notas. | Definir o código antes das tarefas. Se preenchido depois, ele é aplicado retroativamente às linhas que estavam sem participante. O CSV manteve o registro desfeito e o resumo o excluiu. Restaurar levou ao login, mas o 4º bimestre escolhido no diário permaneceu em 3º. Fazer recarga após restaurar. |

### Passagem antiga

| Rota | Verificação |
|---|---|
| `passagem` | Os dois cartões de saída e entrada continuam disponíveis por endereço. São turmas diferentes, 4º B para 5º B e 4º A para 5º A. Não apresentar as duas listas como um único aluno transferido. |
| `passagem/preparar` | A lista inicial mostra 7 de 24 prontos e o nome da próxima professora. |
| `passagem/preparar/lucas` | Editei o resumo fictício, marquei como pronto e reabri pela opção Editar. Há outra tela de edição no Fechamento Final. |
| `passagem/2027` | A tela de acolhimento lista 24 dossiês e destaca cuidados, pendências e atenção. A primeira sessão começa com 0 de 24 lidos. |
| `dossie/antonella` | Abri o primeiro dossiê e usei Marcar como lido. A confirmação apareceu. Este é um exemplo de recebimento da outra turma. |

Manter as rotas antigas em uma seção opcional de consulta. Dar preferência ao fechamento anual no roteiro principal. Para as duas entradas, conferir a identidade da versão, quem preparou, quem recebeu e o que muda após reabrir.

## 3. Como posicionar a orientação

Em 1366 × 820 px, o último atalho do painel anterior apareceu em y = 798 px atrás do rodapé. Na moldura de celular, o corpo rolável do fechamento anual tinha 4.940 px de conteúdo em 492 px visíveis. O campo de estratégias aparecia em y = 2.829 px. Na visão Geral, a lista cronológica começava em y = 2.291 px. Portanto, abrir a rota sozinha não revela o alvo ao usuário.

| Objetivo | Alvo no protótipo | Comportamento esperado do guia |
|---|---|---|
| Registrar | `.arow-add[data-id=lucas]`, `[data-act=dim][data-k=apr]`, `[data-act=marc][data-m=leitura]` | Reposicionar após cada mudança de etapa. Mostrar a confirmação e destacar Linha do tempo só depois do salvamento. |
| Ver evidência | `.done-actions a[href="#/aluno/lucas"]`, `#tlFiltros`, primeiro item em `#tlList` | Centralizar o filtro e o primeiro registro. Não iluminar a lista inteira, que tem vários milhares de pixels. |
| Consultar notas | `.subtabs a[href$="/notas"]`, `[data-act=bolToggleParciais]` | Evitar o seletor genérico de links, que também encontra o diário e os atalhos externos. |
| Acompanhar leitura | `.subtabs a[href$="/fechamento"]`, `[data-act=fechSelBim][data-bim="3"]` | Indicar o período publicado, sem acionar publicação ou simular a leitura pela pessoa. |
| Preparar transição | `[data-act=fechSelBim][data-bim=FINAL]`, `#fechDzFunciona`, `[data-act=fechExportarPdf]` | Separar sugestões, estratégias e exportação em pontos próprios do índice. Se o dossiê já estiver consolidado, mostrar o bloco de leitura equivalente em vez de procurar um campo de edição ausente. |
| Consultar o mural individual | `.subtabs a[href="#/mural/lucas"]` | Mostrar o destinatário visível antes da área de composição. Não automatizar o envio. |

Fazer a rolagem dentro de `.app-body`, manter o índice acessível, permitir saída por teclado e evitar que notificações acumuladas cubram a ação seguinte. Na sessão de teste sem ajuda, usar a interface livre. O modo teste conta ações de ensaio e registra horários reais do navegador em um cenário escolar cuja data é fixa.

**Limites** — não executei todas as combinações entre alunos e períodos, carga de vídeo, PDF ou DOCX no mural, sessão prolongada, leitor de tela ou aparelho físico. As medidas descrevem a cópia anterior ao guia. A validação final deve repetir as tarefas no arquivo exato que será apresentado.
