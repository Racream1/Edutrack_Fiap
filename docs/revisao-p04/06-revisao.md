# e-DUC · Plano de revisão visual e funcional do P04

> Registro da primeira integração. Veja as [correções posteriores e a verificação de 14/12](07-validacao.md).

**13 de dezembro de 2026** · [Abrir o guia](../../prototipo/Guia-e-DUC.html) · [Navegação livre](../../prototipo/e-DUC_prototipo.html) · [Roteiro e comandos de teste](../../prototipo/guia/README.md)

O projeto existente em `prototipo/` é a base da demonstração. A análise da [reunião](01-reuniao.md) e do [commit 6559a30](02-commit.md) registra a origem das decisões. A atualização já trazia login por perfil, responsáveis individuais, mural, notas, fechamento, dossiê e alertas. Esta revisão integra a orientação e corrige inconsistências nesses fluxos.

## Plano por etapa

| Etapa | Execução e critério de aceite | Situação |
|---|---|---|
| 1. Organização | Manter uma aplicação, uma camada opcional de orientação e dois HTMLs gerados pelos mesmos fontes. Separar o ensaio anterior em `historico/`. | Concluída |
| 2. Regras | Manter quatro bimestres e fechamento final. Preservar autoria, turma, destinatário e vínculo a cada troca de perfil. | Verificada nos cenários abaixo |
| 3. Visual | Fazer caber filtros, ações e indicadores na largura real do aplicativo. Dar prioridade a hoje, sem perder acesso ao histórico. | Capturas e medições abaixo |
| 4. Apresentação | Percorrer o roteiro com cliques, gerar PDF, levar a leitura para a escola, salvar uma ação e recomeçar. | Ensaio local em Chromium |
| 5. Entrega | Ensaiar no equipamento da banca, conferir escala da projeção e a legibilidade no fundo da sala. Se a apresentação for gravada, usar os exemplos fictícios e evitar abrir a via interna do PDF na projeção. | Pendente de validação presencial |

## Decisões visuais

| Tela | Problema identificado | Resultado verificável |
|---|---|---|
| [Chamada no celular](evidencias/chamada-celular.png) · [moldura no computador](evidencias/hoje.png) | A lista de datas competia com o registro de presença. O resumo repetia a mesma contagem. | A tela abre em **Hoje** com o mês por extenso. **Alterar data** revela o calendário e as chamadas registradas. Em dias anteriores aparece **Voltar para hoje**. Os indicadores detalhados aparecem quando há exceções. |
| [Linha do tempo](evidencias/filtros.png) | Categorias escondidas pela rolagem horizontal e contorno cortado. | As seis opções aparecem em uma grade com contagens alinhadas. O fundo escuro identifica a seleção e o contorno laranja indica a próxima ação sugerida. |
| [Fechamento anual](evidencias/dossie.png) | Quatro números em colunas estreitas, datas quebradas e exportação desalinhada. | Indicadores em duas colunas na moldura. O prazo fica visível e **Ver período** revela o intervalo completo. **Baixar PDF** ocupa a largura útil e identifica a via escolar. |
| [Confirmação familiar](evidencias/leitura.png) | Identificador técnico e botão longo repetiam o vínculo e o período. | O título identifica o bimestre. Nome e vínculo aparecem antes de **Confirmar leitura**. A identificação interna continua registrada. |
| Portal | O mesmo bloco de identificação ocupava grande parte das seis telas. | Aluno e responsável permanecem visíveis. A troca de aluno fica em duas colunas e os demais responsáveis em uma seção expansível. |
| Turma e gestão | Nomes cortados e métricas com bases diferentes dificultavam a explicação. | Nomes e observações podem quebrar linha. O painel distingue totais ilustrativos de dados individuais e informa a cobertura da chamada. |

### Galeria das 33 entradas do índice

As imagens mostram o primeiro enquadramento de cada entrada, inclusive as rotas anteriores de passagem. Para avaliar uma tabela ou um campo específico em tamanho real, abra **Telas** no guia.

[1 · Acesso e professor](evidencias/telas-1.png) · [2 · Família e gestão](evidencias/telas-2.png) · [3 · Gestão, passagem e testes](evidencias/telas-3.png)

## Verificações funcionais

- **Professor** — login manual e de exemplo, registro com e sem detalhes, desfazer, ditado simulado, troca de turma, autoria de Patrícia, chamada por dia e por turma, lote com ausência, disciplinas, parciais, nota inválida e salvamento sem edição.
- **Perfil** — as quatro abas de cada aluno, os quatro bimestres e o fechamento final. Reabertura exige nova leitura após republicação. Sugestões de talentos começam sem validação e preservam a revisão ao reanalisar. Uma segunda conta confirma o recebimento do dossiê no fluxo testado.
- **Família** — seleção e troca de aluno, comunicado, mensagem, justificativa, leitura individual, boletim, confirmação de parecer e PDF. Rascunhos não acompanharam a troca de responsável.
- **Mural** — público da turma e de aluno específico, foto, ampliação, remoção, documento, carregamento do vídeo e filtros. A publicação de Lucas não apareceu na ficha de Mariana.
- **Gestão** — turmas, currículo, conteúdo restrito da ficha e registro de acesso. O painel de risco permitiu pesquisar, filtrar, ajustar regras, cancelar a restauração de parâmetros, registrar acompanhamento, silenciar e reativar alerta.
- **Calendário** — o dispositivo fornece o dia e a semana ao abrir a aplicação. A virada de domingo para segunda foi simulada no fuso de São Paulo. A seleção de um dia futuro foi recusada. O ano letivo de exemplo e os vencimentos continuam em 2026.

## Evidências e limites

| Execução | Resultado |
|---|---|
| [Roteiro](../../prototipo/guia/testar.py) | Nove etapas em 390 e 1366 px. Os 33 atalhos foram abertos e medidos em 360, 390, 768, 1040 e 1366 px. Sem excesso de largura no documento e na área principal nem erros de JavaScript detectados. |
| [Fluxos complementares](../../prototipo/guia/qa/validar.py) | 16 cenários, 452 etapas instrumentadas. Houve eventos para 138 dos 142 nomes literais declarados em `data-act`, `data-in` e `data-chg`. Os quatro restantes pertencem ao formulário antigo de acesso familiar, hoje redirecionado ao login unificado. |
| [Fichas](../../prototipo/guia/qa/alunos.py) | 24 alunos de Helena e 24 de Patrícia em 360 px, com 240 seleções de período. Verificação de largura e conteúdo nos principais controles da versão livre. |
| [Capturas](../../prototipo/guia/qa/visual.py) | Primeira etapa, três cartões de referência, chamada e galeria de rotas, gerados no navegador. |

A contagem de eventos mede tipos de interação registrados. Um mesmo botão pode aparecer para muitas pessoas. As combinações de usuários, anexos, dados persistidos de versões antigas, navegadores e recursos de acessibilidade ainda têm cobertura parcial. As capturas e os testes foram feitos em Chromium, com perfis descartáveis e rede desligada. Não houve validação em aparelho físico. O limite de uso impediu uma nova rodada paralela com os agentes. Os [pareceres independentes anteriores](README.md) serviram como referência para a revisão integrada.

O protótipo é local. Os controles de acesso, a auditoria e as mensagens são demonstrativos. O histórico fictício tem registros até o início de dezembro de 2026. Quando a semana atual ainda não tem lançamentos, a turma pode abrir com zero registros. Para demonstrar a mudança no indicador, registre a atividade de Lucas e volte à turma.
