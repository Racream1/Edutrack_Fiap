# Changelog — e-DUC

As entradas separam a implementação de Juan da integração local do P04. As datas correspondem ao histórico de desenvolvimento. A publicação do protótipo é uma etapa independente.

## 2026-12-14 · Gestão em uma janela de navegador no guia

- As etapas [11 · Painel da escola](docs/revisao-p04/evidencias/gestao-painel.png) e [12 · Acompanhamento](docs/revisao-p04/evidencias/gestao-acompanhamento.png) mantêm as instruções à esquerda da página nas telas com espaço para duas colunas. Em celulares na vertical, seguem o padrão compacto dos outros perfis.
- A janela da Gestão exibe um endereço simulado que acompanha a página atual. **Ampliar** recolhe as instruções e **Voltar ao guia** recupera a etapa. O painel, os filtros e as janelas de ação se ajustam à área disponível.
- O teste de layout verifica as nove telas de Gestão do índice e o espaço dos dois diálogos de risco. O ensaio de navegação verifica a posição das instruções e os controles de ampliação em 14 tamanhos.

## 2026-12-14 · Segunda revisão visual e funcional

- O guia preserva a etapa ativa ao reabrir o índice e reorganiza a orientação em [celulares na horizontal](docs/revisao-p04/evidencias/guia-paisagem.png).
- Registro detalhado, chamada, transição, boletins e tabelas da gestão se ajustam à área disponível. A validação de ações de risco aparece dentro do diálogo.
- O ditado simulado para ao trocar de registro. A família mantém rascunhos separados por mensagem e data da falta. A troca de perfil limpa os campos de entrada.
- O mural devolve o foco ao fechar a foto. No index aberto pelo disco, o vídeo abre em outra aba. No guia e na versão livre empacotada, o botão baixa o arquivo.
- [Revisão por perfil e limites dos testes](docs/revisao-p04/07-validacao.md) com 21 cenários, 704 medições e ensaio das 12 etapas em 14 tamanhos.

## 2026-12-14 · Guia publicado em [d82be8e](https://github.com/Racream1/Edutrack_Fiap/commit/d82be8e)

### Índice e roteiro da apresentação

- **Roteiro** e **Telas** seguem o mesmo padrão à esquerda, com grupos por perfil, numeração e destaque do item atual. Ao pesquisar entre os 33 atalhos, cada tela conserva o número original. A entrega a Patrícia e a conferência da leitura de Cláudia mantêm o roteiro aberto.
- O roteiro passou de 9 para 12 etapas. **Ver insights** abre o [Fechamento final](docs/revisao-p04/evidencias/insights.png) na etapa 6. Em seguida, **Ver mural** mostra o [Mural da turma](docs/revisao-p04/evidencias/mural-turma.png) e **Ver como família** abre o [Mural da família](docs/revisao-p04/evidencias/mural-familia.png). As três telas aparecem mesmo quando o apresentador só avança.
- Em celulares de pouca altura, os atalhos ocupam a largura do painel de instruções e os insights aparecem próximos ao topo. O teste em 320 × 568 px verifica se todos os atalhos das etapas 6 a 8 cabem no painel.

### Fluxo de entrega e leitura

- O [guia](prototipo/Guia-e-DUC.html) permite acompanhar Lucas desde o registro de Helena até a leitura do dossiê por Patrícia. Na etapa 6, escolha **Preparar entrega**, revise os campos, clique em **Consolidar Dossiê** e depois em **Abrir como Patrícia**. A professora de destino abre o documento pelo mesmo aluno e confirma a leitura.
- Depois do Mural da família, o portal dá acesso à devolutiva já publicada do 3º bimestre. **Ver na escola** retorna à confirmação de Cláudia. O painel de risco encerra a apresentação com um segundo caso, o de Valentina.
- A versão livre mantém o aviso de dados fictícios e os dois links no rodapé estreito. A troca de sessão limpa a mensagem da pessoa anterior. As confirmações no celular ocupam espaço próprio. O mural permite quebrar nomes de documentos longos.

### Correções verificadas na versão integrada

| Problema anterior | Comportamento verificado |
|---|---|
| A ficha de Mariana mostrava 4º B na conta de Patrícia | A identificação do perfil acompanha a turma do aluno, 4º A. |
| A alteração de Sílvia era atribuída a Marta | A auditoria registra o nome da gestora da sessão na mudança da média, de disciplina e dos parâmetros de risco. |
| O registro da publicação de Patrícia apontava para o 4º B | A assinatura segue a conta ativa e o histórico do mural identifica o 4º A. |
| A conversão de notas apagava parciais sem aviso | Redigitar a média preserva os componentes. Uma conversão efetiva ou exclusão pede confirmação. Cancelar conserva os dados. |
| Reanalisar restaurava sugestões excluídas | A reanálise respeita recusas, edições e validações. A participação familiar deixou de servir como evidência de competência do aluno. |
| A passagem exibia uma cópia antiga do dossiê | Fechamento e passagem usam o mesmo documento. Apenas a regente de destino pode confirmar o recebimento. Reabrir exige nova confirmação. |

### Validação e limites

- [Testes complementares](prototipo/guia/qa/validar.py) cobrem os seis casos acima e verificam separadamente o cancelamento e a confirmação da troca de modalidade. A média de exemplo de Lucas já era 8,2. O teste redigita 8,2 para conferir a preservação e usa 8,9 para exercitar a conversão.
- [Inspeção visual](prototipo/guia/qa/layout.py) em seis larguras de 320 a 1366 px, incluindo diálogos, anexos longos, uso livre, roteiro e recebimento. [Capturas da revisão](docs/revisao-p04/evidencias/) e [relatório dos testes](docs/revisao-p04/07-validacao.md).
- Restrições do cenário local. Os registros individuais são fictícios e cobrem duas turmas. O ano letivo de exemplo é 2026. Os rascunhos de notas ficam em memória até salvar ou descartar e podem ser perdidos ao recarregar a página. Não houve homologação em aparelhos físicos ou envio de mensagens reais.

## 2026-12-13 · Integração local do P04 · `9400d81`

### Adicionado

- [Guia com índice, busca e instruções](prototipo/guia/README.md), nove etapas de apresentação e 33 atalhos. O guia e a versão livre usam os mesmos módulos de `prototipo/`.
- Resumo pedagógico no perfil docente com competências validadas, último desafio, estratégias e acesso ao fechamento anual. O histórico combina filtros de ano e dimensão.
- [Revisão do P04](docs/revisao-p04/README.md), transcrição e resumo da reunião, material `LIVE_Entregavel_Parcial_04.pdf`, testes e capturas.

### Alterado

- Integração das correções de autoria, notas, talentos e transição verificadas em 14/12. O fechamento usa quatro bimestres e um fechamento final. Uma republicação exige nova ciência e mantém o registro da versão anterior.
- A chamada abre no dia local, com calendário e histórico sob demanda. A frequência usa as chamadas salvas da turma e do período. A gestão distingue as turmas detalhadas dos totais ilustrativos e registra a abertura de conteúdo restrito.
- Melhoria de filtros, botões de leitura e PDF, cabeçalhos, grades de notas e barras de ação. O mural e o portal separam rascunhos ao trocar de conta ou de aluno.
- Geração dos dois arquivos offline em [build_single.py](prototipo/build_single.py). Marca, vídeo e bibliotecas de PDF com licenças acompanham os arquivos. Ajustes no servidor e no empacotamento para Pages.

### Removido

- Imagem redundante `public/assets/aistudio/Gemini_Generated_Image_*.png`. A marca utilizada pelo protótipo está em `prototipo/media/logo.png`.

## 2026-12-13 · Juan · `6559a30`

- Fechamento por bimestre e final, unificação da passagem no fechamento, sugestões de talentos, geração de PDF e painel de risco com ações de acompanhamento.
- Ajustes no perfil do aluno, no mural e nos seletores móveis. [Comparação dos 19 arquivos com a versão de 12/12](docs/revisao-p04/02-commit.md).

## 2026-12-12 · Juan · `8854906`

- Identidade visual, autenticação unificada por perfil, diário de notas, boletim e estrutura inicial do fechamento. Ajustes no modelo de dados e nas telas.

## 2026-12-10 · Juan · `e0bcd06`

- Portal da família, vínculos de responsáveis, mural multimídia e telas de chamada e frequência. Esquemas de perfil do aluno e visibilidade das postagens.

## 2026-12-06 — Entregável Parcial 04
- Contexto do e-DUC, plano do P04 e especificação do protótipo.
- Kit de validação completo, incluindo como o modo teste mede o tempo.
- Preço de referência definido em R$ 2,40 por aluno/mês.
- Pesquisa de mercado e concorrência para o pitch.
- Protótipo navegável do e-DUC (Etapa 2A) e verificação com capturas de tela (Etapa 3).
- Pitch deck consolidado (Etapa 4), banca simulada e correções (Etapa 5).
- Fechamento do P04 (Etapa 6).
- Preparação da publicação do protótipo no GitHub Pages.
