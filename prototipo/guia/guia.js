/* Guia de demonstração. Usa as contas, rotas e ações do próprio protótipo. */
document.addEventListener('DOMContentLoaded', () => {
  'use strict';
  const E = window.EDUC, $ = s => document.querySelector(s);
  const icons = {
    next:'M4 12h16m-7-7 7 7-7 7', back:'M20 12H4m7-7-7 7 7 7',
    expand:'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5',
    collapse:'M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5',
    globe:'M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20 M2 12h20M12 2q-9 10 0 20 9-10 0-20',
    pointer:'M5 4l15 7-7 2-2 7z M14 14l6 6',
    aim:'M12 2v4m0 12v4M2 12h4m12 0h4 M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0 M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
    grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    play:'M6 4l13 8-13 8z',menu:'M3 5h18M3 12h18M3 19h18',close:'M5 5l14 14M5 19 19 5',
    undo:'M4 4v6h6M4 10a8 8 0 1 1 0 5',tick:'M4 12l5 5L20 6',
    hide:'M3 4h18v16H3z M10 4v16',user:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M4 21v-2a8 5 0 0 1 16 0v2',
    search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6',
    book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14'
  };
  const icon = key => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[key]+'"/></svg>';
  const steps = [
    ['turma','Minha turma','Um registro em três toques','A professora Helena observou uma atividade de leitura no 4º B. Vamos registrar o que Lucas fez durante a aula.','Clique no + ao lado de Lucas Ferreira.','.arow-add[data-id=lucas]'],
    ['registrar/lucas','Registro rápido','O que você observou?','A dimensão organiza o registro. O marcador descreve a atividade sem exigir um texto longo.','Escolha Aprendizagem.','[data-act=dim][data-k=apr]'],
    ['aluno/lucas','Histórico do aluno','Três anos de história','O perfil reúne a trajetória de Lucas desde 2024. Veja como as professoras registraram suas estratégias e avanços.','Filtre a linha do tempo por Aprendizagem.','#tlFiltros [data-f=apr]'],
    ['aluno/lucas/notas','Boletim','O que as notas mostram?','Compare os resultados por disciplina com as observações da professora. O próximo passo é preparar o fechamento.','Veja as notas e abra a aba Fechamento.','.subtabs a[href$="/fechamento"]'],
    ['aluno/lucas/fechamento','Fechamento bimestral','O que mudou no bimestre?','Cada bimestre reúne observações, notas e frequência. O fechamento final compara os períodos e ajuda na transição de turma.','Selecione Fechamento Final para ver os insights do ano.','[data-bim=FINAL]'],
    ['aluno/lucas/fechamento','Fechamento final','Que talentos Lucas demonstrou?','As sugestões relacionam notas, frequência e registros do ano. Confira as evidências antes de validar uma competência e preparar o dossiê.','Leia os insights e confira a origem de cada sugestão.','.tal-head'],
    ['mural','Mural da turma','Quem pode ver a postagem?','Helena pode compartilhar fotos, vídeos e documentos com a turma ou escolher um aluno para conversar com os responsáveis.','Confira o público. Em Nova postagem, escolha quem recebe.','.post-feed .post-card:first-child .post-head'],
    ['portal/mural','Mural da família','O que chega à família?','Cláudia vê os avisos da escola, do 4º B e os recados privados de Lucas. Uma resposta da família fica restrita aos responsáveis dele e à equipe escolar.','Compare os avisos públicos e os recados privados de Lucas.','.mural-filters'],
    ['portal','Portal da família','Acompanhando Lucas','A mãe de Lucas pode acompanhar mais de um aluno. Aqui vamos consultar uma devolutiva já publicada no 3º bimestre.','Abra Fechamento no menu inferior.','.tabbar a[href="#/portal/fechamento"]'],
    ['portal/fechamento','Leitura da família','A família recebeu?','Cláudia pode ler o parecer da professora e confirmar a leitura. O registro fica associado a ela e ao período escolhido.','Selecione o 3º Bimestre.','[data-act=fechSelBim][data-bim="3"]'],
    ['gestao','Painel da escola','Da turma à escola','Marta acompanha a escola. Neste exemplo, apenas duas turmas têm dados individuais e o 4º B tem chamadas detalhadas.','Abra o painel de risco pelo cartão destacado.','a.kc-link[href="#/gestao/risco"]'],
    ['gestao/risco','Acompanhamento','Uma ação para Valentina','Em outro caso da turma, as faltas seguidas pedem acompanhamento. Confira os motivos do alerta e registre uma ação fictícia.','Clique em Registrar Contato / Ação para Valentina.','[data-act=riscoAbrirAcao][data-id=valentina]']
  ];
  const stepOf = route => steps.findIndex(s => s[0] === route);
  const annualStep = stepOf('aluno/lucas/fechamento') + 1;
  const groups = [
    ['Acesso', [
      ['login','Escolha de perfil','Selecione um perfil e uma conta de demonstração. Use o acesso rápido abaixo do formulário.','[data-r=prof]'],
      ['portal/login','Escolha de aluno','Entre como Cláudia no acesso rápido. Escolha Lucas ou Mariana para abrir o portal.','[data-id=resp_claudia]']]],
    ['Professor', [
      ['turma','Minha turma','Use o nome para ver o perfil ou o + para registrar uma observação.','.arow-add[data-id=lucas]'],
      ['registrar','Registro rápido','Escolha um aluno, uma dimensão e um marcador. O modo simples salva no último toque.','[data-act=startFlow][data-id=lucas]'],
      ['lote','Registro em lote','Defina atividade e dimensão. Confira exceções e ausentes novamente antes de salvar.','[data-act=ativ]'],
      ['presenca','Chamada','Confira a turma de hoje ou escolha outra data.','.pres-dates summary'],
      ['notas','Diário de notas','Escolha o bimestre e a disciplina. Revise as conversões antes de confirmar.','#gbDisc'],
      ['mural','Mural da turma','Escolha o público, escreva e confira o destino antes de publicar. Use só exemplos fictícios.','[data-act=muralScope]'],
      ['aluno/lucas','Perfil de Lucas','Veja competências e estratégias. Combine ano e dimensão no histórico.','.perfil-resumo'],
      ['aluno/lucas/notas','Boletim individual','Confira as disciplinas e abra as parciais para entender a média.','[data-act=bolToggleParciais]'],
      ['aluno/lucas/fechamento','Fechamento e talentos','Escolha um bimestre ou o final para revisar sugestões, dossiê e PDF.','[data-bim=FINAL]'],
      ['mural/lucas','Mural individual','Confira o aluno selecionado antes de escrever para a família.','textarea']]],
    ['Família', [
      ['portal','Início da família','Confira o aluno ativo. Os botões com os nomes alternam entre os filhos.','[data-act=portalSelAluno]'],
      ['portal/mural','Mural da família','Filtre as publicações por público e verifique a turma indicada em cada aviso.','[data-act=muralFiltroScope]'],
      ['portal/notas','Boletim da família','Compare períodos e exiba as notas parciais.','[data-act=bolToggleParciais]'],
      ['portal/chat','Chat e comunicados','Leia os comunicados e escolha entre mensagem ou justificativa. O envio é simulado.','#compTxt'],
      ['portal/frequencia','Frequência','Confira as datas de chamada antes de justificar uma falta.','.app-body .sum'],
      ['portal/fechamento','Devolutivas','Abra um bimestre publicado e confira quem leu a devolutiva.','[data-bim="3"]']]],
    ['Gestão', [
      ['gestao','Visão geral','Compare os indicadores e selecione uma turma com dados detalhados.','[data-href="#/gestao/turma/4B"]'],
      ['gestao/risco','Sinais de risco','Confira as regras e os motivos apresentados antes de registrar uma ação.','[data-act=riscoAbrirConfig]'],
      ['gestao/notas','Notas e currículo','Confira as disciplinas e a média mínima dos quatro bimestres.','[data-act=gSetTurma]'],
      ['gestao/mural','Mural escolar','Confira o alcance da publicação e os filtros disponíveis para a gestão.','[data-act=muralScope]'],
      ['gestao/turma/4B','Detalhe da turma','Abra uma linha para conferir a trajetória de um aluno do 4º B.','[data-href="#/gestao/aluno/lucas"]'],
      ['gestao/aluno/lucas','Perfil pela gestão','Veja a linha do tempo e as abas de notas e fechamento.','.wide-subtabs'],
      ['gestao/aluno/lucas/notas','Notas do aluno','Expanda as notas parciais para verificar o boletim.','[data-act=bolToggleParciais]'],
      ['gestao/aluno/lucas/fechamento','Fechamento pela gestão','Confira o período, a publicação e as confirmações da família.','[data-bim=FINAL]'],
      ['gestao/lgpd','Privacidade e acessos','Compare as permissões descritas com as ações registradas no fim da página.','.perm-tbl']]],
    ['Transição de turma', [
      ['passagem','Passagem de turma','Consulte os mesmos dossiês do fechamento final por turma.','a[href="#/passagem/preparar"]'],
      ['passagem/preparar','Preparar dossiês','Veja a situação dos dossiês e abra um aluno.','a[href="#/passagem/preparar/lucas"]'],
      ['passagem/preparar/lucas','Dossiê de saída','Confira as estratégias e os pontos de atenção para o ano seguinte.','.prof-card'],
      ['passagem/2027','Turma de 2027','Explore o cenário de recebimento dos alunos do 4º A.','a[href^="#/dossie/"]'],
      ['dossie/mariana','Dossiê recebido','Leia o resumo entregue pela docente anterior e as pendências.','[data-act=lido]']]],
    ['Avaliação', [['teste','Tempos e testes','O modo teste registra tempos no navegador. Para validação sem ajuda, use a versão sem guia.','[data-act=csv]']]]
  ];
  const catalog = groups.flatMap(g => g[1]);
  const roleOf = path => path.includes('login') ? 'login' : path.startsWith('portal') ? 'aluno' : path.startsWith('gestao') ? 'gestao' : 'prof';
  const labels = {prof:'Professor',aluno:'Família',gestao:'Gestão',login:'Acesso',apoio:'Avaliação'};
  const demo = {prof:'helena',aluno:'resp_claudia',gestao:'marta'};
  const body = document.body;
  body.insertAdjacentHTML('afterbegin',`
    <button id="gd-shade" aria-label="Fechar índice" tabindex="-1"></button>
    <aside id="gd-index" class="gd" aria-label="Índice da demonstração">
      <div class="gd-brand"><img alt="e-DUC" src="${$('#marca').href}"><span>Fundamental I</span><button id="gd-close" aria-label="Fechar índice">${icon('close')}</button></div>
      <div class="gd-switch"><button id="gd-tour">${icon('play')} Roteiro</button><button id="gd-all">${icon('grid')} Telas</button></div>
      <div id="gd-search">${icon('search')}<input type="search" placeholder="Buscar tela" aria-label="Buscar tela"></div>
      <nav id="gd-list" aria-label="Telas do protótipo"></nav>
      <div class="gd-bottom"><button id="gd-reset">${icon('undo')} Reiniciar demonstração</button><small>Dados fictícios · Salvos nesta aba</small></div>
    </aside>
    <div id="gd-bar" class="gd">
      <button id="gd-menu" aria-label="Abrir índice" aria-controls="gd-index">${icon('menu')}</button>
      <div id="gd-crumb"></div>
      <button id="gd-help" aria-label="Instruções" title="Mostrar ou ocultar instruções">${icon('hide')} <span>Instruções</span></button>
      <button id="gd-who" title="Sair e escolher outra conta" aria-label="Trocar perfil"></button>
    </div>
    <section class="gd" id="gd-helpbox" aria-label="Instruções da tela"></section>
    <dialog id="gd-end" class="gd"><div>${icon('tick')}</div><h2>Fim do roteiro</h2>
      <p>Você percorreu o caminho entre a sala de aula, a família e a gestão. Qual informação ajudaria a próxima professora de Lucas?</p>
      <button id="gd-explore">Explorar as telas</button><button id="gd-repeat">Voltar ao início</button></dialog>`);
  // A moldura fica fora da área rolável. As ações usam as telas reais de Gestão.
  const stage = $('#stage');
  stage.insertAdjacentHTML('beforebegin',`<div id="gd-frame">
    <div id="gd-web" class="gd" role="group" aria-label="Navegador simulado">
      <span class="gd-dots" aria-hidden="true"></span>
      <div class="gd-address">${icon('globe')}<span></span></div>
      <button id="gd-expand" aria-controls="gd-frame"></button>
    </div>
    <div id="gd-page"></div>
  </div>`);
  $('#gd-page').append(stage);
  $('#gd-expand').onclick=()=>$('#gd-help').click();
  const list = $('#gd-list'), box = $('#gd-helpbox'), search = $('#gd-search input');
  const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const pathNow = () => location.hash.slice(2);
  let tour = true, step = 0, help = true, selected = '', target = '', lastPath = '', lastPerson = '', rendering = false;
  let lastHint = '', frame = 0;
  // O índice só muda para o catálogo quando a pessoa escolhe Telas.
  let catalogOpen = false, branch = '';
  function drawer(open) {
    body.classList.toggle('gd-open',open);
    for (const node of [$('#gd-frame'),box,$('#gd-bar')]) node.inert=open;
    $('#gd-menu').setAttribute('aria-expanded', String(open));
    if (open) {
      $('#gd-close').focus();
      list.querySelector('[aria-current]')?.scrollIntoView({block:'nearest'});
    }
  }
  matchMedia('(max-width:1030px)').addEventListener('change',()=>drawer(false));
  function menu(scroll = true) {
    $('#gd-tour').setAttribute('aria-pressed',String(!catalogOpen));
    $('#gd-all').setAttribute('aria-pressed',String(catalogOpen));
    $('#gd-search').hidden = !catalogOpen;
    const old = list.scrollTop;
    let content = '';
    const section = label => '<h2>'+label+'</h2>';
    const item = (index, title, attr, current) =>
      '<button '+attr+(current?' aria-current="'+current+'"':'')+'><i aria-hidden="true">'+
      String(index+1).padStart(2,'0')+'</i>'+title+'</button>';
    if (!catalogOpen) {
      steps.forEach((s,i) => {
        if (!i || roleOf(steps[i-1][0])!==roleOf(s[0])) content += section(labels[roleOf(s[0])]);
        content += item(i,s[1],'data-step="'+i+'"',step===i && 'step');
      });
    } else {
      groups.forEach(([label,rows]) => {
        const matches = rows.filter(r => norm(label+' '+r[1]+' '+r[0]).includes(norm(search.value.trim())));
        if (!matches.length) return;
        content += section(label);
        for (const row of matches) {
          const [route,title] = row;
          content += item(catalog.indexOf(row),title,'data-route="'+route+'"',route===selected && 'page');
        }
      });
    }
    list.innerHTML = content || '<p>Nenhuma tela encontrada.</p>';
    list.scrollTop = old;
    if (scroll) list.querySelector('[aria-current]')?.scrollIntoView({block:'nearest'});
  }
  function openRoute(route, guided, account, detour = '') {
    drawer(false);
    rendering = true;
    tour = guided;
    branch = detour;
    if (guided) catalogOpen=false;
    selected = route;
    search.value = '';
    const role = roleOf(route), ses = E.auth.sessao();
    const viewer = account || demo[role];
    const keepFamily = !guided && role==='aluno' && ses?.role==='aluno' && ses.aluno;
    const swap = role==='login' || !ses || ses.role!==role || (!keepFamily &&
      (ses.user.id!==viewer || (role==='aluno' && ses.aluno?.id!=='lucas')));
    if (swap) {
      if (ses) E.auth.sair();
      E.loginUI.limpar();
      if (role!=='login') {
        const res = E.auth.autenticarDemo(role,viewer,false);
        if (res.precisaEscolherAluno) E.auth.confirmarAlunoLogin('lucas');
      }
    }
    E.riscoUI.limpar();
    if (route==='registrar/lucas') E.reg.start('lucas');
    if (guided && route.includes('fechamento')) E.fechamentoUI.limpar();
    history.replaceState(null,'','#/'+route);
    E.app.render();
    if (guided && route==='aluno/lucas/fechamento') {
      const period = branch==='audit' ? '3' : step===annualStep ? 'FINAL' : '4';
      const option = $('[data-act=fechSelBim][data-bim="'+period+'"]');
      if (option && option.getAttribute('aria-pressed')!=='true') option.click();
    }
    if (route==='turma' && guided) {
      const input = $('#alist') && $('[data-in=busca]');
      if (input) { input.value=''; input.dispatchEvent(new Event('input',{bubbles:true})); }
      $('[data-act=filtroTurma][data-f=todos]')?.click();
    }
    rendering = false;
    lastHint = '';
    update();
  }
  function jump(i) {
    if (i>=steps.length) { $('#gd-end').showModal(); return; }
    step = Math.max(0,i);
    openRoute(steps[step][0],true);
  }
  function locate(focus = false) {
    const el = target && document.querySelector('#stage '+target);
    document.querySelectorAll('.gd-point').forEach(n => n.classList.remove('gd-point'));
    if (!help || !el || !el.getClientRects().length) return;
    el.classList.add('gd-point');
    if (focus) el.focus({preventScroll:true});
    // Exibir também o contexto da ação, inclusive o nome do aluno em risco.
    const card = el.closest('.gestao .risk-card, .gestao .kpi-card');
    if (card && card.offsetHeight + 32 <= $('#stage').clientHeight) {
      card.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
      return;
    }
    const viewport = el.closest('.app-body');
    const shortInsights = el.matches('.tal-head') && viewport && viewport.clientHeight < 440;
    el.scrollIntoView({block:shortInsights?'start':'center',inline:'nearest',behavior:'instant'});
    if (shortInsights) viewport.scrollTop -= 9;
  }
  function update() {
    const path = pathNow(), ses = E.auth.sessao();
    const role = body.dataset.perfil;
    const name = ses?.user.nome || 'Acessos';
    const wide = !['aluno','prof','gestao'].includes(role);
    if (branch==='receive' && path!=='dossie/lucas') branch='';
    if (branch==='audit' && (path!=='aluno/lucas/fechamento' || !$('[data-bim="3"][aria-pressed=true]'))) branch='';
    const annual = path==='aluno/lucas/fechamento' && $('[data-bim=FINAL][aria-pressed=true]');
    const idx = annual ? annualStep : stepOf(path);
    if (tour && !branch && (idx<0 || ses?.user.id!==demo[role] || (role==='aluno' && ses.aluno?.id!=='lucas'))) tour = false;
    if (tour && !branch) step = idx;
    let entry = catalog.find(r => r[0]===path);
    if (!entry) entry = catalog.find(r => r[0]===path.replace(/^(gestao\/aluno|aluno|passagem\/preparar|mural)\/[^/]+/,'$1/lucas'))
      || catalog.find(r => r[0]===path.split('/')[0]) || [path,'Explorar','Use o índice para navegar entre telas ou retome o roteiro.',''];
    selected = path==='login' && (selected==='portal/login'||ses?.pendenteSelecaoAluno) ? 'portal/login' : entry[0];
    if (selected==='portal/login') entry=catalog[1];
    body.classList.toggle('gd-wide',wide);
    body.classList.toggle('gd-free',!tour);
    body.classList.toggle('gd-solo',!help);
    $('#gd-help').setAttribute('aria-pressed',String(help));
    if (role==='gestao') {
      $('.gd-address span').textContent='e-duc.test/#/'+path;
      const expand=$('#gd-expand');
      expand.innerHTML=icon(help?'expand':'collapse')+'<span>'+(help?'Ampliar':'Voltar ao guia')+'</span>';
      expand.setAttribute('aria-label',help?'Ampliar página da gestão':'Voltar ao guia');
    }
    $('#gd-who').innerHTML = icon('user')+'<span></span>';
    $('#gd-who span').textContent = name;
    const incoming = branch==='receive';
    const title = branch==='audit' ? 'Leitura na escola' : incoming ? 'Recebimento de Lucas' : tour ? steps[step][1] : entry[1].replace('Lucas',E.q.aluno(E.app.params[0])?.nome.split(' ')[0] || 'Lucas');
    $('#gd-crumb').innerHTML = '<span>'+labels[role]+'<b>/</b></span><strong></strong>';
    $('#gd-crumb strong').textContent = title;
    let [, ,headline,desc,hint,selector] = steps[step];
    let action = step===steps.length-1 ? 'Concluir' : 'Próxima etapa';
    if (path==='mural') action='Ver como família';
    if (path==='portal/fechamento') action='Abrir gestão';
    if (step===annualStep) action='Ver mural';
    if (step===annualStep-1) action='Ver insights';
    if (!tour) {
      headline=title; desc=''; hint=entry[2]; selector=entry[3]; action='Retomar roteiro';
      if (ses?.pendenteSelecaoAluno) { hint='Escolha qual aluno deseja acompanhar.'; selector='[data-act=lgEscolherAluno]'; }
      if (path==='login' && !ses && selected==='login') selector='.lg-role.on';
    } else if (branch==='audit') {
      headline='Leitura na escola'; desc='Helena confere a devolutiva publicada e quem já confirmou a leitura.';
      hint='Confira a leitura de Cláudia no 3º bimestre.'; selector='.fech-audit'; action='Voltar à família';
    } else if (step===1) {
      if ($('.done-actions')) {
        headline='Registro salvo'; desc='O registro já aparece no histórico de Lucas. Confira o tempo desta tentativa ou desfaça o registro se precisar.';
        hint='Abra Linha do tempo.'; selector='.done-actions a[href="#/aluno/lucas"]';
      } else if ($('[data-act=marc]')) {
        const reading=$('[data-act=marc][data-m=leitura]');
        hint=$('[data-act=salvar]')?'Selecione um marcador e clique em Salvar.':reading?'Clique em leitura para salvar o registro.':'Escolha um marcador para salvar o registro.';
        selector=$('[data-act=salvar]:enabled')?'[data-act=salvar]':reading?'[data-act=marc][data-m=leitura]':'[data-act=marc]';
      }
    } else if (step===2 && $('#tlFiltros [data-f=apr].on')) {
      hint='Compare as observações e avance para o boletim.';selector='#tlList > :first-child';action='Ver boletim';
    } else if (path==='mural' || path==='portal/mural') {
      selector = $('.post-feed .post-card') ? '.post-feed .post-card:first-child .vis-badge' : '.mural-filters';
      if (!$('.post-feed .post-card')) hint='Experimente outro filtro para encontrar publicações.';
    } else if (path==='portal/fechamento' && $('[data-act=fechSelBim][data-bim="3"][aria-pressed=true]')) {
      if ($('[data-act=fechConfirmarCiencia]')) {
        hint='Leia o parecer do 3º bimestre e clique em Confirmar leitura.';selector='[data-act=fechConfirmarCiencia]';
      } else if ($('.fech-ciencia .banner.ok')) {
        headline='Leitura confirmada';hint='Veja o nome e a data. Depois, abra a gestão.';selector='.fech-ciencia .banner.ok';
      }
    } else if (path==='gestao/risco' && $('#rmObs')) {
      hint='Escreva um encaminhamento fictício e salve a tratativa.';selector='#rmObs';
      if (help && !$('.gd-modal-tip')) $('#rmObs').insertAdjacentHTML('beforebegin','<p class="gd-modal-tip">Exemplo para o ensaio: “Conferir a frequência de Valentina na próxima semana.” Depois, clique em Salvar tratativa.</p>');
    } else if (path==='gestao/risco' && $('[data-act=riscoToggleHist][data-id=valentina]')) {
      headline='Acompanhamento registrado';hint='Abra o histórico para conferir as ações de Valentina.';selector='[data-act=riscoToggleHist][data-id=valentina]';
    }
    let extra = '';
    if (tour && step===2) extra='<button id="gd-summary">Ver resumo</button>';
    if (tour && path==='mural') extra='<button id="gd-compose">Nova postagem</button><button id="gd-feed">Ver publicações</button>';
    if (tour && path==='portal/mural') extra='<button id="gd-compose">Responder em privado</button><button id="gd-feed">Ver publicações</button>';
    if (tour && step===annualStep && !incoming && $('.tal-card')) {
      extra='<button id="gd-talents">Ver talentos</button><button id="gd-pdf">Ir ao PDF</button>';
      if ($('#fechDzFunciona')) {
        extra+='<button id="gd-strategy">Ver estratégias</button><button id="gd-transfer">Preparar entrega</button>';
      } else if (E.fechamento.getDossie('lucas').ciclo_status!=='em_preparacao') {
        extra+='<button id="gd-receive">Abrir como Patrícia</button>';
        hint='Abra como Patrícia para ver o que Lucas leva para o 5º ano.';
        selector='.tal-head';
      }
    }
    if (tour && path==='portal/fechamento' && $('.fech-ciencia .banner.ok')) extra='<button id="gd-check">Ver na escola</button>';
    if (path.startsWith('gestao/aluno/') && $('[data-act=revelar]') && path.endsWith('/fechamento')) {
      selector = '[data-act=revelar]';
      hint = 'Confira os períodos. A abertura do conteúdo restrito fica registrada.';
    }
    if (incoming) {
      const pending = !!$('[data-act=lido]');
      headline='Recebimento de Lucas'; desc='Patrícia recebe a turma no ano seguinte. Veja o que Helena registrou sobre Lucas e as estratégias para a próxima aula.';
      selector=pending ? '[data-act=lido]' : '.banner.ok';
      hint=pending ? 'Leia o dossiê de Lucas e marque como lido.' : 'Recebimento confirmado. Avance ao mural da turma de Helena.';
      action='Ver mural';
      extra='<button id="gd-return">Voltar a Helena</button>';
    }
    const key = [path,step,help,tour,branch,catalogOpen,hint,extra,selector].join('|');
    const changed = lastHint!==key;
    if (changed) {
      menu();
      lastHint=key;
      const buttons = (tour && step ? '<button id="gd-prev" aria-label="Etapa anterior">'+icon('back')+'</button>' : '')+
        '<button id="gd-next">'+action+icon('next')+'</button>';
      box.innerHTML = `<div class="gd-copy" aria-live="polite">
        <div class="gd-over">${tour?'Etapa '+String(step+1).padStart(2,'0')+' de '+steps.length:'Explorar telas'}</div>
        <h2></h2>${desc?'<p>'+desc+'</p>':''}</div>
        <div class="gd-instruction"><div class="gd-cursor">${icon('pointer')}</div><div><strong>${hint}</strong>
        <div class="gd-links"><button id="gd-find">${icon('aim')} Localizar na tela</button>${extra}</div></div></div>
        <div class="gd-controls">${buttons}</div>`;
      box.querySelector('h2').textContent=headline;
      box.scrollTop=0;
    }
    target=selector;
    const found = selector && $('#stage '+selector);
    $('#gd-find').hidden = !found;
    cancelAnimationFrame(frame);
    frame=requestAnimationFrame(() => {
      if (changed) {
        if (tour && !incoming) locate();
        else $('#stage').scrollTop=0;
      } else if (help && tour && found) found.classList.add('gd-point');
    });
    document.title=title+' · Guia e-DUC';
  }
  const original = E.app.render;
  E.app.render = function(opt) {
    const ses=E.auth.sessao(), person=[ses?.user.id,ses?.aluno?.id].join('/');
    const path=pathNow();
    if (lastPerson!==person) {
      E.portal.limpar(); E.mural.limpar(); E.fechamentoUI.limpar();
      E.reg.limpar(); E.pres.limpar();
      lastPerson=person;
    }
    if (lastPath!==path && (lastPath.startsWith('mural') || path.startsWith('mural'))) E.mural.limpar();
    if (lastPath!==path) $('#stage').scrollTop=0;
    lastPath=path;
    original.call(this,opt);
    if (!rendering) update();
  };
  // O filtro da linha do tempo troca apenas a lista, sem chamar app.render.
  document.addEventListener('click', e=>{
    if (e.target.closest('[data-act=filtro]')) update();
  });
  $('#gd-menu').onclick=()=>drawer(true);
  $('#gd-shade').onclick=$('#gd-close').onclick=()=>{drawer(false);$('#gd-menu').focus();};
  $('#gd-who').onclick=()=>openRoute('login',false);
  $('#gd-tour').onclick=()=>jump(step);
  $('#gd-all').onclick=()=>{catalogOpen=true;branch='';tour=false;search.value='';lastHint='';update();};
  $('#gd-help').onclick=()=>{help=!help;update();};
  $('#gd-reset').onclick=()=>{
    if (!confirm('Recomeçar com os dados fictícios originais? As alterações desta demonstração serão descartadas.')) return;
    E.store.reset();
    history.replaceState(null,'','#/login');
    location.reload();
  };
  search.oninput=()=>menu(false);
  list.onclick=e=>{
    const btn=e.target.closest('button');
    if (!btn) return;
    if (btn.dataset.route) openRoute(btn.dataset.route,false);
    else jump(Number(btn.dataset.step));
  };
  box.onclick=e=>{
    const id=e.target.closest('button')?.id;
    if (id==='gd-prev') jump(branch ? step : step-1);
    if (id==='gd-next') jump(step + (tour && branch!=='audit' ? 1 : 0));
    if (id==='gd-receive') {
      openRoute('dossie/lucas',true,'patricia','receive');
      $('.prof-card')?.scrollIntoView({block:'start'});
    }
    if (id==='gd-return') jump(annualStep);
    if (id==='gd-pdf' || id==='gd-compose' || id==='gd-feed') {
      cancelAnimationFrame(frame);
      const family = pathNow()==='portal/mural';
      if (id==='gd-pdf') {
        target='[data-act=fechExportarPdf]';
        box.querySelector('strong').textContent='Se quiser, exporte o PDF escolar. A via da escola contém informações internas.';
      } else if (id==='gd-compose') {
        target=family?'[data-in=muralTexto]':'.scope-box .seg';
        box.querySelector('strong').textContent=family?'Escreva um recado fictício para a equipe de Lucas.':'Escolha a turma ou um aluno. Confira o público antes de publicar.';
      } else {
        target='.mural-filters';
        box.querySelector('strong').textContent='Filtre o mural por público ou tipo de anexo.';
      }
      locate(true);
    }
    if (id==='gd-transfer'||id==='gd-summary') {
      cancelAnimationFrame(frame);
      target=id==='gd-transfer'?'[data-act=fechConsolidarDossie]':'.perfil-resumo';
      box.querySelector('.gd-instruction strong').textContent=id==='gd-transfer'?
        'Revise o texto e clique em Consolidar Dossiê para liberar a leitura por Patrícia.' :
        'Confira o resumo. Na linha do tempo, combine os filtros de ano e dimensão.';
      locate(true);
    }
    if (id==='gd-find') locate(true);
    if (id==='gd-strategy'||id==='gd-talents') {
      target=id==='gd-strategy'?'#fechDzFunciona':$('.tal-item')?'.tal-item':'.tal-head';
      box.querySelector('strong').textContent=id==='gd-strategy'?'Revise o que funciona com Lucas para orientar a próxima professora.':'Confira os insights e valide apenas sugestões sustentadas pelos registros.';
      locate(true);
    }
    if (id==='gd-check') openRoute('aluno/lucas/fechamento',true,'helena','audit');
  };
  $('#gd-explore').onclick=()=>{$('#gd-end').close();$('#gd-all').click();if (innerWidth<=1030) drawer(true);};
  $('#gd-repeat').onclick=()=>{$('#gd-end').close();jump(0);};
  let returnTo='';
  document.addEventListener('click',e=>{
    const opener=e.target.closest('[data-act=riscoAbrirAcao],[data-act=riscoAbrirConfig]');
    if (opener) returnTo='[data-act="'+opener.dataset.act+'"]'+(opener.dataset.id?'[data-id="'+CSS.escape(opener.dataset.id)+'"]':'');
  },true);
  const modalSelector='#stage [role=dialog]:not(dialog)';
  let wasOpen=false;
  new MutationObserver(()=>{
    const dialog=$(modalSelector);
    if (dialog && !dialog.contains(document.activeElement)) {
      dialog.querySelector('#rmObs,button')?.focus({preventScroll:true});
    } else if (wasOpen && !dialog && returnTo) {
      $(returnTo)?.focus({preventScroll:true});
      returnTo='';
    }
    wasOpen=!!dialog;
  }).observe($('#stage'),{childList:true});
  document.addEventListener('keydown',e=>{
    const activeBox=$(modalSelector) || (body.classList.contains('gd-open') && $('#gd-index'));
    if (activeBox && e.key==='Tab') {
      const fields=Array.from(activeBox.querySelectorAll('button,input,textarea,select,a[href]')).filter(el=>!el.disabled && el.getClientRects().length);
      const first=fields[0],last=fields.at(-1);
      if (document.activeElement===(e.shiftKey?first:last)) {
        e.preventDefault();
        (e.shiftKey?last:first)?.focus();
      }
    }
    if (e.key==='Escape') {
      if (body.classList.contains('gd-open')) $('#gd-close').click();
      else $('.r-modal button[data-act=riscoFecharModal],.r-modal button[data-act=riscoFecharConfig]')?.click();
    }
  });
  jump(0);
});
