// Sin conexión (web instalable): con el service worker de dist/, se abre la app, se planea un viaje a Oporto (se
// descarga su guía), se corta la red y se recarga: la app tiene que abrir y volver a planear Oporto sin internet.
// Se ejecuta desde run.js con el navegador (no dentro de la página, porque hay que cortar la red y recargar).
module.exports = async (browser, base) => {
  const out = [], mal = [];
  if (!/dist/.test(process.env.SIRVE || "dist")) return ">> todo bien · solo tiene sentido en dist/";
  const p = await browser.newPage(); const errs = []; p.on("pageerror", e => errs.push(e.message));
  await p.goto(base + "?sw=1", { waitUntil: "domcontentloaded" });
  await p.evaluate(() => navigator.serviceWorker.ready);
  await p.reload({ waitUntil: "domcontentloaded" }); // ya controlada por el service worker
  await p.evaluate(() => navigator.serviceWorker.ready);
  const n1 = await p.evaluate(async () => { await ensureCity("Oporto"); const g = generar("Oporto", 2, ["cultural"], "equi", "pareja", {}); return g.plan.flat().filter(s => s.a && s.a.real).length; });
  out.push(`Con red: Oporto, ${n1} paradas`);
  await new Promise(r => setTimeout(r, 1500));
  await p.setOfflineMode(true);
  let n2 = 0, ok = false;
  try {
    await p.reload({ waitUntil: "domcontentloaded" });
    await new Promise(r => setTimeout(r, 1500));
    ok = await p.evaluate(() => typeof generar === "function" && typeof LAZY_CITIES === "object");
    n2 = await p.evaluate(async () => { await ensureCity("Oporto"); const g = generar("Oporto", 2, ["cultural"], "equi", "pareja", {}); return g.plan.flat().filter(s => s.a && s.a.real).length; });
  } catch (e) { mal.push("sin red la app no abre: " + e.message.slice(0, 120)); }
  out.push(`Sin red: la app ${ok ? "abre" : "NO abre"}; Oporto, ${n2} paradas`);
  if (!ok) mal.push("sin red la app no abre");
  if (n2 < 8) mal.push("sin red no se puede volver a planear Oporto");
  await p.setOfflineMode(false);
  await p.evaluate(async () => { for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister(); for (const k of await caches.keys()) await caches.delete(k); });
  await p.close();
  return out.join("\n") + "\n" + mal.map(x => "MAL " + x).join("\n") + "\n>> " + (mal.length ? mal.length + " problemas" : "todo bien · funciona sin conexión");
};
