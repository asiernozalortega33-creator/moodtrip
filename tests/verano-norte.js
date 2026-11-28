// Latitudes altas: en verano el sol se pone después de cenar (o casi no se pone) y en invierno a media tarde.
// La cena va a su hora, el atardecer después; si no anochece, no hay atardecer; y nunca se llega a él con el sol puesto.
const out=[];let fail=0;const bad=m=>{fail++;out.push("MAL "+m);};
const hm=m=>`${Math.floor(m/60)%24}:${String(m%60).padStart(2,"0")}`;
const C=[["Reikiavik","2027-06-21"],["Reikiavik","2027-08-10"],["Reikiavik","2027-12-15"],["Estocolmo","2027-06-20"],["Edimburgo","2027-06-20"],["Estocolmo","2027-01-20"],["Copenhague","2027-06-20"]];
for(const [c,dt] of C){
  const g=generar(c,3,["romantico","foto"],"equi","pareja",{presup:"mid",inDate:dt});const T=g.trip;
  const din=tmin(LOCALES[T.cc].dinner);
  T.days.forEach(D=>{const s=runSchedule(D,T);
    const sun=s.find(x=>x.slot.cat==="atardecer"),cena=s.find(x=>x.slot.cat==="cena");
    if(sun&&D.ss>tmin("22:50"))bad(`${c} ${dt} D${D.d+1}: hay atardecer aunque el sol se pone a las ${hm(D.ss)}`);
    if(cena&&cena.start>din+45)bad(`${c} ${dt} D${D.d+1}: cena a las ${hm(cena.start)} (allí se cena a las ${LOCALES[T.cc].dinner})`);
    if(sun&&D.ss!=null&&sun.start>D.ss-10)bad(`${c} ${dt} D${D.d+1}: se llega al atardecer (${hm(sun.start)}) con el sol puesto (${hm(D.ss)})`);
    dayProblems(T,D).forEach(p=>bad(`${c} ${dt} D${D.d+1}: ${p.t}`));
    if(D.d===1)out.push(`${c} ${dt}: sol ${D.ss==null?"—":hm(D.ss)} · cena ${cena?hm(cena.start):"—"} · atardecer ${sun?hm(sun.start)+" ("+sun.slot.item.nm+")":"no"}`);
  });
}
out.push(fail?`>> ${fail} FALLOS`:">> todo bien");
return out.join("\n");
