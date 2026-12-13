/* e-DUC · componentes de interface compartilhados */
(function () {
  'use strict';
  var E = window.EDUC, U = E.u, Q = E.q;
  var ui = E.ui = {};

  ui.dimTag = function (k) {
    var d = E.DIM[k];
    return '<span class="dimtag dim-' + k + '">' + U.icon(d.icon) + d.nome + (d.sensivel ? U.icon('lock', 'ic-xs') : '') + '</span>';
  };
  ui.tomTag = function (t) {
    return '<span class="tomtag t-' + t + '"><i></i>' + E.TOM_NOME[t] + '</span>';
  };
  ui.mchips = function (marc) {
    return marc.map(function (m) { return '<span class="mchip">' + U.esc(m) + '</span>'; }).join('');
  };

  /* Cartão de registro. opt.mascarar = dado sensível oculto (visão gestão) */
  ui.regCard = function (r, opt) {
    opt = opt || {};
    var tom = Q.tom(r);
    var sens = r.dim === 'sau';
    var h = '<article class="reg t-' + tom + (r.id.charAt(0) === 'n' ? ' novo' : '') + '">';
    h += '<div class="reg-top">' + ui.dimTag(r.dim) + '<time datetime="' + r.data + '">' + (r.data === E.SEED.HOJE ? 'Hoje' : U.dataLonga(r.data)) + (r.hora ? ' · ' + r.hora : '') + '</time></div>';
    if (sens && opt.mascarar) {
      h += '<div class="masked">' + U.icon('lock') + '<span>Dado sensível de saúde, oculto por padrão.</span><button type="button" class="link" data-act="revelar">Mostrar (o acesso fica registrado)</button></div>';
    } else {
      h += '<div class="reg-marc">' + ui.mchips(r.marc) + ui.tomTag(tom) + (r.origem === 'lote' ? '<span class="mchip ghost">' + U.icon('layers', 'ic-xs') + 'lote</span>' : '') + '</div>';
      if (r.nota && !opt.mascarar) h += '<p class="reg-nota">' + U.esc(r.nota) + '</p>';
    }
    h += '<div class="reg-autor">' + Q.prof(r.autora).nome + (r.id.charAt(0) === 'n' ? ' · <b>novo nesta demonstração</b>' : '') + '</div>';
    h += '</article>';
    return h;
  };

  ui.filtros = function (regs, ativo) {
    var c = {}; regs.forEach(function (r) { c[r.dim] = (c[r.dim] || 0) + 1; });
    var h = '<div class="chips" role="group" aria-label="Filtrar por dimensão">';
    h += '<button type="button" class="fchip' + (ativo === 'todas' ? ' on' : '') + '" data-act="filtro" data-f="todas" aria-pressed="' + (ativo === 'todas') + '">Todas <b>' + regs.length + '</b></button>';
    E.DIMS.forEach(function (d) {
      h += '<button type="button" class="fchip' + (ativo === d.k ? ' on' : '') + '" data-act="filtro" data-f="' + d.k + '" aria-pressed="' + (ativo === d.k) + '">' + d.nome.split(' ')[0] + ' <b>' + (c[d.k] || 0) + '</b></button>';
    });
    return h + '</div>';
  };

  /* Linha do tempo agrupada por ano / turma / professora */
  ui.timelineLista = function (aluno, regs, filtro, opt) {
    var sel = filtro === 'todas' ? regs : regs.filter(function (r) { return r.dim === filtro; });
    if (!sel.length) return '<p class="empty">Nenhum registro nesta dimensão.</p>';
    var grupos = {};
    sel.forEach(function (r) { var a = r.data.slice(0, 4); (grupos[a] = grupos[a] || []).push(r); });
    var anos = Object.keys(grupos).sort().reverse();
    return anos.map(function (a) {
      var h = Q.anoDoRegistro(aluno, grupos[a][0]);
      return '<section class="tl-group"><div class="tl-year"><b>' + a + '</b><span>' + h.turma + ' · ' + Q.prof(h.prof).nome + '</span><em>' + U.plural(grupos[a].length, 'registro', 'registros') + '</em></div>' +
        '<div class="tl-items">' + grupos[a].map(function (r) { return ui.regCard(r, opt); }).join('') + '</div></section>';
    }).join('');
  };

  ui.atencoesCard = function (aluno, opt) {
    opt = opt || {};
    if (!aluno.atencoes.length) {
      return '<div class="card att-card none">' + U.icon('shield') + '<div><b>Atenções e cuidados</b><p>Nenhuma atenção de saúde registrada.</p></div></div>';
    }
    var h = '<div class="card att-card"><div class="att-head">' + U.icon('alert') + '<b>Atenções e cuidados</b><span class="sens">' + U.icon('lock', 'ic-xs') + 'dado sensível</span></div>';
    if (opt.mascarar) {
      h += '<div class="masked">' + U.icon('lock') + '<span>' + U.plural(aluno.atencoes.length, 'item de saúde oculto', 'itens de saúde ocultos') + '.</span><button type="button" class="link" data-act="revelar">Mostrar (o acesso fica registrado)</button></div>';
    } else {
      h += aluno.atencoes.map(function (a) {
        return '<div class="att-item"><span class="att-tipo">' + U.esc(a.tipo) + '</span><p>' + U.esc(a.texto) + '</p><small>Registrado em ' + U.dataBR(a.desde) + ' por ' + Q.prof(a.por).nome + ' · segue o aluno nas trocas de turma</small></div>';
      }).join('');
    }
    return h + '</div>';
  };

  ui.funcionaCard = function (aluno) {
    if (!aluno.funciona || !aluno.funciona.length) return '';
    return '<div class="card"><div class="card-h"><h3>O que funciona com ' + U.primeiro(aluno.nome) + '</h3></div><div class="chips wrap">' +
      aluno.funciona.map(function (f) { return '<span class="okchip">' + U.icon('check', 'ic-xs') + U.esc(f) + '</span>'; }).join('') + '</div></div>';
  };

  ui.status = function (s) {
    var m = {
      concluido: ['ok', 'Concluído'], pendente: ['pend', 'Pendente'], revisao: ['rev', 'Em revisão'],
      pronto: ['ok', 'Pronto'], rascunho: ['pend', 'Rascunho'], lido: ['ok', 'Lido'], novo: ['rev', 'Não lido']
    }[s] || ['pend', s];
    return '<span class="status s-' + m[0] + '">' + m[1] + '</span>';
  };

  ui.lista = function (itens, vazio) {
    if (!itens || !itens.length) return '<p class="muted">' + (vazio || 'Nada registrado.') + '</p>';
    return '<ul class="blist">' + itens.map(function (i) { return '<li>' + U.esc(i) + '</li>'; }).join('') + '</ul>';
  };
})();
