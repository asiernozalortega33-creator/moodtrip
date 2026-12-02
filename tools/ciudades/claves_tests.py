# Añade las claves nuevas de un lote a las dos listas de tests/nombres-duplicados.js
# (sitios sin coordenadas y resolveKey con el nombre del buscador). Los lotes con ADD no añaden nada.
#   python tools/ciudades/claves_tests.py <lote>
import os, re, sys
from comun import lote, REPO
N = sys.argv[1]; L = lote(N); ADD = set(getattr(L, "ADD", []))
claves = [k for k in L.C if k not in ADD]
nombres = re.findall(r'DESTINOS\.push\(\{n:"([^"]+)"', L.EXTRA_JS) + list(getattr(L, "NOMBRES", []))
p = os.path.join(REPO, "tests", "nombres-duplicados.js"); s = open(p, encoding="utf-8").read()
a = s.index('].forEach(k=>DB[k]')
nuevas = [k for k in claves if f'"{k}"' not in s[:a]]
s = s[:a] + "".join(f',"{k}"' for k in nuevas) + s[a:]
b = s.index('].map(c=>{inDest.dataset.key=""')
lista = s[:b]
nn = [n for n in nombres if f'"{n}"' not in lista[lista.rindex("resolveKey: "):]]
s = s[:b] + "".join(f',"{n}"' for n in nn) + s[b:]
open(p, "w", encoding="utf-8", newline="\n").write(s)
print("claves:", nuevas, "· nombres:", nn)
