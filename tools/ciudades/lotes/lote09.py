# Lote 09: Zagreb y Hvar (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["zagreb"] = [
 ("desayuno","Slastičarnica Vincek",["gastro"],"La pastelería de siempre de la calle Ilica: kremšnita (milhojas de crema), tartas y helados.","Croatian cream cake","Slastičarnica Vincek, Ilica 18, Zagreb",{}),
 ("desayuno","Mercado Dolac",["gastro","foto","cultural"],"El mercado sobre la plaza, con las sombrillas rojas: fruta, quesos frescos y flores arriba, carne y pescado en la nave de abajo. De 7:00 a 15:00 (los domingos, hasta las 13:00): ve por la mañana.","Dolac market","Tržnica Dolac, Zagreb",{"kind":"mercado"}),
 ("sight","Plaza Ban Jelačić",["cultural","foto"],"La plaza mayor de Zagreb, con la estatua ecuestre del ban y los tranvías azules cruzando. Punto de encuentro «bajo el reloj».","Ban Jelacic square","Trg bana Josipa Jelačića, Zagreb",{"kind":"plaza"}),
 ("sight","Catedral de Zagreb",["cultural","foto"],"La catedral neogótica de las dos torres. Reabrió en abril de 2026 tras las obras por el terremoto de 2020; la fachada sigue con andamios. Entrada gratis.","Zagreb Cathedral","Zagrebačka katedrala, Kaptol, Zagreb",{"kind":"iglesia"}),
 ("sight","Ciudad Alta (Gornji Grad)",["cultural","foto","romantico"],"El barrio medieval sobre la colina: la Puerta de Piedra con su capilla de velas, calles empedradas, farolas de gas y palacios barrocos.","Zagreb Upper Town","Kamenita vrata, Zagreb",{"kind":"barrio"}),
 ("sight","Iglesia de San Marcos de Zagreb",["cultural","foto"],"El tejado de tejas de colores con los escudos de Croacia y de Zagreb, frente al Parlamento. Restaurada y abierta de nuevo tras el terremoto.","St Mark's Church Zagreb","Crkva svetog Marka, Zagreb",{"kind":"iglesia"}),
 ("sight","Torre Lotrščak",["foto","cultural"],"La torre medieval de la Ciudad Alta: cada día a las 12:00 dispara el cañón del mediodía. Arriba, mirador sobre los tejados. Se sube desde la Ilica en el funicular, uno de los más cortos del mundo.","Lotrscak Tower","Kula Lotrščak, Zagreb",{"kind":"mirador"}),
 ("sight","Museo de las Relaciones Rotas",["cultural","romantico"],"Objetos donados por gente de todo el mundo tras una ruptura, cada uno con su historia. Abre todos los días.","Museum of Broken Relationships","Muzej prekinutih veza, Ćirilometodska 2, Zagreb",{"kind":"museo"}),
 ("sight","Museo de la Ciudad de Zagreb",["cultural"],"La historia de Zagreb en un antiguo convento de clarisas de la Ciudad Alta. Cierra los lunes.","Zagreb City Museum","Muzej grada Zagreba, Opatička 20, Zagreb",{"kind":"museo"}),
 ("sight","Museo Croata de Arte Naíf",["cultural"],"Pintura naíf croata (Generalić, Rabuzin) en un pequeño palacio junto a San Marcos. El horario cambia según la fuente: confírmalo en su web.","Croatian naive art","Hrvatski muzej naivne umjetnosti, Ćirilometodska 3, Zagreb",{"kind":"museo"}),
 ("sight","Calle Tkalčićeva",["fiesta","foto","gastro"],"La calle de casas de colores bajo la Ciudad Alta, llena de terrazas y bares: el sitio para la primera cerveza de la tarde.","Tkalciceva street","Tkalčićeva ulica, Zagreb",{"kind":"barrio"}),
 ("sight","Cementerio de Mirogoj",["cultural","relax","foto"],"Arcadas cubiertas de hiedra y cúpulas verdes: uno de los cementerios más bonitos de Europa. Gratis; de abril a octubre abre de 6:00 a 20:00 y en invierno de 7:30 a 18:00. Bus 106 desde la catedral.","Mirogoj cemetery","Groblje Mirogoj, Zagreb",{"kind":"monumento"}),
 ("sight","Parque Maksimir",["relax","romantico"],"El gran parque inglés del siglo XIX, con lagos, bosque, pabellones y el zoo de la ciudad. Tranvía 11 o 12.","Maksimir park","Park Maksimir, Zagreb",{"kind":"parque"}),
 ("sight","Parque Zrinjevac",["relax","foto"],"El primer parque de la «Herradura verde» de la ciudad baja: plátanos, el quiosco de música y fuentes, entre palacios del siglo XIX.","Zrinjevac park","Zrinjevac, Zagreb",{"kind":"parque"}),
 ("sight","Adviento en Zagreb",["fiesta","romantico","gastro"],"Mercados de Navidad, luces y casetas de vino caliente y salchichas por todo el centro (Zrinjevac, Ciudad Alta, Ban Jelačić). En 2026, del 28 de noviembre al 7 de enero.","Advent Zagreb","Zrinjevac, Zagreb",{"kind":"plaza"}),
 ("sight","Excursión a los lagos de Plitvice",["aventura","foto","relax"],"Dieciséis lagos turquesa unidos por cascadas y pasarelas de madera, a unas dos horas en bus. Abre todo el año; en verano, compra la entrada con hora en su web.","Plitvice lakes","Nacionalni park Plitvička jezera",{}),
 ("sight","Excursión a Samobor",["gastro","relax","foto"],"El pueblo de la plaza de colores y el río, a 40 minutos en bus: aquí se come la kremšnita más famosa del país.","Samobor","Trg kralja Tomislava, Samobor",{}),
 ("comida","La Štruk",["gastro"],"Solo štrukli, la masa rellena de queso fresco de Zagorje: cocidos, gratinados o dulces. En una callejuela entre Tkalčićeva y la catedral.","strukli","La Štruk, Skalinska 5, Zagreb",{}),
 ("comida","Konoba Didov San",["gastro","cultural"],"Cocina croata tradicional, del interior y de la costa, en una casa de piedra de la Ciudad Alta.","Croatian konoba","Konoba Didov San, Mletačka 11, Zagreb",{}),
 ("cena","Nuré",["gastro","romantico"],"Bib Gourmand de la guía Michelin y su «apertura del año» 2026 en Croacia: cocina croata moderna a buen precio, junto a la plaza de las Flores.","modern Croatian cuisine","Nuré, Zagreb",{}),
 ("cena","Noel",["gastro","romantico"],"Una estrella Michelin: menú degustación con producto croata, en el centro. Reserva.","fine dining Zagreb","Restoran Noel, Popa Dukljanina 1, Zagreb",{"lux":True}),
 ("cena","Dubravkin Put",["gastro","romantico"],"Una estrella Michelin en el bosque de Tuškanac, a cinco minutos de la Ciudad Alta: cocina del Adriático y terraza entre árboles. Reserva.","Adriatic fish fine dining","Restoran Dubravkin put, Zagreb",{"lux":True}),
 ("atardecer","Paseo Strossmayer",["romantico","foto","relax"],"El paseo bajo los árboles por el borde sur de la Ciudad Alta, junto a la torre Lotrščak: la ciudad baja y sus tejados se encienden al caer el sol.","Strossmayer promenade","Strossmayerovo šetalište, Zagreb",{"kind":"mirador"}),
 ("atardecer","Lago Jarun",["relax","romantico","fiesta"],"El lago de los zagrebíes, al oeste: paseo alrededor del agua y bares en la orilla para ver ponerse el sol. Tranvía 17.","Jarun lake","Jarun, Zagreb",{"kind":"parque"}),
 ("copas","Vinoteca Bornstein",["gastro","romantico"],"Tienda de vinos croatas en Kaptol, con bodega de piedra, donde se prueban por copas.","Croatian wine bar","Vinoteka Bornstein, Kaptol 19, Zagreb",{}),
 ("disco","KSET",["fiesta","cultural"],"El club de los estudiantes de ingeniería, institución de la noche de Zagreb: conciertos entre semana y fiestas con DJ, sobre todo los sábados. Mira la agenda.","student club","KSET, Unska 3, Zagreb",{}),
]
C["hvar"] = [
 ("desayuno","Nonica",["gastro"],"Pastelería en una callejuela detrás del teatro: tartas y dulces de la isla con un café.","Croatian pastry","Nonica Caffe Bar, Kroz Burak 23, Hvar",{}),
 ("sight","Fortaleza Fortica (Španjola)",["foto","cultural","aventura"],"La fortaleza sobre el pueblo: 15 minutos de subida entre pinos y la vista del puerto y las islas Pakleni. Abre de 9:00 a 18:00; la entrada combinada (15 €) incluye también el teatro y la logia.","Hvar fortress view","Tvrđava Fortica, Hvar",{"kind":"palacio"}),
 ("sight","Plaza de San Esteban (Pjaca)",["cultural","foto"],"La gran plaza de piedra blanca entre el puerto y la catedral. Siéntate en una terraza a mirar.","Hvar main square","Trg Svetog Stjepana, Hvar",{"kind":"plaza"}),
 ("sight","Catedral de San Esteban de Hvar",["cultural"],"La catedral renacentista al fondo de la plaza, con su campanario. Abre por la mañana y al final de la tarde (cierra a mediodía).","Hvar Cathedral","Katedrala sv. Stjepana, Hvar",{"kind":"iglesia"}),
 ("sight","Teatro de Hvar (1612)",["cultural"],"Uno de los primeros teatros públicos de Europa, en el piso alto del Arsenal. El Arsenal en sí está cerrado a las visitas; el teatro abre de 10:00 a 18:00.","Hvar theatre","Hvarsko kazalište, Hvar",{"kind":"museo"}),
 ("sight","Convento benedictino de Hvar",["cultural"],"Las monjas benedictinas hacen aquí el encaje de fibra de pita, Patrimonio Inmaterial de la Humanidad; pequeño museo. Cierra los domingos y los jueves por la tarde.","agave lace Hvar","Benediktinski samostan, Hvar",{"kind":"museo"}),
 ("sight","Islas Pakleni",["relax","aventura","romantico"],"Los islotes de pinos frente al puerto: taxibarcos desde la Riva (15-20 minutos) a Palmižana y Jerolim, con calas, restaurantes y beach bars. En temporada salen cada hora; fuera de ella casi no hay barcos.","Pakleni islands","Palmižana, Hvar",{"kind":"playa"}),
 ("sight","Playa de Pokonji Dol",["relax"],"Cala de guijarros a unos 20 minutos andando al este del pueblo, con un islote enfrente. Lleva escarpines.","Pokonji Dol beach","Pokonji Dol, Hvar",{"kind":"playa"}),
 ("sight","Riva de Hvar",["foto","romantico"],"El paseo del puerto, con yates, palmeras y el Arsenal; sigue hacia el oeste por el paseo de pinos hasta las calas.","Hvar harbour","Riva, Hvar",{"kind":"barrio"}),
 ("sight","Excursión a Stari Grad",["cultural","relax"],"El pueblo más antiguo de la isla (fundado por los griegos) y la llanura de Stari Grad, con las parcelas griegas aún visibles: Patrimonio de la Humanidad. Bus de unos 20 minutos.","Stari Grad Hvar","Stari Grad, Hvar",{}),
 ("sight","Excursión en barco a la Cueva Azul (Biševo)",["aventura","foto","relax"],"Día en lancha a la Cueva Azul de Biševo y la isla de Vis, con baños por el camino. Solo con buen tiempo: con olas la cueva cierra. Sobre todo de mayo a octubre.","Blue Cave Bisevo","Modra špilja, Biševo",{}),
 ("comida","Konoba Menego",["gastro","cultural"],"Taberna rústica en una escalera de la parte alta: platos fríos de la isla (queso, jamón, verduras en aceite) y vino de Hvar. Abre de abril a noviembre.","Dalmatian konoba","Konoba Menego, Hvar",{}),
 ("comida","Giaxa",["gastro","romantico"],"Cocina dálmata y pescado en un palacete gótico con jardín, en el centro. Fuera de temporada, confirma que esté abierto.","Dalmatian seafood","Giaxa, Petra Hektorovića 11, Hvar",{}),
 ("cena","Gariful",["gastro","romantico"],"Pescado y marisco sobre el agua, al final de la Riva, entre los yates. Caro. En invierno, confirma que esté abierto.","seafood terrace","Gariful, Hvar",{"lux":True}),
 ("atardecer","Hula Hula",["fiesta","romantico","relax"],"El beach bar sobre las rocas, a 15 minutos andando al oeste del pueblo: la fiesta empieza hacia la puesta de sol. De mayo a octubre.","Hula Hula Hvar sunset","Hula Hula Bar, Vlade Avelinija 10, Hvar",{}),
 ("copas","Carpe Diem Beach (Marinkovac)",["fiesta"],"El beach club en la isla de Marinkovac, a 10 minutos en barco: after-beach con DJ de 16:00 a medianoche. Solo en verano (en 2026, del 5 de junio al 14 de septiembre).","beach club","Carpe Diem Beach, Hvar",{}),
]

CENTER = {"zagreb": (45.8131, 15.9775), "hvar": (43.1729, 16.4413)}
TITLE = "Zagreb y Hvar"
PATCHES = []
EXTRA_JS = r'''Object.assign(KEYCC,{zagreb:"HR",hvar:"HR"});
Object.assign(FARES,{zagreb:"billete ZET de 30 o 60 minutos (tranvía y bus); el funicular va aparte",hvar:"bus de la isla, al conductor; los taxibarcos a las Pakleni, en el puerto"});
Object.assign(CURR,{zagreb:{eur:1,mult:.85},hvar:{eur:1,mult:1.2}});
// «hvar» apuntaba a Split (la guía de Split sugiere ir a Hvar en barco): ahora tiene guía propia
Object.assign(ALIAS,{zagreb:"zagreb",hvar:"hvar","isla de hvar":"hvar","hvar island":"hvar","otok hvar":"hvar"});
Object.assign(AUXQ,{zagreb:"Zagreb",hvar:"Hvar"});
DESTINOS.forEach(d=>{if(d.n==="Zagreb")d.key="zagreb";if(d.n==="Hvar")d.key="hvar";});
Object.assign(TRANSIT,{
  zagreb:"La ciudad baja y la Ciudad Alta se hacen andando; para subir, el funicular desde Ilica (un minuto). Tranvía para Maksimir, Jarun y la estación; billete ZET en quioscos o en el propio tranvía. A Plitvice y Samobor, bus desde la estación de autobuses.",
  hvar:"El pueblo se recorre andando (hay escaleras en la parte alta). A Split, catamarán directo al puerto de Hvar (en torno a una hora); el ferry de coches llega a Stari Grad. A las Pakleni y a Carpe Diem, taxibarco desde la Riva. Fuera de temporada casi todo cierra y hay pocos barcos.",
});
SEASON.push(
  [/adviento en zagreb/i,[12],"en diciembre (en 2026, del 28 de noviembre al 7 de enero)"],
  [/islas pakleni/i,[5,6,7,8,9,10],"de mayo a octubre (aprox.; fuera de temporada casi no hay barcos)"],
  [/cueva azul \(bi[sš]evo\)/i,[5,6,7,8,9,10],"de mayo a octubre, con mar en calma"],
  [/konoba menego/i,[4,5,6,7,8,9,10,11],"de abril a noviembre"],
  [/^hula hula$/i,[5,6,7,8,9,10],"de mayo a octubre"],
  [/carpe diem beach/i,[6,7,8,9],"de junio a mediados de septiembre"]);
CLOSED.push([/museo de la ciudad de zagreb/i,1,"los lunes"],[/convento benedictino de hvar/i,0,"los domingos (y los jueves por la tarde)"]);
HOURS.unshift([/catedral de zagreb/i,"08:00","19:00"],[/museo de las relaciones rotas/i,"09:00","21:00"],[/museo de la ciudad de zagreb/i,"10:00","18:00"],[/mercado dolac/i,"07:00","15:00"],
  [/cementerio de mirogoj/i,"07:30","20:00","18:00"],[/fortaleza fortica/i,"09:00","18:00"],[/teatro de hvar/i,"10:00","18:00"],[/catedral de san esteban de hvar/i,"09:00","19:30"]);
BOOK.push([/^noel$/i,"1-2 semanas",""],[/^dubravkin put$/i,"1-2 semanas",""],[/lagos de plitvice/i,"unos días en verano","De junio a septiembre la entrada va con hora: cómprala en la web del parque."]);
DURX.push([/ciudad alta \(gornji/i,90],[/relaciones rotas/i,75],[/cementerio de mirogoj/i,75],[/parque maksimir/i,90],[/adviento en zagreb/i,90],[/torre lotr[sš][cč]ak/i,30],
  [/fortaleza fortica/i,75],[/islas pakleni/i,300],[/pokonji dol/i,150],[/teatro de hvar/i,30]);
HILLHOW.push([/torre lotr[sš][cč]ak|ciudad alta \(gornji/i,"Funicular desde la calle Ilica (un minuto) o a pie por las escaleras de Zakmardi, unos 5 minutos."],
  [/fortaleza fortica/i,"A pie desde la plaza por las escaleras y el camino entre pinos: unos 15-20 minutos de subida."]);
CLUBN.push([/^kset$/i,[6],"fiestas con DJ sobre todo los sábados; otras noches, conciertos: mira su agenda"]);
Object.assign(VENUEX,{
  "Museo de las Relaciones Rotas":{busy:"A primera hora o después de cenar: abre hasta tarde.",bring:"Paciencia para leer: lo bueno son las historias.",price:"Entrada de pago",tip:"Tiene tienda y café; la «goma de borrar recuerdos» es el souvenir clásico."},
  "Fortaleza Fortica (Španjola)":{busy:"Temprano, antes del calor, o la última hora antes de cerrar.",bring:"Agua y calzado cómodo: la subida es corta pero empinada.",price:"Entrada de pago (combinada con teatro y logia, 15 €)",tip:"Desde arriba se ve hacia dónde salen los barcos a las Pakleni."},
});
Object.assign(INFO_MAS.best,{zagreb:["Abr – Jun · Sep – Oct · Adviento","15° – 25°"],hvar:["Jun – Sep (de noviembre a marzo casi todo cierra)","22° – 30°"]});
Object.assign(INFO_MAS.cur,{zagreb:"Euro (€)",hvar:"Euro (€)"});
Object.assign(GUIDE_REV,{zagreb:"nov. 2026",hvar:"nov. 2026"});
'''
