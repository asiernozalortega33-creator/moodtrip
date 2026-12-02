# Lote 29: Sorrento y costa Amalfitana (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["sorrento"] = [
 ("sight","Piazza Tasso",["foto","compras"],"La plaza central de Sorrento, sobre el barranco, con cafés y la salida de las calles del centro.","Piazza Tasso Sorrento","Piazza Tasso, Sorrento",{"kind":"plaza"}),
 ("sight","Vallone dei Mulini",["foto"],"El barranco con las ruinas de un molino del siglo XIII comidas por la vegetación; se ve desde la barandilla, junto a Piazza Tasso.","Vallone dei Mulini Sorrento","Vallone dei Mulini, Sorrento",{"kind":"mirador"}),
 ("sight","Claustro de San Francisco de Sorrento",["cultural","romantico"],"Un claustro del siglo XIV con arcos entrelazados y buganvillas, al lado de la Villa Comunale.","Chiostro di San Francesco Sorrento","Chiostro di San Francesco, Sorrento",{"kind":"iglesia"}),
 ("sight","Catedral de Sorrento",["cultural"],"La catedral de San Felipe y Santiago, con el coro de madera taraceada, la artesanía de la ciudad.","Duomo di Sorrento","Duomo di Sorrento",{"kind":"iglesia"}),
 ("sight","Museo Correale de Terranova",["cultural"],"Pintura napolitana, porcelanas y muebles en la villa de una familia noble, con jardín sobre el acantilado. Cierra los lunes y abre por la mañana; del 10 de enero al 16 de marzo de 2027, cerrado.","Museo Correale Sorrento","Museo Correale di Terranova, Sorrento",{"kind":"museo"}),
 ("sight","Marina Grande de Sorrento",["foto","gastro","relax"],"El barrio de pescadores bajo el centro, con barcas en la playa y restaurantes de pescado.","Marina Grande Sorrento","Marina Grande, Sorrento",{"kind":"barrio"}),
 ("sight","Bagni della Regina Giovanna",["relax","aventura","foto"],"Una piscina natural de roca entre las ruinas de una villa romana, a 2 km del centro: se baja andando por un camino. Gratis.","Bagni della Regina Giovanna","Bagni della Regina Giovanna, Sorrento",{"kind":"playa"}),
 ("sight","Barco de Sorrento a Positano y Amalfi",["foto","romantico","relax"],"El barco de línea por la costa Amalfitana, la mejor manera de ver los pueblos desde el mar. Solo de abril a octubre, y se suspende con mar movida; en invierno, el bus SITA.","Amalfi coast ferry Positano","Marina Piccola, Sorrento",{"kind":"crucero"}),
 ("sight","Excursión a Positano",["foto","romantico","relax"],"El pueblo de casas de colores colgado del acantilado, con la Spiaggia Grande y la iglesia de cúpula de azulejos. En bus SITA (una hora) o en barco de abril a octubre.","Positano","Spiaggia Grande, Positano",{}),
 ("sight","Excursión a Amalfi y Ravello",["cultural","foto","romantico"],"Amalfi, con la catedral de San Andrés y su claustro del Paraíso, y arriba Ravello (bus desde Amalfi), con los jardines de Villa Rufolo, abiertos todos los días, y la terraza del Infinito de Villa Cimbrone (de 9 al atardecer, unos 10 €).","Amalfi Duomo","Duomo di Amalfi",{}),
 ("sight","Excursión al Sendero de los Dioses",["aventura","foto"],"El Sentiero degli Dei, de Bomerano (Agerola) a Nocelle, sobre Positano: unas 3 horas de camino a media ladera. Bus SITA desde Amalfi a Bomerano; calzado de montaña y agua.","Sentiero degli Dei","Bomerano, Agerola",{}),
 ("sight","Excursión a Capri desde Sorrento",["romantico","relax","foto"],"El barco a Capri sale de Marina Piccola todo el año (unos 25 minutos): la Piazzetta, los Jardines de Augusto y Anacapri.","Capri Faraglioni","Marina Grande, Capri",{}),
 ("sight","Excursión a Pompeya desde Sorrento",["cultural"],"La ciudad romana sepultada por el Vesubio, a media hora en el tren Circumvesuviana (parada Pompei Scavi). Reserva la entrada en su web.","Pompeii ruins","Porta Marina, Pompei",{}),
 ("comida","Da Emilia (Marina Grande)",["gastro","relax"],"La trattoria de pescadores de Marina Grande, abierta desde 1947: pescado del día y ñoquis a la sorrentina junto a las barcas.","Marina Grande Sorrento trattoria","Via Marina Grande 62, Sorrento",{}),
 ("atardecer","Villa Comunale de Sorrento",["romantico","foto","relax"],"El jardín-mirador sobre Marina Piccola, con el golfo de Nápoles y el Vesubio enfrente; de aquí baja un ascensor al puerto.","Villa Comunale Sorrento","Villa Comunale, Sorrento",{"kind":"mirador"}),
]

CENTER = {"sorrento": (40.6263, 14.3757)}
TITLE = "Sorrento y costa Amalfitana"
PATCHES = []
EXTRA_JS = r'''Object.assign(KEYCC,{sorrento:"IT"});
Object.assign(FARES,{sorrento:"bus SITA por la costa (billete en estancos y bares); tren Circumvesuviana a Pompeya y Nápoles"});
Object.assign(CURR,{sorrento:{eur:1,mult:1.1}});
Object.assign(ALIAS,{sorrento:"sorrento","sorrento italia":"sorrento","costa amalfitana":"sorrento","costiera amalfitana":"sorrento","amalfi coast":"sorrento","sorrento y costa amalfitana":"sorrento",amalfi:"sorrento",positano:"sorrento",ravello:"sorrento"});
Object.assign(AUXQ,{sorrento:"Sorrento"});
if(!DESTINOS.some(d=>d.n==="Sorrento"))DESTINOS.push({n:"Sorrento",c:"Italia",fl:"🇮🇹",key:"sorrento"});
if(!DESTINOS.some(d=>d.n==="Costa Amalfitana"))DESTINOS.push({n:"Costa Amalfitana",c:"Italia",fl:"🇮🇹",key:"sorrento"});
Object.assign(TRANSIT,{
  sorrento:"El centro de Sorrento se hace andando. Por la costa Amalfitana, bus SITA (Positano, Amalfi; en Amalfi se cambia para Ravello) o barco de abril a octubre; a Pompeya y Nápoles, tren Circumvesuviana; a Capri, barco desde Marina Piccola.",
});
CLOSED.push([/^museo correale de terranova$/i,1,"los lunes"]);
HOURS.unshift([/^museo correale de terranova$/i,"09:30","14:30","14:30"]);
SEASON.push([/^barco de sorrento a positano y amalfi$/i,[4,5,6,7,8,9,10],"de abril a octubre"],[/^museo correale de terranova$/i,[4,5,6,7,8,9,10,11,12],"de abril a diciembre (del 10 de enero al 16 de marzo de 2027, cerrado)"]);
DURX.push([/excursi[oó]n a positano/i,360],[/excursi[oó]n a amalfi y ravello/i,480],[/sendero de los dioses/i,480],[/excursi[oó]n a capri desde sorrento/i,480],[/excursi[oó]n a pompeya desde sorrento/i,360],[/^barco de sorrento a positano y amalfi$/i,240]);
Object.assign(VENUEX,{
  "Barco de Sorrento a Positano y Amalfi":{busy:"Los barcos de la mañana van llenos en julio y agosto.",bring:"Chaqueta: en cubierta hace viento.",price:"Confírmalo en la web de la naviera",tip:"Si hay mar movida se suspende: vuelve en bus SITA."},
});
Object.assign(INFO_MAS.best,{sorrento:["May – Jun · Sep – Oct","20° – 28°"]});
Object.assign(INFO_MAS.cur,{sorrento:"Euro (€)"});
Object.assign(GUIDE_REV,{sorrento:"nov. 2026"});
'''
