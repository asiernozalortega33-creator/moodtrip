// Lluvia, intercambiar días, pasar paradas a otro día y textos de al lado tras un cambio.
const out=[];let fail=0;const bad=m=>{fail++;out.push("MAL "+m);};
const sig=T=>JSON.stringify(T.days.map(D=>[D.d,D.type,D.slots.map(s=>(s.item?s.item.nm:s.cat)+"@"+(s.fixedAt||""))]));
const names=D=>D.slots.filter(s=>s.item).map(s=>s.item.nm);
let nRain=0,nSw=0,nSwNo=0,nMv=0,nStale=0,nEd=0;
for(const [c,mo,comp] of [["Barcelona",["relax","romantico","foto"],"pareja"],["París",["romantico","cultural"],"pareja"],["Lisboa",["foto","fiesta"],"amigos"],["Valencia",["relax","gastro"],"familia"],["Palma",["relax","foto"],"pareja"],["Tokio",["cultural"],"familia"],["Budapest",["relax","fiesta"],"amigos"],["Granada",["cultural"],"mayores"]]){
  const g=generar(c,5,mo,"equi",comp,{presup:"mid",inDate:"2027-05-10"});const T=g.trip;
  // 1 · lluvia: sin aplicar no toca nada; aplicado, cambia lo de fuera por algo cubierto y no crea problemas
  for(let d=0;d<T.dias;d++){const s0=sig(T),u0=T.used.size;const sw=rainSwaps(T,d,false);
    if(sig(T)!==s0||T.used.size!==u0)bad(`${c} día ${d+1}: mirar la lluvia cambia el día`);
    if(!sw.length)continue;const p0=dayProblems(T,T.days[d]).length;const r=applyEdit(T,{d,op:"rain"});nRain+=sw.length;
    if(!r.ok||r.swaps.length!==sw.length)bad(`${c} día ${d+1}: la lluvia no aplica lo que proponía`);
    if(dayProblems(T,T.days[d]).length>p0)bad(`${c} día ${d+1}: la lluvia crea problemas`);
    const left=T.days[d].slots.filter(s=>s.item&&s.cat==="sight"&&!s.user&&s.label!=="Excursión"&&sw.some(x=>x.from===s.item.nm));
    if(left.length)bad(`${c} día ${d+1}: sigue ${left[0].item.nm}`);}
  // 2 · intercambiar días: o se hace sin problemas nuevos y deshacerlo deja todo igual, o no se toca nada
  const mids=T.types.map((t,d)=>d).filter(d=>T.types[d]==="barrio"||T.types[d]==="excursion");
  for(const a of mids)for(const b of mids){if(b<=a)continue;const s0=sig(T);const p0=[a,b].map(d=>dayProblems(T,T.days[d]).length).reduce((x,y)=>x+y,0);
    const r=applyEdit(T,{d:a,op:"days",to:b});
    if(!r.ok){nSwNo++;if(sig(T)!==s0)bad(`${c}: el intercambio rechazado ${a+1}↔${b+1} deja cambios`);continue;}
    nSw++;if(T.days.some((D,k)=>D.d!==k))bad(`${c}: días mal numerados`);
    const p1=[a,b].map(d=>dayProblems(T,T.days[d]).length).reduce((x,y)=>x+y,0);if(p1>p0)bad(`${c}: el intercambio ${a+1}↔${b+1} crea problemas`);
    const r2=applyEdit(T,{d:a,op:"days",to:b});if(!r2.ok||sig(T)!==s0)bad(`${c}: intercambiar dos veces ${a+1}↔${b+1} no deja el viaje igual`);}
  if(applyEdit(T,{d:0,op:"days",to:mids[0]}).ok)bad(`${c}: deja mover el día de llegada`);
  // 3 · pasar una visita a otro día y 4 · textos de al lado
  for(let d=0;d<T.dias;d++){const D=T.days[d];
    const s=D.slots.find(x=>x.item&&x.cat==="sight"&&x.label!=="Excursión"&&!x.user);if(!s)continue;
    const to=[d+1,d-1].find(k=>T.days[k]&&T.types[k]!=="excursion");if(to==null)continue;
    const nm=s.item.nm,s0=sig(T);const r=applyEdit(T,{d,op:"mvday",i:D.slots.indexOf(s),ref:"i:"+nm,to});
    if(!r.ok){if(sig(T)!==s0)bad(`${c}: mover ${nm} rechazado deja cambios`);continue;}
    nMv++;if(!names(T.days[to]).includes(nm)||names(D).includes(nm))bad(`${c}: ${nm} no ha pasado al día ${to+1}`);
    if(dayProblems(T,T.days[to]).some(p=>p.s&&p.s.item&&p.s.item.nm===nm))bad(`${c}: ${nm} no cabe en el día ${to+1}`);
  }
  for(let d=0;d<T.dias;d++){const D=T.days[d];const s=D.slots.find(x=>x.item&&x.cat==="sight"&&x.label!=="Excursión"&&!x.user);if(!s)continue;
    const old=s.item.nm;if(!applyEdit(T,{d,op:"swap",i:D.slots.indexOf(s),ref:"i:"+old}).ok)continue;nEd++;
    D.slots.forEach(x=>{if(!x.item&&x.gen&&x.gen.t.includes(shortNm(old))){nStale++;bad(`${c} día ${d+1}: «${x.gen.t}» sigue nombrando ${old}`);}});}
}
out.push(`lluvia: ${nRain} visitas cambiadas a cubierto · días intercambiados: ${nSw} (${nSwNo} rechazados con motivo) · visitas pasadas a otro día: ${nMv} · cambios revisados: ${nEd}, textos viejos: ${nStale}`);
out.push(fail?`>> ${fail} FALLOS`:">> todo bien");
return out.join("\n");
