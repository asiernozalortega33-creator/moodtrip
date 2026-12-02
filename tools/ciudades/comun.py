# Utilidades compartidas por geo.py, chk.py y build.py. Un «lote» es tools/ciudades/lotes/<nombre>.py con:
#   C       = {"clave": [(cat, nombre, moods, descripción, q_foto, texto_para_geocodificar, extras), ...]}
#   CENTER  = {"clave": (lat, lon)}                 centro de la ciudad (para detectar coordenadas lejanas)
#   TITLE   = "Kioto, Ciudad de México, ..."         para el comentario del bloque
#   EXTRA_JS = r'''...'''                            LOCALES, KEYCC, CURR, ALIAS, TRANSIT, CLOSED, SEASON...
#   PATCHES = [(archivo, texto_único_viejo, texto_nuevo), ...]   cambios en js/app.js y js/fichas.js
import importlib.util, json, os, sys
AQUI = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(AQUI, "..", ".."))
def lote(nombre):
    p = os.path.join(AQUI, "lotes", nombre + ".py")
    spec = importlib.util.spec_from_file_location(nombre, p); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    return m
def ruta(nombre, ext): return os.path.join(AQUI, "lotes", f"{nombre}.{ext}.json")
def leer(p, defecto):
    return json.load(open(p, encoding="utf-8")) if os.path.exists(p) else defecto
def guardar(p, v): json.dump(v, open(p, "w", encoding="utf-8"), ensure_ascii=False, indent=0)
def coords(nombre):
    g = leer(ruta(nombre, "geo"), {}); g.update(leer(ruta(nombre, "fix"), {})); return g
def km(a, b):
    import math
    la = math.radians((a[0] + b[0]) / 2)
    return (((a[0] - b[0]) ** 2 + ((a[1] - b[1]) * math.cos(la)) ** 2) ** .5) * 111.2
def fuente_js():
    return "".join(open(os.path.join(REPO, "js", f), encoding="utf-8").read() for f in ["base.js", "guias.js", "guias-mas.js", "fichas.js", "motor.js"])
if hasattr(sys.stdout, "reconfigure"): sys.stdout.reconfigure(encoding="utf-8")
