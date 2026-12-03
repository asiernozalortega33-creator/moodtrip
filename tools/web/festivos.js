// Genera js/festivos.js: los festivos nacionales de cada país con guía, de este año y los dos siguientes, de
// Nager.Date (https://date.nager.at, gratis y sin clave). Solo los nacionales (los regionales cambian de una ciudad a
// otra y no los sabemos por ciudad). Kosovo no está en Nager.Date: se queda sin festivos y se dice.
//   node tools/web/festivos.js
// tests/caducidades.js falla si los festivos no cubren los próximos 12 meses: hay que pasarlo una vez al año.
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "../..");
// clave de LOCALES → código ISO de Nager.Date
const PAISES = "ES PT IT FR HU CZ AT DE NL BE GB IE DK SE GR TR PL HR KR JP US CH MA MX AR IS NO MT EE LV LT FI SI SK LU MC CY RO BG RS BA ME AL MK XK MD AD SM LI BY GE AM AZ".split(" ");
const y0 = new Date().getFullYear(), AÑOS = [y0, y0 + 1, y0 + 2];
// nombres en castellano de los festivos más comunes; el resto sale como «Festivo nacional»
const ES = [[/^new year'?s day/i, "Año Nuevo"], [/^new year'?s eve/i, "Nochevieja"], [/epiphany|three kings/i, "Reyes"], [/^good friday/i, "Viernes Santo"],
  [/maundy thursday|holy thursday/i, "Jueves Santo"], [/^easter sunday|^easter$/i, "Domingo de Pascua"], [/^easter monday/i, "Lunes de Pascua"],
  [/labou?r day|may day|international workers/i, "Día del Trabajo"], [/ascension/i, "Ascensión"], [/whit monday|pentecost monday/i, "Lunes de Pentecostés"],
  [/^whit sunday|^pentecost$/i, "Pentecostés"], [/corpus christi/i, "Corpus Christi"], [/assumption/i, "Asunción"], [/all saints/i, "Todos los Santos"],
  [/immaculate conception/i, "Inmaculada Concepción"], [/christmas eve/i, "Nochebuena"], [/christmas day|^christmas$/i, "Navidad"],
  [/st\.? stephen|boxing day|second day of christmas/i, "San Esteban"], [/independence day/i, "Día de la Independencia"],
  [/constitution day/i, "Día de la Constitución"], [/national day|national holiday/i, "Fiesta nacional"], [/bank holiday/i, "Festivo bancario"],
  [/victory day/i, "Día de la Victoria"], [/liberation day/i, "Día de la Liberación"], [/republic day/i, "Día de la República"],
  [/thanksgiving/i, "Acción de Gracias"], [/memorial day/i, "Memorial Day"], [/eid al-fitr|ramadan feast|end of ramadan/i, "Fin del Ramadán"],
  [/eid al-adha|sacrifice/i, "Fiesta del Sacrificio"]];
const nombre = n => (ES.find(([re]) => re.test(n)) || [, "Festivo nacional"])[1];
(async () => {
  const out = {}, sin = [];
  for (const cc of PAISES) {
    const dias = {};
    for (const y of AÑOS) {
      let r = null;
      try { r = await fetch(`https://date.nager.at/api/v3/PublicHolidays/${y}/${cc}`, { signal: AbortSignal.timeout(20000) }); } catch (e) {}
      if (!r || r.status !== 200) continue;
      for (const h of await r.json()) if (h.global !== false && (!h.types || h.types.includes("Public"))) dias[h.date] = nombre(h.name);
      await new Promise(r => setTimeout(r, 150));
    }
    if (Object.keys(dias).length) out[cc] = dias; else sin.push(cc);
  }
  const txt = "// generado por tools/web/festivos.js (Nager.Date): festivos nacionales por país, " + AÑOS.join(", ") + "\n"
    + "// FESTIVOS[país][\"AAAA-MM-DD\"] = nombre. En festivo, el motor aplica el horario y los cierres del domingo.\n"
    + "const FESTIVOS=" + JSON.stringify(out) + ";\nconst FESTIVOS_HASTA=" + JSON.stringify(`${AÑOS[2]}-12-31`) + ";\n";
  fs.writeFileSync(path.join(ROOT, "js/festivos.js"), txt);
  console.log(`js/festivos.js: ${Object.keys(out).length} países, ${Object.values(out).reduce((a, d) => a + Object.keys(d).length, 0)} festivos, ${(txt.length / 1024).toFixed(0)} KB${sin.length ? `; sin datos: ${sin.join(", ")}` : ""}`);
})();
