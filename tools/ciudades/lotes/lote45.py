# Lote 45: Kiruna y Abisko, Tromsø y Rovaniemi (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["kiruna"] = [
 ("sight","Icehotel",["romantico","foto","aventura"],"El hotel de hielo de Jukkasjärvi, que se rehace cada invierno con hielo del río Torne, con visitas de día. En la temporada 2026-27, del 11 de diciembre a abril.","Icehotel Jukkasjärvi","Icehotel, Jukkasjärvi",{}),
 ("sight","Mina de hierro de LKAB",["cultural","aventura"],"La visita guiada de tres horas a la mina subterránea que obliga a mudar la ciudad, desde el centro de turismo. Todo el año, con reserva.","LKAB Kiruna mine visitor centre","Kiruna Turistcenter",{"kind":"museo"}),
 ("sight","Iglesia de Kiruna",["cultural","foto"],"La gran iglesia de madera de 1912, trasladada entera cinco kilómetros en 2025 por la mina. Confirma si ya ha reabierto en su nuevo sitio.","Kiruna kyrka","Kiruna kyrka",{"kind":"iglesia"}),
 ("sight","Excursión a la Aurora Sky Station (Abisko)",["romantico","aventura","foto"],"El telesilla nocturno al monte Nuolja, en uno de los mejores sitios para ver auroras, a hora y media. Visitas de noche del 19 de octubre al 27 de marzo; con mal tiempo, cierra.","Aurora Sky Station Abisko","Abisko Turiststation",{}),
 ("sight","Excursión al parque nacional de Abisko",["aventura","foto","relax"],"El cañón del Abiskojåkka y los lagos y montañas del parque, junto al lago Torneträsk.","Abisko canyon","Abisko nationalpark",{}),
]
C["tromso"] = [
 ("sight","Fjellheisen",["foto","romantico"],"El teleférico al monte Storsteinen, a 421 metros, con toda la isla y los fiordos a los pies. Todos los días de 9 a medianoche.","Fjellheisen Tromsø view","Fjellheisen, Tromsø",{"kind":"mirador"}),
 ("sight","Catedral del Ártico",["cultural","foto"],"La iglesia triangular blanca de 1965 al otro lado del puente, con una gran vidriera. El horario cambia cada semana: confírmalo en su web.","Arctic Cathedral Tromsø","Ishavskatedralen, Tromsø",{"kind":"iglesia"}),
 ("sight","Polaria",["cultural","aventura"],"El centro del Ártico con acuario y focas barbudas, en un edificio de bloques de hielo inclinados. Confirma el horario.","Polaria Tromsø","Polaria, Tromsø",{"kind":"zoo"}),
 ("sight","Storgata de Tromsø",["compras","foto"],"La calle principal de casas de madera del siglo XIX, con la catedral de madera y el puerto al lado.","Storgata Tromsø","Storgata, Tromsø",{"kind":"barrio"}),
 ("sight","Excursión a Kvaløya y Sommarøy",["foto","relax","aventura"],"Fiordos, montañas y playas blancas de la isla de las Ballenas hasta el pueblo pesquero de Sommarøy, a una hora en coche.","Sommarøy","Sommarøy",{}),
 ("copas","Ølhallen",["fiesta"],"La cervecería de la fábrica Mack, abierta desde 1928, con decenas de grifos.","Ølhallen Tromsø Mack","Ølhallen, Tromsø",{}),
]
C["rovaniemi"] = [
 ("sight","Aldea de Papá Noel",["romantico","foto","compras"],"La aldea sobre el Círculo Polar Ártico, con la oficina de Papá Noel y la oficina de correos, a 8 km del centro. Pasear y ver a Papá Noel es gratis; cada empresa tiene su horario, más largo en Navidad.","Santa Claus Village Rovaniemi","Santa Claus Village, Rovaniemi",{}),
 ("sight","Arktikum",["cultural"],"El museo de Laponia y del Ártico bajo un largo túnel de cristal junto al río. Del 1 de diciembre al 28 de febrero, todos los días de 10 a 18; el resto del año, de martes a domingo.","Arktikum Rovaniemi","Arktikum, Rovaniemi",{"kind":"museo"}),
 ("sight","Puente de la Vela del Leñador",["foto"],"El puente sobre el Kemijoki con las dos torres de la «vela», símbolo de la ciudad.","Jätkänkynttilä bridge Rovaniemi","Jätkänkynttilä, Rovaniemi",{"kind":"puente"}),
 ("sight","Ounasvaara",["aventura","foto"],"La colina de esquí y senderos frente a la ciudad, con vistas del río y del centro.","Ounasvaara Rovaniemi","Ounasvaara, Rovaniemi",{"kind":"mirador"}),
 ("sight","Orilla del Kemijoki",["relax","romantico"],"El paseo junto al río helado en invierno, entre el Arktikum y el centro.","Kemijoki river Rovaniemi","Lordinkuja, Rovaniemi",{"kind":"barrio"}),
]

# Mesa y noche (dic. 2026). Fuentes: Visit Norway (Mathallen, Smørtorget), visittromso.no (Smak, comida local),
# Fjord Tours, Nord-Norge, Wanderlog (oct. 2025); Time Out Finland, Visit Rovaniemi, Megan Starr, Lonely Planet;
# Visit Sweden, Scandic (Kiruna). En Kiruna el centro se está mudando: solo lo que está en el centro nuevo o en OSM.
C["kiruna"] += [
 ("comida","Stejk Street Food",["gastro"],"Comida callejera de carne de reno y alce, de lo mejor valorado de Kiruna para comer.","Stejk Street Food Kiruna","Stejk, Kiruna",{}),
 ("copas","Bar de la azotea del Scandic Kiruna",["fiesta","romantico"],"El bar en lo alto del hotel junto al ayuntamiento nuevo, con vistas de la ciudad que se muda y las montañas.","Scandic Kiruna","Scandic Kiruna",{}),
]
C["tromso"] += [
 ("desayuno","Risø mat og kaffebar",["gastro"],"Café de barra con desayunos y comidas sanas de toque nórdico, donde desayuna la gente de Tromsø.","Riso kaffebar Tromso","Risø, Tromsø",{}),
 ("desayuno","Kaffebønna Stortorget",["gastro"],"El café de la plaza Stortorget, de los favoritos para el primer café.","Kaffebonna Stortorget Tromso","Kaffebønna, Stortorget, Tromsø",{}),
 ("comida","Smørtorget",["gastro","compras"],"Café y tienda de segunda mano de aire vintage: comidas calientes, gachas y postres.","Smortorget Tromso","Smørtorget, Tromsø",{}),
 ("cena","Mathallen (Tromsø)",["gastro"],"Bistró de cocina noruega moderna con producto del Ártico (bacalao skrei, reno). Reserva en invierno.","Mathallen Tromso","Mathallen, Grønnegata, Tromsø",{"lux":True}),
 ("cena","Hildr Gastro Bar",["gastro"],"Cocina del norte de Noruega puesta al día, en plan bar de raciones.","Hildr Gastro Bar Tromso","Hildr, Tromsø",{}),
 ("copas","Emma's Winebar",["romantico"],"Bar de vinos para el aperitivo antes de cenar.","Emmas Tromso","Emmas, Tromsø",{}),
]
C["rovaniemi"] += [
 ("cena","Restaurant Nili",["gastro","romantico"],"Cocina de Laponia (reno salteado con puré y arándanos rojos) entre lámparas de cuernos de reno. Reserva en invierno.","Restaurant Nili Rovaniemi","Nili, Rovaniemi",{}),
 ("comida","Café & Bar 21",["gastro","fiesta"],"Café-bar del centro con sopa de reno, de oso y gofres salados.","Cafe Bar 21 Rovaniemi","Cafe & Bar 21, Rovaniemi",{}),
 ("cena","Arctic Boulevard",["gastro"],"El restaurante del Arctic Light Hotel, platos tradicionales lapones con presentación moderna.","Arctic Light Hotel Rovaniemi","Arctic Light Hotel, Rovaniemi",{}),
 ("comida","Roka Street Bistro",["gastro"],"Bocadillo de reno con salsa de bayas y gofres salados de reno, salmón y gambas.","Roka Rovaniemi","Roka, Rovaniemi",{}),
 ("cena","Gustav Kitchen & Bar",["gastro"],"Cocina informal pero cuidada en el centro.","Gustav Rovaniemi","Gustav, Rovaniemi",{}),
]

CENTER = {"kiruna": (67.8558, 20.2253), "tromso": (69.6492, 18.9553), "rovaniemi": (66.5039, 25.7294)}
TITLE = "Kiruna y Abisko, Tromsø y Rovaniemi"
PATCHES = []
EXTRA_JS = r'''Object.assign(KEYCC,{kiruna:"SE",tromso:"NO",rovaniemi:"FI"});
Object.assign(FARES,{kiruna:"bus local; a Abisko, tren o bus",tromso:"bus Svipper",rovaniemi:"bus urbano; a la aldea de Papá Noel, bus"});
Object.assign(CURR,{kiruna:{sym:"kr",rate:11,step:10,mult:1.15},tromso:{sym:"kr",rate:11.7,step:10,mult:1.45},rovaniemi:{eur:1,mult:1.15}});
Object.assign(ALIAS,{kiruna:"kiruna",abisko:"kiruna","kiruna y abisko":"kiruna",jukkasjarvi:"kiruna",tromso:"tromso",tromsoe:"tromso",rovaniemi:"rovaniemi","laponia finlandesa":"rovaniemi"});
Object.assign(AUXQ,{kiruna:"Kiruna",tromso:"Tromsø",rovaniemi:"Rovaniemi"});
if(!DESTINOS.some(d=>d.n==="Kiruna"))DESTINOS.push({n:"Kiruna",c:"Suecia",fl:"🇸🇪",key:"kiruna"});
if(!DESTINOS.some(d=>d.n==="Tromsø"))DESTINOS.push({n:"Tromsø",c:"Noruega",fl:"🇳🇴",key:"tromso"});
if(!DESTINOS.some(d=>d.n==="Rovaniemi"))DESTINOS.push({n:"Rovaniemi",c:"Finlandia",fl:"🇫🇮",key:"rovaniemi"});
Object.assign(TRANSIT,{
  kiruna:"Kiruna se recorre a pie; al Icehotel, bus a Jukkasjärvi (20 minutos); a Abisko, tren o bus (hora y media).",
  tromso:"El centro de la isla se hace andando; a la Catedral del Ártico y al Fjellheisen, cruzando el puente a pie o en bus.",
  rovaniemi:"El centro se hace andando; a la aldea de Papá Noel, bus desde el centro (unos 20 minutos).",
});
HOURS.unshift([/^fjellheisen$/i,"09:00","23:30","23:30"]);
SEASON.push([/^icehotel$/i,[12,1,2,3,4],"de mediados de diciembre a abril"],[/excursi[oó]n a la aurora sky station/i,[10,11,12,1,2,3],"del 19 de octubre al 27 de marzo"]);
BOOK.push([/^mina de hierro de lkab$/i,"unos días","Visita guiada con reserva; los días e idiomas cambian según la temporada."]);
DURX.push([/excursi[oó]n a la aurora sky station/i,360],[/excursi[oó]n al parque nacional de abisko/i,480],[/excursi[oó]n a kval[oø]ya/i,420],[/^mina de hierro de lkab$/i,180],[/^icehotel$/i,180],[/^aldea de pap[aá] noel$/i,240]);
Object.assign(INFO_MAS.best,{kiruna:["Dic – Mar (auroras) · Jun – Jul","−15° – 15°"],tromso:["Dic – Mar (auroras) · Jun – Jul","−4° – 15°"],rovaniemi:["Dic – Mar · Jun – Jul","−12° – 20°"]});
Object.assign(INFO_MAS.cur,{kiruna:"Corona sueca (kr)",tromso:"Corona noruega (kr)",rovaniemi:"Euro (€)"});
BOOK.push([/^mathallen \(troms[oø]\)$/i,"unos días antes en invierno",""],[/^restaurant nili$/i,"unos días antes de diciembre a marzo",""]);
Object.assign(GUIDE_REV,{kiruna:"nov. 2026",tromso:"nov. 2026",rovaniemi:"nov. 2026"});
'''
