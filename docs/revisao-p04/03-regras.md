# 03 · Regras do protótipo e testes de consistência

**Versão avaliada** · `9c21ad2` de 13/12/2026. Os números de linha abaixo são relativos a `prototipo/js/`. Os nomes de alunos e docentes são fictícios. Os achados descrevem o estado atual, incluindo problemas herdados dos commits anteriores.

**Método** · Li a especificação, os quatro esquemas de dados e o resumo da reunião de 11/12. Executei os módulos JavaScript originais no Node com armazenamento descartável em memória. Usei as funções de negócio e, onde indicado, os próprios manipuladores de eventos e renderizadores. Esses ensaios verificam o comportamento do código. A apresentação visual no navegador e os testes com usuários exigem verificações próprias.

**Leitura das prioridades** · P0 impede demonstrar com segurança o fluxo afetado. P1 deve ser resolvido antes de ampliar a demonstração. Se faltar tempo, retirar a operação incoerente do percurso e declarar a limitação. P2 orienta a evolução posterior. Começar cada reprodução em uma sessão descartável independente.

## 1. O que já funciona e merece ser preservado

| Fluxo | Base existente | Limite da demonstração |
|---|---|---|
| Registro rápido | No modo simples, tocar no marcador salva. Há desfazer e medição de duração e toques em `views-prof.js:195–251`. | O ditado usa uma frase simulada. Medir as tarefas com docentes antes de afirmar economia de tempo. |
| Histórico e passagem | Perfil individual, linha do tempo e abas de boletim e fechamento em `views-prof.js:356–464`. Dossiê com preparação e recebimento em `core.js:1704–1889`. | A turma seguinte é um cenário de transição. Convém preservar a utilidade pedagógica e simplificar os caminhos duplicados. |
| Família | Há verificação de vínculo na escolha de aluno e na confirmação de ciência. O fechamento em revisão retorna antes de exibir o texto. A via familiar do PDF exige fechamento anual publicado e exclui o bloco de dossiê interno. Ver `core.js:684–714,1340–1379`, `fechamento-comp.js:379–394`, `pdf-export.js:67–76,498–534`. | A simulação local não comprova isolamento de dados em produção. Há falhas de rascunhos e público do mural descritas abaixo. |
| Gestão | Há motivos explícitos de atenção, registro de ação, histórico e silenciamento em `risco.js:133–220,435–531`. | O produto mostra regras de acompanhamento. Não há modelo preditivo, envio externo ou comprovação de redução de evasão. |

## 2. P0 · Corrigir antes de demonstrar o fluxo afetado

### R01 · Rascunhos reaparecem em outra família

**Defeito reproduzido nos renderizadores.** Entrar como Cláudia, selecionar Lucas, escrever um recado fictício no chat e um texto no mural sem enviar. Sair pelo cabeçalho, entrar como Débora e abrir o chat e o mural de Valentina na mesma aba. Os dois textos anteriores reaparecem. Não houve envio automático.

O encerramento de sessão não limpa os estados que pertencem ao usuário. O chat guarda um texto global e o mural usa uma chave por perfil. Ver `app.js:304–322`, `core.js:726–737`, `views-aluno.js:7–21,352,390` e `views-mural.js:7–28,440`.

**Aceite.** Trocar conta ou aluno deixa a composição vazia ou restaura exclusivamente o rascunho daquele par responsável/aluno. Incluir na prova o recado inicial, a data de justificativa, anexos e prévias de mídia. Limpar o estado transitório sem apagar publicações.

### R02 · A regente, a turma e a autoria entram em conflito

**Defeito reproduzido nos renderizadores.** Escolher Patrícia no login rápido. O mural identifica Patrícia e o 4º A. A tela Minha turma identifica Helena e o 4º B. O diário carrega estudantes do 4º A com subtítulo do 4º B. Registro rápido, lote e salvamento de notas usam Helena como autora. O teste do serviço também aceitou reabrir o fechamento de Lucas do 4º B enquanto Patrícia estava conectada.

Ver `views-login.js:51–55`, `core.js:223–231,1190–1216`, `views-prof.js:6,16,244,329,363,398` e `views-notas.js:415–423`. A regra esperada consta em [Fechamento, seção 3](../SCHEMA_FECHAMENTO_BIMESTRAL.md) e [Notas, seção 5](../SCHEMA_NOTAS_BOLETIM.md).

**Aceite.** Derivar nome, identificação e turma da sessão em toda escrita. Patrícia registra somente em sua turma. Uma professora em transição pode consultar o material liberado e confirmar recebimento sem alterar os registros da turma de origem. Se o cenário só comportar uma regente, oferecer apenas Helena até a correção.

### R03 · Mudar o modo de notas pode apagar o período inteiro

**Defeito reproduzido nos manipuladores reais.** No 4º B, Português, 3º bimestre, há 24 notas com média 7,9. Alternar para nota consolidada e salvar substitui as parciais de todos. Voltar a parciais e salvar sem digitar deixa **0 de 24** lançadas. O filtro de busca não limita o lote aos alunos visíveis. Trocar disciplina, modo ou período também reconstrói o rascunho sem aviso.

Ver `views-notas.js:39–58,328–347` e `core.js:2125–2153`. O modo escolhido é aplicado à turma inteira e uma linha vazia exclui o registro anterior.

**Aceite.** Salvar sem editar não altera nada. Editar um único aluno preserva notas, autoria e data dos outros 23. Trocar modo preserva os componentes ou pede confirmação da conversão. Excluir exige ação explícita. Testar zero, 10, vírgula decimal, valor inválido, busca e descarte.

### R04 · O texto publicado muda e a ciência antiga continua válida

**Dois defeitos reproduzidos.** Publicar o 4º bimestre de Lucas sem editar a sugestão. Fazer um registro de aprendizagem com nota fictícia. O renderizador da família acrescenta ao parecer publicado “Registros novos a incorporar” e a nota nova, sem outra publicação. Separadamente, reabrir o 1º bimestre de Lucas, editar e republicar mantém as duas confirmações da versão anterior.

Ver `core.js:1264–1282,1302–1308,1356–1368`, `sintese.js:158–179` e `fechamento-comp.js:396–408`. A sugestão idêntica é armazenada como `null` e regenerada na leitura. As confirmações não distinguem versões. O boletim também usa apenas ano e regime para selecionar a ciência em `views-notas.js:168–173`.

**Aceite.** Publicar congela os textos efetivamente revisados e os talentos aprovados. Novos registros alteram somente a próxima revisão. Cada publicação modificada cria uma versão com ciência pendente e mantém as anteriores consultáveis pela escola. A prévia da família deve indicar quais campos livres serão compartilhados, inclusive observações.

### R05 · A justificativa cria presença de outros estudantes

**Defeito reproduzido no serviço.** No cenário de 03/12, enviar como Cláudia uma justificativa de Lucas para 04/12. O total de dias de Alice passa de 11 para 12 e o novo dia conta como presença. O serviço cria uma chamada salva com um só aluno. Dados ausentes viram presença por padrão. Também é possível sobrescrever uma presença já lançada com uma justificativa.

Ver `views-aluno.js:347–350,377`, `core.js:345–349,367–380,795–805`. O caso afeta frequência, talentos, alertas e PDF.

**Aceite.** Uma comunicação de ausência futura fica como aviso. Uma justificativa só pode tratar uma falta do aluno vinculado em chamada existente, conforme o fluxo de aceite escolhido pela escola. Nenhuma outra frequência se altera. Datas futuras ficam fora dos cálculos.

### R06 · A turma sem chamada recebe 100% e um talento de assiduidade

**Defeito reproduzido no cálculo e rastreado até os consumidores.** Samuel, do 4º A, tem zero dias no risco. O cartão mostra “—”, o modal usa 100% e a consulta usada pelo PDF retorna 11 presenças nos dias do 4º B. Todos os 24 estudantes do 4º A recebem “Assiduidade e Engajamento”. Na outra turma, a frequência de Lucas é a mesma em qualquer bimestre, embora os 11 dias registrados sejam apenas de novembro e dezembro.

Ver `core.js:345–380,1465–1475`, `risco.js:126–127,249–254`, `views-risco.js:51,146–151`, `fechamento-comp.js:358–375,444–461` e `pdf-export.js:135,376–386`.

**Aceite.** Uma única consulta filtra turma, período e registros efetivos. Sem dados, exibir “Sem chamada” e não inferir assiduidade. Informar quantos dias sustentam a porcentagem e evitar descrevê-la como anual se a cobertura for parcial.

### R07 · O fechamento bimestral usa textos e registros trimestrais

**Defeito reproduzido no serviço.** No cenário padrão, as 24 sugestões do 4º B para o 4º bimestre citam trimestre. A seleção de Lucas usa dez registros pedagógicos, três anteriores a 01/10. O cartão da gestão ainda cita o 3º trimestre. Ao selecionar trimestres, o boletim passa a três períodos, enquanto fechamento e PDF continuam oferecendo quatro bimestres.

Ver `data.js:31`, `core.js:290–293,1048–1054,1163–1187,1895–1905`, `sintese.js:10–11,104–106,167–185`, `views-gestao.js:66` e `pdf-export.js:278–285`.

**Aceite.** Para a P04, sugiro fixar o cenário bimestral em todos os perfis e na exportação, inclusive textos prontos. A lista usada na síntese de Lucas deve conter sete registros no intervalo inicial do 4º bimestre. Testar mudança de período e fronteiras das datas. Preservar o histórico de outros anos no perfil longitudinal.

## 3. P1 · Ajustes de consistência e provas de aceite

| ID | Evidência e impacto | Ajuste e teste |
|---|---|---|
| R08 · Mural | Cláudia seleciona Mariana, 4º A. A consulta devolve `post_1` do 4º B e o aviso escolar. Os privados continuam limitados à aluna. `core.js:905–926`, `views-mural.js:509–516,534`. O [esquema](../SCHEMA_MURAL_POSTS.md) também trata todo `ALL` como público geral, em conflito com a tela. | Filtrar comunicados pela turma do aluno ativo ou pela escola. Lucas e Mariana devem compartilhar o aviso escolar, mas não avisos exclusivos de turma. Definir se “individual” é por estudante ou por um responsável específico. Hoje é por estudante. |
| R09 · Média mínima | Mudar de 6 para 7 faz risco e boletim discordarem em **17 de 48** alunos. Para Samuel são 3 disciplinas abaixo no risco e 6 no boletim. O retorno contém `config`, mas fechamento, PDF e risco consultam `cfg` e adotam 6. Ver `core.js:2020–2028`, `risco.js:256–266`, `fechamento-comp.js:70–77`, `pdf-export.js:274–286`. | Reutilizar `boletimAluno().disciplinasAbaixo` e `config.mediaAprovacao`. Verificar igualdade para os 48 alunos nos quatro cortes oferecidos pela gestão. |
| R10 · Talentos | As cinco sugestões iniciais de Lucas já vêm marcadas como validadas. Reanalisar pode restaurar uma sugestão rejeitada. O mural grava `texto` e a análise lê `content`. A busca por palavras em pareceres inclui rascunhos. Ver `core.js:992–1003,1407–1419,1478–1497,1676–1678`, `fechamento-comp.js:130–159`, `pdf-export.js:132–133`. | Iniciar sugestões como pendentes. Exibir a evidência, permitir decisão docente identificada, preservar recusas e exigir nova publicação para atualizar família e PDF. Não classificar participação familiar como talento do estudante. |
| R11 · Painel da gestão | A escola mostra 12 turmas e 266 alunos, incluindo 39 de dois sextos anos. Risco usa 48 alunos e só 24 têm chamada. O painel conta 17 fechamentos no 4º A e o serviço encontra 1 no 4º bimestre. Ver `data.js:43–48`, `views-gestao.js:27–40,58–66,78–86`, `risco.js:393–400`. | Mostrar um recorte comparável do Fundamental I. Calcular as duas turmas demonstráveis e rotular a cobertura de cada indicador. Conferir que publicar no 4º A atualiza numerador e detalhe juntos. |
| R12 · Acompanhamento | Silenciar Samuel e confirmar a ciência do 3º bimestre por uma das pessoas vinculadas normaliza o risco. O total “Todos em alerta” ainda soma o silêncio, resultando em 6 para 5 casos. Há também definições diferentes de acompanhamento em `risco.js:375–390,419–431` e `views-risco.js:217–232,280`. | Calcular contagens e listas com o mesmo filtro. Separar risco, ação registrada e pausa do alerta. Testar normalização, reativação e nova ocorrência. A data fixa em `data.js:8` exige simular avanço para testar expiração. |
| R13 · Restaurar dados | Após restaurar estado e limpar a interface, trocar para 4º bimestre no diário deixa a renderização no 3º. Os eventos retêm referência ao objeto anterior. Ver `app.js:312–324` e `views-notas.js:325–333,391–392,415–420,437–443`. | Obter o estado atual a cada evento. Repetir restaurar, login, troca de período, digitação, salvamento e releitura. Até corrigir, recarregar a aba após restaurar. |
| R14 · Passagem | A rota antiga de recebimento lê diretamente os dados iniciais. O novo dossiê prioriza o fechamento final. Editar o resumo em gestão e abrir o mesmo aluno pela rota antiga pode exibir a versão original. Ver `views-prof.js:490,534–568,601`, `app.js:18–20`, `core.js:1704–1736,1770–1789`. | Usar uma fonte por aluno e ano. Direcionar atalhos antigos ao dossiê canônico. Conferir conteúdo, autoria, leitura e reabertura em cada caminho. |

## 4. P2 · Decisões que delimitam o produto

1. **Fechamento da turma.** Preservar o parecer individual dentro do perfil. Acrescentar ao painel uma visão de turma por período com quantidade de alunos, cobertura de notas, frequência conhecida, publicações e pendências. Evitar comparar turmas com denominadores ocultos ou atribuir causalidade à professora.
2. **Ano letivo.** O [esquema de fechamento](../SCHEMA_FECHAMENTO_BIMESTRAL.md) prevê aluno, ano e período. O armazenamento atual indexa aluno e bimestre em `core.js:1112–1146`. Para continuar em 2027, incluir ano também na identificação de notas e ciências e testar que o mesmo período não sobrescreve 2026.
3. **Família e gestão.** O aviso de falta no portal já encaminha à justificativa em `views-aluno.js:221–228`. A ação da gestão em `risco.js:435–488` registra uma tratativa local. Decidir se a família deve receber mensagem, quem confirma o contato e quando uma pendência encerra. Não prometer notificações enviadas.
4. **Dados e permissões.** Atualizar a matriz na tela de privacidade em `views-gestao.js:268–285`. Ela descreve gestão como leitora da devolutiva, enquanto `views-gestao.js:215–220` permite edição. O PDF escolar inclui cuidados internos. Marcar claramente as duas vias, registrar acesso e demonstrar com dados fictícios. Os [esquemas de referência](../SCHEMA_PERFIL_ALUNO.md) e a sessão local não constituem um serviço autenticado de produção.

## 5. Verificação mínima antes de gravar

- [ ] Em uma cópia limpa, entrar como Helena, registrar uma observação de Lucas e localizar o item na linha do tempo. Confirmar que não alterou um texto já entregue.
- [ ] Conferir período, boletim, evidências, talentos revisados e prévia da família. Um texto de rascunho exclusivo da escola deve permanecer invisível no portal e na via familiar.
- [ ] Publicar, alternar para Cláudia, confirmar a ciência e retornar à gestão. Verificar a mesma versão sem recados de outra conta.
- [ ] Demonstrar um caso de frequência com dados do 4º B, uma ação, o histórico e a nova contagem. Conferir em paralelo a ausência de frequência no 4º A.
- [ ] Repetir em nova aba após restauração e recarga. Guardar evidências dos resultados reais separadamente dos dados de demonstração.
