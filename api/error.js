// Errores de JavaScript de quien usa la web, para verlos en los registros de Vercel (Runtime Logs) y arreglarlos.
// Sin datos personales: el mensaje, el archivo (sin parámetros), la línea, la página y el navegador con su versión.
// GET /api/error?m=mensaje&f=archivo&l=línea&p=/&b=Chrome/131
module.exports = async (req, res) => {
  const q = req.query || {};
  const limpio = (s, n) => String(s || "").replace(/[\r\n\t]+/g, " ")
    .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, "[email]").replace(/\b\d{6,}\b/g, "[número]").slice(0, n);
  const e = { m: limpio(q.m, 300), f: limpio(q.f, 80).replace(/[?#].*$/, ""), l: limpio(q.l, 8), p: limpio(q.p, 60), b: limpio(q.b, 30) };
  if (e.m) console.error("[error-cliente] " + JSON.stringify(e));
  res.setHeader("Cache-Control", "no-store");
  return res.status(200).json({ ok: true });
};
