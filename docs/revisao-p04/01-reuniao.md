# 01 · O que mudou na reunião de 11/12/2026

**Decisão que orienta a demonstração do e-DUC** — acompanhar a progressão de um aluno do Fundamental I, inclusive quando muda de turma ou de professor. A equipe quer que uma pessoa consiga ver o valor desse acompanhamento sem precisar conhecer o sistema. Marcelo ficou com a preparação da demonstração a partir dos ajustes de Juan.

**Leitura e limites** — Foram lidos os 236 blocos de [transcricao.txt](../reuniao-2026-12-11/transcricao.txt), de 00:00:00 a 02:09:00, e o [resumo.txt](../reuniao-2026-12-11/resumo.txt). Os horários abaixo são posições na gravação. Algumas falas de interlocutores diferentes foram reunidas sob o mesmo nome. O texto termina com uma fala incompleta e a lista enviada no grupo não está transcrita. Por isso, o aceite em 02:09:00 não comprova a aprovação de cada funcionalidade debatida.

## 1. Qual problema a demonstração deve resolver

Entre 00:09:12 e 00:22:34, o grupo questionou se estava tentando mostrar um ERP inteiro, facilitar a rotina docente ou dar visibilidade à família. A discussão evoluiu. Em 01:37:25 a equipe identifica o acompanhamento do aluno como foco, e em 02:05:41–02:08:31 escolhe como apresentá-lo. O [contexto das etapas anteriores](../CONTEXTO.md) já priorizava a perda do histórico na troca de turma. Há base para uma história única.

**Proposta de roteiro, sujeita à prova no protótipo** — uma professora registra uma observação. Meses depois, outra professora abre a ficha do mesmo aluno pela nova turma, identifica um avanço e uma dificuldade, confere os registros de origem e decide o que acompanhar. A gestão vê se há um padrão coletivo. A família recebe apenas a comunicação destinada a ela. Se o protótipo só simular a transição de ano, apresentar dois momentos preparados e explicar a simulação.

**Pergunta para testar o valor** — ao abrir o perfil pela primeira vez, o que a próxima professora consegue descobrir sobre esse aluno e qual registro justifica a conclusão? A resposta precisa estar na tela. Essa pergunta é uma proposta de teste, sem resultados presumidos.

## 2. Decisões, alternativas e efeitos sobre o protótipo

Os registros abaixo descrevem a reunião de sexta. A coluna final propõe como revisar a versão posterior à reunião. Uma proposta discutida não comprova implementação.

| Momento | O que a equipe discutiu ou definiu | O que conferir na demonstração |
|---|---|---|
| 00:00:38–00:08:37 | Dificuldades com forks, importação e permissões. A conversa não confirma escrita para todos. | Separar acesso à demonstração, leitura do código e permissão de envio. Identificar o commit usado antes de gravar. |
| 00:09:12–00:16:48, 00:19:27–00:20:52 | Priorizar o diferencial e conectar professor, responsável e gestão pelo mesmo dado. A chamada foi um exemplo de conexão. | Evitar uma visita a todos os menus. Usar o mesmo aluno, turma e período em todos os perfis. |
| 00:24:04–00:29:56 | Levantamento inicial e análise de forças e oportunidades. Registro individual ou em lote, memória e síntese foram priorizados. A lista de lacunas refletia a versão de sexta. | Revalidar notas, alertas e demais lacunas no código atual. Identificar voz, IA, mensagens ou integrações simuladas antes de narrá-las. |
| 00:30:20–00:35:44, 00:50:59–00:53:11 | A escola precisa perceber o benefício. Houve convergência em manter gestão enxuta. Menus administrativos e modelos de tela foram sugestões. | Mostrar uma decisão pedagógica baseada em dados. Deixar cobrança, fiscal, contabilidade e matrícula fora da demonstração principal. |
| 00:36:14–00:39:07, 01:02:29, 01:11:32–01:12:01, 01:53:38 | O grupo quer destacar competências com apoio de notas e observações. A recapitulação move o destaque do fechamento para o perfil do aluno. | Mostrar um ponto forte e seus registros de origem. Separar evidência de interpretação. Evitar prognóstico vocacional e rótulos permanentes. |
| 00:39:32–00:42:32, 00:47:46–00:50:01, 00:55:11–00:59:36 | Vídeo, tour guiado e link navegável foram considerados. O roteiro existente, organizado por perfil, foi bem recebido. Domínio e hospedagem ficaram em aberto. | Atualizar marca e roteiro. Provar professor e responsável no celular e gestão no computador. Testar o primeiro acesso em uma janela limpa. |
| 01:06:52–01:08:34 | Mural geral e postagem dirigida ao responsável de um aluno, com possibilidade de anexos. Um responsável pode acompanhar mais de um filho (00:15:23). | Criar uma postagem geral e outra individual. Trocar o aluno selecionado e conferir a separação entre os conteúdos. Usar anexos fictícios. |
| 01:08:44–01:10:04, 01:12:31, 01:35:33 | Muitos cliques e excesso de informação colocam em dúvida a promessa de agilidade. O cronômetro existe para testes. Um relatório adicional de produtividade foi apenas cogitado. | Medir ações e tempo de um registro comum. Verificar se a professora precisa preencher opções irrelevantes. Evitar prometer economia de tempo sem testes reais. |
| 01:13:30–01:20:37 | Notas e boletim ganham prioridade na navegação. Surgiram opções para a passagem anual, como integrá-la ao fechamento do quarto bimestre. | Verificar lançamento, boletim e síntese com o mesmo período. Preparar dados fictícios de fim de ano para evitar preencher quatro períodos durante a apresentação. |
| 01:21:31–01:29:07 | A composição da turma muda de ano para ano. A equipe questionou a transferência manual de dados, pois a memória pertence ao aluno. | Comprovar a continuidade do histórico mesmo com troca de turma. O fluxo pode ser simulado. A remoção da tela de passagem ficou em aberto. |
| 01:30:03–01:33:50 | Proposta de acesso direto pela turma, perfil resumido, competências, desafios, notas e histórico por ano. O fechamento coletivo teria finalidade diferente. | Tentar chegar ao histórico sem iniciar um fechamento. Separar a devolutiva individual dos indicadores agregados. |
| 01:34:39–01:47:09 | Discutiram notas, frequência, desempenho, registros e composição das turmas. Houve interesse em aproveitar o painel de gestão. A escolha dos indicadores, fórmulas e comparações ficou aberta. | Começar por frequência e notas com período e tamanho da turma visíveis. Se houver comparação entre anos, informar quantos alunos permaneceram. Mudanças servem para investigar causas. Evitar atribuir culpa ao docente ou aluno. |
| 01:53:38–01:55:02 | A proposta inicial de alerta à família foi revista. O caso de faltas recorrentes deve chamar a atenção da gestão para que a equipe pedagógica investigue. | Mostrar qual aluno requer atenção, por qual período e com quais faltas. Tratar evasão como hipótese. Uma mensagem à família pode ser uma etapa posterior, com revisão humana. |
| 01:55:56–02:03:20, 02:05:12–02:08:31 | Acordo final de demonstrar o Fundamental I (1º ao 5º ano). Fundamental II e Ensino Médio entram no plano de expansão. | Manter exemplos nos anos iniciais. Explicar que vários professores por disciplina, avaliações e frequência por matéria exigem evolução do modelo. |

## 3. Divisão do trabalho e prazos

| Frente | Evidência e grau de confirmação | Resultado esperado |
|---|---|---|
| Juan · ajustes do sistema | 00:54:12, 01:47:09 e 01:49:31. Compromisso de tentar concluir os ajustes até o fim de sábado, 12/12. | Entregar uma versão identificada para Marcelo revisar. Conferir o que entrou depois do sábado antes da gravação. |
| Marcelo · protótipo e demonstração | 00:54:42–00:56:32, 01:10:34–01:11:03 e 01:49:31. Roteiro no domingo, 13/12, após receber as mudanças. O usuário confirmou a responsabilidade pelo protótipo. | Consolidar a jornada, verificar telas e exemplos, preparar a demonstração e encaminhá-la ao grupo para avaliação. |
| Douglas · apresentação | 00:14:26. Indicado para montar o pitch. Em 00:53:44 e 01:52:17 há falas com identificação ambígua. | Confirmar com o grupo quem fecha o arquivo. Entregar ao responsável as telas aprovadas e as limitações do protótipo. |
| Grupo · revisão | 01:47:41–01:53:11. A revisão assíncrona ganhou preferência. Quinta, 17/12, e sexta, 18/12, foram cogitadas para alinhamento. | Cada participante devolve observações com a tela, a ação e o resultado encontrado. Não depender de uma reunião ainda sem horário confirmado. |
| Acesso e envio | 00:57:18–00:59:06. Houve ofertas de hospedagem, sem decisão de plataforma ou responsável final. | Nomear quem verifica o acesso externo, confere o prazo e protocola a entrega. |

### Prazos que exigem atenção

- **P04 em dezembro** — em 00:46:10 a gravação da aula informa **17/12/2026**. Em 01:49:31 alguém relata que o sistema mostra **18/12/2026**. O [guia, p. 5](../Guia_FIAP_Entregavel_Parcial_04.pdf) indica o Portal do Aluno para envio, sem informar o dia. Conferir a data e o horário no portal. Por prudência, a recomendação desta análise é ter a entrega pronta até 16/12.
- **Formato do P04** — em 00:45:14–00:46:10 a professora pede uma experiência de alta fidelidade e permite simulação. A seção 9 do guia pede apresentação em PPT ou PDF acompanhada de material para acessar ou visualizar o protótipo. Se depender de link, o acesso precisa funcionar e as instruções devem acompanhar o arquivo. Vídeo guiado é uma opção. A sugestão de 12 a 15 slides em 01:04:19 é interna.
- **Aula de 29/01/2027** — em 00:47:05 a professora orienta uma apresentação de cinco minutos por uma pessoa diante da banca. A duração da demonstração de dezembro ficou em discussão em 01:04:48–01:05:43. O vídeo pitch de até cinco minutos citado na seção 10 do guia é parte da entrega final do TCC.

## 4. O que corrigir na leitura do resumo automático

1. **Papéis** — o resumo mistura os responsáveis por pitch e protótipo. A sequência verificável é Juan → Marcelo → revisão do grupo. A divisão inicial em três frentes técnicas mudou ao longo da reunião.
2. **Escopo** — o grupo convergiu no acompanhamento contínuo, com entrada pelo Fundamental I. A redação comercial da proposta e a lista exata de funções ainda exigem revisão.
3. **Alertas e talentos** — a recapitulação do fim altera o destinatário principal do alerta e o local de exibição das competências. Priorizar gestão e perfil individual, respectivamente.
4. **Agenda e formato** — o grupo já ouviu um trecho da aula durante a reunião. O roteiro guiado e a revisão assíncrona são aproveitáveis mesmo sem reunião marcada, vídeo obrigatório ou contratação de hospedagem.
5. **Pedidos e ideias** — relatórios de produtividade, remoção definitiva da passagem, ERP ampliado e uma fórmula fechada para indicadores não receberam aprovação específica.

## 5. Dependências fora da interface

- **Mercado e viabilidade** (02:03:20–02:05:12). Quem fechar o pitch deve distinguir o mercado educacional total do segmento inicial atendido e revisar os efeitos no preço, tamanho da escola e custos do P03. Uma expansão futura não comprova alcance atual.
- **Evidências reais**. As nove entrevistas do P01 documentadas em [CONTEXTO.md](../CONTEXTO.md) ajudam a justificar o problema. Para validar a solução, registrar sessões reais, dificuldades e mudanças com o [kit de validação](../../validacao/README.md). A revisão entre colegas e os dados fictícios da demonstração devem ser identificados separadamente.
- **Publicação**. Usar dados fictícios e revisar o conteúdo compartilhado. Manter os arquivos brutos de transcrição, anexos pessoais e notas privadas fora do material público.
