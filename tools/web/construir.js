// Construye la web publicable en dist/: cada guía hecha a mano en su propio archivo (data/c/<clave>.<huella>.js),
// que la app descarga al elegir la ciudad, y el resto de la app sin esos datos. El código fuente no cambia:
// js/*.js siguen teniendo todas las guías (el desarrollo y las pruebas en modo fuente lo usan tal cual).
//   node tools/web/construir.js          → dist/
// Lo usan deploy.sh (publica dist/) y tests/run.js (prueba dist/, que es lo que se publica).
// Al terminar se comprueba solo: carga dist/ en limpio con todas las guías y mira que los datos y las reglas
// quedan exactamente como en el código fuente (mismo contenido y mismo orden).
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm"), crypto = require("crypto");
const ROOT = path.resolve(__dirname, "../..");
const OUT = path.join(ROOT, "dist");
const SRC = ["base.js", "guias.js", "fichas.js", "motor.js", "guias-mas.js", "fuentes.js", "festivos.js", "clima.js", "aeropuertos.js"];
const TABLAS = ["HOURS", "CLOSED", "SEASON", "BOOK", "CLUBN", "DURX", "HILLHOW"];
const huella = s => crypto.createHash("sha1").update(s).digest("hex").slice(0, 10);
const leer = f => fs.readFileSync(path.join(ROOT, f), "utf8");

// ---------- utilidades ----------
function contexto(archivos) {
  const stub = new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => "" : stub, apply: () => stub, construct: () => stub, set: () => true });
  const ctx = { console, Date, Math, JSON, Intl, Promise, setTimeout: () => 0, clearTimeout: () => 0, document: stub, window: stub, navigator: stub, localStorage: stub, sessionStorage: stub, fetch: () => new Promise(() => {}), location: stub, history: stub, matchMedia: () => stub, requestAnimationFrame: () => 0, addEventListener: () => {}, AbortSignal: { timeout: () => undefined } };
  vm.createContext(ctx);
  for (const [nombre, src] of archivos) vm.runInContext(src, ctx, { filename: nombre });
  return s => vm.runInContext(s, ctx);
}
// como JSON, pero admite expresiones regulares (las reglas casan por nombre con una regexp)
function ser(v) {
  if (v instanceof RegExp || Object.prototype.toString.call(v) === "[object RegExp]") return String(v);
  if (Array.isArray(v)) return "[" + Array.from(v, x => x === undefined ? "null" : ser(x)).join(",") + "]";
  if (v && typeof v === "object") return "{" + Object.keys(v).filter(k => k !== "k" && k !== "i").map(k => JSON.stringify(k) + ":" + ser(v[k])).join(",") + "}";
  return v === undefined ? "null" : JSON.stringify(v);
}
// fin de una expresión que empieza en el corchete src[i] (salta textos, comentarios y expresiones regulares)
function finDe(src, i) {
  const abre = "([{", cierra = ")]}"; const pila = [];
  let prev = "";
  for (; i < src.length; i++) {
    const c = src[i];
    if (c === '"' || c === "'") { const q = c; i++; while (src[i] !== q) { if (src[i] === "\\") i++; i++; } prev = q; continue; }
    if (c === "`") { i++; while (src[i] !== "`") { if (src[i] === "\\") i++; else if (src[i] === "$" && src[i + 1] === "{") { i = finDe(src, i + 1) - 1; } i++; } prev = "`"; continue; }
    if (c === "/" && src[i + 1] === "/") { while (src[i] !== "\n") i++; continue; }
    if (c === "/" && src[i + 1] === "*") { i = src.indexOf("*/", i + 2) + 1; continue; }
    if (c === "/" && /[(,=:[!&|?{};+\-*%<>~^]|^$/.test(prev)) { i++; let cls = false; while (src[i] !== "/" || cls) { if (src[i] === "\\") i++; else if (src[i] === "[") cls = true; else if (src[i] === "]") cls = false; i++; } i++; while (/[a-z]/.test(src[i])) i++; i--; prev = "/"; continue; }
    if (abre.includes(c)) pila.push(cierra[abre.indexOf(c)]);
    else if (cierra.includes(c)) { if (pila.pop() !== c) throw new Error("corchetes descuadrados en " + i); if (!pila.length) return i + 1; }
    if (!/\s/.test(c)) prev = c;
  }
  throw new Error("sin cerrar");
}
// cambia el literal de «const NOMBRE=» por el texto que se le dé
function cambiaLiteral(src, nombre, nuevo) {
  const a = src.indexOf("const " + nombre + "="); if (a < 0) throw new Error("no está const " + nombre);
  const i = a + ("const " + nombre + "=").length, f = finDe(src, i);
  return src.slice(0, i) + nuevo + src.slice(f);
}
// quita las sentencias de nivel superior (al principio de línea) que casan con re; re acaba en el corchete que abre
function quitaSentencias(src, re) {
  const g = new RegExp(re.source, "gm"); let out = "", i = 0, n = 0, m;
  while ((m = g.exec(src))) {
    if (m.index < i) { g.lastIndex = i; continue; }
    let f = finDe(src, m.index + m[0].length - 1);
    while (src[f] === ")") f++;
    if (src[f] === ";") f++;
    if (src[f] === "\r") f++;
    if (src[f] === "\n") f++;
    out += src.slice(i, m.index); i = f; g.lastIndex = f; n++;
  }
  return { src: out + src.slice(i), n };
}

// ---------- 1 · los datos tal como los ve la app ----------
const ev = contexto(SRC.map(f => [f, leer("js/" + f)]));
ev("scopeRules()");
const DB = ev("DB"), COORDS = ev("COORDS"), IMG = ev("IMG"), VENUEX = ev("VENUEX"), EXTRAS = ev("EXTRAS"), TRANSIT = ev("TRANSIT"), FUENTES = ev("FUENTES"), FESTIVOS = ev("FESTIVOS"), KEYCC = ev("KEYCC"), FEST_CC = ev("FEST_CC"), CLIMA = ev("CLIMA"), AEROPUERTO = ev("AEROPUERTO");
const KEYS = Object.keys(DB);
const nombres = {};
for (const k of KEYS) nombres[k] = [...new Set((DB[k] || []).concat(EXTRAS[k] || []).map(a => a.nm))];
const deCiudad = new Set(KEYS.flatMap(k => nombres[k]));
const pick = (obj, ns) => { const o = {}; for (const n of ns) if (Object.prototype.hasOwnProperty.call(obj, n)) o[n] = obj[n]; return o; };
const resto = obj => { const o = {}; for (const n of Object.keys(obj)) if (!deCiudad.has(n)) o[n] = obj[n]; return o; };
// reglas: las de una sola ciudad van a su archivo, con su posición original (i); las demás se quedan
const reglas = {}, globales = {};
for (const t of TABLAS) {
  globales[t] = { rs: [], ix: [] };
  ev(t).forEach((r, i) => {
    if (r.k) ((reglas[r.k] ||= {})[t] ||= []).push([i, r]);
    else { globales[t].rs.push(r); globales[t].ix.push(i); }
  });
}
const HERO_IMG = {};
for (const k of KEYS) { const s = (DB[k] || []).find(x => x.cat === "sight" && IMG[x.nm]); if (s) HERO_IMG[k] = IMG[s.nm]; }

// ---------- 2 · el código que se descarga al abrir, sin los datos de cada guía ----------
const js = {};
for (const f of SRC.concat(["app.js"])) js[f] = leer("js/" + f);
js["guias.js"] = cambiaLiteral(js["guias.js"], "DB", "{}");
js["festivos.js"] = cambiaLiteral(js["festivos.js"], "FESTIVOS", "{}");
js["clima.js"] = cambiaLiteral(js["clima.js"], "CLIMA", "{}");
js["aeropuertos.js"] = cambiaLiteral(js["aeropuertos.js"], "AEROPUERTO", "{}");
js["fuentes.js"] = cambiaLiteral(js["fuentes.js"], "FUENTES", JSON.stringify({ l: {}, s: Object.fromEntries(Object.entries(FUENTES.s).filter(([k]) => !KEYS.includes(k))) }));
js["fichas.js"] = cambiaLiteral(js["fichas.js"], "IMG", "{}");
js["motor.js"] = cambiaLiteral(js["motor.js"], "COORDS", "{}");
js["motor.js"] = cambiaLiteral(js["motor.js"], "TRANSIT", "{}");
for (const t of TABLAS) js["motor.js"] = cambiaLiteral(js["motor.js"], t, "RI(" + ser(globales[t].rs) + "," + JSON.stringify(globales[t].ix) + ")");
js["motor.js"] += "\n// posición original de cada regla en su tabla (tools/web/construir.js)\nfunction RI(a,ix){a.forEach((r,j)=>{r.i=ix[j];});return a;}\n";
const q = quitaSentencias(js["guias-mas.js"], /^(?:DB\.\w+=\[|DB\.\w+\.push\(|Object\.assign\((?:COORDS|VENUEX|TRANSIT),\{|(?:HOURS|CLOSED|SEASON|BOOK|CLUBN|DURX|HILLHOW)\.(?:push|unshift)\()/);
js["guias-mas.js"] = q.src
  + "\n// datos que no son de ninguna guía en concreto (tools/web/construir.js)\n"
  + "Object.assign(COORDS," + JSON.stringify(resto(COORDS)) + ");\n"
  + "Object.assign(IMG," + JSON.stringify(resto(IMG)) + ");\n"
  + "Object.assign(VENUEX," + JSON.stringify(resto(VENUEX)) + ");\n"
  + "Object.assign(TRANSIT," + JSON.stringify(Object.fromEntries(Object.entries(TRANSIT).filter(([k]) => !KEYS.includes(k)))) + ");\n";

// ---------- 3 · escribir dist/ ----------
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, "js"), { recursive: true });
fs.mkdirSync(path.join(OUT, "data/c"), { recursive: true });
const LAZY = {}, ciudades = {};
for (const k of KEYS) {
  const ns = nombres[k], rs = reglas[k] || {};
  const partes = ["db:" + JSON.stringify(DB[k]), "coords:" + JSON.stringify(pick(COORDS, ns)), "img:" + JSON.stringify(pick(IMG, ns)), "venuex:" + JSON.stringify(pick(VENUEX, ns))];
  if (TRANSIT[k]) partes.push("transit:" + JSON.stringify(TRANSIT[k]));
  if (CLIMA[k]) partes.push("clima:" + JSON.stringify(CLIMA[k]));
  if (AEROPUERTO[k]) partes.push("aero:" + JSON.stringify(AEROPUERTO[k]));
  { const cc = FEST_CC[KEYCC[k]] || KEYCC[k]; if (FESTIVOS[cc]) partes.push("fest:" + JSON.stringify([cc, FESTIVOS[cc]])); }
  if (FUENTES.s[k]) { const s = FUENTES.s[k], l = {}; for (const lid of new Set(Object.values(s))) l[lid] = FUENTES.l[lid]; partes.push("fuentes:" + JSON.stringify({ l, s })); }
  if (Object.keys(rs).length) partes.push("rules:{" + Object.entries(rs).map(([t, l]) => t + ":[" + l.map(([i, r]) => "[" + i + "," + ser(r) + "]").join(",") + "]").join(",") + "}");
  const txt = "CIUDAD(" + JSON.stringify(k) + ",{" + partes.join(",") + "});\n";
  LAZY[k] = huella(txt); ciudades[k] = txt;
  fs.writeFileSync(path.join(OUT, "data/c", k + "." + LAZY[k] + ".js"), txt);
}
js["ciudades-indice.js"] = "// generado por tools/web/construir.js: qué ciudades tienen guía (y la huella de su archivo) y una foto por guía\n"
  + "const LAZY_CITIES=" + JSON.stringify(LAZY) + ";\nconst HERO_IMG=" + JSON.stringify(HERO_IMG) + ";\n"
  // bytes de JavaScript del código fuente (todo cargado), para que la prueba de carga compare con el original
  + "const BUILD_SRC_BYTES=" + SRC.concat(["app.js"]).reduce((a, f) => a + Buffer.byteLength(leer("js/" + f)), 0) + ";\n";
const ver = {};
for (const [f, s] of Object.entries(js)) { fs.writeFileSync(path.join(OUT, "js", f), s); ver["js/" + f] = huella(s); }
fs.cpSync(path.join(ROOT, "css"), path.join(OUT, "css"), { recursive: true });
fs.cpSync(path.join(ROOT, "api"), path.join(OUT, "api"), { recursive: true });
fs.copyFileSync(path.join(ROOT, "vercel.json"), path.join(OUT, "vercel.json"));
for (const f of fs.readdirSync(path.join(ROOT, "css"))) ver["css/" + f] = huella(leer("css/" + f));
let html = leer("index.html");
if (!html.includes('<script src="js/base.js"></script>')) throw new Error("index.html no carga js/base.js como se esperaba");
html = html.replace('<script src="js/base.js"></script>', '<script src="js/base.js"></script>\n<script src="js/ciudades-indice.js"></script>');
html = html.replace(/(src|href)="((?:js|css)\/[\w.-]+\.(?:js|css))"/g, (m, a, f) => ver[f] ? `${a}="${f}?v=${ver[f]}"` : m);
fs.writeFileSync(path.join(OUT, "index.html"), html);
// web instalable y sin conexión: manifiesto, iconos y service worker con la lista de archivos de esta versión
fs.copyFileSync(path.join(ROOT, "manifest.webmanifest"), path.join(OUT, "manifest.webmanifest"));
fs.cpSync(path.join(ROOT, "img"), path.join(OUT, "img"), { recursive: true });
const pre = ["./", "index.html", "manifest.webmanifest", ...fs.readdirSync(path.join(ROOT, "img")).map(f => "img/" + f), ...Object.keys(ver).map(f => `${f}?v=${ver[f]}`)];
const swv = huella(pre.join("|") + html);
fs.writeFileSync(path.join(OUT, "sw.js"), leer("sw.js").replace("__VERSION__", swv).replace("__PRECACHE__", JSON.stringify(pre)));

// ---------- 4 · comprobación: dist/ con todas las guías cargadas = código fuente ----------
const orden = ["base.js", "ciudades-indice.js", "guias.js", "fichas.js", "motor.js", "guias-mas.js", "fuentes.js", "festivos.js", "clima.js", "aeropuertos.js"];
const ev2 = contexto(orden.map(f => [f, js[f]]).concat(KEYS.map(k => [k, ciudades[k]])));
const fallos = [];
for (const t of TABLAS) if (ser(ev(t)) !== ser(ev2(t))) fallos.push(t);
if (JSON.stringify(DB) !== JSON.stringify(ev2("DB"))) fallos.push("DB");
for (const [n, o] of [["COORDS", COORDS], ["IMG", IMG], ["VENUEX", VENUEX], ["TRANSIT", TRANSIT], ["EXTRAS", EXTRAS], ["FUENTES.s", FUENTES.s]]) {
  const o2 = ev2(n), ks = new Set(Object.keys(o).concat(Object.keys(o2)));
  for (const k of ks) if (JSON.stringify(o[k]) !== JSON.stringify(o2[k])) { fallos.push(n + "[" + k + "]"); break; }
}
for (const t of TABLAS) ev2(t).forEach((r, i) => { if (r.k && !KEYS.includes(r.k)) fallos.push(t + " con ciudad rara " + r.k); });
if (fallos.length) { console.error("dist/ NO coincide con el código fuente: " + fallos.slice(0, 10).join(", ")); process.exit(1); }

// ---------- 5 · resumen ----------
const kb = n => (n / 1024).toFixed(0) + " KB";
const bytes = s => Buffer.byteLength(s);
const antes = SRC.concat(["app.js"]).reduce((a, f) => a + bytes(leer("js/" + f)), 0);
const ahora = Object.values(js).reduce((a, s) => a + bytes(s), 0);
const tc = Object.values(ciudades).reduce((a, s) => a + bytes(s), 0);
const nr = Object.values(reglas).reduce((a, o) => a + Object.values(o).reduce((x, l) => x + l.length, 0), 0);
console.log(`dist/ listo y comprobado: ${KEYS.length} guías en data/c (${kb(tc)} en total; la media, ${kb(tc / KEYS.length)}).`);
console.log(`JavaScript al abrir: ${kb(antes)} → ${kb(ahora)} (${Math.round(100 * ahora / antes)} %). ${nr} reglas van con su ciudad; ${TABLAS.reduce((a, t) => a + globales[t].rs.length, 0)} se quedan para todas.`);
