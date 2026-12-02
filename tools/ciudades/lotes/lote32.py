# Lote 32: Glasgow, Belfast y Brighton (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["glasgow"] = [
 ("sight","Kelvingrove Art Gallery and Museum",["cultural","foto"],"El gran museo de arenisca roja del West End: Dalí, impresionistas, Mackintosh y un Spitfire colgado del techo. Gratis, todos los días de 10 a 17 (viernes y domingo, desde las 11).","Kelvingrove Art Gallery and Museum","Kelvingrove Art Gallery and Museum, Glasgow",{"kind":"museo"}),
 ("sight","Riverside Museum",["cultural","aventura"],"El museo del transporte en el edificio de zigzag de Zaha Hadid junto al Clyde, con calles antiguas reconstruidas y el velero Glenlee amarrado delante. Gratis; confirma el horario en su web.","Riverside Museum Glasgow","Riverside Museum, Glasgow",{"kind":"museo"}),
 ("sight","Burrell Collection",["cultural","relax"],"La colección de arte de un naviero (tapices, Degas, arte chino) en un edificio de cristal dentro del parque de Pollok. Gratis; de 10 a 17 (viernes y domingo, desde las 11).","Burrell Collection Glasgow","Burrell Collection, Pollok Country Park, Glasgow",{"kind":"museo"}),
 ("sight","Catedral de Glasgow",["cultural"],"La catedral gótica medieval que se salvó entera de la Reforma, con la cripta de San Mungo.","Glasgow Cathedral","Glasgow Cathedral",{"kind":"iglesia"}),
 ("sight","Necrópolis de Glasgow",["foto","romantico"],"El cementerio victoriano en la colina detrás de la catedral, lleno de mausoleos, con vistas de la ciudad.","Glasgow Necropolis","Glasgow Necropolis",{"kind":"mirador"}),
 ("sight","George Square",["foto"],"La plaza central, con las estatuas y el City Chambers victoriano.","George Square Glasgow","George Square, Glasgow",{"kind":"plaza"}),
 ("sight","Universidad de Glasgow",["foto","cultural"],"El edificio neogótico de Gilbert Scott sobre Kelvingrove Park, con los claustros abovedados.","University of Glasgow cloisters","University of Glasgow Main Building",{"kind":"monumento"}),
 ("sight","Merchant City",["fiesta","gastro","compras"],"El barrio de los antiguos comerciantes, con edificios restaurados, bares y restaurantes.","Merchant City Glasgow","Merchant City, Glasgow",{"kind":"barrio"}),
 ("sight","Excursión al lago Lomond",["relax","foto","aventura"],"El gran lago de las Tierras Altas, a 45 minutos en tren hasta Balloch, con barcos y paseos por la orilla.","Loch Lomond Balloch","Balloch, West Dunbartonshire",{}),
 ("sight","Excursión al castillo de Stirling",["cultural","foto"],"El castillo de los reyes de Escocia sobre su roca, con el palacio renacentista restaurado, a 45 minutos en tren.","Stirling Castle","Stirling Castle",{}),
 ("copas","Ashton Lane",["fiesta","romantico"],"El callejón empedrado del West End con lucecitas, pubs y un cine, junto a la universidad.","Ashton Lane Glasgow","Ashton Lane, Glasgow",{}),
 ("disco","Sub Club",["fiesta"],"El club de música electrónica en un sótano de Jamaica Street, abierto desde 1987. Viernes y sábados, de 23:00 a 4:00.","Sub Club Glasgow","Sub Club, Jamaica Street, Glasgow",{}),
]
C["belfast"] = [
 ("sight","Titanic Belfast",["cultural","aventura"],"El museo del Titanic en el astillero donde se construyó, con el edificio en forma de proas. Todos los días; reserva la entrada con hora.","Titanic Belfast","Titanic Belfast",{"kind":"museo"}),
 ("sight","Ayuntamiento de Belfast",["cultural","foto"],"El City Hall eduardiano de cúpula verde, en el centro, con sus jardines.","Belfast City Hall","Belfast City Hall",{"kind":"monumento"}),
 ("sight","St George's Market",["gastro","compras"],"El mercado victoriano cubierto, con puestos de comida y música en directo. Solo de viernes a domingo, por la mañana (el viernes desde las 8; el domingo, de 10 a 15).","St George's Market Belfast","St George's Market, Belfast",{"kind":"mercado"}),
 ("sight","Ulster Museum",["cultural"],"El museo de historia, arte y ciencias naturales, junto al Jardín Botánico, con una sala sobre los Troubles. Cerrado los lunes; de 10 a 17.","Ulster Museum","Ulster Museum, Belfast",{"kind":"museo"}),
 ("sight","Jardín Botánico de Belfast",["relax","foto"],"El parque victoriano con la Palm House de hierro y cristal, junto a la universidad.","Palm House Belfast Botanic Gardens","Botanic Gardens, Belfast",{"kind":"parque"}),
 ("sight","Cathedral Quarter",["fiesta","foto"],"Las calles empedradas de pubs, murales y música tradicional junto a la catedral de Santa Ana.","Cathedral Quarter Belfast","Cathedral Quarter, Belfast",{"kind":"barrio"}),
 ("sight","Murales y muros de la paz",["cultural","foto"],"Los murales políticos de Falls Road y Shankill y el muro que todavía separa los dos barrios; mejor con un taxi-tour de la zona.","Belfast peace wall murals","Cupar Way, Belfast",{"kind":"barrio"}),
 ("sight","Excursión a la Calzada del Gigante",["foto","aventura"],"Las columnas de basalto hexagonales de la costa de Antrim, Patrimonio de la Humanidad, a hora y cuarto en coche o tour.","Giant's Causeway","Giant's Causeway",{}),
 ("copas","The Crown Liquor Saloon",["fiesta","foto"],"El pub victoriano de azulejos, vidrieras y reservados de madera, frente a la estación de Great Victoria Street.","Crown Liquor Saloon Belfast","Crown Liquor Saloon, Belfast",{}),
]
C["brighton"] = [
 ("sight","Royal Pavilion",["cultural","foto"],"El palacio de recreo de Jorge IV, por fuera de cúpulas indias y por dentro de dragones chinos. Todos los días: de abril a septiembre, de 9:30 a 17:45; de octubre a marzo, de 10 a 17:15.","Royal Pavilion Brighton","Royal Pavilion, Brighton",{"kind":"palacio"}),
 ("sight","Brighton Palace Pier",["fiesta","foto"],"El muelle victoriano con atracciones, salones recreativos y fish and chips sobre el mar.","Brighton Palace Pier","Brighton Palace Pier",{"kind":"monumento"}),
 ("sight","The Lanes",["compras","foto"],"El laberinto de callejuelas del viejo Brighton, con joyerías, anticuarios y cafés.","The Lanes Brighton","The Lanes, Brighton",{"kind":"barrio"}),
 ("sight","North Laine",["compras","gastro"],"El barrio alternativo de tiendas vintage, discos y cafés entre la estación y el Pavilion.","North Laine Brighton","North Laine, Brighton",{"kind":"barrio"}),
 ("sight","Playa de Brighton",["relax","fiesta"],"La playa de guijarros con el paseo marítimo y los arcos del Seafront, llena en cuanto sale el sol.","Brighton beach","Brighton Beach",{"kind":"playa"}),
 ("sight","Kemptown",["fiesta","foto"],"El barrio al este del muelle, con casas de colores, plazas georgianas y el ambiente LGTB de la ciudad.","Kemptown Brighton","Kemptown, Brighton",{"kind":"barrio"}),
 ("sight","Excursión a los acantilados de Seven Sisters",["aventura","foto"],"Los acantilados blancos de tiza entre Seaford y Eastbourne: bus 12 hasta el parque de Seven Sisters (una hora) y, por el sendero de los acantilados, a Birling Gap.","Seven Sisters cliffs","Seven Sisters Country Park",{}),
 ("atardecer","Ruinas del West Pier",["romantico","foto"],"El esqueleto de hierro del viejo muelle quemado, en el mar; al atardecer de invierno, con las bandadas de estorninos.","West Pier ruins Brighton sunset","West Pier, Brighton",{"kind":"mirador"}),
]

CENTER = {"glasgow": (55.8609, -4.2514), "belfast": (54.5973, -5.9301), "brighton": (50.8225, -0.1372)}
TITLE = "Glasgow, Belfast y Brighton"
PATCHES = []
EXTRA_JS = r'''Object.assign(KEYCC,{glasgow:"GB",belfast:"GB",brighton:"GB"});
Object.assign(FARES,{glasgow:"metro (el «Clockwork Orange») y bus First",belfast:"bus Metro y Glider",brighton:"bus Brighton & Hove"});
Object.assign(CURR,{glasgow:{sym:"£",rate:.85,step:1,mult:1},belfast:{sym:"£",rate:.85,step:1,mult:.95},brighton:{sym:"£",rate:.85,step:1,mult:1.1}});
Object.assign(ALIAS,{glasgow:"glasgow","glasgow escocia":"glasgow","glasgow reino unido":"glasgow",belfast:"belfast","belfast irlanda del norte":"belfast","belfast reino unido":"belfast",brighton:"brighton","brighton inglaterra":"brighton","brighton reino unido":"brighton"});
Object.assign(AUXQ,{glasgow:"Glasgow",belfast:"Belfast",brighton:"Brighton"});
if(!DESTINOS.some(d=>d.n==="Glasgow"))DESTINOS.push({n:"Glasgow",c:"Reino Unido",fl:"🇬🇧",key:"glasgow"});
if(!DESTINOS.some(d=>d.n==="Belfast"))DESTINOS.push({n:"Belfast",c:"Reino Unido",fl:"🇬🇧",key:"belfast"});
if(!DESTINOS.some(d=>d.n==="Brighton"))DESTINOS.push({n:"Brighton",c:"Reino Unido",fl:"🇬🇧",key:"brighton"});
Object.assign(TRANSIT,{
  glasgow:"El centro y Merchant City se hacen andando; al West End (Kelvingrove, universidad), metro. A la Burrell, tren a Pollokshaws West; a Balloch y Stirling, tren desde Queen Street.",
  belfast:"El centro se hace andando; al barrio del Titanic, 20 minutos a pie o Glider. A la Calzada del Gigante, tour de un día o coche.",
  brighton:"Todo se hace andando, del muelle a North Laine. A Seven Sisters, bus 12 hacia Eastbourne (parada del parque); a Londres, tren (una hora).",
});
CLOSED.push([/^ulster museum$/i,1,"los lunes"],[/^st george's market$/i,[1,2,3,4],"de lunes a jueves"]);
HOURS.unshift([/^kelvingrove art gallery/i,"10:00","17:00","17:00"],[/^burrell collection$/i,"10:00","17:00","17:00"],[/^ulster museum$/i,"10:00","17:00","17:00"],[/^st george's market$/i,"09:00","14:00","14:00"],[/^royal pavilion$/i,"10:00","17:45","17:15"]);
BOOK.push([/^titanic belfast$/i,"unos días","Entrada con hora; en verano se llena."]);
DURX.push([/excursi[oó]n al lago lomond/i,420],[/excursi[oó]n al castillo de stirling/i,360],[/excursi[oó]n a la calzada del gigante/i,480],[/excursi[oó]n a los acantilados de seven sisters/i,360],[/^titanic belfast$/i,150]);
CLUBN.push([/^sub club$/i,[5,6],"viernes y sábados, de 23:00 a 4:00"]);
Object.assign(INFO_MAS.best,{glasgow:["May – Sep","14° – 19°"],belfast:["May – Sep","14° – 19°"],brighton:["Jun – Sep","18° – 22°"]});
Object.assign(INFO_MAS.cur,{glasgow:"Libra esterlina (£)",belfast:"Libra esterlina (£)",brighton:"Libra esterlina (£)"});
Object.assign(GUIDE_REV,{glasgow:"nov. 2026",belfast:"nov. 2026",brighton:"nov. 2026"});
'''
