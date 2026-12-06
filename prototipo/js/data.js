/* e-DUC · Protótipo — dados fictícios (Colégio Horizonte).
   Todos os nomes, turmas e registros abaixo são inventados. */
window.EDUC = window.EDUC || {};

EDUC.SEED = (function () {
  'use strict';

  var HOJE = '2026-12-03'; // quinta-feira (data simulada do protótipo)

  var professoras = {
    helena:   { nome: 'Prof.ª Helena Duarte',     curto: 'Helena' },
    patricia: { nome: 'Prof.ª Patrícia Nunes',    curto: 'Patrícia' },
    renata:   { nome: 'Prof.ª Renata Campos',     curto: 'Renata' },
    sandra:   { nome: 'Prof.ª Sandra Moreti',     curto: 'Sandra' },
    juliana:  { nome: 'Prof.ª Juliana Prado',     curto: 'Juliana' },
    fernanda: { nome: 'Prof.ª Fernanda Rios',     curto: 'Fernanda' },
    carla:    { nome: 'Prof.ª Carla Mendes (reforço)', curto: 'Carla' },
    tania:    { nome: 'Prof.ª Tânia Albuquerque', curto: 'Tânia' },
    luciana:  { nome: 'Prof.ª Luciana Freire',    curto: 'Luciana' },
    debora:   { nome: 'Prof.ª Débora Lins',       curto: 'Débora' },
    cristina: { nome: 'Prof.ª Cristina Valente',  curto: 'Cristina' },
    aline:    { nome: 'Prof.ª Aline Macedo',      curto: 'Aline' },
    roberta:  { nome: 'Prof.ª Roberta Guimarães', curto: 'Roberta' }
  };

  var escola = {
    nome: 'Colégio Horizonte',
    diretora: 'Marta Azevedo',
    coordenadora: 'Sílvia Rangel',
    semana: { ini: '2026-11-30', fim: '2026-12-04' },
    trimestre: { nome: '3º trimestre de 2026', ini: '2026-08-16', fim: '2026-12-18' }
  };

  /* Turmas de 2026 — estatísticas da semana para o painel da gestão.
     4º A e 4º B são calculadas ao vivo a partir dos registros. */
  var turmas = [
    { id: '1A', nome: '1º ano A', prof: 'tania',    alunos: 20, regSemana: 31, comRegistro: 16, atencao: 1, fech: 15, dossies: 10, ultimo: '2026-12-03' },
    { id: '1B', nome: '1º ano B', prof: 'luciana',  alunos: 20, regSemana: 0,  comRegistro: 0,  atencao: 0, fech: 4,  dossies: 0,  ultimo: '2026-11-12' },
    { id: '2A', nome: '2º ano A', prof: 'renata',   alunos: 23, regSemana: 38, comRegistro: 20, atencao: 2, fech: 18, dossies: 12, ultimo: '2026-12-03' },
    { id: '2B', nome: '2º ano B', prof: 'sandra',   alunos: 22, regSemana: 27, comRegistro: 16, atencao: 1, fech: 20, dossies: 15, ultimo: '2026-12-02' },
    { id: '3A', nome: '3º ano A', prof: 'fernanda', alunos: 24, regSemana: 42, comRegistro: 21, atencao: 3, fech: 24, dossies: 20, ultimo: '2026-12-03' },
    { id: '3B', nome: '3º ano B', prof: 'juliana',  alunos: 23, regSemana: 35, comRegistro: 19, atencao: 2, fech: 17, dossies: 9,  ultimo: '2026-12-03' },
    { id: '4A', nome: '4º ano A', prof: 'patricia', alunos: 24, live: true, fech: 17, ultimo: null },
    { id: '4B', nome: '4º ano B', prof: 'helena',   alunos: 24, live: true, ultimo: null },
    { id: '5A', nome: '5º ano A', prof: 'debora',   alunos: 23, regSemana: 22, comRegistro: 15, atencao: 2, fech: 11, dossies: 6,  ultimo: '2026-12-02' },
    { id: '5B', nome: '5º ano B', prof: 'cristina', alunos: 24, regSemana: 19, comRegistro: 13, atencao: 1, fech: 9,  dossies: 4,  ultimo: '2026-12-01' },
    { id: '6A', nome: '6º ano A', prof: 'aline',    alunos: 20, regSemana: 0,  comRegistro: 0,  atencao: 0, fech: 3,  dossies: 0,  ultimo: '2026-10-29' },
    { id: '6B', nome: '6º ano B', prof: 'roberta',  alunos: 19, regSemana: 12, comRegistro: 9,  atencao: 1, fech: 14, dossies: 7,  ultimo: '2026-12-02' }
  ];

  /* Série histórica da escola (estática, fictícia) */
  var serieSemanas = [
    { sem: '28/09', regs: 182 }, { sem: '05/10', regs: 195 }, { sem: '12/10', regs: 201 },
    { sem: '19/10', regs: 188 }, { sem: '26/10', regs: 214 }, { sem: '02/11', regs: 223 },
    { sem: '09/11', regs: 219 }, { sem: '16/11', regs: 236 }, { sem: '23/11', regs: 241 }
  ];
  var serieDimensoes = {
    rotulos: ['1º tri 25', '2º tri 25', '3º tri 25', '1º tri 26', '2º tri 26', '3º tri 26'],
    series: [
      { k: 'apr', nome: 'Aprendizagem',   valores: [52, 55, 58, 57, 61, 64] },
      { k: 'com', nome: 'Comportamento',  valores: [61, 60, 64, 66, 65, 69] },
      { k: 'soc', nome: 'Socioemocional', valores: [55, 58, 57, 60, 63, 62] }
    ]
  };

  /* ---------------- Alunos ---------------- */
  var alunos = [];
  function A(o) { alunos.push(o); }

  // 4º ano B (turma da Prof.ª Helena) — alunos com histórico rico
  A({ id: 'lucas', nome: 'Lucas Ferreira', sexo: 'M', turma: '4B', desde: 2024,
      resp: 'Cláudia Ferreira', respRel: 'mãe',
      hist: [{ ano: 2024, turma: '2º ano A', prof: 'renata' }, { ano: 2025, turma: '3º ano B', prof: 'juliana' }, { ano: 2026, turma: '4º ano B', prof: 'helena' }],
      atencoes: [{ tipo: 'Alergia', texto: 'Alergia a amendoim (reação grave). Caneta de adrenalina na secretaria; cantina avisada.', desde: '2024-02-19', por: 'renata' }],
      funciona: ['Tarefas em dupla', 'Desenhar o problema antes de resolver', 'Tarefas curtas com prazo', 'Elogio ao esforço'] });
  A({ id: 'anaclara', nome: 'Ana Clara Ramos', sexo: 'F', turma: '4B', desde: 2024,
      resp: 'Renato Ramos', respRel: 'pai',
      hist: [{ ano: 2024, turma: '2º ano B', prof: 'sandra' }, { ano: 2025, turma: '3º ano A', prof: 'fernanda' }, { ano: 2026, turma: '4º ano B', prof: 'helena' }],
      atencoes: [],
      funciona: ['Antecipar o formato da avaliação', 'Monitoria de leitura', 'Apresentar por último em seminários'] });
  A({ id: 'miguel', nome: 'Miguel Tavares', sexo: 'M', turma: '4B', desde: 2024,
      resp: 'Simone Tavares', respRel: 'mãe',
      hist: [{ ano: 2024, turma: '2º ano A', prof: 'renata' }, { ano: 2025, turma: '3º ano B', prof: 'juliana' }, { ano: 2026, turma: '4º ano B', prof: 'helena' }],
      atencoes: [],
      funciona: ['“Cartão de calma” para sair e respirar', 'Papel de liderança nos jogos', 'Temas de esporte na escrita'] });
  A({ id: 'beatriz', nome: 'Beatriz Lima', sexo: 'F', turma: '4B', desde: 2024,
      resp: 'Paulo Lima', respRel: 'pai',
      hist: [{ ano: 2024, turma: '2º ano A', prof: 'renata' }, { ano: 2025, turma: '3º ano B', prof: 'juliana' }, { ano: 2026, turma: '4º ano B', prof: 'helena' }],
      atencoes: [{ tipo: 'Asma', texto: 'Asma. Bombinha de uso em crise na mochila; pode usar com supervisão. Avisar o pai em qualquer crise.', desde: '2024-02-26', por: 'renata' }],
      funciona: ['Grupos pequenos', 'Sentar perto da Yasmin', 'Desenho como forma de expressão'] });
  A({ id: 'davi', nome: 'Davi Siqueira', sexo: 'M', turma: '4B', desde: 2025,
      resp: 'Marcos Siqueira', respRel: 'pai',
      hist: [{ ano: 2025, turma: '3º ano A', prof: 'fernanda' }, { ano: 2026, turma: '4º ano B', prof: 'helena' }],
      atencoes: [],
      funciona: ['Dividir tarefas em etapas com check', 'Lista de checagem para revisar textos', 'Explicar oralmente'] });
  A({ id: 'sofia', nome: 'Sofia Martins', sexo: 'F', turma: '4B', desde: 2024,
      resp: 'Carolina Martins', respRel: 'mãe',
      hist: [{ ano: 2024, turma: '2º ano B', prof: 'sandra' }, { ano: 2025, turma: '3º ano A', prof: 'fernanda' }, { ano: 2026, turma: '4º ano B', prof: 'helena' }],
      atencoes: [],
      funciona: ['Desafios extras em matemática', 'Liderar grupos', 'Elogio e escuta próxima'] });

  // 4º ano B — demais alunos (dados mínimos)
  var minimos4B = [
    ['alice', 'Alice Rocha', 'F', 'Mariana Rocha', 'mãe'],
    ['arthur', 'Arthur Gomes', 'M', 'Rodrigo Gomes', 'pai'],
    ['bernardo', 'Bernardo Almeida', 'M', 'Tatiana Almeida', 'mãe'],
    ['cecilia', 'Cecília Barbosa', 'F', 'Andréa Barbosa', 'mãe'],
    ['enzo', 'Enzo Ribeiro', 'M', 'Fábio Ribeiro', 'pai'],
    ['gabriel', 'Gabriel Carvalho', 'M', 'Luana Carvalho', 'mãe'],
    ['isabela', 'Isabela Teixeira', 'F', 'Roberto Teixeira', 'pai'],
    ['joaopedro', 'João Pedro Araújo', 'M', 'Kátia Araújo', 'mãe'],
    ['laura', 'Laura Fontes', 'F', 'Priscila Fontes', 'mãe'],
    ['manuela', 'Manuela Dias', 'F', 'Sérgio Dias', 'pai'],
    ['mateus', 'Mateus Freitas', 'M', 'Elaine Freitas', 'mãe'],
    ['nicolas', 'Nicolas Moreira', 'M', 'Gustavo Moreira', 'pai'],
    ['olivia', 'Olívia Cardoso', 'F', 'Natália Cardoso', 'mãe'],
    ['pedroh', 'Pedro Henrique Castro', 'M', 'Vanessa Castro', 'mãe'],
    ['rafael', 'Rafael Costa', 'M', 'Leandro Costa', 'pai'],
    ['valentina', 'Valentina Pires', 'F', 'Débora Pires', 'mãe'],
    ['yasmin', 'Yasmin Correia', 'F', 'Jorge Correia', 'pai'],
    ['heitor', 'Heitor Vieira', 'M', 'Simone Vieira', 'mãe']
  ];
  minimos4B.forEach(function (m, i) {
    var novo = m[0] === 'rafael';
    var t25 = (i % 2) ? { ano: 2025, turma: '3º ano A', prof: 'fernanda' } : { ano: 2025, turma: '3º ano B', prof: 'juliana' };
    A({ id: m[0], nome: m[1], sexo: m[2], turma: '4B', desde: novo ? 2026 : 2025, resp: m[3], respRel: m[4],
        hist: novo ? [{ ano: 2026, turma: '4º ano B', prof: 'helena' }] : [t25, { ano: 2026, turma: '4º ano B', prof: 'helena' }],
        atencoes: m[0] === 'manuela' ? [{ tipo: 'Intolerância', texto: 'Intolerância à lactose. Cantina avisada; lanche sem leite.', desde: '2026-02-24', por: 'helena' }] : [],
        funciona: [] , minimo: true });
  });

  // 4º ano A (Prof.ª Patrícia) = 5º ano A de 2027, turma que a Helena vai receber
  A({ id: 'mariana', nome: 'Mariana Alves', sexo: 'F', turma: '4A', desde: 2024, resp: 'Lúcia Alves', respRel: 'mãe',
      hist: [{ ano: 2024, turma: '2º ano B', prof: 'sandra' }, { ano: 2025, turma: '3º ano A', prof: 'fernanda' }, { ano: 2026, turma: '4º ano A', prof: 'patricia' }],
      atencoes: [], funciona: ['Roteiro visual (começo, meio e fim com desenhos)', 'Banco de palavras com figuras', 'Artes e ilustração'] });
  A({ id: 'theo', nome: 'Theo Barros', sexo: 'M', turma: '4A', desde: 2024, resp: 'Eduardo Barros', respRel: 'pai',
      hist: [{ ano: 2024, turma: '2º ano A', prof: 'renata' }, { ano: 2025, turma: '3º ano B', prof: 'juliana' }, { ano: 2026, turma: '4º ano A', prof: 'patricia' }],
      atencoes: [{ tipo: 'Diabetes tipo 1', texto: 'Diabetes tipo 1 (desde 2025). Medir glicemia antes do lanche, na secretaria. Lanche extra liberado. Kit com glicosímetro e sachê de glicose na secretaria.', desde: '2025-04-30', por: 'juliana' }],
      funciona: ['Monitoria de matemática', 'Medir a glicemia com discrição (secretaria)'] });
  A({ id: 'livia', nome: 'Lívia Monteiro', sexo: 'F', turma: '4A', desde: 2024, resp: 'Adriana Monteiro', respRel: 'mãe',
      hist: [{ ano: 2024, turma: '2º ano B', prof: 'sandra' }, { ano: 2025, turma: '3º ano A', prof: 'fernanda' }, { ano: 2026, turma: '4º ano A', prof: 'patricia' }],
      atencoes: [], funciona: ['Valorizar o processo, não só a nota', 'Desafios de lógica', 'Corrigir erros em público com leveza'] });
  A({ id: 'samuel', nome: 'Samuel Pereira', sexo: 'M', turma: '4A', desde: 2024, resp: 'Vanessa Pereira e Cláudio Pereira', respRel: 'mãe e pai',
      hist: [{ ano: 2024, turma: '2º ano A', prof: 'renata' }, { ano: 2025, turma: '3º ano B', prof: 'juliana' }, { ano: 2026, turma: '4º ano A', prof: 'patricia' }],
      atencoes: [], funciona: ['Agenda única de tarefas entre as duas casas', 'Futebol com os amigos no recreio', 'Clube de leitura'] });
  A({ id: 'clara', nome: 'Clara Nascimento', sexo: 'F', turma: '4A', desde: 2024, resp: 'Mônica Nascimento', respRel: 'mãe',
      hist: [{ ano: 2024, turma: '2º ano B', prof: 'sandra' }, { ano: 2025, turma: '3º ano A', prof: 'fernanda' }, { ano: 2026, turma: '4º ano A', prof: 'patricia' }],
      atencoes: [], funciona: ['Papéis definidos no grupo (relatora, cronometrista...)', 'Projetos com autonomia'] });

  /* 4º A — demais alunos: [id, nome, sexo, responsável, rel, funciona, atenção, pendência, saúde, registro] */
  var minimos4A = [
    ['antonio', 'Antônio Lopes', 'M', 'Carla Lopes', 'mãe', 'Atividades práticas e de construção', 'Letra pouco legível em textos longos', '—', null, ['2026-12-01', 'apr', ['escrita', 'avanço'], 'Caprichou na letra no texto sobre o bairro.']],
    ['lara', 'Lara Batista', 'F', 'Ana Batista', 'mãe', 'Ler para a turma; gosta de poesia', 'Sem pontos de atenção registrados', 'Indicada para o clube de leitura', null, ['2026-11-30', 'apr', ['leitura', 'participação'], 'Leu um poema de Cecília Meireles para a turma.']],
    ['joaquim', 'Joaquim Fernandes', 'M', 'Tiago Fernandes', 'pai', 'Tarefas curtas e movimento entre as atividades', 'Desatenção em atividades longas', 'Manter o combinado de pausas com a família', null, ['2026-12-02', 'com', ['desatenção'], 'Disperso na cópia; melhorou depois de uma pausa curta.']],
    ['giovanna', 'Giovanna Reis', 'F', 'Paula Reis', 'mãe', 'Trabalhos em grupo', 'Timidez para falar em público', '—', null, ['2026-12-01', 'soc', ['confiante'], 'Apresentou o cartaz do grupo com voz firme.']],
    ['lorenzo', 'Lorenzo Cunha', 'M', 'Marcelo Cunha', 'pai', 'Desafios de matemática', 'Conflitos no futebol do recreio', 'Retomar combinados de convivência no início do ano', null, ['2026-12-03', 'com', ['colaborou'], 'Ajudou a organizar o material da aula de ciências.']],
    ['mariaeduarda', 'Maria Eduarda Pinto', 'F', 'Cíntia Pinto', 'mãe', 'Elogio e responsabilidades na sala', 'Sem pontos de atenção registrados', '—', 'Usa óculos; sentar nas primeiras fileiras.', ['2026-11-30', 'apr', ['matemática', 'avanço'], 'Acertou todos os problemas de divisão.']],
    ['murilo', 'Murilo Santana', 'M', 'Rogério Santana', 'pai', 'Atividades com tecnologia', 'Dificuldade na divisão com dois algarismos', 'Reforçar divisão no 1º trimestre', null, ['2026-12-02', 'apr', ['matemática', 'dificuldade'], 'Ainda erra a divisão com dois algarismos no divisor.']],
    ['elisa', 'Elisa Cavalcanti', 'F', 'Bianca Cavalcanti', 'mãe', 'Escrita criativa', 'Ansiedade em avaliações', 'Antecipar o formato das provas', null, ['2026-10-14', 'soc', ['ansioso'], 'Nervosa antes da avaliação de ciências.']],
    ['vicente', 'Vicente Lacerda', 'M', 'Henrique Lacerda', 'pai', 'Experimentos e perguntas', 'Sem pontos de atenção registrados', '—', null, ['2026-12-01', 'apr', ['participação'], 'Fez ótimas perguntas no experimento de densidade.']],
    ['benicio', 'Benício Moraes', 'M', 'Juliana Moraes', 'mãe', 'Rotina previsível; avisar mudanças antes', 'Adaptação a mudanças de rotina', 'Apresentar a nova sala antes do 1º dia', null, ['2026-11-18', 'soc', ['ansioso'], 'Ficou agitado com a troca de sala para o ensaio.']],
    ['luiza', 'Luiza Andrade', 'F', 'Rita Andrade', 'mãe', 'Monitoria com colegas', 'Sem pontos de atenção registrados', '—', null, ['2026-12-03', 'soc', ['empático'], 'Acolheu uma colega que chorava no recreio.']],
    ['gustavo', 'Gustavo Brandão', 'M', 'Felipe Brandão', 'pai', 'Jogos de regras', 'Ortografia (troca de s/z)', 'Lista de palavras frequentes', null, ['2026-11-25', 'apr', ['escrita', 'dificuldade'], 'Ainda troca s e z em palavras frequentes.']],
    ['melissa', 'Melissa Farias', 'F', 'Clarice Farias', 'mãe', 'Artes e música', 'Sem pontos de atenção registrados', '—', 'Alergia a corante vermelho.', ['2026-11-30', 'apr', ['leitura', 'avanço'], 'Leitura fluente do capítulo em voz alta.']],
    ['caio', 'Caio Rezende', 'M', 'Danilo Rezende', 'pai', 'Responsabilidades práticas (ajudante do dia)', 'Faltas frequentes em setembro', 'Acompanhar frequência com a família', null, ['2026-09-28', 'fam', ['contato feito'], 'Contato com o pai sobre as faltas de setembro.']],
    ['lorena', 'Lorena Peixoto', 'F', 'Sabrina Peixoto', 'mãe', 'Leitura compartilhada', 'Sem pontos de atenção registrados', '—', null, ['2026-12-02', 'com', ['colaborou'], 'Organizou o cantinho de leitura com a Lara.']],
    ['lucca', 'Lucca Matos', 'M', 'Wesley Matos', 'pai', 'Desafios e competições amigáveis', 'Frustração ao perder jogos', '—', null, ['2026-12-03', 'com', ['liderança'], 'Capitão do time na gincana; incluiu todos.']],
    ['antonella', 'Antonella Queiroz', 'F', 'Larissa Queiroz', 'mãe', 'Tarefas com escolha', 'Sem pontos de atenção registrados', '—', null, ['2026-11-30', 'apr', ['escrita', 'avanço'], 'Texto de opinião muito bem argumentado.']],
    ['henrique', 'Henrique Sales', 'M', 'Mirela Sales', 'mãe', 'Explicações com material concreto', 'Frações (comparação)', 'Retomar frações no início do 5º ano', null, ['2026-11-26', 'apr', ['matemática', 'dificuldade'], 'Dificuldade para comparar frações com denominadores diferentes.']],
    ['pietra', 'Pietra Vasconcelos', 'F', 'Gisele Vasconcelos', 'mãe', 'Trabalho em dupla', 'Sem pontos de atenção registrados', '—', null, ['2026-12-01', 'soc', ['confiante'], 'Se ofereceu para apresentar o trabalho do grupo.']]
  ];
  minimos4A.forEach(function (m, i) {
    var t25 = (i % 2) ? { ano: 2025, turma: '3º ano A', prof: 'fernanda' } : { ano: 2025, turma: '3º ano B', prof: 'juliana' };
    A({ id: m[0], nome: m[1], sexo: m[2], turma: '4A', desde: 2025, resp: m[3], respRel: m[4],
        hist: [t25, { ano: 2026, turma: '4º ano A', prof: 'patricia' }],
        atencoes: m[8] ? [{ tipo: 'Saúde', texto: m[8], desde: '2026-02-10', por: 'patricia' }] : [],
        funciona: [m[5]], minimo: true });
  });

  /* ---------------- Registros ---------------- */
  var registros = [];
  var seq = 0;
  // R(aluno, data, autora, dimensão, marcadores, nota, [tom])
  function R(aluno, data, autora, dim, marc, nota, tom) {
    registros.push({ id: 's' + (++seq), aluno: aluno, data: data, hora: '', autora: autora, dim: dim, marc: marc, nota: nota || '', tom: tom || null });
  }

  /* ---- Lucas Ferreira: 2024 (2º A · Renata) → 2025 (3º B · Juliana) → 2026 (4º B · Helena) ---- */
  R('lucas', '2024-02-19', 'renata', 'sau', ['alergia'], 'Mãe informou na entrevista inicial: alergia a amendoim (reação na pele e falta de ar). Lancheira conferida; cantina avisada.');
  R('lucas', '2024-03-12', 'renata', 'apr', ['leitura', 'dificuldade'], 'Ainda não reconhece sílabas complexas. Lê palavra por palavra e perde o sentido do texto.');
  R('lucas', '2024-03-28', 'renata', 'soc', ['ansioso'], 'Ficou nervoso quando pedi para ler em voz alta para a turma. Chorou baixinho; conversamos depois.');
  R('lucas', '2024-04-15', 'renata', 'fam', ['reunião'], 'Reunião com a mãe (Cláudia). Combinamos 10 minutos de leitura por dia em casa com livros do cantinho.');
  R('lucas', '2024-05-07', 'renata', 'apr', ['matemática', 'participação'], 'Muito rápido no cálculo mental com dezenas. Ajudou os colegas no jogo do mercadinho.');
  R('lucas', '2024-06-03', 'renata', 'com', ['colaborou'], 'Em dupla com o Miguel, montou a maquete do bairro. Dividiram bem as tarefas.');
  R('lucas', '2024-06-20', 'renata', 'apr', ['leitura', 'dificuldade'], 'Avaliação diagnóstica de leitura: nível silábico-alfabético, abaixo do esperado para o 2º ano.');
  R('lucas', '2024-08-14', 'renata', 'apr', ['escrita', 'dificuldade'], 'Troca letras (p/b, t/d) na escrita espontânea. Sugeri acompanhamento no reforço.');
  R('lucas', '2024-09-05', 'renata', 'apr', ['leitura', 'avanço'], 'Leu sozinho uma frase completa de “O Menino Maluquinho”. Ficou orgulhoso!');
  R('lucas', '2024-09-26', 'renata', 'soc', ['confiante'], 'Em dupla fica bem mais seguro para ler. Funciona sentar perto de um colega leitor.');
  R('lucas', '2024-10-17', 'renata', 'com', ['desatenção'], 'Distraído nas atividades longas de cópia. Rende melhor com tarefas curtas e divididas.');
  R('lucas', '2024-11-21', 'renata', 'fam', ['contato feito'], 'Liguei para a mãe sobre a indicação de reforço de leitura em 2025. Ela concordou.');
  R('lucas', '2024-12-05', 'renata', 'apr', ['leitura', 'avanço'], 'Fechou o ano no nível alfabético. Lê textos curtos com ajuda; ainda silaba palavras longas.');

  R('lucas', '2025-02-10', 'juliana', 'apr', ['leitura'], 'Li o histórico do 2º ano: começou o reforço de leitura às terças e quintas. Vou acompanhar de perto.');
  R('lucas', '2025-02-11', 'juliana', 'sau', ['alergia'], 'Alergia a amendoim conferida com a família; plano de ação atualizado e enviado à cantina.');
  R('lucas', '2025-03-13', 'carla', 'apr', ['leitura', 'avanço'], 'Reforço: leitura com fichas de sílabas complexas. Já lê “br”, “cl” e “pr” com segurança.');
  R('lucas', '2025-03-27', 'juliana', 'com', ['colaborou'], 'Funciona muito bem em dupla. Com a Beatriz, explicou o problema de matemática com paciência.');
  R('lucas', '2025-04-22', 'juliana', 'apr', ['escrita', 'dificuldade'], 'Ortografia ainda instável (m antes de p e b). Fizemos combinados de revisão do texto.');
  R('lucas', '2025-05-15', 'juliana', 'soc', ['confiante'], 'Se ofereceu para ler a poesia na apresentação do Dia das Mães. Leu bem, com entonação!');
  R('lucas', '2025-06-12', 'juliana', 'apr', ['leitura', 'avanço'], 'Avaliação de fluência: 62 palavras por minuto. Bom avanço desde fevereiro (38).');
  R('lucas', '2025-06-26', 'juliana', 'fam', ['reunião', 'combinado'], 'Reunião de meio de ano: a mãe conta que ele pede para ler gibis em casa. Combinado manter o reforço até setembro.');
  R('lucas', '2025-08-19', 'juliana', 'sau', ['acidente'], 'Caiu na quadra e ralou o joelho. Curativo na enfermaria; mãe avisada por telefone na hora.');
  R('lucas', '2025-09-04', 'juliana', 'apr', ['matemática'], 'Tabuada do 6 e do 7 ainda insegura. Usa os dedos; por enquanto, tudo bem.');
  R('lucas', '2025-09-18', 'carla', 'apr', ['leitura', 'avanço'], 'Reforço: alta do reforço de leitura. Lê com autonomia os textos do 3º ano.');
  R('lucas', '2025-10-09', 'juliana', 'com', ['liderança'], 'Liderou o grupo na feira de ciências (ciclo da água). Organizou quem falava cada parte.');
  R('lucas', '2025-11-06', 'juliana', 'soc', ['empático'], 'Acolheu um colega que estava chorando no recreio e chamou a inspetora.');
  R('lucas', '2025-11-27', 'juliana', 'apr', ['matemática', 'dificuldade'], 'Dificuldade em problemas de divisão e com a ideia de metade e terço. Atenção para o 4º ano.');
  R('lucas', '2025-12-04', 'juliana', 'apr', ['leitura', 'avanço'], 'Fechamento: leitura fluente para o 3º ano (85 ppm). Segue precisando de apoio em matemática (divisão).');

  R('lucas', '2026-02-09', 'helena', 'apr', ['leitura'], 'Li o dossiê do 3º ano: leitura superada, atenção em divisão, alergia a amendoim, gosta de trabalhar em dupla. Sentei com o Miguel.');
  R('lucas', '2026-02-10', 'helena', 'sau', ['alergia'], 'Plano de alergia a amendoim conferido com a cantina e com a família. Caneta de adrenalina fica na secretaria.');
  R('lucas', '2026-03-05', 'helena', 'apr', ['leitura', 'avanço'], 'Leu “O Pequeno Príncipe” adaptado em duas semanas e fez um resumo oral completo.');
  R('lucas', '2026-03-24', 'helena', 'com', ['colaborou'], 'Dupla com a Ana Clara no projeto de frações da pizza. Muito engajado.');
  R('lucas', '2026-04-14', 'helena', 'apr', ['matemática', 'dificuldade'], 'Não compreende frações equivalentes (1/2 = 2/4). Ficou frustrado na atividade individual.');
  R('lucas', '2026-04-30', 'helena', 'fam', ['contato feito'], 'Mandei mensagem para a mãe sugerindo jogos de frações em casa (receitas, dividir a pizza).');
  R('lucas', '2026-05-21', 'helena', 'soc', ['confiante'], 'Apresentou o seminário sobre a Amazônia sem ler o papel.');
  R('lucas', '2026-06-11', 'helena', 'apr', ['matemática', 'avanço'], 'Com material concreto (tiras de frações), acertou 8 de 10 comparações.');
  R('lucas', '2026-06-25', 'helena', 'fam', ['reunião'], 'Reunião do 2º trimestre: mãe preocupada com matemática. Combinado: plantão de dúvidas às quartas.');
  R('lucas', '2026-08-13', 'helena', 'apr', ['matemática', 'dificuldade'], 'Voltou das férias com dificuldade para somar frações com denominadores diferentes.');
  R('lucas', '2026-08-27', 'helena', 'com', ['desatenção'], 'Disperso nas aulas depois do recreio. Melhora quando dou uma tarefa com prazo curto.');
  R('lucas', '2026-09-10', 'helena', 'apr', ['participação'], 'Participou do plantão de matemática. Pergunta mais e tem menos vergonha de errar.');
  R('lucas', '2026-09-24', 'helena', 'com', ['colaborou'], 'Em dupla, explica o raciocínio para o colega — aprende ensinando.');
  R('lucas', '2026-10-08', 'helena', 'apr', ['leitura', 'avanço'], 'Avaliação de leitura: 112 ppm, compreensão excelente. Indicado para o clube de leitura.');
  R('lucas', '2026-10-22', 'helena', 'apr', ['matemática', 'dificuldade'], 'Avaliação de frações: 5,5. Erra quando o problema é só texto, sem desenho.');
  R('lucas', '2026-11-05', 'helena', 'soc', ['ansioso'], 'Ficou ansioso antes da prova de matemática; disse que “é ruim em conta”. Conversamos.');
  R('lucas', '2026-11-12', 'helena', 'fam', ['combinado'], 'Combinado com a mãe: 15 minutos de jogo de frações, 3 vezes por semana. Ela vai anotar no caderno.');
  R('lucas', '2026-11-19', 'helena', 'apr', ['matemática', 'avanço'], 'Resolveu problemas de frações desenhando antes. A estratégia está funcionando.');
  R('lucas', '2026-12-01', 'helena', 'com', ['colaborou'], 'Atividade em dupla de medidas — ótima parceria com o Davi.');
  R('lucas', '2026-12-02', 'helena', 'apr', ['matemática', 'participação'], 'Foi ao quadro resolver 3/4 + 1/4 sem medo.');

  /* ---- Ana Clara Ramos ---- */
  R('anaclara', '2024-04-10', 'sandra', 'apr', ['leitura', 'avanço'], 'Já lê livros de capítulos. Pediu para levar “A Bolsa Amarela” para casa.');
  R('anaclara', '2024-09-12', 'sandra', 'soc', ['ansioso'], 'Chorou antes do ditado avaliativo; disse que tinha medo de errar. Acalmou com respiração.');
  R('anaclara', '2024-11-07', 'sandra', 'soc', ['empático'], 'Ajudou um colega que caiu no pátio e chamou a inspetora.');
  R('anaclara', '2025-03-18', 'fernanda', 'apr', ['escrita', 'avanço'], 'Produção de texto muito criativa, com parágrafos e diálogo.');
  R('anaclara', '2025-05-22', 'fernanda', 'soc', ['ansioso'], 'Ansiedade na semana de provas: dor de barriga no dia da avaliação de matemática.');
  R('anaclara', '2025-05-23', 'fernanda', 'fam', ['reunião', 'combinado'], 'Conversa com o pai sobre ansiedade em provas. Combinado: avisar as datas com antecedência e evitar cobrança por nota em casa.');
  R('anaclara', '2025-08-28', 'fernanda', 'soc', ['confiante'], 'Fez a avaliação oral sem sinais de nervosismo. Antecipar o formato da prova funcionou.');
  R('anaclara', '2025-10-16', 'fernanda', 'com', ['liderança'], 'Organizou o rodízio de leitura do cantinho da turma.');
  R('anaclara', '2026-02-23', 'helena', 'apr', ['leitura', 'participação'], 'Indicada para monitora do clube de leitura. Faz perguntas inteligentes sobre os textos.');
  R('anaclara', '2026-04-15', 'helena', 'soc', ['ansioso'], 'Travou na prova de frações e deixou a última questão em branco. Conversamos no fim da aula.');
  R('anaclara', '2026-04-16', 'helena', 'fam', ['contato feito'], 'Mensagem ao pai sobre a prova. Retomamos o combinado de 2025: avisar o formato da prova antes.');
  R('anaclara', '2026-06-18', 'helena', 'soc', ['confiante'], 'Com o roteiro da prova entregue antes, fez a avaliação tranquila. Nota 8,5.');
  R('anaclara', '2026-09-03', 'helena', 'com', ['colaborou'], 'Explicou frações equivalentes para o Lucas usando desenho. Dupla muito boa.');
  R('anaclara', '2026-10-01', 'helena', 'apr', ['escrita', 'avanço'], 'Texto de opinião sobre o uso de celular na escola, com argumentação madura.');
  R('anaclara', '2026-10-28', 'helena', 'soc', ['ansioso'], 'Ficou angustiada com a apresentação do seminário; pediu para apresentar por último.');
  R('anaclara', '2026-11-18', 'helena', 'soc', ['confiante'], 'Apresentou o seminário de ciências com segurança. Recebeu elogios da turma.');
  R('anaclara', '2026-12-02', 'helena', 'apr', ['participação'], 'Participou ativamente da roda de leitura e trouxe indicação de livro.');

  /* ---- Miguel Tavares ---- */
  R('miguel', '2024-03-20', 'renata', 'com', ['conflito'], 'Empurrou um colega na fila do lanche. Conversa e reparação: pediu desculpas.');
  R('miguel', '2024-05-29', 'renata', 'com', ['conflito'], 'Briga no futebol do recreio por causa de regra do jogo. Fica muito frustrado ao perder.');
  R('miguel', '2024-06-03', 'renata', 'com', ['colaborou'], 'Fez a maquete do bairro em dupla com o Lucas, sem conflitos.');
  R('miguel', '2024-08-22', 'renata', 'fam', ['reunião', 'combinado'], 'Reunião com a mãe. Combinado o “cartão de calma”: ele pode pedir para sair e respirar quando estiver nervoso.');
  R('miguel', '2024-10-03', 'renata', 'com', ['colaborou'], 'Usou o cartão de calma duas vezes na semana. Nenhuma briga.');
  R('miguel', '2025-03-11', 'juliana', 'com', ['conflito'], 'Discussão com colega no recreio; ele mesmo veio pedir ajuda para resolver. Grande avanço.');
  R('miguel', '2025-06-05', 'juliana', 'com', ['liderança'], 'Capitão do time na gincana. Incluiu colegas que ninguém escolhia.');
  R('miguel', '2025-09-25', 'juliana', 'apr', ['matemática', 'avanço'], 'Ótimo raciocínio lógico em problemas de multiplicação.');
  R('miguel', '2025-11-13', 'juliana', 'soc', ['empático'], 'Consolou um colega que perdeu o avô. Muito maduro.');
  R('miguel', '2026-03-12', 'helena', 'com', ['liderança'], 'Organizou os times da educação física com critério justo, sem reclamações.');
  R('miguel', '2026-05-07', 'helena', 'apr', ['escrita', 'dificuldade'], 'Letra difícil de ler e textos muito curtos. Precisa desenvolver a produção escrita.');
  R('miguel', '2026-08-20', 'helena', 'com', ['conflito'], 'Discutiu no futebol e voltou irritado do recreio. Resolvemos na roda de conversa.');
  R('miguel', '2026-09-17', 'helena', 'apr', ['escrita', 'avanço'], 'Escreveu uma narrativa de duas páginas sobre o campeonato. O interesse pelo tema ajuda.');
  R('miguel', '2026-10-15', 'helena', 'com', ['colaborou'], 'Mediou um conflito entre dois colegas no recreio. Lembrou do “cartão de calma”.');
  R('miguel', '2026-11-26', 'helena', 'apr', ['matemática', 'participação'], 'Resolveu os desafios de frações e ajudou o grupo.');
  R('miguel', '2026-12-01', 'helena', 'com', ['liderança'], 'Coordenou o grupo na atividade de medidas.');

  /* ---- Beatriz Lima ---- */
  R('beatriz', '2024-02-26', 'renata', 'sau', ['medicação'], 'Família informou asma. Bombinha de uso em crise fica na mochila; pode usar com supervisão.');
  R('beatriz', '2024-04-24', 'renata', 'soc', ['isolado'], 'Brinca sozinha no recreio quase todos os dias. Fala muito baixo em sala.');
  R('beatriz', '2024-09-18', 'renata', 'soc', ['isolado'], 'Ainda isolada. Aproximei da Yasmin, que também gosta de desenhar.');
  R('beatriz', '2025-03-27', 'juliana', 'com', ['colaborou'], 'Fez dupla com o Lucas no problema de matemática. Falou mais que de costume.');
  R('beatriz', '2025-05-08', 'juliana', 'sau', ['mal-estar', 'medicação'], 'Crise leve de asma depois da educação física. Usou a bombinha; pai avisado na hora.');
  R('beatriz', '2025-08-21', 'juliana', 'soc', ['confiante'], 'Mostrou seus desenhos na exposição da turma e explicou cada um.');
  R('beatriz', '2025-10-30', 'juliana', 'apr', ['leitura', 'avanço'], 'Lê muito bem, mas não gosta de ler em voz alta. Em grupo pequeno, participa.');
  R('beatriz', '2026-02-19', 'helena', 'soc', ['isolado'], 'Primeiras semanas: quieta, senta no fundo. Coloquei perto da Yasmin, como indicava o dossiê.');
  R('beatriz', '2026-04-09', 'helena', 'sau', ['mal-estar', 'medicação'], 'Falta de ar na educação física (tempo seco). Usou a bombinha; ligamos para o pai.');
  R('beatriz', '2026-05-14', 'helena', 'fam', ['reunião'], 'Reunião com o pai: atualizados o laudo da asma e o contato de emergência.');
  R('beatriz', '2026-06-04', 'helena', 'soc', ['confiante'], 'Pediu para fazer a ilustração da capa do livro da turma.');
  R('beatriz', '2026-09-01', 'helena', 'apr', ['participação'], 'Levantou a mão para responder pela primeira vez sem eu chamar.');
  R('beatriz', '2026-10-20', 'helena', 'soc', ['confiante'], 'Apresentou o seminário em trio e falou a sua parte com voz firme.');
  R('beatriz', '2026-11-24', 'helena', 'com', ['colaborou'], 'Integrou-se bem ao grupo novo na atividade de geografia.');

  /* ---- Davi Siqueira (entrou em 2025) ---- */
  R('davi', '2025-02-17', 'fernanda', 'apr', ['escrita', 'dificuldade'], 'Aluno novo, veio de outra escola sem histórico. Escrita com muitas omissões de letras.');
  R('davi', '2025-03-20', 'fernanda', 'com', ['desatenção'], 'Levanta muitas vezes durante a cópia. Rende melhor sentado na frente.');
  R('davi', '2025-06-10', 'fernanda', 'fam', ['reunião', 'combinado'], 'Reunião com os pais. Combinado: agenda de tarefas com check diário e rotina de estudo de 20 minutos.');
  R('davi', '2025-09-11', 'fernanda', 'apr', ['participação'], 'Excelente na oralidade: explicou o experimento de germinação para a turma.');
  R('davi', '2025-11-19', 'fernanda', 'apr', ['escrita', 'avanço'], 'Menos omissões; revisa o texto com a lista de checagem.');
  R('davi', '2026-02-26', 'helena', 'apr', ['escrita', 'dificuldade'], 'Ortografia: troca s, ss e ç. Textos curtos, mas com boas ideias.');
  R('davi', '2026-03-19', 'helena', 'com', ['desatenção'], 'Disperso nas atividades longas. Dividir em etapas com check funcionou.');
  R('davi', '2026-05-28', 'helena', 'apr', ['participação', 'avanço'], 'Projeto de ciências (vulcão): liderou a explicação oral.');
  R('davi', '2026-08-25', 'helena', 'com', ['desatenção'], 'Esqueceu a tarefa de casa três vezes na semana.');
  R('davi', '2026-08-26', 'helena', 'fam', ['contato feito'], 'Avisei a família sobre as tarefas; retomamos a agenda com check diário.');
  R('davi', '2026-09-29', 'helena', 'apr', ['escrita', 'avanço'], 'Ditado: de 12 erros (agosto) para 5. A lista de checagem está ajudando.');
  R('davi', '2026-11-10', 'helena', 'com', ['colaborou'], 'Trabalhou bem em dupla com o Lucas e manteve o foco até o fim.');
  R('davi', '2026-12-01', 'helena', 'com', ['colaborou'], 'Ótima parceria com o Lucas na atividade de medidas.');

  /* ---- Sofia Martins ---- */
  R('sofia', '2024-05-15', 'sandra', 'apr', ['matemática', 'avanço'], 'Resolve problemas de adição com reserva com facilidade.');
  R('sofia', '2024-10-24', 'sandra', 'com', ['liderança'], 'Organizou a turma para a coleta de tampinhas.');
  R('sofia', '2025-04-03', 'fernanda', 'apr', ['leitura', 'participação'], 'Lê com fluência e entonação; participa muito.');
  R('sofia', '2025-09-04', 'fernanda', 'sau', ['acidente'], 'Bateu a cabeça no brinquedo do parque. Gelo, observação por 30 minutos; mãe avisada por telefone e por bilhete.');
  R('sofia', '2025-11-27', 'fernanda', 'com', ['colaborou'], 'Ajudou a organizar a feira de ciências.');
  R('sofia', '2026-03-03', 'helena', 'apr', ['matemática', 'avanço'], 'Muito à frente em frações; recebeu desafios extras.');
  R('sofia', '2026-06-02', 'helena', 'soc', ['ansioso'], 'Chorou na aula; contou que a mãe teve bebê e que ela “não tem mais tempo” com ela.');
  R('sofia', '2026-06-03', 'helena', 'fam', ['contato feito'], 'Conversei com a mãe por telefone sobre a adaptação à chegada do irmão. Ela agradeceu o aviso.');
  R('sofia', '2026-08-18', 'helena', 'soc', ['isolado'], 'Mais quieta; recusou brincar no recreio dois dias seguidos.');
  R('sofia', '2026-09-15', 'helena', 'fam', ['reunião', 'combinado'], 'Reunião com a mãe: combinado um momento só das duas no fim de semana; a escola reforça os elogios.');
  R('sofia', '2026-10-06', 'helena', 'soc', ['confiante'], 'Voltou a sorrir e participar. Pediu para liderar o grupo do seminário.');
  R('sofia', '2026-11-03', 'helena', 'com', ['liderança'], 'Coordenou o grupo de ciências com muita organização.');
  R('sofia', '2026-12-03', 'helena', 'apr', ['matemática', 'avanço'], 'Fechou o trimestre com 10 na avaliação de frações.');

  /* ---- 4º B: demais alunos (2026) ---- */
  R('alice', '2026-03-10', 'helena', 'apr', ['leitura', 'participação'], 'Lê bem e gosta de ler para a turma.');
  R('alice', '2026-09-22', 'helena', 'com', ['colaborou'], 'Ajudou a organizar o material da sala.');
  R('alice', '2026-12-02', 'helena', 'apr', ['matemática', 'avanço'], 'Acertou todas as questões de frações equivalentes.');
  R('arthur', '2026-04-07', 'helena', 'com', ['desatenção'], 'Conversa muito durante as explicações; mudei de lugar.');
  R('arthur', '2026-10-14', 'helena', 'apr', ['matemática', 'dificuldade'], 'Dificuldade na divisão com dois algarismos.');
  R('arthur', '2026-11-11', 'helena', 'apr', ['matemática', 'avanço'], 'Melhorou na divisão com o uso do quadro valor de lugar.');
  R('bernardo', '2026-05-12', 'helena', 'apr', ['escrita', 'avanço'], 'Texto bem estruturado sobre as férias.');
  R('bernardo', '2026-12-01', 'helena', 'com', ['colaborou'], 'Boa participação na atividade de medidas em grupo.');
  R('cecilia', '2026-03-26', 'helena', 'soc', ['confiante'], 'Apresentou-se no sarau com um poema próprio.');
  R('cecilia', '2026-09-09', 'helena', 'sau', ['mal-estar'], 'Febre durante a aula; a mãe buscou às 10h.');
  R('cecilia', '2026-11-04', 'helena', 'apr', ['leitura', 'avanço'], 'Leitura fluente e ótima compreensão.');
  R('enzo', '2026-04-22', 'helena', 'com', ['conflito'], 'Discussão com colega por causa de material.');
  R('enzo', '2026-10-07', 'helena', 'com', ['colaborou'], 'Ajudou o grupo a terminar o cartaz.');
  R('enzo', '2026-12-02', 'helena', 'apr', ['participação'], 'Participou bem da correção coletiva.');
  R('gabriel', '2026-05-19', 'helena', 'apr', ['matemática', 'avanço'], 'Excelente em cálculo mental.');
  R('gabriel', '2026-10-27', 'helena', 'soc', ['ansioso'], 'Preocupado com a mudança de escola no ano que vem.');
  R('isabela', '2026-03-17', 'helena', 'apr', ['escrita', 'participação'], 'Capricha muito nos textos.');
  R('isabela', '2026-08-31', 'helena', 'soc', ['empático'], 'Ajudou um colega novo a se enturmar.');
  R('isabela', '2026-12-01', 'helena', 'com', ['colaborou'], 'Organizou bem as tarefas do grupo.');
  R('joaopedro', '2026-04-28', 'helena', 'apr', ['leitura', 'dificuldade'], 'Lê silabando textos longos; indicado para o plantão de leitura.');
  R('joaopedro', '2026-09-30', 'helena', 'apr', ['leitura', 'avanço'], 'Melhorou a fluência depois do plantão de leitura.');
  R('joaopedro', '2026-12-03', 'helena', 'apr', ['leitura', 'avanço'], 'Leu o capítulo inteiro em voz alta.');
  R('laura', '2026-06-09', 'helena', 'apr', ['matemática', 'participação'], 'Gosta dos desafios de lógica.');
  R('laura', '2026-10-13', 'helena', 'com', ['colaborou'], 'Boa parceira em dupla.');
  R('manuela', '2026-02-24', 'helena', 'sau', ['alergia'], 'Intolerância à lactose informada pela família; cantina avisada.');
  R('manuela', '2026-09-08', 'helena', 'apr', ['escrita', 'avanço'], 'Produção de texto com boa pontuação.');
  R('manuela', '2026-12-02', 'helena', 'soc', ['confiante'], 'Fez a apresentação do grupo com segurança.');
  R('mateus', '2026-05-05', 'helena', 'com', ['desatenção'], 'Distrai-se com facilidade nas atividades individuais.');
  R('mateus', '2026-10-21', 'helena', 'com', ['desatenção'], 'Ainda disperso; funciona sentar perto da mesa da professora.');
  R('mateus', '2026-11-25', 'helena', 'com', ['desatenção'], 'Não terminou a atividade de geografia; conversava com o colega.');
  R('mateus', '2026-12-01', 'helena', 'apr', ['matemática', 'participação'], 'Participou da correção no quadro.');
  R('nicolas', '2026-04-02', 'helena', 'soc', ['isolado'], 'Fica sozinho no recreio; aproximei de colegas do xadrez.');
  R('nicolas', '2026-09-16', 'helena', 'soc', ['confiante'], 'Ganhou o torneio de xadrez da turma; mais enturmado.');
  R('olivia', '2026-03-31', 'helena', 'apr', ['leitura', 'avanço'], 'Lê com fluência; empresta livros para os colegas.');
  R('olivia', '2026-12-03', 'helena', 'com', ['colaborou'], 'Ajudou a organizar o cantinho de leitura.');
  R('pedroh', '2026-05-26', 'helena', 'sau', ['acidente'], 'Torceu o pé na educação física; gelo e família avisada por telefone.');
  R('pedroh', '2026-10-05', 'helena', 'apr', ['matemática', 'dificuldade'], 'Dificuldade com frações impróprias.');
  R('pedroh', '2026-12-02', 'helena', 'apr', ['matemática', 'avanço'], 'Compreendeu frações impróprias usando desenho.');
  R('rafael', '2026-02-12', 'helena', 'apr', ['leitura', 'matemática'], 'Aluno novo, transferido de outra cidade, sem histórico. Diagnóstico: leitura adequada, matemática abaixo do esperado.');
  R('rafael', '2026-03-25', 'helena', 'soc', ['ansioso'], 'Ainda se adaptando; às vezes chora na entrada.');
  R('rafael', '2026-08-24', 'helena', 'soc', ['confiante'], 'Já tem um grupo de amigos; bem adaptado.');
  R('rafael', '2026-12-01', 'helena', 'apr', ['matemática', 'avanço'], 'Avançou bastante na multiplicação.');
  R('valentina', '2026-04-20', 'helena', 'apr', ['escrita', 'avanço'], 'Ótima ortografia.');
  R('valentina', '2026-10-19', 'helena', 'fam', ['reunião'], 'Reunião com a mãe sobre o excesso de faltas em outubro.');
  R('yasmin', '2026-03-02', 'helena', 'com', ['colaborou'], 'Ajuda a Beatriz a se enturmar; as duas desenham juntas.');
  R('yasmin', '2026-12-02', 'helena', 'apr', ['participação'], 'Participou bem da roda de leitura.');
  R('heitor', '2026-03-09', 'helena', 'apr', ['matemática', 'dificuldade'], 'Dificuldade com a tabuada do 7, do 8 e do 9.');
  R('heitor', '2026-08-17', 'helena', 'apr', ['matemática', 'avanço'], 'Tabuada consolidada; usa a estratégia do dobro.');

  /* ---- 4º A (5º A em 2027) ---- */
  R('mariana', '2024-06-12', 'sandra', 'apr', ['escrita', 'dificuldade'], 'Escrita ainda silábica no fim do 1º semestre.');
  R('mariana', '2024-11-14', 'sandra', 'apr', ['escrita', 'avanço'], 'Alcançou a escrita alfabética com apoio de imagens.');
  R('mariana', '2025-04-08', 'fernanda', 'apr', ['escrita', 'dificuldade'], 'Junta palavras na escrita (hipossegmentação). Usa bem o banco de palavras com figuras.');
  R('mariana', '2025-10-02', 'fernanda', 'apr', ['participação'], 'Ilustrou o livro da turma; muito criativa.');
  R('mariana', '2026-03-16', 'patricia', 'apr', ['escrita', 'dificuldade'], 'Textos curtos e com muitas trocas. Rende mais com roteiro visual (começo, meio e fim com desenhos).');
  R('mariana', '2026-06-22', 'patricia', 'fam', ['reunião'], 'Reunião com a mãe: acompanhamento com fonoaudióloga iniciado em maio.');
  R('mariana', '2026-09-14', 'patricia', 'apr', ['escrita', 'avanço'], 'Com o roteiro visual, escreveu uma narrativa completa de 15 linhas.');
  R('mariana', '2026-11-09', 'patricia', 'soc', ['confiante'], 'Leu o próprio texto para a turma pela primeira vez.');

  R('theo', '2024-05-09', 'renata', 'apr', ['matemática', 'avanço'], 'Gosta muito de matemática; resolve desafios rapidamente.');
  R('theo', '2025-04-14', 'juliana', 'sau', ['mal-estar'], 'Muita sede, idas frequentes ao banheiro e tontura. Família avisada para procurar o pediatra.');
  R('theo', '2025-04-30', 'juliana', 'sau', ['medicação'], 'Diagnóstico de diabetes tipo 1 informado pela família. Plano: medir glicemia antes do lanche; lanche extra liberado; sinais de hipoglicemia afixados na sala.');
  R('theo', '2025-05-20', 'juliana', 'soc', ['ansioso'], 'Envergonhado de medir a glicemia na frente dos colegas. Combinamos fazer na secretaria.');
  R('theo', '2025-09-23', 'juliana', 'soc', ['confiante'], 'Explicou para a turma o que é diabetes, com a ajuda do pai. Turma muito acolhedora.');
  R('theo', '2026-02-10', 'patricia', 'sau', ['medicação'], 'Plano de cuidado do diabetes revisado com o pai e a enfermaria. Kit com glicosímetro e sachê de glicose na secretaria.');
  R('theo', '2026-05-06', 'patricia', 'sau', ['mal-estar'], 'Hipoglicemia leve (tremor, suor) antes do recreio. Sachê de glicose; melhorou em 15 minutos. Pai avisado.');
  R('theo', '2026-08-19', 'patricia', 'apr', ['matemática', 'participação'], 'É o monitor de matemática da turma.');
  R('theo', '2026-10-26', 'patricia', 'com', ['colaborou'], 'Ajudou os colegas no projeto de geometria.');
  R('theo', '2026-11-04', 'patricia', 'sau', ['mal-estar'], 'Glicemia alta depois de uma festa de aniversário na sala. Pai avisado; combinado com a enfermaria o aviso prévio de festas.');

  R('livia', '2024-08-28', 'sandra', 'apr', ['matemática', 'avanço'], 'Muito à frente da turma em matemática.');
  R('livia', '2025-06-17', 'fernanda', 'soc', ['ansioso'], 'Chorou ao errar uma questão e apagou a folha inteira.');
  R('livia', '2025-06-18', 'fernanda', 'fam', ['reunião', 'combinado'], 'Conversa com a mãe sobre perfeccionismo; combinamos valorizar o processo e não só a nota.');
  R('livia', '2026-04-13', 'patricia', 'soc', ['ansioso'], 'Ficou muito nervosa ao receber nota 8. Disse que “decepcionou”.');
  R('livia', '2026-08-24', 'patricia', 'soc', ['confiante'], 'Aceitou corrigir o erro no quadro e riu do próprio engano. Avanço!');
  R('livia', '2026-10-19', 'patricia', 'apr', ['matemática', 'avanço'], 'Representou a escola na olimpíada de matemática.');
  R('livia', '2026-11-23', 'patricia', 'com', ['colaborou'], 'Explica com paciência para os colegas no grupo.');

  R('samuel', '2024-10-09', 'renata', 'com', ['colaborou'], 'Muito querido pelos colegas; colabora em tudo.');
  R('samuel', '2025-08-13', 'juliana', 'apr', ['leitura', 'avanço'], 'Leitura fluente e boa compreensão.');
  R('samuel', '2026-03-23', 'patricia', 'com', ['desatenção'], 'Mais disperso que o habitual; tarefas incompletas.');
  R('samuel', '2026-04-06', 'patricia', 'fam', ['reunião'], 'Reunião com a mãe: pais em processo de separação. Combinado: comunicados enviados aos dois responsáveis.');
  R('samuel', '2026-05-25', 'patricia', 'soc', ['isolado'], 'Quieto, sem querer brincar no recreio.');
  R('samuel', '2026-08-31', 'patricia', 'fam', ['combinado'], 'Combinado com pai e mãe: agenda única de tarefas que circula entre as duas casas.');
  R('samuel', '2026-10-13', 'patricia', 'soc', ['confiante'], 'Mais animado; voltou a jogar futebol com os amigos.');
  R('samuel', '2026-11-30', 'patricia', 'apr', ['leitura', 'participação'], 'Participou bem do clube de leitura.');

  R('clara', '2024-04-17', 'sandra', 'com', ['liderança'], 'Organiza as brincadeiras do recreio.');
  R('clara', '2025-05-29', 'fernanda', 'com', ['conflito'], 'Discussão no grupo: queria decidir tudo sozinha no trabalho de ciências.');
  R('clara', '2025-10-23', 'fernanda', 'com', ['liderança'], 'Conduziu bem o grupo depois do combinado de dividir papéis.');
  R('clara', '2026-03-30', 'patricia', 'com', ['conflito'], 'Conflito no grupo do projeto de história; os colegas reclamaram que ela não escuta.');
  R('clara', '2026-04-01', 'patricia', 'com', ['colaborou'], 'Com papéis definidos (relatora, cronometrista...), o grupo funcionou bem.');
  R('clara', '2026-09-21', 'patricia', 'apr', ['escrita', 'avanço'], 'Excelente texto argumentativo, com vocabulário rico.');
  R('clara', '2026-11-16', 'patricia', 'com', ['liderança'], 'Coordenou a feira cultural da turma.');

  minimos4A.forEach(function (m) { var r = m[9]; R(m[0], r[0], 'patricia', r[1], r[2], r[3]); });

  /* ---------------- Fechamentos do 3º trimestre (4º B) ---------------- */
  var fechamentos = {};
  ['alice', 'bernardo', 'cecilia', 'isabela', 'laura', 'manuela', 'olivia', 'valentina', 'yasmin'].forEach(function (id) {
    fechamentos[id] = { status: 'concluido', data: '2026-12-01', sintese: null, devolutiva: null };
  });

  /* ---------------- Dossiês de passagem ---------------- */
  // (a) Preparo da Helena (4º B → 2027): status inicial
  var dossiesPrep = {};
  ['alice', 'bernardo', 'cecilia', 'isabela', 'laura', 'olivia', 'yasmin'].forEach(function (id) {
    dossiesPrep[id] = { status: 'pronto', data: '2026-12-02' };
  });

  // (b) Dossiês que a Helena recebe (5º A 2027), preparados pela Prof.ª Patrícia
  var dossies2027 = {
    mariana: {
      resumo: 'Menina criativa, muito ligada a artes. A escrita é o foco de atenção desde o 2º ano; avançou muito em 2026 com apoio visual.',
      funciona: ['Roteiro visual para produção de texto (começo, meio e fim com desenhos).', 'Banco de palavras com figuras na mesa.', 'Convidar para ilustrar trabalhos da turma — aumenta a autoestima.'],
      atencoes: ['Escrita: ainda junta palavras e faz trocas em textos longos.', 'Evitar correção com caneta vermelha na frente dos colegas; ela trava.'],
      pendencias: ['Acompanhamento com fonoaudióloga desde maio/2026: pedir à família o retorno de fevereiro.', 'Continuar o roteiro visual no 1º trimestre.'],
      saude: null
    },
    theo: {
      resumo: 'Ótimo em matemática, monitor da turma. Tem diabetes tipo 1 desde 2025 e convive bem com o tratamento quando há discrição.',
      funciona: ['Dar responsabilidades de monitoria em matemática.', 'Medir a glicemia na secretaria, longe dos colegas.', 'Avisar a família com antecedência sobre festas e passeios.'],
      atencoes: ['Sinais de hipoglicemia: tremor, suor, palidez, irritação. Oferecer o sachê de glicose e avisar a secretaria.', 'Festas na sala alteram a glicemia: combinar o cardápio antes.'],
      pendencias: ['Revisar o plano de cuidado com o pai e a enfermaria na primeira semana de aula.'],
      saude: 'Diabetes tipo 1. Glicemia antes do lanche (secretaria). Lanche extra liberado. Kit com glicosímetro e sachê de glicose na secretaria. Contato: pai (Eduardo).'
    },
    livia: {
      resumo: 'Excelente em matemática (olimpíada de 2026). Perfeccionista: sofre muito com erros e notas abaixo de 10.',
      funciona: ['Valorizar o processo e as estratégias, não só a nota.', 'Desafios de lógica para quem termina antes.', 'Mostrar o erro como parte da aula (ela já aceita corrigir no quadro).'],
      atencoes: ['Ansiedade com notas: pode chorar ou apagar a folha inteira ao errar.'],
      pendencias: ['Combinado com a mãe (2025): não cobrar por nota em casa — retomar na reunião de início de ano.'],
      saude: null
    },
    samuel: {
      resumo: 'Aluno querido pela turma, bom leitor. Em 2026 passou pela separação dos pais; teve queda no 1º semestre e se recuperou no 2º.',
      funciona: ['Agenda única de tarefas que circula entre as duas casas.', 'Enviar todos os comunicados aos dois responsáveis.', 'Clube de leitura e futebol com os amigos.'],
      atencoes: ['Observar sinais de isolamento no recreio, principalmente após fins de semana de troca de casa.'],
      pendencias: ['Manter os dois responsáveis cadastrados para receber devolutivas e convites de reunião.'],
      saude: null
    },
    clara: {
      resumo: 'Líder natural, ótima em projetos e na escrita argumentativa. Tende a controlar o grupo quando os papéis não estão claros.',
      funciona: ['Papéis definidos nos trabalhos em grupo (relatora, cronometrista, etc.).', 'Projetos com autonomia e responsabilidade real.'],
      atencoes: ['Conflitos no grupo quando quer decidir tudo sozinha.'],
      pendencias: ['Indicar para a comissão da feira cultural de 2027.'],
      saude: null
    }
  };
  minimos4A.forEach(function (m) {
    dossies2027[m[0]] = {
      resumo: null,
      funciona: [m[5] + '.'],
      atencoes: m[6].indexOf('Sem pontos') === 0 ? [] : [m[6] + '.'],
      pendencias: m[7] === '—' ? [] : [m[7] + '.'],
      saude: m[8]
    };
  });

  /* ---------------- Registro de acessos (LGPD) ---------------- */
  var acessos = [
    { quando: '2026-12-03T08:12', quem: 'Prof.ª Helena Duarte', perfil: 'Professora', acao: 'Abriu a linha do tempo', alvo: 'Lucas Ferreira', sensivel: false },
    { quando: '2026-12-02T16:40', quem: 'Marta Azevedo', perfil: 'Direção', acao: 'Visualizou dado sensível (saúde)', alvo: 'Theo Barros', sensivel: true },
    { quando: '2026-12-02T10:05', quem: 'Prof.ª Patrícia Nunes', perfil: 'Professora', acao: 'Concluiu o dossiê de passagem', alvo: 'Mariana Alves', sensivel: false },
    { quando: '2026-12-01T14:22', quem: 'Sílvia Rangel', perfil: 'Coordenação', acao: 'Consultou o painel da turma', alvo: '4º ano B', sensivel: false },
    { quando: '2026-11-28T18:00', quem: 'Sistema', perfil: 'Automático', acao: 'Liberou leitura dos dossiês do 5º A (2027) para a Prof.ª Helena Duarte', alvo: '5º ano A · 2027', sensivel: false },
    { quando: '2026-11-27T09:31', quem: 'Prof.ª Juliana Prado', perfil: 'Professora', acao: 'Tentou abrir aluno de outra turma — acesso negado', alvo: 'Lucas Ferreira', sensivel: false, negado: true }
  ];

  return {
    HOJE: HOJE, escola: escola, professoras: professoras, turmas: turmas,
    serieSemanas: serieSemanas, serieDimensoes: serieDimensoes,
    alunos: alunos, registros: registros, fechamentos: fechamentos,
    dossiesPrep: dossiesPrep, dossies2027: dossies2027, acessos: acessos
  };
})();
