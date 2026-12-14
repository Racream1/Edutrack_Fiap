"""Capturas reproduzíveis do guia e inspeção dos atalhos em modo offline."""
import base64
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[2]
docs = root.parent / 'docs/revisao-p04'
dest = docs/'evidencias'
dest.mkdir(exist_ok=True, parents=True)
with sync_playwright() as pw:
    browser = pw.chromium.launch()
    p = browser.new_page(viewport=dict(width=1366,height=820))
    p.context.set_offline(True)
    p.goto((root/'Guia-e-DUC.html').as_uri())
    p.wait_for_timeout(350)
    p.screenshot(path=docs/'guia-inicio.png')
    for n, target, name in [(2,'#tlFiltros','filtros'),(4,'.fech-head-card','dossie'),(9,'.fech-ciencia','leitura')]:
        p.click(f'[data-step="{n}"]')
        if n==4:p.click('[data-bim=FINAL]')
        if n==9:p.click('[data-bim="3"]')
        p.wait_for_timeout(500)
        el=p.locator(target).first
        el.scroll_into_view_if_needed()
        box=el.bounding_box()
        padding=9
        p.screenshot(path=dest/(name+'.png'),clip=dict(x=box['x']-padding,y=box['y']-padding,
            width=box['width']+padding*2,height=box['height']+padding*2))
    for step, name in [(5,'insights'),(6,'mural-turma'),(7,'mural-familia'),(10,'gestao-painel'),(11,'gestao-acompanhamento')]:
        p.click(f'[data-step="{step}"]')
        p.wait_for_timeout(320)
        p.screenshot(path=dest/(name+'.png'))
    p.click('#gd-all')
    routes=p.locator('[data-route]').evaluate_all('es=>es.map(e=>e.dataset.route)')
    contact=browser.new_page(viewport=dict(width=1000,height=800))
    contact.context.set_offline(True)
    html=''
    for i,r in enumerate(routes):
        p.click('[data-route="'+r+'"]')
        p.wait_for_timeout(150)
        if r=='presenca':
            p.locator('.phone').screenshot(path=dest/'hoje.png')
        box=p.locator('#stage').bounding_box()
        if p.locator('#stage .phone').count():box=p.locator('#stage .phone').first.bounding_box()
        pic=p.screenshot(clip=box)
        html+=f'<div>{r}<img style="width:100%;display:block" src="data:image/png;base64,{base64.b64encode(pic).decode()}"></div>'
        if i%12==11 or i==len(routes)-1:
            contact.set_content('<body style="font:13px Arial;display:grid;gap:6px;grid-template-columns:repeat(4,1fr);align-items:start">'+html)
            contact.screenshot(path=dest/f'telas-{i//12+1}.png',full_page=True)
            html=''
    for route,selector,name in [
        ('notas','.gb-row','diario'), ('aluno/lucas','.perfil-resumo','perfil'),
        ('mural','.post-doc','anexos')]:
        p.click('[data-route="'+route+'"]')
        p.set_viewport_size(dict(width=360,height=780))
        p.locator(selector).first.evaluate("el=>el.scrollIntoView({block:'center'})")
        p.wait_for_timeout(240)
        p.screenshot(path=dest/(name+'.png'))
        p.set_viewport_size(dict(width=1366,height=820))
    p.click('#gd-tour')
    p.click('[data-step="4"]')
    p.click('[data-bim=FINAL]')
    p.click('#gd-transfer')
    p.click('[data-act=fechConsolidarDossie]')
    p.click('#gd-receive')
    p.wait_for_timeout(300)
    p.screenshot(path=dest/'entrega.png')
    p.set_viewport_size(dict(width=360,height=780))
    p.click('#gd-menu')
    p.click('#gd-all')
    p.click('[data-route=presenca]')
    p.wait_for_timeout(300)
    p.screenshot(path=dest/'chamada-celular.png')
    p.set_viewport_size(dict(width=568,height=320))
    p.click('#gd-menu')
    p.click('#gd-tour')
    p.click('#gd-menu')
    p.click('[data-step="5"]')
    p.wait_for_timeout(200)
    p.screenshot(path=dest/'guia-paisagem.png')
    browser.close()
