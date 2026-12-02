# Lote 18: Tallin, Riga y Vilna (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["tallin"] = [
 ("desayuno","Maiasmokk",["gastro","cultural"],"El café más antiguo de Estonia, en la calle Pikk: pasteles, café y la tienda de figuras de mazapán pintadas a mano.","Tallinn marzipan cafe","Maiasmokk, Pikk 16, Tallinn",{}),
 ("sight","Plaza del Ayuntamiento de Tallin",["foto","cultural"],"El corazón de la Ciudad Vieja (Patrimonio de la Humanidad), con el ayuntamiento gótico y la farmacia que funciona desde la Edad Media. En invierno, mercado de Navidad.","Tallinn Town Hall Square","Raekoja plats, Tallinn",{"kind":"plaza"}),
 ("sight","Toompea",["cultural","foto"],"La colina alta de la Ciudad Vieja: el castillo (Parlamento), la catedral luterana y los miradores sobre los tejados rojos y el mar.","Toompea Tallinn","Toompea, Tallinn",{"kind":"barrio"}),
 ("sight","Catedral de Alejandro Nevski",["cultural","foto"],"La catedral ortodoxa de cúpulas negras en lo alto de Toompea, frente al Parlamento.","Alexander Nevsky Cathedral Tallinn","Aleksander Nevski katedraal, Tallinn",{"kind":"iglesia"}),
 ("sight","Torre de San Olaf",["foto","aventura"],"La torre de la iglesia que fue la más alta del mundo: escalera estrecha hasta el mirador. Del 1 de abril al 31 de octubre.","St Olaf's Church tower view","Oleviste kirik, Tallinn",{"kind":"mirador"}),
 ("sight","Palacio y parque de Kadriorg",["cultural","relax","romantico"],"El palacio barroco que Pedro el Grande hizo para Catalina, con jardines; dentro, el museo de arte extranjero, que cierra los lunes.","Kadriorg Palace","Kadrioru loss, Tallinn",{"kind":"palacio"}),
 ("sight","KUMU",["cultural"],"El museo de arte de Estonia, en un edificio moderno junto al parque de Kadriorg. Cierra los lunes.","Kumu Art Museum","Kumu kunstimuuseum, Tallinn",{"kind":"museo"}),
 ("sight","Puerto de los Hidroaviones",["cultural","aventura"],"El museo marítimo en unos hangares de hormigón de 1917: un submarino que se visita por dentro, barcos y hidroaviones. De octubre a abril cierra los lunes.","Seaplane Harbour Tallinn","Lennusadam, Tallinn",{"kind":"museo"}),
 ("sight","Telliskivi y Kalamaja",["compras","gastro","foto"],"Antiguas fábricas convertidas en barrio creativo (tiendas, murales, cafés) y, al lado, las casas de madera de Kalamaja.","Telliskivi Creative City","Telliskivi loomelinnak, Tallinn",{"kind":"barrio"}),
 ("sight","Excursión a Helsinki",["cultural","foto"],"En ferry, unas dos horas por el golfo de Finlandia: la catedral blanca, la plaza del Senado y el mercado del puerto.","Helsinki Cathedral","Senaatintori, Helsinki",{}),
 ("sight","Excursión al parque nacional de Lahemaa",["aventura","relax"],"Bosques, turberas con pasarelas, cantos rodados en la costa y casas señoriales, a una hora en coche o con excursión.","Lahemaa bog boardwalk","Viru raba, Lahemaa",{}),
 ("comida","Balti Jaama Turg",["gastro","compras"],"El mercado junto a la estación de tren: puestos de comida, productos estonios y segunda mano.","Tallinn market","Balti jaama turg, Tallinn",{"kind":"mercado"}),
 ("comida","III Draakon",["gastro","cultural"],"Taberna medieval a la luz de las velas en los bajos del ayuntamiento: sopa de alce en cuenco de barro y empanadillas, sin cubiertos.","medieval tavern","III Draakon, Raekoja plats, Tallinn",{}),
 ("cena","Rataskaevu 16",["gastro","romantico"],"Cocina estonia moderna en la Ciudad Vieja (el cordero y el pan negro con mantequilla son famosos). Reserva.","Estonian cuisine","Rataskaevu 16, Tallinn",{}),
 ("cena","Olde Hansa",["gastro","fiesta","cultural"],"Banquete de la época de la Hansa con camareros disfrazados y música de laúd. Turístico, pero divertido.","medieval feast","Olde Hansa, Vana turg 1, Tallinn",{}),
 ("atardecer","Mirador de Kohtuotsa",["romantico","foto"],"La terraza de Toompea con la vista clásica de Tallin: torres, tejados rojos y el puerto al fondo.","Tallinn viewpoint","Kohtuotsa vaateplatvorm, Tallinn",{"kind":"mirador"}),
]
C["riga"] = [
 ("sight","Ciudad Vieja de Riga",["cultural","foto"],"Calles medievales y plazas (Patrimonio de la Humanidad), con los Tres Hermanos, las casas más antiguas, y la Casa de los Gatos.","Riga Old Town","Vecrīga, Rīga",{"kind":"barrio"}),
 ("sight","Casa de los Cabezas Negras",["cultural","foto"],"El edificio gótico-manierista de la gran plaza del Ayuntamiento, reconstruido en 1999 tras su destrucción en la guerra.","House of the Blackheads","Melngalvju nams, Rīga",{"kind":"palacio"}),
 ("sight","Iglesia de San Pedro de Riga",["foto","cultural"],"La iglesia gótica de ladrillo con la torre de 123 metros: un ascensor sube al mirador sobre la ciudad y el río.","St Peter's Church Riga","Svētā Pētera baznīca, Rīga",{"kind":"mirador"}),
 ("sight","Catedral de Riga",["cultural"],"La catedral luterana más grande del Báltico, con un órgano monumental y un claustro.","Riga Cathedral","Rīgas Doms, Rīga",{"kind":"iglesia"}),
 ("sight","Monumento a la Libertad",["cultural","foto"],"La figura de la Libertad con tres estrellas en alto, con guardia de honor, entre la Ciudad Vieja y el parque.","Freedom Monument Riga","Brīvības piemineklis, Rīga",{"kind":"monumento"}),
 ("sight","Barrio Art Nouveau",["foto","cultural"],"Riga tiene la mayor concentración de edificios modernistas del mundo: las fachadas de Alberta iela y Elizabetes iela, con caras, pavos reales y dragones.","Riga Art Nouveau Alberta iela","Alberta iela, Rīga",{"kind":"barrio"}),
 ("sight","Museo Art Nouveau de Riga",["cultural"],"El piso del arquitecto Konstantīns Pēkšēns, amueblado como a principios del siglo XX, con su escalera de caracol pintada. Cierra los lunes.","Riga Art Nouveau Museum","Rīgas Jūgendstila muzejs, Alberta iela 12, Rīga",{"kind":"museo"}),
 ("sight","Museo Nacional de Arte de Letonia",["cultural"],"Pintura letona y rusa en un palacio de 1905 junto al parque de la Esplanada. Confirma el día de cierre en su web.","Latvian National Museum of Art","Latvijas Nacionālais mākslas muzejs, Rīga",{"kind":"museo"}),
 ("sight","Mercado Central de Riga",["gastro","foto","compras"],"Cinco antiguos hangares de zepelines convertidos en mercado: pescado ahumado, pan negro y miel. Abre todos los días de 7:00 a 18:00.","Riga Central Market hangars","Rīgas Centrāltirgus, Rīga",{"kind":"mercado"}),
 ("sight","Parque de Bastejkalns",["relax","romantico"],"El parque del canal que rodea la Ciudad Vieja, con puentes llenos de candados y barcas.","Bastejkalns park Riga","Bastejkalns, Rīga",{"kind":"parque"}),
 ("sight","Excursión a Jūrmala",["relax","foto"],"La playa de arena de 30 km entre pinos y casas de madera, a media hora en tren.","Jurmala beach","Jomas iela, Jūrmala",{}),
 ("sight","Excursión al palacio de Rundāle",["cultural","foto","romantico"],"El «Versalles báltico» de Rastrelli, con jardines franceses, a una hora y media en coche.","Rundale Palace","Rundāles pils",{}),
 ("comida","Lido Vērmanītis",["gastro"],"La cadena letona de bufé de cocina casera: se elige y se paga por plato, barato y rápido.","Latvian buffet","Lido Vērmanītis, Elizabetes iela 65, Rīga",{}),
 ("cena","Folkklubs ALA Pagrabs",["gastro","fiesta","cultural"],"Sótano enorme de cervezas letonas y comida tradicional (guisantes grises con tocino), a menudo con música folk en directo.","Latvian beer cellar","Folkklubs Ala Pagrabs, Rīga",{}),
 ("atardecer","Orilla del Daugava",["romantico","foto"],"El paseo junto al río al pie de la Ciudad Vieja, con las torres recortadas al atardecer y el puente de Vanšu al fondo.","Riga skyline Daugava","11. novembra krastmala, Rīga",{"kind":"mirador"}),
]
C["vilna"] = [
 ("sight","Casco antiguo de Vilna",["cultural","foto"],"Uno de los cascos barrocos más grandes del este de Europa, Patrimonio de la Humanidad: iglesias, patios y la calle Pilies.","Vilnius old town","Pilies gatvė, Vilnius",{"kind":"barrio"}),
 ("sight","Catedral de Vilna",["cultural","foto"],"La catedral neoclásica blanca con el campanario exento, en la gran plaza al pie del castillo. Busca la baldosa «Stebuklas» (milagro).","Vilnius Cathedral","Vilniaus arkikatedra, Vilnius",{"kind":"iglesia"}),
 ("sight","Colina del castillo de Gediminas",["foto","aventura","cultural"],"La torre roja de ladrillo sobre la colina, símbolo de la ciudad. Se sube a pie en unos 10 minutos; el funicular ha tenido paradas largas: confirma si funciona.","Gediminas Tower","Gedimino kalnas, Vilnius",{"kind":"mirador"}),
 ("sight","Palacio de los Grandes Duques de Lituania",["cultural"],"El palacio reconstruido junto a la catedral, con las ruinas originales en el sótano y salones renacentistas. De septiembre a mayo cierra los lunes.","Palace of the Grand Dukes of Lithuania","Valdovų rūmai, Vilnius",{"kind":"palacio"}),
 ("sight","Iglesia de Santa Ana",["cultural","foto","romantico"],"El gótico de ladrillo más fino: dicen que Napoleón quiso llevársela a París en la palma de la mano.","St Anne's Church Vilnius","Šv. Onos bažnyčia, Vilnius",{"kind":"iglesia"}),
 ("sight","Puerta de la Aurora",["cultural"],"La única puerta que queda de la muralla, con la capilla del icono de la Virgen, lugar de peregrinación.","Gate of Dawn Vilnius","Aušros vartai, Vilnius",{"kind":"monumento"}),
 ("sight","Užupis",["foto","relax","fiesta"],"La «república» independiente de artistas al otro lado del río, con su constitución grabada en placas en muchos idiomas.","Uzupis","Užupis, Vilnius",{"kind":"barrio"}),
 ("sight","Universidad de Vilna",["cultural","foto"],"Una de las universidades más antiguas del este de Europa: trece patios y la iglesia de San Juan, con un mirador en el campanario.","Vilnius University courtyards","Vilniaus universitetas, Universiteto g. 3, Vilnius",{"kind":"monumento"}),
 ("sight","Museo de las Ocupaciones y de las Luchas por la Libertad",["cultural"],"La antigua sede del KGB, con las celdas del sótano. Duro e imprescindible. Cierra los lunes y los martes.","KGB Museum Vilnius","Okupacijų ir laisvės kovų muziejus, Vilnius",{"kind":"museo"}),
 ("sight","Halės turgus",["gastro","compras"],"El mercado cubierto de hierro de principios del siglo XX: puestos de productos lituanos y barras para comer.","Vilnius market hall","Halės turgus, Vilnius",{"kind":"mercado"}),
 ("sight","Excursión a Trakai",["cultural","foto","romantico"],"El castillo de ladrillo rojo en una isla del lago Galvė, a 40 minutos en bus o tren. Prueba los kibinai (empanadas caraítas). El horario cambia según la estación: confírmalo.","Trakai Island Castle","Trakų salos pilis, Trakai",{}),
 ("comida","Etno Dvaras",["gastro"],"Cocina lituana tradicional junto a la Puerta de la Aurora: cepelinai (bolas de patata rellenas) y sopa fría de remolacha.","cepelinai","Etno dvaras, Aušros Vartų g. 9, Vilnius",{}),
 ("cena","Lokys",["gastro","cultural"],"Restaurante de caza en sótanos góticos del casco antiguo: ciervo, jabalí y castor.","game restaurant","Lokys, Stiklių g. 8, Vilnius",{}),
 ("atardecer","Colina de las Tres Cruces",["romantico","foto","aventura"],"Las tres cruces blancas sobre el parque de Kalnai: el mejor atardecer sobre las torres del casco antiguo.","Three Crosses Vilnius","Trijų kryžių kalnas, Vilnius",{"kind":"mirador"}),
]

CENTER = {"tallin": (59.4370, 24.7536), "riga": (56.9496, 24.1052), "vilna": (54.6872, 25.2797)}
TITLE = "Tallin, Riga y Vilna"
PATCHES = []
EXTRA_JS = r'''// Estonia, Letonia y Lituania: UTC+2 con horario de verano europeo
Object.assign(LOCALES,{
  EE:{n:"Estonia",bk:"09:00",lunch:"12:30",dinner:"19:00",night:"21:30",club:"00:00",tz:2,dst:1,tip:"Se deja un 5-10 % si te han atendido bien.",meal:"Se come de 12:00 a 14:00 y se cena pronto, desde las 18:00."},
  LV:{n:"Letonia",bk:"09:00",lunch:"12:30",dinner:"19:00",night:"21:30",club:"00:00",tz:2,dst:1,tip:"Se deja un 10 % en los restaurantes si no va incluido.",meal:"Se come de 12:00 a 14:00 y se cena desde las 18:30."},
  LT:{n:"Lituania",bk:"09:00",lunch:"12:30",dinner:"19:00",night:"21:30",club:"00:00",tz:2,dst:1,tip:"Se deja un 10 % en los restaurantes.",meal:"Se come de 12:00 a 14:00 y se cena desde las 18:30."}});
Object.assign(KEYCC,{tallin:"EE",riga:"LV",vilna:"LT"});
Object.assign(FARES,{tallin:"billete de transporte público (tranvía y bus) con tarjeta contactless o app",riga:"billete Rīgas Satiksme (tranvía y bus), en máquina o app",vilna:"billete de bus y trolebús con la app Trafi o tarjeta"});
Object.assign(CURR,{tallin:{eur:1,mult:.85},riga:{eur:1,mult:.75},vilna:{eur:1,mult:.75}});
Object.assign(ALIAS,{tallin:"tallin",tallinn:"tallin",riga:"riga",vilna:"vilna",vilnius:"vilna"});
Object.assign(AUXQ,{tallin:"Tallinn",riga:"Riga",vilna:"Vilnius"});
if(!DESTINOS.some(d=>d.n==="Tallin"))DESTINOS.push({n:"Tallin",c:"Estonia",fl:"🇪🇪",key:"tallin"});
if(!DESTINOS.some(d=>d.n==="Riga"))DESTINOS.push({n:"Riga",c:"Letonia",fl:"🇱🇻",key:"riga"});
if(!DESTINOS.some(d=>d.n==="Vilna"))DESTINOS.push({n:"Vilna",c:"Lituania",fl:"🇱🇹",key:"vilna"});
Object.assign(TRANSIT,{
  tallin:"La Ciudad Vieja se recorre andando (Toompea, con cuestas). Tranvía a Kadriorg y KUMU; Telliskivi y el puerto de los Hidroaviones, a 15 minutos a pie. Ferris a Helsinki desde la terminal de pasajeros.",
  riga:"La Ciudad Vieja y el barrio Art Nouveau se hacen andando (20 minutos entre uno y otro). Tranvía y bus para lo demás; a Jūrmala, tren desde la estación central.",
  vilna:"El casco antiguo se hace andando. Bus y trolebús para la estación y fuera del centro; a Trakai, bus o tren desde la estación.",
});
SEASON.push([/torre de san olaf/i,[4,5,6,7,8,9,10],"del 1 de abril al 31 de octubre"]);
CLOSED.push([/^kumu$/i,1,"los lunes"],[/palacio y parque de kadriorg/i,1,"los lunes (el museo; el parque, no)"],[/puerto de los hidroaviones/i,1,"los lunes de octubre a abril"],
  [/museo art nouveau de riga/i,1,"los lunes"],[/palacio de los grandes duques/i,1,"los lunes de septiembre a mayo"],[/museo de las ocupaciones/i,[1,2],"los lunes y martes"]);
HOURS.unshift([/torre de san olaf/i,"10:00","18:00"],[/mercado central de riga/i,"07:00","18:00"],[/museo art nouveau de riga/i,"10:00","18:00"],[/museo de las ocupaciones/i,"10:00","18:00"]);
BOOK.push([/^rataskaevu 16$/i,"unos días","Pocas mesas y muy pedidas."]);
DURX.push([/^toompea$/i,90],[/puerto de los hidroaviones/i,120],[/^kumu$/i,120],[/barrio art nouveau/i,75],[/mercado central de riga/i,75],[/museo de las ocupaciones/i,90],[/palacio de los grandes duques/i,105]);
HILLHOW.push([/^toompea$|mirador de kohtuotsa/i,"Se sube a pie desde la Ciudad Baja por la Pikk jalg (Pierna Larga) o la Lühike jalg (Pierna Corta): 5-10 minutos de cuesta."],
  [/colina del castillo de gediminas/i,"A pie por el camino desde la plaza de la catedral: unos 10 minutos de cuesta."],[/colina de las tres cruces/i,"A pie por el parque de Kalnai: unos 15 minutos de subida."]);
Object.assign(VENUEX,{
  "Museo de las Ocupaciones y de las Luchas por la Libertad":{busy:"Entre semana por la mañana.",bring:"Tiempo y estómago: el sótano de las celdas impresiona.",price:"Entrada de pago",tip:"En la fachada están grabados los nombres de víctimas: fíjate al salir."},
  "Mercado Central de Riga":{busy:"Por la mañana, cuando hay más puestos.",bring:"Efectivo por si acaso y bolsa.",price:"Gratis",tip:"Prueba el pescado ahumado del pabellón de pescado y el pan de centeno."},
});
Object.assign(INFO_MAS.best,{tallin:["May – Sep · Navidad","15° – 21°"],riga:["May – Sep","16° – 22°"],vilna:["May – Sep","17° – 23°"]});
Object.assign(INFO_MAS.country,{"Estonia":["Estonio (inglés muy extendido)","Tipo C y F · 230V"],"Letonia":["Letón (inglés y ruso muy extendidos)","Tipo C y F · 230V"],"Lituania":["Lituano (inglés en zonas turísticas)","Tipo C y F · 230V"]});
Object.assign(INFO_MAS.cur,{tallin:"Euro (€)",riga:"Euro (€)",vilna:"Euro (€)"});
Object.assign(GUIDE_REV,{tallin:"nov. 2026",riga:"nov. 2026",vilna:"nov. 2026"});
'''
