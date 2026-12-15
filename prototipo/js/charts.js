/* e-DUC · gráficos próprios (SVG/CSS), sem dependências */
(function () {
  'use strict';
  var E = window.EDUC, U = E.u, Q = E.q;
  var SERIE_COR = { apr: '#3D5A99', com: '#009C94', soc: '#C8742A' };
  E.SERIE_COR = SERIE_COR;

  var C = E.charts = {};
  /* Em telas estreitas o desenho usa uma área menor, para o texto não encolher junto com o gráfico. */
  function compacto() { return typeof window.matchMedia === 'function' && window.matchMedia('(max-width: 760px)').matches; }

  /* Faixa de evolução do aluno: linhas = dimensões, colunas = bimestres */
  C.evolucaoAluno = function (aluno, regs) {
    var anos = aluno.hist.map(function (h) { return h.ano; });
    var cols = [];
    anos.forEach(function (a) { [1, 2, 3, 4].forEach(function (t) { cols.push({ ano: a, t: t, chave: a + '-' + t }); }); });
    var linhas = [
      { rot: 'Aprendizagem', f: function (r) { return r.dim === 'apr'; } },
      { rot: 'Leitura', sub: true, f: function (r) { return r.dim === 'apr' && r.marc.indexOf('leitura') >= 0; } },
      { rot: 'Escrita', sub: true, f: function (r) { return r.dim === 'apr' && r.marc.indexOf('escrita') >= 0; } },
      { rot: 'Matemática', sub: true, f: function (r) { return r.dim === 'apr' && r.marc.indexOf('matemática') >= 0; } },
      { rot: 'Comportamento', f: function (r) { return r.dim === 'com'; } },
      { rot: 'Socioemocional', f: function (r) { return r.dim === 'soc'; } }
    ];
    var html = '<div class="evo" style="--cols:' + cols.length + '">';
    html += '<div class="evo-row evo-head"><span class="evo-lbl"></span>' + anos.map(function (a) {
      return '<span class="evo-year" style="grid-column: span 4">' + a + '</span>';
    }).join('') + '</div>';
    linhas.forEach(function (l) {
      var sel = regs.filter(l.f);
      if (l.sub && sel.filter(function (r) { return Q.tom(r) !== 'neutro'; }).length < 2) return;
      html += '<div class="evo-row' + (l.sub ? ' sub' : '') + '"><span class="evo-lbl">' + l.rot + '</span>';
      cols.forEach(function (c) {
        var rs = sel.filter(function (r) { return U.bimestre(r.data).chave === c.chave; });
        var p = 0, a = 0, n = 0;
        rs.forEach(function (r) { var t = Q.tom(r); if (t === 'positivo') p++; else if (t === 'atencao') a++; else n++; });
        var cls = !rs.length ? 'vazio' : (p > a ? 'pos' : (a > p ? 'att' : 'neu'));
        var tip = c.t + 'º bim ' + c.ano + ' · ' + l.rot + ': ' + (rs.length ? [p && p + ' positivo' + (p > 1 ? 's' : ''), a && a + ' de atenção', n && n + ' neutro' + (n > 1 ? 's' : '')].filter(Boolean).join(', ') : 'sem registros');
        html += '<span class="evo-cell ' + cls + '" data-tip="' + U.esc(tip) + '"></span>';
      });
      html += '</div>';
    });
    html += '</div><div class="evo-legend"><span><i class="sw pos"></i>mais positivos</span><span><i class="sw neu"></i>equilibrado</span><span><i class="sw att"></i>mais atenção</span><span><i class="sw vazio"></i>sem registro</span></div>';
    return html;
  };

  /* Linhas: % de registros positivos por dimensão (gestão) */
  C.linhas = function (dados, opt) {
    opt = opt || {};
    var cp = compacto();
    var W = cp ? 360 : 580, H = cp ? 230 : 250, m = cp ? { t: 14, r: 84, b: 30, l: 40 } : { t: 16, r: 140, b: 30, l: 40 };
    var iw = W - m.l - m.r, ih = H - m.t - m.b;
    var ymin = 40, ymax = 80;
    var n = dados.rotulos.length;
    function x(i) { return m.l + (n === 1 ? iw / 2 : i * iw / (n - 1)); }
    function y(v) { return m.t + ih - (v - ymin) / (ymax - ymin) * ih; }
    var s = '<svg class="chart' + (cp ? ' compact' : '') + '" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + U.esc(opt.aria || 'Gráfico de linhas') + '">';
    [40, 50, 60, 70, 80].forEach(function (v) {
      s += '<line x1="' + m.l + '" x2="' + (m.l + iw) + '" y1="' + y(v) + '" y2="' + y(v) + '" class="grid"/>';
      s += '<text x="' + (m.l - 8) + '" y="' + (y(v) + 4) + '" class="axis" text-anchor="end">' + v + '%</text>';
    });
    dados.rotulos.forEach(function (r, i) {
      if (cp && (n - 1 - i) % 2) return;
      s += '<text x="' + x(i) + '" y="' + (H - 8) + '" class="axis" text-anchor="middle">' + r + '</text>';
    });
    // rótulos diretos sem colisão
    var fins = dados.series.map(function (se) { return { se: se, y: y(se.valores[n - 1]) }; }).sort(function (a, b) { return a.y - b.y; });
    for (var k = 1; k < fins.length; k++) if (fins[k].y - fins[k - 1].y < 15) fins[k].y = fins[k - 1].y + 15;
    dados.series.forEach(function (se) {
      var cor = SERIE_COR[se.k];
      var d = se.valores.map(function (v, i) { return (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1); }).join(' ');
      s += '<path d="' + d + '" fill="none" stroke="' + cor + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>';
      se.valores.forEach(function (v, i) {
        s += '<circle cx="' + x(i) + '" cy="' + y(v) + '" r="4" fill="' + cor + '" stroke="#fff" stroke-width="2"/>';
        s += '<circle cx="' + x(i) + '" cy="' + y(v) + '" r="12" fill="transparent" data-tip="' + U.esc(se.nome + ' · ' + dados.rotulos[i] + ': ' + v + '% positivos') + '"/>';
      });
    });
    fins.forEach(function (f) {
      var last = f.se.valores[n - 1];
      s += '<text x="' + (x(n - 1) + 10) + '" y="' + (f.y + 4) + '" class="dlabel"><tspan class="dl-val">' + last + '%</tspan> ' + (cp ? f.se.nome.slice(0, 4) + '.' : f.se.nome) + '</text>';
    });
    s += '</svg>';
    var leg = '<div class="legend">' + dados.series.map(function (se) {
      return '<span><i style="background:' + SERIE_COR[se.k] + '"></i>' + se.nome + '</span>';
    }).join('') + '</div>';
    return leg + s;
  };

  /* Barras: registros por semana (gestão) */
  C.barras = function (serie, opt) {
    opt = opt || {};
    var cp = compacto();
    var W = cp ? 360 : 560, H = cp ? 210 : 230, m = { t: 22, r: 12, b: 30, l: cp ? 34 : 40 };
    var iw = W - m.l - m.r, ih = H - m.t - m.b;
    var max = Math.max.apply(null, serie.map(function (d) { return d.regs; }));
    var top = Math.ceil(max / 100) * 100;
    var bw = iw / serie.length;
    function y(v) { return m.t + ih - v / top * ih; }
    var s = '<svg class="chart' + (cp ? ' compact' : '') + '" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + U.esc(opt.aria || 'Gráfico de barras') + '">';
    for (var v = 0; v <= top; v += top / 3) {
      s += '<line x1="' + m.l + '" x2="' + (m.l + iw) + '" y1="' + y(v) + '" y2="' + y(v) + '" class="grid"/>';
      s += '<text x="' + (m.l - 8) + '" y="' + (y(v) + 4) + '" class="axis" text-anchor="end">' + Math.round(v) + '</text>';
    }
    serie.forEach(function (d, i) {
      var atual = i === serie.length - 1;
      var w = Math.min(34, bw - 10), x0 = m.l + i * bw + (bw - w) / 2, y0 = y(d.regs), h = m.t + ih - y0;
      var r = Math.min(4, h);
      var path = 'M' + x0 + ' ' + (m.t + ih) + 'V' + (y0 + r) + 'Q' + x0 + ' ' + y0 + ' ' + (x0 + r) + ' ' + y0 + 'H' + (x0 + w - r) + 'Q' + (x0 + w) + ' ' + y0 + ' ' + (x0 + w) + ' ' + (y0 + r) + 'V' + (m.t + ih) + 'Z';
      s += '<path d="' + path + '" fill="' + (atual ? '#0E7C7B' : '#C9D3E3') + '"/>';
      s += '<rect x="' + (m.l + i * bw) + '" y="' + m.t + '" width="' + bw + '" height="' + ih + '" fill="transparent" data-tip="' + U.esc('Semana de ' + d.sem + ': ' + d.regs + ' registros' + (atual ? ' (semana atual, parcial)' : '')) + '"/>';
      if (!cp || !((serie.length - 1 - i) % 2)) s += '<text x="' + (x0 + w / 2) + '" y="' + (H - 8) + '" class="axis' + (atual ? ' strong' : '') + '" text-anchor="middle">' + d.sem + '</text>';
      if (atual) s += '<text x="' + (x0 + w / 2) + '" y="' + (y0 - 6) + '" class="dlabel" text-anchor="middle"><tspan class="dl-val">' + d.regs + '</tspan></text>';
    });
    s += '<line x1="' + m.l + '" x2="' + (m.l + iw) + '" y1="' + (m.t + ih) + '" y2="' + (m.t + ih) + '" class="base"/>';
    s += '</svg>';
    return s;
  };

  C.barra = function (frac, tom) {
    var p = Math.max(0, Math.min(1, frac)) * 100;
    return '<span class="pbar ' + (tom || '') + '"><i style="width:' + p.toFixed(1) + '%"></i></span>';
  };

  /* Tooltip global para [data-tip] */
  C.initTooltip = function () {
    var tip = document.createElement('div');
    tip.className = 'tip'; tip.setAttribute('role', 'tooltip');
    document.body.appendChild(tip);
    function hide() { tip.style.opacity = '0'; }
    document.addEventListener('mouseover', function (e) {
      var t = e.target.closest && e.target.closest('[data-tip]');
      if (!t) { hide(); return; }
      tip.textContent = t.getAttribute('data-tip');
      tip.style.opacity = '1';
    });
    document.addEventListener('mousemove', function (e) {
      if (tip.style.opacity !== '1') return;
      var x = e.clientX + 14, y = e.clientY + 14;
      var w = tip.offsetWidth, h = tip.offsetHeight;
      if (x + w > window.innerWidth - 8) x = e.clientX - w - 14;
      if (y + h > window.innerHeight - 8) y = e.clientY - h - 14;
      tip.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    });
    document.addEventListener('scroll', hide, true);
  };
})();
