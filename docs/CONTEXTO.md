# e-DUC — contexto consolidado do projeto

> Fonte: resumo do grupo, consolidado em 05/12/2026. O projeto nasceu como **EduTrack** e hoje se chama **e-DUC**.

## Identificação
- **Programa:** MBA FIAP, Startup One, modalidade Live, 2026 (Empreendedorismo & Inovação 2026.1). O e-DUC é o TCC.
- **Grupo:** Douglas Santos Oliveira (RM 371052, 9DVPR) · Juan Souza de Paiva (RM 371359, 9DVPR) · Marcelo Vinicius Santos Moura (RM 372395, 9ABDR)
- **Orientadora:** Camila Telles
- **Diretriz do grupo:** modelo conservador e realista, B2B para escolas, foco em entregar o TCC.

## Como a ideia mudou
1. **EduTrack (ideia inicial):** app para centralizar comunicação escola-família, registro do desenvolvimento do aluno e processos administrativos.
2. **Depois das entrevistas:** modelo B2B — a escola paga; os pais deixaram de ser clientes.
3. **Priorização:** de quatro dores, a principal é a **perda do histórico do aluno na troca de turma** — a única sem substituto no mercado e a que gera o dado que alimenta as outras.
4. **Novo nome:** e-DUC, "plataforma de gestão do desenvolvimento do aluno".

## P01 — Entrevistas (nota 9,50)
- Roteiros para pais, professores e gestão.
- **Amostra real: 9 pessoas** — 2 professoras (Ingredy e Rosangela), 1 diretora (Carine), 6 responsáveis (entre eles Thaynara, caso de acidente mal comunicado pela escola).
- Feedback: elogiou entrevistas e a virada para B2B; pediu priorizar uma dor principal e usar slides.
- **ATENÇÃO:** o "Roteiro 02 respondido" (baseado na experiência da mãe do Marcelo, educação infantil e EJA) é rascunho ilustrativo. **Não é entrevista real e não entra como evidência.**

### Dores mapeadas
| Dor | Evidência | O mercado já resolve? |
|---|---|---|
| Perda do histórico do aluno na troca de turma | 2/2 professoras ("conversa de corredor") | Não |
| Comunicação com a família reativa e genérica | 6/6 responsáveis | Em parte (apps de agenda) |
| Retrabalho na secretaria; ficha de saúde em pasta física | Carine (diretora) | Em parte (ERPs caros) |
| Falta de indicador pedagógico formal | Carine ("não tem nada formal") | Não — decorre da primeira dor |

Outros achados:
- Professoras gastam até 5h por semana registrando fora da sala.
- O contrato do app que a escola da Carine usa (Minha Escola) termina no fim do ano → janela de venda.
- Alunos atípicos: possível expansão futura, fora do produto inicial.

## P02 — Proposta de valor e modelo de negócio (10 slides)
**Três papéis**
- **Professora regente:** usuária diária; gera o dado.
- **Diretora/proprietária:** decide a compra (hipótese — só 1 diretora entrevistada).
- **Família:** beneficiária e influenciadora; não paga.

**Proposta de valor**
- Frase central: "O e-DUC transforma registros cotidianos em um histórico longitudinal do desenvolvimento de cada aluno, para que a escola acompanhe a evolução e decida com dados."
- Quatro passos: **Registrar → Preservar → Interpretar → Agir**.
- Público: escolas privadas de ensino fundamental com 100 a 800 alunos.

**Jornada e hipótese crítica**
- Seis momentos: planejamento, registro, fechamento, transição de turma, leitura da gestão, família.
- Quatro momentos de aceitação/rejeição: registro em aula, fechamento do período, troca de turma, primeira leitura da gestão.
- **Hipótese crítica: se a professora não registrar durante a aula, o produto não gera valor.**

**Business Model Canvas**
- Parceiros: escolas piloto, associações e redes, parceiros de tecnologia, mentoria.
- Atividades: produto, onboarding, migração de dados, base longitudinal.
- Recursos: equipe de produto e tecnologia, arquitetura e LGPD.
- Relacionamento: implantação assistida e suporte B2B próximo.
- Canais: venda direta, indicação de escolas piloto, redes e associações, integração com o que a escola já usa, WhatsApp.
- Custos: desenvolvimento, cloud, suporte e onboarding, aquisição de clientes.
- Receitas: SaaS por aluno/mês, implantação e migração, módulos premium no futuro.

**Diferencial (tese ainda não validada contra ERPs):** "o ERP registra a operação; o e-DUC interpreta a trajetória do aluno".

**Feedback do professor ao P02**
- Positivos: slide que cruza dor × evidência/hipótese; mapa de empatia completo; honestidade sobre o que falta validar.
- A melhorar:
  1. Quadro de concorrência com 3 a 5 alternativas reais, com nome.
  2. Amostra de 9 pessoas é pequena.
  3. Numeração dos slides fora de ordem.
  4. Texto demais por slide; detalhe deve ir para apêndice.
  5. LGPD e dados de crianças precisam aparecer como risco.
- Próximos passos sugeridos: matriz de concorrência; entrevistar 5 a 10 decisores.

## Concorrentes e preços pesquisados
| Alternativa | O que é | Preço pesquisado |
|---|---|---|
| Agenda Edu | App de comunicação escolar mais usado do Brasil | — |
| ClassApp | Agenda digital | — |
| ClipEscola | Agenda digital e diário de classe | — |
| Skolar | Agenda/gestão | R$ 179–379/mês por escola (~R$ 2,79/aluno com 100 alunos) |
| Sineta | Agenda | Grátis até 50 alunos; depois R$ 2,90 a 0,99 por aluno |
| Sculi | Agenda/gestão | R$ 300/mês para a escola inteira |
| SIS Educação | Sistema de gestão | A partir de R$ 1,37 por matrícula |
| Proesc | Sistema de gestão (captou R$ 8 milhões) | — |
| Caderno, planilha, WhatsApp | Substitutos informais | Grátis |

## P03 — Projeção financeira (versão conservadora, 22/11) — Ano 1 / 2 / 3
**Premissas**
- Ticket: R$ 600 / 700 / 750 por escola por mês, para uma escola de ~250 alunos.
- **Preço de referência: R$ 2,40 por aluno/mês** (R$ 600 ÷ 250 alunos, Ano 1). Decisão do grupo em 06/12/2026; substitui a faixa "R$ 2,50–3,00" citada antes. Nos anos 2 e 3 o ticket equivale a R$ 2,80 e R$ 3,00 por aluno.
- Escolas novas por mês: 1 / 2 / 3. Churn mensal: 2% / 1,5% / 1,5%.
- Custos mensais: Pessoal R$ 2.000 / 5.000 / 9.000 · Marketing R$ 1.000 / 1.500 / 2.500 · Vendas R$ 600 / 1.400 / 2.100 · Tecnologia R$ 600 / 900 / 1.300 · Administrativo R$ 400 / 500 / 700.
- Impostos 6%; COGS 20% / 18% / 18%.
- Investimento inicial R$ 21 mil; R$ 75 mil dos sócios; sem captação externa.

**Resultado**
- Receita: R$ 39 mil / R$ 131 mil / R$ 266 mil.
- Escolas ativas: 11 / 31 / 59.
- EBITDA: −R$ 27 mil / −R$ 12 mil / +R$ 15 mil. Caixa sempre positivo.

A versão agressiva anterior (R$ 1,8 mi no Ano 3, captação de R$ 650 mil) foi **descartada**.

## Pendências herdadas (devem aparecer resolvidas no P04)
- Matriz de concorrência com nomes reais.
- Risco de LGPD e dados de menores.
- Numeração correta e slides enxutos, com apêndice.
- Entrevistar 5 a 10 decisores (disposição a pagar e preço) — **depende do grupo, com pessoas reais**.
