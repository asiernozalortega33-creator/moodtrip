# Revisa un lote antes de meterlo en la app:
#   python tools/ciudades/chk.py <lote>
# - distancia de cada sitio al centro (ordenada: lo lejano arriba) y los que faltan sin coordenadas
# - nombres que YA existen en otra guía (dos sitios con el mismo nombre se pisan las coordenadas: rómpelo)
# - claves y alias que ya existen en la app
# - el carácter de retroceso (\x08) que cuela un «\b» mal escapado
import re
from comun import lote, coords, leer, ruta, km, fuente_js
import sys
N = sys.argv[1]; L = lote(N); g = coords(N); drop = set(leer(ruta(N, "drop"), [])); src = fuente_js()
bad = 0; filas = []; ADD = set(getattr(L, "ADD", []))
for key, items in L.C.items():
    if key not in ADD and re.search(r"\bDB\." + key + r"=|\n\s*" + key + r":\[\s*\n?\s*\{cat:", src): print("YA EXISTE la clave", key); bad += 1
    for x in items:
        nm = x[1]
        if nm in drop: continue
        if nm not in g: print("FALTA", key, nm); bad += 1; continue
        filas.append((km(g[nm], L.CENTER[key]), key, nm))
        if re.search(r'nm:"' + re.escape(nm) + '"', src) or ('"' + nm + '":[' in src): print("CHOCA con otra guía:", key, nm); bad += 1
        if any("\x08" in str(v) for v in x): print("RETROCESO (\\b) en", nm); bad += 1
for d, key, nm in sorted(filas, reverse=True)[:25]:
    print(f"{key:12} {d:6.1f} km  {nm}")
print(f"\n{len(filas)} sitios con coordenadas · {bad} problema(s)" + ("" if bad else " · listo para build.py"))
