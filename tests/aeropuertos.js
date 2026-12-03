// Traslado desde el aeropuerto (hoja de ruta, 2.3 y 4.9): cada ficha bien formada, con fuente y fecha, y en «Antes de ir».
const out = [], mal = [];
const ks = Object.keys(AEROPUERTO);
for (const k of ks) {
  const A = AEROPUERTO[k];
  if (!DB[k]) mal.push(`${k}: no es una guía`);
  if (!A.ap || !A.f || !A.d || !Array.isArray(A.o) || !A.o.length) mal.push(`${k}: ficha incompleta`);
  for (const o of A.o || []) if (o.length !== 5 || !o[0] || !o[1] || typeof o[2] !== "number") mal.push(`${k}: opción mal formada (${JSON.stringify(o).slice(0, 60)})`);
}
const g = generar("Barcelona", 3, ["cultural"], "equi", "pareja", { inDate: "2027-05-10" });
const G = tripGuide(g.trip, g.plan);
if (!G.aero || !/El Prat/.test(G.aero.ap)) mal.push("«Antes de ir» de Barcelona no trae el aeropuerto");
const guias = Object.keys(DB).filter(k => !isAuto(k)).length;
out.push(`Guías con traslado desde el aeropuerto: ${ks.length} de ${guias}`);
return out.join("\n") + "\n" + mal.map(x => "MAL " + x).join("\n") + "\n>> " + (mal.length ? mal.length + " problemas" : "todo bien · fichas de aeropuerto bien formadas");
