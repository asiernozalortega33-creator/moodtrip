# Lote 41: Lárnaca, Zadar y Rovinj (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["larnaca"] = [
 ("sight","Iglesia de San Lázaro (Lárnaca)",["cultural","foto"],"La iglesia bizantina de piedra con iconostasio dorado y la tumba del santo en la cripta. Entrada libre; cierra al mediodía en invierno y por la tarde abre según la época.","Agios Lazaros Larnaca","Agios Lazaros Church, Larnaca",{"kind":"iglesia"}),
 ("sight","Paseo de Finikoudes",["relax","fiesta"],"El paseo de palmeras frente a la playa de la ciudad, con cafés y bares.","Finikoudes Larnaca","Finikoudes Beach, Larnaca",{"kind":"playa"}),
 ("sight","Lago Salado de Lárnaca",["foto","relax"],"La laguna salada junto al aeropuerto, con flamencos y, en la orilla, la mezquita de Hala Sultan Tekke.","Larnaca Salt Lake flamingos Hala Sultan Tekke","Hala Sultan Tekke, Larnaca",{"kind":"parque"}),
 ("sight","Fuerte de Lárnaca",["cultural","foto"],"El pequeño fuerte medieval y otomano al final del paseo marítimo, junto al mar.","Larnaca Fort","Larnaca Castle",{"kind":"monumento"}),
 ("sight","Acueducto de Kamares",["foto"],"El acueducto otomano del siglo XVIII de arcos de piedra, a las afueras.","Kamares Aqueduct Larnaca","Kamares Aqueduct, Larnaca",{"kind":"monumento"}),
 ("sight","Playa de Mackenzie",["relax","fiesta"],"La playa al sur, junto a la pista del aeropuerto, con chiringuitos y aviones pasando bajo.","Mackenzie Beach Larnaca","Mackenzie Beach, Larnaca",{"kind":"playa"}),
 ("sight","Excursión a Lefkara",["foto","compras","cultural"],"El pueblo de montaña de piedra famoso por su encaje y su plata, a 40 minutos.","Lefkara village","Pano Lefkara",{}),
]
C["zadar"] = [
 ("sight","Órgano del Mar",["romantico","relax"],"Las escaleras de mármol sobre el agua que suenan con las olas, en el extremo del paseo. Gratis y siempre abierto.","Zadar Sea Organ","Sea Organ, Zadar",{"kind":"mirador"}),
 ("sight","Foro romano e iglesia de San Donato",["cultural","foto"],"El foro romano con la rotonda prerrománica de San Donato del siglo IX, símbolo de la ciudad.","St Donatus Zadar forum","St. Donatus Church, Zadar",{"kind":"ruinas"}),
 ("sight","Catedral de Santa Anastasia (Zadar)",["cultural","foto"],"La catedral románica más grande de Dalmacia, con un campanario al que se puede subir.","Zadar Cathedral St Anastasia","Cathedral of St. Anastasia, Zadar",{"kind":"iglesia"}),
 ("sight","Plaza de los Cinco Pozos",["foto"],"La plaza veneciana con los cinco brocales de las cisternas, junto a las murallas.","Five Wells Square Zadar","Five Wells Square, Zadar",{"kind":"plaza"}),
 ("sight","Puerta de Tierra (Zadar)",["foto"],"La puerta renacentista de la muralla veneciana, con el león de San Marcos.","Land Gate Zadar","Land Gate, Zadar",{"kind":"monumento"}),
 ("sight","Museo del Vidrio Antiguo",["cultural"],"Copas, frascos y joyas de vidrio romano en un palacio junto al mar. Confirma el horario, cambia mucho según la temporada.","Museum of Ancient Glass Zadar","Museum of Ancient Glass, Zadar",{"kind":"museo"}),
 ("sight","Excursión a los lagos de Plitvice desde Zadar",["foto","aventura"],"Los lagos escalonados y cascadas del parque nacional, a dos horas en coche o bus.","Plitvice Lakes","Plitvice Lakes National Park",{}),
 ("atardecer","Saludo al Sol",["romantico","foto"],"El círculo de placas solares en el suelo que se enciende de colores al anochecer, junto al Órgano del Mar, el sitio del famoso atardecer de Zadar.","Greeting to the Sun Zadar","Greeting to the Sun, Zadar",{"kind":"mirador"}),
]
C["rovinj"] = [
 ("sight","Iglesia de Santa Eufemia (Rovinj)",["cultural","foto"],"La iglesia barroca en lo alto de la ciudad vieja, con el sarcófago de la santa y un campanario con vistas (subida unos 4 €). Entrada libre; el horario cambia según la época.","St Euphemia Rovinj","Church of St. Euphemia, Rovinj",{"kind":"iglesia"}),
 ("sight","Ciudad vieja de Rovinj",["foto","romantico","compras"],"La antigua isla unida a tierra, con casas de colores sobre el agua y la calle Grisia de galerías.","Rovinj old town Grisia","Grisia, Rovinj",{"kind":"barrio"}),
 ("sight","Casa de la Batana",["cultural"],"El ecomuseo de la barca de pesca tradicional, Patrimonio Inmaterial de la UNESCO. Horario según la temporada (en enero y febrero, solo con cita): confírmalo.","Batana House Rovinj","Batana House, Rovinj",{"kind":"museo"}),
 ("sight","Arco de Balbi",["foto"],"La puerta barroca de la antigua muralla, entrada a la ciudad vieja desde la plaza.","Balbi Arch Rovinj","Balbi Arch, Rovinj",{"kind":"monumento"}),
 ("sight","Parque del Cabo de Oro (Zlatni rt)",["relax","aventura"],"El bosque de pinos y cipreses al sur, con calas de roca y caminos para pasear o ir en bici.","Zlatni rt Rovinj","Zlatni rt, Rovinj",{"kind":"parque"}),
 ("sight","Puerto de Rovinj",["foto","relax"],"El puerto pesquero bajo la ciudad vieja, con barcas y restaurantes en el muelle.","Rovinj harbour","Obala Pina Budicina, Rovinj",{"kind":"barrio"}),
 ("sight","Excursión al fiordo de Lim",["foto","gastro"],"El brazo de mar entre bosques de la costa de Istria, con criaderos de ostras y mejillones, a 20 minutos.","Lim fjord Istria","Limski kanal",{}),
]

CENTER = {"larnaca": (34.9167, 33.6333), "zadar": (44.1157, 15.2244), "rovinj": (45.0812, 13.6387)}
TITLE = "Lárnaca, Zadar y Rovinj"
PATCHES = []
EXTRA_JS = r'''Object.assign(KEYCC,{larnaca:"CY",zadar:"HR",rovinj:"HR"});
Object.assign(FARES,{larnaca:"bus Zinonas",zadar:"bus Liburnija",rovinj:"el centro se hace andando"});
Object.assign(CURR,{larnaca:{eur:1,mult:.85},zadar:{eur:1,mult:.85},rovinj:{eur:1,mult:.95}});
Object.assign(ALIAS,{larnaca:"larnaca",larnaka:"larnaca","larnaca chipre":"larnaca",zadar:"zadar","zadar croacia":"zadar",rovinj:"rovinj",rovigno:"rovinj","rovinj croacia":"rovinj"});
Object.assign(AUXQ,{larnaca:"Larnaca",zadar:"Zadar",rovinj:"Rovinj"});
if(!DESTINOS.some(d=>d.n==="Lárnaca"))DESTINOS.push({n:"Lárnaca",c:"Chipre",fl:"🇨🇾",key:"larnaca"});
if(!DESTINOS.some(d=>d.n==="Zadar"))DESTINOS.push({n:"Zadar",c:"Croacia",fl:"🇭🇷",key:"zadar"});
if(!DESTINOS.some(d=>d.n==="Rovinj"))DESTINOS.push({n:"Rovinj",c:"Croacia",fl:"🇭🇷",key:"rovinj"});
Object.assign(TRANSIT,{
  larnaca:"El centro y el paseo se hacen andando; al Lago Salado, a Mackenzie y al acueducto, bus o taxi. A Lefkara, coche.",
  zadar:"La península del casco antiguo se hace andando. A Plitvice, bus o coche.",
  rovinj:"La ciudad vieja es peatonal; al Cabo de Oro, paseo junto al mar o bici. Al fiordo de Lim, coche o excursión en barco.",
});
DURX.push([/excursi[oó]n a lefkara/i,300],[/excursi[oó]n a los lagos de plitvice desde zadar/i,600],[/excursi[oó]n al fiordo de lim/i,300]);
Object.assign(INFO_MAS.best,{larnaca:["Abr – Jun · Sep – Nov","22° – 31°"],zadar:["May – Jun · Sep","22° – 28°"],rovinj:["May – Jun · Sep","21° – 27°"]});
Object.assign(INFO_MAS.cur,{larnaca:"Euro (€)",zadar:"Euro (€)",rovinj:"Euro (€)"});
Object.assign(GUIDE_REV,{larnaca:"nov. 2026",zadar:"nov. 2026",rovinj:"nov. 2026"});
'''
