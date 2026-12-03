// Auditoría por muestreo (hoja de ruta, 3.4): 20 sitios al azar de las guías hechas a mano, para comprobarlos a mano
// contra su web oficial: ¿existe y abre?, ¿horario?, ¿precio?, ¿está donde dice el mapa (menos de 150 m)?
//   node tools/revision/muestra.js            → docs/revisiones/muestra-AAAA-MM.md (la misma muestra todo el mes)
//   node tools/revision/muestra.js --resumen  → porcentaje de error de todas las muestras rellenadas
// En la tabla, la columna «Resultado» se rellena con «ok» o «error: qué estaba mal». Si el error pasa del 2 %, se deja
// de añadir ciudades y se revisa (medida «Exactitud»).
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, "../..");
const DIR = path.join(ROOT, "docs/revisiones");
if (process.argv.includes("--resumen")) {
  let n = 0, mal = 0; const filas = [];
  for (const f of fs.existsSync(DIR) ? fs.readdirSync(DIR).filter(f => /^muestra-\d{4}-\d{2}\.md$/.test(f)).sort() : []) {
    let a = 0, b = 0;
    for (const l of fs.readFileSync(path.join(DIR, f), "utf8").split("\n")) {
      const c = l.split("|").map(x => x.trim()); if (c.length < 8 || !/^\d+$/.test(c[1])) continue;
      const r = c[c.length - 2].toLowerCase(); if (!r) continue; a++; if (r.startsWith("error")) b++;
    }
    n += a; mal += b; filas.push(`${f}: ${a} comprobados, ${b} con error`);
  }
  console.log(filas.join("\n") || "aún no hay muestras rellenadas");
  console.log(n ? `Exactitud: ${(100 * mal / n).toFixed(1)} % de sitios con error (${mal} de ${n}); meta: menos del 2 %` : "");
  process.exit(0);
}
const stub = new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => "" : stub, apply: () => stub, construct: () => stub, set: () => true });
const ctx = { console, Date, Math, JSON, Intl, Promise, setTimeout: () => 0, document: stub, window: stub, navigator: stub, localStorage: stub, fetch: () => new Promise(() => {}), location: stub, AbortSignal: { timeout: () => undefined } };
vm.createContext(ctx);
for (const f of ["base.js", "guias.js", "fichas.js", "motor.js", "guias-mas.js"]) vm.runInContext(fs.readFileSync(path.join(ROOT, "js", f), "utf8"), ctx, { filename: f });
const DB = vm.runInContext("DB", ctx), COORDS = vm.runInContext("COORDS", ctx), DESTINOS = vm.runInContext("DESTINOS", ctx);
const mes = new Date().toISOString().slice(0, 7);
// misma muestra todo el mes: generador con semilla = mes
let seed = [...mes].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
const todos = Object.keys(DB).flatMap(k => DB[k].filter(a => COORDS[a.nm] && !/^Excursi/.test(a.nm)).map(a => [k, a]));
const elegidos = [];
while (elegidos.length < 20 && elegidos.length < todos.length) { const x = todos[Math.floor(rnd() * todos.length)]; if (!elegidos.includes(x)) elegidos.push(x); }
const ciudad = k => (DESTINOS.find(d => d.key === k) || {}).n || k;
const md = `# Auditoría por muestreo · ${mes}\n\n20 sitios al azar (\`tools/revision/muestra.js\`). Comprueba cada uno en su web oficial y rellena «Resultado» con \`ok\` o \`error: …\` (cerrado, horario, precio, ubicación a más de 150 m). Al terminar: \`node tools/revision/muestra.js --resumen\`.\n\n`
  + `| # | Ciudad | Sitio | Tipo | Mapa | Buscar | Resultado |\n|---|---|---|---|---|---|---|\n`
  + elegidos.map(([k, a], i) => { const c = COORDS[a.nm]; return `| ${i + 1} | ${ciudad(k)} | ${a.nm} | ${a.cat} | [OSM](https://www.openstreetmap.org/?mlat=${c[0]}&mlon=${c[1]}#map=18/${c[0]}/${c[1]}) | [web](https://duckduckgo.com/?q=${encodeURIComponent(a.nm + " " + ciudad(k) + " horario")}) |  |`; }).join("\n") + "\n";
fs.mkdirSync(DIR, { recursive: true });
const out = path.join(DIR, `muestra-${mes}.md`);
if (fs.existsSync(out)) { console.log(`${out} ya existe (no la piso: puede estar a medio rellenar)`); process.exit(0); }
fs.writeFileSync(out, md); console.log(out);
