// Altitudes de un lote (Open-Meteo, gratis, sin clave) y el bloque ELEV-DATA de js/motor.js.
//   node tools/ciudades/elev.js <lote>                 → pide las altitudes, las une a elev_all.json y regenera el bloque
//   node tools/ciudades/elev.js <lote> --plano <clave>  → aplana una ciudad entera (el modelo de terreno mide EDIFICIOS
//                                                         en ciudades de rascacielos o muy densas: Nueva York, Buenos Aires)
//   node tools/ciudades/elev.js <lote> --plano-sitio "Nombre exacto"   → aplana un sitio suelto
//   node tools/ciudades/elev.js --solo-bloque         → regenera el bloque ELEV-DATA sin pedir altitudes
// Mira la salida: lo que está a ±20 m o más de la mediana cuenta como cuesta. Si una cuesta es un edificio, aplánala.
const fs=require("fs"),path=require("path");
const A=__dirname,P=path.join(A,"..","..","js","motor.js"),EA=path.join(A,"elev_all.json");
const [N,flag,arg]=process.argv.slice(2);
const all=JSON.parse(fs.readFileSync(EA,"utf8"));
function block(){
  const by={};all.forEach(x=>{if(x.e!=null)(by[x.k]=by[x.k]||[]).push(x);});
  const E0={},REL={};
  // la referencia (ELEV0) es la mediana de los sitios de la ciudad SIN las excursiones, que suelen quedar lejos y más
  // altas (Jungfraujoch, Lago Blanco…) y sacaban el pueblo «cuesta abajo»; si quedan menos de 3, con todas
  for(const k in by){const urb=by[k].filter(x=>!/^Excursi/.test(x.n)),src=urb.length>=3?urb:by[k];
    const es=src.map(x=>x.e).sort((a,b)=>a-b);const med=Math.round(es[Math.floor(es.length/2)]);E0[k]=med;
    by[k].forEach(x=>{const r=Math.round((x.e-med)/5)*5;if(Math.abs(r)>=20)REL[x.n]=r;});}
  const b="/*ELEV-DATA*/\nconst ELEV0="+JSON.stringify(E0)+";\nconst ELEV="+JSON.stringify(REL)+";\n/*/ELEV-DATA*/";
  let s=fs.readFileSync(P,"utf8");const i=s.indexOf("/*ELEV-DATA*/"),j=s.indexOf("/*/ELEV-DATA*/");if(i<0||j<0)throw new Error("sin marcador ELEV-DATA");
  s=s.slice(0,i)+b+s.slice(j+"/*/ELEV-DATA*/".length);fs.writeFileSync(P,s);
  console.log("ELEV-DATA:",Object.keys(REL).length,"sitios con cuesta;",Object.keys(E0).length,"ciudades");
}
function report(keys){for(const k of keys){const xs=all.filter(x=>x.k===k&&x.e!=null),es=xs.map(x=>x.e).sort((a,b)=>a-b),med=es[Math.floor(es.length/2)];
  console.log(k,"mediana",med,"·",xs.filter(x=>Math.abs(x.e-med)>=20).map(x=>x.n+" "+Math.round(x.e-med)).join(", ")||"llana");}}
(async()=>{
  if(N==="--solo-bloque"){block();return;}
  const o=JSON.parse(fs.readFileSync(path.join(A,"lotes",N+".coords.json"),"utf8"));
  if(flag==="--plano"||flag==="--plano-sitio"){
    const xs=all.filter(x=>flag==="--plano"?x.k===arg:x.n===arg);if(!xs.length)throw new Error("no encuentro "+arg);
    const k=xs[0].k,es=all.filter(x=>x.k===k&&x.e!=null).map(x=>x.e).sort((a,b)=>a-b),med=es[Math.floor(es.length/2)];
    xs.forEach(x=>x.e=med);fs.writeFileSync(EA,JSON.stringify(all));console.log("aplanado:",xs.length,"sitio(s) de",k);report([k]);block();return;}
  const neu=[];for(const k in o)o[k].forEach(([n,la,lo])=>neu.push({k,n,la,lo}));
  for(let i=0;i<neu.length;i+=90){const B=neu.slice(i,i+90);
    const u=`https://api.open-meteo.com/v1/elevation?latitude=${B.map(x=>x.la).join(",")}&longitude=${B.map(x=>x.lo).join(",")}`;
    const j=await (await fetch(u)).json();if(!j.elevation)throw new Error(JSON.stringify(j));j.elevation.forEach((e,t)=>B[t].e=e);
    await new Promise(r=>setTimeout(r,1500));}
  const names=new Set(neu.map(x=>x.n));const merged=all.filter(x=>!names.has(x.n)).concat(neu);all.length=0;all.push(...merged);
  fs.writeFileSync(EA,JSON.stringify(all));report(Object.keys(o));block();
})().catch(e=>{console.error("ERROR",e.message);process.exit(1);});
