// Exportar el viaje: calendario (.ics) con cada parada a su hora (pasada a UTC con la zona y el horario de verano del
// destino) y avisos para reservar; mapa (.gpx) con las paradas.
const out = [], mal = [];
const g = generar("Barcelona", 3, ["cultural", "gastro"], "equi", "pareja", { inDate: "2027-07-14" });
const G = tripGuide(g.trip, g.plan);
const ics = tripICS(g.trip, g.plan, G), gpx = tripGPX(g.trip, g.plan);
if (!ics) return "MAL no se genera el .ics\n>> 1 problemas";
const ev = ics.split("BEGIN:VEVENT").length - 1, res = (ics.match(/SUMMARY:Reservar/g) || []).length;
const paradas = g.plan.flat().filter(s => s.a && s.time && !s.a.marker).length;
out.push(`.ics: ${ev} eventos (${paradas} paradas + ${res} avisos de reserva); .gpx: ${(gpx.match(/<wpt /g) || []).length} puntos`);
if (ev !== paradas + res) mal.push("no salen todas las paradas en el calendario");
if (!/^BEGIN:VCALENDAR\r\n/.test(ics) || !/END:VCALENDAR\r\n$/.test(ics)) mal.push(".ics mal formado");
if (ics.split("\r\n").some(l => l.length > 75)) mal.push("líneas de más de 75 caracteres en el .ics");
// Barcelona en julio: UTC+2. Una parada a las 10:00 locales es 08:00Z
const s10 = g.plan[1].find(s => s.a && s.time && !s.a.marker);
const m = s10 && ics.match(new RegExp("SUMMARY:[^\\r]*" + s10.a.t.slice(0, 12).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
const dt = s10 && ics.split("BEGIN:VEVENT").find(b => b.includes(s10.a.t.slice(0, 12)));
const st = dt && (dt.match(/DTSTART:(\d{8}T\d{4})/) || [])[1];
const [h, mi] = s10.time.split(":").map(Number), esperado = `20270715T${String((h - 2 + 24) % 24).padStart(2, "0")}${String(mi).padStart(2, "0")}`;
out.push(`Día 2, ${s10.a.t} a las ${s10.time} (Barcelona) → ${st}Z`);
if (st !== esperado) mal.push(`hora UTC mal: ${st}, esperaba ${esperado}`);
if (!/<gpx version="1.1"/.test(gpx) || !(gpx.match(/<wpt /g) || []).length) mal.push(".gpx vacío o mal formado");
const sinFecha = tripICS(generar("Barcelona", 2, ["cultural"], "equi", "pareja", {}).trip, [], null);
if (sinFecha) mal.push("sin fecha no debería salir calendario");
return out.join("\n") + "\n" + mal.map(x => "MAL " + x).join("\n") + "\n>> " + (mal.length ? mal.length + " problemas" : "todo bien · calendario y mapa");
