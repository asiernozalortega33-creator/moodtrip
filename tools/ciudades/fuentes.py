# Genera js/fuentes.js: de qué tanda (lote) sale cada sitio de las guías hechas con tools/ciudades, cuándo se comprobó
# y con qué fuentes. La fecha es la del commit que añadió el lote; las fuentes, las URL del mensaje de ese commit
# (apartado «Fuentes:») y las que nombra la cabecera del archivo del lote («# Fuentes: …»).
#   python tools/ciudades/fuentes.py
# Las 46 guías anteriores a tools/ciudades no tienen lote: su ficha sigue diciendo «revisada en <mes>» (GUIDE_REV).
import glob, json, os, re, subprocess, sys, importlib.util

R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
LOTES = os.path.join(R, "tools", "ciudades", "lotes")

def git(*a):
    return subprocess.run(["git", *a], cwd=R, capture_output=True, text=True, encoding="utf-8").stdout

def carga(path):
    spec = importlib.util.spec_from_file_location("lote_" + os.path.basename(path)[:-3], path)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m

lotes, sitios = {}, {}
for path in sorted(glob.glob(os.path.join(LOTES, "*.py"))):
    lid = os.path.basename(path)[:-3]
    if lid.startswith("ejemplo"):
        continue
    rel = os.path.relpath(path, R).replace("\\", "/")
    log = git("log", "--format=%H|%ad", "--date=short", "--", rel).strip().splitlines()
    if not log:
        continue  # sin commit: no está en la web
    # el commit que construyó la ciudad es el último que trae «Fuentes»; si ninguno, el que añadió el archivo
    h, fecha = log[-1].split("|")
    msg = git("show", "-s", "--format=%B", h)
    for linea in log:
        hh, ff = linea.split("|")
        mm = git("show", "-s", "--format=%B", hh)
        if "Fuentes" in mm:
            h, fecha, msg = hh, ff, mm
            break
    urls, cab, mesa = [], [], []
    for seg in re.finditer(r"Fuentes([^:\n]*):(.*?)(?:\n\s*\n|\Z)", msg, re.S):
        u = re.findall(r"https?://[^\s)>\]]+", seg.group(2))
        t = re.sub(r"\s+", " ", seg.group(2)).strip().rstrip(".")
        if u:
            urls += u
        elif "mesa" in seg.group(1):  # «Fuentes de mesa y noche»: solo valen para comer, beber y salir
            mesa.append(t)
        else:
            cab.append(t)
    with open(path, encoding="utf-8") as f:
        texto = f.read()
    m = re.search(r"^# Fuentes?:(.*?)(?=^[^#]|\Z)", texto, re.M | re.S)
    if m:  # la cabecera del archivo manda (el mensaje del commit suele repetirla con otras palabras)
        cab = [re.sub(r"\s+", " ", m.group(1).replace("\n#", " ")).strip().rstrip(".")]
    mod = carga(path)
    # [fecha, URL, fuentes citadas (todo el lote), fuentes citadas solo para comer, beber y salir]
    lotes[lid] = [fecha, urls[:25], " · ".join(dict.fromkeys(cab)), " · ".join(dict.fromkeys(mesa))]
    for key, filas in getattr(mod, "C", {}).items():
        for fila in filas:
            sitios.setdefault(key, {})[fila[1]] = lid  # el último lote que nombra el sitio manda

# solo lo que está en la web (los sitios descartados al construir no salen en las guías)
web = open(os.path.join(R, "js", "guias-mas.js"), encoding="utf-8").read()
n_tot = n_web = 0
for key in list(sitios):
    for nm in list(sitios[key]):
        n_tot += 1
        if ('nm:' + json.dumps(nm, ensure_ascii=False)) not in web:
            del sitios[key][nm]
        else:
            n_web += 1
usados = {lid for k in sitios for lid in sitios[k].values()}
lotes = {k: v for k, v in lotes.items() if k in usados}
sin = [k for k, v in lotes.items() if not v[1] and not v[2]]
out = ("// generado por tools/ciudades/fuentes.py: de qué tanda sale cada sitio de las guías, cuándo se comprobó y con qué fuentes\n"
       "// l: lote → [fecha, URL, fuentes citadas para todo el lote, fuentes citadas solo para comer, beber y salir] · s: ciudad → sitio → lote\n"
       "const FUENTES=" + json.dumps({"l": lotes, "s": sitios}, ensure_ascii=False, separators=(",", ":")) + ";\n")
open(os.path.join(R, "js", "fuentes.js"), "w", encoding="utf-8").write(out)
print(f"js/fuentes.js: {len(lotes)} lotes, {n_web} sitios con lote ({n_tot - n_web} que no están en la web), {len(sitios)} ciudades")
if sin:
    print("lotes sin ninguna fuente guardada:", ", ".join(sorted(sin)))
