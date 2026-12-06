# e-DUC · Roteiro de fala do pitch (Entregável Parcial 04)

> Pitch de **cerca de 9 a 10 minutos**, com **demonstração ao vivo de 2 min 30 s** no meio (slides 5 a 7). Versão de **7 minutos**: pular o slide 8, encurtar a demonstração para 1 min 30 s (só registro, dossiê e painel) e dizer o slide 13 em uma frase.
> O mesmo texto, resumido, está nas notas do apresentador de cada slide do arquivo `e-DUC_Entregavel_Parcial_04_Pitch.pptx`.
> Os slides 18 a 29 (apêndice) não são apresentados: servem para as perguntas da banca.

**Antes de começar**
- Abrir `prototipo/e-DUC_prototipo.html` no computador, em tela cheia, numa aba separada, e clicar em **Restaurar dados**.
- Deixar o deck aberto no slide 1. Combinar quem fala cada bloco e quem conduz a demonstração.
- Regra para a fala: só usar números e citações que estão nos slides. Citações das entrevistas: "conversa de corredor" e "não tem nada formal". Não citar nomes das entrevistadas, só o papel (professora, diretora).

---

## Slide 1 · Capa (0:15, acumulado 0:15)
"Somos o grupo do e-DUC: Douglas, Juan e Marcelo, com orientação da professora Camila Telles. Em vez de começar pelo produto, vamos começar por uma coisa que as professoras que entrevistamos descreveram e que acontece todo começo de ano: a escola esquece o que sabia sobre cada aluno."

## Slide 2 · Problema e contexto (0:45, acumulado 1:00)
"Em dezembro, a professora conhece cada aluno: o que funciona, as dificuldades, os cuidados de saúde. Em fevereiro, quem recebe a turma recomeça do zero. O que passa adiante é o que as duas professoras que entrevistamos chamaram de 'conversa de corredor'.
No P01 ouvimos 9 pessoas. As 2 professoras descreveram essa passagem informal. Os 6 responsáveis disseram que a comunicação da escola é reativa e genérica. As professoras gastam até 5 horas por semana registrando fora da sala. E a diretora disse que 'não tem nada formal' de indicador pedagógico.
É uma amostra pequena: é sinal qualitativo, não estatística. Por isso o plano de validação aparece mais adiante."

## Slide 3 · Por que agora (0:30, acumulado 1:30)
"Três mudanças, todas com fonte. Primeiro, a LGPD exige que dados de crianças sejam tratados no seu melhor interesse, e o ECA Digital está em vigor desde março de 2026. Não afirmamos que ele se aplica diretamente a uma ferramenta B2B (isso pede análise jurídica), mas o escrutínio aumentou, e caderno e WhatsApp não têm controle de acesso.
Segundo, a BNCC tornou obrigatórias competências socioemocionais, que não cabem na nota.
Terceiro, 88% das escolas particulares já usam sistemas digitais na gestão. A barreira de adoção caiu, mas a vaga de agenda e ERP já está ocupada. Por isso entramos como complemento."

## Slide 4 · Solução (0:30, acumulado 2:00)
"O e-DUC é a plataforma de gestão do desenvolvimento do aluno, em quatro passos. Registrar: a professora registra durante a aula, em três toques. Preservar: os registros formam a linha do tempo do aluno, que atravessa anos e professoras. Interpretar: no fechamento, a síntese sai dos registros e vira devolutiva para a família e dossiê para quem recebe o aluno. Agir: a diretora passa a ter um indicador pedagógico.
Não fazemos financeiro, matrícula nem chat: complementamos o sistema que a escola já tem. Vamos ao protótipo."

## Slides 5 a 7 · DEMONSTRAÇÃO AO VIVO (2:30, acumulado 4:30)
**Trocar para a aba do protótipo.** Se algo falhar, voltar ao deck e narrar pelos slides 5, 6 e 7, que têm as mesmas telas.

1. **Minha turma** (`#/turma`), 15 s: "Este é o início do dia da professora. Oito alunos ainda não receberam nenhum registro nesta semana: o ponto âmbar avisa."
2. **Registro rápido** (botão + ao lado do Lucas → Aprendizagem → avanço), 25 s: "Três toques, sem digitar. Aqui mora a nossa hipótese crítica: se a professora não registrar durante a aula, nada do resto gera valor. O cronômetro mede o tempo de cada registro para o teste." Mostrar rapidamente o **registro em lote** (`#/lote`): "a turma toda de uma vez, mais as exceções."
3. **Linha do tempo do Lucas** (`#/aluno/lucas`), 25 s: "Três anos, três professoras. A alergia a amendoim está na ficha de atenções e acompanha o aluno nas trocas de turma."
4. **Fechamento** (`#/fechamento/lucas`), 20 s: "A síntese do trimestre aparece como ponto de partida, baseada nos registros; a professora edita e gera a devolutiva para a família. Honestidade: no protótipo, o texto do Lucas foi escrito de antemão a partir dos registros dele (para os outros alunos, é montado por regras). Não há IA."
5. **Minha turma de 2027 → dossiê do Theo** (`#/passagem/2027`), 30 s: "Esta é a dor principal. Antes do primeiro dia de aula, a professora que recebe a turma sabe que três alunos têm cuidados de saúde, e que o Theo tem diabetes tipo 1. No lugar da conversa de corredor, o que funciona, as atenções e as pendências, por escrito."
6. **Gestão** (botão no topo → `#/gestao`), 35 s: "A diretora vê a adoção dos registros por turma, os alunos com sinais de atenção e os fechamentos pendentes. Clicando no 4º B e no Lucas, o dado de saúde fica oculto; para ver, ela precisa clicar, e o acesso fica registrado na tela de Privacidade e LGPD. Os dados são todos fictícios."

**Voltar ao deck no slide 8.**

## Slide 8 · Funcionalidades-chave (0:15, acumulado 4:45) · pular na versão de 7 min
"Este quadro amarra o que vimos às dores do P01. Nada entrou no protótipo só porque era fácil de fazer: cada funcionalidade responde a uma dor ouvida ou a um feedback do professor, como o da LGPD."

## Slide 9 · Mercado e público-alvo (0:30, acumulado 5:15)
"Usamos a conta mais prudente. 24,7 mil escolas privadas têm ensino fundamental, segundo o INEP; pelas matrículas, a R$ 2,40 por aluno, são cerca de R$ 137 milhões por ano. Nosso recorte, escolas de 100 a 800 alunos, soma cerca de 13 mil escolas. Esse número é estimativa nossa, porque não existe dado oficial por porte; a conta está no apêndice. A meta do P03 é de 59 escolas no Ano 3, menos de meio por cento do recorte."

## Slide 10 · Diferenciais e alternativas (0:45, acumulado 6:00)
"Pesquisamos 15 alternativas; aqui estão as quatro que representam o mercado, mais o substituto real, que é caderno, planilha e WhatsApp.
Sendo honestos: comunicação e financeiro já estão resolvidos e baratos, e nem entramos nisso. Registro por aluno também já existe: o Proesc tem relatório descritivo e ficha de habilidades, e o Skolar transforma relato falado em diário com IA.
O que não encontramos em nenhuma delas é a trajetória de vários anos, juntando professoras diferentes, e o dossiê entregue a quem recebe a turma. Daí o posicionamento: agendas e ERPs guardam o registro de cada ano; o e-DUC transforma esses registros na trajetória do aluno e a entrega a quem o recebe no ano seguinte. O diferencial é estreito, e por isso vamos confirmá-lo em demonstrações dos concorrentes e no teste H2."

## Slide 11 · Modelo de negócio (0:30, acumulado 6:30)
"Cobramos SaaS por aluno. O preço de referência é R$ 2,40 por aluno por mês, cerca de R$ 600 para uma escola de 250 alunos. Quem paga é a escola; quem usa é a professora; a família recebe sem pagar.
É 1,4 a 2,4 vezes o que custam as alternativas com preço público, e seríamos um custo a mais, não uma troca. A aposta é que a trajetória e o dossiê justificam o valor. É exatamente o que vamos testar com as decisoras na hipótese H5. Se o preço não se sustentar, ele cai e o P03 é refeito."

## Slide 12 · Viabilidade (0:35, acumulado 7:05)
"Estes são os números do P03, versão conservadora. Receita de R$ 39 mil, R$ 131 mil e R$ 266 mil nos três anos; 11, 31 e 59 escolas ativas; EBITDA de menos R$ 27 mil, menos R$ 12 mil e mais R$ 15 mil no Ano 3. O caixa fica sempre positivo, com investimento inicial de R$ 21 mil e R$ 75 mil dos próprios sócios, sem captação externa. Ticket de R$ 600, R$ 700 e R$ 750 por escola, churn de 2%, 1,5% e 1,5% ao mês. Descartamos a versão agressiva do começo do projeto. A premissa que mais mexe nesse resultado é o ticket."

## Slide 13 · Validações e aprendizados (0:30, acumulado 7:35)
"O que já é evidência: as 9 entrevistas do P01 e os feedbacks do professor mudaram o projeto três vezes. Depois das entrevistas, os pais deixaram de ser clientes e viramos B2B: quem paga é a escola. Das quatro dores mapeadas, e seguindo o feedback de priorizar uma, ficamos com a que o mercado não resolve, a perda do histórico na troca de turma. E o EduTrack, que juntava comunicação, desenvolvimento e administrativo, virou e-DUC.
Também respondemos a cada feedback do professor: concorrentes com nome, LGPD como risco, slides enxutos com apêndice e numeração. A amostra continua pequena, por isso o próximo passo é testar o protótipo."

## Slide 14 · Validação do protótipo (0:35, acumulado 8:10)
"Para cada hipótese definimos antes o que medir, com quem e o que conta como sucesso. H1, a crítica: a professora registra em até 15 segundos, sem ajuda? H2: depois de ler o dossiê, ela lembra os pontos-chave, inclusive a saúde? H3: a síntese serve de base para o fechamento? H4 e H5 são com diretoras: elas citam uma decisão concreta que tomariam, e R$ 2,40 por aluno cai na faixa que consideram aceitável?
O quadro da direita fica em branco até termos sessões reais. Não vamos apresentar ensaio do grupo nem resposta de IA como validação. E um limite: o teste mostra se a professora consegue registrar rápido; se ela vai registrar ao longo de semanas, só um piloto mostra."

> **Quando houver resultados:** trocar o quadro "A PREENCHER" pelo resultado de cada hipótese em "x de n" (inclusive os negativos) e dizer o que mudou no protótipo por causa deles.
> **Perguntas difíceis da banca:** ver `pitch/BANCA_SIMULADA.md` (banca simulada com IA, com respostas sugeridas e as armadilhas a evitar).

## Slide 15 · Riscos e mitigação (0:30, acumulado 8:40)
"O maior risco é a adoção: se a professora não registrar na aula, o produto não gera valor; por isso H1 vem primeiro e depois um piloto em sala. Segundo, LGPD: vamos concentrar dados de crianças, inclusive de saúde. O protótipo já mostra perfis de acesso (simulados, ainda sem login), dado sensível oculto e registro de acessos, e vamos buscar análise jurídica antes de qualquer piloto. Terceiro, a amostra é pequena e a decisora ainda é hipótese. Quarto, o preço: está acima das alternativas, é a premissa que mais pesa no P03 e ainda não foi testado. Quinto, cópia: nenhuma funcionalidade isolada é barreira. Nossa defesa é foco na passagem de turma, a base que se acumula ao longo dos anos, o método pedagógico e a integração com o sistema que a escola já tem."

## Slide 16 · Próximos passos (0:20, acumulado 9:00)
"Até a entrega final: testar o protótipo com professoras, incluindo três novas; ouvir de 5 a 10 decisoras sobre valor, quem decide e preço; ajustar o protótipo e, se o preço mudar, refazer o P03. Com isso fechamos os quatro materiais do TCC: Business Deck, Business Plan, Pitch Investor e o vídeo de até 5 minutos."

## Slide 17 · Acesso ao protótipo e encerramento (0:15, acumulado 9:15)
"O protótipo é um arquivo único, que abre com duplo clique, e o link está no slide. [Grupo: inserir o link depois de publicar.]
Para fechar: todo ano a escola esquece o que sabia sobre o aluno. O e-DUC faz o registro caber na aula e entrega a trajetória a quem recebe o aluno no ano seguinte. Obrigado; ficamos abertos às perguntas."

---

## Perguntas prováveis da banca e onde está a resposta

| Pergunta | Resposta curta | Apoio |
|---|---|---|
| "O Proesc / o Skolar já não fazem isso?" | Fazem registro por aluno e relatórios com IA; não encontramos trajetória de vários anos nem dossiê de passagem. Vamos confirmar em demonstração. | Slide 10; apêndice, slide 19 |
| "Por que a escola pagaria mais que uma agenda completa?" | É a hipótese H5; se não se sustentar, o preço cai e o P03 é refeito. | Slides 11 e 14; apêndice, slides 20 e 23 |
| "De onde vem o SAM?" | Estimativa nossa sobre estudo da Lumni com microdados do Censo; o INEP não publica escolas por porte. | Apêndice, slide 22 |
| "9 entrevistas bastam?" | Não: são sinal. Por isso os testes H1 a H5 e as 5 a 10 decisoras. | Slides 13 e 14; apêndice, slides 24 e 25 |
| "E a LGPD?" | Risco declarado; perfis de acesso (simulados), dado sensível oculto e registro de acessos no protótipo; análise jurídica antes do piloto. | Slides 7 e 15; apêndice, slide 21 |
| "A síntese usa IA?" | No protótipo, não: o texto foi escrito de antemão para os alunos principais (como o Lucas) e é montado por regras para os demais; sempre revisado pela professora. Como seria gerado no produto real ainda é decisão em aberto. | Slide 6 |
| "O que mudou desde o P02?" | Cada feedback tem uma resposta registrada. | Apêndice, slide 27 |
