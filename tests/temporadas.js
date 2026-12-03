// Temporadas: con fecha, lo que está cerrado ese mes no entra en el plan; sin fecha, la parada avisa.
const out=[];let fail=0;const bad=m=>{fail++;out.push("MAL "+m);};
const names=g=>g.plan.flat().filter(s=>s.a&&s.a.real).map(s=>s.a.t);
// con los sitios de Wikidata cargados, como en la web: «Lokrum» a secas también tiene temporada
for(const c of ["Dubrovnik","Chamonix","Santorini","Interlaken","Hvar","Zagreb"])await ensureCity(c).catch(()=>null);
const C=[
 ["Chamonix",4,["aventura","foto"],"2026-11-12",/aiguille du midi|br[eé]vent|montenvers|lac blanc/i,false],
 ["Chamonix",4,["aventura","foto"],"2027-07-14",/aiguille du midi|montenvers|br[eé]vent|lac blanc/i,true],
 ["Santorini",4,["romantico","fiesta"],"2027-01-20",/catamar|koo club|ammoudi fish|santo wines/i,false],
 ["Santorini",4,["romantico","fiesta"],"2027-07-08",/catamar|koo club|ammoudi fish|santo wines/i,true],
 ["Interlaken",4,["aventura","romantico"],"2027-01-15",/harder kulm|schynige|san beato|dos lagos/i,false],
 ["Interlaken",4,["aventura","romantico"],"2027-07-15",/harder kulm|schynige|san beato|dos lagos/i,true],
 ["Dubrovnik",4,["relax","aventura"],"2027-01-20",/lokrum|kayak|elafiti|bu[zž]a/i,false],
 ["Dubrovnik",4,["relax","aventura"],"2027-07-20",/lokrum|kayak|elafiti|bu[zž]a/i,true],
 ["Reikiavik",4,["aventura","foto"],"2027-01-20",/frailecillos/i,false],
 ["Reikiavik",4,["aventura","foto"],"2027-06-20",/frailecillos/i,true],
 ["Hvar",4,["relax","fiesta"],"2027-01-20",/pakleni|hula hula|menego|carpe diem beach|cueva azul/i,false],
 ["Hvar",4,["relax","fiesta"],"2027-07-20",/pakleni|hula hula|menego|carpe diem beach|cueva azul/i,true],
 ["Zagreb",4,["fiesta","romantico"],"2027-02-10",/adviento/i,false],
 ["Córdoba",4,["foto","romantico"],"2027-01-18",/fiesta de los patios/i,false],
 ["Córdoba",4,["foto","romantico"],"2027-05-10",/fiesta de los patios/i,true],
 ["Cádiz",4,["fiesta","gastro"],"2027-07-19",/carnaval de c[aá]diz/i,false],
 ["Cádiz",4,["fiesta","gastro"],"2027-02-08",/carnaval de c[aá]diz/i,true],
 ["Brujas",4,["foto","relax"],"2027-01-18",/molino sint-janshuis/i,false],
 ["Brujas",4,["foto","relax"],"2027-07-12",/molino sint-janshuis/i,true],
 ["Salzburgo",4,["cultural","aventura"],"2027-01-19",/hellbrunn|mercado de navidad de salzburgo/i,false],
 ["La Valeta",4,["relax","aventura"],"2027-01-19",/laguna azul \(comino\)/i,false],
 ["Lucerna",4,["foto","aventura"],"2027-01-12",/murallas de musegg/i,false],
 ["Lucerna",4,["foto","aventura"],"2027-07-12",/murallas de musegg/i,true],
 ["Colonia",4,["romantico","gastro"],"2027-03-15",/mercados de navidad de colonia/i,false],
 ["Tallin",4,["foto","aventura"],"2027-01-19",/torre de san olaf/i,false],
 ["Chania",4,["aventura","relax"],"2027-01-19",/samaria|balos/i,false],
 ["Mykonos",4,["cultural","fiesta"],"2027-01-19",/delos|cavo paradiso/i,false],
 ["Ibiza",4,["fiesta","compras"],"2027-01-19",/^pacha$|^h[iï] ibiza$|^amnesia$/i,false],
 ["Ibiza",4,["fiesta","compras"],"2027-07-14",/^pacha$|^h[iï] ibiza$|^amnesia$/i,true],
 ["Estrasburgo",4,["romantico","compras"],"2027-03-15",/mercado de navidad de estrasburgo/i,false],
 ["Estrasburgo",4,["romantico","compras"],"2027-12-06",/mercado de navidad de estrasburgo/i,true],
 ["Como",4,["relax","romantico"],"2027-01-18",/villa carlotta|villa del balbianello/i,false],
 ["Como",4,["cultural","relax"],"2027-06-16",/villa carlotta|villa del balbianello/i,true],
 ["Sorrento",4,["romantico","foto"],"2027-01-20",/barco de sorrento|museo correale/i,false],
 ["Sorrento",4,["romantico","foto"],"2027-07-14",/barco de sorrento/i,true],
 ["Mánchester",4,["fiesta","aventura"],"2027-02-10",/warehouse project/i,false],
 ["Mánchester",4,["fiesta","aventura"],"2027-10-15",/warehouse project/i,true],
 ["Bath",4,["romantico","relax"],"2027-07-14",/mercado de navidad de bath/i,false],
 ["Bath",4,["romantico","relax"],"2026-12-05",/mercado de navidad de bath/i,true],
 ["Oxford",4,["romantico","relax"],"2027-01-20",/paseo en batea/i,false],
 ["Oxford",4,["romantico","relax"],"2027-07-14",/paseo en batea/i,true],
 ["Dresde",4,["romantico","gastro"],"2027-07-14",/striezelmarkt/i,false],
 ["Dresde",4,["romantico","gastro"],"2026-12-07",/striezelmarkt/i,true],
 // temporada por fechas exactas: en noviembre, pero antes de que abra (25-11), no entra
 ["Dresde",3,["romantico","gastro"],"2027-11-18",/striezelmarkt/i,false],
 ["Dresde",3,["romantico","gastro"],"2027-11-26",/striezelmarkt/i,true],
 ["Núremberg",4,["romantico","gastro"],"2027-07-14",/christkindlesmarkt/i,false],
 ["Núremberg",4,["romantico","gastro"],"2026-12-07",/christkindlesmarkt/i,true],
 ["Hallstatt",4,["cultural","foto"],"2027-01-20",/osario de hallstatt|mina de sal/i,false],
 ["Hallstatt",4,["cultural","foto"],"2027-09-08",/osario de hallstatt|mina de sal/i,true],
 ["Zermatt",4,["aventura","foto"],"2027-01-20",/matterhorn glacier paradise/i,false],
 ["Zermatt",4,["aventura","foto"],"2027-07-14",/matterhorn glacier paradise/i,true],
 ["Mónaco",4,["cultural","foto"],"2027-01-20",/palacio del pr[ií]ncipe/i,false],
 ["Mónaco",4,["cultural","foto"],"2027-07-14",/palacio del pr[ií]ncipe/i,true],
 // espectáculo de noche con temporada por fechas: la ópera de la Arena
 ["Verona",3,["cultural","romantico"],"2027-07-14",/[oó]pera en la arena/i,true],
 ["Verona",3,["cultural","romantico"],"2027-01-14",/[oó]pera en la arena/i,false],
 ["Verona",3,["cultural","romantico"],"2027-06-05",/[oó]pera en la arena/i,false],
];
for(const [c,d,m,dt,rx,expect] of C){
  const g=generar(c,d,m,"equi","pareja",{presup:"mid",inDate:dt});const n=names(g);const hit=n.filter(x=>rx.test(x));
  out.push(`${c} ${dt}: ${hit.length?"incluye "+hit.join(", "):"nada de temporada"}`);
  if(expect&&!hit.length)bad(`${c} en ${dt} debería incluir algo de temporada`);
  if(!expect&&hit.length)bad(`${c} en ${dt} incluye algo cerrado: ${hit.join(", ")}`);
  const P=g.trip.days.flatMap(D=>dayProblems(g.trip,D).map(p=>p.t));if(P.length)bad(`${c} ${dt}: ${P.join(" · ")}`);
}
// sin fecha: las paradas de temporada llevan el aviso
const g=generar("Chamonix",4,["aventura","foto"],"equi","pareja",{presup:"mid",inDate:""});
const s=g.plan.flat().filter(x=>x.a&&x.a.season);out.push("Chamonix sin fecha, con aviso de temporada: "+(s.map(x=>`${x.a.t} (solo ${x.a.season})`).join("; ")||"ninguna"));
if(!s.length)bad("sin fecha no se avisa de la temporada");
// el espectáculo va de noche, a su hora, y la cena antes
{const g=generar("Verona",3,["cultural","romantico"],"equi","pareja",{presup:"mid",inDate:"2027-07-14"});
 const op=g.plan.flat().find(x=>x.a&&/[oó]pera en la arena/i.test(x.a.t||""));
 out.push("Ópera en la Arena: "+(op?op.time:"no sale"));
 if(!op||op.time!=="21:00")bad("la ópera de la Arena debería ir a las 21:00");
 const g2=generar("Verona",3,["fiesta","gastro"],"equi","amigos",{presup:"mid",inDate:"2027-07-14"});
 if(g2.plan.flat().some(x=>x.a&&/[oó]pera en la arena/i.test(x.a.t||"")))bad("la ópera no debería salir en un viaje de fiesta");}
// horario con excepción de un día de la semana: la Frauenkirche de Dresde abre el domingo a las 13
// (las reglas van atadas a su ciudad: se consulta como dentro de un viaje a esa ciudad)
{CURK="dresde";const H=hoursOf({nm:"Frauenkirche de Dresde",cat:"sight"},new Date("2027-05-16T12:00:00")),L=hoursOf({nm:"Frauenkirche de Dresde",cat:"sight"},new Date("2027-05-17T12:00:00"));
 out.push(`Frauenkirche de Dresde: domingo ${hm(H.o)}-${hm(H.c)}, lunes ${hm(L.o)}-${hm(L.c)}`);
 if(H.o!==13*60||L.o!==10*60)bad("la excepción del domingo no se aplica");
 CURK="basilea";const W=hoursOf({nm:"Fondation Beyeler",cat:"sight"},new Date("2027-05-19T12:00:00"));if(W.c!==20*60)bad("el miércoles la Fondation Beyeler cierra a las 20");}
// última entrada: los Museos Vaticanos cierran a las 20 pero no dejan entrar después de las 18
{CURK="roma";CURCC="IT";const V={nm:"Museos Vaticanos y Capilla Sixtina",cat:"sight"},dV=new Date("2027-05-18T12:00:00");
 const H=hoursOf(V,dV);out.push(`Museos Vaticanos: ${hm(H.o)}-${hm(H.c)}, última entrada ${H.le!=null?hm(H.le):"—"}`);
 if(H.le!==18*60)bad("la última entrada de los Museos Vaticanos debería ser a las 18:00");
 if(openAt(V,dV,18*60+15,60))bad("a las 18:15 ya no se entra en los Museos Vaticanos");
 if(!openAt(V,dV,16*60,120))bad("a las 16:00 sí se entra en los Museos Vaticanos");
 if(!/última entrada a las 18:00/.test(hoursTxt(H)))bad("el horario no dice la última entrada");
 CURK="paris";CURCC="FR";const L=hoursOf({nm:"Museo del Louvre",cat:"sight"},new Date("2027-05-19T12:00:00"));
 out.push(`Louvre el miércoles: hasta las ${hm(L.c)}, última entrada ${hm(L.le)}`);
 if(L.c!==21*60||L.le!==20*60)bad("el miércoles el Louvre cierra a las 21 (última entrada a las 20)");}
out.push(fail?`>> ${fail} FALLOS`:">> todo bien");
return out.join("\n");
