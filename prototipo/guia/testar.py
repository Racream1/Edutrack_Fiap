"""Testes locais do guia. Executar com Python e Playwright Chromium."""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

url = (Path(__file__).resolve().parent.parent / 'Guia-e-DUC.html').as_uri()
erros = []


def clique(seletor):
    pagina.locator(seletor).first.click()


def destaque(esperado):
    el = pagina.locator('.gd-point')
    expect(el).to_have_count(1)
    expect(pagina.locator('#gd-helpbox')).to_contain_text(esperado)
    expect(el).to_be_in_viewport()
    el.click()


def percurso(largura):
    pagina.set_viewport_size(dict(width=largura, height=800))
    pagina.goto(url)
    destaque('Lucas Ferreira')
    destaque('Aprendizagem')
    destaque('leitura')
    destaque('Linha do tempo')
    destaque('Filtre')
    expect(pagina.locator('#gd-next')).to_have_text('Ver boletim')
    clique('#gd-next')
    destaque('aba Fechamento')
    destaque('Selecione Fechamento Final')
    with pagina.expect_download() as pdf:
        destaque('exporte')
    assert pdf.value.path().read_bytes().startswith(b'%PDF')
    clique('#gd-next')
    destaque('menu inferior')
    destaque('Confirmar leitura')
    expect(pagina.locator('.fech-ciencia')).to_contain_text('Ciente do 3º')
    clique('#gd-next')
    destaque('painel de risco')
    destaque('Valentina')
    pagina.locator('#rmObs').fill('Ação simulada de acompanhamento.')
    clique('[data-act=riscoSalvarAcao]')
    expect(pagina.locator('#stage')).to_contain_text('Ação simulada de acompanhamento.')
    destaque('histórico')
    clique('#gd-next')
    expect(pagina.locator('#gd-end')).to_be_visible()
    clique('#gd-repeat')
    expect(pagina.locator('#gd-crumb')).to_contain_text('Minha turma')
    if largura <= 1030:
        clique('#gd-menu')
    pagina.once('dialog',lambda d: d.accept())
    with pagina.expect_navigation():
        clique('#gd-reset')
    expect(pagina.locator('#gd-crumb')).to_contain_text('Minha turma')
    print('Roteiro, PDF e reinício', largura)


def indice():
    clique('#gd-all')
    busca = pagina.locator('#gd-search input')
    busca.fill('frequencia')
    expect(pagina.locator('#gd-list button')).to_have_count(1)
    busca.fill('')
    destinos = pagina.locator('[data-route]').evaluate_all('es=>es.map(e=>e.dataset.route)')
    assert len(destinos)==33
    larguras = [360,390,768,1040,1366]
    for rota in destinos:
        clique('[data-route="'+rota+'"]')
        esperado = 'login' if rota=='portal/login' else rota
        assert pagina.url.endswith('#/'+esperado), rota
        assert len(pagina.locator('#stage').inner_text())>100, rota
        for largura in larguras:
            pagina.set_viewport_size({'width':largura,'height':800})
            excesso = pagina.evaluate("""() => {
              const area = document.querySelector('#stage');
              const tela = area.querySelector('.app-body') || area;
              return Math.max(tela.scrollWidth-tela.clientWidth,area.scrollWidth-area.clientWidth,
                              document.body.scrollWidth-innerWidth);
            }""")
            if excesso>1:
                erros.append((rota,largura,excesso))
    print(len(destinos),'atalhos em',larguras)


def regressoes():
    def tela(nome):
        clique('[data-route="'+nome+'"]')
    tela('mural/lucas')
    pagina.fill('textarea','Exemplo reservado')
    clique('.tabbar a[href="#/mural"]')
    expect(pagina.locator('textarea')).to_have_value('')
    clique('[data-scope=STUDENT_SPECIFIC]')
    expect(pagina.locator('.mural-sel').first).to_be_visible()
    pagina.wait_for_function("document.querySelector('video')?.readyState >= 1")
    tela('portal/chat')
    pagina.fill('textarea','Exemplo do chat')
    tela('portal/mural')
    pagina.fill('textarea','Exemplo do mural')
    clique('#gd-who')
    clique('[data-r=aluno]')
    clique('[data-id=resp_debora]')
    for dest in ['portal/chat','portal/mural']:
        clique('.tabbar a[href="#/'+dest+'"]')
        expect(pagina.locator('textarea').first).to_have_value('')
    tela('notas')
    clique('[data-act=gbPeriodo][data-p="3"]')
    estado = 'JSON.stringify(EDUC.store.state.grades)'
    antes=pagina.evaluate(estado)
    for modo in ['consolidada','parcial','consolidada']:
        clique('[data-m='+modo+']')
        clique('[data-act=gbSalvar]')
        assert pagina.evaluate(estado)==antes
    tela('gestao/risco')
    campo=pagina.locator('[data-in=riscoBusca]')
    campo.press_sequentially('valentina')
    expect(campo).to_have_value('valentina')
    print('Mural, vídeo, rascunhos, notas e busca da gestão OK')


with sync_playwright() as pw:
    navegador = pw.chromium.launch()
    for w in (390,1366):
        pagina = navegador.new_page()
        pagina.context.set_offline(True)
        pagina.on('pageerror', lambda e: erros.append(str(e)))
        pagina.set_default_timeout(4500)
        percurso(w)
        if w==1366:
            indice()
            regressoes()
        pagina.context.close()
    navegador.close()
    assert not erros, erros
    print('Sem erros de execução ou excesso de largura nas telas medidas.')

