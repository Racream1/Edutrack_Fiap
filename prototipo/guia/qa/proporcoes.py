"""Ensaio em retrato, paisagem e janelas de apresentação, com Chromium offline."""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

base = Path(__file__).resolve().parents[2]
tamanhos = [(320,568), (360,640), (390,844), (568,320), (667,375), (740,360),
            (768,1024), (844,390), (932,430), (1024,768), (1031,620),
            (1280,720), (1366,768), (1920,1080)]
erros = []


def roteiro(w, h):
    pagina.set_viewport_size(dict(width=w, height=h))
    pagina.goto((base/'Guia-e-DUC.html').as_uri())
    for n in range(12):
        atual = pagina.locator(f'[data-step="{n}"]')
        expect(atual).to_have_attribute('aria-current', 'step')
        expect(pagina.locator('.gd-point')).to_be_in_viewport()
        if n >= 10:
            endereco = 'e-duc.test/#/gestao' + ('/risco' if n==11 else '')
            expect(pagina.locator('.gd-address span')).to_have_text(endereco)
            expect(pagina.locator('#gd-web')).to_be_in_viewport(ratio=0.98)
            antes = pagina.locator('#stage').bounding_box()
            pagina.click('#gd-expand')
            expect(pagina.locator('#gd-helpbox')).to_be_hidden()
            depois = pagina.locator('#stage').bounding_box()
            assert depois['width']*depois['height'] > antes['width']*antes['height'], (w,h,n)
            pagina.click('#gd-expand')
            expect(pagina.locator('#gd-helpbox')).to_be_visible()
            expect(atual).to_have_attribute('aria-current', 'step')
            expect(pagina.locator('.gd-point')).to_be_in_viewport()
        else:
            expect(pagina.locator('#gd-web')).to_be_hidden()
        if w <= 1030:
            pagina.click('#gd-menu')
            expect(atual).to_be_in_viewport(ratio=0.98)
            pagina.keyboard.press('Escape')
            expect(pagina.locator('#gd-menu')).to_be_focused()
        else:
            expect(atual).to_be_in_viewport(ratio=0.98)
        problemas = pagina.evaluate("""() => {
          const q = s => document.querySelector(s), avisos = [];
          const caixa = q('#gd-helpbox'), avancar = q('#gd-next').getBoundingClientRect();
          const corpo = q('.app-body') || q('#stage');
          const area = q('#stage').getBoundingClientRect(), ajuda = caixa.getBoundingClientRect();
          const lateral = innerWidth > 760 || (innerWidth >= 550 && innerHeight <= 500);
          if (lateral && (ajuda.right > area.left+1 || avancar.right > area.left+1))
            avisos.push('orientação fora da coluna esquerda');
          if (!lateral && ajuda.bottom > area.top+1) avisos.push('orientação sobre a tela');
          if (caixa.scrollHeight > caixa.clientHeight+2) avisos.push('rolagem nas instruções');
          if (caixa.scrollWidth > caixa.clientWidth+2) avisos.push('largura das instruções');
          if (corpo.clientHeight < 130) avisos.push('área de conteúdo reduzida');
          if (document.body.scrollWidth > innerWidth+2) avisos.push('largura do documento');
          const centro = document.elementFromPoint(avancar.x+avancar.width/2, avancar.y+avancar.height/2);
          if (!centro?.closest('#gd-next')) avisos.push('avanço encoberto');
          return avisos;
        }""")
        if problemas:
            erros.append((w,h,n+1,problemas))
        pagina.click('#gd-next')
    expect(pagina.locator('#gd-end')).to_be_visible()
    pagina.click('#gd-repeat')


def galeria():
    fotos = pagina.locator('[data-act=muralZoom]')
    foto = fotos.nth(1)
    foto.click()
    fechar = pagina.locator('button[data-act=muralCloseZoom]')
    expect(fechar).to_be_focused()
    expect(fechar).to_be_in_viewport(ratio=1)
    expect(pagina.locator('.lb-box img')).to_be_in_viewport()
    pagina.keyboard.press('Escape')
    expect(foto).to_be_focused()
    foto.click()
    fechar.click()
    expect(foto).to_be_focused()


with sync_playwright() as pw:
    navegador = pw.chromium.launch()
    pagina = navegador.new_page()
    pagina.context.set_offline(True)
    pagina.set_default_timeout(4000)
    pagina.on('pageerror', lambda e: erros.append(str(e)))
    for w, h in tamanhos:
        roteiro(w, h)
        print('Roteiro', w, h, flush=True)
    for w, h in [(320,568), (568,320), (1366,768)]:
        pagina.set_viewport_size(dict(width=w,height=h))
        if w <= 1030:
            pagina.click('#gd-menu')
        pagina.click('#gd-all')
        for rota in ['mural','portal/mural','gestao/mural']:
            if w <= 1030 and not pagina.locator('#gd-index').is_visible():
                pagina.click('#gd-menu')
            pagina.click(f'[data-route="{rota}"]')
            galeria()
        pagina.goto((base/'e-DUC_prototipo.html').as_uri())
        pagina.click('[data-r=prof]')
        pagina.click('[data-act=lgDemo][data-id=helena]')
        pagina.click('.tabbar a[href="#/mural"]')
        galeria()
        pagina.click('#topbar [data-act=sair]')
        pagina.goto((base/'Guia-e-DUC.html').as_uri())
    navegador.close()
    assert not erros, erros
    print('168 etapas e 12 verificações da galeria aprovadas.')
