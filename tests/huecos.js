// Medidor de huecos: en cada guía hecha a mano, cuántas comidas, cenas, desayunos y copas del plan NO salen de la guía
// (parada genérica «Cena por la zona de…» o un sitio de Wikidata). Planea 3 viajes por ciudad (3 días; cultura+gastro en
// pareja, fiesta+gastro con amigos, familia) y cuenta. Una guía falla si más de 1 de cada 10 de esas paradas no es suya;
// dice en qué zona falta (el sitio de la guía más cercano al hueco).
// Es la medida de la etapa 2 de la hoja de ruta («0 comidas genéricas en los viajes de prueba»).
//   node run.js huecos.js         (no va en la batería por defecto hasta que la etapa 2 esté hecha)
const MESA = new Set(["desayuno", "comida", "cena", "copas"]);
const PERFILES = [[["cultural", "gastro"], "pareja"], [["fiesta", "gastro"], "amigos"], [["cultural", "aventura"], "familia"]];
const malas = [], filas = []; let tot = 0, ajenas = 0;
const cerca = (k, c) => { let best = null, bd = 1e9; for (const a of DB[k]) { const p = COORDS[a.nm]; if (!p || a.cat !== "sight") continue; const d = hav(p, c); if (d < bd) { bd = d; best = a.nm; } } return best; };
for (const k of Object.keys(DB)) {
  if (isAuto(k)) continue;
  const dn = (DESTINOS.find(x => x.key === k) || {}).n || k;
  let n = 0, m = 0; const zonas = {};
  for (const [moods, comp] of PERFILES) {
    let T; try { T = planTrip(dn, 3, moods, "equi", comp, { inDate: "2027-06-09" }); } catch (e) { malas.push(`${k}: error al planear (${e.message})`); continue; }
    if (T.key !== k) continue;
    for (const D of T.days) for (const s of D.slots) {
      if (!MESA.has(s.cat)) continue;
      if (comp === "familia" && s.cat === "copas") continue;
      n++;
      if (!s.item || s.item.auto) {
        m++;
        const c = s.at || (s.item && COORDS[s.item.nm]);
        const z = c ? cerca(k, c) : null; const kz = (z || "¿?") + " · " + s.cat;
        zonas[kz] = (zonas[kz] || 0) + 1;
      }
    }
  }
  tot += n; ajenas += m;
  const pct = n ? m / n : 0;
  filas.push([pct, k, n, m, Object.entries(zonas).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([z, x]) => `${z} (${x})`).join("; ")]);
}
filas.sort((a, b) => b[0] - a[0]);
const mal = filas.filter(f => f[0] > 0.1);
return `Paradas de comer y beber en ${filas.length} guías: ${tot}; no salen de la guía: ${ajenas} (${Math.round(100 * ajenas / Math.max(1, tot))} %)\n`
  + mal.map(([p, k, n, m, z]) => `MAL ${k.padEnd(20)} ${String(Math.round(100 * p)).padStart(3)} % (${m} de ${n}) · falta cerca de: ${z}`).join("\n")
  + (malas.length ? "\n" + malas.map(x => "MAL " + x).join("\n") : "")
  + "\n>> " + (mal.length || malas.length ? `${mal.length} guías con más de 1 de cada 10 paradas de mesa y noche que no son suyas` : "todo bien · todas las guías ponen de su mano 9 de cada 10 comidas, cenas y copas");
