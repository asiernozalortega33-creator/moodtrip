# Lote 20: Liubliana, Bratislava y Gdansk (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["liubliana"] = [
 ("sight","Castillo de Liubliana",["cultural","foto","romantico"],"El castillo sobre la colina, con torre-mirador sobre los tejados y los Alpes al fondo. Sube en el funicular desde la plaza junto al Mercado Central (un minuto) o andando. El horario cambia según la estación.","Ljubljana Castle","Ljubljanski grad, Ljubljana",{"kind":"palacio"}),
 ("sight","Triple Puente y plaza Prešeren",["foto","cultural"],"Los tres puentes de Plečnik sobre el río Ljubljanica, la iglesia franciscana rosa y la estatua del poeta Prešeren.","Triple Bridge Ljubljana","Tromostovje, Ljubljana",{"kind":"puente"}),
 ("sight","Puente de los Dragones",["foto"],"El puente modernista de 1901 con cuatro dragones de bronce, el símbolo de la ciudad.","Dragon Bridge Ljubljana","Zmajski most, Ljubljana",{"kind":"puente"}),
 ("sight","Mercado Central de Liubliana",["gastro","compras"],"El mercado al aire libre y las columnatas de Plečnik junto al río: fruta, quesos, miel y pescado. Cierra los domingos.","Ljubljana Central Market","Osrednja ljubljanska tržnica, Ljubljana",{"kind":"mercado"}),
 ("sight","Catedral de San Nicolás",["cultural"],"La catedral barroca de cúpula verde, con las puertas de bronce esculpidas en 1996 para la visita del papa.","Ljubljana Cathedral","Stolnica sv. Nikolaja, Ljubljana",{"kind":"iglesia"}),
 ("sight","Parque Tivoli",["relax","romantico"],"El gran parque de la ciudad, con el paseo de Jakopič (exposiciones de fotos al aire libre) y la colina de Rožnik.","Tivoli Park Ljubljana","Park Tivoli, Ljubljana",{"kind":"parque"}),
 ("sight","Metelkova",["fiesta","foto","cultural"],"Antiguos cuarteles convertidos en centro autónomo de cultura alternativa, cubiertos de grafitis y esculturas; de noche, bares y conciertos.","Metelkova Ljubljana","Metelkova mesto, Ljubljana",{"kind":"barrio"}),
 ("sight","Galería Nacional de Eslovenia",["cultural"],"Arte esloveno y europeo de la Edad Media al siglo XX, con la fuente de Robba original. Confirma el día de cierre en su web.","National Gallery Slovenia","Narodna galerija, Ljubljana",{"kind":"museo"}),
 ("sight","Excursión al lago de Bled",["romantico","foto","relax"],"La isla con su iglesia en medio del lago y el castillo sobre el acantilado, a una hora y cuarto en bus. Barca tradicional (pletna) hasta la isla y tarta de crema (kremšnita).","Lake Bled","Blejsko jezero",{}),
 ("sight","Excursión a las cuevas de Postojna",["aventura","cultural"],"Un tren eléctrico entra varios kilómetros en una de las grandes cuevas de Europa, a una hora de Liubliana; al lado, el castillo de Predjama, encajado en la roca.","Postojna Cave","Postojnska jama",{}),
 ("comida","Gostilna Sokol",["gastro","cultural"],"Taberna eslovena tradicional junto a la catedral: salchicha de Carniola, žlikrofi (raviolis de patata) y štruklji.","Slovenian food","Gostilna Sokol, Ciril-Metodov trg 18, Ljubljana",{}),
 ("cena","Restavracija Manna",["gastro","romantico"],"Cocina eslovena creativa en una villa con jardín del barrio de Trnovo, junto al río. Reserva.","Slovenian fine dining","Restavracija Manna, Eipprova ulica, Ljubljana",{"lux":True}),
 ("atardecer","Terraza del Nebotičnik",["romantico","foto"],"El «rascacielos» de 1933, el primero de la ciudad: café-bar en la azotea con vista del castillo y los tejados.","Neboticnik Ljubljana terrace","Nebotičnik, Štefanova ulica 1, Ljubljana",{"kind":"mirador"}),
 ("copas","Orillas del Ljubljanica",["fiesta","romantico"],"Las terrazas junto al río, bajo los sauces, entre el Triple Puente y el Puente de los Zapateros: aquí sale toda la ciudad.","Ljubljanica riverside bars","Petkovškovo nabrežje, Ljubljana",{"kind":"barrio"}),
]
C["bratislava"] = [
 ("sight","Castillo de Bratislava",["cultural","foto"],"El castillo blanco de cuatro torres sobre el Danubio: jardines barrocos y vistas a tres países. El museo cierra un día a la semana (martes según el Museo Nacional; alguna fuente dice lunes); el recinto abre a diario.","Bratislava Castle","Bratislavský hrad, Bratislava",{"kind":"palacio"}),
 ("sight","Catedral de San Martín",["cultural"],"La catedral gótica donde se coronaron once reyes de Hungría; en lo alto de la torre, una corona dorada.","St Martin's Cathedral Bratislava","Dóm svätého Martina, Bratislava",{"kind":"iglesia"}),
 ("sight","Ciudad Vieja de Bratislava",["foto","cultural"],"La plaza Mayor, el Ayuntamiento Viejo, la Puerta de Miguel y las estatuas de bronce como Čumil, el obrero que asoma de una alcantarilla.","Bratislava Old Town Cumil","Hlavné námestie, Bratislava",{"kind":"barrio"}),
 ("sight","Iglesia Azul",["foto","romantico"],"La iglesia de Santa Isabel, toda azul celeste por dentro y por fuera, de estilo modernista húngaro.","Blue Church Bratislava","Kostol svätej Alžbety, Bratislava",{"kind":"iglesia"}),
 ("sight","Palacio Primacial",["cultural"],"El palacio neoclásico rosa del Ayuntamiento, con el Salón de los Espejos y tapices ingleses del siglo XVII.","Primate's Palace Bratislava","Primaciálny palác, Bratislava",{"kind":"palacio"}),
 ("sight","Kamzík",["relax","aventura","foto"],"La colina boscosa sobre la ciudad, con la torre de televisión y senderos: el pulmón de Bratislava. Bus hasta Koliba y subida corta.","Kamzik TV tower","Kamzík, Bratislava",{"kind":"mirador"}),
 ("sight","Excursión al castillo de Devín",["cultural","foto"],"Las ruinas sobre una roca donde el Morava se une al Danubio, frente a Austria, a 20 minutos en bus. En invierno abre de 10:00 a 16:00 y la parte alta puede cerrar con hielo.","Devin Castle","Hrad Devín, Bratislava",{}),
 ("sight","Excursión a Viena",["cultural","romantico"],"A una hora en tren o en barco por el Danubio: dos capitales en un mismo viaje.","Vienna","Stephansplatz, Wien",{}),
 ("comida","1. Slovenská krčma",["gastro","cultural"],"Taberna de cocina eslovaca de siempre: bryndzové halušky (ñoquis de patata con queso de oveja y tocino).","bryndzove halusky","1. Slovenská krčma, Obchodná 62, Bratislava",{}),
 ("atardecer","Mirador UFO",["foto","romantico"],"El platillo volante sobre el puente SNP, a 95 metros: mirador de pago y bar-restaurante con el castillo y el Danubio enfrente. Confirma el horario.","UFO tower Bratislava","Most SNP, Bratislava",{"kind":"mirador"}),
]
C["gdansk"] = [
 ("sight","Calle Larga y Mercado Largo",["foto","cultural"],"La vía real de Gdansk: fachadas de colores de los mercaderes, el Ayuntamiento de la ciudad principal y la Fuente de Neptuno.","Gdansk Long Market Neptune","Fontanna Neptuna, Gdańsk",{"kind":"barrio"}),
 ("sight","Basílica de Santa María de Gdansk",["cultural","foto"],"Una de las mayores iglesias de ladrillo del mundo, con un reloj astronómico; se sube a la torre por más de 400 escalones (confirma si está abierta).","St Mary's Church Gdansk","Bazylika Mariacka, Gdańsk",{"kind":"iglesia"}),
 ("sight","Calle Mariacka",["foto","compras","romantico"],"La calle más bonita de la ciudad: terrazas de piedra con gárgolas y tiendas de ámbar, frente a la basílica.","Mariacka Street Gdansk","Mariacka, Gdańsk",{"kind":"barrio"}),
 ("sight","Grúa medieval de Gdansk",["cultural","foto"],"La gran grúa de madera y ladrillo del puerto del Motława, una de las grúas portuarias medievales más grandes de Europa.","Gdansk Crane","Żuraw, Szeroka, Gdańsk",{"kind":"monumento"}),
 ("sight","Centro Europeo de la Solidaridad",["cultural"],"El museo del sindicato Solidaridad, junto a los astilleros donde empezó todo en 1980. De octubre a abril cierra los martes.","European Solidarity Centre","Europejskie Centrum Solidarności, Gdańsk",{"kind":"museo"}),
 ("sight","Museo de la Segunda Guerra Mundial",["cultural"],"Un gran museo sobre la guerra que empezó aquí, en un edificio inclinado junto al río. Cierra los lunes.","Museum of the Second World War Gdansk","Muzeum II Wojny Światowej, Gdańsk",{"kind":"museo"}),
 ("sight","Westerplatte",["cultural"],"La península donde sonaron los primeros disparos de la Segunda Guerra Mundial, el 1 de septiembre de 1939: monumento y ruinas. Barco o bus desde el centro.","Westerplatte monument","Westerplatte, Gdańsk",{"kind":"monumento"}),
 ("sight","Excursión al castillo de Malbork",["cultural","foto"],"La fortaleza de ladrillo más grande del mundo, de los caballeros teutónicos, Patrimonio de la Humanidad, a unos 40 minutos en tren.","Malbork Castle","Zamek w Malborku",{}),
 ("sight","Excursión a Sopot",["relax","fiesta"],"El balneario de al lado, a 20 minutos en tren de cercanías: el muelle de madera más largo de Europa y la Casa Torcida.","Sopot pier","Molo w Sopocie",{}),
 ("comida","Pierogarnia Mandu",["gastro"],"Pierogi de todo tipo, hechos a mano a la vista, cerca de la estación.","pierogi Gdansk","Pierogarnia Mandu, Elżbietańska 4/8, Gdańsk",{}),
 ("atardecer","Muelle del Motława",["romantico","foto"],"El paseo junto al río frente a la isla de los Graneros: las fachadas y la grúa se encienden al caer el sol.","Motlawa river Gdansk","Długie Pobrzeże, Gdańsk",{"kind":"mirador"}),
]

CENTER = {"liubliana": (46.0511, 14.5051), "bratislava": (48.1439, 17.1097), "gdansk": (54.3520, 18.6466)}
TITLE = "Liubliana, Bratislava y Gdansk"
PATCHES = []
EXTRA_JS = r'''// Eslovenia y Eslovaquia: zona euro, UTC+1 con horario de verano
Object.assign(LOCALES,{
  SI:{n:"Eslovenia",bk:"08:30",lunch:"12:30",dinner:"19:00",night:"22:00",club:"00:00",tz:1,dst:1,tip:"Se redondea o se deja un 5-10 % si te han atendido bien.",meal:"Se come de 12:00 a 14:00 y se cena desde las 18:30-19:00."},
  SK:{n:"Eslovaquia",bk:"08:30",lunch:"12:00",dinner:"18:30",night:"22:00",club:"00:00",tz:1,dst:1,tip:"Se redondea o se deja un 5-10 %.",meal:"Comida a mediodía (muchos sitios con menú del día barato) y cena desde las 18:00."}});
Object.assign(KEYCC,{liubliana:"SI",bratislava:"SK",gdansk:"PL"});
Object.assign(FARES,{liubliana:"bus urbano con la tarjeta Urbana (no se paga en efectivo en el bus)",bratislava:"billete DPB (tranvía y bus) en máquina o app",gdansk:"billete ZTM de tranvía y bus; a Sopot y Gdynia, tren SKM"});
Object.assign(CURR,{liubliana:{eur:1,mult:.85},bratislava:{eur:1,mult:.75},gdansk:{sym:"zł",rate:4.3,step:5,mult:.65}});
Object.assign(ALIAS,{liubliana:"liubliana",ljubljana:"liubliana",lubiana:"liubliana",bratislava:"bratislava",gdansk:"gdansk","gdańsk":"gdansk",danzig:"gdansk"});
Object.assign(AUXQ,{liubliana:"Ljubljana",bratislava:"Bratislava",gdansk:"Gdańsk"});
if(!DESTINOS.some(d=>d.n==="Liubliana"))DESTINOS.push({n:"Liubliana",c:"Eslovenia",fl:"🇸🇮",key:"liubliana"});
if(!DESTINOS.some(d=>d.n==="Bratislava"))DESTINOS.push({n:"Bratislava",c:"Eslovaquia",fl:"🇸🇰",key:"bratislava"});
if(!DESTINOS.some(d=>d.n==="Gdansk"))DESTINOS.push({n:"Gdansk",c:"Polonia",fl:"🇵🇱",key:"gdansk"});
Object.assign(TRANSIT,{
  liubliana:"El centro es casi todo peatonal y se recorre andando a orillas del río. Al castillo, funicular desde la Krekov trg. A Bled y Postojna, bus desde la estación de autobuses, junto a la de tren.",
  bratislava:"La Ciudad Vieja es pequeña y se hace andando; al castillo, cuesta de 10 minutos. Tranvía y bus DPB; a Devín, bus desde el puente SNP. A Viena, tren regional o barco por el Danubio.",
  gdansk:"La Ciudad Principal se recorre andando. Tranvía para los astilleros y el Museo de la Segunda Guerra Mundial (también a pie); a Westerplatte, bus o barco. Tren de cercanías SKM a Sopot y Gdynia.",
});
CLOSED.push([/mercado central de liubliana/i,0,"los domingos"],[/castillo de bratislava/i,[1,2],"un día a la semana (martes según el Museo Nacional; alguna fuente dice lunes): el museo"],
  [/centro europeo de la solidaridad/i,2,"los martes de octubre a abril"],[/museo de la segunda guerra mundial/i,1,"los lunes"]);
HOURS.unshift([/centro europeo de la solidaridad/i,"10:00","19:00","17:00"],[/castillo de dev[ií]n/i,"10:00","16:00"]);
DURX.push([/castillo de liubliana/i,105],[/castillo de bratislava/i,90],[/museo de la segunda guerra mundial/i,150],[/centro europeo de la solidaridad/i,120],[/bas[ií]lica de santa mar[ií]a de gdansk/i,60]);
HILLHOW.push([/castillo de liubliana/i,"Funicular desde la Krekov trg (un minuto) o a pie por la calle Študentovska: unos 15 minutos de subida."],
  [/castillo de bratislava/i,"A pie desde la Ciudad Vieja por las escaleras de la calle Zámocké schody: unos 10 minutos de cuesta."],[/^kamz[ií]k$/i,"Bus hasta Koliba y unos 20 minutos de subida por el bosque."]);
Object.assign(VENUEX,{
  "Museo de la Segunda Guerra Mundial":{busy:"Entre semana por la mañana.",bring:"Tiempo: es enorme (calcula dos horas y media).",price:"Entrada de pago",tip:"La exposición está bajo tierra: el edificio de arriba es solo la punta."},
});
Object.assign(INFO_MAS.best,{liubliana:["May – Sep","17° – 26°"],bratislava:["May – Sep","18° – 27°"],gdansk:["Jun – Ago","18° – 23°"]});
Object.assign(INFO_MAS.country,{"Eslovenia":["Esloveno (inglés muy extendido)","Tipo C y F · 230V"],"Eslovaquia":["Eslovaco (inglés y alemán en zonas turísticas)","Tipo C y E · 230V"]});
Object.assign(INFO_MAS.cur,{liubliana:"Euro (€)",bratislava:"Euro (€)",gdansk:"Złoty polaco (zł)"});
Object.assign(GUIDE_REV,{liubliana:"nov. 2026",bratislava:"nov. 2026",gdansk:"nov. 2026"});
'''
