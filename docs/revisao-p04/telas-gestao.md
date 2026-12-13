# Gestão · revisão de navegação e uso

**A melhor demonstração é a decisão da diretora.** Comece pelo painel, abra os sinais de risco e mostre por que a escola procuraria a família de Valentina. Registre um encaminhamento fictício e confira o histórico. Deixe as configurações e o detalhamento de outros alunos disponíveis para exploração.

Inspeção independente do [ensaio offline](historico/e-DUC-ensaio.html), baseado em `6559a30`. Testei as nove rotas de Gestão no Chromium com Playwright, em sessões descartáveis, e examinei visualmente as telas e os diálogos. Os resultados abaixo descrevem a cópia de referência, anterior à camada de orientação. Use apenas dados fictícios. O contato, a ciência e os registros ficam no navegador.

## Roteiro clicável sugerido

| Etapa | Ação da pessoa que demonstra | Resultado que o guia deve destacar |
|---|---|---|
| 1 | Em Login, clicar em Gestão e no acesso rápido de Marta Azevedo. | Painel da gestão. Mostrar o escopo da escola e a semana do exemplo. |
| 2 | Clicar em **Abrir painel de risco**, no cartão de sinais. | Seis alertas na base inicial, três críticos e três em atenção. A lista detalhada cobre dois quartos anos. |
| 3 | Rolar até Valentina Pires e clicar em **Registrar Contato / Ação**. | Três faltas seguidas e cinco em 30 dias. A equipe precisa investigar, sem presumir a causa. O diálogo sugere um responsável e uma data. |
| 4 | Conferir o tipo de ação e digitar em **Observação e encaminhamento** algo como “Combinar revisão da frequência na próxima semana”. Manter a pausa desmarcada. | Não gravar nome, telefone ou informação real. Descrever a ação como simulação. |
| 5 | Clicar em **Salvar tratativa** e **Ver histórico completo**. | O exemplo aparece como ação mais recente. O histórico já continha uma ação. O alerta permanece ativo até outra decisão. |
| 6 | Se houver tempo, abrir **Ver perfil** e voltar pela aba **Sinais de Risco**. | O link de retorno superior vai à turma. A aba retorna à fila de prioridade. |

Até abrir o diálogo são quatro cliques desde o login. A digitação e mais dois cliques permitem conferir o histórico. Se for preciso recomeçar, abra uma sessão descartável nova. Evite restaurar uma sessão que contenha trabalho de outra pessoa.

## Telas e subfluxos exercitados

Os caminhos abaixo começam em `#/gestao`. Uma linha pode representar vários estados da mesma tela. Ver também os [testes de consistência dos dados](03-regras.md).

| Tela | Percurso e resultado | Melhoria ou limite |
|---|---|---|
| Painel | Acesso rápido, leitura dos quatro indicadores, gráficos e abertura de turma pela linha da tabela. | A aparência dos cartões sugere interatividade, mas a entrada de risco é o link pequeno. Destacar o link e as linhas acionáveis. Explicitar que a cobertura de triagem é menor que os 266 alunos do painel. |
| Turma · `/turma/4B` | Conferi 1º A, 4º A e 4º B. No 1º A só aparecem consolidados e links para os exemplos. O 4º B permite selecionar Lucas e tem mais colunas que o 4º A. | Indicar já na tabela quais turmas abrem alunos. O painel ainda mistura trimestre com fechamento bimestral. O cartão semanal de presença mostra 11 chamadas. |
| Perfil · `/aluno/lucas` | Conferi filtros da linha do tempo, inclusive Saúde, exibição de campos ocultos e histórico. A tela reúne dois grupos horizontais de navegação, indicadores à esquerda e interações à direita. | Diferenciar as abas individuais dos destinos gerais. Não garantir que toda informação de saúde esteja oculta. Ver G1. |
| Boletim · `/aluno/lucas/notas` | **Boletim / Notas** → **Ver notas parciais**. O rótulo muda para **Ocultar parciais** e o detalhamento fica visível. | Orientar que o boletim é individual. O botão Notas da navegação principal abre a edição coletiva. |
| Fechamento · `/aluno/lucas/fechamento` | Percorri os quatro bimestres. Nos três primeiros vi publicação e opção de reabertura. No quarto, editei observação, gerei devolutiva, salvei, publiquei e reabri. | A gestão consegue editar e publicar, embora a matriz de permissões apresente a direção como leitora. Separar devidamente audiência, autoria e revisão. |
| Final · mesma rota | Alternei validação de talento, editei uma sugestão, adicionei item manual e reanalisei. Salvei, consolidei, confirmei recebimento e reabri o dossiê. O PDF escolar de Lucas abriu com quatro páginas. | Reanalisar descartou a edição da sugestão e manteve a inclusão manual. A mesma Marta conseguiu consolidar e receber. Separar funções ou indicar simulação de recebimento. |
| Sinais de risco · `/risco` | Testei críticos, atenção, abertos, silenciados, regulares, alertas, turmas e busca vazia. O filtro da turma retornou um caso no 4º A e cinco no 4º B. Registrei tratativa, expandi histórico, silenciei e reativei. | Os contadores gerais não substituem o total filtrado. Ao reativar o único silenciado, voltar a Todos em alerta para revê-lo. Ver G3 e G4. |
| Notas coletivas · `/notas` | Alternei turmas, regime, média, disciplina opcional, disciplina do diário, busca por aluno e período. Salvei três notas 8 no 4º bimestre de Lucas e reli os valores. | Separar ajustes escolares da edição de um aluno. Evitar trocar o modo de lançamento até resolver G2. |
| Mural · `/mural` | Escolhi aluno específico, publiquei texto com anexo TXT fictício para Lucas, filtrei por aluno, privado, fotos, vídeos e documentos, abri e fechei imagem de exemplo. | O compositor e a lista ficam lado a lado. Identificar o destinatário perto do botão de publicação e diferenciar a seleção do destinatário do filtro de leitura. |
| Privacidade · `/lgpd` | Li a matriz de permissões e conferi no registro de acessos as ações de visualização explícita, exportação e dossiê. | Um registro de acesso não comprova que o restante das telas esteja protegido. Revisar G1 antes de afirmar privacidade por padrão. |
| Apoio compartilhado · `#/teste` | Abri pelo rodapé da gestão. Voltar ao protótipo tenta abrir a turma docente, retorna à gestão e gera aviso de perfil restrito. | Usar link de retorno dependente da sessão e retirar do roteiro da diretora o atalho de registro rápido docente. |

## Pontos críticos e critérios de correção

**G1 · Dados de saúde em outros campos.** Em sessão nova, sem clicar em Mostrar dados sensíveis, o texto de Aprendizagem de Lucas em 09/02/2026 menciona uma condição de saúde. A área de Saúde da linha do tempo aparece mascarada, mas o campo `#fechDzSaude` em Fechamento Final expõe o cuidado e a página 3 do PDF escolar contém a mesma informação. A exportação tem evento próprio no registro. Revisar os dados de demonstração, evitar copiar informações restritas para campos gerais e aplicar a mesma decisão de visibilidade à abertura do dossiê e à exportação. Conferir as telas e as duas vias de PDF com marcadores fictícios. A apresentação deve omitir esses detalhes.

**G2 · Perda de notas também na gestão.** No 4º B, Português, 3º bimestre, há 24 notas consolidadas preenchidas. Após salvar no modo consolidado, mudar para parciais, salvar os campos vazios e retornar, restam zero valores. Evitar edição coletiva na demonstração. Aceite proposto — mudar a representação sem editar preserva as 24 notas. Limpar um valor exige ação deliberada.

**G3 · Busca de risco perde o foco.** Digitar “Valentina” letra a letra preservou apenas “V”. A cada alteração a lista é reconstruída e o foco passa ao corpo da página. A busca do diário em Notas aceitou a palavra inteira. Em risco, atualizar somente a lista ou devolver o foco e a seleção ao campo. Testar também exclusão, nenhuma ocorrência e recuperação da lista. Para a gravação, entrar diretamente no primeiro cartão.

**G4 · Diálogos de gestão.** No contato, salvar observação vazia exibe a mensagem de validação. O foco inicial ficou fora do diálogo, Tab atingiu o link Painel ao fundo e Escape não fechou. A ampliação da imagem também não fechou por Escape. Em Configurar gatilhos, salvar mínimo 88, reabrir, restaurar padrão e cancelar deixou 75. A restauração teve efeito imediato. Fazer a alteração depender de Salvar ou pedir confirmação explícita antes de aplicar. Em cada diálogo, iniciar o foco internamente, limitar a navegação, permitir cancelar pelo teclado e devolver o foco ao acionador. Evitar rótulos que apresentem todos os parâmetros simulados como exigências legais.

## Tamanho da janela e índice lateral

Medi a largura do documento nas nove rotas com janelas de 390, 720, 840, 920, 1.024 e 1.080 px. A 390 px, o painel ocupou 672 px, o perfil geral 869 px, o boletim 653 px, o fechamento 655 px e os outros cinco destinos 550 px. A 720 e 840 px o perfil ainda ocupou 869 px. Nas três larguras maiores, todos os documentos couberam. Isso não assegura que toda tabela interna dispense rolagem.

Para esta versão, reservar pelo menos **920 px úteis para a gestão** ou recolher o índice quando a janela ficar estreita. No celular, o menu horizontal ficou cortado e Salvar tratativa ficou abaixo da área inicial do diálogo. Preferir índice retrátil, menu em linhas, tabelas com rolagem local e modais com ação final acessível. Não sobrepor instruções a campos e botões. Quando o guia destacar um controle abaixo da dobra, rolar a área correta antes de mostrar a dica.

**Escopo da verificação.** Usei contas e exemplos da própria demonstração, sem mensagens ou uploads externos. A amostra cobre os nove destinos, o apoio, os diálogos de risco e mídia e os estados descritos. Não percorri cada aluno, todas as combinações de configuração, cada formato de anexo, dispositivos físicos ou leitores de tela. Os achados são de interação com a cópia local, sem validação com diretoras reais.
