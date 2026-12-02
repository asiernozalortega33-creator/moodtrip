# Lote 19: Helsinki y Bergen (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["helsinki"] = [
 ("desayuno","Karl Fazer Café",["gastro","cultural"],"El café de la marca de chocolate finlandesa desde 1891, en la Kluuvikatu: bollo de canela (korvapuusti) y chocolate.","Finnish cinnamon bun","Karl Fazer Café, Kluuvikatu 3, Helsinki",{}),
 ("desayuno","Café Regatta",["gastro","romantico"],"Una casita roja de madera junto al mar, cerca del monumento a Sibelius: bollos de canela y hoguera fuera para asar salchichas.","Cafe Regatta Helsinki","Cafe Regatta, Merikannontie 8, Helsinki",{}),
 ("sight","Plaza del Senado y Catedral de Helsinki",["cultural","foto"],"La plaza neoclásica con la catedral blanca de cúpulas verdes en lo alto de la escalinata.","Helsinki Cathedral Senate Square","Senaatintori, Helsinki",{"kind":"plaza"}),
 ("sight","Catedral Uspenski",["cultural","foto"],"La catedral ortodoxa de ladrillo rojo y cúpulas doradas sobre la colina de Katajanokka, la mayor de Europa occidental.","Uspenski Cathedral","Uspenskin katedraali, Helsinki",{"kind":"iglesia"}),
 ("sight","Plaza del Mercado y Mercado Antiguo",["gastro","compras","foto"],"El mercado del puerto (salmón, frutos rojos, artesanía) y, al lado, el mercado cubierto de 1889 con puestos de comida.","Helsinki Market Square","Vanha Kauppahalli, Helsinki",{"kind":"mercado"}),
 ("sight","Fortaleza de Suomenlinna",["cultural","relax","foto"],"La fortaleza marítima en islas frente a la ciudad, Patrimonio de la Humanidad: murallas, cañones y paseos. Ferry de línea de HSL desde la Plaza del Mercado todo el año (15 minutos).","Suomenlinna","Suomenlinna, Helsinki",{"kind":"palacio"}),
 ("sight","Iglesia de la Roca (Temppeliaukio)",["cultural","foto"],"Una iglesia excavada en el granito, con cúpula de cobre y luz natural. Los horarios cambian según el día: confírmalos.","Temppeliaukio Rock Church","Temppeliaukion kirkko, Helsinki",{"kind":"iglesia"}),
 ("sight","Ateneum",["cultural"],"El museo de arte nacional: la edad de oro de la pintura finlandesa (Gallen-Kallela, Schjerfbeck). Cierra los lunes.","Ateneum Helsinki","Ateneum, Helsinki",{"kind":"museo"}),
 ("sight","Kiasma",["cultural"],"El museo de arte contemporáneo en un edificio curvo de Steven Holl, frente al Parlamento. Confirma el día de cierre en su web.","Kiasma Helsinki","Kiasma, Helsinki",{"kind":"museo"}),
 ("sight","Biblioteca Oodi",["cultural","relax","foto"],"La biblioteca central, con forma de ola de madera: impresoras 3D, estudios de música y una terraza-mirador en la planta de arriba. Gratis.","Oodi library","Helsingin keskustakirjasto Oodi, Helsinki",{"kind":"museo"}),
 ("sight","Sauna Löyly",["relax","romantico","aventura"],"Sauna pública de madera junto al mar, con salto al Báltico (también en invierno). Reserva hora en su web.","Loyly sauna Helsinki","Löyly, Hernesaarenranta 4, Helsinki",{"kind":"termas"}),
 ("sight","Monumento a Sibelius",["foto","cultural"],"Seiscientos tubos de acero como un órgano, en un parque de Töölö junto al mar.","Sibelius Monument","Sibelius-monumentti, Helsinki",{"kind":"monumento"}),
 ("sight","Isla de Seurasaari",["relax","cultural"],"Isla-parque unida por un puente, con un museo al aire libre de casas de madera de toda Finlandia y ardillas que comen de la mano.","Seurasaari","Seurasaaren ulkomuseo, Helsinki",{"kind":"parque"}),
 ("sight","Distrito del Diseño",["compras","foto"],"Calles de tiendas de diseño finlandés (Marimekko, Iittala) y galerías entre la Esplanadi y el barrio de Punavuori.","Design District Helsinki","Fredrikinkatu, Helsinki",{"kind":"barrio"}),
 ("sight","Excursión a Porvoo",["foto","romantico"],"El pueblo de casas de madera rojas junto al río, el segundo más antiguo de Finlandia, a una hora en bus.","Porvoo red houses","Porvoo",{}),
 ("comida","Savotta",["gastro","cultural"],"Cocina finlandesa tradicional (reno, salmón, setas) servida en un comedor de cabaña de leñadores, frente a la catedral.","Finnish reindeer","Savotta, Aleksanterinkatu 22, Helsinki",{}),
 ("atardecer","Paseo de la playa de Hietaniemi",["romantico","relax"],"La playa de la ciudad mirando al oeste, sobre el mar: en verano el atardecer dura horas.","Helsinki sunset sea","Hietaniemen uimaranta, Helsinki",{"kind":"playa"}),
]
C["bergen"] = [
 ("desayuno","Det Lille Kaffekompaniet",["gastro","relax"],"Café diminuto en una cuesta detrás de Bryggen, junto a la estación del funicular: café y bollo de canela.","Bergen cafe","Det Lille Kaffekompaniet, Nedre Fjellsmauet, Bergen",{}),
 ("sight","Bryggen",["cultural","foto"],"El muelle hanseático de casas de madera de colores, Patrimonio de la Humanidad: métete por los pasajes de madera entre las casas.","Bryggen Bergen","Bryggen, Bergen",{"kind":"barrio"}),
 ("sight","Museo de Bryggen",["cultural"],"Los restos de la Bergen medieval excavados bajo el museo, con runas y objetos de la época hanseática.","Bryggens Museum","Bryggens Museum, Bergen",{"kind":"museo"}),
 ("sight","Funicular del monte Fløyen",["foto","aventura","relax"],"El funicular sube en 6 minutos a 320 metros: la ciudad, el puerto y los fiordos. Arriba, senderos y un lago. Abre de 7:30 (los fines de semana, de 8:00) a medianoche.","Floyen view Bergen","Fløibanen, Vetrlidsallmenningen, Bergen",{"kind":"mirador"}),
 ("sight","Mercado de pescado de Bergen",["gastro","foto"],"El mercado del puerto, con marisco, salmón ahumado y puestos para comer. Abre todos los días de 9:00 a 21:30.","Bergen fish market","Fisketorget, Bergen",{"kind":"mercado"}),
 ("sight","Teleférico de Ulriken",["aventura","foto"],"El monte más alto de las siete colinas de Bergen (643 m): teleférico y bus exprés desde el centro; en verano abre de 9:00 a 23:00.","Ulriken Bergen","Ulriksbanen, Bergen",{"kind":"mirador"}),
 ("sight","Museos KODE",["cultural"],"Cuatro edificios junto al lago Lille Lungegårdsvann con Munch, J. C. Dahl y la colección de Rasmus Meyer. Cierran los lunes.","KODE Bergen","KODE, Rasmus Meyers allé, Bergen",{"kind":"museo"}),
 ("sight","Fortaleza de Bergenhus",["cultural","foto"],"La sala Håkonshallen del siglo XIII y la torre de Rosenkrantz, junto a Bryggen.","Haakon's Hall Bergen","Håkonshallen, Bergen",{"kind":"palacio"}),
 ("sight","Iglesia de madera de Fantoft",["cultural","foto"],"Una stavkirke reconstruida tras un incendio en 1992, en un bosque del sur de la ciudad (tren ligero). Horario de temporada: confírmalo en su web.","Fantoft stave church","Fantoft stavkirke, Bergen",{"kind":"iglesia"}),
 ("sight","Crucero por el fiordo desde Bergen",["relax","foto","aventura"],"Barcos al fiordo de Mostraumen o al Osterfjord, con cascadas y paredes de roca, desde el muelle del mercado de pescado.","Norway fjord cruise","Strandkaien, Bergen",{"kind":"crucero"}),
 ("sight","Excursión «Norway in a Nutshell»",["aventura","foto","romantico"],"El clásico de un día: tren a Myrdal, tren de Flåm, barco por el Nærøyfjord (Patrimonio de la Humanidad) y bus de vuelta. Se compra como paquete.","Flam railway Naeroyfjord","Flåm",{}),
 ("comida","Pingvinen",["gastro","cultural"],"Bar-restaurante de cocina noruega casera: albóndigas de pescado, estofado de cordero y platos del día.","Norwegian home cooking","Pingvinen, Vaskerelven 14, Bergen",{}),
 ("cena","Bryggeloftet & Stuene",["gastro","romantico"],"Comedor de madera en Bryggen desde hace décadas: bacalao, reno y sopa de pescado de Bergen.","Bergen fish soup","Bryggeloftet og Stuene, Bryggen, Bergen",{}),
 ("atardecer","Mirador de Fløyen al atardecer",["romantico","foto"],"La terraza de arriba del funicular cuando se encienden las luces del puerto.","Bergen night view","Fløyen, Bergen",{"kind":"mirador"}),
 ("copas","Apollon",["fiesta","cultural"],"Bar y tienda de discos a la vez: cervezas noruegas entre vinilos.","record store bar","Apollon, Nygårdsgaten 2a, Bergen",{}),
]

CENTER = {"helsinki": (60.1699, 24.9384), "bergen": (60.3913, 5.3221)}
TITLE = "Helsinki y Bergen"
PATCHES = []
EXTRA_JS = r'''// Finlandia: UTC+2 con horario de verano europeo
Object.assign(LOCALES,{
  FI:{n:"Finlandia",bk:"08:30",lunch:"11:30",dinner:"18:00",night:"21:30",club:"23:30",tz:2,dst:1,tip:"No se deja propina: el servicio va incluido.",meal:"Se come pronto (de 11:00 a 13:00, con menús baratos de mediodía) y se cena desde las 17:30-18:00."}});
Object.assign(KEYCC,{helsinki:"FI",bergen:"NO"});
Object.assign(FARES,{helsinki:"billete HSL (tranvía, metro, bus, tren y ferry a Suomenlinna) en la app HSL o con tarjeta contactless",bergen:"billete Skyss (tren ligero y bus) en la app Skyss"});
Object.assign(CURR,{helsinki:{eur:1,mult:1.25},bergen:{sym:"kr",rate:11.7,step:10,mult:1.45}});
Object.assign(ALIAS,{helsinki:"helsinki",helsingfors:"helsinki",bergen:"bergen"});
Object.assign(AUXQ,{helsinki:"Helsinki",bergen:"Bergen"});
if(!DESTINOS.some(d=>d.n==="Helsinki"))DESTINOS.push({n:"Helsinki",c:"Finlandia",fl:"🇫🇮",key:"helsinki"});
if(!DESTINOS.some(d=>d.n==="Bergen"))DESTINOS.push({n:"Bergen",c:"Noruega",fl:"🇳🇴",key:"bergen"});
Object.assign(TRANSIT,{
  helsinki:"El centro se hace andando. Tranvía, metro, bus, tren de cercanías y el ferry de Suomenlinna van con el mismo billete HSL (en su app). A Porvoo, bus desde la estación de Kamppi.",
  bergen:"El centro y Bryggen se hacen andando. Tren ligero (Bybanen) a Fantoft y al aeropuerto; bus exprés a Ulriken. Lleva siempre chubasquero: Bergen es de las ciudades más lluviosas de Europa.",
});
CLOSED.push([/^ateneum$/i,1,"los lunes"],[/museos kode/i,1,"los lunes"]);
HOURS.unshift([/^ateneum$/i,"10:00","18:00"],[/mercado de pescado de bergen/i,"09:00","21:30"],[/funicular del monte fl[oø]yen/i,"07:30","24:00"],[/museo de bryggen/i,"10:00","17:00"]);
BOOK.push([/sauna l[oö]yly/i,"unos días","Turnos con hora: resérvalo en su web."],[/norway in a nutshell/i,"1-2 semanas en verano","Se compra como paquete (trenes, barco y bus) y en verano se llena."]);
DURX.push([/fortaleza de suomenlinna/i,180],[/^ateneum$/i,120],[/sauna l[oö]yly/i,120],[/^bryggen$/i,60],[/funicular del monte fl[oø]yen/i,90],[/tele?f[eé]rico de ulriken/i,120],[/crucero por el fiordo desde bergen/i,210]);
HILLHOW.push([/funicular del monte fl[oø]yen|mirador de fl[oø]yen/i,"Funicular Fløibanen desde el centro (6 minutos) o a pie por caminos en zigzag: unos 40 minutos de subida."],
  [/tele?f[eé]rico de ulriken/i,"Bus exprés desde el centro hasta la estación del teleférico; arriba en unos minutos. A pie, una escalera de piedra muy dura."]);
Object.assign(VENUEX,{
  "Fortaleza de Suomenlinna":{busy:"Cualquier hora; en verano, los ferris de mediodía van llenos.",bring:"Abrigo: en la isla sopla el viento del mar.",price:"Gratis (el ferry, con billete HSL)",tip:"Lleva algo para picar y siéntate en las murallas que dan al mar abierto."},
  "Bryggen":{busy:"Temprano o a última hora: a media mañana llegan los cruceros.",bring:"Chubasquero.",price:"Gratis (el museo, de pago)",tip:"Entra en los pasajes de madera entre las casas: el patio de atrás es lo más bonito."},
});
Object.assign(INFO_MAS.best,{helsinki:["Jun – Ago","17° – 22°"],bergen:["May – Sep","13° – 19°"]});
Object.assign(INFO_MAS.country,{"Finlandia":["Finés y sueco (inglés muy extendido)","Tipo C y F · 230V"]});
Object.assign(INFO_MAS.cur,{helsinki:"Euro (€)",bergen:"Corona noruega (NOK): se paga con tarjeta en casi todo"});
Object.assign(GUIDE_REV,{helsinki:"nov. 2026",bergen:"nov. 2026"});
'''
