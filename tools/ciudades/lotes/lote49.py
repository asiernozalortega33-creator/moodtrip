# Lote 49: Sofía, Plovdiv y Belgrado (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["sofia"] = [
 ("sight","Catedral de Alejandro Nevski de Sofía",["cultural","foto"],"La gran catedral neobizantina de cúpulas doradas, símbolo de la ciudad; entrada libre. En la cripta, el museo de iconos de la Galería Nacional (de martes a domingo, de 10 a 18).","Alexander Nevsky Cathedral Sofia","Alexander Nevsky Cathedral, Sofia",{"kind":"iglesia"}),
 ("sight","Rotonda de San Jorge (Sofía)",["cultural","foto"],"La iglesia de ladrillo del siglo IV, la construcción más antigua de la ciudad, en un patio entre edificios oficiales, con frescos medievales.","Rotunda of St George Sofia","Rotunda St. George, Sofia",{"kind":"iglesia"}),
 ("sight","Iglesia rusa de San Nicolás",["foto","cultural"],"La pequeña iglesia de cúpulas doradas y fachada de azulejos de estilo moscovita.","Russian Church Sofia","Russian Church St. Nicholas, Sofia",{"kind":"iglesia"}),
 ("sight","Ruinas de Serdika",["cultural"],"Las calles y casas de la ciudad romana a la vista en la estación de metro y el paso subterráneo del centro.","Serdica ruins Sofia","Serdika, Sofia",{"kind":"ruinas"}),
 ("sight","Bulevar Vitosha",["compras","gastro"],"La calle peatonal de tiendas y terrazas, con la montaña Vitosha al fondo.","Vitosha Boulevard Sofia","Vitosha Boulevard, Sofia",{"kind":"barrio"}),
 ("sight","Mezquita Banya Bashi y Baños Centrales",["foto","cultural"],"La mezquita otomana del siglo XVI y, al lado, el edificio de los antiguos baños minerales, junto a una fuente de agua caliente de la que bebe la gente.","Banya Bashi Mosque Sofia","Banya Bashi Mosque, Sofia",{"kind":"monumento"}),
 ("sight","Excursión al monasterio de Rila",["cultural","foto"],"El monasterio de franjas rojas y blancas en el valle de las montañas de Rila, Patrimonio de la Humanidad, a dos horas.","Rila Monastery","Rila Monastery",{}),
 ("sight","Excursión a la iglesia de Boyana",["cultural"],"La iglesia medieval de frescos de 1259, Patrimonio de la Humanidad, al pie del Vitosha. Confirma el horario.","Boyana Church","Boyana Church, Sofia",{}),
]
C["plovdiv"] = [
 ("sight","Teatro romano de Plovdiv",["cultural","foto"],"El teatro de mármol del siglo II, uno de los mejor conservados del mundo, todavía con conciertos en verano. Confirma el horario (las fuentes no coinciden).","Plovdiv Roman Theatre","Ancient Theatre of Philippopolis",{"kind":"ruinas"}),
 ("sight","Ciudad vieja de Plovdiv",["foto","cultural"],"Las colinas de casas del renacimiento búlgaro, con miradores de madera de colores y calles empedradas.","Old Town Plovdiv houses","Old Town Plovdiv",{"kind":"barrio"}),
 ("sight","Kapana",["fiesta","gastro","foto"],"El barrio de «la trampa», de calles estrechas llenas de galerías, murales, bares y cafés.","Kapana Plovdiv","Kapana, Plovdiv",{"kind":"barrio"}),
 ("sight","Estadio romano de Plovdiv",["cultural"],"La curva de las gradas del estadio romano, medio enterrada bajo la calle peatonal.","Roman Stadium Plovdiv","Roman Stadium, Plovdiv",{"kind":"ruinas"}),
 ("sight","Calle Knyaz Alexander I",["compras"],"La larga calle peatonal del centro, entre la plaza principal y el estadio romano.","Knyaz Alexander I street Plovdiv","Knyaz Alexander I, Plovdiv",{"kind":"barrio"}),
 ("sight","Excursión al monasterio de Bachkovo",["cultural","relax"],"El segundo monasterio más grande de Bulgaria, en las montañas Ródope, a 40 minutos.","Bachkovo Monastery","Bachkovo Monastery",{}),
 ("atardecer","Nebet Tepe",["romantico","foto"],"La colina de las ruinas de la fortaleza tracia, con la vista de toda la ciudad y sus siete colinas.","Nebet Tepe Plovdiv","Nebet Tepe, Plovdiv",{"kind":"mirador"}),
]
C["belgrado"] = [
 ("sight","Fortaleza de Belgrado",["cultural","foto"],"La fortaleza sobre la confluencia del Sava y el Danubio, con murallas, puertas y el parque Kalemegdan; entrada libre.","Belgrade Fortress Kalemegdan","Belgrade Fortress",{"kind":"monumento"}),
 ("sight","Templo de San Sava",["cultural","foto"],"Una de las mayores iglesias ortodoxas del mundo, de mármol blanco, con la cripta y la cúpula cubiertas de mosaicos dorados.","Temple of Saint Sava Belgrade","Temple of Saint Sava, Belgrade",{"kind":"iglesia"}),
 ("sight","Knez Mihailova",["compras","foto"],"La calle peatonal principal, de edificios del XIX, desde la plaza de la República hasta Kalemegdan.","Knez Mihailova Belgrade","Knez Mihailova, Belgrade",{"kind":"barrio"}),
 ("sight","Skadarlija",["gastro","fiesta"],"La calle empedrada de la bohemia, con tabernas (kafanas) y música en directo.","Skadarlija Belgrade","Skadarlija, Belgrade",{"kind":"barrio"}),
 ("sight","Museo de Yugoslavia",["cultural"],"La Casa de las Flores con la tumba de Tito y los regalos de medio mundo. Cerrado los lunes (las fuentes no coinciden sobre el martes: confírmalo).","Museum of Yugoslavia House of Flowers","Museum of Yugoslavia, Belgrade",{"kind":"museo"}),
 ("sight","Museo Nikola Tesla",["cultural","aventura"],"El museo del inventor, con sus aparatos funcionando y la urna con sus cenizas, con visitas guiadas. Confirma horarios.","Nikola Tesla Museum Belgrade","Nikola Tesla Museum, Belgrade",{"kind":"museo"}),
 ("sight","Zemun",["foto","gastro","relax"],"El antiguo pueblo austrohúngaro junto al Danubio, con la torre Gardoš y restaurantes de pescado en la orilla.","Zemun Gardoš tower","Gardoš Tower, Zemun",{"kind":"barrio"}),
 ("atardecer","Mirador de Kalemegdan",["romantico","foto"],"El borde de la fortaleza sobre la confluencia de los dos ríos, el atardecer clásico de Belgrado.","Kalemegdan sunset confluence","Pobednik, Belgrade",{"kind":"mirador"}),
]

# Mesa y noche (dic. 2026). Fuentes: In Your Pocket «Where to have breakfast in Sofia», Wanderlog, Authentic Food
# Quest, That Backpacker; Lonely Planet, In Your Pocket «Our favourite cafés and bars in Plovdiv», Wanderlog
# (nov. 2025), Arrival Guides; Lonely Planet «Ultimate Belgrade kafana guide», National Geographic, TableJourney,
# Culture Trip, Michelin (Langouste, 2025) en Belgrado.
C["sofia"] += [
 ("desayuno","Furna",["gastro"],"Panadería moderna con banitsa (hojaldre de queso) de muchos rellenos y buen café: el desayuno búlgaro.","Furna bakery Sofia banitsa","Furna, Sofia",{}),
 ("desayuno","Mekitsa & Coffee",["gastro"],"La mejor mekitsa (masa frita) de la ciudad, en la calle Graf Ignatiev.","Mekitsa and Coffee Sofia","Mekitsa & Coffee, Sofia",{}),
 ("comida","Divaka",["gastro"],"Cadena sencilla y barata de cocina búlgara: pide los huevos a la Panagyurishte.","Divaka Sofia","Divaka, Sofia",{}),
 ("cena","Moma Bulgarian Food and Wine",["gastro"],"El más recomendado para cocina búlgara y vino del país, en la calle Solunska.","Moma Sofia","Moma, Solunska, Sofia",{}),
 ("cena","Hadjidraganovite Kashti",["gastro","fiesta"],"Casas de estilo antiguo con cocina búlgara tradicional y música en directo.","Hadjidraganovite Kashti Sofia","Hadjidraganov's Houses, Sofia",{}),
 ("cena","Manastirska Magernitsa",["gastro"],"Recetas de monasterio en una casa con jardín, de los clásicos de la cocina búlgara.","Manastirska Magernitsa Sofia","Manastirska Magernitsa, Sofia",{}),
]
C["plovdiv"] += [
 ("desayuno","Dolce Fellini",["gastro"],"Pastelería y heladería italiana junto al estadio romano, con muy buen café.","Dolce Fellini Plovdiv","Dolce Fellini, Plovdiv",{}),
 ("comida","Pavazh",["gastro"],"Platos búlgaros de siempre con una vuelta, en el barrio de Kapana.","Pavazh Plovdiv","Pavazh, Plovdiv",{}),
 ("cena","Hemingway (Plovdiv)",["gastro","romantico"],"El restaurante mejor valorado de la ciudad, junto al centro.","Hemingway Plovdiv","Hemingway, Plovdiv",{}),
 ("cena","Philippopolis (restaurante-galería)",["gastro","romantico"],"Cocina cuidada en una casa-galería con jardín de la ciudad vieja; de 10 a medianoche.","Philippopolis gallery Plovdiv","Philippopolis, Plovdiv",{}),
 ("copas","Rahat Tepe",["fiesta","relax"],"Terraza de cerveza en la ladera de la colina Nebet, con sitio para cientos de personas en verano.","Rahat Tepe Plovdiv","Rahat Tepe, Plovdiv",{}),
 ("copas","Cat and Mouse (Kapana)",["fiesta"],"Bar de cerveza artesana con más de 100 cervezas búlgaras y europeas.","Cat and Mouse Plovdiv","Cat and Mouse, Plovdiv",{}),
]
C["belgrado"] += [
 ("desayuno","Ćiribu Ćiriba",["gastro"],"Uštipci (buñuelos) para desayunar en Zemun, el barrio de casas bajas junto al Danubio, como recomienda Lonely Planet.","Ciribu Ciriba Belgrade","Ćiribu Ćiriba, Beograd",{}),
 ("desayuno","Smokvica (Dorćol)",["gastro","relax"],"Brunch en Dorćol que por la noche se vuelve bar de vinos.","Smokvica Belgrade","Smokvica, Beograd",{}),
 ("comida","Stara Hercegovina",["gastro"],"Cocina de la región, contundente y casera.","Stara Hercegovina Belgrade","Stara Hercegovina, Beograd",{}),
 ("cena","Tri Šešira",["gastro","fiesta"],"La kafana de Skadarlija abierta desde 1864, con cocina serbia y tamburica en directo.","Tri Sesira Skadarlija","Tri šešira, Beograd",{}),
 ("cena","Dva Jelena",["gastro","fiesta"],"Restaurante y bar en el centro de Skadarlija: ćevapi, pljeskavica, sarma.","Dva Jelena Skadarlija","Dva jelena, Beograd",{}),
 ("cena","Langouste",["gastro","romantico"],"La primera estrella Michelin de Belgrado (2025), en Kosančićev venac sobre el río. Reserva.","Langouste Belgrade","Langouste, Beograd",{"lux":True}),
 ("copas","Bar Central (Belgrado)",["fiesta"],"Entre Skadarlija y Dorćol, de los que mejor hacen cócteles en Belgrado.","Bar Central Belgrade","Bar Central, Beograd",{}),
 ("copas","Rakia Bar",["fiesta","gastro"],"Para probar rakija de varias frutas antes de ir a cenar a una kafana.","Rakia Bar Belgrade","Rakia Bar, Beograd",{}),
]

CENTER = {"sofia": (42.6977, 23.3219), "plovdiv": (42.1446, 24.7490), "belgrado": (44.8176, 20.4569)}
TITLE = "Sofía, Plovdiv y Belgrado"
PATCHES = []
EXTRA_JS = r'''Object.assign(LOCALES,{BG:{...LOCALES.GR,n:"Bulgaria"},RS:{...LOCALES.HR,n:"Serbia"}});
Object.assign(KEYCC,{sofia:"BG",plovdiv:"BG",belgrado:"RS"});
Object.assign(FARES,{sofia:"metro, tranvía y bus",plovdiv:"el centro se hace andando; bus urbano",belgrado:"bus, tranvía y trolebús GSP"});
Object.assign(CURR,{sofia:{eur:1,mult:.6},plovdiv:{eur:1,mult:.55},belgrado:{sym:"din",rate:117,step:100,mult:.6}});
Object.assign(ALIAS,{sofia:"sofia","sofia bulgaria":"sofia",plovdiv:"plovdiv","plovdiv bulgaria":"plovdiv",belgrado:"belgrado",belgrade:"belgrado",beograd:"belgrado"});
Object.assign(AUXQ,{sofia:"Sofia",plovdiv:"Plovdiv",belgrado:"Belgrade"});
if(!DESTINOS.some(d=>d.n==="Sofía"))DESTINOS.push({n:"Sofía",c:"Bulgaria",fl:"🇧🇬",key:"sofia"});
if(!DESTINOS.some(d=>d.n==="Plovdiv"))DESTINOS.push({n:"Plovdiv",c:"Bulgaria",fl:"🇧🇬",key:"plovdiv"});
if(!DESTINOS.some(d=>d.n==="Belgrado"))DESTINOS.push({n:"Belgrado",c:"Serbia",fl:"🇷🇸",key:"belgrado"});
Object.assign(TRANSIT,{
  sofia:"El centro se hace andando; metro para lo demás. A Rila, excursión o coche; a Boyana, bus o taxi.",
  plovdiv:"Todo el centro, la ciudad vieja y Kapana se hacen andando (con cuestas en las colinas).",
  belgrado:"El centro, Kalemegdan y Skadarlija se hacen andando; a Zemun, bus o paseo junto al río; al Museo de Yugoslavia, trolebús.",
});
CLOSED.push([/^museo de yugoslavia$/i,1,"los lunes"]);
DURX.push([/excursi[oó]n al monasterio de rila/i,540],[/excursi[oó]n a la iglesia de boyana/i,180],[/excursi[oó]n al monasterio de bachkovo/i,300]);
Object.assign(INFO_MAS.country,{"Bulgaria":["Búlgaro (alfabeto cirílico)","Tipo C y F · 230V"],"Serbia":["Serbio (alfabetos cirílico y latino)","Tipo C y F · 230V"]});
Object.assign(INFO_MAS.best,{sofia:["May – Jun · Sep","20° – 27°"],plovdiv:["May – Jun · Sep","23° – 30°"],belgrado:["May – Jun · Sep","22° – 28°"]});
Object.assign(INFO_MAS.cur,{sofia:"Euro (€)",plovdiv:"Euro (€)",belgrado:"Dinar serbio (din)"});
BOOK.push([/^langouste$/i,"unos días antes",""]);
Object.assign(GUIDE_REV,{sofia:"nov. 2026",plovdiv:"nov. 2026",belgrado:"nov. 2026"});
'''
