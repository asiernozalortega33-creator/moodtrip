# Lote 08: Oslo y Varsovia (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["oslo"] = [
 ("desayuno","Tim Wendelboe",["gastro"],"El café de especialidad más famoso de Oslo, tostado en el mismo local de Grünerløkka. Entre semana abre a las 8:30; el fin de semana, a las 11:00.","specialty coffee Oslo","Tim Wendelboe, Grüners gate 1, Oslo",{}),
 ("desayuno","Fuglen",["gastro","cultural"],"Café de los años 60 con muebles de diseño noruego que se pueden comprar; por la noche se convierte en coctelería.","Scandinavian cafe","Fuglen, Universitetsgata 2, Oslo",{}),
 ("sight","Ópera de Oslo",["cultural","foto","romantico"],"El edificio blanco que sale del fiordo: se sube andando por el tejado de mármol, gratis y a cualquier hora, con el puerto y Bjørvika a tus pies. Con hielo, cuidado al pisar.","Oslo Opera House","Operahuset, Oslo",{"kind":"monumento"}),
 ("sight","MUNCH",["cultural","foto"],"La mayor colección de Edvard Munch, en la torre inclinada junto a la Ópera. Las versiones de «El grito» se enseñan por turnos, y desde las plantas altas se ve todo el fiordo.","Munch museum Oslo","MUNCH, Edvard Munchs plass 1, Oslo",{"kind":"museo"}),
 ("sight","Museo Nacional de Noruega",["cultural"],"Arte, arquitectura y diseño noruegos en el gran edificio nuevo junto al Ayuntamiento: aquí está «El grito» de 1893 y la sala de Munch. Cierra los lunes.","Nasjonalmuseet Oslo","Nasjonalmuseet, Brynjulf Bulls plass 3, Oslo",{"kind":"museo"}),
 ("sight","Parque Vigeland",["cultural","foto","relax"],"Más de 200 esculturas de Gustav Vigeland en el parque Frogner, con el Monolito de figuras humanas en lo alto. Abierto siempre y gratis.","Vigeland park","Vigelandsparken, Oslo",{"kind":"parque"}),
 ("sight","Fortaleza de Akershus",["cultural","foto"],"La fortaleza medieval sobre el puerto: las murallas y el recinto son gratis y abren de 6:00 a 21:00. El castillo por dentro es de pago y en invierno abre sobre todo los fines de semana: confirma en su web.","Akershus fortress","Akershus festning, Oslo",{"kind":"palacio"}),
 ("sight","Ayuntamiento de Oslo",["cultural","foto"],"Las dos torres de ladrillo del puerto. Dentro, el gran salón de murales donde se entrega cada 10 de diciembre el Nobel de la Paz.","Oslo City Hall","Oslo rådhus, Oslo",{"kind":"monumento"}),
 ("sight","Centro Nobel de la Paz",["cultural"],"El museo de los premios Nobel de la Paz, en la antigua estación del oeste, frente al Ayuntamiento. De septiembre a diciembre cierra los lunes.","Nobel Peace Center","Nobels Fredssenter, Oslo",{"kind":"museo"}),
 ("sight","Aker Brygge y Tjuvholmen",["foto","relax","gastro"],"Los antiguos astilleros convertidos en paseo sobre el agua, con terrazas, arquitectura nueva y una playita al final de Tjuvholmen.","Aker Brygge","Aker Brygge, Oslo",{"kind":"barrio"}),
 ("sight","Museo Astrup Fearnley",["cultural","foto"],"Arte contemporáneo (Damien Hirst, Jeff Koons) bajo el tejado de vela de Renzo Piano, en la punta de Tjuvholmen. Cierra los lunes, salvo en julio y agosto.","Astrup Fearnley Museet","Astrup Fearnley Museet, Oslo",{"kind":"museo"}),
 ("sight","Museo Fram",["cultural","aventura"],"El barco polar Fram, el de Nansen y Amundsen, entero dentro del museo: se sube a bordo. En la península de Bygdøy; abre todos los días.","Fram Museum","Frammuseet, Bygdøy, Oslo",{"kind":"museo"}),
 ("sight","Museo Kon-Tiki",["cultural","aventura"],"La balsa de troncos con la que Thor Heyerdahl cruzó el Pacífico en 1947, frente al Museo Fram.","Kon-Tiki Museum","Kon-Tiki Museet, Bygdøy, Oslo",{"kind":"museo"}),
 ("sight","Museo del Pueblo Noruego",["cultural","foto"],"Museo al aire libre en Bygdøy con casas de madera de todo el país y una iglesia de madera medieval (stavkirke). De octubre a abril cierra los lunes.","Norsk Folkemuseum stave church","Norsk Folkemuseum, Oslo",{"kind":"museo"}),
 ("sight","Palacio Real de Oslo",["cultural","foto"],"El palacio en lo alto de la calle Karl Johan, con su parque abierto a todos. Por dentro solo se ve con visita guiada en verano (de finales de junio a mediados de agosto).","Royal Palace Oslo","Det kongelige slott, Oslo",{"kind":"parque"}),
 ("sight","Grünerløkka",["compras","gastro","relax"],"El barrio de cafés, tiendas de segunda mano y bares a orillas del río Akerselva: síguelo río arriba entre cascadas y antiguas fábricas.","Grunerlokka Oslo","Grünerløkka, Oslo",{"kind":"barrio"}),
 ("sight","Holmenkollen",["aventura","foto"],"El trampolín de saltos de esquí sobre la ciudad, con el museo del esquí y la plataforma de arriba: vistas a todo el fiordo. Abre todos los días.","Holmenkollen ski jump","Holmenkollbakken, Oslo",{"kind":"mirador"}),
 ("sight","Sauna flotante KOK",["relax","aventura"],"Sauna de leña sobre una barca en el puerto, con salto al fiordo entre sesión y sesión. Abre todo el año; reserva la hora en su web.","floating sauna Oslo","KOK Oslo, Langkaia, Oslo",{"kind":"termas"}),
 ("sight","Crucero por el fiordo de Oslo",["relax","foto","romantico"],"Dos horas en barco entre las islas del fiordo, desde el muelle 3 del Ayuntamiento. Sale todo el año, pero en invierno con menos salidas: mira el horario.","Oslofjord cruise","Rådhusbrygge 3, Oslo",{"kind":"crucero"}),
 ("sight","Excursión a Fredrikstad",["cultural","foto"],"La ciudad vieja amurallada (Gamlebyen) mejor conservada de Escandinavia, con fosos y casas de madera, a una hora en tren.","Fredrikstad Gamlebyen","Gamlebyen, Fredrikstad",{}),
 ("comida","Mathallen",["gastro"],"El mercado gastronómico de Vulkan, junto al río: quesos, pescado, embutidos y barras para comer. Cierra los lunes (en verano a veces abre).","Mathallen Oslo","Mathallen, Vulkan 5, Oslo",{"kind":"mercado"}),
 ("comida","Fiskeriet Youngstorget",["gastro"],"Pescadería con mesas en la plaza Youngstorget: fish and chips, sopa de pescado y ostras.","fish and chips","Fiskeriet, Youngstorget 2b, Oslo",{}),
 ("comida","Oslo Street Food",["gastro","fiesta"],"Puestos de comida de medio mundo en un antiguo edificio de Torggata, con barra de bar. Para comer barato en una ciudad cara.","street food hall","Oslo Street Food, Torggata 16, Oslo",{}),
 ("cena","Engebret Café",["gastro","cultural","romantico"],"El restaurante más antiguo de Oslo (desde 1857), en una casa del siglo XVIII de la plaza Bankplassen: cocina noruega de siempre.","Norwegian traditional restaurant","Engebret Café, Bankplassen 1, Oslo",{}),
 ("cena","Lofoten Fiskerestaurant",["gastro","romantico"],"Pescado y marisco noruegos con terraza sobre el muelle de Aker Brygge. La carta cambia según lo que entra.","Norwegian seafood","Lofoten Fiskerestaurant, Stranden 75, Oslo",{}),
 ("cena","Maaemo",["gastro","romantico"],"Tres estrellas Michelin: un menú largo con producto noruego, con vistas a Bjørvika. Reserva con mucho tiempo.","Nordic fine dining","Maaemo, Dronning Eufemias gate 23, Oslo",{"lux":True}),
 ("atardecer","Parque de Ekeberg",["foto","romantico","relax"],"Esculturas en el bosque de la colina de Ekeberg y la vista del fiordo y la ciudad que, según se cuenta, inspiró «El grito». Tranvía desde el centro.","Ekebergparken view","Ekebergparken, Oslo",{"kind":"parque"}),
 ("atardecer","Tejado de la Ópera",["romantico","foto"],"Al caer el sol, la gente se sienta en el mármol inclinado mirando al fiordo, con las islas al fondo.","Oslo Opera roof sunset","Operataket, Oslo",{"kind":"mirador"}),
 ("copas","Himkok",["fiesta","gastro"],"Destilería y coctelería de Storgata, fija en la lista de los 50 mejores bares del mundo. Hay patio con sidra y cervezas.","Himkok bar","Himkok, Storgata 27, Oslo",{}),
 ("copas","Blå",["fiesta","cultural"],"Sala de conciertos y club en una antigua fábrica a orillas del Akerselva, con terraza sobre el río. Jazz, electrónica y conciertos: mira la agenda.","jazz club Oslo","Blå, Brenneriveien 9c, Oslo",{}),
 ("disco","Jaeger",["fiesta"],"El club de música electrónica del centro: dos plantas, una fiesta distinta cada noche y terraza. Abre de lunes a sábado hasta las 3:00.","nightclub Oslo","Jaeger, Grensen 9, Oslo",{}),
]
C["varsovia"] = [
 ("desayuno","Pijalnia Czekolady E. Wedel",["gastro","cultural"],"El salón de chocolate de la marca Wedel en la calle Szpitalna: chocolate a la taza espeso y tartas, entre maderas de época.","hot chocolate Warsaw","Pijalnia Czekolady E. Wedel, Szpitalna 8, Warszawa",{}),
 ("desayuno","Café Bristol",["gastro","romantico"],"El café vienés del hotel Bristol, en la Ruta Real: desayuno y pasteles junto a la ventana.","Vienna cafe Warsaw","Hotel Bristol, Krakowskie Przedmieście 42, Warszawa",{}),
 ("sight","Ciudad Vieja de Varsovia",["cultural","foto","romantico"],"La plaza del Mercado y sus calles, reconstruidas piedra a piedra tras quedar arrasadas en 1944: Patrimonio de la Humanidad. Sigue hasta la Barbacana y las murallas.","Warsaw Old Town Market Square","Rynek Starego Miasta, Warszawa",{"kind":"barrio"}),
 ("sight","Castillo Real de Varsovia",["cultural","foto"],"La residencia de los reyes polacos, también reconstruida, con salones dorados y dos Rembrandt. Cierra los lunes; los miércoles la entrada es gratis.","Royal Castle Warsaw","Zamek Królewski, Warszawa",{"kind":"palacio"}),
 ("sight","Museo del Alzamiento de Varsovia",["cultural"],"La insurrección de 1944 contada con objetos, voces y una réplica de las alcantarillas. Duro y muy bien hecho. Cierra los martes; los domingos es gratis.","Warsaw Uprising Museum","Muzeum Powstania Warszawskiego, Grzybowska 79, Warszawa",{"kind":"museo"}),
 ("sight","Museo POLIN",["cultural"],"Mil años de historia de los judíos polacos en un edificio de vidrio frente al monumento a los Héroes del Gueto. Cierra los martes; los jueves es gratis.","POLIN Museum","Muzeum Historii Żydów Polskich POLIN, Warszawa",{"kind":"museo"}),
 ("sight","Palacio de la Cultura y la Ciencia",["foto","cultural"],"El rascacielos que regaló Stalin. Sube a la terraza del piso 30: toda Varsovia desde arriba. Abre todos los días de 10:00 a 20:00.","Palace of Culture and Science","Pałac Kultury i Nauki, Warszawa",{"kind":"mirador"}),
 ("sight","Parque Łazienki",["relax","romantico","foto"],"El gran parque real, con ardillas, pavos reales, el monumento a Chopin y el Palacio sobre el Agua. El parque abre a diario de 6:00 a 21:00 y es gratis; el palacio cierra los lunes.","Lazienki Palace on the Isle","Pałac na Wyspie, Warszawa",{"kind":"parque"}),
 ("sight","Palacio de Wilanów",["cultural","foto","romantico"],"El palacio barroco del rey Juan III Sobieski, con jardines junto al lago, a 30 minutos en bus del centro. Cierra los martes; del 21 de diciembre de 2026 al 31 de enero de 2027, cerrado.","Wilanow Palace","Pałac w Wilanowie, Warszawa",{"kind":"palacio"}),
 ("sight","Museo Nacional de Varsovia",["cultural"],"Pintura polaca (la gran «Batalla de Grunwald» de Matejko) y frescos de Faras, en Nubia. Cierra los lunes.","National Museum Warsaw","Muzeum Narodowe, Aleje Jerozolimskie 3, Warszawa",{"kind":"museo"}),
 ("sight","Centro de Ciencia Copérnico",["aventura","cultural"],"Cientos de experimentos para tocar y un planetario, junto al Vístula. Ideal con niños. Algunos lunes cierra: confirma en su web.","Copernicus Science Centre","Centrum Nauki Kopernik, Warszawa",{"kind":"museo"}),
 ("sight","Ruta Real (Krakowskie Przedmieście)",["cultural","foto","compras"],"La avenida de palacios, iglesias y la universidad que baja del Castillo hacia Nowy Świat. Mira los bancos con botón que tocan a Chopin.","Krakowskie Przedmiescie","Krakowskie Przedmieście, Warszawa",{"kind":"barrio"}),
 ("sight","Tumba del Soldado Desconocido",["cultural","foto"],"Lo que queda del palacio Sajón, con la guardia de honor y la llama perpetua, a la entrada del Jardín Sajón.","Tomb of the Unknown Soldier Warsaw","Grób Nieznanego Żołnierza, Warszawa",{"kind":"monumento"}),
 ("sight","Barrio de Praga (Varsovia)",["cultural","foto","fiesta"],"La orilla derecha del Vístula, la que menos sufrió en la guerra: patios con altares, murales, viejas fábricas convertidas en bares y la calle Ząbkowska.","Praga district Warsaw","Ząbkowska, Warszawa",{"kind":"barrio"}),
 ("sight","Bulevares del Vístula",["relax","fiesta"],"El paseo junto al río bajo el centro: bici, bares en barcas y escaleras para sentarse. En verano está lleno hasta la noche.","Vistula boulevards","Bulwary Wiślane, Warszawa",{"kind":"barrio"}),
 ("sight","Excursión a Łódź",["cultural","foto"],"La ciudad de las fábricas textiles, a algo más de una hora en tren: la calle Piotrkowska y la antigua fábrica de Manufaktura.","Lodz Piotrkowska","Ulica Piotrkowska, Łódź",{}),
 ("comida","Zapiecek",["gastro"],"Pierogi (empanadillas polacas) de mil rellenos, en la Ciudad Vieja. Pide un plato mixto.","pierogi","Zapiecek, Piwna 34, Warszawa",{}),
 ("comida","Bar Mleczny Pod Barbakanem",["gastro","cultural"],"Un «bar de leche» de los de siempre junto a la Barbacana: sopa, pierogi y chuletas a precio de comedor, en bandeja.","milk bar Poland","Bar Mleczny Pod Barbakanem, Mostowa 27, Warszawa",{}),
 ("comida","Hala Koszyki",["gastro","fiesta"],"Mercado de hierro de 1909 convertido en mercado gastronómico: decenas de barras y mucho ambiente por la noche.","Hala Koszyki","Hala Koszyki, Koszykowa 63, Warszawa",{"kind":"mercado"}),
 ("cena","U Fukiera",["gastro","romantico","cultural"],"Cocina polaca clásica en una casa de la plaza del Mercado, con salones de época y patio.","Polish restaurant old town","U Fukiera, Rynek Starego Miasta 27, Warszawa",{}),
 ("cena","Stary Dom",["gastro"],"Cocina polaca tradicional con producto de temporada: arenques, pato y una mesa fría para empezar.","Polish cuisine","Stary Dom, Puławska 104, Warszawa",{}),
 ("cena","Rozbrat 20",["gastro","romantico"],"Una estrella Michelin: cocina polaca moderna y una gran carta de vinos. Reserva.","fine dining Warsaw","Rozbrat 20, Warszawa",{"lux":True}),
 ("cena","hub.praga",["gastro","cultural"],"Una estrella Michelin en el barrio de Praga: menú degustación con producto de pequeños productores de la zona. Reserva.","tasting menu","hub.praga, Warszawa",{"lux":True}),
 ("atardecer","Playa Poniatówka",["relax","romantico","foto"],"La playa de arena de la orilla derecha: el sol se pone detrás de los rascacielos y del Palacio de la Cultura, al otro lado del río.","Warsaw skyline Vistula","Plaża Poniatówka, Warszawa",{"kind":"playa"}),
 ("atardecer","Terraza de la iglesia de Santa Ana",["foto","romantico"],"El mirador del campanario de Santa Ana, sobre la plaza del Castillo: la Ciudad Vieja y el Vístula desde arriba.","St Anne church Warsaw view","Kościół św. Anny, Krakowskie Przedmieście 68, Warszawa",{"kind":"mirador"}),
 ("copas","Woda Ognista",["fiesta","cultural"],"Coctelería que recrea los bares de antes de la guerra en un edificio centenario: cócteles con vodka polaco.","vodka cocktail bar","Woda Ognista, Wilcza 8, Warszawa",{}),
 ("copas","El Koktel",["fiesta"],"Coctelería pequeña y premiada cerca de Nowy Świat, con carta corta y cócteles de autor.","cocktail bar Warsaw","El Koktel, Wojciecha Górskiego 9, Warszawa",{}),
 ("disco","Smolna",["fiesta"],"El club de techno de Varsovia, con sótano y patio. Viernes y sábados desde las 23:00 hasta la mañana; la entrada se paga en la puerta y no se hacen fotos.","techno club","Smolna 38, Warszawa",{}),
]

CENTER = {"oslo": (59.9139, 10.7522), "varsovia": (52.2297, 21.0122)}
TITLE = "Oslo y Varsovia"
PATCHES = []
EXTRA_JS = r'''// Noruega (horario de verano europeo, como sus vecinos)
Object.assign(LOCALES,{
  NO:{n:"Noruega",bk:"08:30",lunch:"12:00",dinner:"18:30",night:"21:30",club:"23:30",tz:1,dst:1,tip:"El servicio va incluido: como mucho se redondea. Casi todo se paga con tarjeta.",meal:"Se come ligero de 11:30 a 13:30 y se cena pronto, de 17:30 a 19:30. El alcohol es caro: el vino y los licores solo se venden en las tiendas Vinmonopolet."}});
Object.assign(KEYCC,{oslo:"NO",varsovia:"PL"});
Object.assign(FARES,{oslo:"billete de Ruter (en su app o en las máquinas): vale para metro, tranvía, bus y barcos a las islas",varsovia:"billete ZTM de 20 o 75 minutos (máquinas, app o tarjeta en el propio vehículo)"});
Object.assign(CURR,{oslo:{sym:"kr",rate:11.7,step:10,mult:1.45},varsovia:{sym:"zł",rate:4.3,step:5,mult:.7}});
Object.assign(ALIAS,{oslo:"oslo",varsovia:"varsovia",warsaw:"varsovia",warszawa:"varsovia"});
Object.assign(AUXQ,{oslo:"Oslo",varsovia:"Warsaw"});
DESTINOS.forEach(d=>{if(d.n==="Oslo")d.key="oslo";if(d.n==="Varsovia")d.key="varsovia";});
Object.assign(TRANSIT,{
  oslo:"El centro, el puerto y Grünerløkka se hacen andando. Metro (T-bane), tranvía, bus y los barcos del fiordo van con el mismo billete de Ruter: cómpralo en su app. A Bygdøy (Fram, Kon-Tiki, Pueblo Noruego), bus 30; a Holmenkollen, metro 1.",
  varsovia:"Metro (dos líneas), tranvía y bus con el mismo billete ZTM; valídalo al subir. La Ciudad Vieja y la Ruta Real se hacen andando; a Wilanów, bus desde el centro (unos 30 minutos).",
});
CLOSED.push([/museo nacional de noruega/i,1,"los lunes"],[/astrup fearnley/i,1,"los lunes (en julio y agosto abre)"],[/museo del pueblo noruego/i,1,"los lunes de octubre a abril"],[/centro nobel de la paz/i,1,"los lunes de septiembre a diciembre"],[/^mathallen$/i,1,"los lunes"],
  [/castillo real de varsovia/i,1,"los lunes"],[/museo del alzamiento de varsovia/i,2,"los martes"],[/museo polin/i,2,"los martes"],[/palacio de wilan[oó]w/i,2,"los martes"],[/museo nacional de varsovia/i,1,"los lunes"]);
HOURS.unshift([/museo nacional de noruega/i,"10:00","17:00"],[/castillo real de varsovia/i,"10:00","17:00"],[/museo del alzamiento de varsovia/i,"10:00","18:00"],[/museo polin/i,"10:00","18:00"],[/palacio de wilan[oó]w/i,"10:00","16:00"],[/palacio de la cultura y la ciencia/i,"10:00","20:00"]);
BOOK.push([/^maaemo$/i,"1-2 meses","Tres estrellas: las mesas se agotan en cuanto se abren las reservas."],[/sauna flotante kok/i,"unos días","Se reserva por hora en su web; la sauna compartida no se puede cambiar ni cancelar."],
  [/^rozbrat 20$/i,"1-2 semanas",""],[/^hub\.praga$/i,"2-3 semanas","Pocas mesas."]);
DURX.push([/^munch$/i,120],[/museo nacional de noruega/i,150],[/parque vigeland/i,75],[/museo fram/i,90],[/museo del pueblo noruego/i,150],[/^holmenkollen$/i,120],[/sauna flotante kok/i,90],[/crucero por el fiordo de oslo/i,120],
  [/museo del alzamiento de varsovia/i,150],[/museo polin/i,150],[/palacio de wilan[oó]w/i,150],[/castillo real de varsovia/i,120],[/centro de ciencia cop[eé]rnico/i,180]);
HILLHOW.push([/^holmenkollen$/i,"Metro 1 hasta la estación de Holmenkollen y unos 10-15 minutos de subida a pie hasta el trampolín."],
  [/parque de ekeberg/i,"Tranvía 13 o 19 hasta Ekebergparken desde la estación central; luego, caminos cuesta arriba por el bosque."],
  [/palacio de la cultura y la ciencia/i,"Ascensor hasta la terraza del piso 30."]);
CLUBN.push([/^jaeger$/i,[1,2,3,4,5,6],"de lunes a sábado, cada noche una fiesta distinta"],[/^smolna$/i,[5,6],"viernes y sábados desde las 23:00; mira su agenda"]);
Object.assign(VENUEX,{
  "Museo del Alzamiento de Varsovia":{busy:"Entre semana por la mañana; los domingos (gratis) se llena.",bring:"Tiempo: con menos de dos horas te quedas a medias.",price:"Entrada de pago; gratis los domingos",tip:"Empieza por el cine del piso alto: la película «Ciudad en ruinas» enseña Varsovia en 1945 desde el aire."},
  "Ópera de Oslo":{busy:"Cualquier hora vale; al atardecer hay más gente sentada en el tejado.",bring:"Calzado que agarre: el mármol resbala con lluvia o hielo.",price:"Gratis (el tejado y el vestíbulo)",tip:"Desde el tejado se ve el MUNCH y la sauna flotante del puerto."},
});
Object.assign(INFO_MAS.best,{oslo:["May – Sep","14° – 22°"],varsovia:["May – Sep","17° – 24°"]});
Object.assign(INFO_MAS.country,{"Noruega":["Noruego (casi todo el mundo habla inglés)","Tipo C y F · 230V"]});
Object.assign(INFO_MAS.cur,{oslo:"Corona noruega (NOK): se paga con tarjeta en casi todo",varsovia:"Złoty polaco (zł)"});
Object.assign(GUIDE_REV,{oslo:"nov. 2026",varsovia:"nov. 2026"});
'''
