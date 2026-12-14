"""QA offline, com ações do usuário em sessões novas. Não usa dados do navegador pessoal."""
from pathlib import Path
import re, sys
from playwright.sync_api import sync_playwright

base = Path(__file__).resolve().parents[2]
out = base.parent / 'docs/revisao-p04/evidencias'
out.mkdir(exist_ok=True, parents=True)
guide = (base/'Guia-e-DUC.html').as_uri()
original = (base/'e-DUC_prototipo.html').as_uri()
results, errors, events, details = [], [], set(), []
cases = []
def case(fun):
    cases.append(fun)
    return fun

def wait():
    p.wait_for_timeout(49)

def button(a):
    return '[data-act="'+a+'"]'

def loc(s):
    return p.locator(button(s) if s.isalnum() and not s.startswith('input') else s).first

def click(s):
    details.append(s)
    loc(s).click()
    wait()

def fill(s,v):
    details.append(s)
    loc(s).fill(v)

def many(*args):
    for a in args: click(a)

def each(a):
    n=p.locator(button(a)+':visible').count()
    assert n,a
    for i in range(n):
        details.append(f'{a} {i+1}/{n}')
        p.locator(button(a)+':visible').nth(i).click()
        wait()

def select(s,index):
    details.append(s)
    loc(s).select_option(index=index)
    wait()

def stage():
    return p.locator('#stage').inner_text()

def route(name):
    if not p.locator('#gd-all:visible').count(): click('#gd-menu')
    if loc('#gd-all').get_attribute('aria-pressed')!='true': click('#gd-all')
    click('[data-route="'+name+'"]')

def period(i):
    click(f'[data-act=fechSelBim][data-bim="{i}"]')

def enter(role,person):
    many('#gd-who','[data-r='+role+']','[data-act=lgDemo][data-id='+person+']')

def student(name):
    click('[data-act=lgEscolherAluno][data-id='+name+']')

def snap(name, s=None):
    wait()
    (p.locator(s).first if s else p).screenshot(path=str(out/(name+'.png')))

def check(condition,note):
    if not condition: raise AssertionError(note)

@case
def guia():
    assert p.locator('[data-step]').count()==12
    for i in range(12):
        click('[data-step="'+str(i)+'"]')
        check(loc('#gd-crumb').inner_text().strip(),'Título vazio')
        many('#gd-help','#gd-help','#gd-find')
        if i: click('#gd-prev')
    many('[data-step="11"]','#gd-next','#gd-explore')
    fill('#gd-search input','zzzz')
    check('Nenhuma' in loc('#gd-list').inner_text(),'Busca vazia')
    fill('#gd-search input','frequencia')
    many('[data-route="portal/frequencia"]','#gd-tour')
    p.once('dialog',lambda d:d.dismiss())
    click('#gd-reset')
    check('gestao/risco' in p.url,'Cancelar reinício mudou a tela')

@case
def login():
    click('#gd-who')
    fill('[data-in=lgIdent]','conta-inexistente')
    fill('[data-in=lgSenha]','0000')
    many('lgToggleSenha','lgToggleSenha','[data-chg=lgLembrar]','lgEntrar')
    check('login' in p.url,'Login inválido entrou')
    fill('[data-in=lgIdent]','helena')
    fill('[data-in=lgSenha]','1234')
    click('lgEntrar')
    check('/turma' in p.url,'Login manual')
    for role,who in [('prof','patricia'),('gestao','silvia'),('gestao','marta'),('aluno','resp_ricardo'),('aluno','resp_debora'),('aluno','resp_claudia')]:
        enter(role,who)
        check(p.evaluate("EDUC.auth.sessao().user.id")==who,who)
    click('lgCancelarEscolha')
    check('login' in p.url,'Cancelar escolha')

@case
def regente():
    enter('prof','patricia')
    check('4º ano A' in stage(),'turma A')
    click('.arow-add[data-id=mariana]')
    many('[data-k=apr]','[data-m=leitura]')
    check(p.evaluate("EDUC.q.regsAluno('mariana').some(r=>r.autora==='patricia' && r.id.startsWith('n'))"),'autoria')
    click('.tabbar a[href="#/notas"]')
    click('[data-p="4"]')
    fill('[data-in=gbVal][data-id=mariana][data-f=prova]','8')
    click('gbSalvar')
    check(p.evaluate("EDUC.store.state.grades.some(x=>x.aluno_id==='mariana'&&x.teacher_id==='patricia'&&x.prova===8)"),'autoria de nota')
    click('.tabbar a[href="#/presenca"]')
    click('[data-id=mariana][data-s=F]')
    click('salvarPres')
    check(p.evaluate("EDUC.q.resumoPresencaAluno('mariana').dias===1 && EDUC.q.resumoPresencaAluno('lucas').dias===11"),'mistura de chamadas')

@case
def registro():
    route('turma')
    many('soSem','[data-act=filtroTurma][data-f=todos]')
    fill('[data-in=busca]','Lucas')
    click('.arow-add[data-id=lucas]')
    click('trocarAluno')
    click('.atile[data-id=lucas]')
    for k in ['com','sau','fam','soc','apr']:
        click('[data-act=dim][data-k='+k+']')
        if k!='apr': click('voltarDim')
    many('detalhe','[data-m=leitura]','ditado')
    p.wait_for_timeout(1800)
    fill('[data-in=nota]','Texto de teste do roteiro')
    many('salvar','maisUm','dim','marc','desfazer')
    route('registrar')
    many('.atile[data-id=lucas]','dim','marc','outro')
    check('registrar' in p.url,'Registrar outro')
    route('aluno/lucas')
    each('filtro')
    fill('[data-in=profRespTxt]','Retorno fictício de teste')
    click('profRespEnviar')
    check('Retorno fictício' in stage(),'retorno não encontrado')

@case
def chamada_lote():
    route('presenca')
    check(not p.locator('.pres-sum #presList').count(),'lista dentro do resumo')
    calendar='.pres-dates summary'
    check('Hoje' in loc(calendar).inner_text() and not loc('presDia').is_visible(),'data de hoje')
    click(calendar)
    days=p.locator(button('presDia')).evaluate_all('es=>es.map(e=>e.dataset.d)')
    for d in days[1:]:
        click('[data-act=presDia][data-d="'+d+'"]')
        check(p.url.endswith(d),'dia incorreto')
        click(calendar)
    click('[data-act=presDia][data-d="'+days[0]+'"]')
    click(calendar)
    fill('[data-chg=presPick]','2026-12-01')
    wait()
    click('.pres-return')
    check(p.evaluate("EDUC.SEED.HOJE===new Date().toLocaleDateString('sv-SE')"),'relógio local')
    check('Hoje' in loc(calendar).inner_text(),'voltar para hoje')
    click('[data-act=setPres][data-s=F]')
    click('todosP')
    fill('[data-in=presBusca]','Lucas')
    for s in 'AJPF':click('[data-act=setPres][data-id=lucas][data-s='+s+']')
    click('presSug')
    fill('[data-in=presObs]','Ausência de teste')
    many('[data-act=presFiltro][data-f=exc]','salvarPres')
    route('lote')
    each('ativ')
    each('loteDim')
    each('loteMarc')
    each('excMarc')
    many('toggleExc','toggleExc','toggleExc')
    check('23 registros' in stage(),'ausente perdido no lote')
    click('salvarLote')
    check(not p.evaluate("EDUC.q.regsAluno('lucas').some(x=>x.id.startsWith('n') && x.origem==='lote')"),'ausente recebeu participação')
    click('novoLote')

@case
def notas():
    route('notas')
    for i in range(loc('#gbDisc').locator('option').count()): select('#gbDisc',i)
    select('#gbDisc',0)
    each('gbPeriodo')
    each('gbModo')
    click('[data-p="3"]')
    before=p.evaluate('JSON.stringify(EDUC.store.state.grades)')
    many('[data-m=consolidada]','gbSalvar','[data-m=parcial]','gbSalvar')
    check(p.evaluate('JSON.stringify(EDUC.store.state.grades)')==before,'perda de notas')
    fill('[data-in=gbBusca]','Lucas')
    fill('[data-in=gbVal][data-f=prova]','11')
    click('gbSalvar')
    check(p.evaluate('JSON.stringify(EDUC.store.state.grades)')==before,'nota inválida aceita')
    click('gbResetar')
    for field,value in [('prova','9'),('trabalho','8'),('participacao','7')]:
        fill('[data-f='+field+']',value)
    click('gbSalvar')
    check(p.evaluate('JSON.stringify(EDUC.store.state.grades)')!=before,'nota válida não salva')
    route('aluno/lucas/notas')
    many('bolToggleParciais','bolToggleParciais')

@case
def revisao_fechamento():
    route('aluno/lucas/fechamento')
    for i in [1,2,3,4,'FINAL']:
        period(i)
        check('trimestre' not in stage().lower(),'mistura de períodos')
    period(1)
    click('fechReabrir')
    fill('#fechSintTxt','Revisão pedagógica de exemplo')
    fill('#fechObsTxt','Teste de observação')
    fill('#fechDevTxt','Devolutiva revisada')
    click('fechSalvarRascunho')
    click('fechPublicar')
    route('portal/fechamento')
    period(1)
    check('Devolutiva revisada' in stage() and loc('fechConfirmarCiencia').count()==1,'nova ciência ausente')
    click('fechConfirmarCiencia')
    route('aluno/lucas/fechamento')
    period(1)
    check('1 de 3' in stage(),'a confirmação não chegou à escola')
    period(4)
    fill('#fechSintTxt','Parecer temporário')
    click('fechSalvarRascunho')
    click('fechResetSint')
    if loc('fechGerarDev').count(): click('fechGerarDev')
    fill('#fechDevTxt','Texto transitório')
    click('fechResetDev')
    click('fechCopiar')
    click('fechPublicar')
    first=p.evaluate("EDUC.fechamento.get('lucas','4').sintese")
    route('turma')
    many('.arow-add[data-id=lucas]','dim','marc')
    check(first and first==p.evaluate("EDUC.fechamento.get('lucas','4').sintese"),'publicação mutável')

@case
def talentos():
    route('aluno/lucas/fechamento')
    period('FINAL')
    check(p.locator('[data-act=talToggle][aria-pressed=true]').count()==0,'validação automática')
    many('talToggle','talReanalisar')
    check(p.locator('[data-act=talToggle][aria-pressed=true]').count()==1,'reanálise desfez revisão')
    many('talAbrirEdicao','talCancelarEdicao','talAbrirEdicao')
    fill('#talEdTit','Talento revisado')
    fill('#talEdCat','Expressão')
    fill('#talEdJust','Observação editada')
    click('talSalvarEdicao')
    check('Talento revisado' in stage(),'edição')
    many('talAbrirAdd','talCancelarAdd','talAbrirAdd','talConfirmarAdd')
    fill('#talNewTit','Organização')
    fill('#talNewCat','Habilidade')
    fill('#talNewJust','Organizou os materiais durante a leitura.')
    click('talConfirmarAdd')
    check('Organizou os materiais' in stage(),'inclusão')
    old=loc('talRemover').get_attribute('data-id')
    many('talRemover','talReanalisar','talReanalisar')
    check(not p.locator('[data-act=talToggle][data-id="'+old+'"]').count(),'talento excluído reapareceu')
    click('fechPublicar')
    route('portal/fechamento')
    period('FINAL')
    with p.expect_download() as dl: click('fechExportarPdf')
    check(dl.value.path().read_bytes().startswith(b'%PDF'),'PDF familiar inválido')

@case
def transicao():
    route('aluno/lucas/fechamento')
    period('FINAL')
    many('.fech-period summary','.fech-period summary')
    for field in ['Resumo','Funciona','Atencoes','Pendencias','Saude']:
        fill('#fechDz'+field,'Exemplo fictício '+field)
    many('fechSalvarDossie','fechConsolidarDossie')
    check('Exemplo fictício Funciona' in stage(),'dossiê')
    check(not loc('fechReceberDossie').count(),'autor confirma o próprio dossiê')
    route('gestao/aluno/lucas/fechamento')
    click('revelar')
    period('FINAL')
    check(not loc('fechReceberDossie').count(),'gestão é destinatária')
    enter('prof','patricia')
    p.goto(guide+'#/passagem/2027')
    many('a[href="#/dossie/lucas"]','a[href="#/aluno/lucas"]','.subtabs [href$="/fechamento"]')
    period('FINAL')
    click('fechReceberDossie')
    check(p.evaluate("EDUC.fechamento.getDossie('lucas').recebido_por.includes('Patrícia')"),'docente não confirmou')
    route('aluno/lucas/fechamento')
    period('FINAL')
    click('fechReabrirDossie')
    check(loc('#fechDzFunciona').input_value()=='Exemplo fictício Funciona','reabertura')

@case
def passagem_anterior():
    route('passagem')
    many('.phone a[href="#/passagem/preparar"]','.phone a[href="#/passagem/preparar/lucas"]')
    if loc('editarDz').count():click('editarDz')
    fill('[data-in=dz]','Exemplo de passagem')
    many('prontoDz','editarDz')
    route('passagem/2027')
    many('a[href="#/dossie/mariana"]','lido')
    check('como lido' in stage(),'leitura')

@case
def tempos():
    route('teste')
    fill('[data-in=part]','Participante de teste')
    click('a[href="#/registrar"]')
    many('.atile[data-id=lucas]','dim','marc')
    route('teste')
    with p.expect_download() as dl: click('csv')
    check(dl.value.path().stat().st_size>50,'CSV vazio')
    click('zerar')

@case
def original_local():
    p.goto(original)
    click('[data-act=lgDemo][data-id=helena]')
    p.goto(original+'#/aluno/mariana')
    wait()
    check(not loc('.arow-add[data-id=mariana]').count() and not loc('[data-act=startFlow][data-id=mariana]').count(),'edição de outra turma')
    p.goto(original+'#/registrar/mariana')
    wait()
    check(p.url.endswith('#/turma'),'registro em outra turma')
    many('#topbar [data-act=sair]','[data-act=lgDemo][data-id=helena]','#topbar [data-act=restaurar]')

@case
def familia():
    enter('aluno','resp_claudia')
    student('lucas')
    many('.pid-more summary','.pid-more summary')
    many('[data-act=portalSelAluno][data-id=mariana]','[data-act=portalSelAluno][data-id=lucas]')
    fill('[data-in=homeMsg]','Mensagem simulada de Cláudia')
    click('enviarHome')
    route('portal/chat')
    check('Mensagem simulada' in stage(),'mensagem ausente')
    click('confirmarLeitura')
    each('chatFiltro')
    many('[data-t=mensagem]','[data-t=justificativa]')
    fill('[data-chg=compData]','2026-12-01')
    fill('[data-in=compTxt]','Justificativa fictícia')
    click('enviarChat')
    route('portal/frequencia')
    click('[data-act=portalSelAluno][data-id=mariana]')
    click('irJustificar')
    check('chat' in p.url,'atalho')
    route('portal/notas')
    click('bolConfirmarCiencia')
    click('portalTrocarResp')
    check('login' in p.url,'troca de conta')

@case
def rascunhos():
    route('portal/chat')
    fill('#compTxt','Consulta sobre a atividade')
    click('[data-t=justificativa]')
    check(not loc('#compTxt').input_value(),'mensagem no campo de justificativa')
    fill('#compData','2026-12-01')
    fill('#compTxt','Exemplo de ausência')
    fill('#compData','2026-12-02')
    check(not loc('#compTxt').input_value(),'justificativa de outra data')
    fill('#compData','2026-12-01')
    check(loc('#compTxt').input_value()=='Exemplo de ausência','perdeu a justificativa')
    click('[data-t=mensagem]')
    check(loc('#compTxt').input_value()=='Consulta sobre a atividade','perdeu a mensagem')
    route('registrar')
    many('.atile[data-id=lucas]','[data-k=apr]','detalhe','ditado')
    many('trocarAluno','.atile:not([data-id=lucas])','[data-k=apr]','detalhe')
    p.wait_for_timeout(1200)
    check(not loc('#rfNota').input_value(),'ditado de outro aluno')

@case
def mural():
    route('mural')
    each('muralFiltroScope')
    click('[data-act=muralFiltroScope][data-v=todos]')
    each('muralFiltroMedia')
    click('muralFiltroMedia')
    select('[data-chg=muralFiltroAluno]',1)
    select('[data-chg=muralFiltroAluno]',0)
    many('muralZoom','[data-act=muralStop] img','button[data-act=muralCloseZoom]')
    many('[data-scope=STUDENT_SPECIFIC]','[data-scope=ALL]','[data-scope=STUDENT_SPECIFIC]')
    loc('[data-chg=muralAlvo]').select_option('lucas')
    loc('[data-kind=image]').set_input_files(base/'media/logo.png')
    click('muralRmAnexo')
    loc('[data-kind=document]').set_input_files(dict(name='teste.txt',mimeType='text/plain',buffer=b'Exemplo'))
    wait()
    fill('[data-in=muralTexto]','Teste reservado de Lucas')
    click('muralPublicar')
    route('portal/mural')
    check('Teste reservado de Lucas' in stage(),'post não encontrado')
    fill('[data-in=muralTexto]','Retorno particular')
    click('muralPublicar')
    click('[data-act=portalSelAluno][data-id=mariana]')
    check('reservado de Lucas' not in stage() and 'Retorno particular' not in stage(),'post vazou')
    route('gestao/mural')
    check('Retorno particular' in stage(),'retorno ausente')

@case
def painel():
    route('gestao')
    many('.tbl-details summary','.tbl-details summary')
    click('[data-href="#/gestao/turma/4B"]')
    click('[data-href="#/gestao/aluno/lucas"]')
    each('filtro')
    click('filtro')
    check('amendoim' not in stage().lower(),'alergia em texto aberto')
    click('revelar')
    check('amendoim' in stage().lower(),'revelação ausente')
    route('gestao/lgpd')
    check('Lucas Ferreira' in stage(),'log ausente')
    route('turma')
    route('gestao/aluno/lucas')
    check('amendoim' not in stage().lower(),'revelação persistente')
    route('gestao/notas')
    each('gSetTurma')
    each('gSetMedia')
    many('gToggleSubj','gToggleSubj')
    each('gPickSubj')

@case
def risco():
    route('gestao/risco')
    each('riscoFiltro')
    click('[data-act=riscoFiltro][data-v=alertas]')
    select('[data-chg=riscoTurma]',1)
    select('[data-chg=riscoTurma]',0)
    fill('[data-in=riscoBusca]','Valentina')
    click('riscoAbrirConfig')
    fill('#rcSilDias','5')
    many('riscoSalvarConfig','riscoAbrirConfig','riscoResetConfig','button[data-act=riscoFecharConfig]')
    check(p.evaluate('EDUC.risco.getConfig().diasSilenciamentoPadrao===5'),'cancelar alterou parâmetros')
    many('riscoAbrirAcao','button[data-act=riscoFecharModal]','riscoAbrirAcao')
    click('riscoPickResp')
    select('#rmTipo',1)
    fill('[data-chg=riscoAcaoData]','2026-12-02')
    fill('[data-in=riscoAcaoAtendido]','Contato de teste')
    fill('#rmObs','Acompanhamento simulado')
    click('[data-chg=riscoAcaoSil]')
    if loc('[data-chg=riscoAcaoSil]').is_checked():click('[data-chg=riscoAcaoSil]')
    many('riscoSalvarAcao','riscoToggleHist','riscoSilenciar','[data-v=silenciados]','riscoReativar')


@case
def conversao():
    route('notas')
    click('[data-act=gbPeriodo][data-p="3"]')
    grade="""() => EDUC.store.state.grades.find(g=>g.aluno_id==='lucas' && g.period===3 &&
             g.subject_id===document.querySelector('#gbDisc').value)"""
    before=p.evaluate(grade)
    check(before['prova']==8.1,'exemplo de Lucas')
    click('[data-m=consolidada]')
    field='[data-in=gbVal][data-id=lucas]'
    fill(field,'8,2')
    click('gbSalvar')
    check(p.evaluate(grade)==before,'redigitar a média perdeu as parciais')
    fill(field,'8,9')
    click('[data-m=parcial]')
    check(loc(field).input_value()=='8,9','perdeu o rascunho')
    seen=[]
    for accept in [False,True]:
        def answer(d):
            seen.append(d.message)
            d.accept() if accept else d.dismiss()
        p.once('dialog',answer)
        click('gbSalvar')
        if not accept:check(p.evaluate(grade)==before,'cancelamento alterou notas')
    check(len(seen)==2 and p.evaluate(grade)['nota_consolidada']==8.9,'conversão')
    fill(field,'')
    p.once('dialog',lambda d:d.dismiss())
    click('gbSalvar')
    check(p.evaluate(grade)['nota_consolidada']==8.9,'exclusão indevida')

@case
def autoria():
    enter('prof','patricia')
    click('#alist a[href="#/aluno/mariana"]')
    check('4º ano A' in loc('.prof-card').inner_text(),'perfil com turma incorreta')
    click('.tabbar a[href="#/mural"]')
    check('Patrícia' in loc('.sig-preview').inner_text(),'assinatura do mural')
    fill('[data-in=muralTexto]','Atividade simulada')
    click('muralPublicar')
    log=p.evaluate('EDUC.store.state.acessos[0]')
    check('4º ano A' in log['alvo'] and 'Patrícia' in log['quem'],'mural de Patrícia')
    enter('gestao','silvia')
    click('.g-tabs [href="#/gestao/notas"]')
    for m in ['5','6','6.5','7']:
        click('[data-act=gSetMedia][data-v="'+m+'"]')
        check(p.evaluate("EDUC.store.state.acessos[0].quem.includes('Sílvia')"),'média por outra pessoa')
        check(p.evaluate("""()=>['4A','4B'].flatMap(t=>EDUC.q.alunosTurma(t)).every(a=>
          EDUC.risco.avaliarAluno(a.id).metricas.disciplinasAbaixoMedia===EDUC.notas.boletimAluno(a.id).disciplinasAbaixo)"""),'média divergente')
    click('gToggleSubj')
    check(p.evaluate("EDUC.store.state.acessos[0].quem.includes('Sílvia')"),'disciplina por outra pessoa')
    many('.g-tabs a[href="#/gestao/risco"]','riscoAbrirConfig','riscoSalvarConfig')
    check(p.evaluate("EDUC.store.state.acessos[0].quem.includes('Sílvia')"),'autoria dos parâmetros')

@case
def ciclo():
    route('aluno/lucas')
    each('perfilAno')
    click('[data-act=perfilAno][data-ano="2025"]')
    click('[data-act=filtro][data-f=apr]')
    check('2025' in loc('#tlList').inner_text() and '2024' not in loc('#tlList').inner_text(),'ano')
    click('perfilFinal')
    check(loc('[data-bim=FINAL]').get_attribute('aria-pressed')=='true','atalho')
    click('talToggle')
    route('aluno/lucas')
    check('Nenhuma competência' not in loc('.perfil-resumo').inner_text(),'resumo não atualizou')
    many('#gd-tour','[data-step="2"]','#gd-summary','[data-step="4"]')
    period('FINAL')
    many('#gd-talents','#gd-strategy','#gd-transfer')
    fill('#fechDzFunciona','Estratégia fictícia de leitura em dupla')
    many('fechConsolidarDossie','#gd-receive')
    check('Estratégia fictícia' in stage() and 'Patrícia' in loc('#gd-who').inner_text(),'troca de regente')
    check(loc('#gd-tour').get_attribute('aria-pressed')=='true','índice saiu do roteiro')
    many('lido','#gd-next')
    check(p.url.endswith('#/mural'),'mural da turma')
    click('#gd-compose')
    fill('[data-in=muralTexto]','Aviso fictício do 4º B')
    many('muralPublicar','#gd-feed','#gd-next')
    check(p.url.endswith('#/portal/mural') and 'Aviso fictício do 4º B' in stage(),'post ausente na família')
    many('#gd-compose','#gd-feed','#gd-next')
    check(p.url.endswith('#/portal'),'retorno à família')

@case
def mariana():
    route('gestao')
    many('[data-href="#/gestao/turma/4A"]','[data-href="#/gestao/aluno/mariana"]','revelar','.wide-subtabs a[href$="/fechamento"]')
    period('FINAL')
    click('fechReabrirDossie')
    fill('#fechDzResumo','Resumo de Mariana de exemplo')
    click('fechConsolidarDossie')
    route('dossie/mariana')
    check('Resumo de Mariana de exemplo' in stage(),'versão antiga do dossiê')
    click('lido')
    check(p.evaluate("EDUC.fechamento.getDossie('mariana').recebido_por.includes('Helena')"),'leitura de Mariana')

with sync_playwright() as engine:
    browser=engine.chromium.launch()
    for fn in cases:
        if sys.argv[1:] and fn.__name__ not in sys.argv[1:]: continue
        details.clear()
        p=browser.new_page(viewport=dict(width=1366,height=820))
        p.context.set_offline(True)
        p.set_default_timeout(2200)
        p.on('pageerror',lambda e:errors.append((fn.__name__,str(e))))
        if fn not in (guia,conversao):p.on('dialog',lambda d:d.accept())
        p.add_init_script("""window.traces=[]; for(const [event,key] of [['click','act'],['input','in'],['change','chg']]) document.addEventListener(event,e=>{let a=e.target.closest('[data-'+key+']');if(a) traces.push(a.dataset[key])},true)""")
        p.goto(guide)
        wait()
        try:
            fn()
            results.append((fn.__name__,len(details)))
            print('OK',fn.__name__,len(details),flush=True)
        except Exception as ex:
            import traceback
            err=f"{fn.__name__} {details[-2:]} {traceback.extract_tb(ex.__traceback__)[1].line} {str(ex)[:160]}"
            print('FALHA',err,flush=True)
            errors.append(err)
        events.update(p.evaluate('window.traces||[]'))
        p.context.close()
    browser.close()
source='\n'.join(q.read_text(encoding='utf-8') for q in (base/'js').glob('*.js'))
all_events=set(re.findall(r'data-(?:act|chg|in)="(\w+)"',source))
print(len(events & all_events),'de',len(all_events),'eventos declarados literalmente. Sem registro:',sorted(all_events-events))
for e in errors:
    if isinstance(e,tuple):print(e)
if errors:sys.exit(1)
if not sys.argv[1:]:
    print('Total de etapas instrumentadas:',sum(n for _,n in results))
    assert not (all_events-events)-{'plEmail','plPin','portalEntrarForm','portalEntrarRapido'}
