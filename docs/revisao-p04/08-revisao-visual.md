# e-DUC · Revisão visual, de acessibilidade e de cliques de 15/12/2026

[Abrir o guia](../../prototipo/Guia-e-DUC.html) · [Versão livre](../../prototipo/e-DUC_prototipo.html) · [Changelog](../../CHANGELOG.md) · [Revisão anterior, de 14/12](07-validacao.md)

**Resultado** — Nenhum defeito impedia a demonstração. A revisão encontrou problemas de acabamento visual no celular, de leitura por contraste, de uso pelo teclado e um defeito funcional relevante na Gestão: as confirmações de sucesso e de erro não apareciam. Os itens da primeira tabela foram corrigidos e conferidos. Os da segunda ficaram como estão, com o motivo.

## Como a revisão foi feita

Três frentes independentes sobre o commit `c496943`, todas no Chromium via Playwright, com dados fictícios e sessões descartáveis.

| Frente | Alcance |
|---|---|
| Visual | 27 rotas e o login em 390 × 844 e 1366 × 768, as 12 etapas do guia nos dois tamanhos, modais e estados. Avaliação feita olhando as capturas. |
| Acessibilidade e responsivo | Contraste medido em 84 mil textos, alvos de toque, nomes acessíveis, percurso por Tab, largura em 320, 390 e 1366 px. |
| Clique a clique | 7.690 acionamentos em 8 contas e 2 tamanhos, mais fluxos com conferência do resultado: login, registro, chamada, notas, mural, família, fechamento, dossiê, risco, PDF e guia. |

O teste de cliques não encontrou erro de JavaScript, tela em branco, texto "undefined", link ou imagem quebrados. Todo `data-act` emitido tem tratamento. A verificação automática de padrões visuais apontou 13 itens. Conferidos no contexto, as oito faixas laterais coloridas indicam origem ou gravidade e têm texto equivalente na mesma peça, por isso foram mantidas.

## O que foi corrigido

| Área | Como aparecia | Como ficou |
|---|---|---|
| Confirmações na Gestão | Trocar a média, salvar notas, publicar no mural, acompanhar ou reativar um alerta e publicar um fechamento não mostravam confirmação nem erro. O mesmo ocorria com "Bem-vindo(a)", "Sessão encerrada" e a troca de aluno em todos os perfis. | A mensagem acompanha o redesenho da tela e aparece nos três perfis. |
| Gráficos da Gestão no celular | Eixos e rótulos encolhiam com o gráfico e ficavam com cerca de 6 px. | Em telas estreitas o gráfico é desenhado em área menor, com texto de cerca de 11 px. |
| Indicadores | Em Notas e Fechamento, um rótulo em duas linhas empurrava o valor para baixo dos vizinhos. | Os valores ficam alinhados na base. |
| Topo da família no celular | Selo do perfil e botão de sair encostavam na marca. | Há espaço entre os três em 320, 360 e 390 px. |
| Mural | "Documento" quebrava como "Document/o". O avatar de "Prof.ª Helena Duarte" mostrava "PD". | O rótulo cabe em uma linha. As iniciais ignoram o título e mostram "HD". |
| Login no celular | A seta das contas de demonstração caía para uma linha própria. | Fica à direita do nome. |
| Painel de risco | Números em âmbar com contraste de 2:1. Frequência sem dado aparecia em caixa verde. Busca por "debora" não achava "Débora". | Números no âmbar escuro da paleta. Caixa neutra quando não há chamada. A busca ignora acentos. |
| Cabeçalho da família | O botão de trocar responsável aparecia com a borda e o fundo padrão do navegador. | Segue o estilo dos outros botões do cabeçalho. |
| Abas da Gestão | Ficavam à direita do título em duas páginas e abaixo dele nas outras. | Ficam sempre abaixo do título. |
| Barra inferior | "Registrar" ficava 5 px abaixo dos outros rótulos. Os rótulos inativos tinham contraste de 3:1. | Rótulos na mesma linha e em tom mais escuro. |
| Teclado | "Pular para o conteúdo" levava a outra página. Depois de cada ação o foco voltava ao início da tela. O anel de foco tinha contraste de 1,6:1. | O link leva ao conteúdo da própria tela. O foco volta ao controle acionado. O anel usa o verde escuro da paleta. |
| Contraste | Texto branco sobre âmbar na chamada e no ciclo do fechamento. Cinza claro como cor de texto em chips, etapas e permissões. Estados esmaecidos por opacidade. | Texto escuro sobre âmbar, cinza mais escuro nos textos e estados sem perda de leitura. |
| Toque | Botões P, F, A e J da chamada com 30 × 32 px. | 38 × 40 px a partir de 360 px de largura. Segmentos e abas da Gestão com 40 px de altura no celular. |
| Chamada | Uma observação digitada depois de salvar não marcava alteração e podia ser perdida. | O selo passa a "Alterado" e o botão a "Salvar alterações". |
| Modo teste pela Gestão | "Voltar ao protótipo" e "Abrir registro rápido" levavam a "Acesso restrito". | O retorno leva ao painel da Gestão. O atalho de registro aparece só para a professora. |
| Mural | A foto ampliada continuava aberta sobre outra tela ao usar Voltar do navegador. | Fecha ao trocar de tela. |
| Guia | Botões de avançar e voltar com 32 e 26 px no celular. "Localizar na tela" não aparecia no Dossiê de saída. | 38 e 32 px. O destaque aponta para o cartão do aluno. |
| Peso da página | A marca tinha 2720 × 1530 px e 809 KB. | 584 × 328 px e 35 KB. Cada HTML de arquivo único caiu de 2,2 MB para 1,2 MB. |

## O que ficou como está

| Item | Motivo |
|---|---|
| "Salvar notas" fica ativo mesmo sem alterações | Salvar sem edição preserva os valores e esse comportamento é coberto pelos testes. Desabilitar o botão mudaria o fluxo demonstrado. |
| O rascunho do Mural docente é descartado ao sair da tela | Decisão anterior, para não levar um texto de um público a outro. |
| A ficha do aluno na Gestão empilha três linhas de abas no celular | A alternativa com rolagem lateral escondia duas abas. A Gestão é demonstrada no computador. |
| O guia e a versão livre de arquivo único usam a fonte do sistema | Precisam abrir sem internet. A versão publicada carrega a Inter. |
| Avó de Lucas, com permissão "comunicados", vê notas e fechamento | O campo existe só nos dados de exemplo. Falta o grupo decidir se é regra do produto. |
| Dossiê pode ser marcado como pronto com os campos vazios. Tratativa aceita data futura. Foto acima de 240 KB some ao recarregar | Validações de produto fora do roteiro. Registradas para a próxima etapa. |
| Passagem de turma tem uma única entrada no celular, pelo Fechamento Final | É o caminho usado no roteiro. |
| Rótulos de 10,5 px na barra inferior | Aumentar faz "Fechamento" encostar na borda em 390 px. |
| Links de texto e resumos expansíveis com menos de 24 px de altura | Aumentar a área muda o espaçamento de várias telas. Fica para uma revisão de componentes. |
| Cores fixas fora dos tokens, em especial no módulo de risco | Não há diferença visível para quem usa. Fica para a consolidação do tema. |

## Como reproduzir

```powershell
python prototipo/build_single.py
python prototipo/guia/testar.py
python prototipo/guia/qa/validar.py
python prototipo/guia/qa/alunos.py
python prototipo/guia/qa/layout.py
python prototipo/guia/qa/proporcoes.py
python prototipo/guia/qa/visual.py
```

As medições não substituem o teste em aparelho físico, com leitor de tela, em outros navegadores e com professoras reais. Esses pontos continuam em aberto.
