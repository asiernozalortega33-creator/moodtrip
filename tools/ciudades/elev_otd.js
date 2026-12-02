// Igual que tools/ciudades/elev.js, pero con OpenTopoData (eudem25m; si no hay dato, mapzen).
// Para cuando Open-Meteo responde «Daily API request limit exceeded».
//   node tools/ciudades/elev_otd.js . <lote>      (desde la raíz del repo; luego, si hace falta, elev.js --plano-sitio)
const fs=require("fs"),path=require("path");
const R=process.argv[2],N=process.argv[3];
const A=path.join(R,"tools","ciudades"),P=path.join(R,"js","motor.js"),EA=path.join(A,"elev_all.json");
const all=JSON.parse(fs.readFileSync(EA,"utf8"));
function block(){
  const by={};all.forEach(x=>{if(x.e!=null)(by[x.k]=by[x.k]||[]).push(x);});
  const E0={},REL={};
  for(const k in by){const es=by[k].map(x=>x.e).sort((a,b)=>a-b);const med=Math.round(es[Math.floor(es.length/2)]);E0[k]=med;
    by[k].forEach(x=>{const r=Math.round((x.e-med)/5)*5;if(Math.abs(r)>=20)REL[x.n]=r;});}
  const b="/*ELEV-DATA*/\nconst ELEV0="+JSON.stringify(E0)+";\nconst ELEV="+JSON.stringify(REL)+";\n/*/ELEV-DATA*/";
  let s=fs.readFileSync(P,"utf8");const i=s.indexOf("/*ELEV-DATA*/"),j=s.indexOf("/*/ELEV-DATA*/");if(i<0||j<0)throw new Error("sin marcador ELEV-DATA");
  s=s.slice(0,i)+b+s.slice(j+"/*/ELEV-DATA*/".length);fs.writeFileSync(P,s);
  console.log("ELEV-DATA:",Object.keys(REL).length,"sitios con cuesta;",Object.keys(E0).length,"ciudades");
}
function report(keys){for(const k of keys){const xs=all.filter(x=>x.k===k&&x.e!=null),es=xs.map(x=>x.e).sort((a,b)=>a-b),med=es[Math.floor(es.length/2)];
  console.log(k,"mediana",med,"·",xs.filter(x=>Math.abs(x.e-med)>=20).map(x=>x.n+" "+Math.round(x.e-med)).join(", ")||"llana");}}
(async()=>{
  const o=JSON.parse(fs.readFileSync(path.join(A,"lotes",N+".coords.json"),"utf8"));
  const neu=[];for(const k in o)o[k].forEach(([n,la,lo])=>neu.push({k,n,la,lo}));
  for(let i=0;i<neu.length;i+=90){const B=neu.slice(i,i+90);
    const u="https://api.opentopodata.org/v1/eudem25m,mapzen?locations="+B.map(x=>x.la+","+x.lo).join("|");
    const j=await (await fetch(u)).json();if(!j.results)throw new Error(JSON.stringify(j));
    j.results.forEach((r,t)=>B[t].e=r.elevation==null?null:Math.round(r.elevation*10)/10);
    await new Promise(r=>setTimeout(r,1500));}
  const names=new Set(neu.map(x=>x.n));const merged=all.filter(x=>!names.has(x.n)).concat(neu);all.length=0;all.push(...merged);
  fs.writeFileSync(EA,JSON.stringify(all));report(Object.keys(o));block();
})().catch(e=>{console.error("ERROR",e.message);process.exit(1);});
