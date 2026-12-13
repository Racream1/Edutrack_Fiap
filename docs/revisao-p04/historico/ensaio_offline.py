"""Experimento P04. Empacota uma cópia local para ensaio sem modificar os fontes."""
import base64
import re
import sys
from pathlib import Path


def empacotar(raiz, destino):
    pasta = raiz / "prototipo"
    html = (pasta / "e-DUC_prototipo.html").read_text(encoding="utf-8")
    logo = "/assets/aistudio/image_310c95bf.png"
    assert logo in html, "Confira o caminho do logo no HTML"
    imagem = base64.b64encode((raiz / "public" / logo[1:]).read_bytes()).decode()
    html = html.replace('  <link rel="icon" type="image/png" href="' + logo + '">',
                        '  <link rel="icon" type="image/png" id="marca" href="data:image/png;base64,' + imagem + '">')
    if 'id="marca"' not in html:
        raise ValueError("Favicon do protótipo mudou")
    html = html.replace("'" + logo + "'", "document.getElementById('marca').href")
    html = re.sub(r' *<link [^>]*href="https://fonts\.[^>]*>\s*', '\n', html)
    bibliotecas = [
        ("jspdf", "jspdf.umd.min.js", "LICENSE"),
        ("jspdf-autotable", "jspdf.plugin.autotable.min.js", "LICENSE.txt"),
    ]
    for pacote, arquivo, licenca in bibliotecas:
        base = raiz / "node_modules" / pacote
        aviso = (base / licenca).read_text(encoding="utf-8")
        js = (base / "dist" / arquivo).read_text(encoding="utf-8")
        tag = f'<script src="/vendor/{arquivo}"></script>'
        if html.count(tag) != 1:
            raise ValueError(f"Verifique a referência a {arquivo}")
        conteudo = ("/*\n" + aviso + "\n*/\n" + js).replace("</script", "<\\/script")
        html = html.replace(tag, "<script>\n" + conteudo + "\n</script>")
    with destino.open("x", encoding="utf-8") as saida:
        saida.write(html)
    print(destino, destino.stat().st_size, "bytes")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit("Execute na raiz do e-Duc e informe um arquivo .html novo para o ensaio.")
    destino = Path(sys.argv[1])
    if destino.suffix.lower() != ".html":
        sys.exit("A saída precisa terminar em .html")
    empacotar(Path.cwd(), destino)

