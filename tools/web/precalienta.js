// Precalienta la caché de /api/places (Wikidata) en la web publicada para todas las guías hechas a mano, con el mismo
// nombre de ciudad que usa la app (loadAux): así la primera persona que elige una ciudad no espera a Wikidata.
//   node tools/web/precalienta.js [https://explora-mood.vercel.app]
// Hay que pasarlo después de cada despliegue que cambie la versión de la caché (?v=) o añada ciudades.
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, "../..");
const BASE = process.argv[2] || "https://explora-mood.vercel.app";
const stub = new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => "" : stub, apply: () => stub, construct: () => stub, set: () => true });
const ctx = { console, Date, Math, JSON, Intl, Promise, setTimeout: () => 0, document: stub, window: stub, navigator: stub, localStorage: stub, fetch: () => new Promise(() => {}), location: stub, AbortSignal: { timeout: () => undefined } };
vm.createContext(ctx);
for (const f of ["base.js", "guias.js", "fichas.js", "motor.js", "guias-mas.js"]) vm.runInContext(fs.readFileSync(path.join(ROOT, "js", f), "utf8"), ctx, { filename: f });
const motor = fs.readFileSync(path.join(ROOT, "js/motor.js"), "utf8");
const V = (motor.match(/api\/places\?v=(\d+)/) || [])[1] || "3";
const qs = vm.runInContext(`[...new Set(Object.keys(DB).filter(k=>!isAuto(k)).map(k=>{
  const dn=(DESTINOS.find(x=>x.key===k&&!/^(croacia|corea)/i.test(norm(x.n)))||{}).n||k;return norm(AUXQ[k]||dn);}))]`, ctx);
(async () => {
  console.log(`${qs.length} ciudades contra ${BASE} (caché v=${V})`);
  let ok = 0; const bad = [], cola = qs.slice();
  const una = async q => {
    for (let t = 0; t < 2; t++) {
      try { const r = await fetch(`${BASE}/api/places?v=${V}&city=${encodeURIComponent(q)}`, { signal: AbortSignal.timeout(70000) }); if (r.ok) { ok++; return; } } catch (e) {}
    }
    bad.push(q);
  };
  await Promise.all([0, 1, 2].map(async () => { while (cola.length) await una(cola.shift()); }));
  console.log(`listas: ${ok}; fallidas: ${bad.length}${bad.length ? " (" + bad.join(", ") + ")" : ""}`);
  process.exit(bad.length ? 1 : 0);
})();
