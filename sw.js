// MoodTrip · funciona sin conexión (web instalable). Lo genera tools/web/construir.js en dist/sw.js con la lista de
// archivos de esta versión. Guarda la app al instalarse, cada guía y lo que devuelve Wikidata cuando se usan, y las
// librerías de fuera (mapas, fuentes). Las teselas del mapa NO se guardan aquí (para el mapa sin conexión, el .gpx
// de «Antes de ir» abre en Organic Maps u OsmAnd). Lo que no esté guardado, sin conexión, no está.
const V = "__VERSION__", PRE = __PRECACHE__;
const APP = "mt-app-" + V, DATA = "mt-datos", EXT = "mt-fuera";
self.addEventListener("install", e => { e.waitUntil(caches.open(APP).then(c => c.addAll(PRE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("mt-app-") && k !== APP).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
const red = async (cache, req) => { const r = await fetch(req); if (r && (r.ok || r.type === "opaque")) (await caches.open(cache)).put(req, r.clone()); return r; };
const primeroGuardado = async (cache, req) => (await caches.match(req)) || red(cache, req);
const guardadoYActualiza = async (cache, req) => { const g = await caches.match(req); const n = red(cache, req).catch(() => g); return g || n; };
self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET") return;
  const u = new URL(req.url);
  if (u.origin === location.origin) {
    if (u.pathname.startsWith("/api/places")) return e.respondWith(guardadoYActualiza(DATA, req));
    if (u.pathname.startsWith("/api/")) return; // rutas, vuelos, eventos y errores: siempre en directo
    if (u.pathname.startsWith("/data/c/")) return e.respondWith(primeroGuardado(DATA, req));
    if (req.mode === "navigate") return e.respondWith(fetch(req).catch(async () => (await caches.match("./")) || caches.match("index.html")));
    return e.respondWith(primeroGuardado(APP, req));
  }
  if (/(^|\.)(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com)$/.test(u.hostname)) return e.respondWith(guardadoYActualiza(EXT, req));
});
