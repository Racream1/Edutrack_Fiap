# 04 · O que acontece no navegador

> Histórico do ensaio anterior. Para usar a versão integrada, siga a [revisão atual](06-revisao.md).

[Plano de trabalho](README.md) · [Cenários e causas no código](03-regras.md) · [Cópia para ensaio](historico/e-DUC-ensaio.html)

Em 13/12/2026, testei a revisão `6559a30` com dados fictícios em contextos descartáveis do Chromium 153.0.8010.12, via Playwright. Usei uma cópia temporária com Express 4.22.3, jsPDF 4.2.1 e AutoTable 5.0.9, versões diretas do arquivo de dependências. Usei npm com scripts de instalação desativados porque o executável local do Bun não estava disponível. Não alterei o ambiente de instalação do projeto. Os testes medem comportamento técnico. A validação com educadores permanece em aberto.

## 1. Qual arquivo abrir

| Canal | Resultado observado | Consequência |
|---|---|---|
| Servidor Express em cópia local | Marca carregou. PDF escolar de Lucas com quatro páginas. Após publicação anual em sessão de teste, PDF de Cláudia com três páginas. | Serve para desenvolvimento com dependências instaladas. A via escolar contém material interno. |
| HTML original aberto diretamente | Login e navegação disponíveis. Marca sem imagem e erro de biblioteca ao exportar. | Corrigir a instrução do slide 17 se este for o arquivo entregue. |
| Estrutura copiada pelo fluxo Pages, simulada em servidor estático sob `/e-duc/` | HTTP 404 nas duas bibliotecas de PDF e na imagem. O botão de PDF informa que a biblioteca não carregou. | O teste reproduz a estrutura do pacote. Não houve publicação nem validação de uma URL pública. |
| [Ensaio separado](historico/e-DUC-ensaio.html) | Com Chromium em modo offline, marca, registro, três perfis e download do PDF escolar funcionaram. O PDF de Lucas abriu com quatro páginas. | Usar para ensaio com exemplos fictícios. A cópia conserva os problemas de lógica do commit. Regerar após as correções. |

A cópia incorpora as duas bibliotecas e suas licenças, a marca e o ícone. Remove a solicitação de fontes do Google e usa a fonte de reserva disponível no computador. É um experimento local, fora da geração oficial. Nenhum arquivo do protótipo original foi substituído. Anexos de exemplo externos não foram validados offline.

## 2. Navegação e ações

Percorri 29 rotas por largura, 390 × 820 e 1366 × 820, com login pelo acesso rápido e navegação por hash. Verifiquei o destino, a presença de conteúdo, os erros de execução e a largura do documento. Esse percurso não cobre todos os botões nem substitui testes em aparelho físico.

| Perfil | Rotas após `#/` | Resultado |
|---|---|---|
| Professor, 14 | turma, mural, presenca, notas, registrar/lucas, lote, aluno/lucas, aluno/lucas/notas, aluno/lucas/fechamento, passagem, passagem/preparar, passagem/preparar/lucas, passagem/2027, teste | Sem desvio de rota ou excesso de largura do documento. As rotas antigas de passagem continuam acessíveis por endereço. |
| Aluno / responsável, 6 | portal, portal/mural, portal/notas, portal/chat, portal/frequencia, portal/fechamento | Sem excesso de largura. Ao pedir a tela de risco, o responsável volta ao portal. Isso não garante isolamento entre famílias. |
| Gestão, 9 | gestao, gestao/risco, gestao/mural, gestao/notas, gestao/turma/4B, gestao/aluno/lucas, gestao/aluno/lucas/notas, gestao/aluno/lucas/fechamento, gestao/lgpd | Em 1366 px, todas couberam. A 390 px, as nove excederam a largura. O painel mediu 672 px, risco 550 px e perfil 869 px. Demonstrar gestão no computador. |

Não houve exceção JavaScript não tratada nesse percurso no servidor. Para gestão no celular, permitir quebra de linha nos controles, colocar tabelas em contêiner com rolagem própria, empilhar cartões e verificar ações dos modais a 360, 390 e 768 px. Aceite proposto para cada tela — a página inteira cabe na largura e o foco permite alcançar cada controle.

## 3. Casos exercitados

| Caso | Ação e resultado | Decisão |
|---|---|---|
| Registro | Em Minha turma, tocar no + de Lucas, na primeira dimensão e em leitura. Surgem confirmação, Desfazer e atalho da linha do tempo. O perfil passou a 49 registros em três anos. | Mostrar os três toques começando no +. O tempo real de professoras ainda precisa ser medido. |
| Notas, R03 | Em Português do 3º bimestre, salvar consolidada, mudar para parciais vazias, salvar de novo e voltar à consolidada. Os 24 valores somem. A interface informa zero notas salvas. | Não usar o salvamento em lote na gravação até proteger alterações. Usar apenas dados descartáveis na reprodução. |
| Ciência, R04 | No 1º bimestre de Lucas, Helena reabriu, trocou a devolutiva e republicou. Cláudia recebeu o texto novo com as duas confirmações antigas de abril e sem novo botão de ciência. | Vincular leitura à edição publicada. Para o roteiro atual, usar o 3º já publicado e ainda pendente de leitura. |
| Exportação | Publicar o fechamento final de Lucas e abrir o mesmo período como Cláudia. A via familiar baixou e não continha o termo de alergia pesquisado. Ela incluía nomes de outros responsáveis na trilha de ciência. | Separar os modelos. Revisar destinatários e buscar um marcador inserido apenas em campo interno antes da liberação. A amostra não garante sigilo em todos os casos. |
| Gestão | Em Sinais de Risco, a base limpa trouxe seis alertas, três críticos e três em atenção. Salvei um acompanhamento fictício de Valentina e o texto reapareceu após recarregar e entrar novamente. | Mostrar o motivo e o próximo passo. O registro simula um contato, sem efetuar chamada ou envio. |
| Rascunhos, R01 | Escrever sem enviar no chat e no mural de Cláudia, sair e entrar como Débora na mesma aba. Os dois campos carregam texto anterior. | Limpar ou separar por sessão, aluno, destinatário e canal, incluindo seleção de anexos. |
| Versão anterior | Serializar o estado de uma sessão de `8854906` e carregá-lo na revisão atual. Lucas passou a cinco períodos pendentes e três chamadas, contra três períodos publicados, um em revisão, um pendente e 11 chamadas na base nova. | Não apagar trabalho de usuários. Ensaiar em janela limpa e projetar migração que conserve edições e explicite períodos sem correspondência. |

## 4. Teste repetível entregue

Com Python, Playwright e Chromium para Playwright disponíveis, rodar na raiz do repositório.

```powershell
python docs/revisao-p04/historico/verificar.py
```

O [script](historico/verificar.py) abre uma sessão descartável para cada grupo de ações, sem usar o perfil pessoal. **Na cópia desta revisão, o resultado esperado é quatro verificações aprovadas e três falhas**, com saída 1. Passam marca, registro, PDF escolar e persistência da tratativa. Falham isolamento do chat, isolamento do mural e preservação das 24 notas. A meta após as correções é saída 0. O script usa a ordem das contas demonstrativas e as ações desta revisão. Ao alterar a interface, conferir os seletores antes de interpretar falhas. O percurso das 29 rotas e os demais cenários da tabela são verificações adicionais da auditoria.

Para gerar outra cópia, partir de um HTML reconstruído com os fontes revisados e as dependências instaladas em uma cópia de trabalho. O [gerador experimental](historico/ensaio_offline.py) requer a estrutura atual e um destino novo. Ele não atualiza a cópia anterior.

```powershell
python prototipo/build_single.py
python docs/revisao-p04/historico/ensaio_offline.py ./ensaio-revisado.html
python docs/revisao-p04/historico/verificar.py ./ensaio-revisado.html
```

O primeiro comando regenera o HTML oficial da cópia de trabalho. Antes de distribuir, testar o arquivo exato em outro computador, auditar as duas vias do PDF, testar pelo teclado e confirmar o acesso pelo canal combinado com o grupo.
