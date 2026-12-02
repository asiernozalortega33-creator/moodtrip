# Lote 14: Bolonia, Verona y Palermo (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["bolonia"] = [
 ("desayuno","Caffè Terzi",["gastro"],"El café de especialidad de Bolonia, tostado por ellos: un espresso o un cappuccino en la barra, a la italiana.","Italian espresso bar","Caffè Terzi, Via Guglielmo Oberdan 10, Bologna",{}),
 ("sight","Piazza Maggiore y Fuente de Neptuno",["foto","cultural"],"La plaza mayor de Bolonia entre San Petronio, el Palazzo d'Accursio y el Palazzo del Podestà, con el Neptuno de Giambologna al lado. Busca el «teléfono» de susurros bajo el arco del Podestà.","Piazza Maggiore Bologna","Piazza Maggiore, Bologna",{"kind":"plaza"}),
 ("sight","Basílica de San Petronio",["cultural"],"La enorme iglesia gótica de fachada sin terminar, con una de las meridianas más largas del mundo dibujada en el suelo. La terraza panorámica está cerrada para siempre tras las obras.","San Petronio Bologna","Basilica di San Petronio, Bologna",{"kind":"iglesia"}),
 ("sight","Torre del Reloj de Bolonia",["foto","aventura"],"La terraza de la torre del Palazzo d'Accursio, sobre la Piazza Maggiore: la vista alta de los tejados ahora que la torre Asinelli está cerrada.","Bologna rooftops view","Torre dell'Orologio, Piazzetta Giorgio Guazzaloca, Bologna",{"kind":"mirador"}),
 ("sight","Las Dos Torres",["foto","cultural"],"Las torres Asinelli y Garisenda, inclinadas, símbolo de la ciudad. La Asinelli está cerrada a la subida desde 2023 por las obras de la Garisenda (se habla de reabrir hacia 2028): se ven desde fuera.","Two Towers Bologna","Torre degli Asinelli, Bologna",{"kind":"monumento"}),
 ("sight","Archiginnasio y Teatro Anatómico",["cultural","foto"],"La antigua sede de la universidad, con el patio cubierto de escudos de estudiantes y el teatro anatómico de madera. Para entrar al teatro hay que reservar; los domingos cierra.","Teatro Anatomico Bologna","Archiginnasio, Bologna",{"kind":"palacio"}),
 ("sight","Quadrilatero",["gastro","compras","foto"],"Las callejuelas medievales de tiendas de comida junto a la Piazza Maggiore: pasta fresca, mortadela, quesos y puestos de fruta.","Quadrilatero Bologna market","Via Pescherie Vecchie, Bologna",{"kind":"barrio"}),
 ("sight","Santo Stefano (las Siete Iglesias)",["cultural","romantico"],"Un conjunto de iglesias encajadas unas en otras desde el siglo V, frente a una plaza triangular muy bonita.","Santo Stefano Bologna","Basilica di Santo Stefano, Bologna",{"kind":"iglesia"}),
 ("sight","Santuario de San Luca",["aventura","foto","cultural"],"El santuario sobre la colina al que se llega por el pórtico más largo del mundo (unos 3,8 km y 666 arcos), Patrimonio de la Humanidad. También hay trenecito turístico.","San Luca portico","Santuario della Madonna di San Luca, Bologna",{"kind":"mirador"}),
 ("sight","Pinacoteca Nacional de Bolonia",["cultural"],"La pintura boloñesa y la «Santa Cecilia» de Rafael. Cierra los lunes.","Pinacoteca Nazionale Bologna","Pinacoteca Nazionale di Bologna",{"kind":"museo"}),
 ("sight","Finestrella de via Piella",["foto","romantico"],"Una ventanita en una pared que se abre sobre un canal escondido entre casas: la «pequeña Venecia» de Bolonia.","Finestrella via Piella","Finestrella sul canale, Via Piella, Bologna",{"kind":"monumento"}),
 ("sight","Excursión a Módena",["gastro","cultural"],"A unos 25 minutos en tren: la catedral románica y la torre Ghirlandina (Patrimonio de la Humanidad), el mercado Albinelli y el vinagre balsámico.","Modena Cathedral","Duomo di Modena",{}),
 ("sight","Excursión a Rávena",["cultural","foto"],"A poco más de una hora en tren: los mosaicos bizantinos dorados de San Vitale y el mausoleo de Gala Placidia.","Ravenna mosaics","Basilica di San Vitale, Ravenna",{}),
 ("comida","Trattoria Anna Maria",["gastro","cultural"],"Trattoria de 1985 de pasta estirada a mano: tortellini en caldo y tagliatelle al ragú, con fotos de cantantes en las paredes.","tortellini in brodo","Trattoria Anna Maria, Via delle Belle Arti 17, Bologna",{}),
 ("comida","Sfoglia Rina",["gastro"],"Las «sfogline» hacen la pasta a la vista: tortelloni, lasaña y tagliatelle. No reservan: suele haber cola.","fresh pasta","Sfoglia Rina, Via Castiglione 5, Bologna",{}),
 ("comida","Mercato di Mezzo",["gastro","fiesta"],"Mercado cubierto del Quadrilatero con barras de comida boloñesa: tablas de mortadela, piadina y vino.","mortadella","Mercato di Mezzo, Bologna",{"kind":"mercado"}),
 ("cena","Osteria dell'Orsa",["gastro","fiesta"],"Osteria de estudiantes, con mesas corridas y precios bajos: tagliatelle al ragú y crescentine.","tagliatelle ragu","Osteria dell'Orsa, Via Mentana 1, Bologna",{}),
 ("atardecer","San Michele in Bosco",["romantico","foto","relax"],"La explanada del antiguo monasterio en la colina al sur del centro: Bolonia entera, con sus torres, a tus pies.","Bologna view San Michele in Bosco","San Michele in Bosco, Bologna",{"kind":"mirador"}),
 ("copas","Via del Pratello",["fiesta"],"La calle de los bares y osterie baratas donde salen los estudiantes, con gente en la calle hasta tarde.","Bologna nightlife street","Via del Pratello, Bologna",{"kind":"barrio"}),
]
C["verona"] = [
 ("desayuno","Pasticceria Flego",["gastro"],"Pastelería del Corso Porta Borsari: cappuccino y bollería, y en Navidad el pandoro, que es de Verona.","pandoro","Pasticceria Flego, Corso Porta Borsari 9, Verona",{}),
 ("sight","Arena de Verona",["cultural","foto"],"El anfiteatro romano del siglo I, uno de los mejor conservados, en la plaza Bra. En verano es el escenario del festival de ópera (en 2027, del 11 de junio al 11 de septiembre: Aida, La Traviata...), con funciones por la noche; de día se visita por dentro.","Arena di Verona","Arena di Verona",{"kind":"ruinas"}),
 ("sight","Casa de Julieta",["romantico","foto"],"El patio con el balcón y la estatua de bronce de Julieta. Por dentro, casa-museo. Cierra los lunes.","Juliet's balcony Verona","Casa di Giulietta, Verona",{"kind":"museo"}),
 ("sight","Piazza delle Erbe",["foto","gastro","compras"],"La antigua plaza del foro romano, con puestos, palacios con frescos y la fuente de Madonna Verona.","Piazza delle Erbe","Piazza delle Erbe, Verona",{"kind":"plaza"}),
 ("sight","Torre dei Lamberti",["foto","aventura"],"La torre de 84 metros junto a la Piazza delle Erbe: ascensor casi hasta arriba y los tejados de Verona dentro del meandro del Adigio.","Torre dei Lamberti view","Torre dei Lamberti, Verona",{"kind":"mirador"}),
 ("sight","Piazza dei Signori",["cultural","foto"],"La plaza de los palacios de los Scaligeri, con la estatua de Dante, y al lado las tumbas góticas de los Scaligeri.","Piazza dei Signori Verona","Piazza dei Signori, Verona",{"kind":"plaza"}),
 ("sight","Castelvecchio",["cultural","foto"],"El castillo de los Scaligeri con su puente almenado sobre el Adigio; dentro, el museo de arte remodelado por Carlo Scarpa. Cierra los lunes.","Castelvecchio Verona","Castelvecchio, Verona",{"kind":"museo"}),
 ("sight","Ponte Pietra",["foto","romantico"],"El puente romano de piedra y ladrillo, reconstruido tras la guerra con las piedras sacadas del río.","Ponte Pietra Verona","Ponte Pietra, Verona",{"kind":"puente"}),
 ("sight","Basílica de San Zeno",["cultural"],"Joya románica con puertas de bronce y el tríptico de Mantegna; según la leyenda, en su cripta se casaron Romeo y Julieta.","San Zeno Verona","Basilica di San Zeno Maggiore, Verona",{"kind":"iglesia"}),
 ("sight","Jardín Giusti",["relax","romantico","foto"],"Jardín renacentista en terrazas, con laberinto, cipreses y un mirador al final de la subida.","Giardino Giusti","Giardino Giusti, Verona",{"kind":"parque"}),
 ("sight","Excursión a Sirmione (lago de Garda)",["relax","romantico","foto"],"El castillo sobre el agua y las ruinas romanas de las Grutas de Catulo, en la punta de una península del lago, a unos 40 minutos.","Sirmione castle","Castello Scaligero, Sirmione",{}),
 ("comida","Osteria Sottoriva",["gastro","cultural"],"Osteria bajo los soportales de una calle junto al Adigio: platos veroneses sencillos (risotto, polenta, guisos) y vino de la zona.","Verona osteria","Osteria Sottoriva, Via Sottoriva 9, Verona",{}),
 ("cena","Antica Bottega del Vino",["gastro","romantico"],"Bodega histórica con miles de botellas: amarone, risotto al amarone y cocina véneta. Reserva.","amarone risotto","Bottega Vini, Vicolo Scudo di Francia, Verona",{}),
 ("atardecer","Castel San Pietro",["romantico","foto"],"La colina sobre el Ponte Pietra (se sube en funicular o por escaleras): el mejor atardecer de Verona, con los tejados y el río.","Verona view Castel San Pietro","Castel San Pietro, Verona",{"kind":"mirador"}),
]
C["palermo"] = [
 ("desayuno","Pasticceria Cappello",["gastro"],"La pastelería de la tarta «setteveli» (siete capas de chocolate), con cannoli y granizado.","setteveli cake","Pasticceria Cappello, Via Colonna Rotta 68, Palermo",{}),
 ("desayuno","I Segreti del Chiostro",["gastro","cultural"],"Dulces de las antiguas recetas de los conventos, en el claustro del monasterio de Santa Caterina: cannoli rellenos al momento.","cannoli","I segreti del chiostro, Piazza Bellini, Palermo",{}),
 ("sight","Capilla Palatina y Palacio de los Normandos",["cultural","foto"],"Los mosaicos dorados árabe-normandos de la capilla del palacio real. Los domingos y festivos solo abre por la mañana, con un hueco por la misa.","Cappella Palatina mosaics","Palazzo dei Normanni, Palermo",{"kind":"palacio"}),
 ("sight","Catedral de Palermo",["cultural","foto"],"La catedral de todos los estilos (normando, gótico, barroco), con las tumbas reales y el paseo por los tejados.","Palermo Cathedral","Cattedrale di Palermo",{"kind":"iglesia"}),
 ("sight","Quattro Canti y Fontana Pretoria",["foto","cultural"],"El cruce barroco de las cuatro esquinas y, al lado, la fuente de las estatuas desnudas que los palermitanos llamaban «de la vergüenza».","Quattro Canti Palermo","Quattro Canti, Palermo",{"kind":"plaza"}),
 ("sight","La Martorana y San Cataldo",["cultural"],"Dos iglesias juntas en la Piazza Bellini: mosaicos bizantinos en una y cúpulas rojas árabes en la otra.","La Martorana Palermo","Chiesa di Santa Maria dell'Ammiraglio, Palermo",{"kind":"iglesia"}),
 ("sight","Teatro Massimo",["cultural","romantico"],"El teatro de ópera más grande de Italia, el de la escalinata de «El Padrino III». Visitas guiadas cada día: mira los horarios en su web.","Teatro Massimo Palermo","Teatro Massimo, Palermo",{"kind":"palacio"}),
 ("sight","Mercado de Ballarò",["gastro","foto","cultural"],"El mercado árabe más vivo de la ciudad: gritos de los vendedores (la «abbanniata»), pescado, verdura y comida callejera. Ve por la mañana.","Ballaro market","Ballarò, Palermo",{"kind":"mercado"}),
 ("sight","Mercado del Capo",["gastro","foto"],"Otro de los mercados históricos, detrás del Teatro Massimo, menos turístico que Ballarò.","Mercato del Capo","Mercato del Capo, Palermo",{"kind":"mercado"}),
 ("sight","Catacumbas de los Capuchinos",["cultural","aventura"],"Pasillos con miles de cuerpos momificados y vestidos, de los siglos XVI al XX. Impresiona: no es para todo el mundo. Horario de mañana y tarde: confírmalo antes de ir.","Capuchin catacombs Palermo","Catacombe dei Cappuccini, Palermo",{"kind":"museo"}),
 ("sight","Palacio de la Zisa",["cultural"],"El palacio de recreo árabe-normando del siglo XII, con su sala de la fuente y un museo de arte islámico.","La Zisa Palermo","Castello della Zisa, Palermo",{"kind":"palacio"}),
 ("sight","Jardín Botánico de Palermo",["relax"],"Ficus gigantes, papiros y plantas tropicales en uno de los jardines botánicos más antiguos de Italia.","Orto Botanico Palermo","Orto botanico di Palermo",{"kind":"parque"}),
 ("sight","Playa de Mondello",["relax","foto"],"La playa de arena blanca y agua turquesa de los palermitanos, entre dos montes, a media hora en bus. En verano, llena.","Mondello beach","Mondello, Palermo",{"kind":"playa"}),
 ("sight","Excursión a Monreale",["cultural","foto"],"La catedral de los mosaicos dorados, con el Cristo Pantocrátor enorme y un claustro de columnas labradas, a 30 minutos en bus.","Monreale Cathedral mosaics","Duomo di Monreale",{}),
 ("sight","Excursión a Cefalù",["relax","foto","cultural"],"El pueblo de pescadores bajo la roca, con su catedral normanda y una playa junto al casco viejo, a una hora en tren.","Cefalu","Duomo di Cefalù",{}),
 ("comida","Antica Focacceria San Francesco",["gastro","cultural"],"La focaccería de 1834 frente a la iglesia de San Francisco: pane con la milza (bazo), panelle y arancine.","pane con la milza","Antica Focacceria San Francesco, Via Alessandro Paternostro 58, Palermo",{}),
 ("comida","Ke Palle",["gastro"],"Arancine (bolas de arroz fritas) de mil sabores en la Via Maqueda: la de ragú es la clásica.","arancine","Ke Palle, Via Maqueda 270, Palermo",{}),
 ("atardecer","Monte Pellegrino",["foto","romantico","aventura"],"El promontorio sobre la ciudad y el santuario de Santa Rosalía, la patrona: Palermo y la Conca d'Oro desde arriba. Bus o coche.","Monte Pellegrino view","Santuario di Santa Rosalia, Palermo",{"kind":"mirador"}),
]

CENTER = {"bolonia": (44.4949, 11.3426), "verona": (45.4384, 10.9916), "palermo": (38.1157, 13.3615)}
TITLE = "Bolonia, Verona y Palermo"
PATCHES = []
EXTRA_JS = r'''Object.assign(KEYCC,{bolonia:"IT",verona:"IT",palermo:"IT"});
Object.assign(FARES,{bolonia:"billete TPER de bus (también con tarjeta contactless a bordo)",verona:"billete ATV de bus urbano",palermo:"billete AMAT de bus urbano"});
Object.assign(CURR,{bolonia:{eur:1,mult:.95},verona:{eur:1,mult:1},palermo:{eur:1,mult:.8}});
Object.assign(ALIAS,{bolonia:"bolonia",bologna:"bolonia",verona:"verona",palermo:"palermo"});
Object.assign(AUXQ,{bolonia:"Bologna",verona:"Verona",palermo:"Palermo"});
if(!DESTINOS.some(d=>d.n==="Bolonia"))DESTINOS.push({n:"Bolonia",c:"Italia",fl:"🇮🇹",key:"bolonia"});
if(!DESTINOS.some(d=>d.n==="Verona"))DESTINOS.push({n:"Verona",c:"Italia",fl:"🇮🇹",key:"verona"});
if(!DESTINOS.some(d=>d.n==="Palermo"))DESTINOS.push({n:"Palermo",c:"Italia",fl:"🇮🇹",key:"palermo"});
Object.assign(TRANSIT,{
  bolonia:"El centro se recorre andando bajo los soportales (casi 40 km de pórticos: no te mojas). Bus TPER para San Luca o la estación. A Módena y Rávena, tren regional desde Bologna Centrale.",
  verona:"El casco antiguo, dentro del meandro del Adigio, se hace andando. Bus urbano desde la estación de Porta Nuova hasta la plaza Bra. Al lago de Garda (Sirmione), tren a Desenzano o Peschiera y bus.",
  palermo:"El centro histórico se recorre andando por la Via Maqueda (peatonal) y el Corso Vittorio Emanuele. Bus AMAT a Monreale, Mondello y Monte Pellegrino. A Cefalù, tren regional.",
});
CLOSED.push([/pinacoteca nacional de bolonia/i,1,"los lunes"],[/archiginnasio/i,0,"los domingos"],[/casa de julieta/i,1,"los lunes"],[/^castelvecchio$/i,1,"los lunes"]);
HOURS.unshift([/pinacoteca nacional de bolonia/i,"09:00","19:00"],[/bas[ií]lica de san petronio/i,"10:00","17:30"],[/casa de julieta/i,"09:00","19:00"],[/^castelvecchio$/i,"10:00","18:00"],[/catacumbas de los capuchinos/i,"09:00","17:30"]);
BOOK.push([/archiginnasio/i,"unos días","El Teatro Anatómico solo se ve con entrada reservada (visita guiada o audioguía)."],
  [/antica bottega del vino/i,"unos días",""],[/capilla palatina/i,"opcional","Hay cola los fines de semana: entrada online."]);
DURX.push([/santuario de san luca/i,180],[/archiginnasio/i,60],[/pinacoteca nacional de bolonia/i,90],[/^arena de verona$/i,60],[/^castelvecchio$/i,90],
  [/capilla palatina/i,90],[/catacumbas de los capuchinos/i,45],[/playa de mondello/i,180],[/teatro massimo/i,45]);
HILLHOW.push([/santuario de san luca/i,"A pie por el pórtico desde la Porta Saragozza: unos 3,8 km, la última parte en cuesta (unos 45 minutos de subida); o trenecito turístico desde la Piazza Maggiore."],
  [/san michele in bosco/i,"Unos 15 minutos de cuesta a pie desde la Porta San Mamolo o la Via Codivilla."],
  [/castel san pietro/i,"Funicular desde la Via Fontanelle, junto al Ponte Pietra, o unos 10 minutos de escaleras."],
  [/monte pellegrino/i,"Bus AMAT 812 desde el centro hasta el santuario, o coche: la carretera sube en curvas."]);
Object.assign(VENUEX,{
  "Capilla Palatina y Palacio de los Normandos":{busy:"A primera hora de un día laborable; los domingos solo por la mañana y con misa en medio.",bring:"Hombros y rodillas tapados.",price:"Entrada de pago (incluye los Apartamentos Reales)",tip:"Mira el techo de madera de muqarnas, pintado por artistas árabes."},
  "Casa de Julieta":{busy:"A primera hora: a media mañana el patio está lleno.",bring:"Paciencia para la foto del balcón.",price:"Gratis el patio; de pago la casa-museo",tip:"Las cartas a Julieta se dejan en el buzón del patio; hay voluntarias que las contestan."},
});
Object.assign(INFO_MAS.best,{bolonia:["Abr – Jun · Sep – Oct","15° – 27°"],verona:["May – Sep (ópera en la Arena)","17° – 29°"],palermo:["Abr – Jun · Sep – Oct","19° – 28°"]});
Object.assign(GUIDE_REV,{bolonia:"nov. 2026",verona:"nov. 2026",palermo:"nov. 2026"});
'''
