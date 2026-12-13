"""Verificações do ensaio e regressões conhecidas. Dados isolados do navegador pessoal."""
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright

arquivo = Path(sys.argv[1] if len(sys.argv) > 1 else Path(__file__).with_name("e-DUC-ensaio.html"))
if not arquivo.is_file():
    sys.exit("Informe o caminho para o HTML de ensaio.")
falhas = []


def conferir(rotulo, ok):
    print("OK" if ok else "FALHOU", rotulo)
    if not ok:
        falhas.append(rotulo)


def abrir():
    pg = navegador.new_page(viewport={"width": 1366, "height": 820})
    pg.set_default_timeout(4500)
    pg.context.set_offline(True)
    pg.goto(arquivo.resolve().as_uri())
    return pg


def acao(nome):
    return pagina.locator(f'[data-act="{nome}"]:visible').first


def entrar(perfil, indice=0):
    pagina.locator(f'[data-r="{perfil}"]').click()
    pagina.locator('[data-act=lgDemo]').nth(indice).click()
    if acao("lgEntrar").count():
        acao("lgEntrar").click()
    if acao("lgEscolherAluno").count():
        acao("lgEscolherAluno").click()
    pagina.wait_for_url("**#/" + {"prof": "turma", "aluno": "portal", "gestao": "gestao"}[perfil])


def ir(rota):
    pagina.evaluate("rota => location.hash = '/' + rota", rota)
    pagina.wait_for_function("rota => location.hash === '#/' + rota", arg=rota)
    pagina.evaluate("() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))")


with sync_playwright() as pw:
    navegador = pw.chromium.launch()
    pagina = abrir()
    conferir("Marca offline", pagina.locator("img").first.evaluate("img => img.naturalWidth > 0"))
    entrar("prof")
    pagina.locator('[data-act=startFlow][data-id=lucas]').first.click()
    acao("dim").click()
    acao("marc").click()
    conferir("Registro rápido em três ações", pagina.get_by_text("Desfazer", exact=True).is_visible())
    ir("aluno/lucas/fechamento")
    pagina.locator("[data-bim=FINAL]").first.click()
    if pagina.evaluate("typeof jspdf !== 'undefined'"):
        with pagina.expect_download() as evento:
            acao("fechExportarPdf").click()
        conferir("PDF escolar offline", evento.value.path().read_bytes().startswith(b"%PDF-"))
    else:
        conferir("Biblioteca PDF presente", False)
    pagina.context.close()

    pagina = abrir()
    entrar("gestao")
    ir("gestao/risco")
    acao("riscoAbrirAcao").click()
    pagina.locator("#rmObs").fill("Revisar acompanhamento no retorno da turma.")
    acao("riscoSalvarAcao").click()
    pagina.reload()
    if pagina.url.endswith("#/login"):
        entrar("gestao")
        ir("gestao/risco")
    conferir("Tratativa persiste", "Revisar acompanhamento" in pagina.locator("body").inner_text())
    pagina.context.close()

    pagina = abrir()
    entrar("aluno")
    for rota in ("portal/chat", "portal/mural"):
        ir(rota)
        pagina.locator("textarea:visible").first.fill("rascunho fictício da família anterior")
    acao("sair").click()
    entrar("aluno", 2)
    for rota in ("portal/chat", "portal/mural"):
        ir(rota)
        conferir("Isolamento de rascunhos em " + rota, "família anterior" not in pagina.locator("textarea:visible").first.input_value())
    pagina.context.close()

    pagina = abrir()
    entrar("prof")
    ir("notas")
    pagina.locator('[data-act=gbPeriodo][data-p="3"]').click()
    consolidada = pagina.locator('[data-act=gbModo][data-m=consolidada]')
    consolidada.click()
    notas = pagina.locator("input:visible")
    antes = notas.evaluate_all("els => els.map(e => e.value).filter(Boolean)")
    acao("gbSalvar").click()
    pagina.locator('[data-act=gbModo][data-m=parcial]').click()
    if acao("gbSalvar").is_enabled():
        acao("gbSalvar").click()
    consolidada.click()
    depois = notas.evaluate_all("els => els.map(e => e.value).filter(Boolean)")
    print("Notas preenchidas antes e depois", len(antes), len(depois))
    conferir("Notas preservadas ao alternar o modo", len(antes) == 24 and antes == depois)
    navegador.close()

print(len(falhas), "falhas")
sys.exit(1 if falhas else 0)

