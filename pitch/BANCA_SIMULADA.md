# e-DUC · Banca simulada do Entregável Parcial 04 (Protótipo + Pitch)

> **O que é este documento.** Uma banca simulada com IA, como recomenda a seção 6 do guia da FIAP ("Use IA para simular uma banca e estressar a narrativa, buscando inconsistências e perguntas difíceis"). O papel assumido foi o de três avaliadores exigentes: professor mentor de MBA, investidor-anjo cético e diretora de escola privada.
>
> **O que não é.** Não é validação. Nenhuma pergunta ou reação daqui pode ir para o pitch como evidência de usuário. As respostas sugeridas usam só o que está em `docs/CONTEXTO.md`, no deck, na pesquisa, no protótipo e no kit de validação. Onde a resposta verdadeira é "ainda não sabemos", está escrito assim.
>
> **Material examinado (06/12/2026):** guia oficial do P04 (seções 7 e 8 como régua), `docs/CONTEXTO.md`, o deck (29 slides, renderizados e lidos um a um) e `pitch/build/build_deck.js`, `pitch/ROTEIRO_FALA.md`, `pitch/PESQUISA_MERCADO_CONCORRENCIA.md`, `prototipo/README.md`, `prototipo/js/sintese.js`, `docs/ESPEC_PROTOTIPO.md` e `validacao/` (principalmente `01_matriz_hipoteses.md`).
>
> Numeração de slides: a do deck regenerado (1 a 17 no corpo, 18 a 29 no apêndice). Perguntas citadas como **Q1 a Q25**.

---

## As 5 perguntas mais perigosas

| # | Pergunta | Por que é perigosa | Onde está a resposta |
|---|---|---|---|
| 1 | **"11, 31 e 59 escolas a R$ 600, 700 e 750 dão cerca de R$ 40 mil, 176 mil e 405 mil de receita. Vocês declaram R$ 39 mil, 131 mil e 266 mil. Qual é a conta?"** | Qualquer avaliador com calculadora faz essa conta em 30 segundos. Sem resposta pronta, derruba a credibilidade de todos os números do deck. | Q17 |
| 2 | **"Vocês não testaram o protótipo com ninguém. O que este P04 valida?"** | Os itens 03 e 04 do guia e dois itens do checklist pedem teste e aprendizado. O slide 14 tem um quadro em branco no centro da história. | Q8, Q24 e checklist |
| 3 | **"Por que uma escola pagaria R$ 600 a mais por mês, 1,4 a 2,4 vezes um sistema de gestão completo, por um complemento? E de onde saiu R$ 2,40?"** | O preço veio do ticket do P03 dividido por 250 alunos, não de clientes, e só 1 diretora foi ouvida. O próprio deck diz que o ticket é a premissa que mais pesa no resultado. | Q13, Q14 |
| 4 | **"A professora já gasta até 5 h por semana registrando e já preenche o diário do ERP. Vocês estão pedindo que ela registre em mais um sistema?"** | Ataca a hipótese crítica (H1) e o posicionamento "complemento". Não existe integração nem importação, nem desenhada. | Q5 |
| 5 | **"Com R$ 2 mil por mês de pessoal e R$ 21 mil de investimento, quem constrói um SaaS com dados de saúde de crianças, seguro e com análise jurídica?"** | O protótipo é HTML estático, sem login nem servidor. O P03 não mostra o custo de transformar isso em produto, e o deck não fala de equipe. | Q19, Q25 |

Logo atrás, e quase tão perigosa: **"O produto é desenhado para a professora regente, mas o TAM soma as matrículas dos anos finais, onde não há regente. Quem registra e quem recebe o dossiê no 6º ano?"** (Q7).

---

## 1. Parecer geral (seção 7 do guia)

| Critério do guia | Nota | Justificativa |
|---|---|---|
| **Coerência entre problema, proposta de valor e solução prototipada** | **Forte** | A dor principal (perda do histórico na troca de turma) vira a linha do tempo e o dossiê de passagem; a hipótese crítica do P02 vira o registro em 3 toques com cronômetro; o feedback de LGPD vira dado sensível oculto e registro de acessos. O elo fraco é a dor dos pais (6 de 6), que o produto trata só com uma devolutiva sem canal de envio. |
| **Capacidade do protótipo de demonstrar funcionalidades e valor** | **Forte, com ressalvas** | Protótipo navegável que cobre os quatro passos (Registrar, Preservar, Interpretar, Agir), com roteiro de demonstração e modo teste. Ressalvas: a síntese do aluno da demonstração é texto escrito de antemão; os perfis não têm login; a captura do slide 5 mostra "Registrado em 1,0 s", que parece resultado. |
| **Qualidade das validações e capacidade de transformar feedback em aprendizado** | **Frágil (hoje)** | O kit é bom: critérios de sucesso e fracasso, decisão para cada saída, "x de n", seção obrigatória de negativos. Mas não houve nenhuma sessão ainda: a evidência continua sendo 9 entrevistas, com só 2 professoras e 1 diretora. Os critérios ainda não foram congelados (a data de aprovação em `01_matriz_hipoteses.md` está em branco). Sobe para "adequado" só com sessões reais. |
| **Consistência entre mercado, modelo de negócio, viabilidade e narrativa** | **Frágil** | Receita do P03 não fecha com escolas × ticket. O TAM é calculado por aluno e o SAM por escola. O TAM inclui os anos finais, mas o produto é desenhado para a professora regente. O preço é por aluno, mas o P03 projeta um ticket fixo por escola de 250 alunos. Os aumentos para R$ 2,80 e R$ 3,00 nos anos 2 e 3 não são testados por H5. |
| **Clareza, objetividade e força do storytelling** | **Adequado a forte** | Arco claro (dezembro → fevereiro → "conversa de corredor" → solução → demonstração → números → riscos), títulos-mensagem e honestidade incomum sobre limites. Riscos: 17 slides no corpo para 9 a 10 minutos; o título do slide 2 generaliza a partir de 2 professoras; o slide 14 vazio enfraquece o fim da história se não for preenchido. |
| **Evolução a partir dos feedbacks** | **Forte** | Todos os feedbacks do P02 têm resposta visível (slide 27): concorrentes com nome, LGPD como risco, numeração, apêndice, tese do ERP ajustada pela pesquisa. A exceção pesa: "entrevistar 5 a 10 decisores" era o próximo passo explícito do P02 e ainda não aconteceu. |

**O que está sólido e deve ser defendido sem medo:** a escolha de uma dor principal com evidência (2 de 2 professoras) e sem solução encontrada nos concorrentes; a matriz de concorrência honesta, que admite que registro por aluno e relatórios com IA já existem; o descarte da versão agressiva do P03; o EBITDA do P03, que bate exatamente com a receita declarada e os custos (−26,3 / −12,0 / +15,0, contra −27 / −12 / +15); o plano de validação com critérios definidos antes; e o protótipo, que de fato materializa a proposta de valor.

---

## 2. Inconsistências e fragilidades, por gravidade

Legenda: **[CORRIGIDO]** = corrigido nesta revisão no deck (`build_deck.js`, `.pptx` e `.pdf` regenerados) e no roteiro. **[GRUPO]** = depende de decisão ou dado do grupo; fica como recomendação.

### Críticas

**1. A receita do P03 não fecha com escolas ativas × ticket.** [GRUPO]
- **Onde:** slides 12 e 23; `docs/CONTEXTO.md` (P03); repetido em `validacao/01_matriz_hipoteses.md` (H5).
- **Problema:** simulando as premissas do próprio P03 (1 / 2 / 3 escolas novas por mês, churn de 2% / 1,5% / 1,5%, ticket de R$ 600 / 700 / 750), a base chega a 11 / 31 / 59 escolas, como no P03, mas a receita fica entre R$ 37 e 44 mil, R$ 171 e 185 mil e R$ 399 e 420 mil, conforme a escola entre no início ou no fim do mês. O Ano 1 bate; os anos 2 e 3 não (o P03 declara R$ 131 mil e R$ 266 mil, 23% e 34% abaixo). O EBITDA do P03 é coerente com a receita declarada, então a diferença está na linha de receita e se propaga para o EBITDA: com R$ 405 mil de receita no Ano 3, o EBITDA seria da ordem de +R$ 120 mil, não +R$ 15 mil. A história "conservadora" muda de figura.
- **Correção (duas saídas, ambas válidas):**
  - **(a) Existe uma premissa que explica a diferença** (por exemplo: escolas em piloto gratuito ou com desconto nos primeiros meses, cobrança só depois da implantação, escolas menores que 250 alunos, receita reconhecida com defasagem). Ela precisa estar escrita na planilha e aparecer no slide 23 em uma linha ("Receita considera ___"). Ensaiar a frase da Q17.
  - **(b) É erro de planilha.** Corrigir o P03, recalcular EBITDA e caixa, e atualizar slides 12 e 23, a fala do slide 12, a H5 em `01_matriz_hipoteses.md` e a seção 5 de `06_aprendizados_e_decisoes.md`. Avisar a orientadora antes, como "correção encontrada na revisão".
  - Nas duas saídas: não usar "é o cenário conservador" como explicação sem uma premissa escrita. Isso soa como desculpa.

**2. Nenhum teste do protótipo com usuários até agora.** [GRUPO]
- **Onde:** slide 14 (quadro "A PREENCHER"); itens 03 e 04 do guia; itens 3 e 4 do checklist.
- **Problema:** o P04 pergunta "a solução está tangível, **testada** e pronta?". Hoje a resposta é "tangível sim, testada não". O slide 14 também diz "critérios de sucesso definidos antes", e isso só será verdade se o grupo congelar os critérios, com data, antes da primeira sessão.
- **Correção:** preencher a data de aprovação em `validacao/01_matriz_hipoteses.md` antes da 1ª sessão; rodar pelo menos o plano mínimo do kit (3 dias, 4 a 5 pessoas); substituir o quadro por resultados em "x de n", inclusive os negativos; atualizar o slide 13 e o `06`. Se, na data da entrega, ainda não houver sessões, trocar o quadro em branco por uma frase explícita ("0 sessões até __/__; agendadas: __") em vez de deixá-lo vazio.

### Altas

**3. Afirmações atribuídas às entrevistas sem registro no CONTEXTO.** [CORRIGIDO]
- **Onde:** slide 13 ("Pais não pagariam"; título "9 entrevistas, três viradas"); slide 27 ("Entrevistas: pais não seriam clientes"); notas e roteiro do slide 13.
- **Problema:** o CONTEXTO registra apenas que, **depois das entrevistas**, o modelo virou B2B e os pais deixaram de ser clientes. Não registra que os pais disseram que não pagariam. Além disso, a segunda virada (priorizar uma dor) veio do **feedback do professor** no P01, e a terceira (EduTrack → e-DUC) não tem registro de ter vindo das entrevistas.
- **Correção feita:** título "As entrevistas e os feedbacks já mudaram o projeto três vezes"; etiqueta "P01 · 9 entrevistas + feedback"; virada 1: "Depois das entrevistas, os pais deixaram de ser clientes → Modelo B2B"; virada 2: "Quatro dores mapeadas; feedback: priorizar uma"; virada 3: "EduTrack: comunicação, desenvolvimento e administrativo → e-DUC". Slide 27 e roteiro alinhados.

**4. "A única dor sem substituto" contradiz o próprio deck.** [CORRIGIDO no deck; GRUPO no CONTEXTO]
- **Onde:** slides 13 e 27, roteiro; a frase vem do CONTEXTO.
- **Problema:** o slide 10 marca "Caderno, planilha, WhatsApp" como **Parcial** no dossiê de passagem (há modelos de relatório de transição em Word), e a tabela do próprio CONTEXTO dá "Não" também para "falta de indicador pedagógico formal". O que a pesquisa sustenta é "nenhum concorrente pesquisado resolve", não "sem substituto".
- **Correção feita:** "que o mercado não resolve" (fiel à coluna "O mercado já resolve? Não" do CONTEXTO). Recomendação: usar a mesma formulação no Business Plan.

**5. O preço é frágil em três pontos.** [parte CORRIGIDO; parte GRUPO]
- **Onde:** slides 11, 12, 20 e 23; `01_matriz_hipoteses.md` (H5).
- **Problemas:** (a) R$ 2,40 é R$ 600 ÷ 250, derivado do P03 e decidido em 06/12/2026, não de clientes; (b) o modelo é "por aluno", mas o P03 projeta um ticket fixo por escola de 250 alunos, e a média de matrículas de EF por escola privada é ~193 (pesquisa, seção 1.1); (c) os anos 2 e 3 sobem para R$ 2,80 e R$ 3,00 por aluno (+17% e +25%), e H5 só testa R$ 2,40; (d) o deck dizia "1,5 a 2,5×" as alternativas, mas, a R$ 600, a razão é de 600 ÷ 419 = 1,4× (Sineta) a 600 ÷ 250 = 2,4× (ClipEscola em promoção). O intervalo antigo vinha da pesquisa, calculado com R$ 600 a 750.
- **Correção feita:** "1,4 a 2,4×" nos slides 11 e 20, nas notas e no roteiro; nota de atualização na pesquisa.
- **Recomendação:** no roteiro de decisoras, registrar também a reação a R$ 3,00 por aluno, ou declarar no slide 23 que os aumentos dos anos 2 e 3 são hipótese não testada.

**6. Mercado e produto falam de públicos diferentes.** [GRUPO]
- **Onde:** slide 9 e apêndice 22 (TAM e SAM); slides 4, 11 e 26 (professora regente); espec (Colégio Horizonte tem 6º A).
- **Problemas:** (a) o TAM soma 2,82 mi de matrículas dos anos iniciais e 1,95 mi dos anos finais, mas o produto foi desenhado para a professora regente, figura dos anos iniciais. Nos anos finais há um professor por disciplina. Só com os anos iniciais, o TAM cairia para ~R$ 81 mi/ano (2.820.838 × R$ 2,40 × 12). (b) O TAM é calculado por aluno ("a conta mais prudente, porque escolas pequenas não pagariam R$ 600"), mas o SAM é calculado por escola (12.950 × R$ 600 × 12). O mesmo argumento vale para o SAM, que inclui escolas de 101 a 200 alunos.
- **Correção:** decidir o recorte (só anos iniciais, ou explicar como funciona nos anos finais: quem registra, quem recebe o dossiê) e harmonizar o método (tudo por aluno ou tudo por escola). Se o recorte mudar, refazer os slides 9 e 22.

**7. A síntese do aluno da demonstração foi descrita como "montada por regras".** [CORRIGIDO no deck; GRUPO no protótipo]
- **Onde:** rodapé e notas do slide 6, roteiro (demonstração e tabela de perguntas).
- **Problema:** pelo `prototipo/README.md` e por `sintese.js`, os 6 alunos principais (Lucas incluído) têm textos **escritos de antemão**; só os demais recebem texto montado por regras. A matriz de hipóteses (H3) diz o mesmo. Dizer "montado por regras" para o Lucas é impreciso, e a tela do protótipo ainda diz "Montada a partir de 10 registros".
- **Correção feita:** "textos escritos de antemão para os alunos principais (como o Lucas) e montados por regras para os demais; sem IA". Recomendação (fora de `pitch/`): no protótipo, trocar o rótulo dos textos pré-escritos para algo como "Exemplo de síntese (protótipo)".

### Médias

**8. Slide de riscos: título e cores se contradiziam.** [CORRIGIDO] O título dizia "os maiores riscos são adoção e preço", mas o preço estava em âmbar ("impacto médio") e a LGPD em vermelho. O próprio slide 12 diz que o ticket é a premissa que mais mexe no resultado, e H5 não foi testada. Agora: preço em vermelho e título "Adoção, LGPD e preço são os maiores riscos; cada um tem teste ou defesa" (slide 15, notas e roteiro).

**9. Slide 8: "cada funcionalidade responde a uma dor ouvida no P01", mas a linha de LGPD responde a um feedback do P02.** [CORRIGIDO] Título: "Cada funcionalidade responde a uma dor do P01 ou a um feedback".

**10. "Matriz com 5 nomes" (slides 13 e 27), mas o slide 10 tem 4 concorrentes com nome e o substituto informal.** [CORRIGIDO] O professor pediu "3 a 5 alternativas reais, com nome": 4 atende, mas o deck não deve dizer 5.

**11. "O protótipo já tem perfis de acesso".** [CORRIGIDO] O protótipo não tem login: a troca Professora/Gestão é livre e as regras estão descritas na tela de LGPD. Agora: "perfis de acesso (simulados)" no slide 27, nas notas do slide 15 e no roteiro. Recomendação: o valor "Dados de crianças protegidos" (slide 8) é proposta, não fato (o protótipo guarda tudo no `localStorage`); não afirmar isso na fala como algo já entregue.

**12. A devolutiva à família sai por cópia de texto, provavelmente para o WhatsApp, o canal que o slide 3 critica por não ter controle de acesso.** [GRUPO] O README diz que o envio "só copia o texto". A banca pode ligar os pontos: o produto protege o dado de saúde e depois a professora cola a devolutiva no WhatsApp. Definir o canal (integração com o app de agenda que a escola já tem, portal ou e-mail) ou declarar como decisão em aberto (Q23).

**13. "Complementa a agenda ou o ERP" e "integração" aparecem como canal e defesa (slides 4 e 15, BMC), mas não existe integração nem importação desenhada.** [GRUPO] Sem isso, há digitação dupla de alunos e turmas, e a professora usa mais um sistema. Dizer qual é o plano mínimo (por exemplo, importar planilha de alunos e turmas) ou declarar que não foi desenhado (Q5).

**14. "Por que agora" é mais fraco do que parece.** [GRUPO] A LGPD é de 2018 e a BNCC de 2017. Só o ECA Digital (em vigor desde 03/2026, com aplicação incerta a uma ferramenta B2B) e a digitalização são recentes. Ter a resposta da Q11 pronta.

**15. Generalizações a partir de 2 professoras.** [parte CORRIGIDO; parte GRUPO] A fala do slide 1 dizia "acontece todo começo de ano, em quase toda escola" (corrigida para "as professoras que entrevistamos descreveram"). Ficam para o grupo decidir: o título do slide 2 ("Todo ano, a escola esquece o que sabia sobre cada aluno"), aceitável como gancho se a fala logo em seguida disser "2 professoras, sinal qualitativo" (já diz), e o título do slide 4 ("O e-DUC faz o registro caber na aula"), que afirma como fato a hipótese crítica ainda não testada. Sugestão: "foi desenhado para fazer o registro caber na aula".

**16. Capturas de tela que a banca pode questionar.** [GRUPO; fora de `pitch/` no caso do código]
- Slide 5: a confirmação mostra "Registrado em 1,0 s". O rodapé avisa que é o tempo da captura, mas a imagem parece resultado. Recapturar com um registro feito em ritmo normal ou cobrir o número.
- Slide 7: a faixa de hipótese do painel da gestão põe entre aspas "não existem de forma formal" (`prototipo/js/views-gestao.js`, linha 48). A citação registrada no CONTEXTO é "não tem nada formal". Corrigir no protótipo, recapturar `pitch/telas/d01_gestao.png` e regenerar o deck.

**17. Situação da validação descrita como "em andamento" (slides 13 e 27) sem nenhuma sessão feita.** [CORRIGIDO] Agora o texto é neutro e continua verdadeiro depois dos testes: "plano, critérios e resultados no próximo slide" e "resultados no slide 14".

**18. Premissas de execução invisíveis no P03.** [GRUPO] Pessoal de R$ 2.000/mês no Ano 1, tecnologia de R$ 600/mês e investimento inicial de R$ 21 mil para construir um SaaS com dados sensíveis de crianças, segurança, hospedagem e análise jurídica. O deck não diz quem desenvolve, se os sócios trabalham sem pró-labore, nem quanto custa sair do protótipo estático para um MVP real. Escrever essas premissas no apêndice do P03 (Q19).

**19. Sensibilidade do P03 não mostrada, e a folga de caixa é estreita.** [GRUPO] Pelos números anuais do próprio P03, o caixa termina em ~R$ 28 mil, ~R$ 16 mil e ~R$ 31 mil. Numa conta aproximada desta revisão (custos fixos iguais; impostos e COGS proporcionais à receita), uma receita 10% menor em todos os anos já deixa o EBITDA do Ano 3 negativo e o caixa do fim do Ano 3 levemente negativo (~−R$ 2,5 mil); com 20% a menos, o caixa fica negativo no fim do Ano 2 (~−R$ 10 mil). Isso reforça a frase "o ticket é a premissa que mais mexe", mas o grupo precisa refazer a conta na planilha (que tem o detalhe mensal) e mostrar a sensibilidade no apêndice.

**20. Aquisição e churn sem sazonalidade.** [GRUPO] O P03 supõe 1 / 2 / 3 escolas novas todo mês e churn mensal constante, mas escolas compram em ciclo anual (orçamento e rematrícula; o próprio CONTEXTO cita um contrato que vence no fim do ano). Não precisa remodelar agora, mas é preciso ter a resposta pronta (Q21).

### Baixas

**21.** Slide 9 dizia "≈ 14,7 mil alunos" para 59 × 250 = 14.750. [CORRIGIDO: "≈ 14,8 mil alunos (59 × 250)"]

**22.** Notas do slide 17 diziam "Fechamento (10 s)"; o roteiro diz 0:15. [CORRIGIDO]

**23.** A pesquisa (seção 1.2) ainda usava a faixa antiga de R$ 2,50 a 3,00 por aluno para o TAM. [CORRIGIDO: nota de atualização com R$ 137,4 mi a R$ 2,40]

**24.** Link do protótipo vazio no slide 17. A seção 9 do guia exige acesso aberto e funcional. [GRUPO: publicar e preencher]

**25.** Termos: "decisores" (CONTEXTO, feedback do P02) × "decisoras" e "diretoras" (deck); "período" × "trimestre". Não confunde a banca, mas vale escolher uma forma no TCC final e dizer que "decisora" inclui mantenedora ou sócia. [GRUPO]

**26.** "Pesquisamos 15 alternativas" conta o substituto informal como uma delas (14 produtos + caderno/planilha/WhatsApp). Está certo, mas dizer isso se perguntarem. [GRUPO]

**27.** Itens marcados como "conferir" na pesquisa continuam pendentes: totais do INEP (41.746 escolas privadas; 23.691 com anos iniciais) e o texto literal da BNCC sobre avaliação formativa. Conferir nos PDFs oficiais antes da banca. [GRUPO]

**28.** O slide 16 (próximos passos) não tem datas nem responsáveis, e não cita a conferência do P03. [GRUPO]

---

## 3. Perguntas difíceis da banca (25)

Cada pergunta traz: **por que a banca pergunta**, uma **resposta sugerida** (honesta, para 30 a 40 s, sem dado inventado) e a **armadilha** a evitar. Onde aparece "[grupo: ...]", só o grupo sabe a resposta e deve completar antes de ensaiar.

### A. Problema e evidência

**Q1. "Duas professoras bastam para dizer que 'todo ano a escola esquece o que sabia sobre cada aluno'?"**
- *Por que pergunta:* o título do slide 2 é uma generalização; a amostra de 9 já foi criticada no P02.
- *Resposta sugerida:* "Não bastam para generalizar. São 2 professoras [grupo: dizer se eram da mesma escola ou não], e as duas descreveram a passagem como conversa de corredor. É sinal qualitativo, e o slide diz isso. Por isso a hipótese H2 testa o dossiê com 5 professoras, 3 delas novas, de pelo menos 2 escolas, com critério definido antes."
- *Armadilha:* defender o título como fato ou citar porcentagem ("100% das professoras").

**Q2. "Os 6 pais reclamaram da comunicação, e vocês tiraram o app dos pais. Que dor dos pais o e-DUC resolve?"**
- *Por que pergunta:* a dor com mais evidência (6 de 6) não é a que o produto prioriza.
- *Resposta sugerida:* "A dor que priorizamos é a da escola: a perda do histórico na troca de turma, que o mercado não resolve. Comunicação já tem muita solução barata. Para a família, o e-DUC entrega uma devolutiva personalizada no fechamento, baseada nos registros, no lugar do recado genérico. Como ela chega à família ainda está em aberto; o caminho natural é o app que a escola já usa."
- *Armadilha:* dizer que o e-DUC resolve a comunicação escola-família. Não resolve, e está fora do escopo.

**Q3. "As '5 horas por semana registrando fora da sala' foram medidas?"**
- *Por que pergunta:* o número está em três slides e sustenta o argumento de valor do registro rápido.
- *Resposta sugerida:* "Não foram medidas: é o que as professoras relataram na entrevista, como teto ('até 5 h') [grupo: confirmar se foram as duas ou uma]. No teste, a H3 pergunta o tempo atual de fechamento e compara com o tempo medido no protótipo, sabendo que uma parte é declarada."
- *Armadilha:* apresentar como média ou como dado de mercado.

**Q4. "A coordenação não faz conselho de classe ou relatório de transição? 'Conversa de corredor' não é exagero?"**
- *Por que pergunta:* a diretora da banca sabe que muitas escolas têm algum ritual de passagem.
- *Resposta sugerida:* "Pode existir, e a nossa matriz marca isso como 'Parcial': há modelos de relatório de transição em Word. O que não encontramos é um registro contínuo que atravesse os anos e chegue organizado a quem recebe a turma. Se as professoras disserem que já resolvem de outro jeito, isso é critério de fracasso da H2, escrito antes do teste."
- *Armadilha:* dizer que "nenhuma escola faz nada".

### B. Solução e protótipo

**Q5. "A professora vai registrar em mais um sistema, além do diário do ERP? Isso não aumenta o trabalho que vocês dizem reduzir?"**
- *Por que pergunta:* é a objeção mais natural de uma diretora e ataca a hipótese crítica.
- *Resposta sugerida:* "É o nosso maior risco, e por isso é a hipótese crítica. O registro foi desenhado para 3 toques, sem digitar, numa pausa da aula; o teste mede se a professora consegue fazer isso em até 15 segundos, sem ajuda. Integração com o sistema da escola ainda não existe, nem foi desenhada; é próximo passo. E o teste não prova que ela vai registrar por semanas: só um piloto mostra."
- *Armadilha:* dizer que "integra com o ERP" ou que "não aumenta o trabalho". Não há como sustentar nenhuma das duas hoje.

**Q6. "A síntese é IA? No produto real, vocês vão mandar dados de saúde de crianças para um modelo de linguagem?"**
- *Por que pergunta:* "interpretar" é um dos quatro passos; a banca quer saber se há tecnologia real por trás e qual o risco.
- *Resposta sugerida:* "No protótipo, não há IA: o texto do Lucas foi escrito de antemão a partir dos registros dele, e para os outros alunos é montado por regras. O teste H3 valida o formato, se a síntese serve de ponto de partida, não a geração. Como gerar no produto real é decisão em aberto; qualquer uso de IA com dado de criança passaria antes pela análise jurídica, e a professora sempre revisa."
- *Armadilha:* deixar a banca acreditar que a síntese é gerada automaticamente.

**Q7. "Nos anos finais não existe professora regente. Quem registra e quem recebe o dossiê no 6º ano? E por que o TAM inclui esses alunos?"**
- *Por que pergunta:* o TAM soma 1,95 mi de matrículas dos anos finais; o produto é desenhado para a regente.
- *Resposta sugerida:* "Boa pergunta, e ainda não temos resposta de produto para os anos finais. O protótipo foi desenhado para os anos iniciais, com uma professora por turma. Se ficarmos só nos anos iniciais, o TAM cai para cerca de R$ 81 milhões por ano. Vamos decidir o recorte antes da entrega final e refazer a conta de mercado."
- *Armadilha:* improvisar ali um fluxo para os anos finais que ninguém desenhou.

**Q8. "Vocês não testaram o protótipo com ninguém. O que este P04 valida? E o '1,0 s' do slide 5 é resultado?"** (pergunta mais perigosa nº 2)
- *Por que pergunta:* o guia pede teste e aprendizado (itens 03 e 04 e dois itens do checklist); o slide 14 tem um quadro em branco; o número do slide 5 parece bom demais.
- *Resposta sugerida (se ainda não houver sessões):* "Até hoje, nenhum teste do protótipo com usuários: o que temos de evidência são as 9 entrevistas do P01. O P04 entrega o protótipo e o plano de teste com critério de sucesso e de fracasso definidos antes, para não ajustarmos a régua depois de ver o resultado. Os testes com professoras e decisoras estão marcados para [grupo: datas], e o resultado entra no slide 14 em 'x de n', inclusive o que der errado. O '1,0 s' do slide 5 é o tempo da nossa captura de tela, como diz o rodapé, não um resultado."
- *Resposta sugerida (depois das sessões):* trocar pela frase-modelo da seção 6 de `validacao/06_aprendizados_e_decisoes.md`, com os números reais.
- *Armadilha:* apresentar o ensaio do grupo ou uma resposta de IA como validação, ou arredondar resultados para cima.

### C. Mercado e concorrência

**Q9. "O Proesc já tem relatório descritivo, ficha de habilidades e guarda todos os anos. Uma visão plurianual é só um relatório. O que impede de copiarem amanhã?"**
- *Por que pergunta:* o diferencial é estreito, e o próprio deck admite.
- *Resposta sugerida:* "Tecnicamente, nada; não vendemos barreira tecnológica. O que eles não fazem hoje, até onde encontramos, é juntar registros de professoras diferentes ao longo dos anos e entregar a quem recebe a turma. Nossa defesa é foco nisso, o desenho pedagógico do dossiê, a base que se acumula a cada ano e, mais adiante, integrar em vez de competir. É uma defesa que cresce com o tempo, não no primeiro dia."
- *Armadilha:* dizer que "ninguém faz" ou que "é difícil de copiar".

**Q10. "Vocês usaram os concorrentes ou só leram os sites?"**
- *Por que pergunta:* a matriz inteira se apoia em fontes públicas e autodeclaradas.
- *Resposta sugerida:* "Só fontes públicas, levantadas em 06/12/2026, e por isso 'não encontrado' não quer dizer que não exista. Antes da entrega final vamos testar o Sineta, que é grátis até 50 alunos, e o Skolar, que tem 30 dias de teste, e pedir demonstração do Proesc, do ClipEscola e da Agenda Edu."
- *Armadilha:* afirmar que um concorrente "não tem" uma função.

**Q11. "Por que agora? A LGPD é de 2018 e a BNCC é de 2017."**
- *Por que pergunta:* dois dos três argumentos do slide 3 não são novos.
- *Resposta sugerida:* "É verdade que não são novas. O que mudou em 2026 foi o ECA Digital, em vigor desde março, e a fiscalização mais forte sobre dados de crianças; se ele se aplica a uma ferramenta B2B ainda precisa de análise jurídica. E 88% das escolas particulares já usam sistemas na gestão, então adotar mais um deixou de ser barreira. O argumento de 'agora' é mais de oportunidade do que de obrigação."
- *Armadilha:* dizer que o ECA Digital obriga as escolas a contratar algo como o e-DUC.

**Q12. "De onde vêm as 13 mil escolas do SAM? E por que o TAM é por aluno e o SAM é por escola?"**
- *Por que pergunta:* o SAM é estimativa e o método muda entre as duas contas.
- *Resposta sugerida:* "O INEP não publica escolas por porte. Usamos um estudo da Lumni feito com os microdados do Censo 2025 e duas premissas nossas, que estão no apêndice. Vocês têm razão sobre o método: pelo mesmo motivo do TAM, o SAM por aluno seria menor. Vamos harmonizar as duas contas."
- *Armadilha:* chamar o SAM de "dado oficial".

### D. Modelo de negócio e preço

**Q13. "Como vocês chegaram a R$ 2,40 por aluno? E os R$ 2,80 e R$ 3,00 dos anos 2 e 3?"**
- *Por que pergunta:* preço sem origem em cliente é a fragilidade clássica de pitch acadêmico.
- *Resposta sugerida:* "Com sinceridade: partimos do ticket de R$ 600 por escola do P03 e dividimos por uma escola de 250 alunos. Não veio de clientes. Por isso ele é a hipótese H5: antes de mostrar o preço, perguntamos às decisoras as faixas de 'barato demais' a 'caro demais'. Os aumentos dos anos 2 e 3 também são premissa não testada. Se o preço não se sustentar, ele cai e o P03 é refeito."
- *Armadilha:* inventar uma lógica de "valor percebido" que não foi medida.

**Q14. "Por que uma escola pagaria R$ 600 a mais, 1,4 a 2,4 vezes um sistema de gestão completo, por um complemento?"**
- *Por que pergunta:* o slide 11 mostra isso no gráfico; a diretora da banca pensa no orçamento.
- *Resposta sugerida:* "Ainda não sabemos se pagaria, e o slide 11 diz isso no título. A aposta é que a trajetória e o dossiê, que não encontramos em nenhuma alternativa, valem mais que uma agenda. Se as decisoras disserem que é caro, o plano é testar preço de entrada, preço fixo por escola ou cobrar a implantação à parte."
- *Armadilha:* comparar com o preço de ERPs caros sem preço público, ou dizer que "as escolas pagam por valor".

**Q15. "Quem decide a compra numa escola privada? Diretora, mantenedora, coordenação pedagógica?"**
- *Por que pergunta:* o modelo é B2B e só 1 diretora foi ouvida.
- *Resposta sugerida:* "Hoje é hipótese: a diretora ou proprietária. Ouvimos só uma. A H4 pergunta a cada decisora quem decide, quem influencia e quando o orçamento é fechado. Se em metade das escolas ou mais a decisão passar por outra pessoa, o canal e o pitch mudam."
- *Armadilha:* afirmar que "é a diretora" como fato.

**Q16. "O P03 supõe todas as escolas com 250 alunos, mas o preço é por aluno. Se a escola média tiver 190 alunos, o que acontece?"**
- *Por que pergunta:* a média de matrículas de EF por escola privada com EF é ~193 (pesquisa).
- *Resposta sugerida:* "A receita por escola cai na mesma proporção. Os 250 alunos são premissa do P03, e o porte médio entra no teste: perguntamos o número de alunos de cada escola ouvida e convertemos tudo para reais por aluno. Se o porte for menor, revisamos o ticket por escola no P03."
- *Armadilha:* dizer que 193 é a média do SAM. Esse número é de todas as escolas privadas com EF, contando só as matrículas de EF.

### E. Viabilidade financeira

**Q17. "R$ 39 mil, 131 mil e 266 mil não batem com 11, 31 e 59 escolas a R$ 600, 700 e 750. Qual é a conta?"** (pergunta mais perigosa nº 1; ver também a inconsistência 1)
- *Por que pergunta:* é aritmética simples, e a banca faz.
- *Resposta sugerida, saída (a), se houver premissa:* "Boa conta. Com escolas × ticket, a receita seria maior. A diferença vem de ___ [grupo: a premissa real da planilha], que está no apêndice. Repare que o EBITDA é calculado sobre essa receita menor, então o cenário que apresentamos é o mais pessimista dos dois."
- *Resposta sugerida, saída (b), se for erro:* "Encontramos essa diferença na revisão do P04: era erro na planilha do P03. A versão corrigida tem receita de ___ e EBITDA de ___; [se ainda não corrigido:] vamos entregar o P03 corrigido no TCC final, e os números do deck seguem o P03 entregue até lá."
- *Armadilha:* dizer "é o cenário conservador" sem premissa escrita, ou tentar fazer a conta de cabeça na frente da banca.

**Q18. "O EBITDA fica positivo no Ano 3 por R$ 15 mil. Quanto o resultado aguenta se o preço cair?"**
- *Por que pergunta:* o deck diz que o ticket é a premissa que mais mexe, mas não mostra a sensibilidade.
- *Resposta sugerida:* "Aguenta pouco, e por isso o preço é a hipótese H5. Numa conta aproximada com os números anuais do P03, uma receita 10% menor já deixa o Ano 3 no negativo, e 20% a menos deixa o caixa negativo no fim do Ano 2. Vamos colocar a sensibilidade calculada na planilha no apêndice." [grupo: refazer a conta na planilha antes de citar números]
- *Armadilha:* repetir "caixa sempre positivo" sem dizer que a folga é de cerca de R$ 15 mil no fim do Ano 2.

**Q19. "Com R$ 2 mil por mês de pessoal no Ano 1, quem constrói e mantém o produto?"** (pergunta mais perigosa nº 5)
- *Por que pergunta:* o protótipo é HTML estático, sem login nem servidor; um SaaS com dado de saúde de criança exige segurança, hospedagem e suporte.
- *Resposta sugerida:* "[grupo: dizer a verdade da premissa: quem desenvolve, se os sócios trabalham sem pró-labore no Ano 1, o que os R$ 21 mil de investimento cobrem.] O protótipo serve para reduzir incerteza antes de gastar com desenvolvimento: primeiro validamos registro e preço, depois construímos o mínimo para um piloto."
- *Armadilha:* dizer que "o protótipo já é quase o produto". Não é: falta login, servidor, segurança e envio.

**Q20. "Uma escola nova por mês com R$ 600 de orçamento de vendas? Escola não compra em fevereiro nem em julho."**
- *Por que pergunta:* escolas compram em ciclo anual; o P03 distribui as vendas de forma uniforme.
- *Resposta sugerida:* "O P03 simplifica o ritmo em média mensal; na prática, as vendas devem se concentrar no fim do ano letivo, quando os contratos vencem e o orçamento é definido. A H4 pergunta a cada decisora quando o orçamento é fechado e quando vence o contrato atual. O total do ano é a premissa que importa; a sazonalidade afeta o caixa, e vamos olhar isso na planilha."
- *Armadilha:* defender que vender 1 escola por mês é fácil.

**Q21. "Churn de 2% ao mês com contratos anuais faz sentido?"**
- *Por que pergunta:* em contratos anuais, a saída se concentra na renovação.
- *Resposta sugerida:* "2% ao mês é cerca de 22% ao ano, e no P03 aparece como média mensal. Com contrato anual, a perda deve se concentrar na renovação. Não temos dado próprio de churn; o número é premissa conservadora e será revisto quando houver piloto."
- *Armadilha:* citar benchmark de churn de SaaS sem fonte.

### F. LGPD e riscos

**Q22. "Vocês vão guardar dados de saúde de crianças. Quem é o controlador, qual a base legal, onde ficam os dados?"**
- *Por que pergunta:* foi feedback explícito do P02 e é o risco que mais assusta uma diretora.
- *Resposta sugerida:* "A nossa leitura inicial é que a escola é a controladora e o e-DUC é o operador, mas isso precisa de análise jurídica, que vamos buscar antes de qualquer piloto. No protótipo os dados são fictícios e ficam só no navegador, e os textos jurídicos são ilustrativos. O que já está no desenho é o mínimo de privacidade: dado de saúde oculto por padrão, acesso registrado e perfis por papel."
- *Armadilha:* dizer que o e-DUC "está em conformidade com a LGPD".

**Q23. "A devolutiva é copiada e colada. Vai parar no WhatsApp, o canal que vocês dizem não ter controle de acesso?"**
- *Por que pergunta:* contradição entre o slide 3 e o protótipo.
- *Resposta sugerida:* "No protótipo, sim, só copia o texto: o envio não foi desenhado. É uma contradição que precisamos resolver no produto: o envio deve sair por um canal com controle, de preferência o app que a escola já usa com as famílias. Fica registrado como decisão em aberto."
- *Armadilha:* negar ou dizer que "a escola decide".

**Q24. "Se o teste H1 falhar e a professora não registrar rápido, o que sobra do negócio?"**
- *Por que pergunta:* testa se o grupo tem plano B ou só esperança.
- *Resposta sugerida:* "A decisão está escrita antes do teste: reprojetar o registro antes de qualquer outra coisa, com menos campos, voz ou 'marcar agora, completar no intervalo', e retestar. No pitch, assumiríamos a hipótese crítica como não validada. Sem registro não há histórico, então não faria sentido seguir para preço e venda antes disso."
- *Armadilha:* dizer que "não vai falhar".

### G. Equipe e execução

**Q25. "Quem do grupo toca o e-DUC depois do TCC? Alguém tem experiência com educação, venda para escolas ou desenvolvimento?"**
- *Por que pergunta:* o investidor avalia time antes de produto, e o deck não tem slide de equipe.
- *Resposta sugerida:* "[grupo: responder com a verdade: papel de cada um, experiência relevante, dedicação depois do TCC.] O que já mostramos de execução: protótipo navegável, kit de validação com critérios definidos antes e uma projeção que descartou a versão agressiva."
- *Armadilha:* prometer dedicação integral ou experiência que não existe. A diretriz do grupo é "foco em entregar o TCC"; tudo bem dizer isso.

---

## 4. Checklist da seção 8 do guia

| # | Item do checklist | Situação | O que falta | Quem resolve |
|---|---|---|---|---|
| 1 | O protótipo deixa claro como a solução funciona e qual valor entrega? | **Atendido** | Publicar o link e preencher o slide 17. Recomendado: recapturar o slide 5 sem "1,0 s" e corrigir a citação na faixa da gestão (slide 7). | Grupo |
| 2 | As funcionalidades-chave estão conectadas à dor e à proposta de valor? | **Atendido** | Slide 8 amarra cada função a uma dor ou feedback (título corrigido). Fica em aberto o canal da devolutiva para a família. | IA (título) · Grupo (canal) |
| 3 | O grupo testou ou buscou evidências sobre os aspectos mais importantes da solução? | **Parcial** | Há evidência do problema (P01) e pesquisa de mercado e preços. Falta testar o protótipo (H1 a H3) e ouvir 5 a 10 decisoras (H4, H5). | Grupo |
| 4 | Os aprendizados dos testes estão registrados e influenciaram decisões? | **Pendente** | Os aprendizados do P01 e dos feedbacks estão registrados (slides 13 e 27, corrigidos). Os dos testes do protótipo não existem ainda: preencher `validacao/06_aprendizados_e_decisoes.md`, o slide 14 e o quadro "o que mudou no protótipo". | Grupo |
| 5 | O Pitch Deck conta uma história coerente, em vez de apenas reunir informações? | **Atendido** | Arco claro; slide 13 reescrito para não atribuir às entrevistas o que veio de feedback. | IA (já feito) |
| 6 | Problema, solução, mercado, modelo de negócio e viabilidade contam a mesma tese? | **Parcial** | Regente × TAM com anos finais; TAM por aluno × SAM por escola; preço por aluno × ticket fixo por escola de 250 alunos. | Grupo (decidir o recorte) |
| 7 | Os números do pitch são consistentes com o Business Case do P03? | **Parcial** | O deck reproduz o P03 fielmente (conferido), mas a receita do P03 não fecha com escolas × ticket. Conferir a planilha e seguir a saída (a) ou (b). | Grupo |
| 8 | O pitch evidencia diferenciação e potencial de execução, sem promessas não sustentadas? | **Parcial** | Diferenciação honesta e bem delimitada. Exageros corrigidos (síntese "por regras", "perfis de acesso", "pais não pagariam", "5 nomes", "1,5 a 2,5×"). Potencial de execução não aparece: quem constrói, com que custo e com que equipe. | IA (exageros) · Grupo (execução) |
| 9 | O material está objetivo o suficiente para uma apresentação executiva? | **Parcial** | 17 slides no corpo para 9 a 10 min; existe versão de 7 min no roteiro. Confirmar o tempo da apresentação; se for 5 a 7 min, cortar o slide 8 e reduzir a demonstração. Títulos-mensagem e apêndice estão bons. | Grupo |
| 10 | O grupo sabe quais ajustes ainda precisa fazer antes da entrega final do TCC? | **Atendido** | Lista abaixo e slide 16. Falta pôr datas e responsáveis no slide 16 e incluir a conferência do P03. | Grupo |

**Resumo:** 4 atendidos, 5 parciais, 1 pendente.

---

## 5. O que ajustar antes da entrega final do TCC (em ordem de prioridade)

1. **Conferir a planilha do P03** e seguir a saída (a) ou (b) da inconsistência 1. Atualizar slides 12 e 23, a fala, `01_matriz_hipoteses.md` (H5) e `06` (seção 5).
2. **Congelar os critérios com data** em `01_matriz_hipoteses.md` e **rodar os testes** (no mínimo o plano de 3 dias). Preencher os slides 13 e 14 e o `06`, com os negativos.
3. **Ouvir pelo menos 5 decisoras** (pendência explícita do P02): valor (H4), quem decide e preço (H5), anotando também a reação a R$ 3,00 por aluno e o porte de cada escola.
4. **Decidir o recorte de mercado** (anos iniciais ou EF todo) e **harmonizar TAM e SAM** no mesmo método. Refazer os slides 9 e 22 se mudar.
5. **Escrever as premissas de execução** no apêndice do P03: quem desenvolve, pró-labore, custo para sair do protótipo para um MVP, custo da análise jurídica.
6. **Mostrar a sensibilidade do P03 ao ticket** (calculada na planilha, mês a mês) e a folga mínima de caixa.
7. **Ajustes no protótipo** (fora de `pitch/`): corrigir a citação "não tem nada formal" em `views-gestao.js`; trocar o rótulo dos textos pré-escritos da síntese; publicar o link; recapturar as telas dos slides 5 e 7 e regenerar o deck.
8. **Conferir as fontes marcadas como "conferir"** (INEP e BNCC) e **testar ou pedir demonstração** de Sineta, Skolar, Proesc, ClipEscola e Agenda Edu, para confirmar o diferencial.
9. **Decisões de narrativa para o grupo** (não alteradas nesta revisão): título do slide 2 (generalização) e do slide 4 (afirma H1 como fato); datas no slide 16; definir o canal da devolutiva e o plano mínimo de integração; incluir um slide ou uma linha de equipe, que o pitch final para investidor vai exigir.

---

## 6. Correções feitas no deck nesta revisão

`pitch/build/build_deck.js` alterado; `.pptx` e `.pdf` regenerados (29 slides) e os slides alterados conferidos como imagem. Roteiro de fala alinhado.

| Slide | Antes | Depois |
|---|---|---|
| 1 (notas) | "acontece todo começo de ano em quase toda escola" | "as professoras que entrevistamos descreveram e que acontece todo começo de ano" |
| 6 (rodapé e notas) | "montados por regras e modelos de texto, sem IA" | "textos escritos de antemão para os alunos principais (como o Lucas) e montados por regras para os demais; sem IA" |
| 8 (título) | "Cada funcionalidade responde a uma dor ouvida no P01" | "Cada funcionalidade responde a uma dor do P01 ou a um feedback" |
| 9 | "≈ 14,7 mil alunos" | "≈ 14,8 mil alunos (59 × 250)" |
| 11 (quadro e notas) | "1,5 a 2,5×" | "1,4 a 2,4×" (600 ÷ 419 e 600 ÷ 250) |
| 13 | "Pais não pagariam"; "9 entrevistas, três viradas"; "uma sem substituto"; "EduTrack era amplo demais"; "Matriz com 5 nomes"; "em andamento" | "Depois das entrevistas, os pais deixaram de ser clientes"; "As entrevistas e os feedbacks já mudaram o projeto três vezes"; "Quatro dores mapeadas; feedback: priorizar uma"; "EduTrack: comunicação, desenvolvimento e administrativo"; "4 nomes + substituto informal"; "plano, critérios e resultados no próximo slide" |
| 15 (título, cor e notas) | Preço em âmbar; título "adoção e preço"; "o protótipo já tem perfis de acesso" | Preço em vermelho; título "Adoção, LGPD e preço são os maiores riscos; cada um tem teste ou defesa"; "perfis de acesso (simulados, sem login)" |
| 17 (notas) | "Fechamento (10 s)" | "Fechamento (15 s)", como no roteiro |
| 20 (rodapé) | "1,5 a 2,5×" | "a R$ 600, … 1,4 a 2,4×" |
| 27 | "Entrevistas: pais não seriam clientes"; "a única sem substituto"; "Matriz com 5 nomes"; "(em andamento)"; "perfis de acesso" | "Depois das entrevistas, os pais deixaram de ser clientes"; "que o mercado não resolve"; "4 concorrentes e o substituto informal no corpo"; "(resultados no slide 14)"; "perfis de acesso (simulados)" |

Também: `pitch/ROTEIRO_FALA.md` (slides 1, 5 a 7, 11, 13, 15 e tabela de perguntas) e duas notas de atualização em `pitch/PESQUISA_MERCADO_CONCORRENCIA.md` (TAM a R$ 2,40; razão de 1,4 a 2,4×).
