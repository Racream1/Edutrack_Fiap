"""Gera os dois HTMLs offline a partir do mesmo index, estilos e módulos."""
from pathlib import Path
import re
from base64 import b64encode

BASE = Path(__file__).resolve().parent


def ler(caminho):
    return (BASE / caminho).read_text(encoding="utf-8")


def recurso(caminho, tipo):
    dados = b64encode((BASE / caminho).read_bytes()).decode("ascii")
    return f"data:{tipo};base64,{dados}"


def incorporar(m):
    caminho = m[1]
    js = ler(caminho)
    if caminho == "js/data.js":
        video = "media/oficina_fracoes_4b.mp4"
        js = js.replace(video, recurso(video, "video/mp4"))
    if caminho.startswith("vendor/"):
        nome = "autotable" if "autotable" in caminho else "jspdf"
        js = "/*\n" + ler(f"vendor/LICENSE-{nome}.txt") + "\n*/\n" + js
    return "<script>/* " + caminho + " */\n" + js.replace("</script", "<\\/script") + "\n</script>"


def gerar(guia=False):
    html = ler("index.html")
    html = re.sub(r' *<link [^>]*href="https://fonts\.[^>]*>\s*', "\n", html)
    html = html.replace("media/logo.png", recurso("media/logo.png", "image/png"))
    if guia:
        html = html.replace("<body ", "<body data-guia ")
        html = html.replace("</head>", '<link rel="stylesheet" href="guia/guia.css">\n</head>')
        html = html.replace("</body>", '<script src="guia/guia.js"></script>\n</body>')
    html = re.sub(r'<link rel="stylesheet" href="([^"]+\.css)">',
                  lambda m: "<style>\n" + ler(m[1]) + "\n</style>", html)
    html = re.sub(r'<script src="([^"]+\.js)"></script>', incorporar, html)
    destino = BASE / ("Guia-e-DUC.html" if guia else "e-DUC_prototipo.html")
    destino.write_text(html, encoding="utf-8", newline="\n")
    print(destino.name, destino.stat().st_size, "bytes")


if __name__ == "__main__":
    gerar()
    gerar(True)
