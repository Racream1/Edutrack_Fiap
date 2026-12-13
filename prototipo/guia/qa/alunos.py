"""Percurso pelos alunos das turmas com dados individuais na versão comum."""
from pathlib import Path
from playwright.sync_api import sync_playwright

base = Path(__file__).resolve().parents[2]
errors = []
with sync_playwright() as pw:
    browser = pw.chromium.launch()
    for prof in ['helena','patricia']:
        page = browser.new_page(viewport=dict(width=360,height=800), reduced_motion="reduce")
        page.context.set_offline(True)
        page.set_default_timeout(3200)
        page.on('pageerror', lambda e:errors.append(str(e)))
        page.goto((base/'e-DUC_prototipo.html').as_uri())
        page.locator('[data-act=lgDemo][data-id='+prof+']').click()
        page.wait_for_selector('#alist .arow-main')
        students=page.locator('#alist .arow-main').evaluate_all('es=>es.map(e=>e.hash.split("/").pop())')
        assert len(set(students))==24,students
        def check(selector):
            page.locator(selector).first.wait_for(state='attached')
            problems=page.evaluate("""() => {
              const a=document.querySelector('.app-body');
              const errors=[];
              if(a.scrollWidth>a.clientWidth+1 || document.body.scrollWidth>innerWidth+1)errors.push('largura');
              for (let el of a.querySelectorAll('.subtabs a,#tlFiltros button,.fech-kpis div,.fech-head-card button,.fech-ciencia button,.arow-txt small')){
                if(el.scrollWidth>el.clientWidth+1)errors.push(el.innerText.slice(0,32));
              }
              if(/\\b(?:NaN|undefined|trimestre)\\b/i.test(a.innerText))errors.push('valor inválido');
              return errors;
            }""")
            if problems:errors.append((page.url.split('#')[-1],problems))
        check('#alist')
        for sid in students:
            page.locator('#alist [href="#/aluno/'+sid+'"]').click()
            check('#tlFiltros')
            page.locator('.subtabs [href$="/notas"]').click()
            check('.subtabs [href$="/notas"].on')
            page.locator('.subtabs [href$="/fechamento"]').click()
            for bim in (1,2,3,4,'FINAL'):
                btn=f'[data-act=fechSelBim][data-bim="{bim}"]'
                page.locator(btn).click()
                check(btn+'[aria-pressed=true]')
            page.locator('.subtabs [href^="#/mural/"]').click()
            check('[data-act=muralPublicar]')
            page.locator('.tabbar [href="#/turma"]').click()
            check('#alist')
        print(prof,len(students),'alunos, quatro abas e cinco períodos',flush=True)
        page.context.close()
    browser.close()
assert not errors,(len(errors),errors[:6])
