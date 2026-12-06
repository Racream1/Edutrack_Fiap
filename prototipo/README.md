# e-DUC: protótipo navegável (P04)

Protótipo web estático do e-DUC, "plataforma de gestão do desenvolvimento do aluno". Todos os dados são **fictícios**: o Colégio Horizonte, as professoras e os alunos foram inventados.

## Como abrir
- **Duplo clique em `index.html`** ou em **`e-DUC_prototipo.html`** (a versão em arquivo único, com CSS e JS embutidos, mais prática para enviar). Não precisa de internet, servidor nem instalação.
- Para publicar, basta subir a pasta `prototipo/` (ou só o arquivo único) em qualquer hospedagem estática, como GitHub Pages ou Netlify.
- Melhor visualização: no computador, em tela cheia (a partir de 1280 px). No perfil Professora, o app aparece dentro de uma moldura de celular. Também funciona direto no celular (375 px ou mais).
- A fonte Inter vem do Google Fonts quando há internet. Sem conexão, o protótipo usa a fonte do sistema.

## Roteiro de demonstração (3 minutos)
O painel à esquerda do celular traz o roteiro com links diretos para cada tela.

| Tempo | Tela (endereço) | O que mostrar | Hipótese |
|---|---|---|---|
| 0:00 | Minha turma (`#/turma`) | Registros da semana e os 8 alunos ainda sem registro (ponto âmbar). | — |
| 0:20 | Registro rápido (`+` ao lado do Lucas) | Aprendizagem → "avanço". **3 toques, sem digitar**. A confirmação mostra "Registrado em N s". | H1 (crítica) |
| 0:40 | Registro em lote (`#/lote`) | "A turma toda" + toque nas exceções → salva 24 registros de uma vez. | H1 |
| 0:55 | Linha do tempo do Lucas (`#/aluno/lucas`) | 3 anos e 3 professoras; alergia a amendoim na ficha de atenções; faixa de evolução (leitura passa de âmbar a verde, matemática de verde a âmbar); filtro "Aprendizagem". | H2 |
| 1:25 | Fechamento do Lucas (`#/fechamento/lucas`) | Síntese sugerida "a partir de N registros", editável → **Gerar devolutiva à família** → marcar como concluído. | H3 |
| 1:55 | Passagem → Minha turma de 2027 (`#/passagem/2027`) | Resumo "antes do primeiro dia" (3 alunos com cuidados de saúde) → dossiê do **Theo** (diabetes tipo 1). Se houver tempo, mostrar também o dossiê do Lucas sendo preparado (`#/passagem/preparar/lucas`). | H2 (dor principal) |
| 2:25 | Gestão (botão no topo) → `#/gestao` | Adoção de 83% (1º B e 6º A sem registros), sinais de atenção, fechamentos pendentes, gráficos. Clicar no 4º ano B → Lucas: o dado de saúde fica oculto; "Mostrar" registra o acesso em **Privacidade e LGPD**. | H4 |
| 2:50 | Modo teste (link no rodapé, `#/teste`) | O tempo do registro feito no começo da demonstração, a média e a exportação em CSV. | H1 |

Antes de apresentar, use **Restaurar dados** (no topo) para voltar ao estado original.

## Telas
Professora: `#/turma`, `#/registrar`, `#/registrar/ID`, `#/lote`, `#/aluno/ID`, `#/fechamento`, `#/fechamento/ID`, `#/passagem`, `#/passagem/preparar`, `#/passagem/preparar/ID`, `#/passagem/2027`, `#/dossie/ID`.
Gestão: `#/gestao`, `#/gestao/turma/ID`, `#/gestao/aluno/ID`, `#/gestao/lgpd`. Apoio: `#/teste`.

## O que é simulado
- **Data fixa:** "hoje" é 03/12/2026 (semana de 30/11 a 04/12, 3º trimestre). Os registros novos recebem essa data e a hora real.
- **Síntese, devolutiva e rascunho de dossiê:** montados por regras e modelos de texto em JavaScript, sem IA. Os 6 alunos principais do 4º B (Lucas, Ana Clara, Miguel, Beatriz, Davi e Sofia) têm textos pré-escritos que citam fatos dos próprios registros. Os demais recebem um texto gerado por regras a partir dos marcadores e das notas. A tela sempre mostra quantos registros foram usados e pede revisão da professora.
- **Ditado:** o microfone digita uma frase pronta. Não há reconhecimento de voz.
- **Envio da devolutiva:** só copia o texto. Não há envio real à família.
- **Perfis e login:** não há login. A alternância Professora/Gestão é livre, e as regras de acesso aparecem descritas na tela de LGPD.
- **Painel da gestão:** 4º A e 4º B são calculados ao vivo a partir dos registros. As outras 10 turmas e as séries históricas são números fixos fictícios, e o detalhe por aluno existe só para 4º A e 4º B.
- **Persistência:** tudo fica no `localStorage` do navegador. Nada é enviado a servidor.
- **Textos jurídicos** (LGPD) são ilustrativos e ainda não foram validados com assessoria jurídica.

## Arquivos
- `index.html`, `css/styles.css`, `js/*.js`: fontes (scripts clássicos, sem build e sem dependências).
  `data.js` (dados fictícios) · `core.js` (estado e consultas) · `sintese.js` (síntese, devolutiva e dossiê) · `charts.js` (gráficos SVG/CSS) · `ui.js` (componentes) · `views-prof.js` · `views-gestao.js` · `app.js` (roteador).
- `e-DUC_prototipo.html`: versão em arquivo único. **Gerada** por `python3 build_single.py`; rode o script de novo depois de editar os fontes.
