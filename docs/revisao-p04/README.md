# e-DUC · Plano de Marcelo para o protótipo do P04

**[Revisão visual, de acessibilidade e de cliques de 15/12](08-revisao-visual.md)** · [Revisão por perfil e testes de 14/12](07-validacao.md) · [Changelog](../../CHANGELOG.md)

## Guia interativo e revisão das telas

**[Abrir o Guia-e-DUC.html](../../prototipo/Guia-e-DUC.html)** · [Como usar e reproduzir os testes](../../prototipo/guia/README.md)

![Primeira etapa com índice, instruções e a turma de Helena](guia-inicio.png)

**[Plano de 13/12 e primeira revisão visual](06-revisao.md)**

O roteiro usa o protótipo de `prototipo/`. A [cópia anterior](historico/e-DUC-ensaio.html) está arquivada para comparação. Os três relatórios independentes a seguir descrevem a versão anterior aos ajustes.

| Revisão independente | O que foi exercitado |
|---|---|
| [Professor](telas-professor.md) | Turma, registros, chamada, mural, notas, perfil, fechamento, passagem anterior e modo teste |
| [Família](telas-familia.md) | Login, troca de aluno e de responsável, comunicação, frequência, boletim, ciência e PDF |
| [Gestão](telas-gestao.md) | Painel, turmas, aluno, currículo, mural, risco, diálogos, acesso a informações e auditoria |

## Histórico da análise anterior à integração

Os itens a seguir documentam a decisão original e os resultados da primeira auditoria. Para saber o que foi resolvido, consulte a [reavaliação](06-revisao.md).

## Avaliação inicial do projeto

**Revisão de 13 de dezembro de 2026 · versão 6559a30 · decisão recomendada**  
O protótipo já permite um ensaio interno. Antes de liberar a navegação para a banca, corrigir os fluxos que misturam dados entre pessoas, apagam notas ou apresentam informações contraditórias. A entrega pode ser reduzida a uma demonstração guiada com telas verificadas se esses ajustes não couberem no prazo.

**Fio condutor** — ao receber uma turma, como a professora descobre o que já ajudou cada aluno? Mostrar um registro de Lucas, seu histórico, uma estratégia de aprendizagem, a devolutiva lida pela família e um exemplo de decisão da gestão. O acordo ao final da reunião foi começar pelo Fundamental I. A expansão para os demais anos exige outro modelo de docentes, disciplinas e acompanhamento.

[Abrir a cópia offline para ensaio](historico/e-DUC-ensaio.html) · [Seguir o roteiro de três minutos](05-roteiro.md) · [Repetir as verificações](04-testes.md)

## 1. Base da decisão

| Etapa concluída | Entrega disponível | O que orienta |
|---|---|---|
| 1. Revisão da reunião | [Decisões com horários](01-reuniao.md) | Leitura integral dos 236 blocos até 02:09:00, comparada ao resumo. A recapitulação muda a prioridade dos alertas e a posição dos talentos. |
| 2. Comparação Git | [Inventário de todos os 19 arquivos](02-commit.md) | Commit de 13/12 comparado ao pai de 12/12. Separa alterações recentes das telas que já existiam. |
| 3. Revisão da lógica | [14 achados com reprodução e aceite](03-regras.md) | Perfis, turmas, notas, períodos, frequência, mural, indicadores, leitura e transição. |
| 4. Teste independente | [Navegação, exportação, migração e testes repetíveis](04-testes.md) | 29 rotas em duas larguras, dois perfis de PDF e quatro formas de abrir a aplicação, incluindo o ensaio isolado. |
| 5. Preparação da apresentação | [Roteiro e alterações recomendadas nos slides](05-roteiro.md) | Sequência para Marcelo gravar e perguntas para revisão pelo grupo. |

Três agentes trabalharam em paralelo nas etapas 1 a 3. A etapa 4 confirmou no navegador os riscos mais relevantes e a etapa 5 usa os caminhos que funcionaram. As prioridades abaixo consolidam os relatórios. Quando uma falha de alcance ou de publicação recebeu prioridades diferentes nas análises, vale o bloqueio indicado aqui para o fluxo afetado.

## 2. O que aproveitar e o que ajustar

### Entrega de Juan confirmada no protótipo

A lista fornecida por Marcelo descreve recursos presentes em `6559a30`, inclusive trabalho de versões anteriores. Manter esses recursos e testar os comportamentos abaixo antes de propor novas telas.

| Área entregue | O que preservar | Verificação restante |
|---|---|---|
| Acesso | Login unificado, três perfis e vários responsáveis por aluno, com identificação de quem confirma a leitura. | Conferir autoria na troca de professora e ciência após republicação. |
| Comunicação | Atalho Mural, texto, seletores de foto, vídeo e documento, destinos turma ou aluno, publicações da família vinculadas ao estudante. | Testar arquivos após recarga. Corrigir alcance entre turmas e rascunhos entre sessões. |
| Notas | Grade do Fundamental I, nomes sem o sufixo BNCC, seletor de disciplina em largura total, sem seletor de turma duplicado na visão docente. | Preservar as notas ao mudar o modo de lançamento. |
| Fechamento | Quatro bimestres e final no perfil, preparação e recebimento integrados, sem Passagem na barra inferior. | Conferir se as rotas antigas mostram a mesma versão do dossiê. |
| Talentos e PDF | Sugestões por regras e exportação do dossiê. | Revisão humana, conteúdo por destinatário e pacote de distribuição. |
| Gestão | Painel de risco com motivos e histórico de tratativas. | Conferir cobertura, ausência de chamadas e contagens após mudança de estado. |
| Interface docente | Abas Geral, Notas, Fechamento e Mural em 2 × 2. Bimestres em 2 × 2 com o final ocupando a linha inteira. | Grades conferidas em Chromium a 360, 390 e 414 px. Os excessos de largura registrados na auditoria ocorreram na Gestão. |

### Ajustes propostos a partir da reunião

| Necessidade da reunião | Situação após os dois commits | Decisão proposta para o P04 |
|---|---|---|
| Registro rápido e em lote | O caminho individual iniciado pelo + funciona em três ações. O registro em lote já existia. | Manter dimensões e marcador no caminho curto. Deixar escrita, ditado simulado, anexos e detalhes opcionais. Medir erros, desistências e tempo com professoras. |
| Perfil acessível pela turma | Há entrada direta, linha do tempo, filtros, estratégias e notas. A visão geral não oferece a mesma síntese de talentos do fechamento. | Dar destaque a uma estratégia, um desafio e um ponto forte com origem, data e filtro por ano. Reutilizar os dados do fechamento sem duplicar cadastro. |
| Talentos e competências | O fechamento anual apresenta sugestões por regras, algumas já aprovadas automaticamente. | Exigir revisão, explicar a fonte e permitir recusar ou editar. Evitar diagnóstico vocacional. Ampliar dimensões apenas quando houver evidência suficiente. |
| Notas, boletim e devolutivas | Notas e login chegaram em 12/12. Em 13/12 entraram quatro bimestres, final, ciência por responsável e PDF. | Uniformizar calendário, proteger notas e preservar o conteúdo publicado. Diferenciar a cópia da família da escolar. |
| Passagem de turma | O dossiê foi integrado ao final. Rotas antigas continuam acessíveis. | Escolher o dossiê anual como entrada principal. Preservar a história por aluno e ano. Não remover os atalhos antigos até testar o redirecionamento e o recebimento. |
| Mural geral e individual | Já existem postagens, anexos e filtros. O escopo geral atravessa turmas e um rascunho pode atravessar famílias. | Isolar aluno, turma e sessão. Definir se o destino é um único responsável ou todos os vinculados. Demonstrar só depois de testar duas famílias. |
| Faltas e acompanhamento | A gestão tem sinais, filtros, contato, histórico e pausa de alertas. Há avisos no portal. | Priorizar a decisão pedagógica. Mostrar faltas observadas, período, responsável pela ação e retorno combinado. Sem promessa de previsão ou envio externo. |
| Fechamento coletivo | O painel soma dados ilustrativos de 12 turmas, incluindo dois sextos anos. A triagem cobre 48 alunos e só 24 têm chamada. | Separar a visão coletiva do parecer individual. Filtrar anos iniciais, mostrar cobertura e permitir abrir a lista que explica cada total. |
| Marca, acesso e roteiro | Login e imagens existem. O HTML original e a estrutura estática ficaram sem dependências. Algumas instruções do pitch descrevem telas antigas. | Conferir a marca com o grupo. Integrar o empacotamento testado ou preparar o pacote web completo. Atualizar o slide 17 após teste externo. |

## 3. Sequência de execução proposta

**P0** bloqueia o uso do fluxo afetado com terceiros. **P1** melhora a fidelidade e a clareza da história. **P2** pode esperar pela próxima etapa. Marcelo coordena o protótipo. A divisão técnica abaixo é sugerida e deve ser conciliada com a disponibilidade do grupo.

### Domingo, 13/12 · Fixar a versão e preparar a primeira tomada

- [x] Identificar a base, separar o que Juan adicionou e testar o estado novo e o antigo.
- [x] Preparar uma cópia offline independente e o roteiro. A cópia corrige o empacotamento apenas para o ensaio.
- [ ] **Marcelo** grava uma primeira tomada interna usando Helena, Lucas, Cláudia e Marta. Solicitar retorno com minuto, tela e impacto. Não anexar as transcrições brutas ao repositório público.
- [ ] **Grupo** confere no Portal do Aluno data, hora, formatos aceitos, responsável pelo envio e quem revisa o deck. A aula cita 17/12 e o grupo relata 18/12. Trabalhar com fechamento interno em 16/12 até a confirmação.

### Segunda, 14/12 · Corrigir primeiro o que afeta os dados

| Ordem | Trabalho | Critério para aceitar |
|---|---|---|
| 1 · P0 | Sessão, turma, autoria e mural. R01, R02 e R08. Limpar rascunhos e anexos ao sair. Derivar turma e autoria da sessão. | Cláudia e Débora não compartilham rascunhos. Mariana não recebe comunicado do 4º B. Patrícia registra no 4º A com o próprio nome. |
| 2 · P0 | Notas. R03 e R13. Salvar apenas células alteradas. Tornar a exclusão intencional e a troca de modo reversível. | As 24 notas de Português permanecem após alternar modos sem edição. Restaurar em base descartável e mudar período funciona sem recarga. |
| 3 · P0 | Calendário e publicação. R04 e R07. Definir o intervalo do bimestre uma única vez. Gravar a versão efetivamente publicada e a ciência correspondente. | Uma nova anotação não altera texto entregue. Nova publicação pede nova ciência. O 4º bimestre inicial de Lucas usa sete registros do intervalo. |
| 4 · P0 | Presença. R05 e R06. Usar chamada efetiva por aluno, data e turma. Validar justificativas sem fabricar presença. | Turma sem chamada fica sem percentual, talento de assiduidade ou conclusão automática de regularidade. PDF, perfil e gestão concordam. |
| 5 · P0 | Migração e distribuição. Preservar o estado antigo em cópia separada, explicitar períodos sem equivalência e decidir o canal de entrega. | Reabrir duas vezes mantém edições sem duplicação. Arquivo de demonstração abre em ambiente limpo com logo, roteiro, dados esperados e PDF. |

**Como dividir se houver trabalho simultâneo** — Marcelo mantém o roteiro e revisa as telas. Um responsável técnico integra os pontos que alteram `core.js` na ordem acima. Outro pode cuidar do pacote, caminhos de imagens e bibliotecas. Quem revisa o pitch pode atualizar o texto em paralelo e aguardar as telas aprovadas. Testar cada mudança em sessão descartável antes de juntar as próximas.

### Terça, 15/12 · Alinhar as telas e colher evidências

- [ ] **P1 · R09–R12**. Compartilhar média de aprovação, dados de frequência e filtros entre boletim, fechamento, risco, painel e PDF. Mostrar sugestões antes da validação e preservar a decisão docente.
- [ ] **P1 · R14**. Consolidar o fluxo anual. Confirmar recebimento por outro docente ou indicar na interface que essa etapa é simulada. Reabrir sem herdar confirmação da versão anterior.
- [ ] **P1 · Apresentação**. Rever matriz de acesso, nomes e identificadores na via familiar, textos sobre trimestre, navegação móvel da gestão e instruções de login. Se a gestão continuar larga, restringir a gravação ao computador.
- [ ] **Grupo** registra os critérios antes da primeira sessão na [matriz de hipóteses](../../validacao/01_matriz_hipoteses.md). Aplicar os roteiros com professoras e decisoras disponíveis, registrar dificuldades e decisões. Se a amostra for insuficiente, apresentar resultado parcial ou pendência.

#### Indicadores mínimos para a gestão

| Indicador | Definição proposta | Teste de consistência |
|---|---|---|
| Frequência | Presenças sobre chamadas válidas no recorte, com dias cobertos e regra explícita para atraso e justificativa. | Não calcular quando o denominador for zero. Abrir o detalhe e reconciliar dias e estados. |
| Notas | Alunos abaixo da média configurada por disciplina e período sobre alunos avaliados. Mostrar também quantos ficaram sem nota. | Alterar a média e conferir boletim, painel e PDF. Campo vazio não vira zero. |
| Fechamento | Publicados sobre alunos vinculados no período. Separar pendente, rascunho e publicado. | Publicar um parecer altera o cartão e a lista em uma unidade. Ciência da família é outro indicador. |
| Acompanhamento | Alunos com alerta ativo, quantos tiveram ação registrada e quantos estão em pausa. | Cada filtro devolve o total anunciado. Mostrar data de retorno e manter histórico ao encerrar. |

Comparações entre anos ficam para depois de definir a composição das turmas. Exibir número de alunos em comum e cobertura. Uma diferença de média, isoladamente, não identifica a causa.

### Quarta, 16/12 · Fechar o pacote e decidir a liberação

- [ ] **Marcelo** repete o [teste automatizado](04-testes.md) e os cenários R01–R14 que afetam o roteiro. Conferir a versão na qual a gravação se baseia. Ensaiar sem rede e testar o acesso em outro computador.
- [ ] **Responsável pelo pitch** aplica o [mapa de slides](05-roteiro.md), substitui telas antigas e registra os resultados reais com suas limitações. Verificar também o [checklist anterior](../CHECKLIST_P04.md), que antecede estes commits.
- [ ] **Grupo** escolhe o material final conforme o [guia da FIAP, seção 9](../Guia_FIAP_Entregavel_Parcial_04.pdf). Preparar PPT ou PDF e material de acesso ou visualização. Se houver link, testar sem login prévio. Se persistirem P0, priorizar vídeo ou sequência de telas de fluxos verificados, explicar as simulações e retirar a promessa de navegação irrestrita.
- [ ] **Responsável pelo envio** confere o pacote e registra a entrega no prazo confirmado. Guardar recibo e identificação da versão. Usar 17–18/12 como margem somente se o portal permitir.

## 4. Depois do P04

**P2** — aprofundar histórico por ano e composição das turmas, persistência e permissões reais, avaliação por disciplina com múltiplos professores e a evolução Fundamental II → Ensino Médio. Reavaliar demanda por envio externo, voz, tour interativo, relatórios de tempo e novos módulos administrativos antes de construir. A apresentação de cinco minutos mencionada para 29/01/2027 tem objetivo próprio.

**Limite desta revisão** — a transcrição termina no meio de uma fala. A lista compartilhada pelo grupo e o prazo oficial do portal não estão nos arquivos avaliados. Este plano não altera a versão principal, não publica conteúdo e não substitui testes com usuários reais.
