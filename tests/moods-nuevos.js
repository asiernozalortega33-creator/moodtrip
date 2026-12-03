// Moods nuevos (Bienestar, Playa, Arquitectura, Vino), que salen del tipo de sitio. Solo se sugieren en una ciudad
// cuando hay sitios de verdad que los respaldan, y al elegirlos el plan los lleva.
const out = [], mal = [];
await ensureCity("Budapest"); await ensureCity("Barcelona"); await ensureCity("Oslo"); await ensureCity("Burdeos");
const A = (k, moods) => moodAdvice(k, { moods, compania: "pareja", dias: 4, presup: "mid" });
const bu = A("budapest", ["relax"]).all.bienestar, bc = A("barcelona", ["cultural"]).all.arquitectura, os = A("oslo", ["relax"]).all.playa, bd = A("burdeos", ["gastro"]).all.vino;
out.push(`Budapest · bienestar: encaje ${bu.score}, ${bu.n} sitios (${bu.top.join(", ")})`);
out.push(`Barcelona · arquitectura: encaje ${bc.score}, ${bc.n} sitios (${bc.top.join(", ")})`);
out.push(`Burdeos · vino: encaje ${bd.score}, ${bd.n} sitios (${bd.top.join(", ")})`);
out.push(`Oslo · playa: encaje ${os.score}, ${os.n} sitios`);
if (bu.avail < .7 || !bu.top.some(n => /sz[ée]chenyi|gell[ée]rt|ba[ñn]os|rudas|termas/i.test(n))) mal.push("en Budapest, bienestar debería tener los balnearios");
if (bc.avail < .7) mal.push("en Barcelona, arquitectura debería encajar");
if (bd.avail < .7) mal.push("en Burdeos, vino debería encajar");
if (A("oslo", ["relax"]).sugg.some(r => r.id === "playa")) mal.push("en Oslo no debería sugerirse playa");
const sug = A("budapest", ["relax", "romantico"]).sugg.map(r => r.id);
out.push(`Sugerencias en Budapest (relax + romántico): ${sug.join(", ") || "ninguna"}`);
const g = generar("Budapest", 3, ["bienestar", "cultural"], "equi", "pareja", { inDate: "2027-05-11" });
const n = g.plan.flat().filter(s => s.a && s.a.real && /sz[ée]chenyi|gell[ée]rt|rudas|ba[ñn]os|termas/i.test(s.a.t)).length;
out.push(`Viaje a Budapest con «Bienestar»: ${n} balnearios en el plan`);
if (!n) mal.push("con «Bienestar», el viaje a Budapest no lleva ningún balneario");
let prob = 0; g.trip.days.forEach(D => prob += dayProblems(g.trip, D).length); if (prob) mal.push(`${prob} problemas en el validador`);
return out.join("\n") + "\n" + mal.map(x => "MAL " + x).join("\n") + "\n>> " + (mal.length ? mal.length + " problemas" : "todo bien · moods nuevos con sitios que los respaldan");
