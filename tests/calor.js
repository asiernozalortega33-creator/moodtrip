// Calor (js/clima.js, Open-Meteo 2016-2025): en los meses de mucho calor, lo de aire libre no va entre las 12:30 y las
// 17:30 si se puede evitar sin romper horarios, y «Por qué hoy es así» lo dice. En invierno no cambia nada.
const out = [], mal = [];
if (typeof CLIMA === "undefined" || !CLIMA.sevilla) return "MAL no hay datos de clima de Sevilla (pasa tools/web/clima.js)\n>> 1 problemas";
const mins = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
let alSol = 0, total = 0, conNota = 0;
for (const [c, f] of [["Sevilla", "2027-07-13"], ["Córdoba", "2027-07-20"], ["Atenas", "2027-07-15"], ["Marrakech", "2027-07-06"]]) {
  if (!resolveKey(c)) continue;
  const g = generar(c, 4, ["cultural", "foto"], "equi", "pareja", { inDate: f });
  g.trip.days.forEach((D, d) => {
    if (!D.heat) return; conNota++;
    const why = JSON.stringify(g.meta[d] || {});
    if (!/calor/.test(why)) mal.push(`${c} día ${d + 1}: hace calor y «Por qué hoy es así» no lo dice`);
    for (const s of g.plan[d]) {
      if (!s.a || !s.a.real || s.cat !== "sight" || !s.time) continue;
      const it = D.slots.find(x => x.item && x.item.nm === s.a.t); if (!it || !isOutdoor(it.item)) continue;
      total++; const t = mins(s.time);
      if (t >= 12 * 60 + 30 && t < 17 * 60) { alSol++; out.push(`  al sol a mediodía: ${c} día ${d + 1} ${s.time} ${s.a.t}`); }
    }
  });
}
out.unshift(`Visitas al aire libre en julio: ${total}; empiezan entre 12:30 y 17:00: ${alSol}; días con nota de calor: ${conNota}`);
if (!conNota) mal.push("ningún día de julio en Sevilla, Córdoba, Atenas o Marrakech sale como día de calor");
if (total && alSol / total > 0.25) mal.push(`demasiadas visitas al aire libre a mediodía en julio (${alSol} de ${total})`);
const inv = generar("Sevilla", 3, ["cultural", "foto"], "equi", "pareja", { inDate: "2027-01-12" });
if (inv.trip.days.some(D => D.heat)) mal.push("en enero en Sevilla no debería haber nota de calor");
return out.join("\n") + "\n" + mal.map(x => "MAL " + x).join("\n") + "\n>> " + (mal.length ? mal.length + " problemas" : "todo bien · con calor, lo de aire libre por la mañana o a última hora");
