# 01 · Matriz de hipóteses e critérios de decisão

> **Congele os critérios antes da 1ª sessão.** Combinem os limiares abaixo (podem ajustar agora, nunca depois de ver resultados) e preencham:
>
> Critérios aprovados pelo grupo em: **__/__/2026** · por: ______ · ______ · ______
>
> Se mudarem algum limiar depois de começar a testar, registrem a mudança e o motivo em `06_aprendizados_e_decisoes.md`. Critério mudado depois do resultado não é critério.

## Como ler os resultados

- Sempre como **"x de n"** (ex.: "3 de 4 professoras"), nunca como porcentagem solta. Com n ≤ 8, porcentagem passa uma falsa precisão.
- Três saídas possíveis por hipótese: **Sucesso** (sustenta a tese), **Inconclusivo** (ajustar e retestar com 2–3 pessoas) e **Fracasso** (a tese ou o produto muda). A decisão de cada saída está escrita abaixo, antes do teste.
- **Comportamento observado** (concluiu, quanto tempo levou, onde travou, o que lembrou, que compromisso aceitou) pesa mais que **opinião declarada** ("gostei", "usaria"). Opinião entra como contexto, nunca sozinha como critério.
- Conversão para amostras pequenas (arredonde sempre para cima): "80%": n=5 → 4 · n=4 → 4 · n=3 → 3. "60%": n=5 → 3 · n=4 → 3 · n=3 → 2 · n=8 → 5 · n=10 → 6. "40%": n=5 → 2 · n=8 → 4 · n=10 → 4.
- **Ajuda** = qualquer indicação do moderador sobre onde tocar ou o que fazer. Devolver a pergunta ("o que você faria agora?") não conta como ajuda. Desistir ou passar de 2 min travada = não concluiu.

---

## H1 (crítica) · A professora consegue registrar durante a aula

| | |
|---|---|
| **Hipótese** | Um registro no e-DUC é rápido e simples o bastante para caber numa pausa natural da aula, sem a professora deixar de dar atenção à turma. |
| **Por que importa** | É a hipótese crítica do P02: sem registro em aula não há histórico, síntese, dossiê nem painel. As professoras do P01 relataram gastar até 5 h/semana registrando fora da sala. |
| **Como testar** | Roteiro 02, tarefas T1 (3 a 5 registros rápidos, um deles com interrupção simulada) e T2 (registro em lote). Tempos pelo modo teste (`#/teste`). |
| **Métricas** | (a) Mediana do tempo por registro rápido, **sem contar o 1º** (o 1º é aprendizado e é reportado à parte). (b) Registros concluídos sem ajuda / total. (c) Tempo do registro em lote (turma toda + 2 exceções). |
| **Sucesso** | Mediana **≤ 15 s** **e** **≥ 80%** dos registros rápidos concluídos sem ajuda **e** lote concluído sem ajuda em **≤ 60 s** por pelo menos 80% das professoras. |
| **Fracasso** | Mediana **> 30 s** **ou** **< 60%** dos registros sem ajuda **ou** a maioria não conclui o lote sem ajuda. |
| **Inconclusivo** | Qualquer coisa entre os dois. |
| **Justificativa dos limiares** | Supondo cerca de 10 registros por dia, 15 s por registro dá 2,5 min/dia distribuídos em pausas curtas, contra até 5 h/semana relatadas no P01. Acima de 30 s, 10 registros já somam 5 min de atenção desviada da turma, e isso indica que o fluxo não é de "3 toques" como a espec promete. Lote em 60 s substitui 24 registros individuais (24 × 15 s = 6 min). São **limiares de trabalho definidos pelo grupo**, não benchmarks de mercado. |
| **Se Sucesso** | Manter o fluxo. Levar ao pitch como evidência de viabilidade de uso ("x de n registraram em até 15 s sem ajuda"). |
| **Se Inconclusivo** | Corrigir os pontos de travamento observados (ex.: rótulos, ordem dimensão/marcador) e retestar T1 com 2 a 3 professoras. |
| **Se Fracasso** | Reprojetar o registro antes de qualquer outra coisa: menos campos, registro por voz, registro "para depois" (marcar o aluno em 1 toque e completar no intervalo). No pitch, assumir a hipótese crítica como **não validada** e mostrar o plano. |
| **Limite do teste** | O teste mostra se a professora **consegue** registrar rápido (condição necessária). Ele **não** prova que ela **vai** registrar numa aula real, com 25 crianças, ao longo de semanas. Isso só um piloto de campo mostra. Escrevam isso no pitch. |

Contexto declarado (não é critério, só ajuda a interpretar): "Em que momento da sua aula isso caberia, se coubesse?" Uma resposta específica ("quando eles estão copiando do quadro") é sinal melhor que "a qualquer hora".

---

## H2 · O histórico preservado é útil na troca de turma

| | |
|---|---|
| **Hipótese** | A professora que recebe a turma encontra rápido, no dossiê e na linha do tempo, informações que hoje só chegam por "conversa de corredor" (ou não chegam) e mudaria algo na sua prática por causa delas. |
| **Por que importa** | É a dor principal do projeto (2/2 professoras no P01) e o diferencial frente aos concorrentes. |
| **Como testar** | Roteiro 02, T3 (encontrar o histórico de 2024 de um aluno) e T5 (ler por 2 min o dossiê de um aluno que vai receber, fechar a tela e contar o que lembra). Antes, a pergunta de contexto sobre como ela recebe essas informações hoje. |
| **Gabarito (definir antes do teste)** | No protótipo pronto, escolham o aluno do dossiê do 5º A usado na T5 e anotem **3 pontos-chave** que o dossiê precisa transmitir (ex.: uma atenção de saúde, uma dificuldade, uma estratégia que funciona). Aluno: ______ · Pontos: 1) ______ 2) ______ 3) ______ |
| **Métricas** | (a) T3: encontrou sem ajuda? Em quanto tempo? (b) T5: quantos dos 3 pontos-chave lembrou espontaneamente; lembrou a atenção de saúde? (c) Na pergunta "o que você faria diferente na 1ª semana com esse aluno?", citou uma ação concreta ligada ao dossiê? |
| **Sucesso** | **≥ 80%** das professoras encontram o histórico na T3 sem ajuda em **≤ 90 s** **e** lembram **≥ 2 de 3** pontos-chave (incluindo a atenção de saúde) **e** **≥ 60%** citam uma ação concreta que tomariam por causa do dossiê. |
| **Fracasso** | **< 60%** lembram 2 pontos-chave **ou** a maioria diz, sem ser perguntada sobre isso, que já recebe essas informações de outro jeito suficiente / que não leria antes do ano começar. |
| **Inconclusivo** | Entre os dois (ex.: lembram, mas não citam ação concreta). |
| **Justificativa dos limiares** | 90 s ≈ tempo de responder a uma pergunta de mãe ou coordenadora sem interromper a conversa. Lembrar 2 de 3 pontos depois de 2 min de leitura mostra que o dossiê comunica o essencial. A atenção de saúde é obrigatória porque esquecer uma alergia é o erro mais caro. |
| **Se Sucesso** | Dossiê vira a demonstração central do pitch (é a dor principal e sem substituto). |
| **Se Inconclusivo** | Redesenhar o topo do dossiê (resumo de 3 linhas: atenções, o que funciona, pendências) e retestar com 2 professoras. |
| **Se Fracasso** | Se o problema é **compreensão** (não lembram): mudar o formato do dossiê. Se o problema é **valor** (já resolvem de outro jeito, não leriam): rever a dor principal no pitch. Isso contraria a tese central e precisa aparecer em `06`. |

---

## H3 · A síntese do período economiza tempo no fechamento

| | |
|---|---|
| **Hipótese** | Com a síntese sugerida a partir dos registros, a professora fecha o período de um aluno (síntese + devolutiva à família) em bem menos tempo do que hoje, aproveitando o texto como base. |
| **Por que importa** | É o retorno imediato para quem registra: se registrar não devolve tempo à professora, a adesão (H1) cai. Liga-se também à dor "comunicação reativa e genérica" (6/6 responsáveis). |
| **Como testar** | Antes das tarefas, a pergunta de linha de base: "Na última vez que você fez o parecer/fechamento de um aluno, quanto tempo levou para um aluno?". Depois, a T4: fechar o período do aluno-exemplo e gerar a devolutiva (cronômetro do anotador). |
| **Métricas** | (a) Tempo da T4, do início até "concluído". (b) Comportamento com a síntese: **manteve como base** (editou menos da metade) / **reescreveu** (apagou ou trocou mais da metade) / **não usou**. (c) Tempo atual declarado (linha de base). |
| **Sucesso** | **≥ 80%** mantêm a síntese como base **e** mediana da T4 **≤ 5 min** **e** **≤ 50%** do tempo atual declarado. |
| **Fracasso** | **≥ 60%** reescrevem ou descartam a síntese **ou** a maioria diz que não enviaria a devolutiva à família sem reescrever. |
| **Inconclusivo** | Entre os dois (ex.: mantêm a síntese, mas o tempo não cai pela metade). |
| **Justificativa dos limiares** | 5 min × 24 alunos = 2 h por período para a turma inteira. Metade do tempo atual é um ganho que a professora percebe sem precisar medir. Reescrever a maior parte significa que a síntese não está poupando trabalho. |
| **Se Sucesso** | Usar no pitch como o "porquê a professora registra": registrar devolve tempo no fechamento. |
| **Se Inconclusivo** | Ajustar o formato da síntese conforme as edições observadas (o que elas sempre mudam?) e retestar. |
| **Se Fracasso** | Reposicionar a síntese como "rascunho/lista de evidências" e não texto pronto. Rever se o fechamento é argumento de valor para a professora. |
| **Limites do teste** | A síntese do protótipo é **texto pré-escrito**, não gerada de verdade. O teste valida o **conceito e o formato**, não a qualidade de uma síntese automática real. A comparação de tempo é entre algo medido (T4) e algo declarado (linha de base): é uma comparação indicativa. |

---

## H4 · A gestão enxerga valor suficiente para pagar (e é ela quem decide)

| | |
|---|---|
| **Hipótese** | A diretora/proprietária identifica no painel e no dossiê um uso concreto para decisões da escola, trata o problema como prioridade para 2027 e é quem decide (ou conduz) a compra. |
| **Por que importa** | O modelo é B2B: quem paga é a escola. No P02 o papel de decisora é hipótese (só 1 diretora entrevistada). Pendência do P02: ouvir 5 a 10 decisores. |
| **Como testar** | Roteiro 03. **Antes** da demonstração: "quais os 3 maiores problemas de gestão da escola hoje?" (sem citar o e-DUC). Depois da demonstração: "o que você faria com essa informação na segunda-feira?", quem decide e como compra, objeções, e o pedido de um próximo passo concreto. |
| **Métricas** | (a) O tema "acompanhamento pedagógico / histórico do aluno" aparece **espontaneamente** entre os 3 problemas (antes da demo)? (b) Após a demo, cita **sem sugestão** pelo menos 1 decisão ou ação concreta que tomaria com o painel/dossiê? (c) Maior degrau de compromisso aceito (ver escada no roteiro 03). (d) Quem decide, quem influencia, quando o orçamento é definido, quando vence o contrato atual. |
| **Sucesso** | **≥ 60%** das decisoras citam uma decisão concreta sem sugestão **e** **≥ 40%** aceitam um compromisso **médio ou forte** (reunião com a equipe para testar, escola piloto, carta de intenção). |
| **Fracasso** | **≤ 1** decisora cita uso concreto **ou** a maioria diz que o sistema que já usa faz o mesmo **ou** nenhuma aceita nada além de "me manda um material". |
| **Inconclusivo** | Entre os dois (ex.: veem valor, mas nenhuma topa um passo concreto). |
| **Sobre quem decide** | Se em **≥ 50%** das escolas a decisão passa por outra pessoa (mantenedora, rede, coordenação pedagógica, sócio), o canal de venda e o pitch mudam: o "cliente" é outro e precisa estar no próximo teste. |
| **Justificativa dos limiares** | Citar uma decisão concreta sem sugestão separa "achei bonito" de "vou usar". Compromisso tem custo para quem aceita (tempo, nome, reputação), por isso vale mais que opinião. 40% de compromisso médio/forte com um protótipo, sem produto real, é uma meta exigente mas defensável. |
| **Se Sucesso** | Pitch passa a ter evidência de demanda do pagador (com o número de decisoras e o tipo de compromisso). As escolas que aceitaram viram a lista de pilotos do "próximos passos". |
| **Se Inconclusivo** | Investigar a objeção mais frequente e ajustar a proposta (ex.: provar valor primeiro com uma turma). |
| **Se Fracasso** | Rever a tese de que a gestão paga pelo pedagógico. Se "o ERP já faz", descobrir qual funcionalidade e rever o diferencial ("o ERP registra a operação; o e-DUC interpreta a trajetória") no quadro de concorrência. |
| **Amostra** | Com menos de 5 decisoras, o resultado é **sinal preliminar** e assim deve ser apresentado. A pendência dos 5–10 decisores só fica quitada com 5 ou mais. |

---

## H5 · A escola aceita pagar o preço do P03

| | |
|---|---|
| **Hipótese** | Escolas privadas de ensino fundamental (100 a 800 alunos) aceitam pagar cerca de **R$ 600/mês por escola** (premissa do Ano 1 no P03, para ~250 alunos, = **R$ 2,40/aluno/mês**, preço de referência definido pelo grupo em 06/12/2026). |
| **Por que importa** | O ticket é a premissa que mais mexe na projeção (receita de R$ 39 mil / 131 mil / 266 mil). Concorrentes de agenda/gestão cobram de ~R$ 1,37 a ~R$ 2,90 por aluno ou valores fixos de R$ 179 a 379/mês (Skolar) e R$ 300/mês (Sculi), e o e-DUC provavelmente seria um **custo adicional** a eles. |
| **Como testar** | Roteiro 03, bloco de preço: (1) quanto pagam hoje por sistemas; (2) 4 perguntas de faixa no estilo Van Westendorp simplificado, **antes** de revelar qualquer preço; (3) reação ao preço de referência; (4) pedido de compromisso. |
| **Métricas** | Para cada decisora, converter as respostas para **R$/aluno/mês** (dividir pelo nº de alunos da escola dela). Registrar: "barato demais", "bom negócio", "caro mas consideraria", "caro demais". Reação literal ao preço de referência. Compromisso aceito. |
| **Sucesso** | Para **≥ 60%** das decisoras, R$ 2,40/aluno fica **acima** do "barato demais" e **até** o "caro mas consideraria" **e** pelo menos **1** decisora aceita compromisso forte (escola piloto com preço combinado para depois, ou carta de intenção). |
| **Fracasso** | Para **≥ 50%**, R$ 2,40/aluno é igual ou maior que o "caro demais" **ou** nenhuma decisora aceita qualquer compromisso. |
| **Inconclusivo** | Entre os dois. |
| **Justificativa dos limiares** | Com 5 a 10 respostas não dá para traçar curvas de Van Westendorp. Dá para ver, pessoa a pessoa, se o preço cai dentro da faixa que ela mesma considera aceitável. 60% indica que a maioria do público aceita o preço. Compromisso forte é a única evidência que se aproxima de disposição real a pagar. |
| **Se Sucesso** | Manter o ticket do P03 e citar no pitch: "x de n decisoras situaram R$ 2,40/aluno na faixa aceitável; y aceitaram ser piloto". |
| **Se Inconclusivo** | Manter o ticket, mas apresentar no pitch como premissa em validação e testar a sensibilidade no P03 com o ticket na mediana do "bom negócio". |
| **Se Fracasso** | Recalcular o P03 com o ticket na **mediana do "caro mas consideraria"** (ou menor) e ver o efeito no EBITDA e no ponto de equilíbrio. Considerar preço fixo por escola, plano de entrada ou cobrar implantação à parte. Registrar em `06`, seção "Impacto nas premissas do P03". |
| **Cuidados** | Pergunte na unidade que a decisora usa (por mês para a escola) e converta depois. Não revele R$ 600 antes das 4 perguntas (ancoragem). Preço declarado costuma ser mais alto que o pago de fato: trate como teto otimista. |

---

## Resumo dos limiares (para colar no slide de validação)

| Hipótese | Sucesso | Fracasso |
|---|---|---|
| H1 · registro em aula | Mediana ≤ 15 s (sem o 1º registro); ≥ 80% sem ajuda; lote ≤ 60 s | Mediana > 30 s ou < 60% sem ajuda |
| H2 · histórico na troca de turma | ≥ 80% acham o histórico em ≤ 90 s; lembram ≥ 2 de 3 pontos-chave (com a saúde); ≥ 60% citam ação concreta | < 60% lembram 2 pontos ou a maioria já resolve de outro jeito |
| H3 · síntese no fechamento | ≥ 80% mantêm a síntese como base; T4 ≤ 5 min e ≤ 50% do tempo atual | ≥ 60% reescrevem/descartam a síntese |
| H4 · valor para a gestão | ≥ 60% citam decisão concreta sem sugestão; ≥ 40% aceitam compromisso médio/forte | ≤ 1 cita uso concreto ou "o sistema atual já faz" ou ninguém aceita passo concreto |
| H5 · preço | R$ 2,40/aluno na faixa aceitável de ≥ 60%; ≥ 1 compromisso forte | R$ 2,40/aluno ≥ "caro demais" para ≥ 50% ou nenhum compromisso |

## O que este conjunto de testes **não** permite concluir

- Não estima taxas para o mercado ("80% das professoras do Brasil..."). Mostra **direção** e **problemas**.
- Não prova adoção ao longo do tempo (H1 em aula real) nem disposição real a pagar (H5). Isso só piloto e venda mostram.
- Participantes do P01 já conhecem o grupo e a ideia: tendem a ser gentis. Prefiram ao menos 1 professora e 1 decisora novas, e deem mais peso a comportamento e compromisso.
