# Prueba varias consultas en Nominatim y enseña los 3 primeros resultados de cada una (para lotes/<lote>.fix.json)
#   python tools/ciudades/busca.py "consulta 1" "consulta 2" ...
import json, sys, time, urllib.parse, urllib.request
from comun import *  # noqa: F401  (pone la salida en UTF-8)
UA = {"User-Agent": "moodtrip-guias/1.0 (proyecto de código abierto)"}
for q in sys.argv[1:]:
    u = "https://nominatim.openstreetmap.org/search?format=json&limit=3&q=" + urllib.parse.quote(q)
    try: r = json.load(urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=25))
    except Exception as e: r = []; print(q, "ERROR", e)
    print("·", q); [print(f"   [{float(x['lat']):.5f}, {float(x['lon']):.5f}]  {x.get('type','')}  {x['display_name'][:95]}") for x in r] or print("   (nada)")
    time.sleep(1.1)
