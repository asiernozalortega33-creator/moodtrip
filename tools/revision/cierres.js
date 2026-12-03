// Revisión mensual de cierres, sin mirar sitio por sitio (hoja de ruta, 3.3). Para cada guía hecha a mano:
//  1 · OpenStreetMap (Nominatim): restaurantes, cafés, bares y discotecas de la guía. Aviso si ya no aparece nada con
//      ese nombre a menos de 300 m (puede haber cerrado, cambiado de nombre o faltar en OSM).
//  2 · Wikidata: sitios de la guía que en Wikidata tienen fecha de cierre (P3999) o de disolución/demolición (P576)
//      a menos de 250 m y con nombre parecido.
//  3 · Fuentes: las URL citadas en js/fuentes.js que ya no responden.
// No cambia nada: escribe un informe en docs/revisiones/cierres-AAAA-MM-DD.md para revisarlo a mano.
//   node tools/revision/cierres.js [clave ...]      (sin claves, todas; tarda unos minutos: va despacio a propósito)
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, "../..");
const UA = "MoodTrip-revision/1.0 (proyecto abierto no comercial; https://github.com/asiernozalortega33-creator/moodtrip)";
const stub = new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => "" : stub, apply: () => stub, construct: () => stub, set: () => true });
const ctx = { console, Date, Math, JSON, Intl, Promise, setTimeout: () => 0, document: stub, window: stub, navigator: stub, localStorage: stub, fetch: () => new Promise(() => {}), location: stub, AbortSignal: { timeout: () => undefined } };
vm.createContext(ctx);
for (const f of ["base.js", "guias.js", "fichas.js", "motor.js", "guias-mas.js", "fuentes.js"]) vm.runInContext(fs.readFileSync(path.join(ROOT, "js", f), "utf8"), ctx, { filename: f });
const ev = s => vm.runInContext(s, ctx);
const DB = ev("DB"), COORDS = ev("COORDS"), DESTINOS = ev("DESTINOS"), FUENTES = ev("FUENTES");
const norm = s => (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
const corto = s => norm(s.replace(/\s*\([^)]*\)\s*$/, ""));
const hav = (a, b) => { const R = 6371, r = x => x * Math.PI / 180, dLa = r(b[0] - a[0]), dLo = r(b[1] - a[1]); const h = Math.sin(dLa / 2) ** 2 + Math.cos(r(a[0])) * Math.cos(r(b[0])) * Math.sin(dLo / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); };
const parecido = (a, b) => { a = corto(a); b = corto(b); if (!a || !b) return false; if (a === b || a.includes(b) || b.includes(a)) return true; const A = new Set(a.split(" ").filter(w => w.length > 3)), B = b.split(" ").filter(w => w.length > 3); return B.length > 0 && B.filter(w => A.has(w)).length >= Math.max(1, Math.ceil(B.length * 0.6)); };
// para Wikidata, más estricto: el nombre entero de uno dentro del otro
const igualNombre = (a, b) => { a = corto(a); b = corto(b); return !!a && !!b && (a === b || (a.length > 5 && b.includes(a)) || (b.length > 5 && a.includes(b))); };
const espera = ms => new Promise(r => setTimeout(r, ms));
async function pide(url, opts = {}, intentos = 3, plazo = 90000) {
  for (let i = 0; i < intentos; i++) {
    try { const r = await fetch(url, { ...opts, headers: { "User-Agent": UA, ...(opts.headers || {}) }, signal: AbortSignal.timeout(plazo) }); if (r.status === 429 || r.status >= 500) { await espera(15000 * (i + 1)); continue; } return r; } catch (e) { await espera(5000); }
  }
  return null;
}
const MESA = new Set(["desayuno", "comida", "cena", "copas", "disco"]);
const claves = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(DB);
// lo ya revisado hoy se guarda: si se corta, al volver a lanzarlo sigue donde iba
const CACHE = path.join(__dirname, ".cierres-" + new Date().toISOString().slice(0, 7) + ".json"); // una por mes
const hecho = fs.existsSync(CACHE) ? JSON.parse(fs.readFileSync(CACHE, "utf8")) : {};
// dos servidores públicos de Overpass, por turnos
const OVERPASS = ["https://overpass-api.de/api/interpreter", "https://overpass.private.coffee/api/interpreter"];
let turno = 0;
(async () => {
  const osm = [], wd = [], rotas = [];
  for (const k of claves) {
    if (hecho[k]) { osm.push(...hecho[k].osm); wd.push(...hecho[k].wd); continue; }
    const n0 = osm.length, w0 = wd.length;
    const items = (DB[k] || []).filter(a => COORDS[a.nm] && !/^Excursi/.test(a.nm));
    if (!items.length) continue;
    const cs = items.map(a => COORDS[a.nm]);
    const s = cs.reduce((a, c) => [Math.min(a[0], c[0]), Math.min(a[1], c[1]), Math.max(a[2], c[0]), Math.max(a[3], c[1])], [90, 180, -90, -180]);
    const bb = [s[0] - 0.004, s[1] - 0.006, s[2] + 0.004, s[3] + 0.006].map(x => x.toFixed(5)).join(",");
    // 1 · OpenStreetMap (Nominatim, una consulta por segundo): ¿sigue habiendo algo con ese nombre donde estaba?
    const mesa = items.filter(a => MESA.has(a.cat));
    for (const a of mesa) {
      const c = COORDS[a.nm], d = 0.0035;
      // el nombre de la guía (sin la ciudad entre paréntesis) y el de la búsqueda de la foto, que suele ser el original
      const qs = [...new Set([a.nm.replace(/\s*\([^)]*\)\s*$/, ""), (a.q || "").replace(/\s+\S+$/, "")].filter(x => x && x.length > 2))];
      let visto = false, fallo = false;
      for (const q of qs) {
        const u = `https://nominatim.openstreetmap.org/search?format=json&limit=5&bounded=1&viewbox=${c[1] - d},${c[0] + d},${c[1] + d},${c[0] - d}&q=${encodeURIComponent(q)}`;
        const r = await pide(u, {}, 2, 30000);
        const res = r && r.ok ? await r.json().catch(() => null) : null;
        await espera(1100);
        if (!res) { fallo = true; continue; }
        if (res.some(x => [a.nm, q].some(n => parecido(x.display_name.split(",")[0], n) || parecido(x.name || "", n)))) { visto = true; break; }
      }
      if (!visto && fallo) osm.push(`| ${k} | ${a.nm} | no se pudo consultar Nominatim |`);
      else if (!visto) osm.push(`| ${k} | ${a.nm} | ya no aparece con ese nombre a menos de 300 m en OpenStreetMap (¿cerrado, otro nombre o falta en OSM?) |`);
    }
    // 2 · Wikidata
    const sights = items.filter(a => !MESA.has(a.cat));
    if (sights.length) {
      const [la0, lo0, la1, lo1] = bb.split(",").map(Number);
      const sparql = `SELECT ?i ?l ?c ?f WHERE { SERVICE wikibase:box { ?i wdt:P625 ?c. bd:serviceParam wikibase:cornerSouthWest "Point(${lo0} ${la0})"^^geo:wktLiteral; wikibase:cornerNorthEast "Point(${lo1} ${la1})"^^geo:wktLiteral. } { ?i wdt:P3999 ?f } UNION { ?i wdt:P576 ?f } ?i rdfs:label ?l. FILTER(LANG(?l) IN ("es","en")) } LIMIT 400`;
      const r = await pide("https://query.wikidata.org/sparql?format=json&query=" + encodeURIComponent(sparql), { headers: { Accept: "application/sparql-results+json" } });
      const rows = r && r.ok ? (await r.json()).results.bindings : null;
      if (!rows) wd.push(`| ${k} | — | no se pudo consultar Wikidata |`);
      else for (const a of sights) {
        const c = COORDS[a.nm];
        const hit = rows.find(b => { const m = b.c.value.match(/Point\(([-\d.]+) ([-\d.]+)\)/); return m && hav(c, [+m[2], +m[1]]) < 0.25 && igualNombre(b.l.value, a.nm); });
        if (hit) wd.push(`| ${k} | ${a.nm} | Wikidata: «${hit.l.value}» con fecha de cierre o disolución ${hit.f.value.slice(0, 10)} (${hit.i.value.replace("http://www.wikidata.org/entity/", "")}) |`);
      }
      await espera(1500);
    }
    process.stdout.write(k + " ");
    if (!osm.slice(n0).some(x => /no se pudo/.test(x)) && !wd.slice(w0).some(x => /no se pudo/.test(x))) { hecho[k] = { osm: osm.slice(n0), wd: wd.slice(w0) }; fs.writeFileSync(CACHE, JSON.stringify(hecho)); }
  }
  // 3 · fuentes citadas que ya no responden
  const lids = new Set(claves.flatMap(k => Object.values(FUENTES.s[k] || {})));
  const urls = [...new Set([...lids].flatMap(l => (FUENTES.l[l] || [])[1] || []))];
  const colaU = urls.slice();
  await Promise.all([0, 1, 2, 3, 4, 5].map(async () => { while (colaU.length) { const u = colaU.shift();
    let r = null; try { r = await fetch(u, { redirect: "follow", headers: { "User-Agent": UA }, signal: AbortSignal.timeout(20000) }); } catch (e) {}
    // 403/429: muchas webs no dejan entrar a robots; no es que la página haya desaparecido
    if (!r || (r.status >= 400 && r.status !== 403 && r.status !== 429)) rotas.push(`| ${r ? r.status : "sin respuesta"} | ${u} |`); } }));
  const hoy = new Date().toISOString().slice(0, 10);
  const md = `# Revisión de cierres · ${hoy}\n\nGenerado por \`tools/revision/cierres.js\` (${claves.length} guías). **Son avisos, no certezas**: cada uno se comprueba a mano con la web oficial antes de tocar la guía (regla: no inventar; si las fuentes no coinciden, «confírmalo»).\n\n`
    + `## 1 · OpenStreetMap: restaurantes, cafés, bares y discotecas (${osm.length})\n\n| Guía | Sitio | Aviso |\n|---|---|---|\n${osm.join("\n") || "| — | — | sin avisos |"}\n\n`
    + `## 2 · Wikidata: fecha de cierre o disolución (${wd.length})\n\n| Guía | Sitio | Aviso |\n|---|---|---|\n${wd.join("\n") || "| — | — | sin avisos |"}\n\n`
    + `## 3 · Fuentes que ya no responden (${rotas.length} de ${urls.length})\n\n| Estado | URL |\n|---|---|\n${rotas.join("\n") || "| — | todas responden |"}\n`;
  fs.mkdirSync(path.join(ROOT, "docs/revisiones"), { recursive: true });
  const out = path.join(ROOT, "docs/revisiones", `cierres-${hoy}.md`);
  fs.writeFileSync(out, md);
  console.log(`\n${out}: OSM ${osm.length} avisos, Wikidata ${wd.length}, fuentes rotas ${rotas.length}/${urls.length}`);
})();
