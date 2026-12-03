// Preferencias personales: «sin escaleras ni cuestas fuertes» y la hora de empezar el día.
// - Sin escaleras: en Lisboa, Oporto y Kotor (ciudades de cuestas) no salen murallas, torres ni miradores en alto sin
//   transporte; ningún tramo cuesta arriba (15 m o más) va a pie; «Por qué hoy es así» lo explica.
// - Hora de empezar: «sin prisa» = el primer plan del día no antes de las 10:00; «temprano» = antes que «a su hora».
const out = [], mal = [];
const mins = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
for (const c of ["Lisboa", "Oporto", "Kotor"]) {
  await ensureCity(c);
  const g = generar(c, 3, ["cultural", "foto"], "equi", "pareja", { inDate: "2027-05-11", acceso: "si" });
  const T = g.trip, nombres = g.plan.flat().filter(s => s.a && s.a.real).map(s => s.a.t);
  const malos = T.days.flatMap(D => D.slots.filter(s => s.item && (s.cat === "sight" || s.cat === "atardecer") && ((elevOf(s.item) || 0) >= 25 && !hillHow(s.item.nm) || STAIR_RX.test(s.item.nm + " " + (s.item.d || "")))).map(s => s.item.nm));
  const largos = T.days.flatMap(D => runSchedule(D, T).filter(x => x.km && x.km <= 12 && (x.up || 0) >= 15 && !x.real && x.tr !== Math.ceil(rideMin(x.km, x.up))).map(x => x.slot.item ? x.slot.item.nm : "?"));
  out.push(`${c} sin escaleras: ${nombres.length} paradas; en alto o con escaleras: ${malos.length}; subidas a pie: ${largos.length}`);
  if (malos.length) mal.push(`${c}: salen sitios en alto o con escaleras: ${malos.slice(0, 3).join(", ")}`);
  if (largos.length) mal.push(`${c}: subidas a pie: ${largos.slice(0, 3).join(", ")}`);
  if (!/sin escaleras/i.test(JSON.stringify(g.meta[0]))) mal.push(`${c}: el día 1 no explica el plan sin escaleras`);
}
const primera = g => { const d = g.plan[1].filter(s => s.a && s.time && !s.a.marker); return d.length ? mins(d[0].time) : null; };
const base = generar("Madrid", 3, ["cultural"], "equi", "pareja", { inDate: "2027-05-11" });
const tarde = generar("Madrid", 3, ["cultural"], "equi", "pareja", { inDate: "2027-05-11", despertar: "tarde" });
const pronto = generar("Madrid", 3, ["cultural"], "equi", "pareja", { inDate: "2027-05-11", despertar: "temprano" });
out.push(`Madrid, día 2, primer plan: a su hora ${hm(primera(base))} · sin prisa ${hm(primera(tarde))} · temprano ${hm(primera(pronto))}`);
if (primera(tarde) < 600) mal.push("«sin prisa» empieza antes de las 10:00");
if (!(primera(pronto) < primera(base))) mal.push("«temprano» no empieza antes que «a su hora»");
let prob = 0; for (const g of [base, tarde, pronto]) g.trip.days.forEach(D => prob += dayProblems(g.trip, D).length);
if (prob) mal.push(`${prob} problemas en el validador con las horas de empezar`);
return out.join("\n") + "\n" + mal.map(x => "MAL " + x).join("\n") + "\n>> " + (mal.length ? mal.length + " problemas" : "todo bien · sin escaleras y a tu hora");
