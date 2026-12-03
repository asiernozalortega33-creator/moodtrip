// Genera js/clima.js: para cada guía, la máxima media de cada mes y la parte de días con 34 °C o más, con los datos
// diarios de 2016-2025 de Open-Meteo (archivo histórico ERA5, gratis para uso no comercial). El motor lo usa para el
// calor (en los meses de mucho calor, lo de aire libre por la mañana o a última hora; lo cubierto, a mediodía).
//   node tools/web/clima.js [clave ...]     (sin claves, las que falten en js/clima.js)
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, "../..");
const OUT = path.join(ROOT, "js/clima.js");
const stub = new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => "" : stub, apply: () => stub, construct: () => stub, set: () => true });
const ctx = { console, Date, Math, JSON, Intl, Promise, setTimeout: () => 0, document: stub, window: stub, navigator: stub, localStorage: stub, fetch: () => new Promise(() => {}), location: stub, AbortSignal: { timeout: () => undefined } };
vm.createContext(ctx);
for (const f of ["base.js", "guias.js", "fichas.js", "motor.js", "guias-mas.js"]) vm.runInContext(fs.readFileSync(path.join(ROOT, "js", f), "utf8"), ctx, { filename: f });
const DB = vm.runInContext("DB", ctx), COORDS = vm.runInContext("COORDS", ctx);
const previo = fs.existsSync(OUT) ? (() => { const s = fs.readFileSync(OUT, "utf8"); const a = s.indexOf("const CLIMA=") + 12; return JSON.parse(s.slice(a, s.indexOf(";\n", a))); })() : {};
const pedidas = process.argv.slice(2);
const claves = Object.keys(DB).filter(k => pedidas.length ? pedidas.includes(k) : !previo[k]);
const centro = k => { const cs = DB[k].filter(a => !/^Excursi/.test(a.nm)).map(a => COORDS[a.nm]).filter(Boolean); cs.sort((a, b) => a[0] - b[0]); const la = cs[cs.length >> 1]; cs.sort((a, b) => a[1] - b[1]); const lo = cs[cs.length >> 1]; return [la[0], lo[1]]; };
(async () => {
  const out = { ...previo }; let n = 0;
  for (const k of claves) {
    const [la, lo] = centro(k);
    const u = `https://archive-api.open-meteo.com/v1/archive?latitude=${la.toFixed(3)}&longitude=${lo.toFixed(3)}&start_date=2016-01-01&end_date=2025-12-31&daily=temperature_2m_max&timezone=auto`;
    let d = null;
    for (let t = 0; t < 4 && !d; t++) {
      try { const r = await fetch(u, { signal: AbortSignal.timeout(60000) }); if (r.ok) d = await r.json(); else await new Promise(r => setTimeout(r, 20000 * (t + 1))); } catch (e) { await new Promise(r => setTimeout(r, 5000)); }
    }
    if (!d || !d.daily) { console.log("sin datos:", k); continue; }
    const m = Array.from({ length: 12 }, () => ({ s: 0, n: 0, h: 0 }));
    d.daily.time.forEach((t, i) => { const v = d.daily.temperature_2m_max[i]; if (v == null) return; const x = m[+t.slice(5, 7) - 1]; x.s += v; x.n++; if (v >= 34) x.h++; });
    out[k] = m.map(x => [Math.round(x.s / x.n), Math.round(100 * x.h / x.n)]);
    n++; process.stdout.write(k + " ");
    fs.writeFileSync(OUT, "// generado por tools/web/clima.js: por guía y mes, [máxima media °C, % de días con 34 °C o más] (Open-Meteo, ERA5 2016-2025)\nconst CLIMA=" + JSON.stringify(out) + ";\n");
    await new Promise(r => setTimeout(r, 2500));
  }
  console.log(`\njs/clima.js: ${Object.keys(out).length} guías (${n} nuevas)`);
})();
