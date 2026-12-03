// Festivos (js/festivos.js, Nager.Date): en festivo se aplican el horario y los cierres del domingo.
// 1 · La Frauenkirche de Dresde abre el domingo a las 13: el jueves de la Ascensión de 2027 (festivo en Alemania), también.
// 2 · Un sitio que cierra los domingos no entra en el plan un festivo entre semana (se busca uno de verdad en las guías).
// 3 · El día festivo lo dice en «Por qué hoy es así».
// 4 · Los festivos cubren al menos los próximos 12 meses (si no, hay que pasar tools/web/festivos.js).
const out = [], mal = [];
if (typeof FESTIVOS === "undefined") return "MAL no hay festivos cargados\n>> 1 problemas";
const hasta = typeof FESTIVOS_HASTA === "string" ? FESTIVOS_HASTA : "";
const dentroDe = new Date(Date.now() + 365 * 864e5).toISOString().slice(0, 10);
out.push(`Festivos hasta ${hasta}`);
if (!hasta || hasta < dentroDe) mal.push(`los festivos solo llegan a ${hasta}: pasa tools/web/festivos.js`);
// 1
CURK = "dresde"; CURCC = "DE";
const asc = new Date("2027-05-06T12:00:00"); // jueves de la Ascensión de 2027
if (!holidayOf(asc, "DE")) mal.push("el 6-5-2027 (Ascensión) no sale como festivo en Alemania");
const H = hoursOf({ nm: "Frauenkirche de Dresde", cat: "sight" }, asc), J = hoursOf({ nm: "Frauenkirche de Dresde", cat: "sight" }, new Date("2027-05-13T12:00:00"));
out.push(`Frauenkirche de Dresde: Ascensión ${hm(H.o)}-${hm(H.c)} · jueves normal ${hm(J.o)}-${hm(J.c)}`);
if (H.o !== 13 * 60) mal.push("en festivo la Frauenkirche debería abrir a las 13, como en domingo");
if (!/festivo/i.test(hoursTxt(H))) mal.push("el horario no dice que es festivo");
// 2 · un sitio cerrado en domingo y un festivo entre semana de su país
let probado = 0;
const ks = Object.keys(DB).filter(k => !isAuto(k));
for (const k of ks) {
  if (probado >= 4) break;
  const cc = ccOf(k), F = FESTIVOS[FEST_CC[cc] || cc]; if (!F) continue;
  const sitio = DB[k].find(a => a.cat === "sight" && !a.excursion && (() => { const c = closedOf(a.nm); CURK = k; return c && c.wds.includes(0) && c.wds.length === 1; })());
  if (!sitio) continue;
  const dia = Object.keys(F).find(d => d >= "2027-01-01" && d <= "2027-12-20" && ![0, 1, 6].includes(new Date(d + "T12:00:00").getDay()));
  if (!dia) continue;
  const dn = (DESTINOS.find(x => x.key === k) || {}).n || k;
  // el festivo como segundo día del viaje (día completo)
  const ini = new Date(new Date(dia + "T12:00:00").getTime() - 864e5).toISOString().slice(0, 10);
  const g = generar(dn, 3, ["cultural", "foto"], "equi", "pareja", { inDate: ini });
  const dia2 = (g.plan[1] || []).filter(s => s.a && s.a.real).map(s => s.a.t);
  const meta = (g.meta[1] && JSON.stringify(g.meta[1])) || "";
  out.push(`${dn}: ${sitio.nm} cierra en domingo; ${dia} es ${F[dia]} → ${dia2.includes(sitio.nm) ? "SALE ese día" : "no sale ese día"}`);
  if (dia2.includes(sitio.nm)) mal.push(`${sitio.nm} sale el ${dia} (${F[dia]}), festivo, aunque cierra en domingo`);
  if (!/festivo/i.test(meta)) mal.push(`el día ${dia} de ${dn} no dice que es festivo`);
  probado++;
}
out.push(`Ciudades probadas con un festivo entre semana: ${probado}`);
if (!probado) mal.push("no se ha encontrado ningún caso para probar");
return out.join("\n") + "\n" + mal.map(x => "MAL " + x).join("\n") + "\n>> " + (mal.length ? mal.length + " problemas" : "todo bien · en festivo, horario y cierres de domingo");
