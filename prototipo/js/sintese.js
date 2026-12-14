/* e-DUC · Interpretar: síntese do período, devolutiva à família e rascunho de dossiê.
   Protótipo: regras e modelos de texto (sem IA real). Para os alunos principais há textos
   pré-escritos que citam fatos dos próprios registros. Sempre revisados pela professora. */
(function () {
  'use strict';
  var E = window.EDUC, U = E.u, Q = E.q;

  var PRE = {
    lucas: {
      sintese: 'No 4º bimestre, Lucas consolidou a leitura: a avaliação de outubro mostrou 112 palavras por minuto com compreensão excelente, e ele foi indicado para o clube de leitura. Em matemática, frações seguem como principal ponto de atenção (avaliação de 5,5, com erros em problemas apenas textuais), mas houve avanço claro quando passou a desenhar o problema antes de resolver e a frequentar o plantão de dúvidas — em 2/12 foi ao quadro resolver uma soma de frações sem medo. Trabalha muito bem em dupla, explicando o raciocínio aos colegas; dispersa-se depois do recreio, o que melhora com tarefas de prazo curto. Demonstrou ansiedade antes da prova de matemática; o combinado com a família (jogos de frações três vezes por semana) está em andamento.\n\nPróximos passos: manter o apoio visual em frações e o plantão de matemática no início do 5º ano.',
      devolutiva: 'Olá, Cláudia! Aqui é a Helena, professora do Lucas no 4º ano B.\n\nQueria compartilhar como foi o 4º bimestre dele. A leitura hoje é um ponto forte: na avaliação de outubro ele leu com fluência e ótima compreensão, e foi convidado para o clube de leitura. Lembrando de onde ele partiu no 2º ano, é uma conquista e tanto!\n\nEm matemática, as frações ainda pedem atenção. Percebemos que, quando ele desenha o problema antes de resolver, acerta muito mais — no dia 2/12 ele foi ao quadro resolver uma soma de frações sem medo. Os jogos de frações que vocês estão fazendo em casa estão ajudando; se puderem manter nas férias, mesmo que uma vez por semana, vai fazer diferença.\n\nNotei também que ele fica ansioso antes das provas de matemática e às vezes diz que “é ruim em conta”. Aqui temos valorizado o esforço e os acertos dele; em casa vale reforçar a mesma mensagem.\n\nSigo à disposição para conversarmos.\nUm abraço,\nHelena',
      dossie: {
        resumo: 'Leitor fluente que superou a dificuldade de leitura do 2º ano com o reforço de 2025. Hoje o foco é matemática (frações). Colaborativo, rende muito em dupla.',
        funciona: ['Trabalho em dupla — aprende explicando para o colega (boas parcerias: Davi e Ana Clara).', 'Desenhar o problema antes de resolver (frações) e material concreto (tiras de frações).', 'Tarefas curtas e com prazo, principalmente depois do recreio.', 'Elogiar o esforço: ele se cobra muito em matemática.'],
        atencoes: ['Matemática: frações (soma com denominadores diferentes; problemas só em texto). Avaliação de outubro: 5,5.', 'Ansiedade antes de provas de matemática (“sou ruim em conta”).'],
        pendencias: ['Manter o plantão de matemática no início do 5º ano.', 'Combinado com a família: jogo de frações 15 min, 3x por semana — verificar se continua.', 'Indicado para o clube de leitura (112 ppm em outubro).']
      }
    },
    anaclara: {
      sintese: 'No 4º bimestre, Ana Clara manteve-se como uma das leitoras mais envolvidas da turma: participa da roda de leitura com indicações de livros e produziu um texto de opinião com argumentação madura. Foi ótima parceira em dupla, explicando frações com desenhos para os colegas. A ansiedade em situações de exposição segue presente — pediu para apresentar o seminário por último —, mas, com o combinado de antecipar o formato das atividades, apresentou o seminário de ciências com segurança e foi elogiada pela turma.\n\nPróximos passos: continuar antecipando o formato de provas e apresentações e oferecer papéis de monitoria.',
      devolutiva: 'Olá, Renato! Aqui é a Helena, professora da Ana Clara no 4º ano B.\n\nO 4º bimestre dela foi muito bonito. A Ana Clara escreveu um texto de opinião sobre o uso de celular na escola com argumentos de gente grande e segue animando a roda de leitura com indicações de livros. Ela também tem ajudado colegas em matemática, explicando frações com desenhos.\n\nSobre a ansiedade nas apresentações: em outubro ela ficou angustiada com o seminário, mas em novembro apresentou o trabalho de ciências com muita segurança e recebeu elogios da turma. O combinado de avisar antes como será cada atividade continua funcionando — vale manter em casa a mesma tranquilidade em relação às notas.\n\nQualquer coisa, estou à disposição.\nUm abraço,\nHelena'
    },
    miguel: {
      sintese: 'No 4º bimestre, Miguel teve avanço importante na escrita: produziu uma narrativa de duas páginas sobre o campeonato, mostrando que temas do seu interesse o motivam a escrever mais. Em matemática, resolveu os desafios de frações e ajudou o grupo. No comportamento, houve uma discussão no futebol em agosto, resolvida na roda de conversa; desde então, atuou como mediador de conflitos entre colegas e coordenou o grupo na atividade de medidas, mostrando liderança positiva.\n\nPróximos passos: seguir propondo temas de interesse para a produção escrita e cuidar da legibilidade da letra.',
      devolutiva: 'Olá, Simone! Aqui é a Helena, professora do Miguel no 4º ano B.\n\nQueria contar como foi o 4º bimestre. A escrita, que era o ponto que mais nos preocupava, deu um salto: ele escreveu uma narrativa de duas páginas sobre o campeonato — quando o tema é do interesse dele, as ideias fluem. Se puderem incentivar em casa a escrita sobre futebol (um diário dos jogos, por exemplo), vai ajudar bastante.\n\nNo convívio, tenho uma ótima notícia: em outubro ele ajudou dois colegas a resolver uma briga no recreio, lembrando do “cartão de calma” que vocês combinaram lá no 2º ano. Ele também coordenou o grupo na atividade de medidas com muita responsabilidade.\n\nFico à disposição para conversarmos.\nUm abraço,\nHelena'
    },
    beatriz: {
      sintese: 'No 4º bimestre, Beatriz deu passos importantes de participação: levantou a mão para responder espontaneamente pela primeira vez, apresentou sua parte do seminário com voz firme e integrou-se bem a um grupo novo na atividade de geografia. A leitura segue como ponto forte. Trabalhos em grupos pequenos e a parceria com a Yasmin continuam sendo boas estratégias.\n\nPróximos passos: oferecer oportunidades graduais de falar para a turma e valorizar suas ilustrações.',
      devolutiva: 'Olá, Paulo! Aqui é a Helena, professora da Beatriz no 4º ano B.\n\nEstou muito feliz com o 4º bimestre da Beatriz. No bimestre anterior ela levantou a mão para responder sem que eu chamasse — foi a primeira vez no ano! — e, em outubro, apresentou a parte dela no seminário com voz firme. Ela também se enturmou com um grupo novo na aula de geografia.\n\nEla continua lendo muito bem. Conversar em casa sobre os livros que ela lê e pedir que ela conte as histórias em voz alta pode ajudar a fortalecer essa confiança para falar.\n\nUm abraço e fico à disposição,\nHelena'
    },
    davi: {
      sintese: 'Davi começou o 4º bimestre com um avanço na escrita. No ditado do bimestre anterior, passou de 12 erros em agosto para 5 em setembro, usando a lista de checagem para revisar os textos. No início do bimestre houve esquecimento frequente das tarefas de casa; após contato com a família, a agenda com check diário foi retomada. Trabalhou com foco em dupla com o Lucas, nas atividades de medidas e de geografia.\n\nPróximos passos: manter a lista de checagem na escrita e a divisão das atividades longas em etapas.',
      devolutiva: 'Olá, Marcos! Aqui é a Helena, professora do Davi no 4º ano B.\n\nCompartilho um resumo do 4º bimestre. A escrita do Davi melhorou muito: no ditado, ele passou de 12 erros em agosto para 5 em setembro. A lista de checagem que ele usa para revisar os textos está fazendo diferença.\n\nObrigada pela parceria com as tarefas de casa: depois que retomamos a agenda com check diário, em agosto, ele voltou a entregar tudo em dia. Vale manter essa rotina também no 5º ano.\n\nEm sala, ele tem trabalhado com muito foco em dupla com o Lucas — formam uma ótima parceria.\n\nUm abraço,\nHelena'
    },
    sofia: {
      sintese: 'Antes do 4º bimestre, Sofia passou por um período de adaptação à chegada do irmão. Em agosto esteve mais quieta e recusou brincar no recreio. Após a reunião com a família em setembro e o combinado de reforçar os elogios, voltou a participar, liderou o grupo do seminário e coordenou o trabalho de ciências com organização. Em matemática segue muito à frente, fechando o bimestre com nota 10 em frações.\n\nPróximos passos: continuar com desafios extras e manter a escuta próxima.',
      devolutiva: 'Olá, Carolina! Aqui é a Helena, professora da Sofia no 4º ano B.\n\nQueria compartilhar como foi o 4º bimestre. Depois de um agosto mais quieto, a Sofia voltou a ser a menina participativa que conhecemos: em outubro pediu para liderar o grupo do seminário e, em novembro, coordenou o trabalho de ciências com muita organização. O momento só de vocês duas aos fins de semana parece estar fazendo bem a ela.\n\nEm matemática, ela fechou o bimestre com 10 na avaliação de frações. Vou continuar oferecendo desafios extras.\n\nObrigada pela parceria. Um abraço,\nHelena'
    }
  };

  var TEMAS_APR = ['leitura', 'escrita', 'matemática'];
  var FRASE_COM_POS = { 'colaborou': 'colaborou bem com os colegas', 'liderança': 'mostrou liderança' };
  var FRASE_COM_ATT = { 'conflito': 'conflitos', 'desatenção': 'desatenção' };
  var FRASE_SOC_POS = { 'confiante': 'ficou mais confiante', 'empático': 'demonstrou empatia com os colegas' };
  var FRASE_SOC_ATT = { 'ansioso': 'ansiedade', 'isolado': 'isolamento' };
  var PASSO = {
    'matemática': 'continuar o apoio em matemática com material concreto',
    'leitura': 'manter a leitura diária acompanhada',
    'escrita': 'revisar os textos com lista de checagem',
    'participação': 'estimular a participação oral',
    'desatenção': 'propor tarefas curtas e lugar próximo à professora',
    'conflito': 'retomar os combinados de convivência',
    'ansioso': 'acolher e antecipar o formato das avaliações',
    'isolado': 'favorecer trabalhos em dupla e em grupos pequenos'
  };
  var DICA = {
    'matemática': 'jogos com números e situações do dia a dia (receitas, troco, medidas) ajudam a praticar',
    'leitura': 'ler juntos alguns minutos por dia faz muita diferença',
    'escrita': 'vale incentivar a escrita de bilhetes, listas e pequenos relatos',
    'participação': 'pedir que conte em casa o que aprendeu ajuda a ganhar segurança para falar',
    'desatenção': 'uma rotina de estudo curta, com horário fixo, ajuda na concentração',
    'conflito': 'conversar sobre como resolver desentendimentos com calma ajuda bastante',
    'ansioso': 'valorizar o esforço mais do que a nota ajuda a reduzir a ansiedade',
    'isolado': 'incentivar encontros com colegas fora da escola pode ajudar'
  };

  var NOME_TEMA = { 'participação': 'participação nas aulas', 'ansioso': 'ansiedade', 'isolado': 'isolamento', 'conflito': 'conflitos', 'desatenção': 'desatenção' };
  function nt(arr) { return arr.map(function (t) { return NOME_TEMA[t] || t; }); }
  function uniq(a) { var o = []; a.forEach(function (x) { if (o.indexOf(x) < 0) o.push(x); }); return o; }
  function analisar(regs) {
    var hist = {};
    var r = { apr: { P: [], A: [], M: [] }, com: { P: [], A: [], ultimoPos: null }, soc: { P: [], A: [], ultimoPos: null }, fam: { n: 0, combinado: false }, temasAtt: [] };
    regs.slice().reverse().forEach(function (x) { // cronológico
      var tom = Q.tom(x);
      if (x.dim === 'apr') {
        var t = x.marc.filter(function (m) { return TEMAS_APR.indexOf(m) >= 0; });
        if (!t.length) t = x.marc.indexOf('participação') >= 0 ? ['participação'] : [];
        if (tom !== 'neutro') t.forEach(function (tema) { (hist[tema] = hist[tema] || []).push(tom); });
      } else if (x.dim === 'com' || x.dim === 'soc') {
        var o = r[x.dim];
        x.marc.forEach(function (m) {
          if (E.MARC_TOM[m] === 'positivo') o.P.push(m);
          if (E.MARC_TOM[m] === 'atencao') { o.A.push(m); r.temasAtt.push(m); }
        });
        o.ultimoPos = tom === 'positivo';
      } else if (x.dim === 'fam') {
        r.fam.n++; if (x.marc.indexOf('combinado') >= 0) r.fam.combinado = true;
      }
    });
    // por tema: só positivos = avanço; atenção seguida de positivo = melhora; último de atenção = precisa de apoio
    Object.keys(hist).forEach(function (tema) {
      var h = hist[tema], ult = h[h.length - 1];
      if (h.indexOf('atencao') < 0) r.apr.P.push(tema);
      else if (ult === 'positivo') r.apr.M.push(tema);
      else { r.apr.A.push(tema); r.temasAtt.unshift(tema); }
    });
    ['apr', 'com', 'soc'].forEach(function (k) { r[k].P = uniq(r[k].P); r[k].A = uniq(r[k].A); });
    r.temasAtt = uniq(r.temasAtt);
    return r;
  }

  function sinteseRegras(aluno, regs) {
    var nome = U.primeiro(aluno.nome);
    if (!regs.length) return 'Ainda não há registros de ' + nome + ' neste bimestre. Registre algumas observações antes de concluir o fechamento.';
    var a = analisar(regs);
    var partes = ['No 4º bimestre, ' + nome + ' teve ' + U.plural(regs.length, 'registro', 'registros') + '.'];
    var P = a.apr.P, A = a.apr.A, M = a.apr.M, fr = [];
    if (P.length) fr.push('mostrou avanços em ' + U.lista(nt(P)));
    if (M.length) fr.push('superou' + ' dificuldades do início do bimestre em ' + U.lista(nt(M)));
    if (A.length) fr.push((fr.length ? 'ainda ' : '') + 'precisa de apoio em ' + U.lista(nt(A)));
    if (fr.length) partes.push('Na aprendizagem, ' + (fr.length > 1 ? fr.slice(0, -1).join(', ') + ' e ' + fr[fr.length - 1] : fr[0]) + '.');
    var apr = regs.filter(function (r) { return r.dim === 'apr' && r.nota; })[0];
    if (apr) partes.push('Destaque: “' + U.semPonto(apr.nota) + '” (' + U.dataCurta(apr.data) + ').');
    function bloco(rotulo, o, mp, ma) {
      var pos = o.P.map(function (m) { return mp[m]; }), att = o.A.map(function (m) { return ma[m]; });
      if (pos.length && att.length) {
        if (o.ultimoPos) return rotulo + ', houve registros de ' + U.lista(att) + ', com melhora ao longo do bimestre: ' + U.lista(pos) + '.';
        return rotulo + ', ' + U.lista(pos) + ', mas houve registros recentes de ' + U.lista(att) + '.';
      }
      if (pos.length) return rotulo + ', ' + U.lista(pos) + '.';
      if (att.length) return rotulo + ', houve registros de ' + U.lista(att) + '.';
      return '';
    }
    var c = bloco('No comportamento', a.com, FRASE_COM_POS, FRASE_COM_ATT); if (c) partes.push(c);
    var s = bloco('No aspecto socioemocional', a.soc, FRASE_SOC_POS, FRASE_SOC_ATT); if (s) partes.push(s);
    if (a.fam.n) partes.push('Houve ' + U.plural(a.fam.n, 'contato', 'contatos') + ' com a família' + (a.fam.combinado ? ', com um combinado em andamento' : '') + '.');
    var passos = a.temasAtt.map(function (t) { return PASSO[t]; }).filter(Boolean);
    var texto = partes.join(' ');
    texto += '\n\nPróximos passos: ' + (passos.length ? U.lista(uniq(passos)) : 'manter os desafios e o bom envolvimento nas atividades') + '.';
    return texto;
  }

  function devolutivaRegras(aluno, regs) {
    var nome = U.primeiro(aluno.nome), doa = aluno.sexo === 'F' ? 'da' : 'do', ele = aluno.sexo === 'F' ? 'Ela' : 'Ele';
    var resp = U.primeiro(aluno.resp);
    var a = analisar(regs);
    var txt = 'Olá, ' + resp + '! Aqui é ' + Q.prof(Q.turma(aluno.turma).prof).nome + ', do ' + Q.turma(aluno.turma).nome + '.\n\n';
    txt += 'Compartilho um resumo do 4º bimestre ' + doa + ' ' + nome + '. ';
    var pos = [];
    var avancos = a.apr.P.concat(a.apr.M);
    if (avancos.length) pos.push('mostrou avanços em ' + U.lista(nt(avancos)));
    a.com.P.forEach(function (m) { pos.push(FRASE_COM_POS[m]); });
    a.soc.P.forEach(function (m) { pos.push(FRASE_SOC_POS[m]); });
    if (pos.length) txt += ele + ' ' + U.lista(pos) + '.';
    else txt += 'Acompanhei-' + (aluno.sexo === 'F' ? 'a' : 'o') + ' de perto ao longo do bimestre.';
    var momento = regs.filter(function (r) { return Q.tom(r) === 'positivo' && r.nota; })[0];
    if (momento) txt += '\n\nUm momento que vale destacar (' + U.dataCurta(momento.data) + '): “' + U.semPonto(momento.nota) + '”.';
    var att = a.temasAtt.filter(function (t) { return DICA[t]; });
    if (att.length) {
      var t = att[0];
      var oque = TEMAS_APR.indexOf(t) >= 0 ? t : ({ 'desatenção': 'a concentração', 'conflito': 'a convivência com os colegas', 'ansioso': 'a ansiedade em alguns momentos', 'isolado': 'a interação com os colegas', 'participação': 'a participação' })[t];
      txt += '\n\nUm ponto em que seguimos trabalhando é ' + (TEMAS_APR.indexOf(t) >= 0 ? 'a ' : '') + oque + '. Em casa, ' + DICA[t] + '.';
    }
    txt += '\n\nFico à disposição para conversarmos.\nUm abraço,\nHelena';
    return txt;
  }

  function novosNaoIncorporados(id, regs) {
    return regs.filter(function (r) { return r.id.charAt(0) === 'n'; });
  }
  function fmtReg(r) {
    return U.dataCurta(r.data) + ' — ' + E.DIM[r.dim].nome + ': ' + r.marc.join(', ') + (r.nota ? ' (“' + U.semPonto(r.nota) + '”)' : '');
  }

  /* API pública */
  E.sintese = {
    regsPeriodo: function (id, bim) {
      var todos = Q.regsBimestre(id, bim);
      return { usados: todos.filter(function (r) { return r.dim !== 'sau'; }), saude: todos.filter(function (r) { return r.dim === 'sau'; }) };
    },
    temTextoPronto: function (id) { return !!PRE[id]; },
    sugerir: function (id) {
      var aluno = Q.aluno(id), p = this.regsPeriodo(id);
      if (PRE[id] && aluno.turma === "4B") {
        var txt = PRE[id].sintese;
        var novos = novosNaoIncorporados(id, p.usados);
        if (novos.length) txt += '\n\nRegistros novos a incorporar: ' + novos.map(fmtReg).join('; ') + '.';
        return txt;
      }
      return sinteseRegras(aluno, p.usados);
    },
    devolutiva: function (id) {
      var aluno = Q.aluno(id), p = this.regsPeriodo(id);
      if (PRE[id] && aluno.turma === "4B") return PRE[id].devolutiva;
      return devolutivaRegras(aluno, p.usados);
    },
    contagem: function (regs) {
      var c = {}; regs.forEach(function (r) { c[r.dim] = (c[r.dim] || 0) + 1; });
      return E.DIMS.filter(function (d) { return c[d.k]; }).map(function (d) { return c[d.k] + ' ' + d.nome.toLowerCase().split(' ')[0]; }).join(' · ');
    },
    dossieRascunho: function (id) {
      var aluno = Q.aluno(id), regs = Q.regsAluno(id);
      var profs = uniq(regs.map(function (r) { return r.autora; })).filter(function (p) { return p !== 'carla'; });
      var anos = uniq(regs.map(function (r) { return r.data.slice(0, 4); })).sort();
      var fontes = { n: regs.length, anos: anos, profs: profs.length };
      var saude = aluno.atencoes.map(function (x) { return x.texto.startsWith(x.tipo) ? x.texto : x.tipo + ': ' + x.texto; }).join(' ');
      if (PRE[id] && PRE[id].dossie) {
        var d = U.clone(PRE[id].dossie); d.saude = saude || null; d.fontes = fontes; return d;
      }
      var r26 = regs.filter(function (r) { return r.data >= '2026-01-01' && r.dim !== 'sau'; });
      var fmt = function (r) { return U.semPonto(r.nota) + ' (' + U.dataCurta(r.data) + ')'; };
      var funciona = aluno.funciona.map(function (f) { return f + '.'; })
        .concat(r26.filter(function (r) { return Q.tom(r) === 'positivo' && r.nota; }).slice(0, aluno.funciona.length ? 1 : 2).map(fmt));
      var atencoes = r26.filter(function (r) { return Q.tom(r) === 'atencao' && r.nota; }).slice(0, 3).map(fmt);
      var a = analisar(Q.regsBimestre(id).filter(function (r) { return r.dim !== 'sau'; }));
      var pend = a.temasAtt.map(function (t) { return PASSO[t] ? U.minuscula1(PASSO[t]) : null; }).filter(Boolean)
        .map(function (p) { return p.charAt(0).toUpperCase() + p.slice(1) + ' no início do 5º ano.'; });
      r26.filter(function (r) { return r.dim === 'fam' && r.marc.indexOf('combinado') >= 0; }).slice(0, 1).forEach(function (r) { pend.push('Combinado com a família: ' + fmt(r)); });
      var fortes = uniq(a.apr.P.concat(a.apr.M).concat(a.com.P.map(function (m) { return m === 'colaborou' ? 'colaboração' : m; })));
      var resumo = aluno.nome + (aluno.desde < 2026 ? ' está na escola desde ' + aluno.desde + '.' : ' chegou à escola em 2026 (sem histórico anterior).') +
        (fortes.length ? ' Pontos fortes no bimestre: ' + U.lista(nt(fortes)) + '.' : '') +
        (a.temasAtt.length ? ' Pede atenção em: ' + U.lista(nt(a.temasAtt)) + '.' : ' Sem pontos de atenção no bimestre.');
      return { resumo: resumo, funciona: funciona, atencoes: atencoes, pendencias: pend, saude: saude || null, fontes: fontes };
    }
  };
})();
