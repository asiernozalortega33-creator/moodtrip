# Lote 34: Dresde, Heidelberg y Núremberg (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["dresde"] = [
 ("sight","Zwinger",["foto","cultural"],"El palacio barroco de pabellones y fuentes alrededor de un gran patio, que se cruza libremente.","Zwinger Dresden","Zwinger, Dresden",{"kind":"palacio"}),
 ("sight","Gemäldegalerie Alte Meister",["cultural"],"La pinacoteca del Zwinger, con la Madonna Sixtina de Rafael y los angelitos más famosos del mundo. Cerrada los lunes; de 10 a 17.","Sistine Madonna Gemäldegalerie Alte Meister","Gemäldegalerie Alte Meister, Dresden",{"kind":"museo"}),
 ("sight","Bóveda Verde (Grünes Gewölbe)",["cultural"],"El tesoro de los príncipes de Sajonia en el palacio real: la Bóveda histórica va con entrada a hora fija (resérvala) y la nueva, aparte. Cerrada los martes.","Grünes Gewölbe Dresden","Residenzschloss, Dresden",{"kind":"museo"}),
 ("sight","Frauenkirche de Dresde",["cultural","foto"],"La iglesia barroca reconstruida piedra a piedra tras la guerra. Subida a la cúpula: de marzo a octubre, de 10 a 18 (domingo desde las 13); de noviembre a febrero, hasta las 16.","Frauenkirche Dresden","Frauenkirche, Dresden",{"kind":"iglesia"}),
 ("sight","Terraza de Brühl",["romantico","foto"],"El «balcón de Europa», el paseo elevado sobre el Elba entre la Academia de Arte y el castillo.","Brühlsche Terrasse Dresden","Brühlsche Terrasse, Dresden",{"kind":"mirador"}),
 ("sight","Fürstenzug",["foto"],"El desfile de los príncipes de Sajonia en 102 metros de azulejos de porcelana de Meissen, en la calle Augustusstraße.","Fürstenzug Dresden","Fürstenzug, Dresden",{"kind":"monumento"}),
 ("sight","Semperoper",["cultural","romantico"],"La ópera de Gottfried Semper junto al Elba, en la plaza del Teatro.","Semperoper Dresden","Semperoper, Dresden",{"kind":"monumento"}),
 ("sight","Neustadt de Dresde",["fiesta","foto","compras"],"El barrio alternativo al otro lado del río, con la Kunsthofpassage de fachadas pintadas, bares y tiendas.","Kunsthofpassage Dresden","Kunsthofpassage, Dresden",{"kind":"barrio"}),
 ("sight","Striezelmarkt",["compras","romantico","gastro"],"El mercado de Navidad más antiguo de Alemania, en el Altmarkt, con el stollen de Dresde. En 2026, del 25 de noviembre al 24 de diciembre, de 10 a 21.","Striezelmarkt Dresden","Altmarkt, Dresden",{}),
 ("sight","Excursión a la Suiza sajona (Bastei)",["aventura","foto"],"Las agujas de arenisca sobre el Elba y el puente de la Bastei, a 40 minutos en tren hasta Rathen y una subida a pie.","Bastei bridge Saxon Switzerland","Basteibrücke, Lohmen",{}),
]
C["heidelberg"] = [
 ("sight","Castillo de Heidelberg",["cultural","foto","romantico"],"Las ruinas rojas del palacio de los príncipes electores sobre la ciudad, con el Gran Tonel y el museo de la farmacia. Todos los días de 9 a 18; la entrada incluye el funicular, y por dentro solo con visita guiada.","Heidelberg Castle","Heidelberger Schloss",{"kind":"palacio"}),
 ("sight","Puente Viejo de Heidelberg",["foto","romantico"],"El puente de piedra sobre el Neckar con la puerta de dos torres y la estatua del mono.","Alte Brücke Heidelberg","Alte Brücke, Heidelberg",{"kind":"puente"}),
 ("sight","Iglesia del Espíritu Santo (Heidelberg)",["cultural"],"La iglesia gótica de la plaza del Mercado, con puestos entre los contrafuertes.","Heiliggeistkirche Heidelberg","Heiliggeistkirche, Heidelberg",{"kind":"iglesia"}),
 ("sight","Hauptstraße de Heidelberg",["compras"],"La larga calle peatonal del casco antiguo, de la plaza Bismarck a la plaza del Mercado.","Hauptstraße Heidelberg","Hauptstraße, Heidelberg",{"kind":"barrio"}),
 ("sight","Universidad Antigua y cárcel de estudiantes",["cultural"],"El aula magna de la universidad más antigua de Alemania y la cárcel donde se encerraba a los estudiantes, con las paredes pintadas por ellos. Confirma los días de apertura en su web.","Studentenkarzer Heidelberg","Studentenkarzer, Heidelberg",{"kind":"museo"}),
 ("sight","Königstuhl",["foto","aventura"],"La montaña sobre el castillo, a la que sube el funicular histórico, con vistas del valle del Neckar.","Königstuhl Heidelberg view","Königstuhl, Heidelberg",{"kind":"mirador"}),
 ("sight","Excursión a Espira (Speyer)",["cultural"],"La catedral románica de los emperadores, Patrimonio de la Humanidad, a 45 minutos en tren.","Speyer Cathedral","Dom zu Speyer",{}),
 ("atardecer","Paseo de los Filósofos",["romantico","foto"],"El camino a media ladera al otro lado del Neckar, con la vista clásica del castillo y el puente viejo.","Philosophenweg Heidelberg view","Philosophenweg, Heidelberg",{"kind":"mirador"}),
]
C["nuremberg"] = [
 ("sight","Castillo imperial de Núremberg",["cultural","foto"],"La Kaiserburg sobre la roca, con el pozo profundo, la torre Sinwell y vistas de los tejados. De abril a septiembre, de 9 a 18; de octubre a marzo, de 10 a 16.","Kaiserburg Nürnberg","Kaiserburg, Nürnberg",{"kind":"palacio"}),
 ("sight","Hauptmarkt de Núremberg",["foto","gastro"],"La plaza del mercado con la Fuente Bonita y la Frauenkirche, donde se pone el mercado de Navidad.","Hauptmarkt Nürnberg Schöner Brunnen","Hauptmarkt, Nürnberg",{"kind":"plaza"}),
 ("sight","Casa de Durero",["cultural"],"La casa donde vivió y pintó Alberto Durero, con su taller reconstruido. De martes a domingo (los lunes solo abre de julio a septiembre y durante el mercado de Navidad).","Albrecht Dürer Haus","Albrecht-Dürer-Haus, Nürnberg",{"kind":"museo"}),
 ("sight","Germanisches Nationalmuseum",["cultural"],"El gran museo de la cultura alemana, del primer globo terráqueo a Durero. Cerrado los lunes.","Germanisches Nationalmuseum","Germanisches Nationalmuseum, Nürnberg",{"kind":"museo"}),
 ("sight","Centro de Documentación del Campo Zeppelin",["cultural"],"El museo sobre los congresos nazis en el edificio inacabado de la Sala de Congresos, reabierto entero con la nueva exposición en noviembre de 2026; alrededor, el campo de desfiles.","Dokumentationszentrum Reichsparteitagsgelände","Dokumentationszentrum Reichsparteitagsgelände, Nürnberg",{"kind":"museo"}),
 ("sight","Iglesia de San Lorenzo (Núremberg)",["cultural","foto"],"La gran iglesia gótica de dos torres, con el tabernáculo de piedra de Adam Kraft.","St. Lorenz Nürnberg","St. Lorenz, Nürnberg",{"kind":"iglesia"}),
 ("sight","Weißgerbergasse",["foto"],"La calle mejor conservada de casas de entramado, la de los antiguos curtidores.","Weißgerbergasse Nürnberg","Weißgerbergasse, Nürnberg",{"kind":"barrio"}),
 ("sight","Christkindlesmarkt",["compras","romantico","gastro"],"El mercado de Navidad del Hauptmarkt, con salchichitas de Núremberg y lebkuchen. En 2026, del 27 de noviembre al 24 de diciembre, de 10 a 21.","Christkindlesmarkt Nürnberg","Hauptmarkt, Nürnberg",{}),
 ("sight","Excursión a Bamberg",["foto","gastro","cultural"],"La ciudad episcopal Patrimonio de la Humanidad, con el ayuntamiento sobre el río y la cerveza ahumada, a 40 minutos en tren.","Bamberg Altes Rathaus","Altes Rathaus, Bamberg",{}),
]

CENTER = {"dresde": (51.0504, 13.7373), "heidelberg": (49.4122, 8.7100), "nuremberg": (49.4521, 11.0767)}
TITLE = "Dresde, Heidelberg y Núremberg"
PATCHES = []
EXTRA_JS = r'''Object.assign(KEYCC,{dresde:"DE",heidelberg:"DE",nuremberg:"DE"});
Object.assign(FARES,{dresde:"tranvía DVB",heidelberg:"tranvía y bus RNV; al castillo, funicular",nuremberg:"U-Bahn y tranvía VGN"});
Object.assign(CURR,{dresde:{eur:1,mult:.9},heidelberg:{eur:1,mult:1},nuremberg:{eur:1,mult:.95}});
Object.assign(ALIAS,{dresde:"dresde",dresden:"dresde","dresde alemania":"dresde",heidelberg:"heidelberg","heidelberg alemania":"heidelberg",nuremberg:"nuremberg",nurnberg:"nuremberg",nuernberg:"nuremberg","nuremberg alemania":"nuremberg"});
Object.assign(AUXQ,{dresde:"Dresden",heidelberg:"Heidelberg",nuremberg:"Nürnberg"});
if(!DESTINOS.some(d=>d.n==="Dresde"))DESTINOS.push({n:"Dresde",c:"Alemania",fl:"🇩🇪",key:"dresde"});
if(!DESTINOS.some(d=>d.n==="Heidelberg"))DESTINOS.push({n:"Heidelberg",c:"Alemania",fl:"🇩🇪",key:"heidelberg"});
if(!DESTINOS.some(d=>d.n==="Núremberg"))DESTINOS.push({n:"Núremberg",c:"Alemania",fl:"🇩🇪",key:"nuremberg"});
Object.assign(TRANSIT,{
  dresde:"La Altstadt se hace andando; a la Neustadt, cruzando el puente de Augusto. Tranvía para lo demás; a la Suiza sajona, S-Bahn hasta Kurort Rathen.",
  heidelberg:"El casco antiguo se hace andando; al castillo y al Königstuhl, funicular desde Kornmarkt. A Espira, tren regional.",
  nuremberg:"El casco amurallado se hace andando (cuesta arriba hacia el castillo). Al Centro de Documentación, tranvía; a Bamberg, tren regional.",
});
CLOSED.push([/^gem[aä]ldegalerie alte meister$/i,1,"los lunes"],[/^b[oó]veda verde/i,2,"los martes"],[/^casa de durero$/i,1,"los lunes (salvo de julio a septiembre y en el mercado de Navidad)"],[/^germanisches nationalmuseum$/i,1,"los lunes"]);
HOURS.unshift([/^gem[aä]ldegalerie alte meister$/i,"10:00","17:00","17:00"],[/^b[oó]veda verde/i,"10:00","17:00","17:00"],[/^frauenkirche de dresde$/i,"10:00","18:00","16:00"],[/^striezelmarkt$/i,"10:00","21:00","21:00"],[/^castillo de heidelberg$/i,"09:00","18:00","18:00"],[/^castillo imperial de n[uú]remberg$/i,"09:00","18:00","16:00"],[/^christkindlesmarkt$/i,"10:00","21:00","21:00"],[/^casa de durero$/i,"10:00","17:00","17:00"]);
SEASON.push([/^striezelmarkt$/i,[11,12],"del 25 de noviembre al 24 de diciembre"],[/^christkindlesmarkt$/i,[11,12],"del 27 de noviembre al 24 de diciembre"]);
BOOK.push([/^b[oó]veda verde/i,"unos días","La Bóveda histórica va con entrada a hora fija; en temporada alta se agota."]);
DURX.push([/excursi[oó]n a la suiza sajona/i,420],[/excursi[oó]n a espira/i,300],[/excursi[oó]n a bamberg/i,420],[/^castillo de heidelberg$/i,150]);
HILLHOW.push([/^k[oö]nigstuhl$/i,"en el funicular histórico desde Kornmarkt, con parada en el castillo"],[/^castillo de heidelberg$/i,"en el funicular desde Kornmarkt (va incluido en la entrada) o a pie por la cuesta del Burgweg"]);
Object.assign(INFO_MAS.best,{dresde:["May – Sep · Dic","19° – 25°"],heidelberg:["Abr – Oct","16° – 26°"],nuremberg:["May – Sep · Dic","19° – 25°"]});
Object.assign(INFO_MAS.cur,{dresde:"Euro (€)",heidelberg:"Euro (€)",nuremberg:"Euro (€)"});
Object.assign(GUIDE_REV,{dresde:"nov. 2026",heidelberg:"nov. 2026",nuremberg:"nov. 2026"});
'''
