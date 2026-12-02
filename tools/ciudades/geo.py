# Geocodifica los sitios de un lote con Nominatim (1 consulta/segundo, política de uso) y, si no, Photon.
#   python tools/ciudades/geo.py <lote>        → lotes/<lote>.geo.json (reanudable: salta lo ya hecho)
# Marca «LEJOS» lo que cae a más de 6 km del centro (salvo excursiones) y «NO ENCONTRADO»: revísalo con chk.py.
import json, sys, time, urllib.parse, urllib.request
from comun import lote, ruta, leer, guardar, km
N = sys.argv[1]; L = lote(N); out = leer(ruta(N, "geo"), {})
UA = {"User-Agent": "moodtrip-guias/1.0 (proyecto de código abierto)"}
def q(s):
    try:
        u = "https://nominatim.openstreetmap.org/search?format=json&limit=1&q=" + urllib.parse.quote(s)
        r = json.load(urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=25))
        if r: return float(r[0]["lat"]), float(r[0]["lon"]), r[0]["display_name"]
    except Exception: pass
    try:
        f = json.load(urllib.request.urlopen(urllib.request.Request("https://photon.komoot.io/api/?limit=1&q=" + urllib.parse.quote(s), headers=UA), timeout=25))["features"]
        if f:
            p = f[0]["properties"]; c = f[0]["geometry"]["coordinates"]
            return c[1], c[0], "PHOTON " + str(p.get("name")) + " · " + str(p.get("city") or p.get("county") or "")
    except Exception: pass
    return None
for key, items in L.C.items():
    for (cat, nm, m, d, fq, g, ex) in items:
        if nm in out: continue
        r = q(g); time.sleep(1.1)
        if r:
            out[nm] = [round(r[0], 5), round(r[1], 5)]; dist = km(out[nm], L.CENTER[key])
            flag = "  <<< LEJOS" if dist > 6 and not nm.startswith("Excursi") else ""
            print(f"{key:12} {nm[:40]:40} {dist:6.1f} km  {r[2][:60]}{flag}", flush=True)
        else:
            print(f"{key:12} {nm[:40]:40} ---- NO ENCONTRADO ({g})", flush=True)
        guardar(ruta(N, "geo"), out)
