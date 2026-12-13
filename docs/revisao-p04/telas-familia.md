# Família · revisão visual e funcional por tela

[Plano do P04](README.md) · [Cópia de ensaio avaliada](historico/e-DUC-ensaio.html)

**Decisão para a apresentação** — manter o fluxo Cláudia → Lucas → Fechamento → 3º bimestre → confirmar ciência. Ele demonstra que uma pessoa vinculada recebeu a devolutiva. Ricardo, pai do mesmo aluno, continua com sua própria leitura pendente. Para mostrar um PDF anual já liberado, usar Débora e Valentina em um segundo exemplo. O fechamento anual de Lucas está pendente na base inicial.

Esta análise se refere à **cópia de ensaio de 6559a30**, anterior ao novo guia. Testei as seis telas do portal, o login unificado e a seleção de aluno em Chromium, com Python e Playwright em sessões descartáveis, rede do navegador desligada e dados fictícios. Inspecionei visualmente as oito telas a 390 × 844, o fechamento a 1366 × 768 e os estados de boletim, ciência, exportação e justificativa. Também medi elementos do fechamento entre 320 e 1280 px de largura. Os resultados descrevem esta simulação local. Não cobrem dispositivos físicos, leitores de tela, outros navegadores ou uso simultâneo em dispositivos diferentes.

## 1. Fluxos para o índice e instruções de clique

Cada item deve abrir a tela com a conta e o estudante identificados. No celular, manter os atalhos junto da ação. No computador, o índice deve continuar disponível quando a área de conteúdo rolar. Um clique de orientação pode localizar a ação. O visitante deve escolher se deseja confirmar uma leitura, registrar uma justificativa ou publicar um conteúdo.

| Tela e caminho | O que experimentei | O que mostrar ou ajustar |
|---|---|---|
| **1. Acesso** · Aluno → Acesso rápido → Cláudia Ferreira | Alternei os três perfis. Testei envio sem identificação, mostrar e ocultar senha, acesso manual com a conta fictícia da tela e Enter, acesso rápido e a opção Lembrar. Ao recarregar, a sessão marcada manteve a aluna escolhida. Sem marcação, voltou ao login. | Usar “Família / responsáveis” no índice. O nome “Aluno” parece um acesso do estudante. Em 390 × 844, a primeira conta de demonstração só aparece parcialmente antes de rolar. Levar o destaque até as contas de exemplo. |
| **2. Escolha do aluno** · Cláudia → Lucas ou Mariana | Cancelei a escolha, voltei e selecionei os dois em sessões de teste. Cláudia é mãe de Lucas e tia de Mariana. Ricardo acessa Lucas diretamente. Débora acessa Valentina diretamente. O botão Trocar volta ao login. | Distinguir “Trocar aluno” de “Trocar responsável”. Só oferecer o passo de escolher aluno quando houver mais de um vínculo. Preservar o nome e o parentesco no cabeçalho compacto. |
| **3. Início** · `#/portal` | O resumo de Lucas apresenta 91% de frequência, um comunicado novo e uma pendência de fechamento. Testei mensagem vazia, envio rápido, localização da mensagem no chat e troca de aluno e de conta. | Separar os atalhos “Ler comunicado”, “Consultar boletim” e “Ler devolutiva”. A frequência do 4º B fica em Ver detalhes e não tem aba própria. Há rascunho compartilhado entre contextos, detalhado em F1. |
| **4. Mural** · `#/portal/mural` | No mural de Lucas, filtros mostram quatro postagens, duas públicas e duas privadas. São duas com fotos, uma com vídeo e duas com documentos. Testei ampliação, download de imagem, fechar, Escape, exclusão de anexo antes de publicar, tentativa vazia, publicação privada, alternância de vínculo, anexos e recarga. | Começar no filtro “Privado (Lucas)” e mostrar a audiência antes da postagem. Evitar demonstrar o vídeo e os documentos pré-carregados na cópia avaliada. Ver F2 e F3. |
| **5. Notas** · `#/portal/notas` → Ver notas parciais | Conferi média 8,0 e nove disciplinas de Lucas. Expandi parciais e confirmei a ciência do boletim como Cláudia. Mariana tem uma disciplina abaixo da média e sua confirmação continuou pendente. | Explicar que ciência do boletim e ciência do fechamento são independentes. A tabela a 390 px precisou de mais 134 px de rolagem interna. Indicar “Deslize para ver média e situação” ou oferecer detalhes por disciplina. |
| **6. Chat** · `#/portal/chat` | Passei pelos quatro filtros, inclusive o vazio de justificativas, confirmei a leitura de um comunicado, enviei mensagem e alternei para justificativa. A mensagem rápida do início aparece no histórico. | Explicar assinatura automática e aluno ativo. A faixa de filtros ultrapassa o espaço disponível em 69 px no celular estudado. Exibir a última opção por quebra de linha ou rolagem indicada. |
| **7. Frequência** · Início → Ver detalhes → `#/portal/frequencia` | Débora vê seis presenças, cinco faltas e 55% para Valentina. O atalho de 02/12 abriu o chat com essa data. Após justificar, o histórico mostrou quatro faltas e uma justificada. A porcentagem ficou em 55%. Mariana, do 4º A, tem aviso de ausência de chamada ao acessar a rota diretamente. | Levar o usuário ao campo de justificativa quando vier da frequência. O teste abriu o chat no topo, com a data a cerca de 715 px. No 4º A, usar aviso à escola, sem alegar atualização automática. |
| **8. Fechamento** · `#/portal/fechamento` → 3º Bimestre | Abri os cinco períodos de Lucas. Primeiro e segundo já tinham ciência de Cláudia, terceiro aguardava leitura, quarto estava em preparo e final pendente. Confirmei o terceiro e verifiquei que Ricardo ainda podia confirmar por si. | O terceiro pode abrir selecionado. Se já confirmado, mostrar o comprovante em vez de pedir outro clique. Preservar o texto do parecer antes do botão. Evitar apresentar frequência anual como métrica específica de cada bimestre. |
| **8a. PDF familiar** · Débora → Valentina → Fechamento → Fechamento Final | Baixei e li um PDF de três páginas identificado como via da família. O final já tinha ciência, com leituras pendentes nos quatro bimestres. | Oferecer a etapa somente quando a versão anual estiver publicada. O PDF do fechamento foi gerado corretamente. Os documentos simulados do mural têm outro comportamento. |

## 2. Problemas observados e critérios de aceite

### F1 · Prioridade máxima · material de uma pessoa reaparece em outra conta

1. Entrar como Cláudia e escolher Lucas. Escrever um rascunho no início, outro no chat e outro no mural. Anexar arquivos fictícios no mural e sair sem enviar.
2. Entrar como Débora na mesma aba. O campo inicial reteve o rascunho. O recado de Lucas apareceu como justificativa de Valentina ao tocar a falta de 02/12. O mural manteve o texto e três anexos. A troca de Lucas por Mariana também manteve texto do início e do chat.
3. Corrigir a separação dos rascunhos pela combinação de responsável, aluno, canal e tipo de mensagem. Limpar seleções temporárias ao encerrar a sessão, com aviso de descarte antes da troca quando necessário. Ver `views-aluno.js` em `portalUI`, `portalSelAluno`, `compTipo` e `irJustificar`, além de `views-mural.js` em `muralUI.drafts`.

**Aceite** — repetir o percurso com Trocar, Sair e mudança de aluno. Texto, data e anexos de uma pessoa não devem surgir em outro contexto. Uma justificativa deve começar com a data da falta escolhida e conteúdo próprio.

### F2 · Prioridade máxima · alcance do mural

Ao trocar Lucas do 4º B por Mariana do 4º A, o mural de Mariana manteve a publicação marcada “Público (Turma 4º B)”. Já a postagem privada que criei para Lucas ficou ausente para Mariana e visível para Ricardo após recarregar, conforme o vínculo esperado. O problema da postagem pública é diferente da persistência dos rascunhos.

**Aceite** — aplicar turma do aluno ativo também no filtro de posts públicos em `core.js` e nas chamadas de `postsVisiveis` do início e do mural. Ambos recebem o aviso da escola. Só a turma correspondente recebe o aviso da classe. Lista, contagem e destinatários devem concordar.

### F3 · Corrigir antes de usar anexos na gravação

- Os downloads dos três PDFs de exemplo e do DOCX de Mariana continham texto simples com extensões de outros formatos. Conferi os bytes dos arquivos em `data.js`, anexos 3, 5, 7 e 8. Gerar arquivos válidos ou rotular os exemplos como texto.
- O vídeo nativo aponta para `media/oficina_fracoes_4b.mp4`, ausente ao lado do HTML de ensaio. O navegador registrou erro de mídia. Ao anexar manualmente o mesmo arquivo presente na pasta do projeto, o reprodutor carregou os quatro segundos. Incorporar a mídia ao pacote ou explicitar a ausência.
- Imagem PNG, PDF e DOCX de ensaio puderam ser anexados. Baixei o PDF e o DOCX com seus formatos válidos. Um TXT de 250 mil bytes apareceu como indisponível após recarregar. A função `processarUpload` em `views-mural.js` só persiste o conteúdo até 240 mil bytes. Avisar antes da publicação quando um arquivo durar apenas pela sessão.
- A foto abriu e o botão Fechar funcionou. Escape não fechou o diálogo. O foco ficou no corpo da página ao abrir. Direcionar o foco ao modal, oferecer Escape e devolver o foco à foto ao fechar.

### F4 · Coerência entre período e dados

- Mariana tem o 4º bimestre publicado com um parecer que começa por “No 3º trimestre”. Lucas exibe 91% em todos os períodos consultados, apesar das chamadas de exemplo de novembro e dezembro. Calcular por intervalo e deixar claro quando há apenas informação agregada.
- “Histórico da semana” exibe 11 datas de 12/11 a 02/12. Trocar o título por “Últimas chamadas” ou filtrar a semana. No cenário de 03/12, uma justificativa em 04/12 foi aceita e reduziu os 55% de Valentina para 50%. Diferenciar aviso antecipado de justificativa de uma falta existente. No 4º A houve mensagem de chamada atualizada mesmo com a indicação de que não há chamada disponível para a turma.
- Ricardo vê uma leitura antiga no boletim e o botão de confirmação continua disponível. O dado inicial corresponde ao terceiro bimestre e o botão se refere ao boletim todo. Mostrar o escopo ao lado de cada ciência para resolver a ambiguidade.

### F5 · Espaço útil e estados do guia

A 1366 × 768, a área rolável do aparelho tinha 440 px de altura. O seletor bimestral aparecia cerca de 362 px abaixo do início dessa área. A confirmação de leitura estava a aproximadamente 1828 px do topo da janela antes da rolagem. Em troca rápida de aluno, mensagens de sucesso se empilharam sobre a próxima ação.

**Aceite** — reduzir o cartão de identificação repetido a nome, turma e vínculo, com seletor acessível. Na orientação, rolar a área ativa até o controle. Manter no máximo um aviso temporário, fora da área de ação. No modo Família, ocultar ou explicar o link de rodapé “modo teste”, que devolveu o usuário ao portal com aviso de acesso restrito.

## 3. Verificação antes de gravar

- [ ] Confirmar que o guia identifica conta, estudante e turma corretos após as trocas e ao voltar.
- [ ] Repetir F1 e F2 com dados fictícios. Não demonstrar troca entre famílias com rascunhos na versão avaliada.
- [ ] Conferir que um único clique no índice localiza a ação sem publicar, confirmar leitura ou alterar chamada.
- [ ] Validar a demonstração com Lucas e o cenário de PDF já publicado com Valentina em sessões separadas.
- [ ] Se forem usados anexos, testar o arquivo final sem rede e abrir cada documento baixado no leitor correspondente.
