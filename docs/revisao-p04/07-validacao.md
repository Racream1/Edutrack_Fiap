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

## Cobertura observada

| Execução no Chromium offline | Resultado |
|---|---|
| [Roteiro guiado](../../prototipo/guia/testar.py) | 12 etapas em 390 e 1366 px, tanto pelo botão de avanço quanto pelo fluxo com PDF, entrega à próxima professora, retorno à escola e reinício. 33 atalhos medidos em cinco larguras. Menu, talentos e murais também testados em 320 × 568 px. |
| [Fluxos](../../prototipo/guia/qa/validar.py) | 20 cenários aprovados. 552 ações instrumentadas. Foram registrados 140 de 144 nomes de eventos declarados literalmente. Os quatro restantes pertencem ao formulário antigo redirecionado para o login unificado. |
| [Fichas](../../prototipo/guia/qa/alunos.py) | 48 alunos do 4º A e 4º B, quatro abas e 240 seleções de período no total, em 360 px. |
| [Inspeção de layout](../../prototipo/guia/qa/layout.py) | 87 estados das versões guiada e livre em 320, 360, 390, 768, 1040 e 1366 px. As 522 medições concluíram sem erro JavaScript ou corte, excesso de largura e sobreposição detectados pelos critérios do script. |
| [Capturas](../../prototipo/guia/qa/visual.py) | [Professor](evidencias/telas-1.png) · [Família e gestão](evidencias/telas-2.png) · [Gestão e transição](evidencias/telas-3.png) · [Anexos](evidencias/anexos.png) · [Chamada](evidencias/chamada-celular.png) |

O total de ações inclui cliques, preenchimentos e seleções de opções. As medições verificam limites de elementos e interseções de textos em áreas comparáveis. Não representam 522 telas distintas nem cobrem todas as combinações possíveis. A demonstração usa dados locais, perfis de teste e duas turmas detalhadas. Validação em aparelho físico, projeção, outros navegadores, tecnologias assistivas e uso com professores reais continua em aberto.
