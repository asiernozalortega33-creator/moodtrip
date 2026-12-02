# Mete un lote en la app: añade su bloque al final de js/guias-mas.js y aplica sus PATCHES (app.js, fichas.js).
#   python tools/ciudades/build.py <lote>
# Se niega a correr dos veces el mismo lote (si alguna clave ya está en la app) y si falta alguna coordenada.
# Escribe lotes/<lote>.coords.json, que usa elev.js.
import json, re, sys, os
from comun import lote, coords, leer, ruta, guardar, REPO, fuente_js
N = sys.argv[1]; L = lote(N); g = coords(N); drop = set(leer(ruta(N, "drop"), [])); src = fuente_js()
# ADD = ["clave", ...]: guías que YA existen y a las que este lote solo AÑADE sitios (p. ej. «mesa y noche»)
ADD = set(getattr(L, "ADD", []))
for key in L.C:
    if key in ADD:
        assert re.search(r"\bDB\." + key + r"=", src) or re.search(r"\n\s*" + key + r":\[\s*\n?\s*\{cat:", src), f"la clave {key} no existe: no se le pueden añadir sitios"
        for (cat, nm, *_r) in L.C[key]:
            if nm in drop: continue
            assert not re.search(r'nm:"' + re.escape(nm) + '"', src), f"«{nm}» ya está en la app: este lote ya se metió"
    else:
        assert not re.search(r"\bDB\." + key + r"=", src), f"la clave {key} ya está en la app: este lote ya se metió"
js = lambda v: json.dumps(v, ensure_ascii=False)
out = [f"/* ============ GUÍAS HECHAS A MANO: {L.TITLE} — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */"]
allc = {}; porclave = {}
for key, items in L.C.items():
    rows = []
    for (cat, nm, m, d, q, geo, ex) in items:
        if nm in drop: continue
        assert nm in g, f"sin coordenadas: {nm} (arréglalo en lotes/{N}.fix.json o quítalo en lotes/{N}.drop.json)"
        allc[nm] = g[nm]; porclave.setdefault(key, []).append([nm] + g[nm])
        extra = "".join(f",{k}:{js(v) if not isinstance(v, bool) else 'true'}" for k, v in ex.items())
        rows.append(f"  {{cat:{js(cat)},nm:{js(nm)},m:{js(m)}{extra},d:{js(d)},q:{js(q)}}}")
    if key in ADD: out.append(f"DB.{key}.push(\n" + ",\n".join(rows) + "\n);")
    else: out.append(f"DB.{key}=[\n" + ",\n".join(rows) + "\n];")
out.append("Object.assign(COORDS," + json.dumps(allc, ensure_ascii=False, separators=(",", ":")) + ");")
out.append(L.EXTRA_JS.strip("\n"))
bloque = "\n".join(out) + "\n"
assert "\x08" not in bloque, "hay un carácter de retroceso (\\b mal escapado) en el bloque"
# primero se comprueban todos los PATCHES; si uno no encaja, no se toca nada
pend = []
for (f, a, b) in getattr(L, "PATCHES", []):
    p = os.path.join(REPO, f); s = open(p, encoding="utf-8").read()
    assert s.count(a) == 1, f"PATCH no encaja una sola vez en {f}: {a[:70]}"
    pend.append((p, a, b))
for (p, a, b) in pend:
    s = open(p, encoding="utf-8").read(); open(p, "w", encoding="utf-8", newline="\n").write(s.replace(a, b))
with open(os.path.join(REPO, "js", "guias-mas.js"), "a", encoding="utf-8", newline="\n") as fh: fh.write("\n" + bloque)
guardar(ruta(N, "coords"), porclave)
print("ok:", len(allc), "sitios en", ", ".join(L.C), "· patches:", len(pend))
