// La web publicada (dist/) no trae las guías al abrir: cada una se descarga al elegir la ciudad (data/c/<clave>.<huella>.js).
// Comprueba, en una página recién abierta: que no hay ninguna guía cargada, que el buscador reconoce las ciudades con guía
// sin descargarlas, que al elegir una se descarga y se planea bien, que sus reglas quedan atadas a ella (el Louvre de
// París no pisa al Café Louvre de Praga aunque las dos guías estén cargadas) y cuánto JavaScript se baja al abrir.
// Solo tiene sentido en dist/: con FUENTE=1 (código fuente, todo cargado) lo dice y no mide nada.
const out = [], mal = [];
if (typeof LAZY_CITIES === "undefined") return ">> todo bien · modo fuente: todas las guías vienen cargadas (nada que medir)";
const nLazy = Object.keys(LAZY_CITIES).length, cargadas0 = Object.keys(DB).filter(k => !isAuto(k)).length;
out.push(`Guías en su propio archivo: ${nLazy}; cargadas al abrir: ${cargadas0}`);
if (cargadas0) mal.push("al abrir ya había guías cargadas: " + Object.keys(DB).slice(0, 5).join(", "));
const js0 = performance.getEntriesByType("resource").filter(e => /\.js(\?|$)/.test(e.name) && /\/js\//.test(e.name)).reduce((a, e) => a + (e.encodedBodySize || e.transferSize || 0), 0);
out.push(`JavaScript propio descargado al abrir: ${Math.round(js0 / 1024)} KB`);
const orig = typeof BUILD_SRC_BYTES === "number" ? BUILD_SRC_BYTES : 0;
out.push(`(el código fuente entero son ${Math.round(orig / 1024)} KB: al abrir se baja el ${Math.round(100 * js0 / orig)} %)`);
if (!orig || js0 > orig / 3) mal.push(`al abrir se bajan ${Math.round(js0 / 1024)} KB de JavaScript (meta: menos de un tercio de ${Math.round(orig / 1024)} KB)`);
for (const [q, k] of [["Praga", "praga"], ["Lisboa", "lisboa"], ["Ereván", "erevan"], ["Bakú", "baku"], ["Barcelona", "barcelona"]]) {
  const r = resolveKey(q); if (r !== k) mal.push(`resolveKey(${q}) = ${r}, esperaba ${k}`);
}
if (DB.praga) mal.push("resolveKey ha descargado la guía de Praga (no debía)");
const t0 = performance.now();
await ensureCity("Praga");
out.push(`Guía de Praga descargada en ${Math.round(performance.now() - t0)} ms (con Wikidata, como siempre)`);
if (!DB.praga || !DB.praga.length) mal.push("ensureCity(Praga) no cargó la guía");
const g = generar("Praga", 3, ["cultural", "gastro"], "equi", "pareja", { inDate: "2027-03-10" });
const paradas = g.plan.flat().filter(s => s.a && s.a.t).length;
out.push(`Viaje de 3 días a Praga: ${paradas} paradas, clave ${g.key}`);
if (g.key !== "praga" || paradas < 12) mal.push("el viaje a Praga sale vacío o con otra clave");
const nPraga = RULE_TABLES().HOURS.filter(r => r.k === "praga").length;
out.push(`Reglas de horario de Praga cargadas con la guía: ${nPraga}`);
const cafe = { nm: "Café Louvre", cat: "desayuno" }, dia = new Date("2027-03-10T12:00:00");
CURK = "praga"; const h1 = JSON.stringify(hoursOf(cafe, dia));
await ensureCity("París");
CURK = "praga"; const h2 = JSON.stringify(hoursOf(cafe, dia));
CURK = null; const h3 = JSON.stringify(hoursOf(cafe, dia));
out.push(`Café Louvre (Praga) con la guía de París cargada: ${h1 === h2 ? "mismo horario que sin ella" : "CAMBIA"}${h3 !== h2 ? " (sin ciudad de viaje sí lo pisaría la regla del Louvre)" : ""}`);
if (h1 !== h2) mal.push("la regla del Louvre de París pisa al Café Louvre de Praga");
const g2 = generar("Praga", 2, ["cultural"], "equi", "pareja", { inDate: "2027-03-10" });
if (g2.key !== "praga") mal.push("con dos guías cargadas el viaje a Praga cambia de ciudad");
const hero = Object.keys(HERO_IMG).length;
// las guías nuevas buscan su foto al momento (Wikimedia); solo las que traen foto fija la tienen en el índice
out.push(`Foto de portada para viajes guardados sin descargar su guía: ${hero} guías (las que traen foto fija)`);
if (!hero) mal.push("el índice no trae fotos de portada");
return out.join("\n") + "\n" + mal.map(x => "MAL " + x).join("\n") + "\n>> " + (mal.length ? mal.length + " problemas" : "todo bien · cada guía se carga al elegirla");
