/* e-DUC · núcleo: utilidades, dimensões, estado (localStorage) e consultas */
(function () {
  'use strict';
  var E = window.EDUC;
  var S = E.SEED;

  /* ---------- Dimensões e marcadores ---------- */
  E.DIMS = [
    { k: 'apr', nome: 'Aprendizagem', icon: 'book', marc: ['leitura', 'escrita', 'matemática', 'participação', 'avanço', 'dificuldade'] },
    { k: 'com', nome: 'Comportamento', icon: 'flag', marc: ['colaborou', 'liderança', 'conflito', 'desatenção'] },
    { k: 'soc', nome: 'Socioemocional', icon: 'heart', marc: ['confiante', 'empático', 'ansioso', 'isolado'] },
    { k: 'sau', nome: 'Saúde e atenção', icon: 'cross', sensivel: true, marc: ['mal-estar', 'alergia', 'acidente', 'medicação'] },
    { k: 'fam', nome: 'Família', icon: 'home', marc: ['contato feito', 'reunião', 'combinado'] }
  ];
  E.DIM = {};
  E.DIMS.forEach(function (d) { E.DIM[d.k] = d; });

  E.MARC_TOM = {
    'leitura': 'neutro', 'escrita': 'neutro', 'matemática': 'neutro', 'participação': 'positivo', 'avanço': 'positivo', 'dificuldade': 'atencao',
    'colaborou': 'positivo', 'liderança': 'positivo', 'conflito': 'atencao', 'desatenção': 'atencao',
    'confiante': 'positivo', 'empático': 'positivo', 'ansioso': 'atencao', 'isolado': 'atencao',
    'mal-estar': 'atencao', 'alergia': 'atencao', 'acidente': 'atencao', 'medicação': 'neutro',
    'contato feito': 'neutro', 'reunião': 'neutro', 'combinado': 'positivo'
  };
  E.TOM_NOME = { positivo: 'Positivo', neutro: 'Neutro', atencao: 'Atenção' };
  E.tomDe = function (marc) {
    var t = marc.map(function (m) { return E.MARC_TOM[m] || 'neutro'; });
    if (t.indexOf('atencao') >= 0) return 'atencao';
    if (t.indexOf('positivo') >= 0) return 'positivo';
    return 'neutro';
  };

  /* ---------- Utilidades ---------- */
  var U = E.u = {};
  U.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  U.pad = function (n) { return (n < 10 ? '0' : '') + n; };
  U.parse = function (iso) { var p = iso.slice(0, 10).split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); };
  U.dataBR = function (iso) { var p = iso.slice(0, 10).split('-'); return p[2] + '/' + p[1] + '/' + p[0]; };
  U.dataCurta = function (iso) { var p = iso.slice(0, 10).split('-'); return p[2] + '/' + p[1]; };
  var MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  var DIAS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
  U.dataLonga = function (iso) { var d = U.parse(iso); return d.getDate() + ' ' + MESES[d.getMonth()] + ' ' + d.getFullYear(); };
  U.dataDia = function (iso) { var d = U.parse(iso); return DIAS[d.getDay()] + ', ' + d.getDate() + ' ' + MESES[d.getMonth()]; };
  U.entre = function (iso, ini, fim) { var d = iso.slice(0, 10); return d >= ini && d <= fim; };
  U.diasEntre = function (a, b) { return Math.round((U.parse(b) - U.parse(a)) / 86400000); };
  U.trimestre = function (iso) {
    var md = iso.slice(5, 10);
    var t = md <= '05-15' ? 1 : (md <= '08-15' ? 2 : 3);
    return { ano: +iso.slice(0, 4), t: t, chave: iso.slice(0, 4) + '-' + t };
  };
  U.primeiro = function (nome) {
    var p = nome.split(' ');
    return p.length > 2 && ['Ana', 'João', 'Pedro', 'Maria'].indexOf(p[0]) >= 0 ? p[0] + ' ' + p[1] : p[0];
  };
  U.iniciais = function (nome) { var p = nome.split(' '); return (p[0][0] + (p[p.length - 1][0] || '')).toUpperCase(); };
  U.plural = function (n, um, varios) { return n + ' ' + (n === 1 ? um : varios); };
  U.lista = function (arr) {
    if (arr.length <= 1) return arr.join('');
    return arr.slice(0, -1).join(', ') + ' e ' + arr[arr.length - 1];
  };
  U.minuscula1 = function (s) { return s ? s.charAt(0).toLowerCase() + s.slice(1) : s; };
  U.semPonto = function (s) { return String(s).replace(/[.\s]+$/, ''); };
  U.clone = function (o) { return JSON.parse(JSON.stringify(o)); };
  U.agoraHora = function () { var d = new Date(); return U.pad(d.getHours()) + ':' + U.pad(d.getMinutes()); };
  U.seg = function (ms) { return (ms / 1000).toFixed(1).replace('.', ','); };
  U.num = function (n, casas) { return (casas ? n.toFixed(casas) : String(Math.round(n))).replace('.', ','); };

  var AV_CORES = ['#DCEBEA', '#E3E7F1', '#F6E7DA', '#E9E3F1', '#E0ECDF', '#F1E1E4', '#E4EEF3'];
  var AV_TXT = ['#0B5F5E', '#2B3A67', '#8A4B17', '#4E3A73', '#2F5E2B', '#8A2F3F', '#255468'];
  U.avatar = function (aluno, tam, extra) {
    var h = 0; for (var i = 0; i < aluno.id.length; i++) h = (h * 31 + aluno.id.charCodeAt(i)) >>> 0;
    var c = h % AV_CORES.length;
    return '<span class="avatar ' + (tam || '') + '" style="background:' + AV_CORES[c] + ';color:' + AV_TXT[c] + '" aria-hidden="true">' + U.iniciais(aluno.nome) + (extra || '') + '</span>';
  };

  /* ---------- Ícones (SVG em linha) ---------- */
  var IC = {
    search: '<circle cx="11" cy="11" r="7"/><path d="M20.5 20.5l-4.2-4.2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
    back: '<path d="M15 18l-6-6 6-6"/>',
    chev: '<path d="M9 18l6-6-6-6"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    alert: '<path d="M12 3.5l9 16H3z"/><path d="M12 10v4.5M12 17.4v.1"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M21.5 20a6.5 6.5 0 0 0-4-6"/>',
    book: '<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v15H5.5A1.5 1.5 0 0 0 4 19.5z"/><path d="M4 19.5A1.5 1.5 0 0 0 5.5 21H20"/>',
    flag: '<path d="M5 21V4M5 4h12l-2.5 4L17 12H5"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/>',
    cross: '<path d="M9.5 3.5h5v6h6v5h-6v6h-5v-6h-6v-5h6z"/>',
    home: '<path d="M3 11l9-7 9 7"/><path d="M5.5 9.5V20h13V9.5"/>',
    clip: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/>',
    swap: '<path d="M4 7h13l-3.5-3.5M20 17H7l3.5 3.5"/>',
    chart: '<path d="M4 20V11M10 20V5M16 20v-6M2.5 20.5h19"/>',
    shield: '<path d="M12 3l8 3v6c0 4.8-3.4 7.9-8 9-4.6-1.1-8-4.2-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M4 20.5h16"/>',
    reset: '<path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1L3.5 8.5"/><path d="M3.5 3.5v5h5"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
    send: '<path d="M21.5 2.5L10.5 13.5M21.5 2.5l-7 19-4-8-8-4z"/>',
    file: '<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
    x: '<path d="M18 6L6 18M6 6l12 12"/>',
    spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
    plusc: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
    copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h2"/>',
    undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
    timeline: '<path d="M6 3v18"/><circle cx="6" cy="7" r="2"/><circle cx="6" cy="17" r="2"/><path d="M11 7h9M11 17h9M11 12h6"/>',
    inbox: '<path d="M3 13l3-8h12l3 8v6H3z"/><path d="M3 13h5l1.5 2.5h5L16 13h5"/>'
  };
  U.icon = function (n, cls) {
    return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IC[n] || '') + '</svg>';
  };

  /* ---------- Estado ---------- */
  var KEY = 'educ_prototipo_v1';
  var VER = 3;
  var memoria = null; // fallback quando localStorage não está disponível
  var store = E.store = { state: null, persistente: true };
  function novoEstado() {
    return {
      v: VER,
      registros: U.clone(S.registros),
      fechamentos: U.clone(S.fechamentos),
      dossiesPrep: U.clone(S.dossiesPrep),
      lidos2027: {},
      acessos: U.clone(S.acessos),
      testLog: [],
      participante: '',
      seq: 0
    };
  }
  store.load = function () {
    var raw = null;
    try { raw = window.localStorage.getItem(KEY); } catch (e) { store.persistente = false; raw = memoria; }
    if (raw) {
      try { var s = JSON.parse(raw); if (s && s.v === VER) { store.state = s; return; } } catch (e) { /* ignora */ }
    }
    store.state = novoEstado();
    store.save();
  };
  store.save = function () {
    var raw = JSON.stringify(store.state);
    try { window.localStorage.setItem(KEY, raw); } catch (e) { store.persistente = false; memoria = raw; }
  };
  store.reset = function () { store.state = novoEstado(); store.save(); };
  store.novoId = function () { store.state.seq += 1; return 'n' + store.state.seq + '_' + Date.now().toString(36); };
  store.logAcesso = function (acao, alvo, sensivel, quem, perfil) {
    var d = new Date();
    var iso = S.HOJE + 'T' + U.pad(d.getHours()) + ':' + U.pad(d.getMinutes());
    store.state.acessos.unshift({ quando: iso, quem: quem || 'Marta Azevedo', perfil: perfil || 'Direção', acao: acao, alvo: alvo, sensivel: !!sensivel, novo: true });
    store.save();
  };

  /* ---------- Consultas ---------- */
  var Q = E.q = {};
  var ALUNO = {};
  S.alunos.forEach(function (a) { ALUNO[a.id] = a; });
  Q.aluno = function (id) { return ALUNO[id]; };
  Q.alunosTurma = function (t) {
    return S.alunos.filter(function (a) { return a.turma === t; }).sort(function (a, b) { return a.nome.localeCompare(b.nome, 'pt-BR'); });
  };
  Q.prof = function (k) { return S.professoras[k] || { nome: k, curto: k }; };
  Q.turma = function (id) { for (var i = 0; i < S.turmas.length; i++) if (S.turmas[i].id === id) return S.turmas[i]; return null; };
  Q.tom = function (r) { return r.tom || E.tomDe(r.marc); };
  function ordemDesc(a, b) {
    var ka = a.data + (a.hora || ''), kb = b.data + (b.hora || '');
    if (ka !== kb) return ka < kb ? 1 : -1;
    return a.id < b.id ? 1 : -1;
  }
  Q.regsAluno = function (id) {
    return store.state.registros.filter(function (r) { return r.aluno === id; }).sort(ordemDesc);
  };
  Q.regsTurmaPeriodo = function (turma, ini, fim) {
    var ids = {}; Q.alunosTurma(turma).forEach(function (a) { ids[a.id] = 1; });
    return store.state.registros.filter(function (r) { return ids[r.aluno] && U.entre(r.data, ini, fim); });
  };
  Q.semana = function () { return S.escola.semana; };
  Q.regsSemanaAluno = function (id) {
    var w = S.escola.semana;
    return Q.regsAluno(id).filter(function (r) { return U.entre(r.data, w.ini, w.fim); });
  };
  Q.regsTrimestre = function (id) {
    var t = S.escola.trimestre;
    return Q.regsAluno(id).filter(function (r) { return U.entre(r.data, t.ini, t.fim); });
  };
  Q.anoDoRegistro = function (aluno, r) {
    var ano = +r.data.slice(0, 4);
    for (var i = 0; i < aluno.hist.length; i++) if (aluno.hist[i].ano === ano) return aluno.hist[i];
    return { ano: ano, turma: '—', prof: r.autora };
  };
  /* Sinais de atenção: 2+ registros de atenção (fora saúde) no trimestre, ou registro de saúde nos últimos 30 dias */
  Q.sinais = function (id) {
    var t = S.escola.trimestre, out = [];
    var regs = Q.regsAluno(id);
    var att = regs.filter(function (r) { return r.dim !== 'sau' && Q.tom(r) === 'atencao' && U.entre(r.data, t.ini, t.fim); });
    if (att.length >= 2) {
      var temas = {};
      att.forEach(function (r) { r.marc.forEach(function (m) { if (m !== 'dificuldade') temas[m] = 1; }); });
      out.push(U.plural(att.length, 'registro de atenção', 'registros de atenção') + ' no trimestre (' + Object.keys(temas).join(', ') + ')');
    }
    var sau = regs.filter(function (r) { return r.dim === 'sau' && U.diasEntre(r.data, S.HOJE) <= 30 && U.diasEntre(r.data, S.HOJE) >= 0; });
    if (sau.length) out.push('Saúde: registro em ' + U.dataCurta(sau[0].data) + ' (' + sau[0].marc.join(', ') + ')');
    return out;
  };
  Q.statsTurmaLive = function (turma) {
    var w = S.escola.semana;
    var al = Q.alunosTurma(turma);
    var regs = Q.regsTurmaPeriodo(turma, w.ini, w.fim);
    var com = {}; regs.forEach(function (r) { com[r.aluno] = 1; });
    var atencao = al.filter(function (a) { return Q.sinais(a.id).length; }).length;
    var todos = store.state.registros.filter(function (r) { return al.some(function (a) { return a.id === r.aluno; }); });
    var ultimo = todos.reduce(function (m, r) { return r.data > m ? r.data : m; }, '');
    return { regSemana: regs.length, comRegistro: Object.keys(com).length, atencao: atencao, ultimo: ultimo };
  };
  Q.fechamento = function (id) { return store.state.fechamentos[id] || { status: 'pendente' }; };
  Q.dossiePrep = function (id) { return store.state.dossiesPrep[id] || { status: 'rascunho' }; };
})();
