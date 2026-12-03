// Accesibilidad de la web (WCAG 2.1/2.2 AA) con axe-core en las pantallas principales: portada, «¿A dónde vamos?»,
// moods, «Afinemos tu viaje», itinerario, ficha de una parada y «Antes de ir». Falla con cualquier problema «serious» o
// «critical»; los «moderate» se listan como aviso.
const fs = require("fs"), path = require("path");
const AXE = fs.readFileSync(path.join(__dirname, "node_modules/axe-core/axe.min.js"), "utf8");
module.exports = async (browser, base) => {
  const out = [], mal = [];
  const p = await browser.newPage(); await p.setViewport({ width: 1280, height: 900 });
  const run = async (nombre, prep) => {
    if (prep) await prep();
    const scr = await p.evaluate(() => (document.querySelector(".scr.active") || {}).id || "?");
    await p.addScriptTag({ content: AXE }).catch(() => {});
    const r = await p.evaluate(async () => {
      const res = await axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] }, resultTypes: ["violations"] });
      return res.violations.map(v => ({ id: v.id, imp: v.impact, n: v.nodes.length, help: v.help, eg: v.nodes.slice(0, 2).map(n => n.target.join(" ")).join(" | ") }));
    });
    const graves = r.filter(v => v.imp === "serious" || v.imp === "critical");
    out.push(`${nombre} [${scr}]: ${r.length ? r.map(v => `${v.id} (${v.imp}, ${v.n})`).join(", ") : "sin problemas"}`);
    graves.forEach(v => mal.push(`${nombre} · ${v.id}: ${v.help} (${v.n}× ej.: ${v.eg})`));
  };
  await p.goto(base, { waitUntil: "domcontentloaded" }); await new Promise(r => setTimeout(r, 1500));
  await run("Portada");
  const pantalla = () => p.evaluate(() => (document.querySelector(".scr.active") || {}).id);
  await p.goto(base + "?r=1#demo=Lisboa/3/cultural/mood", { waitUntil: "domcontentloaded" }); await new Promise(r => setTimeout(r, 1500));
  await run("Moods");
  await p.goto(base + "?r=2#demo=Lisboa/3/cultural,gastro/prefs", { waitUntil: "domcontentloaded" }); await new Promise(r => setTimeout(r, 2500));
  await run("Afinemos tu viaje");
  await p.goto(base + "?r=3#demo=Lisboa/3/cultural,gastro/itin/2027-05-10", { waitUntil: "domcontentloaded" }); await new Promise(r => setTimeout(r, 12000));
  await run("Itinerario");
  await run("Ficha de una parada", async () => { await p.evaluate(() => { const r = [...document.querySelectorAll(".dn")].find(x => !/Llegada|Vuelta/.test(x.textContent)); if (r) r.closest("[class]").click(); }); await new Promise(r => setTimeout(r, 800)); });
  await p.evaluate(() => document.getElementById("modal").classList.remove("show"));
  await run("Antes de ir", async () => { await p.evaluate(() => { const g = document.querySelector('.day-item.day-guide[data-k="guide"]'); if (g) g.click(); }); await new Promise(r => setTimeout(r, 800)); });
  await p.close();
  return out.join("\n") + "\n" + mal.map(x => "MAL " + x).join("\n") + "\n>> " + (mal.length ? mal.length + " problemas graves de accesibilidad" : "todo bien · sin problemas graves de accesibilidad (axe, WCAG AA)");
};
