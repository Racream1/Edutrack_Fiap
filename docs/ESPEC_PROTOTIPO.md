# Especificação do protótipo e-DUC (P04)

## 1. Para que serve este protótipo
Reduzir as incertezas mais importantes da tese, não mostrar um produto final:

| Incerteza | Como o protótipo ajuda a testar |
|---|---|
| **H1 (crítica):** a professora registra durante a aula? | Fluxo de registro rápido no celular, com cronômetro embutido (tempo por registro) |
| **H2:** o histórico preservado é útil na troca de turma? | Dossiê de passagem de turma, lido pela professora que recebe a turma |
| **H3:** a síntese do período economiza tempo no fechamento? | Fechamento com síntese sugerida a partir dos registros, editável |
| **H4:** a gestão enxerga valor suficiente para pagar? | Painel da gestão com indicadores pedagógicos e de adoção |

## 2. Funcionalidades-chave (dor → proposta de valor → funcionalidade)

| Passo | Funcionalidade-chave | Dor que responde (evidência P01) | Papel |
|---|---|---|---|
| **Registrar** | Registro rápido em aula (até 3 toques: aluno → dimensão → marcador; nota curta opcional) | Até 5h/semana registrando fora da sala (professoras) | Professora |
| **Preservar** | Linha do tempo longitudinal do aluno (vários anos, filtrável por dimensão) + ficha de atenções/saúde digital | Histórico se perde na troca de turma — "conversa de corredor" (2/2 professoras); ficha de saúde em pasta física (diretora) | Professora / Gestão |
| **Interpretar** | Fechamento do período com síntese sugerida a partir dos registros; devolutiva personalizada à família | Comunicação reativa e genérica (6/6 responsáveis) | Professora |
| **Interpretar** | Dossiê de passagem de turma (o que funciona com o aluno, atenções, pendências) | Perda do histórico na troca de turma — dor principal | Professora que recebe |
| **Agir** | Painel da gestão: adoção dos registros por turma, alunos com sinais de atenção, evolução por dimensão, pendências de fechamento | "Não tem nada formal" de indicador pedagógico (diretora) | Diretora |
| Transversal | Privacidade e LGPD: perfis de acesso, dado sensível sinalizado, registro de quem acessou | Risco apontado no feedback do P02 | Gestão |

**Fora do escopo (de propósito):** app para pais, financeiro/matrícula/secretaria (território dos ERPs), chat, agenda, alunos atípicos (expansão futura). A família aparece apenas como destinatária da devolutiva.

## 3. Cenário fictício (todos os dados são inventados e sinalizados)
- Escola: **Colégio Horizonte** — ensino fundamental, ~260 alunos, 12 turmas.
- Professora (usuária): **Prof.ª Helena Duarte**, regente do **4º ano B** (24 alunos) em 2026; receberá o **5º ano A** em 2027.
- Diretora: **Marta Azevedo**.
- Aluno-exemplo com histórico rico: **Lucas Ferreira**, 4º ano B, na escola desde o 2º ano (2024). Trajetória: dificuldade de leitura em 2024 → reforço e avanço em 2025 → em 2026 lê com fluência, atenção em matemática (frações); alergia a amendoim; responde bem a tarefas em dupla. Registros de três professoras diferentes ao longo dos anos.
- Pelo menos mais 5 alunos com alguns registros; o restante da turma com dados mínimos.
- Rodapé permanente: "Protótipo — dados fictícios".

## 4. Dimensões de registro e marcadores
- **Aprendizagem** (leitura, escrita, matemática, participação, avanço, dificuldade)
- **Comportamento** (colaborou, conflito, desatenção, liderança)
- **Socioemocional** (ansioso, confiante, isolado, empático)
- **Saúde e atenção** (mal-estar, alergia, acidente, medicação) — dado sensível
- **Família** (contato feito, reunião, combinado)

Cada registro: aluno, data, autora, dimensão, marcadores, tom (positivo / neutro / atenção), nota opcional.

## 5. Telas e fluxos

### Perfil Professora (mobile-first; no desktop aparece dentro de uma moldura de celular)
1. **Minha turma** — lista do 4º ano B com busca, indicador de quem ainda não tem registro na semana e resumo "X registros esta semana".
2. **Registro rápido** — toca no aluno → escolhe dimensão → marcadores → (nota opcional, com botão de ditado simulado) → Salvar. Confirmação mostra "Registrado em N s". Deve ser possível concluir em 3 toques sem digitar.
3. **Registro em lote** — "A turma toda" + marcar exceções (ex.: atividade em grupo).
4. **Aluno · Linha do tempo** — histórico de 2024 a 2026 agrupado por ano/turma/professora, filtro por dimensão, cartão de atenções (alergia), mini-gráfico de evolução por dimensão.
5. **Fechamento do período** — por aluno: síntese sugerida a partir dos registros do trimestre (com a contagem de registros usados), editável; botão "Gerar devolutiva à família" com prévia do texto personalizado; marcar como concluído.
6. **Passagem de turma** — (a) Helena prepara o dossiê do 4º B para quem assume em 2027; (b) Helena abre "Minha turma de 2027 (5º A)" e lê o dossiê de cada aluno que vai receber: o que funciona, pontos de atenção, pendências, linha do tempo.

### Perfil Gestão (desktop)
7. **Painel da gestão** — cartões: adoção (% de professoras registrando na semana, registros por turma), alunos com sinais de atenção, fechamentos pendentes; gráfico de evolução por dimensão; tabela por turma; clique leva à turma/aluno.
8. **Aluno (visão gestão)** — mesma linha do tempo, com indicação de dado sensível.
9. **Privacidade e LGPD** — quem vê o quê por perfil, base legal/consentimento dos responsáveis, registro de acessos recentes.

### Apoio ao teste
10. **Modo teste** (`#/teste`, acessível por link discreto no rodapé) — lista os tempos de cada registro feito na sessão, média, e botão para exportar CSV e para zerar os dados. Serve para medir H1 nos testes com professoras.

Alternância de perfil (Professora / Gestão) sempre visível no topo.

## 6. Identidade visual (compartilhada com o pitch deck)
- Marca: **e-DUC** · assinatura: "plataforma de gestão do desenvolvimento do aluno".
- Cores: azul-marinho `#14213D` (texto/estrutura), verde-água `#0E7C7B` (marca/ação), âmbar `#F4A261` (destaque/atenção), vermelho suave `#D1495B` (alerta), fundo `#F7F8FA`, branco `#FFFFFF`.
- Tom por tom de registro: positivo = verde-água, neutro = cinza, atenção = âmbar.
- Tipografia: Inter (com fallback de fontes do sistema). Visual limpo, bastante respiro, cantos arredondados, sem excesso de enfeite.
- Português do Brasil em toda a interface.

## 7. Requisitos técnicos
- Site estático, sem build e sem backend: HTML + CSS + JavaScript puro, scripts clássicos (precisa abrir com duplo clique via `file://` e também em hospedagem estática).
- Navegação por hash (`#/turma`, `#/aluno/ID`, ...). Estado (novos registros, fechamentos) em `localStorage`, com opção de restaurar os dados originais.
- Sem dependências externas obrigatórias (gráficos em SVG/CSS próprios); fonte via Google Fonts é opcional, com fallback.
- Além dos arquivos-fonte, gerar uma versão em **arquivo único** `prototipo/e-DUC_prototipo.html` (CSS e JS embutidos) para facilitar a entrega.
- Responsivo: perfil Professora utilizável em celular real (375 px); perfil Gestão a partir de 1024 px.
