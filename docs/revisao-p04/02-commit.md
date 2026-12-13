# 02 · O que mudou no protótipo em 13/12/2026

O commit [6559a30](https://github.com/jsouzabr/e-duc/commit/6559a3053b8b5a6e543f8f2fcc96b84a7b5e09f6), de **jsouzabr**, às 12h50 de Brasília, transforma o fechamento único em quatro bimestres e um fechamento anual. A equipe já pode demonstrar a passagem de ano, a revisão de talentos e a triagem de faltas. Para apresentar à banca, o ponto mais importante é garantir que os três perfis contem a mesma história sobre o mesmo aluno e período.

## 1. Escopo verificado

Comparação direta com o pai [8854906](https://github.com/jsouzabr/e-duc/commit/8854906) de 12/12. Há **19 arquivos, 5 novos, 14 modificados e nenhum excluído**. O Git contabiliza 8.310 linhas adicionadas e 547 removidas. Descontando a cópia gerada em HTML, são 4.261 adições e 249 remoções em 18 arquivos.

O portal, a presença e o mural já existiam. O login, as telas de notas, o componente inicial de fechamento, a identidade visual e o esquema do boletim já estavam na versão de 12/12. A retirada dos três arquivos de construção do pitch também ocorreu em 12/12. O commit de 13/12 não alterou os slides, o roteiro de validação, o README, a publicação pelo GitHub Actions ou os testes automatizados.

## 2. Inventário completo

Os caminhos partem da raiz do repositório. Nas seções seguintes, os nomes de JavaScript remetem a `prototipo/js/`. As linhas referem-se à versão `6559a30`.

| Arquivo | Estado | + / − | Mudança observável |
|---|---|---:|---|
| `bun.lock` | Novo | 199 / 0 | Registra a resolução da árvore de dependências, incluindo Express 4.22.3, jsPDF 4.2.1 e AutoTable 5.0.9. |
| `docs/SCHEMA_FECHAMENTO_BIMESTRAL.md` | Novo | 60 / 0 | Propõe tabelas PostgreSQL para fechamento e ciência por responsável, chave por aluno, ano e período, e permissões por perfil. |
| `package.json` | Alterado | 3 / 1 | Adiciona `jspdf` e `jspdf-autotable`. Mantém os comandos de verificação limitados ao servidor. |
| `prototipo/build_single.py` | Alterado | 1 / 1 | Restringe a incorporação de scripts a caminhos iniciados por `js/`. |
| `prototipo/css/styles.css` | Alterado | 502 / 11 | Reorganiza abas, cartões, seletor de período, indicadores, barra de PDF, talentos, etapas da transição, alertas e modais. Inclui ajustes para telas menores. |
| `prototipo/e-DUC_prototipo.html` | Alterado | 4.049 / 298 | Consolida os novos fontes. Mantém referências externas para bibliotecas, imagem e fontes. |
| `prototipo/index.html` | Alterado | 5 / 0 | Carrega as duas bibliotecas, o cálculo de risco, o exportador e a tela de gestão de risco. |
| `prototipo/js/app.js` | Alterado | 8 / 9 | Adiciona rota de risco e limpeza da tela, muda a aba docente de Passagem para Mural, ajusta atalhos e conta ciências pendentes. |
| `prototipo/js/core.js` | Alterado | 780 / 60 | Adiciona ícones, estado e migração, filtros e autoria do mural, períodos, sugestões, ciência, talentos e ciclo do dossiê. |
| `prototipo/js/data.js` | Alterado | 249 / 18 | Cria histórico bimestral fictício, amplia chamadas, adiciona quatro responsáveis e vínculos e inclui parâmetros e histórico de ações de risco. |
| `prototipo/js/fechamento-comp.js` | Alterado | 659 / 89 | Compartilha entre perfis o seletor e as métricas por período. Inclui observações, talentos, dossiê, exportação e ações de edição e ciência. |
| `prototipo/js/pdf-export.js` | Novo | 672 / 0 | Gera o PDF anual em A4, seleciona conteúdo por perfil, compõe tabelas, pagina, registra a emissão e inicia o download. |
| `prototipo/js/risco.js` | Novo | 591 / 0 | Calcula prioridade, reúne contatos, agrega indicadores, armazena ações, permite silenciar e reativar alertas e gera avisos docentes. |
| `prototipo/js/views-aluno.js` | Alterado | 14 / 11 | Mostra quantos períodos foram publicados e quais aguardam ciência do responsável ativo. Atualiza o texto de ajuda. |
| `prototipo/js/views-gestao.js` | Alterado | 28 / 6 | Adiciona aba e indicador de risco, substitui cartão de atenção, exibe alerta individual e usa o nome da sessão no fechamento. |
| `prototipo/js/views-mural.js` | Alterado | 55 / 25 | Ajusta seleção, opção pública, filtros, autoria, rótulos, aba e retorno conforme o contexto da turma docente. |
| `prototipo/js/views-prof.js` | Alterado | 27 / 18 | Mostra risco na chamada e no perfil, reorganiza abas, retira o botão duplicado de fechamento, usa a autoria da sessão e ajusta o retorno e a ajuda. |
| `prototipo/js/views-risco.js` | Novo | 402 / 0 | Cria painel com filtros, pesquisa, lista priorizada, contatos, histórico, registro de ações e configuração dos critérios. |
| `server.js` | Alterado | 6 / 0 | Serve dois arquivos de `node_modules` em `/vendor/` para uso no navegador. |

## 3. O que reaproveitar por fluxo

### Professora → fechamento → família

- `core.js:1049–1379` separa 1º a 4º bimestre e `FINAL`, adota o 4º como período padrão, mantém chamadas antigas e registra rascunho, publicação, reabertura e ciência individual. A síntese do 4º usa o gerador anterior. Para os demais períodos há textos predefinidos, com média no anual quando disponível. Revisar esses textos antes de apresentar um parecer como evidência individual.
- `fechamento-comp.js:20–129,354–558,559–831` reúne seleção, notas, frequência, edição, gravação durante digitação, publicação e ciência. O portal oculta o texto do rascunho e prioriza a leitura pendente. `views-aluno.js:247–259` e `app.js:124–142` exibem a contagem.
- Exemplo em **base nova** de demonstração, com a data fictícia de 03/12/2026. Lucas tem os três primeiros bimestres publicados, o 4º em revisão e o anual pendente. Para Cláudia, o 3º aguarda ciência. Valentina tem o anual publicado. Ver `data.js:421–574`.

### Professora → talentos → próximo docente

- `core.js:1382–1679` sugere até cinco talentos por regras de notas, evolução, assiduidade, palavras-chave, pareceres e interações. A equipe pode editar, validar, acrescentar, excluir ou recalcular. O recálculo preserva itens manuais e substitui os automáticos, inclusive os que foram editados. `fechamento-comp.js:130–227,725–805` reúne os controles.
- `core.js:1681–1887` recupera rascunhos e leituras antigos, combina estratégias, trajetória, pendências e cuidados, salva, consolida, recebe e reabre. O fluxo fica no fechamento anual em `fechamento-comp.js:229–315,468–476`. As antigas rotas de passagem permanecem em `app.js:16–20` e `views-prof.js:490–624`. Os dois caminhos ainda precisam concordar.

### Gestão → alerta → acompanhamento

- `risco.js:6–244` aplica regras configuráveis. Por padrão, três faltas seguidas, frequência abaixo de 75% com pelo menos três registros ou cinco faltas em 30 dias levam ao nível crítico. Duas faltas seguidas, três na semana, frequência entre 75% e 84% com pelo menos três registros, ou duas disciplinas abaixo da média combinadas com duas ausências de ciência podem gerar atenção. O nível crítico prevalece. Esses limites descrevem a simulação. A eficácia para prever evasão precisa ser investigada.
- `risco.js:245–434` calcula os sinais e ordena casos das duas turmas detalhadas. `risco.js:435–571` registra tentativas de contato ou encaminhamentos, permite silenciar por prazo configurável de sete dias por padrão e reativar. A data do protótipo é fixa em `data.js:8`.
- `views-risco.js:38–124,126–207,209–402` apresenta parâmetros, explicações, cartões, busca e histórico em `#/gestao/risco`. `views-gestao.js:9–19,64–65,183–190` e `views-prof.js:367–369,736–740` propagam os alertas. O painel antigo de atenção pedagógica ainda usa outros critérios em `views-gestao.js:90`.

### Exportação anual e publicação

- `pdf-export.js:67–136,188–656` monta identificação, boletim, frequência, talentos, pareceres, devolutiva, auditoria e assinaturas. Para o responsável, verifica o aluno ativo, o vínculo e a publicação anual. Filtra bimestres em rascunho e exclui o bloco interno de transição e saúde. Para a escola, aceita o perfil docente ou gestão inclusive antes da publicação. O PDF escolar pode conter cuidados de saúde. Usar apenas os exemplos fictícios.
- `server.js:15–20` publica as bibliotecas que `index.html:26–27` pede em dois caminhos absolutos. O gerador de arquivo único só incorpora o CSS local e os 16 scripts de `js/`. Reproduzi o build em memória, com a escrita interceptada. O resultado coincide integralmente com o HTML versionado após normalizar quebras de linha. **A divergência está no ambiente de execução.** As bibliotecas continuam externas em `e-DUC_prototipo.html:1831–1832`, assim como o ícone e a marca em `10,11463`.
- `.github/workflows/pages.yml:31–34` copia HTML, CSS e scripts locais, sem os diretórios de bibliotecas e imagens. Para Pages, empacotar as dependências e usar caminhos relativos compatíveis com `/e-duc/`. Para arquivo único, incorporar os recursos necessários ou retirar a promessa de uso totalmente desconectado. Regenerar a partir dos fontes e testar o canal efetivamente entregue.

## 4. Achados e testes de aceite

Os ensaios de lógica usaram Node em memória, com os dados fictícios dos dois commits e armazenamento isolado. Cada linha distingue o efeito reproduzido da leitura do código. **P0** indica risco de exposição, erro relevante ou bloqueio do roteiro. **P1** indica incoerência a corrigir antes de ampliar os testes. **P2** indica refinamento ou trabalho posterior.

| Prioridade | Evidência | Ajuste e resultado esperado |
|---|---|---|
| P0 | **Reproduzido.** Na consulta de uma família com Mariana ativa, do 4º A, apareceu uma publicação coletiva do 4º B. `core.js:900–928` permite qualquer `ALL` sem filtro de turma. O mural docente envia turma, o portal em `views-mural.js:511` não. | Centralizar o recorte no serviço. Alternar A e B com o mesmo responsável e também com um vínculo único. Cada aluno vê os avisos da escola, os de sua turma e seus posts individuais. |
| P0 | **Código.** O mural e as notas usam a turma da sessão. A lista e a condição de edição em `views-prof.js:6,16,363,398,684` ainda fixam 4º B. `core.js:1190–1217` e `pdf-export.js:67–75` usam o perfil informado sem restringir a turma docente. | Derivar a turma da sessão em lista, registro, chamada, edição e PDF. Com cada professora, verificar leitura e edição do aluno certo. Separar a permissão específica de receber o dossiê. |
| P0 | **Reproduzido.** Abrir o estado inicial de 12/12 na versão nova resulta em 10 mapas de fechamento, três chamadas e quatro alertas ativos. Em instalação nova são 48 mapas, 11 chamadas e seis alertas. Na migração, os cinco períodos de Lucas ficam pendentes. `core.js:140–208` mantém a versão 3 e migra só chaves existentes. | Preparar ambiente isolado para a demonstração. Versionar a migração, preservar dados digitados e conferir o tratamento do antigo 3º trimestre, hoje atribuído ao 4º bimestre. Testar base nova, base anterior editada e segunda abertura. Evitar apagar dados locais para corrigir a diferença. |
| P0 | **Reproduzido.** Sem jsPDF, o exportador devolve erro de biblioteca ausente em `pdf-export.js:106–111`. O pacote estático não fornece os arquivos acima. | Testar no endereço real e sem conexão se o HTML autônomo for entregue. Conferir tabela de notas, marca, paginação, acentos e conteúdo em dois PDFs, escola e família. |
| P0 | **Reproduzido.** Para Mariana, o risco lê zero dias. A consulta de presença usada pelo PDF lê 11 presenças e 100%, e gera um talento de assiduidade. `core.js:345–348,367–380,1466–1473` trata registro ausente como presença. `risco.js:245–255` só usa chamada do 4º B. Ver também `pdf-export.js:135,379–386`. | Separar ausência de dados de presença confirmada. Sem chamada da turma, exibir “sem dados”, omitir o talento e evitar classificar como frequência regular. Recortar por período e turma em todos os canais. |
| P1 | **Reproduzido.** Reabrir e republicar o 1º bimestre de Lucas com outra síntese preservou duas ciências. Cláudia continuou com apenas o 3º pendente. `core.js:1253–1379`. | Gravar a versão publicada com os textos efetivos e relacionar a ciência a essa versão. Após revisão material, solicitar nova leitura, preservar a anterior para consulta e bloquear duplicação na mesma versão. |
| P1 | **Reproduzido.** A mesma docente consolidou e recebeu o dossiê. Após reabertura, o estado voltou à preparação, mas o recebedor anterior e a marca de lido permaneceram. `core.js:1800–1887` e `fechamento-comp.js:229–237`. | Definir quem pode confirmar, separar remetente e destinatário, preservar histórico e reiniciar o recebimento da nova versão. Conferir tanto na rota antiga quanto no fechamento anual. |
| P1 | **Reproduzido.** Cinco talentos de Lucas chegam validados automaticamente. `core.js:1400–1420,1480–1500,1668–1679` lê `p.content` embora as publicações usem `texto` em `core.js:993–1003`. Inclui texto de bimestres em elaboração. | Começar como sugestão, exigir revisão explícita, mostrar origem verificável e preservar edições ao recalcular. Somente itens aprovados na versão publicada devem aparecer no portal e PDF da família. |
| P1 | **Reproduzido.** Ao simular média de aprovação 8 em vez de 6, Mariana passou de uma para seis disciplinas abaixo da média no boletim. O risco continuou em uma. `core.js:2019–2027` entrega `config`. `risco.js:257–265`, `fechamento-comp.js:70–75` e `pdf-export.js:274` procuram `cfg`. | Reutilizar a configuração e o total calculado pelo boletim. Validar médias 6 e 8 e limites exatos nas três saídas. |
| P1 | **Código e contagem.** O painel soma 266 alunos em 12 turmas. A triagem considera 48, dos quais apenas 24 têm chamada. O 4º A traz 17 fechamentos no agregado e um publicado no 4º bimestre dos registros individuais. Há rótulos de 3º trimestre e frequência semanal calculada sobre todas as chamadas. `data.js:43`, `views-gestao.js:28–40,60–66,116–117`, `core.js:382–388` e `risco.js:393–419`. | Identificar denominadores e períodos nos cartões, calcular ambas as turmas detalhadas pela mesma fonte e separar dados ilustrativos. Um novo fechamento ou chamada deve refletir no indicador correto. |
| P1 | **Código.** `pdf-export.js:220–222,552–568` lista outros responsáveis e inclui identificadores pessoais na auditoria anual. `fechamento-comp.js:400` dá uma garantia ampla sobre saúde, mas os textos livres continuam editáveis. | Restringir a versão familiar à informação necessária ao destinatário. Revisar textos antes de publicar. Testar duas famílias fictícias e duas versões do PDF, com uma marca de teste apenas no campo interno. |
| P2 | **Código.** `docs/SCHEMA_FECHAMENTO_BIMESTRAL.md:12–50` propõe ano e dois estados. `core.js:1049–1097` fixa 2026, usa só aluno e período e admite também `PENDING`. O servidor entrega arquivos. | Explicitar a simulação local no roteiro. Se houver evolução para produto, alinhar estados, ano letivo, perfis, persistência e auditoria no serviço antes de operar com dados reais. |

## 5. Como conferir novamente

1. Conferir o recorte e os totais com `git diff --name-status 8854906 6559a30`, `git diff --numstat 8854906 6559a30` e `git diff --shortstat 8854906 6559a30 -- . ':!prototipo/e-DUC_prototipo.html'`.
2. Rodar `git diff --check 8854906 6559a30` e `node --check` em `server.js` e em cada um dos 16 arquivos de `prototipo/js/`. Todos passaram nesta revisão. Os scripts `build` e `lint` sozinhos verificam apenas o servidor.
3. Comparar em ambiente isolado o estado inicial do commit anterior com o novo. Para reproduzir a migração, carregar `data.js` e `core.js` anteriores, chamar `EDUC.store.load()` e guardar a serialização de `EDUC.store.state`. Carregá-la como valor de `educ_prototipo_v1` na nova versão. Conferir os totais da tabela antes de interagir.
4. Separar os ensaios de lógica da validação com pessoas. O funcionamento técnico de um alerta ou download não demonstra por si só utilidade pedagógica. Os achados desta seção vêm de código e dados fictícios.
