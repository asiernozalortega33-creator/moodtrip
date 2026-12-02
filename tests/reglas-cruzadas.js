// Reglas de horario, cierre, temporada, reserva y noches de discoteca que casan con sitios de MÁS DE UNA ciudad.
// Las reglas van por nombre de sitio; si una regla pensada para una ciudad pilla un sitio de otra (p. ej. /belvedere/i
// del palacio de Viena con un restaurante «Belvedere» de Ohrid), ese sitio hereda un horario que no es el suyo.
// Solo mira guías hechas a mano (no las automáticas). Las excursiones no cuentan: hoursOf las ignora.
const tablas={HOURS,CLOSED,SEASON,BOOK,CLUBN};
const sitios=[];for(const k in DB){if(isAuto(k))continue;(DB[k]||[]).forEach(a=>{if(!/^Excursi/.test(a.nm))sitios.push([k,a]);});}
// Una regla con alternativas (/sitio a|sitio b/) agrupa a propósito sitios con el mismo dato (p. ej. discotecas que
// abren las mismas noches): se mira cada alternativa por separado.
function alternativas(re){const s=re.source,out=[];let d=0,cl=false,cur="";
  for(let i=0;i<s.length;i++){const c=s[i];
    if(c==="\\"){cur+=c+s[++i];continue;}
    if(c==="["&&!cl)cl=true;else if(c==="]"&&cl)cl=false;
    else if(!cl&&c==="(")d++;else if(!cl&&c===")")d--;
    if(c==="|"&&d===0&&!cl){out.push(cur);cur="";}else cur+=c;}
  out.push(cur);return out.map(x=>new RegExp(x,re.flags));}
const malas=[];
for(const [t,T] of Object.entries(tablas)){
  T.flatMap(r=>alternativas(r[0]).map(re=>[re])).forEach(r=>{
    const re=r[0];const hit={};
    sitios.forEach(([k,a])=>{if(re.test(a.nm)){if(t==="CLUBN"&&a.cat!=="disco")return;(hit[k]=hit[k]||[]).push(a.nm);}});
    const ks=Object.keys(hit);
    if(ks.length>1)malas.push(`${t} ${re} → `+ks.map(k=>k+": "+hit[k].slice(0,3).join(" | ")).join(" ;; "));
  });
}
return (malas.length?malas.map(x=>"MAL "+x).join("\n"):"")+"\n>> "+(malas.length?malas.length+" reglas cruzadas":"todo bien · ninguna regla pisa sitios de dos ciudades");
