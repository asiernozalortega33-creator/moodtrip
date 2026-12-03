// Datos con fecha de caducidad: «en obras hasta 2027», «en 2026, del 28 de noviembre al 7 de enero», «cerrado hasta mayo de 2027»…
// Lee los textos de todas las guías hechas a mano (descripciones y textos de temporadas, cierres, reservas, discotecas y transporte),
// saca las fechas que mencionan y FALLA cuando una ya ha pasado: hay que volver a comprobar ese dato (fechas del año nuevo,
// si reabrió, etc.). También avisa (sin fallar) de lo que caduca en los próximos 60 días.
// No cuenta lo que es historia («abrió en 2026», «reabrió en abril de 2026», «Michelin 2026», «desde enero de 2026»).
const HOY = new Date(); HOY.setHours(0, 0, 0, 0);
const MES = { enero: 1, febrero: 2, marzo: 3, abril: 4, mayo: 5, junio: 6, julio: 7, agosto: 8, septiembre: 9, setiembre: 9, octubre: 10, noviembre: 11, diciembre: 12 };
const MESRE = Object.keys(MES).join("|");
const PASADO = new RegExp("\\b(abri[óo]|reabri[óo]|reabiert|restaurad|renovad|trasladad|rehabilitad|valorad|gault|falstaff|time out|lonely planet|tripadvisor|inaugur|estren|naci[óo]|fundad|construid|terremoto|michelin|estrellas?|bib gourmand|premi|ganador|elegid|nombrad|50 best|world'?s|ranking|lista de|desde (?:(?:el )?\\d{1,2} de )?(?:(?:" + MESRE + ") )?(?:de )?20\\d\\d|act\\.|actualizad|revisad|consultad|seg[uú]n|guía de 20|edici[oó]n de 20|temporada 20\\d\\d-)", "i");
const fin = (y, m, d) => new Date(y, m - 1, d || new Date(y, m, 0).getDate());
function caduca(frase) {
  const ys = [...frase.matchAll(/\b(202\d)\b/g)].map(m => +m[1]); if (!ys.length) return null;
  if (PASADO.test(frase)) return null;
  const Y = Math.max(...ys);
  const fechas = []; let ultimoMes = 0, y = Math.min(...ys);
  for (const m of frase.matchAll(new RegExp(`\\b(\\d{1,2}) de (${MESRE})(?: de (20\\d\\d))?|\\b(${MESRE}) de (20\\d\\d)`, "gi"))) {
    if (m[1]) { const mm = MES[m[2].toLowerCase()]; if (m[3]) y = +m[3]; else if (mm < ultimoMes) y++; ultimoMes = mm; fechas.push(fin(y, mm, +m[1])); }
    else { const mm = MES[m[4].toLowerCase()]; y = +m[5]; ultimoMes = mm; fechas.push(fin(y, mm)); }
  }
  if (fechas.length) return new Date(Math.max(...fechas));
  return fin(Y, 12);
}
const textos = [];
for (const k in DB) { if (isAuto(k)) continue; for (const a of DB[k] || []) textos.push([k, a.nm, a.d || ""]); }
const T = { SEASON: 2, CLOSED: 2, BOOK: 2, CLUBN: 2 };
for (const [t, i] of Object.entries(T)) for (const r of RULE_TABLES()[t]) if (typeof r[i] === "string") textos.push([r.k || "—", `${t} ${r[0]}`, r[i]]);
for (const k in TRANSIT) textos.push([k, "transporte", TRANSIT[k]]);
const caducados = [], pronto = []; let conFecha = 0;
const dmy = d => d.toISOString().slice(0, 10);
for (const [k, nm, txt] of textos) {
  for (const frase of txt.split(/(?<=[.;])\s+|\s+—\s+/)) {
    const f = caduca(frase); if (!f) continue; conFecha++;
    const linea = `${k} · ${nm} · caduca ${dmy(f)}: «${frase.trim().slice(0, 140)}»`;
    if (f < HOY) caducados.push(linea); else if (f - HOY < 60 * 864e5) pronto.push(linea);
  }
}
return `Frases con fecha revisadas: ${conFecha}\n` + (pronto.length ? "Caducan en los próximos 60 días:\n" + pronto.map(x => "  · " + x).join("\n") + "\n" : "")
  + caducados.map(x => "MAL caducado · " + x).join("\n")
  + "\n>> " + (caducados.length ? caducados.length + " datos caducados: hay que volver a comprobarlos" : "todo bien · ningún dato con fecha ha caducado");
