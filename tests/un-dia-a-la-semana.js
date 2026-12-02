// Un sitio que solo abre un día a la semana (CLOSED con seis días) tiene que caer ese día o quedarse fuera.
// Se prueba con un mercadillo de mentira en Ibiza que solo abre los miércoles (se quita al acabar).
const out=[];let fail=0;const bad=m=>{fail++;out.push("MAL "+m);};
const NM="Mercadillo de prueba de los miércoles";
const c0=COORDS["Dalt Vila"]||Object.values(COORDS).find(Boolean);
DB.ibiza.push({cat:"sight",nm:NM,m:["compras","foto","relax","fiesta","gastro","cultural"],kind:"mercado",d:"Solo los miércoles.",q:"x"});
COORDS[NM]=[c0[0]+0.001,c0[1]+0.001];
const rule=[new RegExp("^"+NM+"$","i"),[0,1,2,4,5,6],"todos los días menos el miércoles"];CLOSED.unshift(rule);
try{
  for(const [dt,dias] of [["2027-06-14",5],["2027-06-15",4],["2027-06-17",4],["2027-06-14",2],["2027-06-21",6],["2027-06-28",3]]){
    const g=generar("Ibiza",dias,["compras","fiesta","gastro"],"equi","amigos",{presup:"mid",inDate:dt});
    let where=null;g.plan.forEach((day,i)=>day.forEach(s=>{if(s.a&&s.a.t===NM)where=i;}));
    // si el miércoles es un día en la ciudad (no de excursión ni de vuelta), el mercadillo tiene que estar
    const mie=g.trip.days.find(D=>D.wd===3);
    if(where==null){out.push(`${dt} (${dias} días): fuera del plan${mie?" (el miércoles es día de "+mie.type+")":""}`);
      if(mie&&mie.type==="barrio")bad(`${dt}: el miércoles es día en la ciudad y el mercadillo no sale`);continue;}
    const d0=new Date(dt+"T12:00:00");
    const wd=new Date(d0.getTime()+where*864e5).getDay();
    out.push(`${dt} (${dias} días): día ${where+1}, ${WDN[wd]}`);
    if(wd!==3)bad(`${dt}: el mercadillo cae en ${WDN[wd]}`);
  }
}finally{DB.ibiza.pop();delete COORDS[NM];CLOSED.splice(CLOSED.indexOf(rule),1);}
out.push(fail?`>> ${fail} FALLOS`:">> todo bien");
return out.join("\n");
