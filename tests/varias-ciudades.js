// Viaje de varias ciudades (hoja de ruta, etapa 6): «un viaje de 10 días por 3 ciudades sale sin problemas en el
// validador». Roma 4 + Florencia 3 + Venecia 5 = 10 días (el día del cambio cuenta en las dos ciudades), y otro sin fecha.
const out = [], mal = [];
for (const [legs, f] of [[[{ dest: "Roma", days: 4 }, { dest: "Florencia", days: 3 }, { dest: "Venecia", days: 5 }], "2027-05-10"],
                         [[{ dest: "Lisboa", days: 3 }, { dest: "Oporto", days: 3 }], ""],
                         [[{ dest: "Madrid", days: 3 }, { dest: "Berlín", days: 3 }], "2027-09-14"]]) {
  for (const L of legs) await ensureCity(L.dest);
  const R = routePlan(legs, { inDate: f, presup: "mid" });
  const total = legs.reduce((a, x) => a + x.days, 0) - (legs.length - 1);
  out.push(`${legs.map(x => x.dest + " " + x.days).join(" + ")} → ${R.total} días`);
  if (R.total !== total) mal.push(`total de días mal: ${R.total} (esperaba ${total})`);
  let problemas = 0;
  R.segs.forEach((sg, i) => {
    const g = generar(sg.dest, sg.days, ["cultural", "gastro"], "equi", "pareja", sg.opts);
    if (!g.key) mal.push(`${sg.dest}: sin guía`);
    g.trip.days.forEach(D => { const P = dayProblems(g.trip, D); problemas += P.length; P.forEach(p => out.push(`  ${sg.dest} día ${D.d + 1}: ${p.t}`)); });
    const ult = g.plan[g.plan.length - 1], pri = g.plan[0];
    if (sg.out) {
      out.push(`  ${sg.dest} → ${sg.out.to}: ${sg.out.mode}, ${sg.out.km} km, ~${sg.out.min} min, sale ${sg.out.depAt}, llega ${sg.out.arrAt}`);
      if (!ult.some(s => s.a && s.a.marker === "out" && /a /.test(s.a.t))) mal.push(`${sg.dest}: el último día no dice el trayecto a ${sg.out.to}`);
    }
    if (i > 0 && !pri.some(s => s.a && s.a.marker === "in" && /Llegas a/.test(s.a.t))) mal.push(`${sg.dest}: el primer día no dice de dónde llegas`);
    if (f && i > 0) { const prev = R.segs[i - 1]; const fe = d => new Date(d + "T12:00:00").getTime(); if ((fe(sg.opts.inDate) - fe(prev.opts.inDate)) / 864e5 !== prev.days - 1) mal.push(`${sg.dest}: la fecha no sigue a la ciudad anterior`); }
  });
  out.push(`  problemas del validador: ${problemas}`);
  if (problemas) mal.push(`${legs.map(x => x.dest).join("-")}: ${problemas} problemas en el validador`);
}
return out.join("\n") + "\n" + mal.map(x => "MAL " + x).join("\n") + "\n>> " + (mal.length ? mal.length + " problemas" : "todo bien · viajes de varias ciudades sin problemas en el validador");
