/* e-DUC · roteador por hash, layout (moldura de celular / painel largo) e eventos */
(function () {
  'use strict';
  var E = window.EDUC, U = E.u;

  var ROTAS = [
    ['turma', /^\/turma$/],
    ['registrar', /^\/registrar(?:\/([\w-]+))?$/],
    ['lote', /^\/lote$/],
    ['aluno', /^\/aluno\/([\w-]+)$/],
    ['fechamento', /^\/fechamento$/],
    ['fechamentoAluno', /^\/fechamento\/([\w-]+)$/],
    ['passagem', /^\/passagem$/],
    ['prepLista', /^\/passagem\/preparar$/],
    ['prepAluno', /^\/passagem\/preparar\/([\w-]+)$/],
    ['turma2027', /^\/passagem\/2027$/],
    ['dossie', /^\/dossie\/([\w-]+)$/],
    ['gestao', /^\/gestao$/],
    ['gTurma', /^\/gestao\/turma\/([\w-]+)$/],
    ['gAluno', /^\/gestao\/aluno\/([\w-]+)$/],
    ['lgpd', /^\/gestao\/lgpd$/],
    ['teste', /^\/teste$/]
  ];

  var PASSOS = ['Registrar', 'Preservar', 'Interpretar', 'Agir'];
  var ROTEIRO = [
    ['#/turma', 'Minha turma'],
    ['#/registrar', 'Registro rápido (3 toques)'],
    ['#/lote', 'Registro em lote'],
    ['#/aluno/lucas', 'Linha do tempo do Lucas'],
    ['#/fechamento/lucas', 'Fechamento e devolutiva'],
    ['#/passagem/preparar/lucas', 'Preparar dossiê (4º B)'],
    ['#/passagem/2027', 'Minha turma de 2027'],
    ['#/gestao', 'Painel da gestão'],
    ['#/gestao/lgpd', 'Privacidade e LGPD'],
    ['#/teste', 'Modo teste (tempos)']
  ];

  var app = E.app = { view: null, nome: null, params: [], ultimoProf: '#/turma' };
  E.views = E.views || {};

  function parse() {
    var h = (location.hash || '').replace(/^#/, '') || '/turma';
    for (var i = 0; i < ROTAS.length; i++) {
      var m = h.match(ROTAS[i][1]);
      if (m) return { nome: ROTAS[i][0], params: m.slice(1) };
    }
    return { nome: 'turma', params: [] };
  }

  app.go = function (hash) { if (location.hash === hash) app.render(); else location.hash = hash; };

  function topbar(perfil) {
    return '<div class="brand"><span class="logo">e<span>-</span>DUC</span><span class="tagline">plataforma de gestão do desenvolvimento do aluno</span></div>' +
      '<div class="pswitch" role="group" aria-label="Perfil">' +
      '<button type="button" data-act="perfil" data-p="prof" class="' + (perfil === 'prof' ? 'on' : '') + '" aria-pressed="' + (perfil === 'prof') + '">' + U.icon('users') + '<span>Professora</span></button>' +
      '<button type="button" data-act="perfil" data-p="gestao" class="' + (perfil === 'gestao' ? 'on' : '') + '" aria-pressed="' + (perfil === 'gestao') + '">' + U.icon('chart') + '<span>Gestão</span></button>' +
      '</div>' +
      '<div class="top-right"><span class="school">Colégio Horizonte</span><button type="button" class="btn-ghost sm" data-act="restaurar" title="Apagar o que foi feito nesta demonstração e voltar aos dados originais">' + U.icon('reset') + '<span>Restaurar dados</span></button></div>';
  }

  function tabbar(ativo) {
    var t = [['turma', '#/turma', 'users', 'Turma'], ['registrar', '#/registrar', 'plus', 'Registrar'], ['fechamento', '#/fechamento', 'clip', 'Fechamento'], ['passagem', '#/passagem', 'swap', 'Passagem']];
    return t.map(function (x) {
      return '<a href="' + x[1] + '" class="tab' + (x[0] === 'registrar' ? ' tab-main' : '') + (ativo === x[0] ? ' on' : '') + '"' + (ativo === x[0] ? ' aria-current="page"' : '') + '>' +
        '<span class="tab-ic">' + U.icon(x[2]) + '</span><span class="tab-lbl">' + x[3] + '</span></a>';
    }).join('');
  }

  function explain(ex) {
    if (!ex) return '';
    var h = '<div class="ex-card">';
    h += '<div class="ex-kicker">Perfil Professora · Prof.ª Helena Duarte, 4º ano B</div>';
    h += '<ol class="steps">' + PASSOS.map(function (p) { return '<li class="' + (p === ex.passo ? 'on' : '') + '">' + p + '</li>'; }).join('') + '</ol>';
    h += '<h2>' + ex.titulo + '</h2><p>' + ex.texto + '</p>';
    if (ex.hip) h += '<div class="ex-hip">' + U.icon('spark') + '<span><b>Hipótese em teste — ' + ex.hip[0] + ':</b> ' + ex.hip[1] + '</span></div>';
    h += '</div><div class="ex-card ex-roteiro"><div class="ex-kicker">Roteiro de demonstração</div><ol>' +
      ROTEIRO.map(function (r) { return '<li><a href="' + r[0] + '">' + r[1] + '</a></li>'; }).join('') + '</ol></div>';
    return h;
  }

  app.render = function (opt) {
    opt = opt || {};
    var r = parse();
    var mudouRota = !app.view || app.nome !== r.nome || app.params.join('/') !== r.params.join('/');
    var v = E.views[r.nome] || E.views.turma;
    if (app.view && app.view !== v && app.view.leave) app.view.leave();
    app.view = v; app.nome = r.nome; app.params = r.params;
    var perfil = v.perfil;
    if (perfil === 'prof') app.ultimoProf = location.hash || '#/turma';
    document.getElementById('topbar').innerHTML = topbar(perfil === 'apoio' ? app.perfilAnterior || 'prof' : perfil);
    if (perfil !== 'apoio') app.perfilAnterior = perfil;
    var out = v.render.apply(v, r.params) || {};
    var stage = document.getElementById('stage');
    var scrollEl;
    if (perfil === 'prof') {
      var prevBody = stage.querySelector('.app-body');
      var prevScroll = prevBody && !mudouRota ? prevBody.scrollTop : 0;
      if (!stage.querySelector('.prof-stage')) {
        stage.innerHTML = '<div class="prof-stage"><aside class="explain" aria-label="Sobre esta tela"></aside>' +
          '<div class="phone"><div class="screen"><div class="statusbar"><span>9:41</span><span class="sb-ic"><i></i><i></i><i></i></span></div>' +
          '<header class="app-head"></header><main class="app-body" id="main"></main><div class="toast-area"></div><nav class="tabbar" aria-label="Navegação da professora"></nav></div></div></div>';
      }
      var head = '';
      if (out.back) head += '<a class="hbtn" href="' + out.back + '" aria-label="Voltar">' + U.icon('back') + '</a>';
      head += '<div class="htitle"><h1>' + out.titulo + '</h1>' + (out.sub ? '<p>' + out.sub + '</p>' : '') + '</div>';
      if (out.acao) head += '<div class="hact">' + out.acao + '</div>';
      stage.querySelector('.app-head').innerHTML = head;
      stage.querySelector('.app-head').className = 'app-head' + (out.back ? ' has-back' : '');
      var body = stage.querySelector('.app-body');
      body.innerHTML = out.body;
      body.className = 'app-body' + (out.bodyClass ? ' ' + out.bodyClass : '');
      stage.querySelector('.tabbar').innerHTML = tabbar(v.tab);
      stage.querySelector('.explain').innerHTML = explain(out.explain);
      body.scrollTop = opt.keepScroll ? prevScroll : 0;
      scrollEl = body;
    } else {
      stage.innerHTML = '<div class="wide ' + (perfil === 'apoio' ? 'apoio' : 'gestao') + '"><div class="wide-in">' + out.body + '</div><div class="toast-area wide-toast"></div></div>';
      if (!opt.keepScroll) window.scrollTo(0, 0);
    }
    document.title = (out.doc || out.titulo || 'e-DUC').replace(/<[^>]+>/g, '') + ' · e-DUC (protótipo)';
    document.body.setAttribute('data-perfil', perfil);
    if (v.mount) v.mount(stage, scrollEl);
    var sc = scrollEl ? scrollEl.scrollTop : 0;
    stage.querySelectorAll('textarea.autogrow').forEach(ajustar);
    if (scrollEl) scrollEl.scrollTop = sc;
  };

  function ajustar(t) { t.style.height = 'auto'; t.style.height = (t.scrollHeight + 2) + 'px'; }

  app.toast = function (msg, tipo) {
    var area = document.querySelector('.toast-area');
    if (!area) return;
    var t = document.createElement('div');
    t.className = 'toast ' + (tipo || '');
    t.setAttribute('role', 'status');
    t.innerHTML = msg;
    area.appendChild(t);
    setTimeout(function () { t.classList.add('out'); }, 2600);
    setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 3100);
  };

  /* Ações globais */
  var GLOBAL = {
    perfil: function (el) {
      var p = el.getAttribute('data-p');
      if (p === 'gestao') app.go('#/gestao');
      else { var u = app.ultimoProf && app.ultimoProf.indexOf('#/') === 0 ? app.ultimoProf : '#/turma'; app.go(u.indexOf('#/registrar/') === 0 ? '#/registrar' : u); }
    },
    restaurar: function () {
      if (!window.confirm('Restaurar os dados originais do protótipo?\n\nRegistros, fechamentos, dossiês e tempos feitos nesta demonstração serão apagados.')) return;
      E.store.reset();
      if (E.reg) E.reg.limpar();
      app.render();
      app.toast(U.icon('check') + ' Dados originais restaurados.');
    }
  };

  function init() {
    E.store.load();
    E.charts.initTooltip();
    document.addEventListener('click', function (e) {
      var el = e.target.closest('[data-act]');
      if (!el) return;
      var act = el.getAttribute('data-act');
      var v = app.view;
      if (v && v.on && v.on[act]) { v.on[act].call(v, el, e); return; }
      if (GLOBAL[act]) { e.preventDefault(); GLOBAL[act](el, e); }
    });
    document.addEventListener('input', function (e) {
      if (e.target.classList && e.target.classList.contains('autogrow')) ajustar(e.target);
      var el = e.target.closest('[data-in]');
      if (!el || !app.view || !app.view.input) return;
      var f = app.view.input[el.getAttribute('data-in')];
      if (f) f.call(app.view, el, e);
    });
    document.addEventListener('keydown', function (e) {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-act][tabindex]')) { e.preventDefault(); e.target.click(); }
    });
    window.addEventListener('hashchange', function () { app.render(); });
    if (!location.hash) { try { history.replaceState(null, '', '#/turma'); } catch (err) { /* file:// em alguns navegadores */ } }
    app.render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
