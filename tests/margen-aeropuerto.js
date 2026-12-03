// El día de llegada y el de salida usan el trayecto real del aeropuerto (hoja de ruta, 4.9): con la ficha, el plan
// empieza tras maletas + trayecto + alojamiento y acaba con 2 h 30 de aeropuerto + trayecto; sin ficha, los márgenes fijos.
const out = [], mal = [];
const first = (T, d) => { const s = runSchedule(T.days[d], T).filter(x => x.slot.cat !== "pausa"); return s.length ? s[0] : null; };
const last = (T, d) => { const s = runSchedule(T.days[d], T).filter(x => x.slot.cat !== "pausa"); return s.length ? s[s.length - 1] : null; };
const casos = [["Bolonia", "bolonia"], ["París", "paris"], ["Lagos", "lagos"], ["Brujas", "brujas"]];
for (const [dn, k] of casos) {
  const A = AEROPUERTO[k]; if (!A) { mal.push(`${k}: sin ficha de aeropuerto`); continue; }
  const T = planTrip(dn, 3, ["cultural"], "equi", "pareja", { inDate: "2027-05-10", arr: "10:00", dep: "20:00" });
  const f = first(T, 0), l = last(T, T.dias - 1);
  const m0 = arrMarginOf(k), m1 = depMarginOf(k);
  out.push(`${k.padEnd(8)} trayecto ${A.o[0][2]} min → empieza ${f ? hm(f.start) : "-"} (margen ${m0}), acaba ${l ? hm(l.end) : "-"} (margen ${m1})`);
  if (f && f.start < toMin("10:00") + m0) mal.push(`${k}: empieza antes del margen (${hm(f.start)})`);
  if (l && l.end > toMin("20:00") - m1 + 5) mal.push(`${k}: acaba demasiado tarde (${hm(l.end)})`);
}
if (!(arrMarginOf("bolonia") < arrMarginOf("lagos"))) mal.push("Bolonia (7 min en monorraíl) no da menos margen que Lagos (2 h desde Faro)");
if (arrMarginOf("__ninguna__") !== ARR_TRANSFER || depMarginOf("__ninguna__") !== DEP_MARGIN) mal.push("sin ficha no vuelve a los márgenes fijos");
return out.join("\n") + "\n" + mal.map(x => "MAL " + x).join("\n") + "\n>> " + (mal.length ? mal.length + " problemas" : "todo bien · los márgenes de llegada y salida salen del trayecto real del aeropuerto");
