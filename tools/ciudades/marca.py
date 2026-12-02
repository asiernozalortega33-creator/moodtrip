# Marca como hechas en docs/CIUDADES-EUROPA.md las ciudades nuevas de un lote (por el nombre de DESTINOS.push)
#   python tools/ciudades/marca.py <lote>
import os, re, sys
from comun import lote, REPO
N = sys.argv[1]; L = lote(N); ADD = set(getattr(L, "ADD", []))
pares = re.findall(r'DESTINOS\.push\(\{n:"([^"]+)",c:"[^"]*",fl:"[^"]*",key:"([a-z]+)"\}\)', L.EXTRA_JS)
p = os.path.join(REPO, "docs", "CIUDADES-EUROPA.md"); s = open(p, encoding="utf-8").read()
for nombre, key in pares:
    if key in ADD: continue
    s2, n = re.subn(r"^(\d+)\. \[ \] (" + re.escape(nombre) + r"[^\n]*?\))$", lambda m: f"{m.group(1)}. [x] {m.group(2)} — «{key}»", s, count=1, flags=re.M)
    print(("marcada " if n else "NO ENCONTRADA ") + nombre); s = s2
open(p, "w", encoding="utf-8", newline="\n").write(s)
