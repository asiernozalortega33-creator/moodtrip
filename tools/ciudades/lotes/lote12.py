# Lote 12: Brujas y Salzburgo (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["brujas"] = [
 ("desayuno","Vero Caffè",["gastro","relax"],"Café pequeño en la placita de Sint-Jansplein, en el barrio tranquilo del norte: café, tartas caseras y desayuno.","Bruges cafe","Vero Caffè, Sint-Jansplein 9, Brugge",{}),
 ("sight","Markt de Brujas",["foto","cultural"],"La plaza mayor, con las casas de gremios de colores y el Belfort. En Navidad, mercado y pista de hielo.","Bruges Markt","Markt, Brugge",{"kind":"plaza"}),
 ("sight","Belfort de Brujas",["foto","aventura","cultural"],"La torre del campanario del siglo XIII: 366 escalones hasta las campanas y la vista de toda Brujas. Entrada con hora en temporada alta.","Belfry of Bruges","Belfort, Markt, Brugge",{"kind":"torre"}),
 ("sight","Burg y Ayuntamiento de Brujas",["cultural","foto"],"La plaza del poder: el ayuntamiento gótico de 1376, con su Sala Gótica de techo policromado, y la Basílica de la Santa Sangre en una esquina.","Bruges City Hall Burg","Burg, Brugge",{"kind":"plaza"}),
 ("sight","Basílica de la Santa Sangre",["cultural"],"Capilla románica abajo y neogótica arriba, con la reliquia de la sangre de Cristo, que se enseña unas horas al día. Gratis; cierra a mediodía.","Basilica of the Holy Blood","Heilig-Bloedbasiliek, Burg, Brugge",{"kind":"iglesia"}),
 ("sight","Iglesia de Nuestra Señora de Brujas",["cultural","foto"],"La torre de ladrillo de 115 metros y, dentro, la Virgen con el Niño de Miguel Ángel. Los domingos solo abre por la tarde (desde las 13:30).","Michelangelo Madonna Bruges","Onze-Lieve-Vrouwekerk, Brugge",{"kind":"iglesia"}),
 ("sight","Museo Groeninge",["cultural"],"Los primitivos flamencos: Van Eyck, Memling, Van der Goes y el Juicio Final del Bosco. Confirma el día de cierre en la web de los museos de Brujas.","Groeningemuseum Van Eyck","Groeningemuseum, Dijver, Brugge",{"kind":"museo"}),
 ("sight","Hospital de San Juan (Memling)",["cultural"],"Uno de los hospitales más antiguos de Europa, con su botica y seis obras de Memling, entre ellas el relicario de santa Úrsula. Cierra los lunes.","Sint-Janshospitaal Memling","Sint-Janshospitaal, Mariastraat, Brugge",{"kind":"museo"}),
 ("sight","Beaterio de Brujas (Begijnhof)",["relax","foto","romantico"],"Casas blancas alrededor de un prado de árboles altos, donde vivían las beguinas; hoy, monjas benedictinas. Entra en silencio.","Begijnhof Bruges","Begijnhof, Brugge",{"kind":"monumento"}),
 ("sight","Minnewater",["romantico","relax","foto"],"El «lago del amor», con cisnes, a la entrada sur del casco, junto al beaterio.","Minnewater Bruges","Minnewater, Brugge",{"kind":"parque"}),
 ("sight","Paseo en barco por los canales de Brujas",["romantico","foto","relax"],"Media hora en barca por los canales, entre casas medievales y puentes bajos, desde los embarcaderos del centro. Entre noviembre y febrero puede haber menos salidas o ninguna con hielo.","Bruges canal boat","Rozenhoedkaai, Brugge",{"kind":"crucero"}),
 ("sight","Molino Sint-Janshuis",["foto","cultural"],"Molino de viento del siglo XVIII sobre la antigua muralla, que aún muele grano. Abre de abril a principios de noviembre; en invierno, solo el segundo domingo de cada mes.","Bruges windmill","Sint-Janshuismolen, Kruisvest, Brugge",{"kind":"monumento"}),
 ("sight","Cervecería De Halve Maan",["gastro","cultural"],"La cervecera familiar del centro, con visita guiada que acaba en el tejado y una cerveza Brugse Zot. Tiene una tubería de cerveza bajo la ciudad.","De Halve Maan brewery","Brouwerij De Halve Maan, Walplein 26, Brugge",{"kind":"museo"}),
 ("sight","Choco-Story",["gastro","cultural"],"El museo del chocolate, con demostración de bombones al final. Bien con niños.","Choco-Story Bruges","Choco-Story, Wijnzakstraat 2, Brugge",{"kind":"museo"}),
 ("sight","Excursión a Gante",["cultural","foto","fiesta"],"A unos 25 minutos en tren: el retablo de los Van Eyck en la catedral de San Bavón, el castillo de los Condes y los muelles del Graslei.","Ghent Graslei","Graslei, Gent",{}),
 ("sight","Excursión a Damme",["relax","aventura"],"Siete kilómetros en bici por el canal arbolado hasta el pueblo medieval de Damme: llano y precioso.","Damme Belgium","Markt, Damme",{}),
 ("comida","Puestos de patatas fritas del Markt",["gastro"],"Las dos casetas verdes de patatas fritas a los pies del Belfort: cucurucho con mayonesa o salsa andaluza.","Belgian fries","Frietkoten, Markt, Brugge",{}),
 ("comida","Cambrinus",["gastro"],"Brasserie de cocina con cerveza (estofado flamenco, mejillones) y una carta de cientos de cervezas belgas.","Flemish beef stew","Cambrinus, Philipstockstraat 19, Brugge",{}),
 ("cena","Zet'Joe",["gastro","romantico"],"Estrella Michelin: la cocina clásica de Geert Van Hecke, el chef que dio a Brujas sus tres estrellas, en un local pequeño. Reserva.","Belgian fine dining","Zet'Joe, Langestraat 11, Brugge",{"lux":True}),
 ("cena","Brasserie De Halve Maan",["gastro"],"El restaurante de la cervecera, con su cerveza de barril y cocina belga sencilla.","Belgian brasserie","De Halve Maan, Walplein, Brugge",{}),
 ("atardecer","Rozenhoedkaai",["romantico","foto"],"El muelle de la foto de Brujas: el canal, las casas y el Belfort detrás. Al atardecer y con las luces encendidas, todavía mejor.","Rozenhoedkaai Bruges","Rozenhoedkaai, Brugge",{"kind":"mirador"}),
 ("copas","Café Vlissinghe",["fiesta","cultural"],"El café más antiguo de Brujas (1515): madera oscura, estufa y patio con juego de petanca.","old Belgian pub","Café Vlissinghe, Blekersstraat 2, Brugge",{}),
 ("copas","De Garre",["fiesta","gastro"],"Bar escondido en un callejón junto al Burg: pide la Tripel van De Garre, que solo se sirve aquí (y con queso).","Belgian tripel beer","De Garre, Garre 1, Brugge",{}),
]
C["salzburgo"] = [
 ("desayuno","Café Tomaselli",["gastro","cultural"],"El café vienés del Alter Markt, de principios del siglo XVIII: las camareras pasean la bandeja de tartas entre las mesas.","Viennese cafe cakes","Café Tomaselli, Alter Markt 9, Salzburg",{}),
 ("desayuno","Café Sacher Salzburgo",["gastro","romantico"],"El café del hotel Sacher junto al río: la Sachertorte original con nata sin azúcar.","Sachertorte","Café Sacher, Schwarzstraße 5, Salzburg",{}),
 ("sight","Fortaleza de Hohensalzburg",["cultural","foto","aventura"],"Una de las mayores fortalezas medievales de Europa, sobre la ciudad. Sube en el funicular desde la Festungsgasse o a pie (20 minutos). Abre todos los días.","Hohensalzburg Fortress","Festung Hohensalzburg, Salzburg",{"kind":"palacio"}),
 ("sight","Casa natal de Mozart",["cultural"],"El piso amarillo de la Getreidegasse donde nació Mozart en 1756: su violín de niño, cartas y retratos. Abre todos los días.","Mozart birthplace","Mozarts Geburtshaus, Getreidegasse 9, Salzburg",{"kind":"museo"}),
 ("sight","Casa de Mozart (Mozart-Wohnhaus)",["cultural"],"La casa de la plaza Makartplatz donde vivió la familia Mozart desde 1773, con instrumentos de época.","Mozart residence","Mozart-Wohnhaus, Makartplatz 8, Salzburg",{"kind":"museo"}),
 ("sight","Catedral de Salzburgo",["cultural","foto"],"Barroco temprano con la gran cúpula y la pila donde bautizaron a Mozart.","Salzburg Cathedral","Salzburger Dom, Salzburg",{"kind":"iglesia"}),
 ("sight","DomQuartier",["cultural"],"Un recorrido único por la Residencia de los arzobispos, los balcones de la catedral, su museo y la galería de San Pedro. Cierra los martes, salvo en julio, agosto y de diciembre al 6 de enero.","DomQuartier Residenz Salzburg","DomQuartier, Residenzplatz 1, Salzburg",{"kind":"palacio"}),
 ("sight","Jardines de Mirabell",["romantico","foto","relax"],"Parterres de flores, estatuas y la fuente de Pegaso con la fortaleza al fondo; aquí se rodó «Do-Re-Mi» de Sonrisas y lágrimas. Gratis.","Mirabell Gardens","Mirabellgarten, Salzburg",{"kind":"parque"}),
 ("sight","Getreidegasse",["compras","foto"],"La calle estrecha de tiendas con letreros de hierro forjado (hasta el McDonald's lo tiene), unida por pasajes a patios interiores.","Getreidegasse signs","Getreidegasse, Salzburg",{"kind":"barrio"}),
 ("sight","Cementerio de San Pedro",["cultural","romantico","foto"],"Tumbas con rejas de hierro al pie del Mönchsberg y las catacumbas excavadas en la roca.","St Peter's Cemetery Salzburg","Petersfriedhof, Salzburg",{"kind":"monumento"}),
 ("sight","Museo der Moderne Mönchsberg",["cultural","foto"],"Arte moderno en lo alto del Mönchsberg (se sube en el ascensor de la Gstättengasse), con terraza sobre los tejados. Cierra los lunes.","Museum der Moderne Monchsberg view","Museum der Moderne Mönchsberg, Salzburg",{"kind":"museo"}),
 ("sight","Palacio de Hellbrunn y juegos de agua",["cultural","aventura","foto"],"El palacio de recreo de un arzobispo bromista: chorros de agua escondidos que te mojan durante la visita guiada. A 20 minutos en bus. Los juegos de agua, de abril a principios de noviembre.","Hellbrunn trick fountains","Schloss Hellbrunn, Salzburg",{"kind":"palacio"}),
 ("sight","Mercado de Navidad de Salzburgo",["romantico","gastro","compras"],"Las casetas del Christkindlmarkt entre la catedral y la Residencia, con vino caliente y villancicos. En 2026, del 19 de noviembre al 1 de enero.","Salzburg Christmas market","Domplatz, Salzburg",{"kind":"plaza"}),
 ("sight","Excursión a Hallstatt",["foto","romantico","relax"],"El pueblo junto al lago entre montañas del Salzkammergut, a unas dos horas en bus y tren. Ve temprano: se llena de excursiones.","Hallstatt","Marktplatz, Hallstatt",{}),
 ("comida","Bärenwirt",["gastro","cultural"],"Gasthaus tradicional desde 1663: escalope empanado, asado de cerdo y platos de la cocina de Salzburgo.","Wiener Schnitzel","Bärenwirt, Müllner Hauptstraße 8, Salzburg",{}),
 ("comida","Balkan Grill",["gastro"],"La caseta de un pasaje de la Getreidegasse que vende desde los años 50 la «Bosna», salchicha picante en pan, con cola siempre.","Bosna sausage","Balkan Grill, Getreidegasse 33, Salzburg",{}),
 ("cena","St. Peter Stiftskulinarium",["gastro","romantico","cultural"],"El restaurante del monasterio de San Pedro, que presume de servir desde el año 803: salones barrocos y cena-concierto de Mozart.","Mozart dinner concert","St. Peter Stiftskulinarium, Sankt-Peter-Bezirk 1, Salzburg",{"lux":True}),
 ("copas","Augustiner Bräu Mülln",["gastro","fiesta"],"La cervecería de los monjes agustinos: tú mismo coges la jarra de piedra, la lavas y la llenas del barril; comida de los puestos del pasillo. Abre por la tarde (entre semana, desde las 15:00).","Augustiner Brau Mulln","Augustiner Bräu Kloster Mülln, Salzburg",{}),
 ("atardecer","Mirador del Mönchsberg",["romantico","foto","relax"],"Los caminos por lo alto del Mönchsberg: las cúpulas, la fortaleza y el río con la última luz.","Salzburg skyline sunset","Mönchsberg, Salzburg",{"kind":"mirador"}),
 ("atardecer","Pasarela Makartsteg",["romantico","foto"],"El puente peatonal de los candados sobre el Salzach, con el casco antiguo y la fortaleza al otro lado.","Makartsteg Salzburg","Makartsteg, Salzburg",{"kind":"puente"}),
 ("sight","Kapuzinerberg",["aventura","foto","romantico"],"Escaleras desde la Linzergasse hasta el convento de los capuchinos y el mirador de la otra orilla, con la fortaleza enfrente.","Kapuzinerberg view","Kapuzinerberg, Salzburg",{"kind":"mirador"}),
]

CENTER = {"brujas": (51.2093, 3.2247), "salzburgo": (47.8007, 13.0450)}
TITLE = "Brujas y Salzburgo"
PATCHES = []
EXTRA_JS = r'''Object.assign(KEYCC,{brujas:"BE",salzburgo:"AT"});
Object.assign(FARES,{brujas:"billete De Lijn (app o máquina; más caro al conductor)",salzburgo:"billete de bus urbano (Salzburg Verkehr), en máquina o app"});
Object.assign(CURR,{brujas:{eur:1,mult:1.1},salzburgo:{eur:1,mult:1.1}});
Object.assign(ALIAS,{brujas:"brujas",brugge:"brujas",bruges:"brujas",salzburgo:"salzburgo",salzburg:"salzburgo"});
Object.assign(AUXQ,{brujas:"Bruges",salzburgo:"Salzburg"});
if(!DESTINOS.some(d=>d.n==="Brujas"))DESTINOS.push({n:"Brujas",c:"Bélgica",fl:"🇧🇪",key:"brujas"});
if(!DESTINOS.some(d=>d.n==="Salzburgo"))DESTINOS.push({n:"Salzburgo",c:"Austria",fl:"🇦🇹",key:"salzburgo"});
Object.assign(TRANSIT,{
  brujas:"El casco medieval es pequeño y se recorre andando en 20 minutos de punta a punta. Del tren al centro, bus De Lijn o 20 minutos a pie. Para Damme, alquila una bici. A Gante, tren cada pocos minutos.",
  salzburgo:"El casco antiguo, a los dos lados del río, se hace andando. A la fortaleza, funicular; al Mönchsberg, ascensor. A Hellbrunn, bus 25. A Hallstatt, bus 150 hasta Bad Ischl y enlace, o excursión organizada.",
});
SEASON.push([/molino sint-janshuis/i,[4,5,6,7,8,9,10],"de abril a principios de noviembre (en invierno, solo el segundo domingo de cada mes)"],
  [/hellbrunn/i,[4,5,6,7,8,9,10],"los juegos de agua, de abril a principios de noviembre"],
  [/mercado de navidad de salzburgo/i,[12],"en diciembre (en 2026, del 19 de noviembre al 1 de enero)"]);
CLOSED.push([/hospital de san juan \(memling\)/i,1,"los lunes"],[/^domquartier$/i,2,"los martes (salvo en julio, agosto y de diciembre al 6 de enero)"],[/museo der moderne/i,1,"los lunes"]);
HOURS.unshift([/hospital de san juan \(memling\)/i,"09:30","17:00"],[/iglesia de nuestra se[nñ]ora de brujas/i,"09:30","17:00"],[/^domquartier$/i,"10:00","17:00"],[/museo der moderne/i,"10:00","18:00"],[/augustiner br[aä]u/i,"15:00","23:00"]);
BOOK.push([/^zet'joe$/i,"2-3 semanas",""],[/belfort de brujas/i,"unos días en temporada alta","Hay franjas horarias y cupo arriba."],[/st\. peter stiftskulinarium/i,"unos días","Para la cena-concierto de Mozart, reserva."]);
DURX.push([/belfort de brujas/i,60],[/museo groeninge/i,90],[/hospital de san juan \(memling\)/i,75],[/paseo en barco por los canales de brujas/i,40],[/cervecer[ií]a de halve maan/i,60],
  [/hohensalzburg/i,150],[/casa natal de mozart/i,60],[/^domquartier$/i,120],[/hellbrunn/i,120],[/mercado de navidad de salzburgo/i,90]);
HILLHOW.push([/hohensalzburg/i,"Funicular (FestungsBahn) desde la Festungsgasse, junto a la plaza del Capítulo: un minuto. A pie, 20 minutos de cuesta."],
  [/mirador del m[oö]nchsberg|museo der moderne/i,"Ascensor del Mönchsberg desde la Gstättengasse; o a pie desde la fortaleza por los caminos de arriba."],
  [/kapuzinerberg/i,"Escaleras desde la Linzergasse (junto al número 14): unos 15 minutos de subida."]);
Object.assign(VENUEX,{
  "Belfort de Brujas":{busy:"Al abrir o en la última hora; a media mañana se forma cola en la escalera.",bring:"Piernas: son 366 escalones estrechos, sin ascensor.",price:"Entrada de pago",tip:"Si suenan las campanas mientras subes, merece la pena parar a escucharlas."},
  "Fortaleza de Hohensalzburg":{busy:"A primera hora: a media mañana llegan los grupos en el funicular.",bring:"Algo de abrigo: arriba sopla.",price:"Entrada de pago (con o sin funicular)",tip:"Bajar a pie por el camino del Mönchsberg es un paseo precioso."},
});
Object.assign(INFO_MAS.best,{brujas:["Abr – Jun · Sep · Navidad","12° – 22°"],salzburgo:["May – Sep · Adviento","14° – 24°"]});
Object.assign(GUIDE_REV,{brujas:"nov. 2026",salzburgo:"nov. 2026"});
'''
