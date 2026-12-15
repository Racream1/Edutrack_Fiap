# e-DUC — plataforma de gestão do desenvolvimento do aluno

[Changelog](CHANGELOG.md) · [Revisão de 15/12](docs/revisao-p04/08-revisao-visual.md) · [Revisão de 14/12](docs/revisao-p04/07-validacao.md)

TCC do MBA FIAP (Startup One, Live, 2026). O projeto nasceu como EduTrack e hoje se chama e-DUC.
Este repositório reúne o material do **Entregável Parcial 04 — Protótipo + Pitch**.

**Grupo:** Douglas Santos Oliveira (RM 371052) · Juan Souza de Paiva (RM 371359) · Marcelo Vinicius Santos Moura (RM 372395)
**Orientadora:** Camila Telles

## Para apresentar

**Online:** [racream1.github.io/Edutrack_Fiap](https://racream1.github.io/Edutrack_Fiap/) (navegação livre) · [Guia interativo](https://racream1.github.io/Edutrack_Fiap/Guia-e-DUC.html) (roteiro de 12 etapas com instruções de clique)

**Sem internet:** abra `prototipo/Guia-e-DUC.html` com duplo clique. O arquivo é único e não precisa de instalação. O [roteiro de três minutos](prototipo/README.md) indica o que mostrar em cada etapa.

| Ordem | O que abrir | Para quê |
|---|---|---|
| 1 | `pitch/e-DUC_Entregavel_Parcial_04_Pitch.pptx` | Pitch deck. O texto de apoio está em `pitch/ROTEIRO_FALA.md`. |
| 2 | [Guia interativo](prototipo/Guia-e-DUC.html) | Demonstração guiada: professora, família e gestão no mesmo caso. |
| 3 | [Navegação livre](prototipo/e-DUC_prototipo.html) | Perguntas da banca fora do roteiro, com qualquer conta de exemplo. |
| 4 | `pitch/BANCA_SIMULADA.md` | Perguntas difíceis e respostas sugeridas. |

## O que entregar no Portal do Aluno

| Item | Arquivo |
|---|---|
| Pitch Deck | `pitch/e-DUC_Entregavel_Parcial_04_Pitch.pptx` (ou o `.pdf`) |
| Protótipo | [Apresentação guiada](prototipo/Guia-e-DUC.html) · [Navegação livre](prototipo/e-DUC_prototipo.html) · [Roteiro e testes](prototipo/README.md) |
| Evidências de teste (complementar) | `validacao/06_aprendizados_e_decisoes.md` e a planilha preenchidas, depois dos testes |

## Antes de enviar
1. Aplicar os testes com pessoas reais (`validacao/README.md`) e preencher o slide 14 do deck.
2. Conferir a receita dos anos 2 e 3 na planilha do P03 (ver `pitch/BANCA_SIMULADA.md`, pergunta sobre a conta da receita).
3. Colar o link do protótipo publicado no slide 17, que ainda traz "a preencher", e trocar o nome do arquivo citado por `Guia-e-DUC.html`.
4. Ler `pitch/BANCA_SIMULADA.md` e ensaiar com `pitch/ROTEIRO_FALA.md`.

A situação de cada item do checklist oficial está em `docs/CHECKLIST_P04.md`.

## Mapa do repositório

| Pasta | Conteúdo |
|---|---|
| `prototipo/` | Protótipo navegável (site estático, sem instalação), guia interativo, testes automatizados e README com o roteiro de demonstração |
| `pitch/` | Pitch deck (pptx e pdf), roteiro de fala, pesquisa de mercado e concorrência, banca simulada, telas |
| `validacao/` | Kit de testes: hipóteses H1 a H5, roteiros, ficha de sessão, planilha, termo, convites |
| `docs/` | Contexto do projeto (P01 a P03), guia oficial do P04, especificação do protótipo, esquemas de dados, checklist |
| `docs/revisao-p04/` | Revisão do protótipo: decisões da reunião, regras, testes, roteiro, validação por perfil e capturas |
| `docs/reuniao-2026-12-11/` | Resumo e transcrição da reunião de planejamento do MVP |
| `PLANO_P04.md` | Plano de execução em etapas |
| `CHANGELOG.md` | Histórico das alterações |
| `server.js`, `package.json` | Servidor local opcional (`npm start`). O protótipo também abre direto pelo arquivo. |

Todos os dados do protótipo são fictícios. Nenhum resultado de teste com usuários foi gerado por IA: os campos de resultado estão em branco até o grupo testar.
