# e-DUC · Protótipo P04

Para apresentar, **abra [Guia-e-DUC.html](Guia-e-DUC.html)** no navegador. O arquivo funciona offline e começa na turma de Helena. No computador, use tela cheia para manter o índice à esquerda. No celular, abra o índice pelo botão de menu. Para voltar ao início com os dados de exemplo, selecione **Reiniciar demonstração**.

| Quero | Onde começar |
|---|---|
| Apresentar com instruções de clique | [Guia interativo](Guia-e-DUC.html) e [roteiro passo a passo](guia/README.md) |
| Entrar como outro docente, responsável ou gestor | [Versão livre](e-DUC_prototipo.html) ou [aplicação modular](index.html) |
| Entender os ajustes e a cobertura dos testes | [Revisão visual e funcional](../docs/revisao-p04/07-validacao.md) |
| Consultar a reunião e o último commit analisado | [Documentos do P04](../docs/revisao-p04/README.md) |

## Apresentação em três minutos

| Tempo | Demonstração | Ponto a explicar |
|---|---|---|
| 0:00 | Na turma, use o **+** de Lucas, escolha **Aprendizagem** e **leitura**. | O último toque salva o registro. Há opção de desfazer. |
| 0:30 | Abra **Linha do tempo**, filtre a dimensão e avance ao boletim. | A observação da aula passa a fazer parte do histórico. |
| 1:00 | Abra **Fechamento** e depois **Fechamento Final**. Use **Ver talentos** e **Ver estratégias**. Escolha **Preparar entrega**, revise, selecione **Consolidar Dossiê** e **Abrir como Patrícia**. Marque como lido. | Os quatro bimestres alimentam a transição. A professora revisa as sugestões. O PDF escolar inclui dados internos. |
| 1:45 | Use **Ver mural**, mostre o público da postagem e selecione **Ver como família**. | Compare o que a turma recebe com o que fica restrito à família de Lucas e à equipe escolar. |
| 2:00 | Avance ao portal, abra **Fechamento**, leia o parecer publicado do 3º bimestre e confirme. Confira **Ver na escola** e retome o roteiro. | A família lê um parecer anterior. A confirmação identifica a pessoa e a versão lida. |
| 2:30 | Avance à gestão e abra o painel de risco. Registre uma ação fictícia para Valentina e confira o histórico. | É outro caso. O painel explica o alerta e indica a cobertura dos dados. |

## Organização e limites

- `index.html`, `js/` e `css/` contêm a aplicação compartilhada. `media/` reúne os recursos locais e `vendor/` as bibliotecas de PDF e suas licenças.
- `guia/` contém a orientação, o índice e os testes. Depois de alterar os fontes, execute `python prototipo/build_single.py` na raiz para gerar os dois HTMLs. Para manter o link entre os arquivos, deixe os dois na mesma pasta.
- O guia guarda dados da sessão na aba. A versão livre guarda dados no navegador. As alterações de uma versão não passam para a outra. Os atalhos da passagem consultam os mesmos dossiês do fechamento. Na apresentação, use o fechamento final no perfil do aluno.
- O dia atual e a semana são lidos do dispositivo ao abrir o protótipo. A chamada abre em **Hoje**. Use **Alterar data** para escolher uma chamada anterior e **Voltar para hoje** para retornar. Os registros históricos, os quatro bimestres e os prazos de exemplo pertencem ao ano letivo de 2026. Há dados individuais em duas turmas, 4º A e 4º B. As outras oito turmas e as séries históricas do painel usam exemplos agregados. Os dados, as contas e a escola são fictícios.
- O ditado usa uma frase pronta. Os textos sugeridos usam regras e exemplos pré-escritos. Login, controle de acesso, leitura, envio e acompanhamento são simulações locais. Use apenas dados fictícios.
