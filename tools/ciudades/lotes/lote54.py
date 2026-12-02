# Lote 54: Chisináu, Andorra la Vella y San Marino (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["chisinau"] = [
 ("sight","Parque de la Catedral de Chisináu",["relax","foto"],"El parque del centro con la catedral de la Natividad y el Arco del Triunfo, frente al gobierno.","Chisinau Cathedral Park Arc of Triumph","Arcul de Triumf, Chișinău",{"kind":"parque"}),
 ("sight","Catedral de la Natividad (Chisináu)",["cultural"],"La catedral ortodoxa neoclásica de 1836, con su campanario reconstruido.","Nativity Cathedral Chisinau","Catedrala Nașterea Domnului, Chișinău",{"kind":"iglesia"}),
 ("sight","Bulevar Ștefan cel Mare",["compras","foto"],"La avenida principal, con edificios de época zarista y soviética, el parque Ștefan cel Mare y su estatua.","Stefan cel Mare Boulevard Chisinau","Bulevardul Ștefan cel Mare și Sfânt, Chișinău",{"kind":"barrio"}),
 ("sight","Mercado Central de Chisináu",["gastro","foto"],"El gran mercado de abastos al aire libre, con frutos secos, quesos, vino casero y flores.","Piata Centrala Chisinau","Piața Centrală, Chișinău",{"kind":"mercado"}),
 ("sight","Parque Valea Morilor",["relax"],"El parque del lago con la gran escalinata de piedra y paseos junto al agua.","Valea Morilor Chisinau","Parcul Valea Morilor, Chișinău",{"kind":"parque"}),
 ("sight","Excursión a las bodegas de Cricova",["gastro","aventura"],"La ciudad subterránea del vino, con más de 100 km de galerías que se recorren en vehículo, con cata, a 20 minutos. Solo con visita reservada; lleva el pasaporte.","Cricova winery cellars","Cricova",{}),
 ("sight","Excursión a Orheiul Vechi",["cultural","foto"],"El monasterio excavado en el acantilado sobre el meandro del río Răut, a una hora.","Orheiul Vechi cave monastery","Orheiul Vechi",{}),
]
C["andorralavella"] = [
 ("sight","Barri Antic de Andorra la Vella",["foto"],"Las calles de piedra del casco viejo, en la ladera sobre el río Valira.","Barri Antic Andorra la Vella","Barri Antic, Andorra la Vella",{"kind":"barrio"}),
 ("sight","Casa de la Vall",["cultural"],"La casa solariega del siglo XVI que fue sede del parlamento andorrano durante siglos. Visitas guiadas: confirma el horario.","Casa de la Vall Andorra","Casa de la Vall, Andorra la Vella",{"kind":"monumento"}),
 ("sight","Iglesia de Sant Esteve",["cultural"],"La iglesia románica del centro, con su ábside del siglo XII.","Sant Esteve Andorra la Vella","Església de Sant Esteve, Andorra la Vella",{"kind":"iglesia"}),
 ("sight","Avinguda Meritxell",["compras"],"La gran calle de tiendas, la del comercio libre de impuestos, entre Andorra la Vella y Escaldes.","Avinguda Meritxell Andorra","Avinguda Meritxell, Andorra la Vella",{"kind":"barrio"}),
 ("sight","Caldea",["relax","romantico"],"El balneario termal de la aguja de cristal en Escaldes-Engordany, con lagunas interiores y exteriores. El horario cambia según el día y la época: confírmalo.","Caldea Andorra","Caldea, Escaldes-Engordany",{"kind":"termas"}),
 ("sight","Excursión al lago de Engolasters",["relax","foto","aventura"],"El lago de montaña entre pinos sobre Escaldes, con un camino llano alrededor, a 20 minutos.","Estany d'Engolasters","Estany d'Engolasters",{}),
]
C["sanmarino"] = [
 ("sight","Torre Guaita",["foto","cultural"],"La primera y más antigua de las tres torres sobre el monte Titano, con vistas hasta el Adriático. El horario cambia según la época: confírmalo.","Guaita Tower San Marino","Prima Torre Guaita, San Marino",{"kind":"mirador"}),
 ("sight","Torre Cesta",["foto","cultural"],"La segunda torre, en la cima más alta del Titano, con el museo de armas antiguas.","Cesta Tower San Marino","Seconda Torre Cesta, San Marino",{"kind":"mirador"}),
 ("sight","Palazzo Pubblico de San Marino",["cultural","foto"],"El ayuntamiento-parlamento neogótico de la plaza de la Libertad, con la guardia en la puerta. Puede cerrar por actos oficiales.","Palazzo Pubblico San Marino","Palazzo Pubblico, San Marino",{"kind":"monumento"}),
 ("sight","Basílica de San Marino",["cultural"],"La basílica neoclásica con las reliquias del santo fundador.","Basilica di San Marino","Basilica di San Marino",{"kind":"iglesia"}),
 ("sight","Centro histórico de San Marino",["compras","foto"],"Las calles empedradas y murallas del monte Titano, Patrimonio de la Humanidad, llenas de tiendas.","San Marino historic centre","Contrada del Collegio, San Marino",{"kind":"barrio"}),
 ("atardecer","Paso de las Brujas",["romantico","foto"],"El sendero entre la primera y la segunda torre, con la vista de las torres y del valle al atardecer.","Passo delle Streghe San Marino","Passo delle Streghe, San Marino",{"kind":"mirador"}),
]

# Mesa y noche (dic. 2026). Fuentes: In Your Pocket «Traditional restaurants», Culture Trip, Spotted by Locals,
# Wanderlog (Chisináu); Estiber «Mejores restaurantes de Andorra la Vella», visitandorra.com (Can Manel, Minim's),
# Guía Michelin (Celler d'en Toni), Mochileando por el mundo; Ware on the Globe (sep. 2026), Wanderlog,
# RestaurantGuru (San Marino).
C["chisinau"] += [
 ("comida","La Plăcinte",["gastro"],"Plăcinte (empanadas moldavas de queso, patata o col) y cocina casera, con música en directo.","La Placinte Chisinau","La Plăcinte, Ștefan cel Mare, Chișinău",{}),
 ("cena","Taifas (Chisináu)",["gastro","fiesta"],"Cocina moldava y hospitalidad de la casa en la calle București.","Taifas Chisinau","Taifas, Chișinău",{}),
 ("cena","Popasul Dacilor",["gastro"],"Restaurante rústico en una casa antigua, de los clásicos de la cocina moldava.","Popasul Dacilor Chisinau","Popasul Dacilor, Chișinău",{}),
 ("comida","Fuior",["gastro"],"Cocina moldava con toques de fusión: pide las empanadillas negras.","Fuior Chisinau","Fuior, Chișinău",{}),
 ("copas","Carpe Diem Wine Bar",["gastro","romantico"],"Bar de vinos donde te guían por los vinos de Moldavia, uno de los grandes países del vino.","Carpe Diem wine bar Chisinau","Carpe Diem, Chișinău",{}),
 ("desayuno","Crème de la Crème (Chisináu)",["gastro"],"Pastelería para un dulce o algo ligero.","Creme de la Creme Chisinau","Crème de la Crème, Chișinău",{}),
]
C["andorralavella"] += [
 ("comida","Minim's",["gastro"],"Cocina andorrana casera en la calle Antic Carrer Major: trucha a la andorrana, caracoles a la llauna.","Minims Andorra la Vella","Antic Carrer Major 5, Andorra la Vella",{}),
 ("comida","Can Manel",["gastro"],"Restaurante de toda la vida en la plaza Príncep Benlloch.","Can Manel Andorra la Vella","Plaça Príncep Benlloch, Andorra la Vella",{}),
 ("cena","Celler d'en Toni",["gastro","romantico"],"Un clásico desde 1964, en la Guía Michelin de Andorra.","Celler d en Toni Andorra","Celler d'en Toni, Andorra la Vella",{}),
 ("cena","Borda Estevet",["gastro","romantico"],"Borda de piedra y vigas de madera; confirma qué carta tienen ahora.","Borda Estevet Andorra","Borda Estevet, Andorra la Vella",{}),
]
C["sanmarino"] += [
 ("comida","Bar Piadineria La Capanna",["gastro","relax"],"Piadina y patatas fritas en una terraza con vistas, entre el Hotel Cesare y el camino a las torres.","La Capanna piadina San Marino","La Capanna, San Marino",{}),
 ("cena","La Terrazza (San Marino)",["gastro","romantico"],"De los mejor valorados del centro histórico, en Contrada del Collegio, con vistas.","La Terrazza San Marino","Contrada del Collegio, San Marino",{}),
 ("comida","Ritrovo dei Lavoratori XXVIII Luglio",["gastro"],"Trattoria muy reseñada en Via Androne dei Bastioni.","Ritrovo dei Lavoratori San Marino","Via Androne dei Bastioni, San Marino",{}),
 ("copas","Bar del Hotel Cesare",["romantico"],"El mejor aperitivo de la ciudad, según la guía, nada más entrar por las murallas.","Hotel Cesare San Marino","Hotel Cesare, San Marino",{}),
]

CENTER = {"chisinau": (47.0245, 28.8323), "andorralavella": (42.5063, 1.5218), "sanmarino": (43.9356, 12.4473)}
TITLE = "Chisináu, Andorra la Vella y San Marino"
PATCHES = []
EXTRA_JS = r'''Object.assign(LOCALES,{MD:{...LOCALES.GR,n:"Moldavia"},AD:{...LOCALES.ES,n:"Andorra"},SM:{...LOCALES.IT,n:"San Marino"}});
Object.assign(KEYCC,{chisinau:"MD",andorralavella:"AD",sanmarino:"SM"});
Object.assign(FARES,{chisinau:"trolebús y microbús",andorralavella:"bus nacional",sanmarino:"el centro se hace andando; bus desde Rímini"});
Object.assign(CURR,{chisinau:{sym:"lei",rate:19.5,step:10,mult:.5},andorralavella:{eur:1,mult:.95},sanmarino:{eur:1,mult:.95}});
Object.assign(ALIAS,{chisinau:"chisinau",kishinev:"chisinau","chisinau moldavia":"chisinau",andorralavella:"andorralavella","andorra la vella":"andorralavella",andorra:"andorralavella",sanmarino:"sanmarino","san marino":"sanmarino","republica de san marino":"sanmarino"});
Object.assign(AUXQ,{chisinau:"Chișinău",andorralavella:"Andorra la Vella",sanmarino:"San Marino"});
if(!DESTINOS.some(d=>d.n==="Chisináu"))DESTINOS.push({n:"Chisináu",c:"Moldavia",fl:"🇲🇩",key:"chisinau"});
if(!DESTINOS.some(d=>d.n==="Andorra la Vella"))DESTINOS.push({n:"Andorra la Vella",c:"Andorra",fl:"🇦🇩",key:"andorralavella"});
if(!DESTINOS.some(d=>d.n==="San Marino"))DESTINOS.push({n:"San Marino",c:"San Marino",fl:"🇸🇲",key:"sanmarino"});
Object.assign(TRANSIT,{
  chisinau:"El centro se hace andando; trolebús para lo demás. A Cricova y Orheiul Vechi, excursión organizada o coche.",
  andorralavella:"Andorra la Vella y Escaldes se hacen andando por la Avinguda Meritxell; bus nacional a las parroquias.",
  sanmarino:"El centro del monte Titano se hace andando, con cuestas; se llega en bus desde Rímini o en el teleférico desde Borgo Maggiore.",
});
BOOK.push([/excursi[oó]n a las bodegas de cricova/i,"unos días","Solo con visita reservada; lleva el pasaporte."]);
DURX.push([/excursi[oó]n a las bodegas de cricova/i,240],[/excursi[oó]n a orheiul vechi/i,360],[/excursi[oó]n al lago de engolasters/i,180],[/^caldea$/i,180]);
Object.assign(INFO_MAS.country,{"Moldavia":["Rumano (ruso muy extendido)","Tipo C y F · 230V"],"Andorra":["Catalán (español y francés muy extendidos)","Tipo C y F · 230V"],"San Marino":["Italiano","Tipo C, F y L · 230V"]});
Object.assign(INFO_MAS.best,{chisinau:["May – Jun · Sep","22° – 28°"],andorralavella:["Jun – Sep · Dic – Mar","18° – 25°"],sanmarino:["May – Jun · Sep","21° – 28°"]});
Object.assign(INFO_MAS.cur,{chisinau:"Leu moldavo (lei)",andorralavella:"Euro (€)",sanmarino:"Euro (€)"});
Object.assign(GUIDE_REV,{chisinau:"nov. 2026",andorralavella:"nov. 2026",sanmarino:"nov. 2026"});
'''
