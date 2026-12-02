# Lote 44: Poznań, Gotemburgo y Malmö (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["poznan"] = [
 ("sight","Stary Rynek y Ayuntamiento de Poznań",["foto","fiesta"],"La plaza del mercado de casas de colores y el ayuntamiento renacentista, en cuya torre dos cabritos mecánicos se topan cada día a las 12.","Poznań town hall goats","Stary Rynek, Poznań",{"kind":"plaza"}),
 ("sight","Puerta de Poznań (Brama Poznania)",["cultural"],"El centro interactivo sobre el nacimiento de Polonia, frente a la isla de la catedral. Cerrado los lunes; de martes a viernes de 9 a 18, fines de semana de 10 a 19.","Brama Poznania ICHOT","Brama Poznania, Poznań",{"kind":"museo"}),
 ("sight","Catedral de Poznań",["cultural"],"La catedral de Ostrów Tumski, en la isla donde empezó el país, con las tumbas de los primeros reyes.","Poznań Cathedral Ostrów Tumski","Archikatedra Poznańska",{"kind":"iglesia"}),
 ("sight","Museo del Croissant de San Martín",["gastro","cultural"],"La demostración, con cata, del rogal świętomarciński, el cruasán relleno de semilla de amapola blanca de la ciudad, junto a la plaza. Pases a hora fija: confírmalos.","Rogal świętomarciński Poznań","Rogalowe Muzeum Poznania",{"kind":"museo"}),
 ("sight","Iglesia de la Fara (Poznań)",["cultural","foto"],"La gran iglesia barroca de San Estanislao, con su órgano histórico.","Fara Poznań","Fara Poznańska",{"kind":"iglesia"}),
 ("sight","Castillo Imperial de Poznań",["foto","cultural"],"El castillo neorrománico del káiser Guillermo II, hoy centro cultural.","Zamek Cesarski Poznań","Zamek Cesarski, Poznań",{"kind":"monumento"}),
 ("sight","Lago Malta",["relax","aventura"],"El lago con paseo alrededor, pistas de deporte y tren de juguete, al este del centro.","Malta lake Poznań","Jezioro Maltańskie, Poznań",{"kind":"parque"}),
]
C["gotemburgo"] = [
 ("sight","Navidad en Liseberg",["romantico","fiesta","gastro"],"El parque de atracciones se convierte en mercado de Navidad con millones de luces; en 2026, del 14 de noviembre al 30 de diciembre. En verano abre como parque: confirma fechas.","Liseberg Christmas","Liseberg, Göteborg",{}),
 ("sight","Haga",["foto","gastro","compras"],"El barrio de casas de madera de Haga Nygata, con cafés y bollos de canela gigantes.","Haga Göteborg","Haga Nygata, Göteborg",{"kind":"barrio"}),
 ("sight","Feskekörka",["gastro","foto"],"La «iglesia del pescado», el mercado de pescado y marisco en un edificio neogótico junto al canal.","Feskekörka Göteborg","Feskekörka, Göteborg",{"kind":"mercado"}),
 ("sight","Museo de Arte de Gotemburgo",["cultural"],"Arte nórdico de los siglos XIX y XX en lo alto de Götaplatsen, junto a la estatua de Poseidón. Confirma los días de apertura.","Göteborgs konstmuseum Poseidon","Göteborgs konstmuseum",{"kind":"museo"}),
 ("sight","Slottsskogen",["relax"],"El gran parque de la ciudad, con lagos, focas, pingüinos y alces del pequeño zoo gratuito.","Slottsskogen Göteborg","Slottsskogen, Göteborg",{"kind":"parque"}),
 ("sight","Skansen Kronan",["foto"],"El fuerte del siglo XVII en la colina sobre Haga, con vistas de la ciudad.","Skansen Kronan Göteborg","Skansen Kronan, Göteborg",{"kind":"mirador"}),
 ("sight","Excursión al archipiélago sur de Gotemburgo",["relax","foto","aventura"],"Islas de granito sin coches como Styrsö o Vrångö, en el ferry de línea desde Saltholmen (con el billete de transporte urbano).","Gothenburg southern archipelago Styrsö","Saltholmen, Göteborg",{}),
]
C["malmo"] = [
 ("sight","Castillo de Malmöhus",["cultural","foto"],"La fortaleza renacentista con foso, hoy Malmö Museum y museo de arte. De septiembre a mayo, cerrado los lunes (de martes a domingo, de 11 a 17; los jueves, hasta las 19); en verano, todos los días.","Malmöhus Castle","Malmöhus slott",{"kind":"museo"}),
 ("sight","Turning Torso",["foto"],"El rascacielos retorcido de Calatrava, de 190 metros, en el barrio nuevo de Västra Hamnen.","Turning Torso Malmö","Turning Torso, Malmö",{"kind":"monumento"}),
 ("sight","Lilla Torg",["foto","fiesta"],"La plaza pequeña de casas de entramado y terrazas, la más animada del casco viejo.","Lilla Torg Malmö","Lilla Torg, Malmö",{"kind":"plaza"}),
 ("sight","Parques del castillo de Malmö",["relax"],"Kungsparken y Slottsparken, con canales, molino y jardines junto al castillo.","Kungsparken Malmö","Kungsparken, Malmö",{"kind":"parque"}),
 ("sight","Ribersborg y su baño de agua fría",["relax","aventura"],"La playa de la ciudad con el kallbadhus de madera sobre el agua, con saunas y baño en el mar todo el año. Confirma el horario.","Ribersborgs kallbadhus","Ribersborgs Kallbadhus, Malmö",{"kind":"termas"}),
 ("sight","Excursión a Copenhague desde Malmö",["cultural","foto","compras"],"Al otro lado del puente de Øresund, a 35 minutos en tren.","Øresund Bridge Copenhagen","København H",{}),
 ("sight","Excursión a Lund",["cultural","foto"],"La ciudad universitaria con la catedral románica y su reloj astronómico, a 10 minutos en tren.","Lund Cathedral","Lunds domkyrka",{}),
]

# Mesa y noche (dic. 2026). Fuentes: visitpoznan.pl (desayunos junto al Stary Rynek, restaurantes A-Z), In Your Pocket
# Poznań, Finding the Universe (cerveza, 2026); goteborg.com (fika, pescado y marisco, Magasinsgatan, 12 cocktail bars),
# Stena Line, Thatsup, Time Out Sweden, Michelin (Fiskekrogen); Olive Magazine, Culture Trip, Visit Sweden, Time Out
# (Malmö). Fuera Bastard (Malmö): sin confirmación de que siga abierto.
C["poznan"] += [
 ("desayuno","Lavenda (Poznań)",["gastro"],"De los primeros sitios de desayuno de la ciudad, junto a la plaza del Mercado; abre a las 8 todos los días.","Lavenda Poznan","Wodna 3, Poznań",{}),
 ("desayuno","Kaferdm",["gastro"],"Café de especialidad y bollería de la casa a dos minutos de la plaza, con mesas fuera en verano.","Kaferdm Poznan","Kaferdm, Poznań",{}),
 ("comida","Brovaria",["gastro","fiesta"],"Cervecería con fábrica propia y restaurante en la misma plaza del Mercado.","Brovaria Poznan","Brovaria, Poznań",{}),
 ("cena","Młyńska 12",["gastro","romantico"],"Restaurante recomendado por la Guía Michelin, con café de desayunos y bar de cócteles en la azotea (Twelve).","Mlynska 12 Poznan","Młyńska 12, Poznań",{}),
 ("copas","Lot Chmiela",["fiesta"],"Cerveza artesana a un paso de la plaza, con juegos de mesa y patio en verano.","Lot Chmiela Poznan","Lot Chmiela, Poznań",{}),
 ("copas","PRL Pub",["fiesta"],"Bar en un sótano decorado con objetos de la Polonia comunista.","PRL pub Poznan","PRL, Poznań",{}),
]
C["gotemburgo"] += [
 ("desayuno","Café Husaren",["gastro","relax"],"La parada de fika de Haga, famosa por sus bollos de canela gigantes; también sándwiches.","Cafe Husaren Haga","Café Husaren, Göteborg",{}),
 ("desayuno","da Matteo (Magasinsgatan)",["gastro"],"Café, panadería y tostador en el patio de Magasinsgatan.","da Matteo Magasinsgatan","da Matteo, Magasinsgatan, Göteborg",{}),
 ("cena","Fiskekrogen",["gastro","romantico"],"Pescado y marisco de lujo frente al canal; en la Guía Michelin. Reserva.","Fiskekrogen Gothenburg","Fiskekrogen, Göteborg",{"lux":True}),
 ("cena","Kulting",["gastro","fiesta"],"Bar-restaurante animado de Magasinsgatan, con cocina abierta hasta medianoche el fin de semana.","Kulting Goteborg","Kulting, Göteborg",{}),
 ("copas","Bar Bruno",["fiesta"],"Bar de cócteles en el centro.","Bar Bruno Gothenburg","Bar Bruno, Göteborg",{}),
 ("copas","Brewers Beer Bar (Magasinsgatan)",["fiesta"],"Cervezas artesanas suecas en la calle de los bares de moda.","Brewers Beer Bar Magasinsgatan","Brewers Beer Bar, Magasinsgatan, Göteborg",{}),
]
C["malmo"] += [
 ("desayuno","Lilla Kafferosteriet",["gastro","relax"],"Microtostador en una casa antigua con jardín: el fika de siempre en Malmö.","Lilla Kafferosteriet Malmo","Lilla Kafferosteriet, Malmö",{}),
 ("desayuno","Pronto (Lilla Torg)",["gastro"],"Café de la plaza Lilla Torg famoso por sus tartas de queso.","Pronto Lilla Torg Malmo","Pronto, Lilla Torg, Malmö",{}),
 ("comida","Lyran",["gastro"],"Bistró en una casa del siglo XVI junto a Lilla Torg, de techos bajos y muchas salitas.","Lyran Malmo","Lyran, Malmö",{}),
 ("cena","Johan P",["gastro","romantico"],"Pescado y marisco: salmón ahumado, cigalas, sopa de pescado y mejillones.","Johan P Malmo","Johan P, Malmö",{}),
 ("cena","La Grappa (Malmö)",["gastro"],"Clásicos italianos de pasta, pizza y risotto con buen producto.","La Grappa Malmo","La Grappa, Malmö",{}),
 ("copas","Mello Yello",["fiesta"],"De los bares más conocidos de Lilla Torg, con su terraza amarilla enorme.","Mello Yello Malmo","Mello Yello, Malmö",{}),
]

CENTER = {"poznan": (52.4064, 16.9252), "gotemburgo": (57.7089, 11.9746), "malmo": (55.6050, 13.0038)}
TITLE = "Poznań, Gotemburgo y Malmö"
PATCHES = []
EXTRA_JS = r'''Object.assign(KEYCC,{poznan:"PL",gotemburgo:"SE",malmo:"SE"});
Object.assign(FARES,{poznan:"tranvía y bus MPK",gotemburgo:"tranvía Västtrafik (el ferry del archipiélago entra en el billete)",malmo:"bus Skånetrafiken; tren a Copenhague y Lund"});
Object.assign(CURR,{poznan:{sym:"zł",rate:4.3,step:5,mult:.65},gotemburgo:{sym:"kr",rate:11,step:10,mult:1.1},malmo:{sym:"kr",rate:11,step:10,mult:1.05}});
Object.assign(ALIAS,{poznan:"poznan","poznan polonia":"poznan",posen:"poznan",gotemburgo:"gotemburgo",goteborg:"gotemburgo",gothenburg:"gotemburgo",malmo:"malmo","malmo suecia":"malmo"});
Object.assign(AUXQ,{poznan:"Poznań",gotemburgo:"Gothenburg",malmo:"Malmö"});
if(!DESTINOS.some(d=>d.n==="Poznań"))DESTINOS.push({n:"Poznań",c:"Polonia",fl:"🇵🇱",key:"poznan"});
if(!DESTINOS.some(d=>d.n==="Gotemburgo"))DESTINOS.push({n:"Gotemburgo",c:"Suecia",fl:"🇸🇪",key:"gotemburgo"});
if(!DESTINOS.some(d=>d.n==="Malmö"))DESTINOS.push({n:"Malmö",c:"Suecia",fl:"🇸🇪",key:"malmo"});
Object.assign(TRANSIT,{
  poznan:"El casco viejo se hace andando; a Ostrów Tumski y al lago Malta, tranvía o un paseo.",
  gotemburgo:"El centro, Haga y Avenyn se hacen andando; tranvía para lo demás. Al archipiélago, tranvía a Saltholmen y ferry.",
  malmo:"El centro se hace andando o en bici; a Västra Hamnen, bus o paseo junto al mar. A Copenhague y Lund, tren.",
});
CLOSED.push([/^puerta de pozna[nń]/i,1,"los lunes"],[/^castillo de malm[oö]hus$/i,1,"los lunes (de septiembre a mayo)"]);
HOURS.unshift([/^puerta de pozna[nń]/i,"09:00","18:00","18:00"],[/^castillo de malm[oö]hus$/i,"11:00","17:00","17:00"]);
SEASON.push([/^navidad en liseberg$/i,[11,12],"del 14 de noviembre al 30 de diciembre"]);
DURX.push([/excursi[oó]n al archipi[eé]lago sur de gotemburgo/i,360],[/excursi[oó]n a copenhague desde malm[oö]/i,480],[/excursi[oó]n a lund/i,240],[/^navidad en liseberg$/i,180]);
Object.assign(INFO_MAS.best,{poznan:["May – Sep","19° – 24°"],gotemburgo:["Jun – Ago","18° – 21°"],malmo:["Jun – Ago","19° – 22°"]});
Object.assign(INFO_MAS.cur,{poznan:"Esloti (zł)",gotemburgo:"Corona sueca (kr)",malmo:"Corona sueca (kr)"});
Object.assign(GUIDE_REV,{poznan:"nov. 2026",gotemburgo:"nov. 2026",malmo:"nov. 2026"});
'''
