# e-DUC: pesquisa de mercado e concorrência (insumo para o pitch do P04)

> Levantamento feito em 06/12/2026. Material de apoio para montar os slides: o detalhe fica aqui, o slide leva só o essencial.
>
> **Legenda de origem de cada número**
> - **[OFICIAL]**: INEP/MEC, Cetic.br, legislação.
> - **[FORNECEDOR]**: site, central de ajuda ou material de imprensa da própria empresa (é autodeclarado).
> - **[TERCEIRO]**: imprensa, consultoria ou agregador.
> - **[ESTIMATIVA]**: conta feita por nós, com a premissa escrita ao lado.
> - **[GRUPO]**: evidência das entrevistas do P01.
>
> **Como a pesquisa foi feita, e o limite dela:** neste ambiente, o acesso direto aos PDFs do INEP e de alguns sites (download.inep.gov.br, lumnieducacao.com.br, fundacaotelefonicavivo.org.br) foi bloqueado. Por isso os números foram lidos nos trechos dos documentos que a ferramenta de busca devolve. Os valores do INEP batem entre si (as somas fecham), mas **antes da banca vale abrir o PDF das Notas Estatísticas 2025 e conferir as tabelas citadas** (ver itens marcados com "conferir").

---

## 1. Dimensionamento de mercado

### 1.1 Dados de base

| Dado | Valor | Ano | Origem |
|---|---|---|---|
| Escolas de educação básica (todas as redes) | 178.766 | 2025 | [OFICIAL] INEP, Notas Estatísticas do Censo Escolar 2025 |
| Escolas da rede privada (todas as etapas) | 41.746 | 2025 | [OFICIAL] INEP, Notas Estatísticas 2025. A tabela veio sem rótulo no trecho da busca, então é preciso **conferir**. O estudo da Lumni, feito com os microdados, usa a mesma base de 41.746 |
| Escolas com ensino fundamental (todas as redes) | 119.244 (públicas 94.561 + privadas 24.683) | 2025 | [OFICIAL] INEP, Notas Estatísticas 2025 |
| **Escolas privadas com ensino fundamental** | **24.683** | 2025 | [OFICIAL] idem |
| Escolas privadas com anos iniciais do EF | 23.691 (eram 24.182 em 2024) | 2025 | [OFICIAL] idem. O trecho veio de tabela de série histórica, então é preciso **conferir** o ano |
| Escolas privadas com anos finais do EF | 14.634 (eram 14.771 em 2024) | 2025 | [OFICIAL] idem |
| Matrículas privadas nos anos iniciais | 2.820.838 (19,4% de 14.514.244) | 2025 | [OFICIAL] idem |
| Matrículas privadas nos anos finais | 1.951.127 (17,3% de 11.292.523) | 2025 | [OFICIAL] idem |
| **Matrículas privadas no EF (soma)** | **4.771.965** | 2025 | [ESTIMATIVA] soma das duas linhas acima |
| Matrículas na rede privada (educação básica) | 9.245.384 (queda de 2,9% sobre os ~9,5 mi de 2024) | 2025 | [OFICIAL] INEP, Notas Estatísticas 2025. O total de 9.245.384 foi lido via Jeduca |
| Média de matrículas de EF por escola privada com EF | ~193 | 2025 | [ESTIMATIVA] 4.771.965 ÷ 24.683. Conta só o EF; a escola pode ter também educação infantil e ensino médio |

**Distribuição por porte:** **não há dado oficial publicado por porte** (o INEP não traz faixas de matrícula nas Notas Estatísticas; seria preciso processar os microdados). A melhor fonte encontrada é um estudo de mercado da Lumni, feito com os microdados do Censo Escolar 2025 e que cobre **todas as escolas privadas, sem recorte por etapa** [TERCEIRO]:

| Faixa (matrículas totais da escola) | Escolas privadas | % |
|---|---|---|
| Até 50 | 8.085 | 19,4% |
| 51 a 100 | 9.455 | 22,6% |
| 101 a 200 | 10.448 | 25,0% |
| 201 a 500 | 9.484 | 22,7% |
| 501 a 1.000 | 3.278 | 7,9% |
| Mais de 1.000 | 996 | 2,4% |
| **Total** | **41.746** | 100% |

(As faixas somam exatamente 41.746, o mesmo total do INEP.)

### 1.2 TAM, SAM e SOM (de baixo para cima)

Ticket do P03: R$ 600 a R$ 750 por escola por mês, ou seja, **R$ 7.200 a R$ 9.000 por escola por ano**.

**TAM: todas as escolas privadas com ensino fundamental** [OFICIAL × ticket P03]
- 24.683 escolas × R$ 7.200 = **R$ 177,7 milhões/ano** (ticket de R$ 600)
- 24.683 escolas × R$ 9.000 = **R$ 222,1 milhões/ano** (ticket de R$ 750)
- Checagem por aluno (modelo "SaaS por aluno/mês" do Canvas): 4.771.965 matrículas de EF × R$ 2,50–3,00 × 12 = **R$ 143,2 a R$ 171,8 milhões/ano**. A conta por aluno sai menor e é a mais prudente para o slide, porque escolas pequenas não pagariam R$ 600.
- *Atualização (06/12/2026):* com o preço de referência decidido pelo grupo, R$ 2,40 por aluno/mês, a conta por aluno fica em 4.771.965 × R$ 2,40 × 12 ≈ **R$ 137,4 milhões/ano**, que é o número usado no deck.

**SAM: escolas privadas com EF e 100 a 800 alunos** [ESTIMATIVA, porque não existe dado oficial por porte]
- Premissa 1: a fatia de escolas de 101 a 800 alunos é a mesma no total da rede privada e nas escolas com EF.
- Premissa 2: dentro da faixa de 501 a 1.000, as escolas se distribuem de forma uniforme, então 60% delas (501 a 800) entram. Isso tende a subestimar, porque há mais escolas na parte baixa da faixa.
- Conta: 10.448 + 9.484 + (3.278 × 0,6 = 1.967) = 21.899 escolas, que são 52,5% de 41.746.
- **SAM base = 24.683 × 52,5% ≈ 12.950 escolas.**
- Teto: as escolas só de educação infantil (41.746 − 24.683 = 17.063) tendem a ser pequenas, então quase todas as 21.899 escolas de 101 a 800 alunos podem ter EF. **Teto ≈ 21.900 escolas.** Para o slide, usar a base (~13 mil), que é o número conservador.
- Em R$: 12.950 × R$ 7.200 a R$ 9.000 = **R$ 93,3 a R$ 116,6 milhões/ano** (no teto: R$ 157,7 a R$ 197,1 milhões/ano).

**SOM: o que o P03 projeta** [GRUPO / P03]
- 59 escolas ativas no fim do Ano 3.
- 59 ÷ 12.950 = **0,46% do SAM base** (0,27% do SAM teto; 0,24% do TAM).
- Receita recorrente anualizada no fim do Ano 3: 59 × R$ 750 × 12 = **R$ 531 mil/ano**.
- Alunos alcançados, supondo ~250 alunos por escola como no P03: 59 × 250 ≈ 14.750, ou 0,31% das matrículas privadas de EF.

> **Atenção, possível inconsistência no P03, a conferir pelo grupo:** a receita do Ano 3 no P03 é de R$ 266 mil. Com a base indo de 31 para 59 escolas ao longo do ano (média de ~45) e ticket de R$ 750, a receita esperada ficaria perto de R$ 405 mil. O mesmo ocorre no Ano 2: média de ~21 escolas × R$ 700 × 12 ≈ R$ 176 mil, contra R$ 131 mil no P03. Pode ser uma escolha deliberada (ex.: escolas entrando em piloto ou com desconto). Se for, vale explicitar no apêndice, porque a banca pode fazer essa conta.

**Mensagem para o slide (sugestão):** "≈ 24,7 mil escolas privadas têm ensino fundamental (INEP 2025). Nosso recorte, de 100 a 800 alunos, soma cerca de 13 mil escolas (estimativa). Meta de 59 escolas no Ano 3, menos de 0,5% do recorte."

---

## 2. Por que agora

Quatro argumentos com fonte, mais um que vem da evidência do próprio grupo. Para o slide, sugerimos usar os argumentos 1, 2 e 3; o 4 e o 5 ficam no apêndice ou na fala.

**1. A proteção de dados de crianças ficou mais exigente, e o registro informal é o mais exposto.** [OFICIAL]
- A LGPD (Lei 13.709/2018), no art. 14, exige que o tratamento de dados de crianças e adolescentes seja feito no seu **melhor interesse**. O Enunciado CD/ANPD nº 1/2023 admite as bases legais dos arts. 7º e 11, mas mantém o melhor interesse como critério que prevalece.
- O **ECA Digital** (Lei 15.211/2025) entrou em vigor em **17/03/2026** e foi regulamentado pelo Decreto 12.880/2026. A ANPD foi transformada em agência reguladora (Lei 15.352/2026), e as multas chegam a 10% do faturamento, limitadas a R$ 50 milhões por infração.
- Leitura honesta: o ECA Digital mira sobretudo plataformas e serviços digitais acessados por crianças. **Se ele se aplica diretamente a uma ferramenta B2B usada por professoras, isso precisa de análise jurídica.** O que é certo é o aumento do escrutínio. Hoje, observações sobre comportamento, saúde e família ficam em caderno, pasta física e WhatsApp, sem controle de acesso, e é aí que o e-DUC oferece perfis de acesso, sinalização de dado sensível e registro de acessos.
- Isso é também um **risco nosso**, como pediu o feedback do P02: o e-DUC concentra exatamente esse tipo de dado.

**2. A BNCC tornou obrigatório desenvolver competências que não cabem na nota.** [OFICIAL]
- A Resolução CNE/CP nº 2/2017 institui a BNCC, de cumprimento obrigatório também pelas escolas privadas. Ela define competência como a mobilização de conhecimentos, habilidades (inclusive socioemocionais), atitudes e valores. As competências gerais 8 (autoconhecimento e autocuidado), 9 (empatia e cooperação) e 10 (responsabilidade e cidadania) são de natureza socioemocional.
- A introdução da BNCC também orienta as escolas a usar procedimentos de **avaliação formativa** e a tomar esses registros como referência para melhorar o desempenho. *A redação literal desse trecho não pôde ser reconferida online nesta sessão; conferir no PDF oficial da BNCC antes de citar entre aspas.*
- Ligação com o e-DUC: diário de classe e boletim registram nota e frequência. Acompanhar dimensões como socioemocional e comportamento, e mostrar sua evolução, pede registro contínuo e qualitativo.

**3. As escolas privadas já estão digitalizadas, então adotar um sistema novo deixou de ser barreira, mas a vaga de ERP e agenda está ocupada.** [OFICIAL]
- Pela TIC Educação 2025 (Cetic.br, indicador E1D), 93% das escolas de ensino fundamental e médio usam programas, sistemas ou plataformas digitais na gestão. Nas particulares o índice é de 88%; nas que têm até 50 matrículas, 81%.
- Implicação: a escola-alvo já tem ERP ou agenda. O e-DUC precisa se posicionar como **camada complementar** (o que já está em "fora do escopo" da especificação), não como substituto.

**4. A rede privada perdeu alunos, e reter famílias pesa mais.** [OFICIAL + interpretação nossa]
- A rede privada caiu 2,9% em matrículas entre 2024 e 2025, de ~9,5 mi para ~9,2 mi (INEP). Nos anos iniciais a queda foi de 0,8% (de 2.844.160 para 2.820.838).
- Há projeção de consultoria indicando que a rede privada regular cairia de ~8,2 mi para ~6,5 mi de matrículas até 2040 por efeito demográfico [TERCEIRO: fonte fraca, uma republicação sem o estudo original; não usar no slide].
- A relação com o e-DUC é **interpretação nossa, não dado**: com menos alunos disputados, mostrar à família um acompanhamento individual e contínuo vira argumento de retenção. Não encontramos pesquisa que comprove que isso reduz evasão.

**5. Os contratos anuais de apps de agenda abrem uma janela de troca no fim do ano letivo.** [GRUPO, 1 caso]
- A diretora entrevistada (Carine) relatou que o contrato do app usado pela escola (Minha Escola) termina no fim do ano. **É evidência de um único caso.** Não encontramos fonte pública sobre a duração típica desses contratos: a Sculi e o Skolar anunciam ausência de multa e de fidelidade, o Sineta oferece plano anual e o SIS Educação tem planos mensal, semestral e anual.

---

## 3. Matriz de concorrência

### 3.1 Quem é quem e preço público

Preços conferidos em 06/12/2026 nos sites dos fornecedores, via busca. "Confirmado" quer dizer que o valor aparece no site oficial na data; "não confirmado" quer dizer que ele vem só de terceiros ou não foi encontrado.

| Alternativa | O que é / foco | Porte e tração (fonte) | Preço público | Status do preço |
|---|---|---|---|---|
| **Agenda Edu** (Bemobi) | SuperApp de comunicação escola-família: diário do aluno, comunicados, pagamentos e matrícula | +3.000 escolas, 3,5 mi de usuários (release Bett 2026) [FORNECEDOR] | Não publicado | **Não encontrado** |
| **ClassApp** (Arco/isaac; parte do Meu Arco desde mai/2026) | Agenda digital e comunicação; integra com ERPs (Sponte, Activesoft etc.) | "+2.500 escolas" numa página e "+1.000" em outra [FORNECEDOR, inconsistente] | Capterra: a partir de R$ 245 por mês; TechTudo (antigo): R$ 900 de adesão + R$ 1/aluno/mês | **Não confirmado** (só terceiros) |
| **ClipEscola** | Agenda digital + diário de classe; cobrança via ClipPag; diz que "não é ERP" | não encontrado | Sob consulta. Promoção no site: R$ 1/aluno/mês nos 12 primeiros meses (agenda + diário) | Sob consulta; promoção **confirmada** em clipescola.com (06/12/2026) |
| **Skolar** | Agenda digital com IA (assistente "Sky"); forte em educação infantil | não encontrado | Start R$ 179 (até 20 alunos) · Plus R$ 279 (até 100) · Pro R$ 379 (até 200) · acima de 200 alunos, sob consulta | **Confirmado** em skolar.com.br (06/12/2026). Correção ao CONTEXTO: as faixas são de 20, 100 e 200 alunos |
| **Sineta** | Sistema de gestão "para escolas de 50 a 500 alunos": agenda, diário, boletim, financeiro, rematrícula | não encontrado | Grátis até 50 alunos; depois R$ 2,90 (do 51º ao 100º aluno), R$ 1,99 (até o 200º), R$ 1,49 (até o 300º), R$ 0,99 (acima); plano anual = 12 meses pelo preço de 10 | **Confirmado** em sineta.com.br (06/12/2026) |
| **Sculi** | Agenda simples: recados com confirmação de leitura, calendário, link para WhatsApp | não encontrado | R$ 300/mês para a escola inteira, sem fidelidade | **Confirmado** em sculi.com.br (06/12/2026) |
| **SIS Educação** | Sistema de gestão: diário de classe, matrículas, boletins, histórico escolar, apps | não encontrado | R$ 1,49 (mensal) / R$ 1,43 (semestral) / R$ 1,37 (anual) por matrícula/mês; mínimo de 50 | **Confirmado** em siseducacao.com.br (06/12/2026) |
| **Proesc** | ERP escolar (acadêmico + financeiro; Proesc Pay/Bank) | Captou R$ 8 mi (pré-Série A, Square Knowledge Ventures, 2023); faturou R$ 7,5 mi em 2022 [TERCEIRO: Baguete, Startups.com.br] | Não publicado | **Não encontrado** |
| Layers | SuperApp: comunicação, vendas e integração de sistemas | +1.800 escolas privadas e 7.600 públicas (jul/2025) [TERCEIRO]; captou R$ 112 mi [TERCEIRO] | Não publicado | Não encontrado |
| Sponte (TOTVS) | ERP para educação básica, idiomas e cursos; BI "Sponte Analytics" | não encontrado | Não publicado | Não encontrado |
| iScholar | ERP educacional: financeiro, BI, diário, boletim | +200 mil alunos [TERCEIRO, não verificado] | Não publicado | Não encontrado |
| Activesoft (Arco/isaac) | ERP acadêmico/financeiro + app "Agenda Activesoft" | não encontrado | Não publicado | Não encontrado |
| Escola em Movimento | Agenda digital; boletos e boletim via integração com Wpensar | não encontrado | Não publicado | Não encontrado |
| Geekie | Plataforma de aprendizagem adaptativa com IA; relatórios de desempenho por aluno e turma | "+5 mil escolas" (Salesforce) contra "630 escolas parceiras" (Startupi) [TERCEIRO, divergente] | Não publicado | Não encontrado |
| Diário Escola (Mongaba) | App de agenda para educação infantil | pouca informação pública | Não publicado | Não encontrado. **Não avaliado** na matriz |
| **Caderno, planilha, WhatsApp, modelo em Word** | Substitutos informais; a passagem de turma é feita em "conversa de corredor" [GRUPO] ou com modelos prontos de relatório de transição baixados da internet | — | Grátis | — |

**Âncora de preço para uma escola de 250 alunos** [ESTIMATIVA a partir dos preços confirmados]:

| Alternativa | Custo/mês | Conta |
|---|---|---|
| ClipEscola (promoção, 12 meses) | ~R$ 250 | 250 × R$ 1 |
| Sculi | R$ 300 | preço fixo por escola |
| SIS Educação (plano anual) | ~R$ 343 | 250 × R$ 1,37 |
| Sineta | ~R$ 419 (~R$ 349 no plano anual) | 50 grátis + 50 × 2,90 + 100 × 1,99 + 50 × 1,49, lendo as faixas como marginais |
| Skolar | sob consulta (o plano Pro, até 200 alunos, custa R$ 379) | — |
| **e-DUC (P03)** | **R$ 600–750** | — |

**Leitura honesta:** o e-DUC sairia **1,5 a 2,5 vezes mais caro que um sistema de gestão completo e barato** como o Sineta ou o SIS Educação, e o dobro de uma agenda simples (só com o ticket do Ano 1, R$ 600, a razão vai de 1,4× o Sineta a 2,4× a promoção do ClipEscola; é esse intervalo que o deck usa). Ou o valor percebido do histórico e do dossiê justifica isso, ou o ticket precisa cair. **Esse é o ponto mais importante a validar nas entrevistas com 5 a 10 decisores.**

### 3.2 Avaliação por critério

Escala: **Sim** / **Parcial** / **Não** / **Não encontrado**. "Não encontrado" quer dizer que não achamos evidência em fonte pública; **não quer dizer que o recurso não exista**. Tudo o que vem de fornecedor é autodeclarado.

| Alternativa | Comunicação com a família | Gestão adm./financeira | Diário / registro pedagógico | Histórico longitudinal que atravessa os anos | Dossiê de passagem de turma | Indicadores pedagógicos para a gestão |
|---|---|---|---|---|---|---|
| **Agenda Edu** | **Sim** (comunicados, diário enviado às famílias, mural, calendário) | **Parcial** (pagamentos de mensalidade, matrícula e recorrência via Bemobi; não é ERP acadêmico) | **Parcial** ("Diário do aluno": rotina e ocorrências de comportamento, frequência e material; exporta por aluno e período) | **Parcial**: a central de ajuda diz que, "no histórico, família e escola conseguem acompanhar os avanços e dificuldades dos alunos". Não encontramos visão plurianual entre turmas nem síntese | Não encontrado | Não encontrado (só relatórios de leitura de comunicados) |
| **ClassApp / Meu Arco** | **Sim** (mensagens, enquetes, formulários, confirmação de leitura, relatórios de rotina) | **Parcial** (boletos, contratos e autorizações; financeiro via isaac no Meu Arco) | **Parcial** ("relatórios personalizados sobre atividades de turma", diário de turma) | Não encontrado | Não encontrado | Não encontrado. **Ponto de atenção:** a Arco anunciou que o Meu Arco "no futuro incluirá funcionalidades pedagógicas para professores e estudantes" |
| **ClipEscola** | **Sim** | **Parcial** (cobrança via ClipPag; histórico escolar da secretaria; declara não ser ERP) | **Sim** (diário de classe com frequência, notas, conteúdo e **ocorrências**) | **Parcial**: "cada ocorrência fica registrada numa ficha com histórico por aluno", acessível à coordenação; histórico escolar oficial das etapas cursadas. Não encontramos linha do tempo de desenvolvimento | Não encontrado | **Parcial**: anuncia "painéis com indicadores pedagógicos atualizados" e relatórios de desempenho e comportamento (autodeclarado) |
| **Skolar** | **Sim** (agenda com confirmação de abertura; a IA rascunha comunicados) | Não encontrado | **Sim**: diário individual por aluno; a IA transforma um relato falado (ex.: queda no recreio) em diário "registrado pra histórico pedagógico"; "Preencher com IA" marca a rotina a partir de poucas frases | **Parcial**: registros ficam como histórico pedagógico do aluno; não encontramos visão de vários anos | Não encontrado | **Parcial**: a IA gera relatórios "que avaliam o bem-estar e desempenho escolar… e sugerem ações"; painel "Pulso" de bem-estar das crianças semana a semana (planos Plus e Pro) |
| **Sineta** | **Sim** (agenda, app dos pais com boletim, frequência e agenda) | **Sim** (mensalidades, régua de cobrança, inadimplência, rematrícula, contrato digital, documentos de secretaria) | **Sim** (diário de classe, chamada, avaliações e boletim; diário da educação infantil) | **Parcial**: histórico escolar oficial; "competências granulares" por aluno ("sabe área, não sabe perímetro") | Não encontrado | **Parcial**: painel com faltas repetidas, comunicados sem leitura e mensalidades vencidas; competências por aluno |
| **Sculi** | **Sim** (recados com leitura, calendário, conversa) | Não encontrado | Não encontrado | Não encontrado | Não encontrado | Não encontrado |
| **SIS Educação** | **Parcial** (apps) | **Parcial** (matrículas e secretaria; financeiro não encontrado) | **Sim** (diário de classe online, boletins) | **Parcial** (histórico escolar oficial: notas e frequência por ano) | Não encontrado | Não encontrado |
| **Proesc** | **Parcial** (comunicação com pais integrada às notas) | **Sim** (ERP + Proesc Pay/Bank) | **Sim**: diário online com códigos da BNCC, funciona offline; **ocorrências positivas e negativas por aluno, com data e descrição** | **Parcial, e é o mais próximo entre os ERPs**: histórico escolar, **"relatório descritivo do aluno"** e **"ficha de habilidades por aluno ou por turma"**. Como ERP, guarda todos os anos, mas não encontramos uma visão de trajetória que junte esses registros | Não encontrado | **Parcial**: relatórios de rendimento e evasão, cobertura da BNCC por série, alunos para recuperação, resumo anual (acadêmicos, não de desenvolvimento) |
| Layers | **Sim** | **Parcial** (visão financeira, e-commerce) | **Parcial** ("notas e registros acadêmicos") | Não encontrado | Não encontrado | Não encontrado |
| Sponte (TOTVS) | Não encontrado | **Sim** | **Sim** (diário de classe; notas, conteúdos e frequência) | **Parcial** (histórico escolar) | Não encontrado | **Parcial** (BI Sponte Analytics; análise de evasão) |
| iScholar | Não encontrado | **Sim** (cobrança, réguas, BI) | **Sim** (diário, boletim online, "relatórios pedagógicos") | Não encontrado | Não encontrado | **Parcial** (BI) |
| Activesoft | **Parcial** (app Agenda Activesoft) | **Sim** | **Sim** (ERP acadêmico) | Não encontrado | Não encontrado | Não encontrado |
| Escola em Movimento | **Sim** | **Parcial** (boletos via Wpensar) | **Parcial** (diário na agenda) | Não encontrado | Não encontrado | Não encontrado |
| Geekie | **Parcial** (pais acessam) | Não | **Não** (os dados vêm de atividades e avaliações do aluno, não de observação da professora) | **Parcial** (desempenho acumulado nas atividades da plataforma) | Não encontrado | **Sim** (desempenho individual e por turma, lacunas de aprendizagem; a empresa menciona indicadores socioemocionais) |
| **Caderno / planilha / WhatsApp / Word** | **Parcial** (WhatsApp funciona, mas é reativo, sem registro e sem governança de dados) | **Parcial** (planilha) | **Parcial** (caderno da professora) | **Não**: depende da pessoa, se perde na troca de turma ("conversa de corredor", 2 de 2 professoras) [GRUPO] | **Parcial**: existe a prática de relatório de transição em modelo Word e conversa entre professoras, sem padrão nem histórico | **Não** ("não tem nada formal", diretora) [GRUPO] |

### 3.3 O que a matriz mostra (sem enfeite)

1. **Comunicação e gestão administrativa estão resolvidas e baratas.** Há opção de R$ 250 a R$ 420/mês para uma escola de 250 alunos. O e-DUC não deve competir nisso, e a especificação já deixa esses temas fora do escopo.
2. **Registro pedagógico por aluno não é exclusividade do e-DUC.** ClipEscola, Proesc, Agenda Edu e Sineta registram ocorrências por aluno; o Proesc tem relatório descritivo e ficha de habilidades; o Skolar registra por voz com IA e gera relatórios de bem-estar e desempenho com sugestões. **A afirmação "nenhuma ferramenta registra o desenvolvimento do aluno" seria falsa diante da banca.**
3. **O que não encontramos em nenhuma alternativa:**
   - uma **visão de trajetória plurianual** que junte registros de professoras diferentes ao longo de vários anos, por dimensão;
   - um **dossiê de passagem de turma** entregue à professora que recebe a turma (o que funciona com o aluno, atenções, pendências).

   A busca específica por "passagem de turma" e "transição de turma" em sistemas escolares só trouxe histórico de movimentação de matrícula e modelos de relatório em Word. **É aqui que o diferencial se sustenta.** Ainda assim, isso deve ser verificado em demonstração ou teste antes da banca: o Sineta é grátis até 50 alunos e o Skolar oferece 30 dias de teste. Proesc, ClipEscola e Agenda Edu pedem demonstração.
4. **Indicadores para a gestão existem, mas são acadêmicos** (nota, frequência, evasão, cobertura da BNCC) ou de bem-estar (Pulso do Skolar). Não encontramos indicadores de adoção do registro pedagógico por turma nem de evolução por dimensão de desenvolvimento ao longo dos anos. O diferencial aqui é parcial: o risco de cópia é alto (ver seção 5).

---

## 4. Recomendação para o slide principal e posicionamento

### 4.1 Concorrentes para o slide principal (5)

| # | Alternativa | Por que entra |
|---|---|---|
| 1 | **Agenda Edu** | Líder em comunicação (+3.000 escolas); representa a categoria "app de agenda", que é o que a escola já tem |
| 2 | **ClassApp / Meu Arco (Arco)** | Representa o ecossistema grande (ClassApp + isaac + Activesoft), com funções pedagógicas anunciadas; é o maior risco de cópia |
| 3 | **Proesc** | ERP com o pedagógico mais forte encontrado (relatório descritivo, ficha de habilidades, ocorrências, BNCC); é o teste honesto da frase "o ERP registra" |
| 4 | **Skolar** | O mais próximo do e-DUC em registro rápido e IA que interpreta (voz → diário individual; relatórios de bem-estar). Mostrá-lo evita a pergunta "e o Skolar?" e demonstra rigor |
| 5 | **Caderno / planilha / WhatsApp** | O substituto real da dor principal ("conversa de corredor") e o que o e-DUC substitui de fato |

**Apêndice:** ClipEscola (alternativa ao ClassApp no slide principal, se o grupo preferir mostrar um concorrente com diário e ocorrências), Sineta, Sculi, SIS Educação, Layers, Sponte, iScholar, Activesoft, Escola em Movimento, Geekie.

**Critérios sugeridos para o slide (5 colunas, que cabem bem):** Comunicação · Gestão/financeiro · Registro por aluno · **Trajetória plurianual** · **Dossiê de passagem**. Os indicadores para a gestão podem ir para o apêndice ou virar uma sexta coluna com "Parcial" para quase todos.

### 4.2 A tese atual se sustenta?

Tese: *"o ERP registra a operação; o e-DUC interpreta a trajetória do aluno"*.

**Veredito: AJUSTAR.** A ideia central se sustenta, mas a frase tem dois problemas que a banca pode explorar:
- **"O ERP registra a operação" subestima os ERPs.** O Proesc registra relatório descritivo, habilidades e ocorrências por aluno, o que vai além da operação. O ClipEscola e o Sineta também registram ocorrências e competências.
- **"O e-DUC interpreta" não é exclusivo.** O Skolar já usa IA para gerar relatórios que "avaliam bem-estar e desempenho e sugerem ações".
- **O que sobrevive à pesquisa** é a combinação **continuidade entre anos e turmas + entrega a quem recebe o aluno**. Os concorrentes guardam o registro do ano (ou da rotina); nenhum que encontramos transforma esses registros em trajetória e a entrega à próxima professora.

**Frases de posicionamento sugeridas (escolher uma):**
- "Agendas e ERPs guardam o registro de cada ano. O e-DUC transforma esses registros na trajetória do aluno e a entrega a quem o recebe no ano seguinte."
- "Seu sistema registra o ano letivo; o e-DUC preserva a trajetória do aluno entre os anos."

**Frase honesta para a fala (onde não nos diferenciamos):** "Não competimos em comunicação nem em financeiro, que já são resolvidos e baratos. Registro por aluno e relatórios com IA também já existem no mercado. Nosso diferencial é a continuidade: a trajetória de vários anos e o dossiê de passagem de turma. É estreito e, por isso, precisa ser validado nos testes (H2) e defendido com dados acumulados e foco."

**Consequência prática:** posicionar o e-DUC como **complemento** do ERP ou da agenda que a escola já tem, com integração ou importação, e não como substituto. Isso conversa com o achado da TIC Educação (88% das particulares já usam sistemas digitais) e com o ticket: é mais fácil justificar R$ 600 a mais por algo que nenhum sistema faz do que pedir a troca de sistema.

---

## 5. Riscos competitivos

### 5.1 Quão fácil é copiar

| Funcionalidade do e-DUC | Facilidade de cópia por um concorrente grande | Por quê |
|---|---|---|
| Registro rápido em 3 toques | **Alta** | É interface. O Skolar já tem registro por voz com IA; Agenda Edu e ClipEscola já têm diário e ocorrências |
| Linha do tempo longitudinal | **Alta, do ponto de vista técnico** | Proesc, ClipEscola, Agenda Edu e Sineta já guardam registros por aluno. Uma visão plurianual é um relatório sobre dados que eles já têm |
| Síntese do período com IA | **Alta** | O Skolar já gera relatórios com IA; a Arco já usa modelos da OpenAI para professores |
| Dossiê de passagem de turma | **Média a alta** | Tecnicamente é um relatório. O difícil é o desenho pedagógico (o que entra, quem preenche, quando) e a adoção pelas professoras |
| Painel de adoção e evolução por dimensão | **Alta** | Os ERPs já têm BI (Sponte Analytics, iScholar) |

**Conclusão:** nenhuma funcionalidade isolada é barreira. O e-DUC **não deve vender proteção tecnológica**.

### 5.2 Por que os grandes podem não copiar logo (hipóteses, não garantias)
- **Foco declarado em pagamentos:** Agenda Edu (Bemobi) destacou soluções de pagamento contra inadimplência na Bett 2026; a Proesc lançou o Proesc Pay/Bank; o isaac atua como "parceiro financeiro". A receita deles vem da parte financeira.
- **Os registros deles nascem para a família ou para a secretaria** (rotina do dia, boletim, histórico oficial), não para a próxima professora. Mudar o "para quem" exige redesenhar o produto.
- **Público:** as agendas baratas estão otimizadas para escolas pequenas e educação infantil. O Skolar tem planos até 200 alunos; o Sineta se declara para 50 a 500 alunos.

### 5.3 Defesas plausíveis
1. **Base de dados acumulada:** cada ano de registros torna a troca mais cara. A trajetória de um aluno não se migra com facilidade, desde que a portabilidade seja garantida para não ferir a LGPD. É uma defesa que cresce com o tempo, não no dia 1.
2. **Método pedagógico próprio:** dimensões e marcadores alinhados às competências gerais 8 a 10 da BNCC, modelo de dossiê validado com professoras (H2) e implantação assistida. Copiar a tela é fácil; copiar o processo que faz a professora registrar (H1) é mais difícil.
3. **Complementar e integrar em vez de competir:** importar alunos e turmas do ERP ou da agenda reduz o atrito e transforma possíveis concorrentes em canais. O ClassApp, por exemplo, anuncia API aberta e integração com mais de 10 sistemas.
4. **Privacidade como produto:** perfis de acesso, dado sensível sinalizado e registro de acessos, em contraste com WhatsApp e caderno. Num cenário pós-ECA Digital, isso pesa na decisão da diretora.
5. **Nicho e proximidade:** escolas de 100 a 800 alunos com suporte próximo, um segmento onde os grandes competem por preço.

### 5.4 Risco de preço
Se um grande incluir uma "linha do tempo do aluno" no pacote sem custo extra, o ticket de R$ 600 a R$ 750 fica difícil de defender. Hoje ele já é o dobro de uma agenda simples e maior que um sistema de gestão completo e barato (ver 3.1). **Mitigação:** validar a disposição a pagar com decisores reais, testar um preço de entrada menor ou por aluno e manter o custo de implantação baixo.

---

## 6. O que ficou "não encontrado" ou "não confirmado"

- **Distribuição oficial de escolas privadas por porte:** não encontrada. O SAM usa estimativa sobre estudo de terceiro (Lumni) feito com os microdados do INEP, sem recorte por etapa.
- **Tabelas do INEP:** os números 41.746 (total de escolas privadas) e 23.691 (privadas com anos iniciais em 2025) vieram de trechos de tabela sem rótulo completo. **Conferir no PDF.**
- **Preços não encontrados:** Agenda Edu, Proesc, Layers, Sponte, iScholar, Activesoft, Escola em Movimento e Geekie. **Não confirmados:** ClassApp (só Capterra e uma matéria antiga). ClipEscola: sob consulta, com promoção vigente. Skolar acima de 200 alunos: sob consulta.
- **Recursos não encontrados em fonte pública** (podem existir): visão plurianual e dossiê de passagem em qualquer concorrente; indicadores pedagógicos no ClassApp e na Agenda Edu; financeiro no Skolar e no SIS Educação.
- **Texto literal da BNCC sobre avaliação formativa:** não reconferido online.
- **Aplicabilidade do ECA Digital a ferramenta B2B usada por professoras:** precisa de análise jurídica.
- **Duração típica dos contratos de apps de agenda:** não encontrada. A janela de troca se apoia em 1 caso (entrevista).
- **Evidência de que acompanhamento individual reduz evasão na rede privada:** não encontrada (o argumento 4 é interpretação nossa).

---

## 7. Fontes (acesso em 06/12/2026)

**Dados oficiais**
- INEP. *Censo Escolar da Educação Básica 2025: Notas Estatísticas.* https://download.inep.gov.br/publicacoes/institucionais/estatisticas_e_indicadores/notas_estatisticas_censo_escolar_da_educacao_basica_2025.pdf (página da publicação: https://www.gov.br/inep/pt-br/centrais-de-conteudo/acervo-linha-editorial/publicacoes-institucionais/estatisticas-e-indicadores-educacionais/censo-escolar-da-educacao-basica-2025-notas-estatisticas)
- INEP. *Censo Escolar 2025: Divulgação dos resultados* (apresentação). https://download.inep.gov.br/censo_escolar/resultados/2025/apresentacao_coletiva.pdf
- INEP. *Censo Escolar da Educação Básica 2024: Notas Estatísticas.* https://download.inep.gov.br/publicacoes/institucionais/estatisticas_e_indicadores/notas_estatisticas_censo_da_educacao_basica_2024.pdf
- INEP. *MEC e Inep contextualizam resultados do Censo Escolar 2024.* https://www.gov.br/inep/pt-br/centrais-de-conteudo/noticias/censo-escolar/mec-e-inep-contextualizam-resultados-do-censo-escolar-2024
- Cetic.br. *TIC Educação 2025*, indicador E1D (escolas que usam sistemas digitais na gestão). https://www.cetic.br/pt/tics/educacao/2025/escolas/E1D/expandido/ ; coletiva: https://cetic.br/media/pdf/analises/20260804094932_pt_br_tic_educacao_2025_coletiva_de_imprensa.pdf
- Brasil. Lei 13.709/2018 (LGPD), art. 14. https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm
- ANPD. Enunciado CD/ANPD nº 1/2023 (votos do Conselho Diretor). https://www.gov.br/anpd/pt-br/assuntos/deliberacoes-do-conselho-diretor-1/cds-ano-2023/cd-11-2023-votos.pdf
- Agência Senado. *ECA Digital, para proteção on-line de crianças e adolescentes, entra em vigor* (17/03/2026). https://www12.senado.leg.br/noticias/materias/2026/03/17/eca-digital-para-protecao-on-line-de-criancas-e-adolescentes-entra-em-vigor
- Machado Meyer. *Estatuto Digital da Criança e do Adolescente (Lei 15.211/2025) entra em vigor em 17/03/2026.* https://www.machadomeyer.com.br/pt/inteligencia-juridica/publicacoes-ij/direito-digital/estatuto-digital-da-crianca-e-do-adolescente-lei-n-15-211-2025-entra-em-vigor-em-17-de-marco-de-2026
- Data Privacy Brasil. *Análise dos atos normativos de implementação do ECA Digital* (mar/2026). https://www.dataprivacybr.org/wp-content/uploads/2026/03/DPBR_20260324_Analise-dos-atos-normativos-de-implementacao-do-ECA-Digital.pdf
- MEC/CNE. Resolução CNE/CP nº 2/2017 (institui a BNCC). https://www.gov.br/mec/pt-br/cne/pdf/base-nacional-comum-curricular-bncc/resolucao-cne-cp-no-2-de-22-de-dezembro-de-2017-institui-e-orienta-a-implantacao-da-base-nacional-comum-curricular-a-ser-respeitada-obrigatoriamente-ao-longo-das-etapas-e-respectivas-modalidades-no-ambito-da-educacao-basica
- MEC. BNCC, Educação Infantil e Ensino Fundamental. https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf

**Terceiros (mercado e imprensa)**
- Lumni Educação. *Porte das escolas privadas: estudo de mercado com dados do Censo Escolar 2025.* https://www.lumnieducacao.com.br/porte-escolas-privadas-estudo-mercado-censo-escolar-2025/
- Jeduca. *Censo Escolar 2025: para ir além da cobertura dos números gerais.* https://jeduca.org.br/noticia/censo-escolar-2025-para-ir-alem-da-cobertura-dos-numeros-gerais
- Revista Educação. *Censo 2025 indica melhora* (26/02/2026). https://revistaeducacao.com.br/2026/02/26/censo-2025-indica-melhora/
- Prensa Mercosur (republicação de US News Brasil). *Estudo aponta que ensino privado pode perder até 1,7 milhão de matrículas até 2040.* https://prensamercosur.org/2026/07/23/estudo-aponta-que-ensino-privado-pode-perder-ate-17-milhao-de-matriculas-ate-2040/ (fonte fraca; não usar no slide)
- Baguete. *Proesc levanta R$ 8 mi em primeira captação.* https://www.baguete.com.br/noticias/proesc-levanta-r-8-mi-em-primeira-captacao
- Startups.com.br. *Proesc levanta R$ 8 mi para expandir ecossistema de gestão escolar.* https://startups.com.br/negocios/edtech/proesc-levanta-r-8-mi-para-expandir-ecossistema-de-gestao-escolar/
- Finsiders Brasil. *Proesc lança banco digital para escolas e testa IA.* https://finsidersbrasil.com.br/reportagem-exclusiva-fintechs/proesc-do-amapa-lanca-banco-digital-para-escolas-e-testa-ia/
- Suno. *Layers Education movimenta R$ 45 milhões…* https://www.suno.com.br/noticias/starup-educacao-layers-education-gestao-escolar/ ; Startups.com.br, *Layers levanta R$ 112 mi.* https://startups.com.br/negocios/layers-education-levanta-r-112-mi-para-unificar-tecnologias-educacionais
- ABC da Comunicação. *Arco Educação lança plataforma para gestão financeira e organizacional de escolas (Meu Arco).* https://www.abcdacomunicacao.com.br/arco-educacao-lanca-plataforma-para-gestao-financeira-e-organizacional-de-escolas/
- OpenAI. *Arco Education* (caso de uso). https://openai.com/pt-BR/index/arco-education/
- Bett Brasil. *Bett Brasil 2026: SuperApp Agenda Edu aprimora soluções de pagamentos…* https://brasil.bettshow.com/en/releases-expositores-2027/bett-brasil-2026-superapp-agenda-edu-aprimora-solucoes-de-pagamentos-para-diminuir-inadimplencia-nas-escolas
- Bemobi. *Agenda Edu.* https://www.bemobi.com/solution/agenda-edu/
- Capterra. *ClassApp: preço, avaliações.* https://www.capterra.com/p/215229/ClassApp/
- TechTudo. *ClassApp.* https://www.techtudo.com.br/tudo-sobre/classapp/ (preço antigo)
- Portal Segs. *Plataforma mensura o desenvolvimento socioemocional…* (Programa Semente). https://segs.com.br/educacao/322039-inovacao-na-educacao-plataforma-mensura-o-desenvolvimento-socioemocional-de-alunos-e-professores/amp
- Salesforce. *Caso Geekie.* https://www.salesforce.com/br/customer-success-stories/geekie/ ; Geekie, *Plataformas de IA e dados educacionais.* https://www.geekie.com.br/plataformas-inteligencia-artificial-dados-educacionais-inteligencia-artificial/
- Melhor Escola (blog), sobre iScholar. https://www.melhorescola.com.br/blog/?p=22928 ; Nota Gateway, *Sistema escolar.* https://notagateway.com.br/blog/sistema-escolar/
- Portal ERP. *Sponte by TOTVS lança solução de inteligência de dados.* https://portalerp.com/br/noticia/sponte-by-totvs-lanca-solucao-que-leva-inteligencia-de-dados-para-a-gestao-de-instituicoes-de-ensino
- IT Forum. *Escola em Movimento anuncia integração com Wpensar.* https://itforum.com.br/?p=166867
- Modelos Dez. *Modelo de relatório escolar* (prática informal de relatório de transição). https://modelosdez.com.br/modelo-de-relatorio-escolar

**Sites dos fornecedores (preço e funcionalidades)**
- Agenda Edu: https://agendaedu.com/ ; Diário: https://atendimento.agendaedu.com/hc/pt-br/sections/360004896973-Di%C3%A1rio ; histórico do diário: https://atendimento.agendaedu.com/hc/pt-br/articles/12582281602843-Como-visualizar-os-registros-do-Di%C3%A1rio-do-aluno ; ocorrências: https://atendimento.agendaedu.com/hc/pt-br/articles/11805547084187-Como-registrar-uma-ocorr%C3%AAncia-disciplinar-de-um-aluno
- ClassApp: https://www.classapp.com.br/ ; https://www.classapp.com.br/escolas-particulares
- ClipEscola: https://clipescola.com/ ; diário de classe: https://clipescola.com/diario-de-classe ; FAQ (preço): https://clipescola.com/faq ; ocorrências e histórico: https://clipescola.com/blog/problemas-escolares-que-a-clipescola-resolve ; agenda x ERP: https://clipescola.com/blog/sistema-de-gestao-x-agenda-digital-escolar
- Skolar: https://skolar.com.br/ ; IA Sky: https://skolar.com.br/assistente-ia ; funcionalidades: https://skolar.com.br/funcionalidades ; comandos de voz: https://skolar.com.br/blog/sky-10-comandos-que-economizam-horas-por-semana/
- Sineta: https://sineta.com.br/ ; funcionalidades: https://sineta.com.br/funcionalidades/ ; agenda: https://sineta.com.br/agenda-escolar-digital/
- Sculi: https://www.sculi.com.br/
- SIS Educação: https://siseducacao.com.br/
- Proesc: diário online: https://proesc.com/blog/diario-de-classe-online-digital/ ; sistema de notas: https://proesc.com/blog/sistema-de-notas-escolares/ ; gestão acadêmica: https://proesc.com/blog/sistema-de-gestao-academica/ ; central de suporte: https://suporte.proesc.com/hc/pt-br/articles/1500011610342-Dicas-para-um-bom-acompanhamento-pedag%C3%B3gico
- Activesoft (vagas do grupo isaac/Arco, que descrevem o produto): https://job-boards.greenhouse.io/isaac/jobs/5548728004
- iScholar: https://ischolar.com.br/

**Evidência do grupo**
- Entrevistas do P01 (9 pessoas), resumidas em `docs/CONTEXTO.md`: "conversa de corredor" (2 de 2 professoras), "não tem nada formal" e janela de contrato (1 diretora).
