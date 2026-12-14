# e-DUC · Resultado da revisão de 14/12/2026

[Abrir o guia](../../prototipo/Guia-e-DUC.html) · [Versão livre](../../prototipo/e-DUC_prototipo.html) · [Changelog](../../CHANGELOG.md) · [Reproduzir os testes](../../prototipo/guia/README.md)

**Parecer para o P04** — O roteiro está pronto para ensaio e demonstração local com os exemplos fictícios. A etapa 6 permite demonstrar o diferencial discutido na [reunião](01-reuniao.md). A professora do ano seguinte consegue consultar as estratégias registradas por sua antecessora e confirmar o recebimento.

## Conferência das entregas do Juan

A referência remota de `jsouzabr/e-duc` apontava para `6559a30` durante a revisão. O trabalho local inclui `9400d81` e os ajustes de 14/12. O histórico do [último commit de Juan](02-commit.md) indica o que entrou antes e depois da reunião. A tabela compara os recursos citados pelo grupo e os testes da versão integrada.

| Recurso | Verificação e alcance |
|---|---|
| Login, perfis e vínculos | Acesso rápido e manual, erro de login, seleção e troca de aluno, abertura por outra conta e autoria das ações. |
| Mural e atalho inferior | Testados publicação de turma, publicação individual, destinatário, retorno particular, filtros, foto, ampliação, prévia de vídeo, documento de texto e anexo de nome longo. O aluno selecionado limita o conteúdo exibido à família. Não se testaram todos os formatos de arquivo. |
| Diário e boletim | Troca de disciplina, quatro períodos, nota inválida, alteração individual, preservação sem edição, confirmação e cancelamento. A consulta de risco e o boletim concordaram sobre a quantidade de disciplinas abaixo das médias 5, 6, 6,5 e 7 nos 48 alunos. |
| Fechamento e leitura | A nova publicação exige confirmação da versão revisada. O roteiro comprova na escola a ciência de Cláudia no 3º bimestre. |
| Transição de turma | Helena prepara o documento de Lucas e Patrícia recebe. Mariana percorre o sentido inverso. A reabertura volta ao estado de preparação e exige nova leitura. |
| Talentos e PDF | Sugestões exigem revisão humana. Testadas inclusão, alteração, exclusão, reanálise e emissão das vias escolar e familiar. A validação automática do download verifica o formato PDF. |
| Risco e tratativas | Busca, parâmetros, cancelamento, acompanhamento, consulta ao histórico e reativação. Valentina é o exemplo independente de faltas recorrentes. |
| Visual no celular | Abas, filtros, rótulos, campos e ações foram verificados em larguras estreitas. Algumas tabelas de gestão possuem rolagem interna. |

## Roteiro para a apresentação

1. Registre uma atividade de Lucas em **Aprendizagem → leitura**. Mostre o [resumo pedagógico](evidencias/perfil.png) e filtre o histórico por dimensão e ano.
2. Confira o [diário](evidencias/diario.png) e o boletim. No perfil, abra **Fechamento → Fechamento Final**. Confira os [insights do ano](evidencias/insights.png) e revise as sugestões antes de validá-las.
3. Use **Preparar entrega**, confira as estratégias e clique em **Consolidar Dossiê**. Em **Abrir como Patrícia**, encontre a mesma estratégia e marque a leitura. [Ver o recebimento no 5º ano](evidencias/entrega.png).
4. Selecione **Ver mural** para mostrar o [Mural da turma](evidencias/mural-turma.png). Confira o público da postagem. Clique em **Ver como família** para comparar com o [Mural da família](evidencias/mural-familia.png). O índice passa da etapa 7 para a 8.
5. Avance ao portal e abra **Fechamento**. Cláudia consulta uma devolutiva já publicada do 3º bimestre. Confirme e escolha **Ver na escola**. A família não recebe o documento interno da transição.
6. Selecione **Voltar à família**, abra a gestão e consulte as faltas de Valentina. Salve uma ação fictícia e mostre o histórico.

## Nova revisão após a publicação de d82be8e

Três agentes revisaram separadamente as telas de professor, família e gestão. Cada frente incluiu 320 × 568, 390 × 844, 768 × 1024 e 1366 × 768. A integração conferiu também a navegação por teclado, a galeria e a apresentação com o celular na horizontal. As correções abaixo foram aplicadas sobre a versão enviada em [d82be8e](https://github.com/Racream1/Edutrack_Fiap/commit/d82be8e).

| Área | Como o problema aparecia | Ajuste e conferência |
|---|---|---|
| Guia | Em 568 × 320 sobravam 57 px de conteúdo em várias etapas. Em 844 × 390 o botão para avançar saía da área visível. | [Instruções ao lado da tela](evidencias/guia-paisagem.png) nas janelas horizontais baixas. O índice aberto pelo menu volta à etapa atual. O teste confere a área de leitura e o centro do botão de avanço. |
| Professor | O registro detalhado excedia a largura em 48 px a 320 px. Alertas invadiam a [chamada](evidencias/chamada-celular.png) e os indicadores de transição se sobrepunham. | Marcadores e ações se reorganizam conforme a largura interna. A chamada identifica aluno e estado em cada botão. A ficha mantém os quatro bimestres e o final. |
| Ditado | Trocar de aluno durante a simulação podia inserir o texto na ficha seguinte ou continuar a escrever depois de sair. | O ditado verifica o registro, o campo e a edição manual. Testada a troca de aluno durante o ditado. |
| Login e família | A mensagem de erro ficava cortada. Uma justificativa podia herdar texto de outra data ou de uma mensagem à escola. | O erro quebra linha e a mudança de perfil limpa os campos. Cada data tem seu rascunho. O teste alterna tipo e data e confere o conteúdo recuperado. |
| Mural | A galeria da versão livre não fechava com Esc. Ao abrir o arquivo modular pelo disco, o vídeo substituía a página do mural. | A foto ampliada usa uma janela nativa e devolve o foco à foto escolhida. O vídeo local do index abre em outra aba. Os dois HTMLs para distribuição permitem baixar o vídeo incorporado. |
| Gestão | As tabelas partiam nomes e datas. O botão Cancelar quebrava e erros de preenchimento ficavam atrás da janela. | As tabelas largas rolam dentro do cartão. O diálogo apresenta a validação junto ao campo e permite sair pelo teclado. A descrição de permissões acompanha as ações disponíveis na simulação. |

### Gestão no guia

Na passagem da leitura da família para o [painel da escola](evidencias/gestao-painel.png), o índice e as instruções mantêm a posição à esquerda em telas largas. A página à direita tem uma barra de endereço simulada e rolagem própria. Em [Acompanhamento](evidencias/gestao-acompanhamento.png), a ficha de Valentina e os filtros permanecem interativos. Os formulários de ação e configuração abrem dentro dessa janela.

O ensaio de 14 tamanhos verifica a posição das instruções, o endereço das duas etapas e o retorno após ampliar a página. Nos celulares em retrato, as instruções ficam acima do conteúdo. O teste de layout verifica as nove rotas de Gestão do índice e os limites dos dois diálogos.

### Pontos para o próximo ensaio

1. No projetor da apresentação, conferir a leitura do primeiro talento e dos filtros do Mural no fundo da sala. As capturas de navegador não medem distância de leitura.
2. Em aparelhos físicos, verificar o teclado virtual na justificativa e na tratativa, testar o gesto de rolagem lateral no boletim e conferir os downloads de PDF e vídeo.
3. Reservar um ensaio com docentes para avaliar a linguagem das sugestões automáticas e o tempo necessário para conferir as evidências antes da transição.

## Cobertura observada

| Execução no Chromium offline | Resultado |
|---|---|
| [Roteiro guiado](../../prototipo/guia/testar.py) | 12 etapas em 390 e 1366 px, tanto pelo botão de avanço quanto pelo fluxo com PDF, entrega à próxima professora, retorno à escola e reinício. 33 atalhos medidos em cinco larguras. Menu, talentos e murais também testados em 320 × 568 px. |
| [Fluxos](../../prototipo/guia/qa/validar.py) | 21 cenários aprovados. 570 ações instrumentadas. Foram registrados 140 de 144 nomes de eventos declarados literalmente. Os quatro restantes pertencem ao formulário antigo redirecionado para o login unificado. |
| [Fichas](../../prototipo/guia/qa/alunos.py) | 48 alunos do 4º A e 4º B, quatro abas e 240 seleções de período no total, em 360 px. |
| [Inspeção de layout](../../prototipo/guia/qa/layout.py) | 88 estados das versões guiada e livre em 320 × 568, 360 × 740, 390 × 844, 568 × 320, 768 × 820, 844 × 390, 1040 × 820 e 1366 × 768. As 704 medições concluíram sem erro JavaScript ou corte, excesso de largura e sobreposição detectados pelos critérios do script. |
| [Proporções e navegação](../../prototipo/guia/qa/proporcoes.py) | 12 etapas em 14 tamanhos, de 320 × 568 até 1920 × 1080, incluindo quatro celulares na horizontal. 12 verificações da galeria por Esc e pelo botão de fechar. |
| [Capturas](../../prototipo/guia/qa/visual.py) | [Professor](evidencias/telas-1.png) · [Família e gestão](evidencias/telas-2.png) · [Gestão e transição](evidencias/telas-3.png) · [Anexos](evidencias/anexos.png) · [Chamada](evidencias/chamada-celular.png) |

O total de ações inclui cliques, preenchimentos e seleções de opções. As medições verificam limites de elementos e interseções de textos em áreas comparáveis. Não representam 704 telas distintas nem cobrem todas as combinações possíveis. A demonstração usa dados locais, perfis de teste e duas turmas detalhadas. Validação em aparelho físico, projeção, outros navegadores, tecnologias assistivas e uso com professores reais continua em aberto.
