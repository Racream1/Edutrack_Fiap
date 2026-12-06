# Plano de execução — Entregável Parcial 04 (Protótipo + Pitch)

**Pergunta central do P04:** a solução está tangível, testada e pronta para ser apresentada no pitch?

Guia oficial: `docs/Guia_FIAP_Entregavel_Parcial_04.pdf` · Contexto do projeto: `docs/CONTEXTO.md`

## O que o guia exige × onde fica no repositório

| # | Item exigido | Entrega | Pasta |
|---|---|---|---|
| 01 | Protótipo da solução | Protótipo navegável (web, abre no navegador) | `prototipo/` |
| 02 | Funcionalidades-chave | Mapa dor → proposta de valor → funcionalidade | `docs/ESPEC_PROTOTIPO.md` + slide do pitch |
| 03 | Validação e testes | Kit de testes (roteiros, hipóteses, ficha de registro) | `validacao/` |
| 04 | Aprendizados e evolução | Modelo de registro de aprendizados → decisões | `validacao/` + slide do pitch |
| 05 | Pitch Deck consolidado | `.pptx` + `.pdf` | `pitch/` |
| 06 | Storytelling | Narrativa do deck + roteiro de fala | `pitch/` |

## Etapas

| Etapa | O que é feito | Quem | Critério de pronto |
|---|---|---|---|
| **0. Contexto** | Consolidar histórico do projeto e o guia do P04 no repositório | Orquestrador | `docs/CONTEXTO.md` e guia no repo |
| **1. Especificação** | Definir escopo do protótipo: fluxos, telas, dados fictícios, identidade visual, mapa de funcionalidades-chave | Orquestrador | `docs/ESPEC_PROTOTIPO.md` |
| **2A. Protótipo** | Construir o protótipo navegável (perfil Professora e perfil Gestão) | Agente | Todos os fluxos da espec navegáveis, sem erros no console |
| **2B. Kit de validação** | Roteiros de teste com professoras e decisoras, matriz de hipóteses, ficha de registro, modelo de aprendizados | Agente (paralelo à 2A) | Documentos prontos para o grupo aplicar |
| **3. Verificação do protótipo** | Navegar todos os fluxos, capturar telas, corrigir problemas | Orquestrador | Capturas em `pitch/telas/` |
| **4. Pitch Deck** | Deck com storytelling, telas do protótipo, matriz de concorrência, números do P03, riscos (LGPD) e apêndice | Agente | `.pptx` e `.pdf`, números iguais aos do P03 |
| **5. Banca simulada** | Estressar a narrativa: inconsistências e perguntas difíceis, com respostas sugeridas | Agente | `pitch/BANCA_SIMULADA.md` + correções aplicadas |
| **6. Fechamento** | Revisão final contra o checklist do guia, README de entrega, commit e push | Orquestrador | Checklist preenchido em `docs/CHECKLIST_P04.md` |

**Situação em 06/12/2026:** etapas 0 a 6 concluídas. O que resta depende do grupo e está em `docs/CHECKLIST_P04.md`.

## Regras que valem para todas as etapas
1. **Nada de validação inventada.** Evidência = entrevistas reais do P01 (9 pessoas). Resultados de testes do protótipo só entram depois que o grupo testar com pessoas reais; até lá ficam marcados como "a preencher".
2. **Números = P03 conservador** (receita R$ 39 mil / 131 mil / 266 mil; 11 / 31 / 59 escolas; EBITDA −27 mil / −12 mil / +15 mil).
3. **Pendências do feedback do P02 resolvidas:** matriz de concorrência com nomes reais, LGPD como risco, numeração correta, pouco texto por slide e detalhe no apêndice.
4. **Protótipo prioriza a proposta de valor** (Registrar → Preservar → Interpretar → Agir); não tenta prototipar tudo.
5. Dados do protótipo são **fictícios** e identificados como tal.

## O que só o grupo pode fazer (fora do alcance da IA)
- Aplicar os testes do protótipo com professoras e decisoras reais e registrar os resultados.
- Entrevistar 5 a 10 decisores (pendência do P02).
- Preencher os slides de "Validações e aprendizados" com os resultados reais.
- Publicar o link do protótipo e enviar no Portal do Aluno.
