# Kit de validação do protótipo e-DUC (P04)

Serve para o grupo testar o protótipo **com pessoas reais** nos próximos dias e registrar as evidências que o guia do P04 pede no item 03 (o que foi testado, com quem e qual hipótese) e no item 04 (aprendizados e decisões).

> **Regra de ouro:** nenhum resultado, citação ou número entra no pitch sem ter saído de uma sessão real. Tudo o que depende de teste está em branco de propósito. Ensaio entre os integrantes do grupo e respostas geradas por IA **não** são validação (seção 6 do guia).

## Arquivos

| Arquivo | Para quê | Quem usa / quando |
|---|---|---|
| `01_matriz_hipoteses.md` | H1–H5: como testar, métrica, critério de sucesso/fracasso e a decisão de cada resultado | Grupo, **antes** do 1º teste (congelar os critérios) |
| `02_roteiro_teste_professoras.md` | Teste de usabilidade com professoras (20–25 min) | Moderador, no celular, durante a sessão |
| `03_roteiro_entrevista_decisoras.md` | Conversa com diretoras/proprietárias (25–30 min; versão curta de 10 min) | Moderador, durante a sessão |
| `04_ficha_registro_sessao.md` | Ficha de uma página por sessão | Anotador, durante e logo depois |
| `05_planilha_resultados.csv` | Consolidação: uma linha por participante × tarefa | Quem consolida, no fim de cada dia |
| `06_aprendizados_e_decisoes.md` | Item 04 do guia: observação → aprendizado → mudança → status; negativos; impacto no P03; frases para o slide | Grupo, depois das sessões |
| `07_termo_consentimento.md` | Termo curto (LGPD) + regras de dados fictícios | Enviar antes de cada sessão |
| `08_mensagens_convite.md` | Modelos de WhatsApp (convite, confirmação, lembrete, agradecimento) | Hoje |

## O que testar e com quem

| Hipótese | Pergunta | Com quem | Onde |
|---|---|---|---|
| **H1 (crítica)** | A professora consegue registrar durante a aula? | Professoras regentes | Roteiro 02 · T1, T2 |
| **H2** | O histórico preservado é útil na troca de turma? | Professoras regentes | Roteiro 02 · T3, T5 |
| **H3** | A síntese economiza tempo no fechamento? | Professoras regentes | Roteiro 02 · T4 |
| **H4** | A gestão vê valor para pagar? Quem decide? | Diretoras/proprietárias | Roteiro 03 · blocos 2–5, 7 |
| **H5** | A escola aceita ~R$ 600/mês (≈ R$ 2,40/aluno)? | Diretoras/proprietárias | Roteiro 03 · blocos 6–7 |

**Ordem:** professoras primeiro, se der. H1 é a hipótese crítica: se a professora não registra, nada do resto gera valor. Na prática, com pouco tempo, rodem professoras e decisoras **em paralelo** (pessoas diferentes do grupo) e não deixem as decisoras para o fim.

**Tempo por sessão (incluindo preparação e ficha):** professora ≈ 50 min · decisora ≈ 45 min · decisora versão curta ≈ 20 min.

**Papéis:** **moderador** (conduz, fala pouco) + **anotador** (ficha, cronômetro, citações). O terceiro integrante consolida a planilha e cuida dos convites. Se só houver uma pessoa na sessão, gravem o áudio (com autorização) e preencham a ficha logo depois.

## Plano mínimo viável · 3 dias, 4–5 pessoas

| Dia | O quê |
|---|---|
| **Dia 1** | Manhã: enviar os convites (`08`). Publicar o protótipo num link (ver "Antes de começar"). Congelar os critérios (`01`) e definir o gabarito da T5. Tarde: **um ensaio** completo do roteiro 02 entre vocês (só para cronometrar e achar falhas, não conta como evidência). |
| **Dia 2** | 2 sessões com professoras (as do P01, se aceitarem) + 1 com decisora (a do P01). Ficha preenchida até 1 h depois de cada sessão. |
| **Dia 3** | 1 sessão com professora **nova** + 1 com decisora **nova** + quantas versões curtas de 10 min por telefone conseguirem com outras decisoras. Fim do dia: planilha, `06` e slide. |

**Se faltar tempo dentro da sessão:**
- Professoras: T1, T2 e T5 são obrigatórias (H1 e H2); T3 e T4 se der.
- Decisoras: blocos 2 (como é hoje), 3 (demo), 6 (preço) e 7 (compromisso) são obrigatórios.

**O que esse plano entrega:** sinais preliminares sobre H1 e H2 e os primeiros problemas de usabilidade. Com 1 a 2 decisoras completas, H4 e H5 ficam como **sinal preliminar**, e a pendência de 5 a 10 decisores **continua aberta**. Digam isso no pitch e coloquem como próximo passo com data.

## Plano ideal · 7 a 10 dias

- **5 professoras** (as 2 do P01 + 3 novas, de pelo menos 2 escolas diferentes).
- **6 a 8 decisoras** completas, mais versões curtas até somar **pelo menos 5, idealmente 10** (quita a pendência do P02). Variar o porte das escolas (100 a 800 alunos).
- **Rodada 2:** depois de corrigir os principais problemas, retestar T1 e T5 com 2 a 3 professoras novas e comparar.
- **Opcional (H1 no mundo real, sem usar o protótipo):** pedir a 2 professoras que, durante 3 dias de aula, façam um tracinho num papel cada vez que **teriam** registrado algo e anotem o momento da aula. **Sem nomes de alunos.** Mostra quantas oportunidades de registro existem por dia e quando elas acontecem.

## Como usar o modo teste (`#/teste`)

O modo teste mede o tempo de cada registro feito no protótipo (evidência de H1).

1. **Antes de cada sessão**, no aparelho que a participante vai usar: restaurar os dados originais do protótipo → abrir o link com `#/teste` no fim (ou o link discreto no rodapé) → **Zerar**. Voltar para "Minha turma".
2. **Durante:** a participante faz T1 e T2 normalmente. Não abram o modo teste na frente dela.
3. **Depois:** abrir `#/teste` → copiar para a ficha o tempo de **cada** registro, na ordem → **Exportar CSV** e renomear para `PR1_tempos.csv` (ou tirar print da tela se a exportação não funcionar no celular).
4. **Análise:** usem a **mediana dos registros 2 em diante**, não a média que a tela mostra. O 1º registro é aprendizado (vai à parte) e um único registro lento distorce a média.
5. Se a professora usou o próprio celular por vídeo, peça que ela abra `#/teste` no fim e mande o print ou o CSV pelo WhatsApp.
6. T3, T4 e T5 não passam pelo modo teste: o anotador cronometra no celular.

## O que 5 a 8 sessões permitem (e não permitem) concluir

- **Permitem:** encontrar a maior parte dos problemas graves de uso, ver se os critérios definidos antes foram atingidos **nessa amostra** e ter sinais de direção sobre valor e preço.
- **Não permitem:** porcentagens para o mercado, curvas de preço, nem provar adoção ao longo de semanas ou disposição real a pagar. Escrevam sempre "x de n" e chamem de **indicativo**.
- **Vieses a declarar:** participantes do P01 já conhecem o grupo e tendem a ser gentis; os moderadores são os autores da ideia. Por isso: critérios fixados antes, comportamento acima de opinião, compromisso acima de elogio, e uma seção obrigatória de resultados negativos em `06`.

## Antes de começar · confiram

- [ ] **O protótipo existe e tem tudo que os roteiros usam.** Ele está sendo construído em paralelo, e este kit foi escrito a partir da espec (`docs/ESPEC_PROTOTIPO.md`). Ao abrir a versão pronta, confiram: nomes dos alunos (Lucas no 4º B), registro em lote, linha do tempo de 2024, fechamento com síntese, dossiê do 5º A, painel da gestão, tela de LGPD, modo teste e o botão de restaurar dados. Ajustem os cenários dos roteiros se algo mudou.
- [ ] **Como o modo teste mede o tempo:** de quando a quando o cronômetro conta (ao tocar no aluno? ao abrir a tela?) e se o lote conta como um registro. Isso muda a leitura do limiar de 15 s.
- [ ] **Link público** para abrir no celular da participante (ex.: GitHub Pages ou Netlify com o arquivo único `prototipo/e-DUC_prototipo.html`). Abrir um `.html` recebido pelo WhatsApp no celular costuma falhar. Link: ______
- [ ] **Gabarito da T5** (aluno + 3 pontos-chave) anotado em `01`.
- [ ] **Preço de referência:** o P03 diz R$ 600/mês para ~250 alunos (≈ R$ 2,40/aluno) e cita a faixa de R$ 2,50–3,00/aluno. O kit usa **R$ 2,40/aluno**; se o grupo preferir outro número, troquem em `01` e `03` **antes** do primeiro teste.
- [ ] **Compromisso que o grupo pode honrar** (piloto? carta de intenção?) combinado entre os três antes das conversas com decisoras.
- [ ] **Onde guardar as fichas:** se o repositório for público, mantenham só fichas anonimizadas nele (ver `07`).

## Depois dos testes · como vira entregável

1. Planilha consolidada (`05`) → veredito de cada hipótese contra o critério de `01`.
2. `06` preenchido: tabela observação → aprendizado → mudança, **negativos**, impacto no P03.
3. Slide "Validações e aprendizados" usando as frases-modelo de `06`, com o número real de participantes.
4. O que mudou no protótipo por causa dos testes: anotem a mudança e, se possível, uma captura de "antes e depois".

## Uso de IA neste kit

A estrutura dos roteiros, das fichas e da matriz foi rascunhada com apoio de IA e precisa ser revisada e aprovada pelo grupo antes do uso. Os critérios de sucesso são escolhas do grupo e devem ser defendidos por ele. **Todas** as evidências vêm de sessões com pessoas reais.
