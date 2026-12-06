"""Reaplica o tema e-DUC (cores e fontes) ao .pptx gerado e recompacta o arquivo.
Uso: python3 pitch/build/aplicar_tema.py pitch/e-DUC_Entregavel_Parcial_04_Pitch.pptx
"""
import os, shutil, sys, zipfile

src = sys.argv[1]
theme = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "tema_e-DUC.xml"), "rb").read()
zin = zipfile.ZipFile(src)
names = [n for n in zin.namelist() if not n.endswith("/")]
names.sort(key=lambda n: n != "[Content_Types].xml")
tmp = src + ".tmp"
with zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as zout:
    for n in names:
        zout.writestr(n, theme if n == "ppt/theme/theme1.xml" else zin.read(n))
zin.close()
shutil.move(tmp, src)
print("tema e-DUC aplicado:", src)
