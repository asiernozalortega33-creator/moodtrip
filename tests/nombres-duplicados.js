const seen={},dups=[];for(const k in DB){if(isAuto(k))continue;(poolDe(k)||[]).forEach(a=>{if(seen[a.nm]&&seen[a.nm]!==k)dups.push(a.nm+" ("+seen[a.nm]+"/"+k+")");seen[a.nm]=k;});}
const miss=[];["malaga","bilbao","napoles","tokio","palma","chamonix","interlaken","santorini","nuevayork","marrakech","sansebastian","dubrovnik"].forEach(k=>DB[k].concat(EXTRAS[k]||[]).forEach(a=>{if(!COORDS[a.nm])miss.push(a.nm);}));
return "duplicados: "+(dups.join(", ")||"ninguno")+"\nsin coords: "+(miss.join(", ")||"ninguno")+"\nresolveKey: "+["Málaga","Bilbao","Nápoles","Napoli","Tokio","Tokyo","Nueva York","New York","Marrakech","Donostia","San Sebastián","Dubrovnik"].map(c=>{inDest.dataset.key="";return c+"→"+resolveKey(c);}).join(" ")
  // un destino no puede acabar en la guía de OTRA ciudad por contener su nombre
  +"\n"+(()=>{const W={"Las Palmas de Gran Canaria":null,"Portofino":null,"Emilia-Romagna":null,"Milano Marittima":null,"Roma, Italia":"roma","Oporto (Portugal)":"oporto","Mallorca":"palma"};
    const bad=Object.entries(W).filter(([c,k])=>{inDest.dataset.key="";return resolveKey(c)!==k;}).map(([c,k])=>`${c}→${resolveKey(c)} (debería ser ${k})`);
    return bad.length?"MAL destino mal resuelto: "+bad.join(", "):"destinos que contienen otro nombre: bien";})();
