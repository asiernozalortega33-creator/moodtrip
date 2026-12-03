// MoodTrip · guías hechas a mano añadidas después (Barcelona, Granada, Valencia, Málaga, Bilbao, Nápoles, Tokio); rellenan las tablas del motor
// (archivo de la app: scripts clásicos que comparten el ámbito global, en el orden de index.html)
/* ============ GUÍAS HECHAS A MANO: Barcelona y Granada (coordenadas comprobadas con OpenStreetMap) ============ */
DB.barcelona=[
  {cat:"desayuno",nm:"Granja M. Viader",m:["gastro","cultural"],d:"La granja de 1870 donde se inventó el Cacaolat: suizo (chocolate con nata) y melindros, en el Raval.",q:"hot chocolate churros Spain"},
  {cat:"desayuno",nm:"Granja La Pallaresa",m:["gastro","romantico"],d:"Churros con chocolate espeso en la calle Petritxol, como se ha hecho toda la vida.",q:"churros chocolate"},
  {cat:"desayuno",nm:"Federal Café (Sant Antoni)",m:["relax","gastro"],d:"Brunch tranquilo con terraza en la azotea, a dos calles del mercado de Sant Antoni.",q:"brunch avocado toast"},
  {cat:"desayuno",nm:"Forn Baluard (Barceloneta)",m:["gastro"],d:"El mejor pan de la Barceloneta: café y una pieza recién hecha antes de la playa.",q:"bakery bread croissant"},
  {cat:"desayuno",nm:"Café de l'Òpera",m:["cultural","romantico"],d:"Café modernista de 1929 en plena Rambla, frente al Liceu. Para desayunar con historia.",q:"Café de l'Òpera Barcelona"},
  {cat:"sight",nm:"Sagrada Família",m:["cultural","foto"],d:"La obra de Gaudí que lleva más de un siglo en obras. Por dentro, la luz de las vidrieras es lo que más impresiona.",q:"Sagrada Família"},
  {cat:"sight",nm:"Barri Gòtic y Catedral",m:["cultural","foto","romantico"],d:"Callejuelas medievales alrededor de la Catedral: Plaça del Rei, el puente de Bisbe y el antiguo barrio judío (el Call).",q:"Gothic Quarter, Barcelona"},
  {cat:"sight",nm:"Park Güell",m:["cultural","foto","relax"],d:"El parque de Gaudí con la escalinata del dragón y el banco de trencadís. La zona monumental va con entrada y hora.",q:"Park Güell"},
  {cat:"sight",nm:"Casa Batlló",m:["cultural","foto"],d:"La casa de los huesos y las escamas en Passeig de Gràcia. La azotea con las chimeneas es lo mejor.",q:"Casa Batlló"},
  {cat:"sight",nm:"La Pedrera (Casa Milà)",m:["cultural","foto"],d:"El edificio ondulado de Gaudí; sube a la azotea de los guerreros de piedra.",q:"Casa Milà"},
  {cat:"sight",nm:"El Born y Santa Maria del Mar",m:["cultural","romantico"],d:"La catedral del mar, gótico catalán puro, y alrededor las calles del Born: tiendas pequeñas y el Passeig del Born.",q:"Santa Maria del Mar, Barcelona"},
  {cat:"sight",nm:"Museu Picasso",m:["cultural"],d:"Cinco palacios medievales del Born con la obra de juventud de Picasso. Cierra los lunes.",q:"Museu Picasso"},
  {cat:"sight",nm:"Palau de la Música Catalana",m:["cultural","foto"],d:"Sala modernista con una claraboya de vidrio que parece un sol. Se visita con guía o yendo a un concierto.",q:"Palau de la Música Catalana"},
  {cat:"sight",nm:"MNAC y escalinata de Montjuïc",m:["cultural","foto"],d:"El Palau Nacional con el mejor románico del mundo dentro; desde la escalinata, la ciudad entera a tus pies.",q:"Museu Nacional d'Art de Catalunya"},
  {cat:"sight",nm:"Fundació Joan Miró",m:["cultural"],d:"Museo luminoso en lo alto de Montjuïc con la obra de Miró y una terraza con esculturas.",q:"Fundació Joan Miró"},
  {cat:"sight",nm:"Castell de Montjuïc",m:["aventura","foto"],d:"Fortaleza en lo alto de la montaña con vistas al puerto. Sube en el teleférico desde el Parc de Montjuïc.",q:"Montjuïc Castle"},
  {cat:"sight",nm:"Parc de la Ciutadella",m:["relax","romantico"],d:"El parque del centro: la cascada monumental, el lago con barcas y gente tocando y patinando.",q:"Parc de la Ciutadella"},
  {cat:"sight",nm:"Playa de la Barceloneta",m:["relax","aventura"],d:"La playa del barrio marinero. Pasea por el Passeig Marítim hasta el Peix de Frank Gehry.",q:"Barceloneta Beach"},
  {cat:"sight",nm:"Recinte Modernista de Sant Pau",m:["cultural","foto"],d:"El antiguo hospital de Domènech i Montaner: pabellones de cerámica y jardines. Mucha menos gente que en Gaudí.",q:"Hospital de la Santa Creu i Sant Pau"},
  {cat:"sight",nm:"Barrio de Gràcia",m:["relax","romantico"],d:"Antiguo pueblo con plazas llenas de terrazas (Plaça del Sol, de la Virreina). Aquí se vive Barcelona de barrio.",q:"Gràcia, Barcelona"},
  {cat:"sight",nm:"El Raval y el MACBA",m:["cultural","foto"],d:"Barrio multicultural; frente al MACBA patinan los skaters. Al lado, el CCCB.",q:"Museu d'Art Contemporani de Barcelona"},
  {cat:"sight",nm:"Palau Güell",m:["cultural"],d:"La primera gran obra de Gaudí, junto a la Rambla, con una azotea de chimeneas de colores. Cierra los lunes.",q:"Palau Güell"},
  {cat:"sight",nm:"CosmoCaixa",m:["cultural","aventura"],d:"El museo de la ciencia: un bosque amazónico de verdad dentro del edificio. Perfecto con niños.",q:"CosmoCaixa Barcelona"},
  {cat:"sight",nm:"Tibidabo",m:["aventura","romantico"],d:"La montaña de Barcelona: parque de atracciones antiguo, templo y la mejor vista de la ciudad. Sube en el funicular.",q:"Tibidabo"},
  {cat:"sight",nm:"Excursión a Montserrat",m:["aventura","cultural"],d:"La montaña de agujas a una hora en tren (FGC desde Plaça Espanya + cremallera). Monasterio, la Moreneta y rutas a pie.",q:"Montserrat (mountain)"},
  {cat:"comida",nm:"Mercat de la Boqueria (barras)",m:["gastro","cultural"],d:"Come en las barras del fondo, donde van los de aquí (El Quim, Pinotxo). Lo de la entrada es para turistas. Cierra los domingos.",q:"La Boqueria"},
  {cat:"comida",nm:"Can Culleretes",m:["gastro","cultural"],d:"El restaurante más antiguo de Barcelona (1786): canelones y cocina catalana de siempre.",q:"Catalan cuisine cannelloni"},
  {cat:"comida",nm:"La Cova Fumada",m:["gastro"],d:"La bodega de la Barceloneta donde nació la bomba. Solo a mediodía, sin cartel y siempre llena.",q:"Bomba (tapas)"},
  {cat:"comida",nm:"Quimet & Quimet",m:["gastro"],d:"Montaditos de conserva de autor en una bodega de pie del Poble-sec, forrada de botellas.",q:"montaditos tapas Spain"},
  {cat:"comida",nm:"Mercat de Santa Caterina",m:["gastro","cultural"],d:"El mercado del tejado de colores en el Born; dentro, el restaurante Cuines con producto del mercado. Cierra los domingos.",q:"Santa Caterina Market"},
  {cat:"comida",nm:"Cervecería Catalana",m:["gastro"],d:"Tapas y montaditos de barra en pleno Eixample, a un paso de Passeig de Gràcia. Siempre hay cola: ve a las 13:30.",q:"tapas bar Spain"},
  {cat:"comida",nm:"La Bodegueta (Rambla de Catalunya)",m:["gastro","cultural"],d:"Bodega de 1940 bajando unos escalones: bocadillos, tapas y vermut entre barricas.",q:"vermouth tapas"},
  {cat:"cena",nm:"Bar Mut",m:["gastro","romantico"],d:"Bar de producto del Eixample con pizarra que cambia cada día. Pequeño y muy de barrio bien.",q:"Spanish tapas restaurant"},
  {cat:"comida",nm:"Bar del Pla",m:["gastro"],d:"Tapas catalanas con un toque moderno en el Born; el calamar y el pa amb tomàquet, imprescindibles.",q:"pa amb tomaquet"},
  {cat:"cena",nm:"Cal Pep",m:["gastro","romantico"],d:"Barra de producto del mar en el Born: siéntate y deja que te recomienden. Reserva o ve pronto.",q:"Spanish seafood tapas"},
  {cat:"cena",nm:"El Xampanyet",m:["gastro","fiesta"],d:"Taberna de azulejos con cava de la casa y anchoas, en la calle del Museu Picasso. Ambiente de los de antes.",q:"El Xampanyet"},
  {cat:"cena",nm:"Can Solé",m:["gastro","romantico"],d:"Arroces y paella de la Barceloneta desde 1903. Para una cena de mar como toca.",q:"Paella"},
  {cat:"cena",nm:"7 Portes",m:["gastro","romantico","cultural"],d:"Restaurante de 1836 bajo los porches de Pla de Palau: arroces y camareros de chaqueta blanca.",q:"7 Portes"},
  {cat:"cena",nm:"La Pepita (Gràcia)",m:["gastro"],d:"Tapas creativas en Gràcia; deja tu firma en la pared. Muy pedido: llega pronto.",q:"tapas restaurant Barcelona"},
  {cat:"cena",nm:"La Plata",m:["gastro"],d:"Bar diminuto del Gòtic de 1945 con solo cuatro platos: pescaíto, butifarra, ensalada y anchoas. Y vino de porrón.",q:"fried fish Spain"},
  {cat:"atardecer",nm:"Bunkers del Carmel",m:["romantico","foto"],d:"Antiguas baterías antiaéreas en el Turó de la Rovira: la vista de 360º más bonita de Barcelona. Lleva algo de beber y respeta a los vecinos.",q:"Turó de la Rovira"},
  {cat:"atardecer",nm:"Mirador del Alcalde (Montjuïc)",m:["romantico","relax"],d:"Mirador ajardinado de Montjuïc sobre el puerto, mucho más tranquilo que los bunkers.",q:"Montjuïc"},
  {cat:"atardecer",nm:"Azotea de Las Arenas",m:["relax","foto"],d:"La antigua plaza de toros convertida en centro comercial: su azotea circular es un mirador gratis sobre Plaça Espanya.",q:"Arenas de Barcelona"},
  {cat:"atardecer",nm:"Terraza 360° del Barceló Raval",m:["romantico","relax","fiesta"],d:"La azotea circular del hotel cilíndrico de la Rambla del Raval: tejados de Ciutat Vella y Montjuïc al fondo, con una copa. El atardecer sin subir ninguna montaña.",q:"Barceló Raval"},
  {cat:"copas",nm:"Paradiso (Born)",m:["fiesta","romantico"],d:"El bar escondido detrás de la nevera de una pastrami bar del Born. De los mejores cócteles del mundo: ve pronto.",q:"cocktail bar"},
  {cat:"copas",nm:"Bar Marsella",m:["fiesta","cultural"],d:"Absenta en el bar más antiguo de la ciudad (1820), con polvo de siglos en las botellas. Raval puro.",q:"Bar Marsella"},
  {cat:"copas",nm:"Boadas",m:["romantico","cultural"],d:"La coctelería de 1933 al inicio de la Rambla: camareros de chaqueta y daiquiris como los de La Habana.",q:"Boadas"},
  {cat:"copas",nm:"Plaça del Sol (Gràcia)",m:["fiesta","relax"],d:"La plaza de las terrazas de Gràcia: botellines y ambiente joven hasta medianoche.",q:"Plaça del Sol Barcelona"},
  {cat:"copas",nm:"Dry Martini",m:["romantico"],d:"Templo del martini en el Eixample, con más de un millón de martinis servidos y contados.",q:"Dry martini cocktail"},
  {cat:"copas",nm:"Two Schmucks",m:["fiesta"],d:"Coctelería informal del Raval, de las más premiadas del mundo, con música alta y buen rollo.",q:"cocktail bar interior"},
  {cat:"disco",nm:"Razzmatazz",m:["fiesta"],d:"Cinco salas en una antigua nave del Poblenou: indie, electrónica, pop. Un clásico de la noche barcelonesa.",q:"Razzmatazz"},
  {cat:"disco",nm:"Sala Apolo",m:["fiesta"],d:"Sala de baile de 1943 en el Paral·lel: conciertos y, de madrugada, sesiones de club (Nitsa).",q:"Sala Apolo"},
  {cat:"disco",nm:"Jamboree",m:["fiesta"],d:"En la Plaça Reial: jazz a primera hora y hip-hop y funk de madrugada.",q:"Jamboree (Barcelona)"},
  {cat:"disco",nm:"Opium Barcelona",m:["fiesta"],d:"Club frente a la playa del Port Olímpic, con terraza y DJs internacionales. Ve arreglado.",q:"nightclub beach"},
  {cat:"disco",nm:"Marula Café",m:["fiesta"],d:"Funk, soul y música negra en un local pequeño del Gòtic. Para bailar sin pose.",q:"Marula Café"}
];
DB.granada=[
  {cat:"desayuno",nm:"Café Fútbol",m:["gastro","cultural"],d:"Chocolate con churros en la Plaza de Mariana Pineda desde 1903. El desayuno granadino por excelencia.",q:"churros chocolate"},
  {cat:"desayuno",nm:"Cafetería Alhambra (Bib-Rambla)",m:["gastro"],d:"Churros y chocolate en la plaza de las floristas, a dos pasos de la Catedral.",q:"churros con chocolate"},
  {cat:"desayuno",nm:"Pastelería López-Mezquita",m:["gastro"],d:"Pasteles de toda la vida en Reyes Católicos: prueba el pionono o la tortita de Alhambra.",q:"pastry shop Spain"},
  {cat:"sight",nm:"Alhambra y Generalife",m:["cultural","romantico","foto"],d:"Los Palacios Nazaríes, la Alcazaba y los jardines del Generalife: medio día entero. La entrada fija la hora de los Palacios, no llegues tarde.",q:"Alhambra"},
  {cat:"sight",nm:"Albaicín",m:["cultural","romantico","foto"],d:"El barrio árabe de cuestas, cármenes y aljibes, frente a la Alhambra. Piérdete sin mapa de subida y baja por la Carrera del Darro.",q:"Albaicín"},
  {cat:"sight",nm:"Catedral y Capilla Real",m:["cultural"],d:"La Catedral renacentista y, al lado, la Capilla Real donde están enterrados los Reyes Católicos.",q:"Royal Chapel of Granada"},
  {cat:"sight",nm:"Carrera del Darro y Paseo de los Tristes",m:["romantico","foto"],d:"El paseo junto al río Darro bajo la Alhambra: puentes de piedra, iglesias y la vista de la torre de Comares.",q:"Carrera del Darro"},
  {cat:"sight",nm:"Sacromonte y sus cuevas",m:["cultural","aventura"],d:"El barrio de las cuevas encaladas, cuna de la zambra gitana. El Museo Cuevas del Sacromonte explica cómo se vivía.",q:"Sacromonte"},
  {cat:"sight",nm:"Monasterio de San Jerónimo",m:["cultural"],d:"Claustro renacentista con naranjos y una iglesia de retablo dorado, casi sin turistas.",q:"Monastery of San Jerónimo (Granada)"},
  {cat:"sight",nm:"Monasterio de la Cartuja",m:["cultural"],d:"La sacristía más barroca de España: una explosión de mármol y yeserías. Un poco a las afueras.",q:"Charterhouse of Granada"},
  {cat:"sight",nm:"El Bañuelo",m:["cultural"],d:"Baños árabes del siglo XI en la Carrera del Darro, con las bóvedas de estrellas intactas.",q:"El Bañuelo"},
  {cat:"sight",nm:"Corral del Carbón",m:["cultural"],d:"La única alhóndiga nazarí que se conserva: un patio del siglo XIV donde dormían los mercaderes.",q:"Corral del Carbón"},
  {cat:"sight",nm:"Realejo y sus murales",m:["cultural","foto"],d:"El antiguo barrio judío, con los grafitis de El Niño de las Pinturas en sus fachadas.",q:"Realejo-San Matías"},
  {cat:"sight",nm:"Parque de las Ciencias",m:["cultural","aventura"],d:"Museo de ciencia interactivo enorme, con planetario y mariposario. El plan perfecto con niños.",q:"Parque de las Ciencias"},
  {cat:"sight",nm:"Hammam Al Ándalus",m:["relax","romantico"],d:"Baños árabes con agua caliente, templada y fría bajo bóvedas de luz, a los pies de la Alhambra. Reserva turno.",q:"Arab bath hammam"},
  {cat:"comida",nm:"Bodegas Castañeda",m:["gastro","cultural"],d:"Barra de tapas de siempre junto a la Catedral: con cada bebida, una tapa gratis. Pide el calicasas.",q:"tapas bar Spain"},
  {cat:"comida",nm:"Bar Los Diamantes (Navas)",m:["gastro"],d:"Pescaíto frito en la calle Navas, la de las tapas. Se come de pie y se pide a gritos.",q:"Pescaíto frito"},
  {cat:"comida",nm:"Bar Poë",m:["gastro"],d:"Tapas del mundo (y gratis con la bebida) en un bar pequeño del centro. Siempre lleno de gente joven.",q:"tapas bar"},
  {cat:"comida",nm:"Taberna La Tana",m:["gastro","romantico"],d:"Bar de vinos del Realejo con tapas de jamón y quesos. El dueño te recomienda el vino.",q:"Spanish wine tapas"},
  {cat:"cena",nm:"Carmen de Aben Humeya",m:["romantico","gastro"],d:"Cena en un carmen del Albaicín con la Alhambra iluminada enfrente. Reserva mesa en la terraza.",q:"Alhambra night"},
  {cat:"cena",nm:"Chikito",m:["gastro","cultural"],d:"El restaurante donde Lorca tenía su tertulia del Rinconcillo. Cocina granadina: habas con jamón y remojón.",q:"Granada cuisine"},
  {cat:"cena",nm:"La Tabernilla del Darro",m:["gastro","romantico"],d:"Taberna pequeña en la Carrera del Darro: cocina casera y ambiente de barrio.",q:"Spanish tavern food"},
  {cat:"cena",nm:"El Trillo",m:["romantico","gastro"],d:"Restaurante en un carmen del Albaicín con jardín. Para una cena tranquila de dos.",q:"Albaicín carmen garden"},
  {cat:"atardecer",nm:"Mirador de San Nicolás",m:["romantico","foto"],d:"La postal de la Alhambra con Sierra Nevada detrás. Al atardecer se llena de gente y guitarras: llega con margen.",q:"Mirador de San Nicolás"},
  {cat:"atardecer",nm:"Mirador de San Cristóbal",m:["romantico","relax"],d:"Mirador en lo alto del Albaicín, menos concurrido, con la Alhambra y toda la ciudad.",q:"Albaicín view Alhambra"},
  {cat:"atardecer",nm:"Mirador de San Miguel Alto",m:["romantico","aventura"],d:"El punto más alto del Albaicín: sube andando por el Sacromonte. La vista más amplia de Granada.",q:"San Miguel Alto Granada"},
  {cat:"copas",nm:"Calle Elvira y sus teterías",m:["fiesta","relax"],d:"Teterías moriscas y bares bajo la Alhambra; la noche empieza aquí.",q:"tea house Granada"},
  {cat:"copas",nm:"Peña La Platería (flamenco)",m:["cultural","romantico"],d:"La peña flamenca más antigua de España, en el Albaicín: flamenco auténtico, nada de tablao para turistas.",q:"Flamenco"},
  {cat:"copas",nm:"Bohemia Jazz Café",m:["romantico"],d:"Bar de jazz lleno de pianos y fotos antiguas: copa tranquila con música en directo algunos días.",q:"jazz bar piano"},
  {cat:"disco",nm:"Granada 10",m:["fiesta"],d:"Discoteca dentro de un antiguo teatro con palcos, en pleno centro. La noche clásica de Granada.",q:"nightclub theatre"}
];
EXTRAS.barcelona=[
  {cat:"compras",nm:"Passeig de Gràcia",m:["compras"],d:"La gran avenida de tiendas, entre fachadas modernistas.",q:"Passeig de Gràcia"},
  {cat:"compras",nm:"Tiendas del Born",m:["compras","souvenir"],d:"Diseño local, ropa y artesanía en las calles de alrededor del Passeig del Born.",q:"El Born Barcelona"},
  {cat:"souvenir",nm:"Mercat dels Encants",m:["souvenir","compras"],d:"Mercado de pulgas bajo un techo de espejos, en Glòries. Lunes, miércoles, viernes y sábado.",q:"Els Encants Vells"},
  {cat:"foto",nm:"Puente del Bisbe",m:["foto"],d:"El puente neogótico del Barri Gòtic: la foto clásica de Barcelona.",q:"Carrer del Bisbe"},
  {cat:"foto",nm:"Arc de Triomf",m:["foto"],d:"El arco de ladrillo rojo al inicio del paseo que lleva a la Ciutadella.",q:"Arc de Triomf (Barcelona)"}
];
EXTRAS.granada=[
  {cat:"compras",nm:"Alcaicería",m:["compras","souvenir"],d:"El antiguo zoco árabe junto a la Catedral: lámparas, cerámica y taraceas.",q:"Alcaicería of Granada"},
  {cat:"souvenir",nm:"Cerámica de Fajalauza en el Albaicín",m:["souvenir"],d:"La cerámica azul y verde típica de Granada, en los talleres de la cuesta de San Gregorio.",q:"Fajalauza ceramics"},
  {cat:"foto",nm:"Puente de Cabrera y la Alhambra",m:["foto"],d:"Un puente de piedra sobre el Darro con la Alhambra encima: la foto romántica de Granada.",q:"Carrera del Darro bridge"}
];
Object.assign(COORDS,{"Granja M. Viader":[41.3829,2.1706],"Granja La Pallaresa":[41.383,2.1733],"Federal Café (Sant Antoni)":[41.3767,2.1617],"Forn Baluard (Barceloneta)":[41.3802,2.189],"Café de l'Òpera":[41.3808,2.1735],"Sagrada Família":[41.4036,2.1744],"Barri Gòtic y Catedral":[41.384,2.1763],"Park Güell":[41.4145,2.1527],"Casa Batlló":[41.3916,2.165],"La Pedrera (Casa Milà)":[41.3953,2.1619],"El Born y Santa Maria del Mar":[41.3838,2.182],"Museu Picasso":[41.3852,2.181],"Palau de la Música Catalana":[41.3875,2.1753],"MNAC y escalinata de Montjuïc":[41.3685,2.1533],"Fundació Joan Miró":[41.3685,2.1598],"Castell de Montjuïc":[41.3634,2.1662],"Parc de la Ciutadella":[41.3881,2.187],"Playa de la Barceloneta":[41.3784,2.1925],"Recinte Modernista de Sant Pau":[41.4115,2.1744],"Barrio de Gràcia":[41.4024,2.1567],"El Raval y el MACBA":[41.3833,2.1668],"Palau Güell":[41.3789,2.1742],"CosmoCaixa":[41.4131,2.1316],"Tibidabo":[41.4222,2.1188],"Excursión a Montserrat":[41.5933,1.8375],"Mercat de la Boqueria (barras)":[41.3817,2.1716],"Can Culleretes":[41.3815,2.1753],"La Cova Fumada":[41.3789,2.1896],"Quimet & Quimet":[41.3732,2.1647],"Mercat de Santa Caterina":[41.3862,2.1785],"Cervecería Catalana":[41.3924,2.1609],"La Bodegueta (Rambla de Catalunya)":[41.3935,2.1603],"Bar Mut":[41.3973,2.1613],"Bar del Pla":[41.3854,2.1797],"Cal Pep":[41.3836,2.1833],"El Xampanyet":[41.3846,2.1813],"Can Solé":[41.3799,2.189],"7 Portes":[41.3824,2.1839],"La Pepita (Gràcia)":[41.3983,2.1604],"La Plata":[41.3811,2.179],"Bunkers del Carmel":[41.4193,2.1619],"Mirador del Alcalde (Montjuïc)":[41.3666,2.1695],"Azotea de Las Arenas":[41.3764,2.1491],"Terraza 360° del Barceló Raval":[41.3791,2.1696],"Paradiso (Born)":[41.3847,2.1836],"Bar Marsella":[41.3781,2.1733],"Boadas":[41.3843,2.1709],"Plaça del Sol (Gràcia)":[41.401,2.1576],"Dry Martini":[41.3937,2.152],"Two Schmucks":[41.3819,2.167],"Razzmatazz":[41.3977,2.1914],"Sala Apolo":[41.3747,2.1695],"Jamboree":[41.3802,2.1753],"Opium Barcelona":[41.3853,2.1973],"Marula Café":[41.3811,2.1773],"Passeig de Gràcia":[41.3925,2.1649],"Tiendas del Born":[41.385,2.1815],"Mercat dels Encants":[41.4026,2.1864],"Puente del Bisbe":[41.3833,2.1765],"Arc de Triomf":[41.391,2.1806],"Café Fútbol":[37.172,-3.5976],"Cafetería Alhambra (Bib-Rambla)":[37.1748,-3.6],"Pastelería López-Mezquita":[37.1752,-3.598],"Alhambra y Generalife":[37.1761,-3.5881],"Albaicín":[37.1812,-3.5927],"Catedral y Capilla Real":[37.1762,-3.5993],"Carrera del Darro y Paseo de los Tristes":[37.1792,-3.5898],"Sacromonte y sus cuevas":[37.182,-3.582],"Monasterio de San Jerónimo":[37.1793,-3.6033],"Monasterio de la Cartuja":[37.1938,-3.5988],"El Bañuelo":[37.1785,-3.5916],"Corral del Carbón":[37.1745,-3.5979],"Realejo y sus murales":[37.1729,-3.5936],"Parque de las Ciencias":[37.1627,-3.6056],"Hammam Al Ándalus":[37.1774,-3.594],"Bodegas Castañeda":[37.1768,-3.5978],"Bar Los Diamantes (Navas)":[37.1738,-3.599],"Bar Poë":[37.17438,-3.60344],"Taberna La Tana":[37.1716,-3.5964],"Carmen de Aben Humeya":[37.1813,-3.5887],"Chikito":[37.1724,-3.5978],"La Tabernilla del Darro":[37.1787,-3.592],"El Trillo":[37.182,-3.5917],"Mirador de San Nicolás":[37.1811,-3.5927],"Mirador de San Cristóbal":[37.1851,-3.5952],"Mirador de San Miguel Alto":[37.1857,-3.5888],"Calle Elvira y sus teterías":[37.1782,-3.599],"Peña La Platería (flamenco)":[37.1812,-3.5911],"Bohemia Jazz Café":[37.17723,-3.60343],"Granada 10":[37.1771,-3.6006],"Alcaicería":[37.1755,-3.599],"Cerámica de Fajalauza en el Albaicín":[37.1797,-3.5965],"Puente de Cabrera y la Alhambra":[37.1795,-3.5907]});
Object.assign(FARES,{barcelona:"billete sencillo o T-casual",granada:"~1,40 € (bus urbano)"});
Object.assign(CURR,{barcelona:{eur:1,mult:1.05},granada:{eur:1,mult:.8}});
Object.assign(ALIAS,{barcelona:"barcelona",bcn:"barcelona",granada:"granada"});
DESTINOS.forEach(d=>{if(d.n==="Barcelona")d.key="barcelona";if(d.n==="Granada")d.key="granada";});
Object.assign(VENUEX,{
  "Sagrada Família":{busy:"Las primeras franjas de la mañana (y a última hora con el sol de poniente en las vidrieras) son las mejores.",bring:"Hombros y rodillas cubiertos: es un templo y lo controlan en la puerta.",price:"€€€",tip:"Compra la entrada en la web oficial con 1-2 semanas; con audioguía se entiende el doble."},
  "Park Güell":{busy:"A primera hora (desde las 9:30) o a la última franja, cuando baja el sol.",bring:"Calzado cómodo: hay cuestas. Agua en verano.",price:"€€",tip:"Si vas en metro, baja en Lesseps o Vallcarca y sube por las escaleras mecánicas de la Baixada de la Glòria."},
  "Mercat de la Boqueria (barras)":{busy:"Ve antes de las 11:00 o a la hora de comer; a media mañana hay mucho turista mirando.",bring:"Ojo con la cartera: zona de carteristas.",price:"€€",tip:"Los zumos de la entrada son para turistas: come en las barras del fondo."},
  "Bunkers del Carmel":{busy:"Al atardecer se llena; los fines de semana, muchísimo.",bring:"Algo de abrigo (sopla viento) y agua.",price:"Gratis",tip:"Sube en el bus V17 o el 22 y acaba andando. Es un barrio de vecinos: nada de música alta."},
  "Alhambra y Generalife":{busy:"Pide la franja de los Palacios Nazaríes a primera hora o a última de la tarde.",bring:"La entrada y el DNI/pasaporte (los cotejan), agua y calzado cómodo.",price:"€€",tip:"Cómprala solo en la web oficial (hay muchas reventas). Si no quedan, la visita nocturna a los Palacios es mágica."},
  "Mirador de San Nicolás":{busy:"Al atardecer, lleno de gente y músicos. Por la mañana está tranquilo.",bring:"Cámara y paciencia para hacerte sitio en el muro.",price:"Gratis",tip:"Sube en el minibús C31 o C32 si no quieres hacer la cuesta."},
  "Bodegas Castañeda":{busy:"De 13:30 a 15:30 y de 21:00 a 23:00 está a tope.",bring:"Ganas de estar de pie en la barra.",price:"€",tip:"En Granada, con cada bebida te ponen una tapa gratis: ve de bar en bar."},
  "Azotea de Las Arenas":{busy:"Al atardecer hay gente, pero cabe todo el mundo: la terraza da la vuelta entera.",bring:"Nada especial.",price:"Gratis",tip:"Sube por dentro del centro comercial (escaleras mecánicas hasta la última planta) y sal a la terraza."},
  "Sacromonte y sus cuevas":{busy:"Por la tarde, antes de las zambras de la noche.",bring:"Calzado cómodo: todo son cuestas.",price:"Gratis",tip:"El Museo Cuevas del Sacromonte explica cómo se vivía en las cuevas."},
});

/* ============ GUÍA HECHA A MANO: Valencia (coordenadas comprobadas con OpenStreetMap; horarios y noches de apertura revisados en nov. 2026) ============ */
DB.valencia=[
  {cat:"desayuno",nm:"Horchatería Santa Catalina",m:["gastro","cultural"],d:"Horchata y fartons desde 1836 entre azulejos de Manises, al lado de la iglesia de Santa Catalina. En invierno, chocolate con churros.",q:"Horchata"},
  {cat:"desayuno",nm:"Horchatería El Siglo",m:["gastro"],d:"La rival de enfrente, en la misma plaza de Santa Catalina: horchata, fartons y chocolate de siempre.",q:"Horchata fartons"},
  {cat:"desayuno",nm:"Café Museu",m:["relax","cultural"],d:"Café bohemio del Carmen, con mesas de madera y gente leyendo. Para empezar el día sin prisa.",q:"cafe interior vintage"},
  {cat:"desayuno",nm:"Bluebell Coffee (Ruzafa)",m:["relax","gastro"],d:"Café de especialidad en Ruzafa: buen espresso, tostadas y bollería. Desayuno de barrio moderno.",q:"specialty coffee flat white"},
  {cat:"sight",nm:"Paseo por la Ciudad de las Artes y las Ciencias",m:["foto","cultural","aventura"],kind:"barrio",d:"Los edificios blancos de Calatrava sobre el agua: Hemisfèric, Museu de les Ciències, Umbracle y el Palau de les Arts. Pasear por fuera es gratis.",q:"City of Arts and Sciences"},
  {cat:"sight",nm:"Oceanogràfic",m:["aventura","relax"],kind:"zoo",d:"El acuario más grande de Europa: túnel de tiburones, belugas, el Ártico y el delfinario. Calcula media jornada.",q:"Oceanogràfic"},
  {cat:"sight",nm:"Catedral de Valencia y el Micalet",m:["cultural","foto"],d:"Tres puertas de tres estilos, el Santo Cáliz en una capilla y el Micalet: 207 escalones hasta la mejor vista del centro.",q:"Valencia Cathedral"},
  {cat:"sight",nm:"Lonja de la Seda",m:["cultural","foto"],d:"Patrimonio de la Humanidad: la sala de columnas retorcidas como palmeras donde se cerraban los tratos de la seda. Entrada de 2 €, gratis en domingo.",q:"Llotja de la Seda"},
  {cat:"sight",nm:"Mercado Central de Valencia",m:["gastro","cultural","foto"],d:"Mercado modernista con cúpulas de cristal y más de 900 puestos: naranjas, salazones, chufa. Ve por la mañana; cierra a las 15:00 y los domingos.",q:"Central Market, Valencia"},
  {cat:"sight",nm:"Plaza de la Virgen y la Basílica",m:["cultural","romantico","foto"],d:"La plaza más bonita del centro: la fuente del Turia, la Basílica de los Desamparados y la puerta de los Apóstoles, donde se reúne cada jueves el Tribunal de las Aguas.",q:"Plaza de la Virgen, Valencia"},
  {cat:"sight",nm:"Barrio del Carmen",m:["cultural","foto","fiesta"],d:"El barrio medieval de calles torcidas y grafitis enormes en las medianeras. De día se pasea; de noche es el centro de las copas.",q:"El Carmen, Valencia"},
  {cat:"sight",nm:"Torres de Serranos",m:["cultural","foto"],d:"La puerta gótica de la muralla, junto al antiguo cauce del Turia. Se sube a lo alto por unos 2 €.",q:"Serranos Towers"},
  {cat:"sight",nm:"Torres de Quart",m:["cultural","aventura"],d:"La otra puerta de la muralla: aún tiene en la piedra los impactos de cañón de la Guerra de la Independencia.",q:"Quart Towers"},
  {cat:"sight",nm:"Jardín del Turia",m:["relax","aventura","romantico"],d:"El antiguo cauce del río convertido en un parque de 9 km que cruza la ciudad: ideal en bici, corriendo o tumbado en el césped.",q:"Turia Gardens"},
  {cat:"sight",nm:"Palacio del Marqués de Dos Aguas (Museo de Cerámica)",m:["cultural","foto"],d:"La fachada de alabastro más barroca de España y, dentro, el Museo Nacional de Cerámica. Cierra los lunes.",q:"Palace of the Marqués de Dos Aguas"},
  {cat:"sight",nm:"Mercado de Colón",m:["gastro","foto","relax"],d:"Mercado modernista de trencadís reconvertido en sitio de vermut, horchata y terrazas, en pleno Ensanche.",q:"Mercado de Colón"},
  {cat:"sight",nm:"Estación del Norte (Valencia)",m:["foto","cultural"],d:"La estación modernista de naranjas y mosaicos. Entra al vestíbulo aunque no cojas tren: es gratis.",q:"Valencia Nord railway station"},
  {cat:"sight",nm:"Museo de Bellas Artes de Valencia",m:["cultural"],d:"Una de las mejores pinacotecas de España: Sorolla, Goya, Velázquez y los primitivos valencianos. Entrada gratis. Cierra los lunes.",q:"Museum of Fine Arts of Valencia"},
  {cat:"sight",nm:"IVAM",m:["cultural"],kind:"museo",d:"El museo de arte moderno de Valencia, con la colección de Julio González y buenas exposiciones temporales. Cierra los lunes.",q:"Institut Valencià d'Art Modern"},
  {cat:"sight",nm:"Bioparc",m:["aventura","relax"],kind:"zoo",d:"Zoo de inmersión con animales de África sin rejas a la vista: gorilas, lémures y la sabana. Perfecto con niños.",q:"Bioparc Valencia"},
  {cat:"sight",nm:"Barrio de Ruzafa",m:["gastro","relax","fiesta"],d:"El barrio de moda: mercado de barrio, cafés, tiendas pequeñas y, por la noche, la mayor concentración de bares de Valencia.",q:"Russafa"},
  {cat:"sight",nm:"El Cabanyal",m:["cultural","foto","relax"],kind:"barrio",d:"El barrio de pescadores junto al mar: casas bajas con fachadas de azulejos de colores. Piérdete por las calles paralelas a la playa.",q:"El Cabanyal"},
  {cat:"sight",nm:"Playa de la Malvarrosa",m:["relax","aventura"],d:"La playa de la ciudad, larga y ancha, con el paseo marítimo de Sorolla y Blasco Ibáñez. En tranvía desde el centro.",q:"Malva-rosa beach"},
  {cat:"sight",nm:"L'Almoina",m:["cultural"],kind:"ruinas",d:"Bajo una plaza de cristal, el origen de Valencia: la ciudad romana de Valentia, la visigoda y la árabe, una encima de otra.",q:"L'Almoina Archaeological Centre"},
  {cat:"sight",nm:"Iglesia de San Nicolás",m:["cultural","foto"],d:"La «Capilla Sixtina valenciana»: una iglesia gótica forrada de frescos barrocos de arriba abajo. Con entrada.",q:"Church of Sant Nicolau, Valencia"},
  {cat:"sight",nm:"Jardín Botánico de Valencia",m:["relax","romantico"],d:"El jardín botánico de la universidad (1802): palmeras, cactus, un umbráculo y muchos gatos. Un rato de calma a dos pasos del centro.",q:"Botanical Garden of the University of Valencia"},
  {cat:"sight",nm:"Museo Fallero",m:["cultural","foto"],d:"Los ninots que el público salvó del fuego cada año desde 1934: la mejor forma de entender las Fallas si no vas en marzo.",q:"Museu Faller de València"},
  {cat:"sight",nm:"Excursión a la Albufera y El Palmar",m:["relax","romantico","gastro","aventura"],exAt:"11:30",d:"El lago de los arrozales, a media hora en el bus 25 de la EMT: paseo en barca por los canales, paella donde nació (en El Palmar) y, si te quedas, el atardecer más famoso de Valencia.",q:"Albufera"},
  {cat:"comida",nm:"Casa Carmela",m:["gastro","cultural"],d:"Paella a la leña desde 1922 junto a la playa. La paella se come a mediodía, como hacen los valencianos: reserva y pídela al reservar.",q:"Paella valenciana"},
  {cat:"comida",nm:"La Pepica",m:["gastro","romantico"],d:"El restaurante de la playa desde 1898 (Hemingway comía aquí): arroces y vistas al paseo marítimo.",q:"paella seafood rice"},
  {cat:"comida",nm:"Central Bar (Mercado Central)",m:["gastro"],d:"La barra de Ricard Camarena dentro del Mercado Central: bocadillos y tapas con producto del mercado. Solo cuando abre el mercado.",q:"Central Market, Valencia"},
  {cat:"comida",nm:"Casa Roberto",m:["gastro"],d:"Arroces en el Ensanche desde hace décadas: paella valenciana, del senyoret y arroz negro. Clásico de comida familiar.",q:"arroz negro"},
  {cat:"comida",nm:"Restaurante Navarro",m:["gastro","cultural"],d:"Casa de arroces de 1951 a un paso de la Plaza del Ayuntamiento. Buena opción si no quieres ir hasta la playa.",q:"paella restaurant Spain"},
  {cat:"comida",nm:"Bodega La Pascuala",m:["gastro"],d:"Bodega del Cabanyal famosa por sus bocadillos enormes (el «almuerzo» valenciano) y su ambiente de bar de toda la vida.",q:"bocadillo Spain"},
  {cat:"cena",nm:"Casa Montaña",m:["gastro","romantico","cultural"],d:"Bodega de 1836 en el Cabanyal, con barricas y más de mil vinos: tapas de producto (anchoas, habitas, all i pebre). Reserva.",q:"Spanish wine tavern barrels"},
  {cat:"comida",nm:"Tasca Ángel",m:["gastro","cultural"],d:"Barra diminuta junto al Mercado Central donde llevan desde los años 40 haciendo sardinas a la plancha con un chato de vino. De pie y deprisa.",q:"grilled sardines"},
  {cat:"comida",nm:"Mercado de Ruzafa (barras)",m:["gastro","relax"],d:"El mercado del barrio de Ruzafa: menos turistas que el Central y barras dentro para comer algo con producto del día. Cierra los domingos.",q:"Russafa market"},
  {cat:"cena",nm:"Vuelve Carolina",m:["gastro","romantico"],d:"El bar de tapas de Quique Dacosta junto a la calle Colón: cocina valenciana de autor en formato barra, sin el precio de su restaurante de tres estrellas.",q:"tapas bar counter"},
  {cat:"cena",nm:"La Pilareta (Bar Pilar)",m:["gastro","fiesta"],d:"El bar del Carmen de las clóchinas y los mejillones en salsa picante desde 1917. Se pide un cubo y se tiran las conchas al cubo.",q:"mussels tapas"},
  {cat:"cena",nm:"Canalla Bistro",m:["gastro","romantico"],d:"El bistró de Ricard Camarena en Ruzafa: platos para compartir con guiños asiáticos, a precio razonable para su nivel.",q:"tapas restaurant modern"},
  {cat:"cena",nm:"Ricard Camarena",m:["gastro","romantico"],lux:true,d:"El restaurante de Ricard Camarena en la antigua fábrica de Bombas Gens: cocina valenciana de verduras con estrellas Michelin. Reserva con semanas.",q:"fine dining restaurant"},
  {cat:"atardecer",nm:"Ciudad de las Artes al atardecer",m:["romantico","foto","relax"],d:"Cuando cae el sol, los edificios blancos se vuelven rosas y se reflejan en el agua; luego se encienden las luces. La foto de Valencia.",q:"Ciudad de las Artes y las Ciencias at dusk"},
  {cat:"atardecer",nm:"Terraza del Ateneo (Plaza del Ayuntamiento)",m:["romantico","fiesta"],d:"Azotea con copas sobre la Plaza del Ayuntamiento: los tejados y cúpulas del centro al caer la tarde.",q:"rooftop bar Valencia"},
  {cat:"atardecer",nm:"La Fábrica de Hielo (Cabanyal)",m:["relax","fiesta","cultural"],d:"Antigua fábrica de hielo frente a la playa convertida en bar cultural: conciertos, vermut y luz de tarde junto al mar.",q:"beach bar Spain sunset"},
  {cat:"copas",nm:"Café de las Horas",m:["romantico","fiesta"],d:"Café barroco de terciopelo y candelabros junto a la plaza de la Virgen: aquí se pide la Agua de Valencia (cava, naranja, vodka y ginebra).",q:"Agua de Valencia cocktail"},
  {cat:"copas",nm:"Café Negrito",m:["fiesta","relax"],d:"La terraza de la plaza del Negrito, en el Carmen: gente de todas las edades y la noche que empieza aquí.",q:"terrace bar night Spain"},
  {cat:"copas",nm:"Jimmy Glass Jazz Bar",m:["romantico","cultural"],d:"Club de jazz con conciertos en directo casi cada semana en la calle Baja del Carmen.",q:"jazz club live music"},
  {cat:"copas",nm:"Ubik Café (Ruzafa)",m:["relax","cultural"],d:"Librería-café de Ruzafa: vino, cerveza y libros de segunda mano. Plan tranquilo de barrio.",q:"bookshop cafe"},
  {cat:"disco",nm:"Radio City",m:["fiesta"],d:"Mítico del Carmen desde los 80: los martes, flamenco en directo; el resto de noches, música para bailar sin pose hasta tarde.",q:"nightclub crowd"},
  {cat:"disco",nm:"Mya",m:["fiesta"],d:"El club de la Ciudad de las Artes, bajo el Umbracle: comercial y house hasta el amanecer, de jueves a sábado.",q:"nightclub lights"},
  {cat:"disco",nm:"Terraza L'Umbracle",m:["fiesta","romantico"],d:"La terraza de verano entre las palmeras del Umbracle de Calatrava: copas y DJ al aire libre. Solo en temporada de calor.",q:"L'Umbracle"}
];
EXTRAS.valencia=[
  {cat:"compras",nm:"Calle de la Paz y Poeta Querol",m:["compras"],d:"Las calles de tiendas del centro, entre fachadas de principios del siglo XX.",q:"Carrer de la Pau Valencia"},
  {cat:"souvenir",nm:"Plaza Redonda",m:["souvenir","compras"],d:"La plaza circular escondida junto al Mercado Central, con puestos de encaje, abanicos y recuerdos.",q:"Plaza Redonda Valencia"},
  {cat:"foto",nm:"Puente de l'Assut de l'Or",m:["foto"],d:"El puente blanco con mástil de Calatrava sobre el Turia, junto a la Ciudad de las Artes.",q:"Assut de l'Or Bridge"}
];
Object.assign(COORDS,{"Horchatería Santa Catalina":[39.47383,-0.37626],"Horchatería El Siglo":[39.47394,-0.37603],"Café Museu":[39.47955,-0.3793],"Bluebell Coffee (Ruzafa)":[39.46189,-0.37577],"Paseo por la Ciudad de las Artes y las Ciencias":[39.45484,-0.35341],"Oceanogràfic":[39.45305,-0.34718],"Catedral de Valencia y el Micalet":[39.47557,-0.37511],"Lonja de la Seda":[39.47443,-0.37826],"Mercado Central de Valencia":[39.47349,-0.37891],"Plaza de la Virgen y la Basílica":[39.47639,-0.37528],"Barrio del Carmen":[39.47822,-0.381],"Torres de Serranos":[39.47914,-0.37614],"Torres de Quart":[39.4759,-0.38393],"Palacio del Marqués de Dos Aguas (Museo de Cerámica)":[39.4725,-0.3748],"Mercado de Colón":[39.46895,-0.36835],"Tasca Ángel":[39.4749,-0.37769],"Mercado de Ruzafa (barras)":[39.46203,-0.37139],"Vuelve Carolina":[39.46962,-0.37454],"Estación del Norte (Valencia)":[39.46613,-0.37777],"Museo de Bellas Artes de Valencia":[39.47929,-0.37103],"IVAM":[39.47961,-0.38287],"Bioparc":[39.47833,-0.41122],"Barrio de Ruzafa":[39.46228,-0.37207],"El Cabanyal":[39.47199,-0.32868],"Playa de la Malvarrosa":[39.47939,-0.32372],"Iglesia de San Nicolás":[39.47619,-0.37881],"Jardín Botánico de Valencia":[39.47686,-0.38672],"Museo Fallero":[39.45883,-0.35923],"Plaza Redonda":[39.47358,-0.3766],"Excursión a la Albufera y El Palmar":[39.3116,-0.31768],"Casa Carmela":[39.48225,-0.32582],"La Pepica":[39.4634,-0.32347],"Casa Roberto":[39.4649,-0.3689],"Restaurante Navarro":[39.46931,-0.37804],"Bodega La Pascuala":[39.47395,-0.32754],"La Pilareta (Bar Pilar)":[39.47593,-0.3805],"Canalla Bistro":[39.46368,-0.36998],"Ciudad de las Artes al atardecer":[39.45668,-0.35388],"Terraza del Ateneo (Plaza del Ayuntamiento)":[39.47084,-0.37601],"La Fábrica de Hielo (Cabanyal)":[39.46951,-0.32507],"Café de las Horas":[39.47707,-0.37559],"Café Negrito":[39.47599,-0.37742],"Jimmy Glass Jazz Bar":[39.47759,-0.37933],"Ubik Café (Ruzafa)":[39.46043,-0.37388],"Radio City":[39.47468,-0.38136],"Mya":[39.45405,-0.35149],"Terraza L'Umbracle":[39.4556,-0.35417],"Calle de la Paz y Poeta Querol":[39.47298,-0.37153],"Jardín del Turia":[39.4665,-0.3618],"L'Almoina":[39.47577,-0.37443],"Casa Montaña":[39.47143,-0.32984],"Ricard Camarena":[39.48546,-0.38564],"Central Bar (Mercado Central)":[39.4736,-0.3787],"Puente de l'Assut de l'Or":[39.4581,-0.3555]});
Object.assign(FARES,{valencia:"1,50 € (EMT/metro sencillo)"});
Object.assign(CURR,{valencia:{eur:1,mult:.85}});
Object.assign(ALIAS,{valencia:"valencia","valència":"valencia"});
DESTINOS.forEach(d=>{if(d.n==="Valencia")d.key="valencia";});
Object.assign(VENUEX,{
  "Casa Carmela":{busy:"Comidas de 14:00 a 16:00; los fines de semana se llena de familias.",bring:"La reserva hecha (y la paella encargada al reservar).",price:"€€",tip:"En Valencia la paella es de mediodía: por la noche, mejor tapas. La valenciana auténtica lleva pollo, conejo y garrofó, no marisco."},
  "Mercado Central de Valencia":{busy:"De 9:00 a 11:00 está en su mejor momento; a partir de las 14:00 empiezan a recoger.",bring:"Efectivo para los puestos pequeños.",price:"Gratis",tip:"Prueba la horchata y los fartons o unas «clóchinas» si es temporada (mayo a agosto). Cierra a las 15:00 y los domingos."},
  "Oceanogràfic":{busy:"Abre a las 10:00: ve a primera hora o a partir de las 16:00; a media mañana se llena de grupos.",bring:"Calzado cómodo: son muchos edificios separados.",price:"€€€",tip:"Compra la entrada online (más barata) y mira la hora del espectáculo de delfines al entrar."},
  "Excursión a la Albufera y El Palmar":{busy:"Al atardecer las barcas se llenan: llega con margen.",bring:"Repelente de mosquitos en verano y algo de abrigo al caer el sol.",price:"Bus 25 (1,50 €) + barca (unos 5-8 €)",tip:"Las barcas salen de los embarcaderos de El Palmar. Come paella o all i pebre allí y quédate a ver el sol caer sobre el lago."},
  "Lonja de la Seda":{busy:"A primera hora hay muy poca gente.",bring:"Nada especial.",price:"2 € (gratis los domingos)",tip:"Sal al Patio de los Naranjos y mira las gárgolas de la fachada: algunas son bastante subidas de tono."},
  "Paseo por la Ciudad de las Artes y las Ciencias":{busy:"Por la mañana o al caer el sol; a mediodía en verano no hay sombra.",bring:"Agua, gorra y protector en verano.",price:"Gratis",tip:"Desde el centro, baja andando por el Jardín del Turia (unos 40 minutos) o coge el bus 35 o 95."},
});
TRANSIT.valencia="El centro histórico, el Carmen y Ruzafa se hacen andando, y el Jardín del Turia es la autopista de bicis y peatones que lo cruza todo (Valenbisi, la bici pública). A la playa, tranvía o bus; para varios días, la tarjeta SUMA recargable de metro y bus. Valencia es llana: andar no cansa.";
KEYCC.valencia="ES";
BOOK.push([/oceanogr[aà]fic/i,"unos días","Online es más barato que en taquilla; en verano y festivos se llena."],[/casa carmela|la pepica/i,"unos días","La paella hay que encargarla al reservar."],[/ricard camarena$/i,"3-4 semanas","Restaurante con estrella Michelin: pocas mesas."],[/casa monta[nñ]a/i,"unos días","Pocas mesas y siempre llenas."]);
CLOSED.push([/mercado central de valencia|central bar|mercado de ruzafa/i,0,"los domingos"],[/bellas artes de valencia/i,1,"los lunes"],[/\bivam\b/i,1,"los lunes"],[/dos aguas/i,1,"los lunes"]);
HOURS.unshift([/mercado central de valencia|central bar/i,"07:30","15:00"],[/lonja de la seda/i,"10:00","19:00"],[/oceanogr[aà]fic/i,"10:00","20:00","18:00"]);
CLUBN.unshift([/^mya$/i,[4,5,6]],[/radio city/i,[0,1,2,3,4,5,6]],[/umbracle/i,[4,5,6],null,[5,6,7,8,9]]);
DURX.push([/oceanogr[aà]fic/i,210],[/almoina/i,50],[/museo fallero/i,50]);
/* ============ GUÍAS HECHAS A MANO: Málaga, Bilbao, Nápoles y Tokio (coordenadas de OpenStreetMap; cierres y discotecas revisados en nov. 2026) ============ */
DB.malaga=[
  {cat:"desayuno",nm:"Café Central (Málaga)",m:["gastro", "cultural"],d:"El café de la Plaza de la Constitución que inventó la forma de pedirlo en Málaga: nube, sombra, mitad, cortado… Hay un cartel en la pared que lo explica.",q:"coffee cortado"},
  {cat:"desayuno",nm:"Casa Aranda",m:["gastro"],d:"Churros y chocolate desde 1932 en las callejuelas junto al Mercado de Atarazanas. El desayuno malagueño de domingo.",q:"churros chocolate"},
  {cat:"sight",nm:"Alcazaba de Málaga",m:["cultural", "foto", "romantico"],d:"Palacio-fortaleza árabe del siglo XI con patios, fuentes y jardines, sobre el Teatro Romano. Entrada barata y gratis el domingo por la tarde.",q:"Alcazaba of Málaga"},
  {cat:"sight",nm:"Castillo de Gibralfaro",m:["aventura", "foto", "romantico"],d:"El castillo en lo alto del monte: paseo por la muralla con la mejor vista de la ciudad, la plaza de toros y el puerto.",q:"Gibralfaro"},
  {cat:"sight",nm:"Teatro Romano de Málaga",m:["cultural", "foto"],d:"Teatro romano del siglo I al pie de la Alcazaba, descubierto en 1951 bajo un edificio. Se ve gratis.",q:"Roman Theatre of Málaga"},
  {cat:"sight",nm:"Catedral de Málaga",m:["cultural", "foto"],d:"«La Manquita»: le falta una torre porque el dinero se fue a otra cosa. Sube a las cubiertas para pasear por encima de las bóvedas.",q:"Málaga Cathedral"},
  {cat:"sight",nm:"Museo Picasso Málaga",m:["cultural"],d:"Más de 200 obras de Picasso en el Palacio de Buenavista, en la ciudad donde nació.",q:"Museo Picasso Málaga"},
  {cat:"sight",nm:"Casa Natal de Picasso",m:["cultural"],d:"La casa de la Plaza de la Merced donde nació Picasso en 1881, con dibujos y objetos de la familia.",q:"Casa Natal de Picasso"},
  {cat:"sight",nm:"Centre Pompidou Málaga",m:["cultural", "foto"],kind:"museo",d:"El cubo de colores del Muelle Uno con arte moderno de la colección del Pompidou de París. Cierra los martes.",q:"Centre Pompidou Málaga"},
  {cat:"sight",nm:"Museo Carmen Thyssen Málaga",m:["cultural"],d:"Pintura española del siglo XIX en un palacio renacentista: Sorolla, Romero de Torres y la Andalucía romántica. Cierra los lunes.",q:"Carmen Thyssen Museum"},
  {cat:"sight",nm:"Museo de Málaga (Palacio de la Aduana)",m:["cultural"],d:"Bellas artes y arqueología en el antiguo edificio de la Aduana. Gratis con pasaporte o DNI de la UE.",q:"Palacio de la Aduana Málaga"},
  {cat:"sight",nm:"Calle Larios y Plaza de la Constitución",m:["compras", "foto"],kind:"barrio",d:"La calle de mármol del centro, siempre llena de gente, que desemboca en la plaza principal.",q:"Calle Marqués de Larios"},
  {cat:"sight",nm:"Muelle Uno y Palmeral de las Sorpresas",m:["relax", "romantico"],kind:"barrio",d:"El paseo del puerto con pérgolas blancas, palmeras y terrazas, hasta el faro de La Farola.",q:"Muelle Uno Málaga"},
  {cat:"sight",nm:"Playa de la Malagueta",m:["relax", "aventura"],d:"La playa de la ciudad, a diez minutos andando del centro. Chiringuitos y espetos en la arena.",q:"Malagueta beach"},
  {cat:"sight",nm:"Barrio del Soho (Málaga)",m:["foto", "cultural"],kind:"barrio",d:"El barrio de los grafitis gigantes (Obey, D*Face) entre el centro y el puerto, con cafés y galerías.",q:"Soho Málaga street art"},
  {cat:"sight",nm:"Jardín Botánico de la Concepción",m:["relax", "romantico"],d:"Jardín tropical del siglo XIX a las afueras: bosque de palmeras, cascadas y un mirador. Lleva bus o taxi.",q:"La Concepción Málaga"},
  {cat:"sight",nm:"Excursión al Caminito del Rey",m:["aventura", "foto"],d:"La pasarela colgada sobre el desfiladero de los Gaitanes, a una hora en tren (El Chorro). Hay que reservar entrada con hora; casi siempre cierra los lunes.",q:"Caminito del Rey"},
  {cat:"sight",nm:"Excursión a Nerja",m:["relax", "aventura", "romantico"],d:"El Balcón de Europa sobre el mar, calas y la Cueva de Nerja con sus estalactitas gigantes. Bus de Alsa desde la estación (algo más de una hora).",q:"Balcón de Europa"},
  {cat:"comida",nm:"Mercado de Atarazanas (barras)",m:["gastro", "cultural"],d:"Mercado con una vidriera enorme y la puerta de un astillero nazarí. Pescaíto y vino en las barras de dentro. Cierra los domingos.",q:"Mercado de Atarazanas"},
  {cat:"comida",nm:"Casa Lola",m:["gastro"],d:"Tapas y montaditos andaluces en la calle Granada. Muy popular: llega pronto.",q:"tapas montaditos"},
  {cat:"comida",nm:"La Cosmopolita",m:["gastro", "romantico"],d:"Bar de producto con cocina malagueña de toda la vida bien hecha: ensaladilla, porra antequerana, pescado.",q:"Spanish tapas restaurant"},
  {cat:"comida",nm:"Chiringuito El Tintero",m:["gastro", "fiesta"],d:"En la playa de El Palo: los camareros pasean los platos gritando y tú pides a voces. Espetos y pescaíto. Caótico y genial.",q:"espeto sardinas"},
  {cat:"cena",nm:"El Pimpi",m:["gastro", "romantico", "cultural"],d:"La bodega más famosa de Málaga, con barricas firmadas por famosos y terraza frente al Teatro Romano y la Alcazaba.",q:"El Pimpi"},
  {cat:"cena",nm:"Mesón de Cervantes",m:["gastro", "romantico"],d:"Cocina andaluza con toques argentinos en la calle Álamos. Pide la carrillada.",q:"Spanish restaurant dinner"},
  {cat:"comida",nm:"El Cabra (Pedregalejo)",m:["gastro", "relax"],d:"Restaurante de pescado de los de siempre en el paseo de Pedregalejo, con terraza junto al mar.",q:"fried fish Spain beach"},
  {cat:"cena",nm:"José Carlos García",m:["gastro", "romantico"],lux:true,d:"Restaurante con estrella Michelin en el Muelle Uno: cocina malagueña de autor. Reserva con tiempo.",q:"fine dining restaurant"},
  {cat:"atardecer",nm:"Mirador de Gibralfaro",m:["romantico", "foto"],d:"El mirador junto al castillo: el puerto, la plaza de toros y el mar teñidos de naranja.",q:"Gibralfaro viewpoint"},
  {cat:"atardecer",nm:"Terraza del AC Palacio",m:["romantico", "relax", "fiesta"],d:"Azotea de hotel frente a la catedral: una copa con las torres y el puerto a los pies.",q:"rooftop bar Málaga"},
  {cat:"atardecer",nm:"La Farola y el Muelle Uno",m:["relax", "romantico"],d:"El faro del puerto al final del Muelle Uno: la luz de la tarde sobre los barcos y la Malagueta.",q:"La Farola Málaga"},
  {cat:"copas",nm:"Antigua Casa de Guardia",m:["cultural", "gastro"],d:"Taberna de 1840 donde el vino dulce de Málaga sale de los toneles y te apuntan la cuenta con tiza en la barra.",q:"wine barrels tavern"},
  {cat:"copas",nm:"La Tranca",m:["fiesta"],d:"Bar pequeño y abarrotado en la calle Carretería: vermut, copla y gente cantando. Pura noche malagueña.",q:"bar crowd Spain night"},
  {cat:"copas",nm:"ZZ Pub",m:["fiesta", "cultural"],d:"Bar de música en directo de toda la vida: rock, blues e indie en un local pequeño.",q:"live music pub"},
  {cat:"copas",nm:"Plaza de la Merced (terrazas)",m:["relax", "fiesta"],d:"La plaza de Picasso se llena de terrazas al caer la noche. Para empezar la noche sin prisas.",q:"Plaza de la Merced Málaga"},
  {cat:"disco",nm:"Velvet Club",m:["fiesta"],d:"Sala de pop y música de los 80-90 en el centro, de jueves a sábado. Para bailar sin pose.",q:"nightclub dance floor"},
  {cat:"disco",nm:"Theatro Club Málaga",m:["fiesta"],d:"Discoteca en un antiguo teatro, con espectáculos y ambiente de cabaret.",q:"nightclub theatre"}
];
DB.bilbao=[
  {cat:"desayuno",nm:"Café Iruña",m:["cultural", "gastro"],d:"Café de 1903 con azulejos y yeserías neomudéjares frente a los jardines de Albia. Café y un pintxo de pincho moruno.",q:"Café Iruña"},
  {cat:"desayuno",nm:"Café Bulevar",m:["cultural", "romantico"],d:"El café más antiguo de Bilbao (1871), en el Arenal, con su decoración modernista.",q:"Café Boulevard Bilbao"},
  {cat:"desayuno",nm:"Martina de Zuricalday",m:["gastro"],d:"Pastelería de 1830: bollos de mantequilla y pastel de arroz, lo más bilbaíno que se puede desayunar.",q:"pastel de arroz Bilbao"},
  {cat:"sight",nm:"Museo Guggenheim Bilbao",m:["cultural", "foto"],d:"El edificio de titanio de Frank Gehry que cambió la ciudad: dentro, la «Materia del tiempo» de Serra. Cierra los lunes.",q:"Guggenheim Museum Bilbao"},
  {cat:"sight",nm:"Puppy y Mamá",m:["foto"],kind:"monumento",d:"El perro de flores de Jeff Koons a la entrada del Guggenheim y la araña gigante de Louise Bourgeois junto a la ría. Gratis.",q:"Puppy Jeff Koons Bilbao"},
  {cat:"sight",nm:"Casco Viejo (Siete Calles)",m:["cultural", "foto", "gastro"],kind:"barrio",d:"Las siete calles medievales donde nació Bilbao: tiendas de siempre, bares de pintxos y la catedral.",q:"Casco Viejo Bilbao"},
  {cat:"sight",nm:"Catedral de Santiago de Bilbao",m:["cultural"],d:"Catedral gótica en pleno Casco Viejo, parada del Camino de Santiago del Norte.",q:"Bilbao Cathedral"},
  {cat:"sight",nm:"Plaza Nueva de Bilbao",m:["foto", "gastro"],kind:"plaza",d:"Plaza porticada neoclásica rodeada de bares de pintxos. Los domingos por la mañana, mercadillo.",q:"Plaza Nueva Bilbao"},
  {cat:"sight",nm:"Museo de Bellas Artes de Bilbao",m:["cultural"],d:"De El Greco y Goya a Zuloaga y Chillida, ampliado por Foster + Partners. Cierra los martes.",q:"Bilbao Fine Arts Museum"},
  {cat:"sight",nm:"Basílica de Begoña",m:["cultural", "foto"],d:"La basílica de la patrona en lo alto, sobre el Casco Viejo. Se sube en el ascensor de Begoña y se baja por las escaleras de Mallona.",q:"Basilica of Begoña"},
  {cat:"sight",nm:"Puente Zubizuri",m:["foto"],d:"La pasarela blanca de Calatrava sobre la ría, con las Torres Isozaki detrás.",q:"Zubizuri"},
  {cat:"sight",nm:"Teatro Arriaga",m:["cultural", "foto"],kind:"monumento",d:"El teatro neobarroco a orillas de la ría, a la entrada del Casco Viejo. Mira la programación por si cae una función.",q:"Teatro Arriaga"},
  {cat:"sight",nm:"Azkuna Zentroa",m:["cultural", "foto"],kind:"monumento",d:"Antiguo almacén de vino reconvertido por Philippe Starck: 43 columnas, todas distintas, y una piscina con suelo de cristal en el techo. Entrar es gratis.",q:"Azkuna Zentroa"},
  {cat:"sight",nm:"Paseo de la ría (Abandoibarra)",m:["relax", "romantico"],kind:"barrio",d:"El paseo junto a la ría entre el Guggenheim, el Palacio Euskalduna y la Universidad de Deusto. Bilbao a pie de agua.",q:"Abandoibarra"},
  {cat:"sight",nm:"Bilbao La Vieja y San Francisco",m:["fiesta", "cultural", "foto"],kind:"barrio",d:"El barrio al otro lado del puente de San Antón: murales, galerías, bares nuevos y mucha mezcla.",q:"Bilbao La Vieja"},
  {cat:"sight",nm:"Parque de Doña Casilda",m:["relax"],d:"El gran parque romántico del Ensanche, con estanque de patos, junto al Museo de Bellas Artes.",q:"Doña Casilda Park"},
  {cat:"sight",nm:"San Mamés y Museo del Athletic",m:["cultural", "aventura"],kind:"museo",d:"«La Catedral»: el estadio del Athletic, que solo juega con jugadores de la tierra. Visita guiada al campo y al museo.",q:"San Mamés Stadium"},
  {cat:"sight",nm:"Mercado de la Ribera",m:["gastro", "foto"],d:"El mercado cubierto más grande de Europa, a orillas de la ría, con edificio art déco.",q:"Mercado de la Ribera"},
  {cat:"sight",nm:"Excursión a San Juan de Gaztelugatxe",m:["aventura", "foto", "romantico"],d:"La ermita en un islote unido a la costa por 241 escalones. Bus de Bizkaibus desde Bilbao; en temporada alta hay que reservar acceso gratis por internet.",q:"San Juan de Gaztelugatxe"},
  {cat:"sight",nm:"Excursión al Puente Bizkaia",m:["cultural", "aventura"],d:"El puente transbordador de 1893 entre Getxo y Portugalete, Patrimonio de la Humanidad. Metro hasta Areeta y crúzalo en la barquilla o por la pasarela de arriba.",q:"Vizcaya Bridge"},
  {cat:"comida",nm:"Café Bar Bilbao",m:["gastro", "cultural"],d:"Barra de pintxos con azulejos antiguos en la Plaza Nueva. Los fríos de la barra y los calientes de la pizarra.",q:"pintxos bar counter"},
  {cat:"comida",nm:"Gure Toki",m:["gastro"],d:"Pintxos de autor en la Plaza Nueva, de los más premiados de la ciudad.",q:"pintxos Bilbao"},
  {cat:"comida",nm:"Bar Txiriboga",m:["gastro"],d:"Bar diminuto del Casco Viejo famoso por sus croquetas. No hay que pedir nada más.",q:"croquetas"},
  {cat:"comida",nm:"La Viña del Ensanche",m:["gastro", "romantico"],d:"Bodega de 1927 con jamones colgados y pintxos de producto. Para sentarse o de barra.",q:"Spanish ham jamon"},
  {cat:"cena",nm:"El Globo",m:["gastro", "fiesta"],d:"Barra de pintxos del Ensanche, siempre llena; el de txangurro gratinado es el famoso.",q:"pintxos counter"},
  {cat:"cena",nm:"Sorginzulo",m:["gastro", "fiesta"],d:"Otro de la Plaza Nueva: barra larguísima, buen ambiente y pintxos clásicos.",q:"pintxos"},
  {cat:"cena",nm:"Víctor Montes",m:["gastro", "romantico"],d:"Restaurante y barra de pintxos de 1849 en la Plaza Nueva, con bodega enorme.",q:"Spanish restaurant interior wine"},
  {cat:"cena",nm:"Nerua",m:["gastro", "romantico"],lux:true,d:"El restaurante del Guggenheim, con estrella Michelin: cocina vasca de Josean Alija. Reserva con semanas.",q:"fine dining restaurant"},
  {cat:"atardecer",nm:"Mirador de Artxanda",m:["romantico", "foto", "relax"],d:"La vista de todo Bilbao y la ría desde el monte. Se sube en el funicular de 1915 en tres minutos.",q:"Artxanda"},
  {cat:"atardecer",nm:"Parque Etxebarria",m:["relax", "romantico"],d:"Parque en la ladera sobre el Casco Viejo, con la chimenea de la antigua fundición y vistas a la ciudad.",q:"Etxebarria Park"},
  {cat:"copas",nm:"Calle Licenciado Poza (pintxo-pote)",m:["fiesta", "gastro"],d:"Los jueves y viernes por la tarde, «pintxo-pote»: bebida + pintxo por poco dinero, de bar en bar.",q:"pintxo pote"},
  {cat:"copas",nm:"Calle Ledesma",m:["fiesta"],d:"La calle de bares del Ensanche, a un paso de la Gran Vía, para la primera copa.",q:"bar street night"},
  {cat:"copas",nm:"Cotton Club Bilbao",m:["fiesta", "cultural"],d:"Bar de más de 30 años con miles de chapas de botella en el techo, conciertos y DJs.",q:"live music bar"},
  {cat:"disco",nm:"Kafe Antzokia",m:["fiesta", "cultural"],d:"Sala de conciertos en un antiguo cine; después, sesión de baile donde suena de todo. El clásico de la noche de Bilbao.",q:"Kafe Antzokia"},
  {cat:"disco",nm:"Back&Stage",m:["fiesta"],d:"Dos salas pegadas junto a la ría (Uribitarte): conciertos y sesiones que llenan cada fin de semana.",q:"nightclub concert"}
];
DB.napoles=[
  {cat:"desayuno",nm:"Gran Caffè Gambrinus",m:["cultural", "romantico"],d:"El café histórico de 1860 junto a Piazza del Plebiscito: espresso, sfogliatella y la tradición del «caffè sospeso».",q:"Gran Caffè Gambrinus"},
  {cat:"desayuno",nm:"Sfogliatella Mary",m:["gastro"],d:"El puesto de sfogliatelle recién hechas a la entrada de la Galleria Umberto. Pide la riccia caliente.",q:"sfogliatella"},
  {cat:"desayuno",nm:"Scaturchio",m:["gastro", "cultural"],d:"Pastelería de 1905 en Piazza San Domenico Maggiore: babà y el «ministeriale» de chocolate.",q:"Babà dessert"},
  {cat:"sight",nm:"Museo Arqueológico Nacional de Nápoles",m:["cultural"],d:"Los tesoros de Pompeya y Herculano: mosaicos, frescos, la colección Farnesio y el Gabinete Secreto. Ve antes o después de Pompeya. Cierra los martes.",q:"National Archaeological Museum, Naples"},
  {cat:"sight",nm:"Capilla Sansevero (Cristo velado)",m:["cultural", "romantico"],d:"Una capilla pequeña con el Cristo velado: un velo de mármol que parece tela. Entrada con hora, compra online. Cierra los martes.",q:"Veiled Christ"},
  {cat:"sight",nm:"Spaccanapoli",m:["cultural", "foto", "gastro"],kind:"barrio",d:"La calle recta que parte en dos el centro histórico: iglesias, altares, tiendas, motos y ropa tendida. Nápoles en estado puro.",q:"Spaccanapoli"},
  {cat:"sight",nm:"Via San Gregorio Armeno",m:["cultural", "foto", "souvenir"],kind:"barrio",d:"La calle de los belenes: artesanos que hacen figuras todo el año, desde pastores hasta futbolistas y políticos.",q:"San Gregorio Armeno"},
  {cat:"sight",nm:"Nápoles subterránea",m:["aventura", "cultural"],kind:"cueva",d:"Visita guiada a 40 m bajo el centro: acueductos griegos, cisternas y refugios de la guerra. Hay tramos estrechos con vela.",q:"Napoli Sotterranea"},
  {cat:"sight",nm:"Duomo de Nápoles",m:["cultural"],d:"La catedral de San Genaro, con la capilla barroca del tesoro del santo y la sangre que «se licúa» tres veces al año.",q:"Naples Cathedral"},
  {cat:"sight",nm:"Monasterio de Santa Chiara",m:["cultural", "relax", "foto"],d:"El claustro de las mayólicas: columnas y bancos de cerámica pintada con escenas de la vida del siglo XVIII.",q:"Santa Chiara Naples cloister"},
  {cat:"sight",nm:"Piazza del Plebiscito",m:["foto", "cultural"],d:"La plaza enorme entre el Palacio Real y la iglesia de San Francisco de Paula, con su columnata.",q:"Piazza del Plebiscito"},
  {cat:"sight",nm:"Palacio Real de Nápoles",m:["cultural"],d:"Los aposentos de los Borbones, la escalera de honor y el teatrito de corte, en Piazza del Plebiscito. Cierra los miércoles.",q:"Royal Palace of Naples"},
  {cat:"sight",nm:"Galleria Umberto I",m:["foto", "compras"],kind:"monumento",d:"Galería comercial de hierro y cristal de 1890 con una cúpula de 57 m. Pasar por dentro es gratis.",q:"Galleria Umberto I"},
  {cat:"sight",nm:"Teatro di San Carlo",m:["cultural", "romantico"],kind:"espectaculo",d:"El teatro de ópera en activo más antiguo de Europa (1737). Visitas guiadas de día o, mejor, una función.",q:"Teatro di San Carlo"},
  {cat:"sight",nm:"Castel Nuovo",m:["cultural", "foto"],d:"El Maschio Angioino, castillo medieval junto al puerto con un arco de triunfo renacentista de mármol.",q:"Castel Nuovo"},
  {cat:"sight",nm:"Castel dell'Ovo",m:["foto", "romantico", "relax"],d:"El castillo más antiguo de Nápoles, sobre un islote en el mar. Gratis; arriba, la vista del Vesubio.",q:"Castel dell'Ovo"},
  {cat:"sight",nm:"Castel Sant'Elmo y la Certosa",m:["cultural", "foto", "aventura"],d:"En lo alto del Vomero: el castillo en estrella y, al lado, la Certosa di San Martino con el museo del belén. La mejor vista de la bahía.",q:"Castel Sant'Elmo"},
  {cat:"sight",nm:"Museo de Capodimonte",m:["cultural", "relax"],d:"Palacio borbónico en un parque enorme con Caravaggio, Tiziano y Botticelli. Muy poca gente para lo que guarda.",q:"Museo di Capodimonte"},
  {cat:"sight",nm:"Quartieri Spagnoli y el mural de Maradona",m:["foto", "cultural"],kind:"barrio",d:"Callejones empinados con ropa tendida y altares; en Largo Maradona, el mural y el santuario al «Pibe».",q:"Quartieri Spagnoli"},
  {cat:"sight",nm:"Lungomare Caracciolo",m:["relax", "romantico"],kind:"barrio",d:"El paseo marítimo de Chiaia a Mergellina con el Vesubio de fondo. Peatonal y lleno de napolitanos paseando.",q:"Lungomare Naples"},
  {cat:"sight",nm:"Catacumbas de San Gennaro",m:["cultural", "aventura"],kind:"cueva",d:"Catacumbas paleocristianas en Capodimonte con frescos del siglo II, llevadas por chicos del barrio de la Sanità.",q:"Catacombs of San Gennaro"},
  {cat:"sight",nm:"Excursión a Pompeya",m:["cultural", "aventura"],d:"La ciudad romana sepultada por el Vesubio en el 79: calles, casas, termas y el anfiteatro. Tren Circumvesuviana desde Garibaldi (unos 40 min). Reserva entrada y lleva agua.",q:"Pompeii"},
  {cat:"sight",nm:"Excursión al Vesubio",m:["aventura", "foto"],d:"Subida a pie al cráter del volcán (unos 30 min desde el aparcamiento). Entrada con hora, solo online; bus desde Pompeya o Ercolano.",q:"Mount Vesuvius"},
  {cat:"sight",nm:"Excursión a Capri",m:["romantico", "relax", "foto"],d:"Ferry desde Molo Beverello (50 min): la Piazzetta, los Jardines de Augusto, Anacapri y, si el mar deja, la Gruta Azul.",q:"Capri"},
  {cat:"comida",nm:"L'Antica Pizzeria da Michele",m:["gastro", "cultural"],d:"Desde 1870 y solo dos pizzas: margherita y marinara. Coges número y esperas; vale la pena.",q:"Pizza margherita"},
  {cat:"comida",nm:"Gino e Toto Sorbillo",m:["gastro"],d:"La pizzería más famosa de Via dei Tribunali: masa alta y blanda, cola en la puerta.",q:"Neapolitan pizza oven"},
  {cat:"comida",nm:"Pizzeria Starita",m:["gastro"],d:"En el barrio de Materdei desde 1901; famosa por la «montanara», la pizza frita y luego horneada.",q:"pizza fritta"},
  {cat:"comida",nm:"Di Matteo",m:["gastro"],d:"Pizza frita para comer de pie en Via dei Tribunali, como un bocadillo napolitano.",q:"fried pizza Naples"},
  {cat:"comida",nm:"Tandem (ragù)",m:["gastro"],d:"Una sola cosa y bien hecha: el ragù napolitano que se cuece horas, con pan para la «scarpetta».",q:"ragù napoletano"},
  {cat:"cena",nm:"50 Kalò",m:["gastro", "romantico"],d:"La pizzería de Ciro Salvo en Mergellina, de las mejores del mundo según las listas, con masa muy ligera.",q:"Neapolitan pizza"},
  {cat:"cena",nm:"Mimì alla Ferrovia",m:["gastro", "cultural"],d:"Trattoria de 1943 cerca de la estación, de las de mantel y camareros de siempre: pasta e patate, pescado.",q:"Italian trattoria pasta"},
  {cat:"cena",nm:"Antica Pizzeria Port'Alba",m:["gastro", "cultural"],d:"Considerada la pizzería más antigua del mundo (1738), junto a la puerta de Port'Alba y sus librerías.",q:"Pizza Naples oven"},
  {cat:"atardecer",nm:"Borgo Marinari al atardecer",m:["romantico", "foto"],d:"Las barcas y restaurantes al pie del Castel dell'Ovo mientras el sol cae sobre Posillipo.",q:"Borgo Marinari"},
  {cat:"atardecer",nm:"Belvedere de San Martino",m:["romantico", "foto", "relax"],kind:"mirador",d:"La terraza del Vomero sobre todo Nápoles, la bahía y el Vesubio. Sube en el funicular.",q:"San Martino Naples view"},
  {cat:"copas",nm:"Piazza Bellini",m:["fiesta", "cultural"],d:"La plaza de las copas del centro histórico, con restos de la muralla griega a la vista y terrazas hasta tarde.",q:"Piazza Bellini"},
  {cat:"copas",nm:"L'Antiquario",m:["romantico"],d:"Coctelería de estilo años 20 en Chiaia, de las mejores de Italia. Ve arreglado y con reserva.",q:"speakeasy cocktail"},
  {cat:"copas",nm:"Kestè",m:["fiesta"],d:"Bar con DJ en Largo San Giovanni Maggiore, frente a la universidad: la noche joven del centro.",q:"bar night Italy"},
  {cat:"copas",nm:"Baretti de Chiaia",m:["fiesta", "romantico"],d:"Los barecitos del Vico Belledonne y alrededores: la gente de Chiaia toma el spritz en la calle.",q:"aperitivo spritz"}
];
DB.tokio=[
  {cat:"desayuno",nm:"Mercado exterior de Tsukiji",m:["gastro", "cultural"],d:"Puestos de sushi, tortilla dulce (tamagoyaki) y ostras para desayunar. Ve pronto: a mediodía muchos ya han cerrado.",q:"Tsukiji Outer Market"},
  {cat:"desayuno",nm:"Kayaba Coffee (Yanaka)",m:["relax", "cultural"],d:"Cafetería de 1938 en una casa de madera de Yanaka: el sándwich de tortilla y el café de siempre.",q:"Kayaba Coffee"},
  {cat:"desayuno",nm:"Café de l'Ambre (Ginza)",m:["cultural", "romantico"],d:"Kissaten de 1948 donde solo se sirve café, con granos envejecidos durante años. Un Tokio que desaparece.",q:"Japanese kissaten coffee"},
  {cat:"desayuno",nm:"Onibus Coffee (Nakameguro)",m:["relax"],d:"Café de especialidad junto a las vías de Nakameguro; luego, paseo por el canal.",q:"Onibus Coffee"},
  {cat:"sight",nm:"Templo Senso-ji y Nakamise",m:["cultural", "foto"],d:"El templo más antiguo de Tokio, en Asakusa: la puerta del farolillo rojo y la calle de puestos de Nakamise. Gratis y abierto siempre.",q:"Sensō-ji"},
  {cat:"sight",nm:"Santuario Meiji",m:["cultural", "relax"],d:"Santuario sintoísta en medio de un bosque, a un paso de Harajuku. El silencio contrasta con la ciudad.",q:"Meiji Shrine"},
  {cat:"sight",nm:"Cruce de Shibuya",m:["foto", "fiesta"],kind:"plaza",d:"El cruce de peatones más famoso del mundo y la estatua de Hachiko. Mejor visto desde arriba (el Starbucks o Shibuya Sky).",q:"Shibuya Crossing"},
  {cat:"sight",nm:"Jardines del Este del Palacio Imperial",m:["relax", "cultural"],kind:"parque",d:"Los jardines sobre las ruinas del castillo de Edo, gratis. Cierran los lunes y los viernes.",q:"East Gardens of the Imperial Palace"},
  {cat:"sight",nm:"Parque de Ueno",m:["relax", "cultural"],d:"Parque con templos, estanque de lotos y los grandes museos de la ciudad. En primavera, los cerezos.",q:"Ueno Park"},
  {cat:"sight",nm:"Museo Nacional de Tokio",m:["cultural"],d:"El museo más antiguo de Japón: samuráis, kimonos, budas y grabados. Cierra los lunes.",q:"Tokyo National Museum"},
  {cat:"sight",nm:"Shinjuku Gyoen",m:["relax", "romantico"],kind:"parque",d:"Jardín enorme con zonas japonesa, inglesa y francesa; con pequeña entrada. Cierra los lunes.",q:"Shinjuku Gyoen"},
  {cat:"sight",nm:"Akihabara",m:["aventura", "compras"],kind:"barrio",d:"El barrio de la electrónica, el anime y los videojuegos: tiendas de varias plantas y salones recreativos.",q:"Akihabara"},
  {cat:"sight",nm:"Harajuku y Takeshita-dori",m:["compras", "foto"],kind:"barrio",d:"La calle de la moda joven y estrafalaria, crepes y tiendas pequeñas. Por la tarde no se cabe.",q:"Takeshita Street"},
  {cat:"sight",nm:"Omotesando",m:["compras", "foto"],kind:"barrio",d:"La avenida de árboles con edificios de grandes arquitectos (Tadao Ando, SANAA, Toyo Ito).",q:"Omotesando"},
  {cat:"sight",nm:"teamLab Planets",m:["aventura", "foto"],kind:"museo",d:"Museo de arte digital en el que se camina descalzo por agua y salas de luz. Entrada con hora: reserva online.",q:"teamLab Planets"},
  {cat:"sight",nm:"Tokyo Skytree",m:["foto", "aventura"],kind:"torre",d:"La torre más alta de Japón (634 m), en Oshiage: mirador a 350 m. Los días claros, el Fuji.",q:"Tokyo Skytree"},
  {cat:"sight",nm:"Torre de Tokio",m:["foto", "romantico"],d:"La torre roja y blanca de 1958, inspirada en la Eiffel, junto al templo Zojo-ji.",q:"Tokyo Tower"},
  {cat:"sight",nm:"Yanaka Ginza",m:["cultural", "relax", "foto"],kind:"barrio",d:"El barrio que sobrevivió a la guerra: calles de madera, templos y gatos. El Tokio antiguo.",q:"Yanaka Ginza"},
  {cat:"sight",nm:"Shimokitazawa",m:["compras", "relax", "fiesta"],kind:"barrio",d:"Barrio de tiendas de segunda mano, cafés, discos y pequeños teatros. Bohemio y muy local.",q:"Shimokitazawa"},
  {cat:"sight",nm:"Odaiba",m:["aventura", "relax"],kind:"barrio",d:"Isla artificial en la bahía con el Gundam gigante, una playa y vistas al Rainbow Bridge. Llega en el tren sin conductor Yurikamome.",q:"Odaiba"},
  {cat:"sight",nm:"Barrio de Ginza",m:["compras", "foto"],kind:"barrio",d:"Las grandes tiendas y los grandes almacenes; los fines de semana cortan la calle principal al tráfico.",q:"Ginza"},
  {cat:"sight",nm:"Excursión a Kamakura",m:["cultural", "relax"],d:"El Gran Buda de bronce, templos en el bosque y la playa, a una hora en tren JR desde Tokio.",q:"Kamakura Great Buddha"},
  {cat:"sight",nm:"Excursión a Nikko",m:["cultural", "aventura"],d:"Santuarios dorados entre cedros gigantes y cascadas en la montaña. Unas dos horas en tren: sal muy temprano.",q:"Nikkō Tōshō-gū"},
  {cat:"comida",nm:"Tonkatsu Maisen (Aoyama)",m:["gastro"],d:"El tonkatsu clásico en un antiguo baño público de Aoyama: chuleta empanada, col y arroz sin fin.",q:"tonkatsu"},
  {cat:"comida",nm:"Kanda Matsuya (soba)",m:["gastro", "cultural"],d:"Soba hecha a mano desde 1884 en una casa de madera de Kanda.",q:"soba noodles"},
  {cat:"comida",nm:"Asakusa Imahan (sukiyaki)",m:["gastro", "romantico"],d:"Sukiyaki de ternera wagyu desde 1895 en Asakusa. El menú del mediodía sale mucho más barato.",q:"sukiyaki"},
  {cat:"comida",nm:"Harajuku Gyoza Lou",m:["gastro"],d:"Gyoza a la plancha o hervidas y poco más, a un paso de Omotesando. Barato y rápido.",q:"gyoza"},
  {cat:"comida",nm:"Ameyoko (puestos de Ueno)",m:["gastro", "compras"],d:"El mercado callejero bajo las vías de Ueno: brochetas, marisco y fruta. Ruidoso y barato.",q:"Ameyoko"},
  {cat:"cena",nm:"Omoide Yokocho",m:["gastro", "fiesta"],d:"El callejón de los yakitori junto a la estación de Shinjuku: barras de seis taburetes y humo de brasa.",q:"Omoide Yokocho"},
  {cat:"cena",nm:"Tempura Tsunahachi (Shinjuku)",m:["gastro", "cultural"],d:"Tempura frita delante de ti desde 1923. Siéntate en la barra.",q:"tempura"},
  {cat:"cena",nm:"Ebisu Yokocho",m:["gastro", "fiesta"],d:"Un pasillo cubierto lleno de pequeños izakayas: se comparte barra y se acaba hablando con el de al lado.",q:"izakaya Tokyo"},
  {cat:"cena",nm:"Gonpachi Nishiazabu",m:["gastro", "romantico"],d:"El izakaya de madera que inspiró la escena de «Kill Bill»: brochetas, soba y sake.",q:"Gonpachi"},
  {cat:"atardecer",nm:"Shibuya Sky",m:["romantico", "foto"],d:"La azotea a 229 m sobre el cruce de Shibuya. La franja del atardecer se agota: reserva con días.",q:"Shibuya Sky"},
  {cat:"atardecer",nm:"Mirador del Gobierno Metropolitano",m:["foto", "relax"],d:"Miradores gratis a 202 m en el ayuntamiento de Shinjuku. Los días claros, el Fuji al atardecer.",q:"Tokyo Metropolitan Government Building"},
  {cat:"atardecer",nm:"Odaiba al atardecer (Rainbow Bridge)",m:["romantico", "relax"],d:"Desde la playa del parque marítimo de Odaiba, el Rainbow Bridge y los rascacielos encendiéndose.",q:"Rainbow Bridge Tokyo"},
  {cat:"copas",nm:"Golden Gai",m:["fiesta", "cultural"],d:"Seis callejones con 200 bares diminutos de seis plazas. Algunos cobran entrada (cover): mira el cartel.",q:"Golden Gai"},
  {cat:"copas",nm:"Nonbei Yokocho",m:["fiesta", "relax"],d:"El «callejón de los borrachos» junto a la estación de Shibuya: barras de cuatro taburetes y farolillos.",q:"Nonbei Yokocho"},
  {cat:"copas",nm:"Bar Benfiddich",m:["romantico"],d:"Coctelería mínima en Nishi-Shinjuku donde el barman muele hierbas de su propia granja. Una de las mejores de Asia.",q:"cocktail bar Japan"},
  {cat:"disco",nm:"WOMB",m:["fiesta"],d:"El club de techno y house de Shibuya, con una bola de espejos gigante. Abre de martes a sábado hasta las 4:30.",q:"WOMB Tokyo"}
];
Object.assign(COORDS,{"Café Central (Málaga)":[36.72116,-4.42151],"Casa Aranda":[36.71885,-4.42328],"Alcazaba de Málaga":[36.72245,-4.41643],"Castillo de Gibralfaro":[36.72339,-4.41182],"Teatro Romano de Málaga":[36.72127,-4.41683],"Catedral de Málaga":[36.72018,-4.41941],"Museo Picasso Málaga":[36.72155,-4.41828],"Casa Natal de Picasso":[36.72407,-4.41756],"Centre Pompidou Málaga":[36.71904,-4.41326],"Museo Carmen Thyssen Málaga":[36.7216,-4.42289],"Museo de Málaga (Palacio de la Aduana)":[36.71997,-4.41682],"Calle Larios y Plaza de la Constitución":[36.71967,-4.4216],"Muelle Uno y Palmeral de las Sorpresas":[36.71599,-4.4138],"Playa de la Malagueta":[36.71644,-4.41094],"Barrio del Soho (Málaga)":[36.71584,-4.42361],"Pedregalejo y El Palo":[36.72374,-4.3734],"Jardín Botánico de la Concepción":[36.76246,-4.42655],"Excursión al Caminito del Rey":[36.92813,-4.78222],"Excursión a Nerja":[36.74427,-3.8754],"Mercado de Atarazanas (barras)":[36.71841,-4.42406],"Casa Lola":[36.71973,-4.42039],"La Cosmopolita":[36.72188,-4.41996],"Chiringuito El Tintero":[36.71689,-4.34809],"El Pimpi":[36.7218,-4.41804],"Mesón de Cervantes":[36.72403,-4.41986],"El Cabra (Pedregalejo)":[36.72097,-4.37691],"José Carlos García":[36.71683,-4.41332],"Mirador de Gibralfaro":[36.72299,-4.40874],"Terraza del AC Palacio":[36.71917,-4.41954],"La Farola y el Muelle Uno":[36.71698,-4.4128],"Antigua Casa de Guardia":[36.71781,-4.42331],"La Tranca":[36.7242,-4.42155],"ZZ Pub":[36.72401,-4.42161],"Plaza de la Merced (terrazas)":[36.72338,-4.41754],"Velvet Club":[36.72248,-4.42152],"Theatro Club Málaga":[36.72245,-4.42131],"Café Iruña":[43.26246,-2.92809],"Café Bulevar":[43.25935,-2.92406],"Martina de Zuricalday":[43.26345,-2.9418],"Museo Guggenheim Bilbao":[43.26843,-2.93406],"Puppy y Mamá":[43.26769,-2.93451],"Casco Viejo (Siete Calles)":[43.26001,-2.92265],"Catedral de Santiago de Bilbao":[43.25721,-2.9237],"Plaza Nueva de Bilbao":[43.25901,-2.92269],"Museo de Bellas Artes de Bilbao":[43.26546,-2.9381],"Basílica de Begoña":[43.25876,-2.91374],"Puente Zubizuri":[43.26632,-2.9278],"Teatro Arriaga":[43.25947,-2.92501],"Azkuna Zentroa":[43.25969,-2.93712],"Paseo de la ría (Abandoibarra)":[43.26865,-2.93911],"Bilbao La Vieja y San Francisco":[43.25332,-2.92425],"Parque de Doña Casilda":[43.26579,-2.94172],"San Mamés y Museo del Athletic":[43.2642,-2.94939],"Mercado de la Ribera":[43.25555,-2.92434],"Excursión a San Juan de Gaztelugatxe":[43.44741,-2.78483],"Excursión al Puente Bizkaia":[43.32321,-3.01713],"Café Bar Bilbao":[43.25901,-2.92269],"Gure Toki":[43.25939,-2.92231],"Bar Txiriboga":[43.25785,-2.9254],"La Viña del Ensanche":[43.26164,-2.93274],"El Globo":[43.26194,-2.93266],"Sorginzulo":[43.25381,-2.91276],"Víctor Montes":[43.2589,-2.92232],"Nerua":[43.26886,-2.93255],"Mirador de Artxanda":[43.2713,-2.92253],"Parque Etxebarria":[43.26188,-2.91778],"Calle Licenciado Poza (pintxo-pote)":[43.2618,-2.93962],"Calle Ledesma":[43.26205,-2.9279],"Cotton Club Bilbao":[43.25981,-2.94052],"Kafe Antzokia":[43.26377,-2.92781],"Back&Stage":[43.26383,-2.92494],"Gran Caffè Gambrinus":[40.83672,14.24851],"Sfogliatella Mary":[40.83858,14.24849],"Scaturchio":[40.8482,14.25493],"Museo Arqueológico Nacional de Nápoles":[40.85361,14.25115],"Capilla Sansevero (Cristo velado)":[40.8493,14.25493],"Spaccanapoli":[40.84978,14.25945],"Via San Gregorio Armeno":[40.84978,14.25798],"Nápoles subterránea":[40.85108,14.25685],"Duomo de Nápoles":[40.85265,14.25987],"Monasterio de Santa Chiara":[40.84591,14.25261],"Piazza del Plebiscito":[40.83586,14.24857],"Palacio Real de Nápoles":[40.83648,14.25032],"Galleria Umberto I":[40.83851,14.24924],"Teatro di San Carlo":[40.83737,14.24981],"Castel Nuovo":[40.83832,14.25373],"Castel dell'Ovo":[40.82774,14.24803],"Castel Sant'Elmo y la Certosa":[40.84371,14.23925],"Museo de Capodimonte":[40.86703,14.25088],"Quartieri Spagnoli y el mural de Maradona":[40.84138,14.24511],"Lungomare Caracciolo":[40.82341,14.21917],"Catacumbas de San Gennaro":[40.86506,14.24736],"Excursión a Pompeya":[40.74997,14.4761],"Excursión al Vesubio":[40.8214,14.4262],"Excursión a Capri":[40.54884,14.22837],"L'Antica Pizzeria da Michele":[40.84975,14.26335],"Gino e Toto Sorbillo":[40.85039,14.25534],"Pizzeria Starita":[40.85592,14.24638],"Di Matteo":[40.85129,14.25802],"Tandem (ragù)":[40.84824,14.25633],"50 Kalò":[40.8317,14.22551],"Mimì alla Ferrovia":[40.85341,14.26726],"Antica Pizzeria Port'Alba":[40.84937,14.25171],"Borgo Marinari al atardecer":[40.82836,14.24848],"Belvedere de San Martino":[40.84483,14.23929],"Piazza Bellini":[40.84994,14.25218],"L'Antiquario":[40.83296,14.24224],"Kestè":[40.84586,14.25583],"Baretti de Chiaia":[40.83507,14.23956],"Mercado exterior de Tsukiji":[35.66539,139.77047],"Kayaba Coffee (Yanaka)":[35.72115,139.77077],"Café de l'Ambre (Ginza)":[35.66793,139.76229],"Onibus Coffee (Nakameguro)":[35.64318,139.69802],"Templo Senso-ji y Nakamise":[35.7134,139.79553],"Santuario Meiji":[35.67484,139.69963],"Cruce de Shibuya":[35.6595,139.7005],"Jardines del Este del Palacio Imperial":[35.6867,139.7574],"Parque de Ueno":[35.71529,139.77383],"Museo Nacional de Tokio":[35.71904,139.77597],"Shinjuku Gyoen":[35.68507,139.70955],"Akihabara":[35.70189,139.77437],"Harajuku y Takeshita-dori":[35.67116,139.70496],"Omotesando":[35.66517,139.71244],"teamLab Planets":[35.64938,139.78973],"Tokyo Skytree":[35.71005,139.81071],"Torre de Tokio":[35.65845,139.74554],"Yanaka Ginza":[35.72767,139.76532],"Shimokitazawa":[35.66168,139.66633],"Odaiba":[35.619,139.77936],"Jardín Hama-rikyu":[35.66018,139.76382],"Barrio de Ginza":[35.67201,139.76472],"Excursión a Kamakura":[35.3165,139.53573],"Excursión a Nikko":[36.75779,139.60038],"Tonkatsu Maisen (Aoyama)":[35.66797,139.71153],"Kanda Matsuya (soba)":[35.69612,139.76878],"Asakusa Imahan (sukiyaki)":[35.71392,139.79222],"Harajuku Gyoza Lou":[35.66756,139.70619],"Ameyoko (puestos de Ueno)":[35.71002,139.77454],"Omoide Yokocho":[35.69307,139.6995],"Tempura Tsunahachi (Shinjuku)":[35.6908,139.70342],"Ebisu Yokocho":[35.64815,139.71074],"Gonpachi Nishiazabu":[35.6602,139.72357],"Shibuya Sky":[35.65838,139.70222],"Mirador del Gobierno Metropolitano":[35.6895,139.69171],"Odaiba al atardecer (Rainbow Bridge)":[35.63108,139.77735],"Golden Gai":[35.69399,139.7047],"Nonbei Yokocho":[35.65999,139.70154],"Bar Benfiddich":[35.6895,139.6966],"WOMB":[35.65843,139.69505]});
EXTRAS.malaga=[{cat:"compras",nm:"Calle Larios y calle Nueva",m:["compras"],d:"Las calles de tiendas del centro, peatonales y de mármol.",q:"Calle Larios"}];
EXTRAS.napoles=[{cat:"foto",nm:"Estación de metro Toledo",m:["foto"],d:"La estación de metro más bonita de Europa según muchos: un pozo de mosaicos azules que imita el mar. Con un billete normal.",q:"Toledo metro station Naples"}];
COORDS["Calle Larios y calle Nueva"]=[36.7196,-4.4213];COORDS["Estación de metro Toledo"]=[40.8428,14.2489];
Object.assign(FARES,{malaga:"1,40 € (bus EMT)",bilbao:"~1-1,70 € (metro o Bilbobus; menos con Barik)",napoles:"billete Unico (~1,50 €)",tokio:"180-330 ¥ (metro)"});
Object.assign(CURR,{malaga:{eur:1,mult:.85},bilbao:{eur:1,mult:1},napoles:{eur:1,mult:.85},tokio:{sym:"¥",rate:165,step:100,mult:.95}});
Object.assign(ALIAS,{malaga:"malaga",bilbao:"bilbao",bilbo:"bilbao",napoles:"napoles",napoli:"napoles",naples:"napoles",tokio:"tokio",tokyo:"tokio"});
DESTINOS.forEach(d=>{if(d.n==="Tokio")d.key="tokio";});
DESTINOS.push({n:"Málaga",c:"España",fl:"🇪🇸",key:"malaga"},{n:"Bilbao",c:"España",fl:"🇪🇸",key:"bilbao"},{n:"Nápoles",c:"Italia",fl:"🇮🇹",key:"napoles"});
Object.assign(AUXQ,{napoles:"Nápoles",tokio:"Tokio",malaga:"Málaga",bilbao:"Bilbao"});
Object.assign(VENUEX,{
  "Alcazaba de Málaga":{busy:"A primera hora o a última; a mediodía en verano el sol aprieta.",bring:"Calzado cómodo: todo son rampas y escalones.",price:"Barata (unos 3,50 €; con el castillo, algo más)",tip:"Hay entrada combinada con Gibralfaro. Los domingos por la tarde es gratis."},
  "Excursión al Caminito del Rey":{busy:"Los turnos de primera hora son los más frescos.",bring:"Calzado cerrado, agua y algo de comer: no hay tiendas dentro. El casco te lo dan allí.",price:"Unos 10 € + el tren",tip:"Reserva en la web oficial con semanas en primavera y otoño. Tren de Cercanías/Media Distancia hasta El Chorro y bus lanzadera a la entrada norte."},
  "Museo Guggenheim Bilbao":{busy:"Abre a las 10:00: a primera hora o la última hora y media.",bring:"Nada especial; mochilas grandes, a consigna.",price:"€€",tip:"Compra online y date una vuelta por fuera al acabar: Puppy, la araña Mamá y el puente de La Salve."},
  "Excursión a San Juan de Gaztelugatxe":{busy:"En verano y fines de semana el acceso va con reserva (gratis) por franjas.",bring:"Calzado cómodo y agua: son 241 escalones de bajada… y de subida.",price:"Gratis (con reserva en temporada)",tip:"Toca tres veces la campana de la ermita y pide un deseo, como hacen todos."},
  "Capilla Sansevero (Cristo velado)":{busy:"Las franjas se agotan: reserva online con días.",bring:"La entrada en el móvil.",price:"€€",tip:"Baja a la cripta a ver las «máquinas anatómicas», esqueletos con el sistema circulatorio."},
  "Excursión a Pompeya":{busy:"Entra a primera hora: a mediodía, calor y grupos.",bring:"Agua, gorra y calzado cómodo; hay muy poca sombra.",price:"Unos 18-22 €",tip:"La Circumvesuviana desde Garibaldi para en Pompei Scavi, a la puerta. Ve al Museo Arqueológico de Nápoles para ver lo que se sacó de allí."},
  "L'Antica Pizzeria da Michele":{busy:"A la hora de comer hay cola en la calle: coge número en la puerta.",bring:"Paciencia.",price:"€",tip:"Pide la marinara si quieres probar lo de verdad sin queso."},
  "Golden Gai":{busy:"Desde las 21:00; los bares son tan pequeños que se llenan con seis personas.",bring:"Efectivo: muchos cobran «cover» (500-1.000 ¥) además de la copa.",price:"€€",tip:"Mira el cartel de la puerta: algunos solo aceptan clientes habituales y otros reciben encantados a extranjeros."},
  "Shibuya Sky":{busy:"La franja del atardecer se agota con días: reserva.",bring:"Nada suelto: arriba se guardan mochilas y gorras en taquillas.",price:"€€",tip:"Mira la hora de la puesta de sol y reserva la entrada 40 minutos antes."},
  "Mercado exterior de Tsukiji":{busy:"De 7:00 a 10:00 está en su mejor momento; muchos puestos cierran pronto y algunos domingos y miércoles.",bring:"Efectivo.",price:"€-€€",tip:"No se come andando: quédate junto al puesto donde has comprado."},
});
Object.assign(TRANSIT,{
  malaga:"El centro, el puerto y la Malagueta se hacen andando. A Gibralfaro sube en el bus 35 y a Pedregalejo y El Palo, en el 11. Desde el aeropuerto, tren de Cercanías C1 (unos 15 minutos) hasta el centro.",
  bilbao:"Tarjeta Barik para metro, tranvía, Bilbobus y funicular: sale bastante más barato que el billete sencillo. Casco Viejo, Ensanche y Guggenheim se hacen andando junto a la ría; el metro de Foster lleva a la costa (Getxo, Puente Bizkaia).",
  napoles:"El centro histórico se hace andando, y el metro línea 1 tiene estaciones que son museos (Toledo, Università). Al Vomero, los funiculares. A Pompeya, la Circumvesuviana desde Garibaldi; a Capri, ferry desde Molo Beverello. Cuidado al cruzar: las motos no paran.",
  tokio:"Tarjeta Suica o Pasmo (también en el móvil) para metro, trenes JR y buses: tocas y pasas. La línea JR Yamanote da la vuelta a los barrios clave. El último tren sale sobre las 0:30; las discotecas cierran con el primero, hacia las 5:00.",
});
Object.assign(KEYCC,{malaga:"ES",bilbao:"ES",napoles:"IT",tokio:"JP"});
BOOK.push([/caminito del rey/i,"2-4 semanas","Entrada con hora: en primavera y otoño se agota."],[/gaztelugatxe/i,"unos días (en temporada)","De junio a octubre y en festivos, el acceso va con reserva gratuita por franjas."],[/sansevero/i,"unos días","Entrada con hora; se agota."],[/pompeya/i,"unos días","Online te ahorras la cola de taquilla."],[/vesubio/i,"unos días","Entrada al cráter solo online y con hora."],[/teamlab/i,"1-2 semanas","Entrada con hora."],[/shibuya sky/i,"unos días","La franja del atardecer se agota antes."],[/museo guggenheim/i,"opcional","Online te saltas la cola."],[/^nerua$|jos[eé] carlos garc/i,"2-3 semanas","Estrella Michelin: pocas mesas."]);
CLOSED.push([/museo guggenheim/i,1,"los lunes (salvo en verano y algunos festivos)"],[/bellas artes de bilbao/i,2,"los martes"],[/pompidou m[aá]laga/i,2,"los martes"],[/carmen thyssen/i,1,"los lunes"],[/caminito del rey/i,1,"casi todos los lunes"],[/mercado de atarazanas/i,0,"los domingos"],[/arqueol[oó]gico nacional de n[aá]poles/i,2,"los martes"],[/sansevero/i,2,"los martes"],[/palacio real de n[aá]poles/i,3,"los miércoles"],[/palacio imperial/i,[1,5],"los lunes y los viernes"],[/shinjuku gyoen/i,1,"los lunes"]);
HOURS.unshift([/museo guggenheim/i,"10:00","20:00","19:00"],[/alcazaba de m[aá]laga|gibralfaro/i,"09:00","20:00","18:00"],[/museo picasso m[aá]laga/i,"10:00","19:00","18:00"],[/mercado de atarazanas/i,"08:00","15:00"],[/arqueol[oó]gico nacional de n[aá]poles/i,"09:00","19:30"],[/sansevero/i,"09:00","18:30"],[/palacio imperial/i,"09:00","17:00","16:00"],[/museo nacional de tokio/i,"09:30","17:00"],[/shinjuku gyoen/i,"09:00","18:00","16:00"],[/tokyo skytree/i,"10:00","22:00"],[/teamlab/i,"09:00","22:00"],[/mercado exterior de tsukiji/i,"06:00","14:00"]);
CLUBN.unshift([/velvet club/i,[4,5,6]],[/^womb$/i,[2,3,4,5,6]]);
DB.tokio.push(
  {cat:"desayuno",nm:"Kagetsudo (Asakusa)",m:["gastro"],d:"El melonpan gigante recién hecho de Asakusa, a dos pasos del Senso-ji. Desayuno dulce y barato.",q:"melonpan"},
  {cat:"comida",nm:"Ginza Kagari",m:["gastro"],d:"Ramen de caldo cremoso de pollo (tori paitan) en un callejón de Ginza. Cola rápida y cuenco perfecto.",q:"tori paitan ramen"},
  {cat:"cena",nm:"Ginza Bairin",m:["gastro","cultural"],d:"Tonkatsu desde 1927 en Ginza: chuleta empanada jugosa y el katsudon de la casa.",q:"tonkatsu"},
  {cat:"cena",nm:"Hoppy-dori (Asakusa)",m:["gastro","fiesta"],d:"La calle de los izakayas con mesas en la acera: guiso de ternera (nikomi), brochetas y «hoppy», la bebida barata de siempre.",q:"izakaya street"},
  {cat:"copas",nm:"Kamiya Bar",m:["cultural","fiesta"],d:"El bar más antiguo de Tokio (1880), en Asakusa: pide un Denki Bran, el licor de la casa, y una cerveza para rebajarlo.",q:"Kamiya Bar Asakusa"});
DB.tokio.push({cat:"comida",nm:"Tokyo Ramen Street",m:["gastro"],d:"Ocho tiendas de ramen famosas en el sótano de la estación de Tokio, lado Yaesu. Perfecta para comer al llegar o entre visitas.",q:"ramen Tokyo"});
DB.malaga.push({cat:"atardecer",nm:"Baños del Carmen",m:["romantico","relax"],d:"Antiguo balneario de 1918 frente al mar: chiringuito con mesas sobre la arena y el atardecer sobre la bahía. Antes, paseo por Pedregalejo, el barrio de pescadores de al lado (bus 11 desde el centro).",q:"Baños del Carmen Málaga"});
Object.assign(COORDS,{"Kagetsudo (Asakusa)":[35.7115,139.79604],"Ginza Kagari":[35.67227,139.7652],"Ginza Bairin":[35.66954,139.76278],"Hoppy-dori (Asakusa)":[35.71376,139.79422],"Kamiya Bar":[35.71092,139.7975],"Tokyo Ramen Street":[35.68037,139.76787],"Baños del Carmen":[36.72121,-4.38086]});
DURX.push([/teatro romano de m[aá]laga/i,30]);
DURX.push([/museo guggenheim/i,150],[/arqueol[oó]gico nacional de n[aá]poles/i,150],[/sansevero/i,45],[/n[aá]poles subterr/i,90],[/teamlab/i,120],[/museo nacional de tokio/i,120],[/alcazaba de m[aá]laga/i,90],[/puppy y mam/i,20]);
HILLHOW.push(
  [/gibralfaro/i,"Bus 35 desde el Paseo del Parque hasta la puerta del castillo; bajar andando por el camino junto a la muralla es precioso."],
  [/alcazaba de m[aá]laga/i,"Ascensor desde la calle Guillén Sotelo (detrás del Ayuntamiento) hasta la parte alta de la Alcazaba."],
  [/artxanda/i,"Funicular de Artxanda desde la plaza del Funicular (va con la tarjeta Barik): tres minutos."],
  [/bego[ñn]a|etxebarria/i,"Ascensor de Begoña desde la calle Esperanza, junto al Casco Viejo."],
  [/sant'?elmo|san martino|vomero/i,"Funicular Centrale desde Via Toledo (o el de Montesanto) hasta el Vomero, con el billete normal, y unos minutos andando."]);

/* ============ GUÍAS HECHAS A MANO: montaña (Chamonix, Interlaken) y playa (Palma, Santorini) — coordenadas de OpenStreetMap; temporadas y cierres revisados en nov. 2026 ============ */
DB.palma=[
  {cat:"desayuno",nm:"Ca'n Joan de s'Aigo",m:["gastro", "cultural"],d:"Chocolate espeso y ensaimadas en una granja de 1700 en pleno casco antiguo. Pide también el helado de almendra.",q:"ensaimada"},
  {cat:"desayuno",nm:"Forn des Teatre",m:["gastro", "foto"],d:"Horno de fachada modernista junto a la plaza Weyler: ensaimadas y cocas para llevar.",q:"Forn des Teatre"},
  {cat:"desayuno",nm:"Bar Bosch",m:["gastro"],d:"El café de toda la vida en la plaza de Joan Carles I: un llonguet y un cortado viendo pasar Palma.",q:"Spanish cafe terrace"},
  {cat:"sight",nm:"Catedral de Mallorca (La Seu)",m:["cultural", "foto", "romantico"],d:"La catedral gótica sobre el mar, con el baldaquino de Gaudí y la intervención de Barceló. Los domingos no se visita (solo misas).",q:"Palma Cathedral"},
  {cat:"sight",nm:"Palau de l'Almudaina",m:["cultural"],kind:"palacio",d:"El palacio real junto a la catedral, antigua alcazaba árabe. Patrimonio Nacional: cierra los lunes.",q:"Royal Palace of La Almudaina"},
  {cat:"sight",nm:"Castell de Bellver",m:["cultural", "foto", "aventura"],kind:"palacio",d:"El único castillo circular de España, en lo alto de un bosque sobre la bahía. Gratis los domingos.",q:"Bellver Castle"},
  {cat:"sight",nm:"Es Baluard Museu",m:["cultural", "foto"],kind:"museo",d:"Arte moderno dentro del baluarte renacentista de la muralla; la terraza da a la bahía. Cierra los lunes.",q:"Es Baluard"},
  {cat:"sight",nm:"Fundació Miró Mallorca",m:["cultural"],kind:"museo",d:"Los talleres donde Miró pintó sus últimos 30 años, en Cala Major. Ve en bus o taxi.",q:"Fundació Pilar i Joan Miró"},
  {cat:"sight",nm:"Banys Àrabs de Palma",m:["cultural", "relax"],kind:"monumento",d:"Unos baños árabes del siglo X con su sala de cúpula y un jardín tranquilo en el barrio de la Calatrava.",q:"Arab Baths Palma"},
  {cat:"sight",nm:"Basílica de Sant Francesc",m:["cultural"],d:"Iglesia gótica con uno de los claustros más bonitos de Mallorca; aquí está enterrado Ramon Llull.",q:"Basilica of Sant Francesc Palma"},
  {cat:"sight",nm:"Casco antiguo de Palma (patios y Born)",m:["cultural", "foto", "romantico"],kind:"barrio",d:"Calles de piedra con patios señoriales escondidos tras los portones, hasta el Passeig del Born.",q:"Palma old town"},
  {cat:"sight",nm:"Barrio de Santa Catalina",m:["gastro", "fiesta", "foto"],kind:"barrio",d:"El antiguo barrio de pescadores: mercado, bares y restaurantes de moda. Por la noche, el más animado.",q:"Santa Catalina Palma"},
  {cat:"sight",nm:"Playa de Can Pere Antoni",m:["relax", "aventura"],kind:"playa",d:"La playa urbana más cercana al centro, con la catedral de fondo. Para un baño sin coger nada.",q:"Can Pere Antoni beach"},
  {cat:"sight",nm:"Portixol y Ciutat Jardí",m:["relax", "romantico"],kind:"playa",d:"Paseo marítimo hacia el este: el puertecito de Portixol, chiringuitos y la playa de Ciutat Jardí.",q:"Portixol Palma"},
  {cat:"sight",nm:"Excursión a Valldemossa",m:["cultural", "romantico", "foto"],d:"El pueblo de la sierra de Tramuntana con la Cartuja donde vivieron Chopin y George Sand. Bus 203 desde la estación (unos 30 min).",q:"Valldemossa"},
  {cat:"sight",nm:"Excursión a Sóller en el tren de Sóller",m:["aventura", "foto", "romantico"],d:"El tren de madera de 1912 cruza la Tramuntana hasta Sóller; luego el tranvía baja al puerto.",q:"Ferrocarril de Sóller"},
  {cat:"sight",nm:"Excursión a la playa de Es Trenc",m:["relax", "aventura"],kind:"playa",d:"Arena blanca y agua turquesa en una playa virgen del sur. En verano, ve temprano: el aparcamiento se llena.",q:"Es Trenc"},
  {cat:"comida",nm:"Mercat de l'Olivar (barras)",m:["gastro", "cultural"],d:"El mercado de toda la vida de Palma: barras de pescado, ostras y tapas. Cierra los domingos.",q:"Mercat de l'Olivar"},
  {cat:"comida",nm:"Celler Sa Premsa",m:["gastro", "cultural"],d:"Celler de 1958 con barricas gigantes: frito mallorquín, tumbet y lechona como en casa.",q:"Mallorcan food tumbet"},
  {cat:"comida",nm:"La Bodeguilla",m:["gastro"],d:"Tapas y vinos mallorquines en la calle Sant Jaume, a dos pasos del Born.",q:"tapas bar Spain"},
  {cat:"cena",nm:"Patrón Lunares",m:["gastro", "fiesta"],d:"Antigua cofradía de pescadores de Santa Catalina reconvertida en restaurante de producto con mucho ambiente.",q:"seafood restaurant Spain"},
  {cat:"cena",nm:"Marc Fosh",m:["gastro", "romantico"],lux:true,d:"Cocina mediterránea con estrella Michelin en un antiguo convento del centro. Reserva con tiempo.",q:"fine dining restaurant"},
  {cat:"atardecer",nm:"Dalt Murada al atardecer",m:["romantico", "foto", "relax"],d:"El paseo sobre la muralla, entre la catedral y el mar: la bahía se tiñe de naranja con La Seu iluminada detrás.",q:"Palma Cathedral sunset"},
  {cat:"copas",nm:"Abaco",m:["romantico", "cultural"],d:"Coctelería barroca en un palacete del siglo XVII, con fruta amontonada y música clásica. Cara, pero única.",q:"Abaco Palma"},
  {cat:"copas",nm:"Bares de Santa Catalina",m:["fiesta", "gastro"],d:"Las calles Fábrica y Sant Magí: terrazas, vermut y copas hasta tarde.",q:"Santa Catalina bars night"},
  {cat:"disco",nm:"Fitz Mallorca",m:["fiesta"],d:"El club del Paseo Marítimo, en el local del mítico Tito's, con terraza sobre la bahía (abrió en julio de 2026).",q:"nightclub Mallorca"}
];
DB.chamonix=[
  {cat:"desayuno",nm:"Moody Coffee Roasters",m:["relax", "gastro"],d:"Café de especialidad tostado en el valle: buen sitio para el café antes de subir a la montaña.",q:"specialty coffee"},
  {cat:"desayuno",nm:"Le Fournil Chamoniard",m:["gastro"],d:"Panadería del centro: croissants, pan de montaña y bocadillos para llevar a la excursión.",q:"french bakery croissant"},
  {cat:"sight",nm:"Aiguille du Midi",m:["aventura", "foto"],kind:"mirador",d:"El teleférico sube a 3.842 m en 20 minutos: el Mont Blanc de frente y el «Pas dans le Vide», un cubo de cristal sobre el vacío. Reserva la hora de subida.",q:"Aiguille du Midi"},
  {cat:"sight",nm:"Tren de Montenvers y Mar de Glace",m:["aventura", "cultural", "foto"],kind:"mirador",d:"El tren de cremallera sube al mayor glaciar de Francia; se baja a una gruta excavada en el hielo. Verás cuánto ha retrocedido.",q:"Mer de Glace"},
  {cat:"sight",nm:"Le Brévent",m:["aventura", "foto", "romantico"],kind:"mirador",d:"Telecabina y teleférico hasta 2.525 m, enfrente del Mont Blanc: la vista más completa del macizo.",q:"Le Brévent"},
  {cat:"sight",nm:"Lac Blanc",m:["aventura", "relax", "foto"],kind:"parque",d:"La ruta de montaña más bonita del valle: desde el telesilla de La Flégère, unas 2 h de subida hasta un lago con el Mont Blanc reflejado. Calzado de montaña y agua.",q:"Lac Blanc Chamonix"},
  {cat:"sight",nm:"Centro de Chamonix",m:["cultural", "foto", "compras"],kind:"barrio",d:"La calle del Doctor Paccard, la iglesia de Saint-Michel y la estatua de Balmat y Saussure señalando la cumbre.",q:"Chamonix town"},
  {cat:"sight",nm:"Musée Alpin de Chamonix",m:["cultural"],kind:"museo",d:"La historia del alpinismo y del valle en un antiguo hotel de 1900. Pequeño y muy bien contado.",q:"Musée Alpin Chamonix"},
  {cat:"sight",nm:"Lac des Gaillands",m:["relax", "aventura"],kind:"parque",d:"Un lago con el Mont Blanc reflejado y una pared de escalada para aprender; a 15 minutos andando del centro.",q:"Lac des Gaillands"},
  {cat:"sight",nm:"Bois du Bouchet",m:["relax"],kind:"parque",d:"El gran parque del valle junto al río Arve: paseo llano entre abetos, con vistas a las agujas.",q:"Chamonix forest Arve"},
  {cat:"sight",nm:"Cascade du Dard",m:["aventura", "relax"],kind:"parque",d:"Paseo corto por el bosque hasta una cascada, desde el pie de la telecabina del Glaciar de los Bossons.",q:"Cascade du Dard"},
  {cat:"sight",nm:"Excursión a Annecy",m:["romantico", "cultural", "foto"],d:"La «Venecia de los Alpes»: canales, el Palacio de la Isla y un lago turquesa. Una hora y media en coche o bus.",q:"Annecy"},
  {cat:"comida",nm:"La Calèche",m:["gastro", "cultural"],d:"Cocina saboyana en una casa llena de objetos de montaña: tartiflette y fondue en el centro.",q:"tartiflette"},
  {cat:"comida",nm:"Munchie",m:["gastro"],d:"Cocina de fusión en una casa de madera del centro: el plan para cuando estés harto del queso.",q:"fusion restaurant"},
  {cat:"cena",nm:"Le Monchu",m:["gastro", "romantico"],d:"Fondue, raclette y pierrade junto a la iglesia: la cena saboyana de manual.",q:"raclette"},
  {cat:"atardecer",nm:"Lac des Gaillands al atardecer",m:["romantico", "foto", "relax"],d:"Cuando el sol baja, el Mont Blanc se pone rosa y se refleja en el lago. El último rato de luz es el mejor.",q:"Mont Blanc alpenglow"},
  {cat:"copas",nm:"MBC (Micro Brasserie de Chamonix)",m:["fiesta", "gastro"],d:"Cervecería artesanal con música en directo, llena de esquiadores y alpinistas.",q:"craft beer bar"},
  {cat:"copas",nm:"Chambre Neuf",m:["fiesta"],d:"El après-ski de siempre, enfrente de la estación: cerveza, mesas y gente bailando encima.",q:"apres ski bar"},
  {cat:"copas",nm:"Elevation 1904",m:["fiesta", "relax"],d:"Bar de alpinistas frente a la estación, con terraza y ambiente de montaña.",q:"mountain bar"}
];
DB.interlaken=[
  {cat:"desayuno",nm:"Café Schuh",m:["gastro", "romantico"],d:"Pastelería y chocolatería de 1818 frente a la gran pradera del Höhematte, con terraza y vistas al Jungfrau.",q:"Swiss pastry chocolate"},
  {cat:"sight",nm:"Harder Kulm",m:["foto", "romantico", "aventura"],kind:"mirador",d:"Funicular de 10 minutos al mirador de Interlaken: los dos lagos a los pies y Eiger, Mönch y Jungfrau enfrente.",q:"Harder Kulm"},
  {cat:"sight",nm:"Höhematte",m:["relax", "foto"],kind:"parque",d:"La gran pradera del centro, donde aterrizan los parapentes con las cumbres nevadas de fondo.",q:"Höhematte Interlaken"},
  {cat:"sight",nm:"Unterseen (casco antiguo)",m:["cultural", "foto"],kind:"barrio",d:"El pueblo antiguo al otro lado del río Aare: casas de madera, la iglesia y la plaza del mercado.",q:"Unterseen"},
  {cat:"sight",nm:"Cuevas de San Beato",m:["aventura", "cultural"],kind:"cueva",d:"Un kilómetro de cuevas con cascadas subterráneas sobre el lago de Thun, a 15 minutos en bus. Abren de primavera a otoño.",q:"St. Beatus Caves"},
  {cat:"sight",nm:"Crucero por el lago de Brienz",m:["relax", "romantico", "foto"],kind:"crucero",d:"Los barcos de línea cruzan el lago turquesa hasta Iseltwald y Brienz. Va con muchos pases de transporte.",q:"Lake Brienz boat"},
  {cat:"sight",nm:"Iseltwald",m:["romantico", "foto"],kind:"barrio",d:"Pueblo diminuto en una península del lago de Brienz, con su embarcadero famoso. Bus 103 desde Interlaken Ost.",q:"Iseltwald"},
  {cat:"sight",nm:"Excursión al Jungfraujoch",m:["aventura", "foto"],d:"El «Top of Europe»: tren de cremallera hasta 3.454 m dentro del Eiger, el glaciar Aletsch y el Palacio de Hielo. Caro: reserva con tiempo y mira el parte.",q:"Jungfraujoch"},
  {cat:"sight",nm:"Excursión al valle de Lauterbrunnen",m:["aventura", "foto", "relax"],d:"El valle de las 72 cascadas: la de Staubbach cae junto al pueblo y, de abril a noviembre, las de Trümmelbach rugen dentro de la montaña.",q:"Lauterbrunnen"},
  {cat:"sight",nm:"Excursión a Grindelwald First",m:["aventura", "foto"],d:"Telecabina desde Grindelwald hasta First: la pasarela colgada del First Cliff Walk y, en verano, el lago Bachalpsee a una hora andando.",q:"Grindelwald First"},
  {cat:"sight",nm:"Excursión a Schynige Platte",m:["aventura", "relax", "foto"],d:"Tren de cremallera de 1893 hasta un jardín alpino con vistas al Eiger, Mönch y Jungfrau. Solo en verano.",q:"Schynige Platte"},
  {cat:"comida",nm:"Hüsi Bierhaus",m:["gastro", "fiesta"],d:"Cervecería con decenas de cervezas suizas y cocina de pub, en el centro.",q:"Swiss beer pub"},
  {cat:"comida",nm:"Restaurant Bebbis",m:["gastro", "cultural"],d:"Cocina suiza tradicional (rösti, fondue, schnitzel) en un comedor de madera junto al Höhematte.",q:"rösti"},
  {cat:"cena",nm:"Restaurant Goldener Anker",m:["gastro"],d:"Restaurante y sala de conciertos de toda la vida: carne a la piedra y cocina suiza.",q:"Swiss restaurant fondue"},
  {cat:"cena",nm:"Restaurante del Harder Kulm",m:["romantico", "gastro"],d:"Cenar en el mirador, con los lagos a los pies; se sube en el funicular. Solo en temporada.",q:"Harder Kulm restaurant"},
  {cat:"atardecer",nm:"Pasarela de los dos lagos (Harder Kulm)",m:["romantico", "foto"],d:"La plataforma sobre el vacío del Harder Kulm al caer el sol, con las cumbres rosadas enfrente.",q:"Harder Kulm Two Lakes Bridge"},
  {cat:"atardecer",nm:"Orilla del lago de Thun en Neuhaus",m:["relax", "romantico"],d:"La playa de Neuhaus, a las afueras: el sol se pone sobre el lago de Thun.",q:"Lake Thun sunset"}
];
DB.santorini=[
  {cat:"desayuno",nm:"Mama's House (Fira)",m:["gastro"],d:"Desayunos copiosos en una terraza de Fira: tortitas, huevos y yogur griego con miel.",q:"greek yogurt honey breakfast"},
  {cat:"sight",nm:"Oia y su castillo",m:["romantico", "foto"],kind:"barrio",d:"El pueblo de casas blancas y cúpulas azules colgado de la caldera. Por la mañana se pasea sin gente.",q:"Oia Santorini"},
  {cat:"sight",nm:"Fira y el paseo de la caldera",m:["foto", "compras", "romantico"],kind:"barrio",d:"La capital, sobre el acantilado: el paseo junto al borde con el volcán enfrente, tiendas y la escalera al puerto viejo.",q:"Fira Santorini"},
  {cat:"sight",nm:"Ruta por la caldera de Fira a Oia",m:["aventura", "foto"],kind:"barrio",d:"10 km por el borde del acantilado pasando por Firostefani e Imerovigli (3-4 h). Sal temprano: casi no hay sombra.",q:"Fira to Oia hike"},
  {cat:"sight",nm:"Imerovigli y la roca de Skaros",m:["aventura", "foto", "romantico"],kind:"mirador",d:"El balcón de la caldera, con un sendero que baja hasta la roca de Skaros, donde hubo un castillo veneciano.",q:"Skaros Rock"},
  {cat:"sight",nm:"Pyrgos",m:["cultural", "foto", "relax"],kind:"barrio",d:"Pueblo de interior en lo alto de una colina, con calles laberínticas y vistas a toda la isla; mucha menos gente que Oia.",q:"Pyrgos Santorini"},
  {cat:"sight",nm:"Museo de la Thera Prehistórica",m:["cultural"],kind:"museo",d:"Los frescos y objetos de Akrotiri, la ciudad que sepultó el volcán, en Fira.",q:"Museum of Prehistoric Thera"},
  {cat:"sight",nm:"Yacimiento de Akrotiri",m:["cultural", "aventura"],kind:"ruinas",d:"Una ciudad de la Edad del Bronce conservada bajo la ceniza, cubierta por una gran estructura. Mira el horario: en invierno es más corto.",q:"Akrotiri archaeological site"},
  {cat:"sight",nm:"Playa Roja",m:["foto", "relax"],kind:"playa",d:"Acantilado de roca roja junto a Akrotiri; se llega por un sendero corto (ojo con los desprendimientos: respeta los carteles).",q:"Red Beach Santorini"},
  {cat:"sight",nm:"Playa de Perissa",m:["relax", "aventura"],kind:"playa",d:"Arena volcánica negra y aguas limpias, con chiringuitos y la montaña Mesa Vouno detrás.",q:"Perissa beach"},
  {cat:"sight",nm:"Playa de Kamari",m:["relax"],kind:"playa",d:"Playa de arena negra con un paseo lleno de cafés, al pie de la antigua Thera.",q:"Kamari beach"},
  {cat:"sight",nm:"Bahía de Ammoudi",m:["romantico", "foto", "relax"],kind:"barrio",d:"El puertecito al pie de Oia, con tabernas de pescado sobre el agua; se baja por 300 escalones.",q:"Ammoudi Bay"},
  {cat:"sight",nm:"Catamarán por la caldera",m:["romantico", "relax", "aventura"],kind:"crucero",d:"Navegación por la caldera con baño en las aguas termales del volcán y comida a bordo. Solo en temporada.",q:"Santorini catamaran"},
  {cat:"comida",nm:"Lucky's Souvlakis",m:["gastro"],d:"Pita gyros y souvlaki baratos en una ventana de Fira: lo que comen los de la isla.",q:"souvlaki gyros"},
  {cat:"comida",nm:"Pitogyros (Oia)",m:["gastro"],d:"Gyros y souvlaki en el corazón de Oia, para comer rico sin pagar las vistas.",q:"gyros pita"},
  {cat:"cena",nm:"Metaxi Mas",m:["gastro", "romantico"],d:"Taberna en Exo Gonia, lejos de los turistas, con la mejor cocina cretense y de la isla. Reserva: siempre llena.",q:"Greek taverna dinner"},
  {cat:"cena",nm:"Ammoudi Fish Tavern",m:["romantico", "gastro"],d:"Pescado a la parrilla con las mesas casi en el agua, al pie de Oia.",q:"grilled fish Greece"},
  {cat:"cena",nm:"Melitini (Oia)",m:["gastro", "romantico"],d:"Meze griegos para compartir en una terraza de Oia.",q:"meze Greek"},
  {cat:"atardecer",nm:"Atardecer en el castillo de Oia",m:["romantico", "foto"],d:"El atardecer más famoso de Grecia. Llega al menos una hora antes para pillar sitio, o míralo desde una terraza.",q:"Oia sunset"},
  {cat:"atardecer",nm:"Santo Wines al atardecer",m:["romantico", "gastro", "relax"],d:"Bodega sobre la caldera: cata de assyrtiko y vinsanto con la puesta de sol.",q:"Santo Wines"},
  {cat:"disco",nm:"Koo Club",m:["fiesta"],d:"La discoteca más conocida de la isla, en Fira, con pista al aire libre. Solo en temporada.",q:"nightclub outdoor"}
];
Object.assign(COORDS,{"Ca'n Joan de s'Aigo":[39.57271,2.64384],"Forn des Teatre":[39.57171,2.65089],"Bar Bosch":[39.57128,2.64742],"Catedral de Mallorca (La Seu)":[39.56747,2.64817],"Palau de l'Almudaina":[39.56798,2.6472],"Castell de Bellver":[39.56386,2.61878],"Es Baluard Museu":[39.57017,2.64103],"Fundació Miró Mallorca":[39.55531,2.61026],"Banys Àrabs de Palma":[39.56681,2.65099],"Basílica de Sant Francesc":[39.56899,2.6531],"Casco antiguo de Palma (patios y Born)":[39.57036,2.64671],"Barrio de Santa Catalina":[39.57137,2.63749],"Playa de Can Pere Antoni":[39.56252,2.66197],"Portixol y Ciutat Jardí":[39.56307,2.6722],"Excursión a Valldemossa":[39.71085,2.62303],"Excursión a Sóller en el tren de Sóller":[39.7663,2.71505],"Excursión a la playa de Es Trenc":[39.34357,2.98543],"Mercat de l'Olivar (barras)":[39.57387,2.6535],"Celler Sa Premsa":[39.57585,2.65001],"La Bodeguilla":[39.5717,2.64715],"Patrón Lunares":[39.57293,2.63689],"Marc Fosh":[39.57364,2.65132],"Dalt Murada al atardecer":[39.56712,2.64732],"Abaco":[39.56896,2.64516],"Bares de Santa Catalina":[39.57312,2.63554],"Fitz Mallorca":[39.56361,2.62723],"Moody Coffee Roasters":[45.91956,6.86903],"Le Fournil Chamoniard":[45.91662,6.86258],"Aiguille du Midi":[45.91821,6.87018],"Tren de Montenvers y Mar de Glace":[45.93437,6.91573],"Le Brévent":[45.93444,6.84585],"Lac Blanc":[45.98262,6.88886],"Centro de Chamonix":[45.92355,6.86975],"Musée Alpin de Chamonix":[45.92403,6.87126],"Lac des Gaillands":[45.91384,6.84871],"Bois du Bouchet":[45.93116,6.88058],"Cascade du Dard":[45.90362,6.86283],"Excursión a Annecy":[45.89923,6.12888],"La Calèche":[45.9228,6.86906],"Munchie":[45.92445,6.87041],"Le Monchu":[45.92258,6.87015],"Lac des Gaillands al atardecer":[45.91384,6.84871],"MBC (Micro Brasserie de Chamonix)":[45.92733,6.87575],"Chambre Neuf":[45.92281,6.87312],"Elevation 1904":[45.92298,6.87326],"Café Schuh":[46.68547,7.85671],"Harder Kulm":[46.69558,7.86285],"Höhematte":[46.68601,7.85733],"Unterseen (casco antiguo)":[46.68717,7.84964],"Cuevas de San Beato":[46.68467,7.78231],"Crucero por el lago de Brienz":[46.69045,7.869],"Iseltwald":[46.71046,7.96346],"Excursión al Jungfraujoch":[46.54758,7.97897],"Excursión al valle de Lauterbrunnen":[46.5939,7.9078],"Excursión a Grindelwald First":[46.62427,8.03675],"Excursión a Schynige Platte":[46.65226,7.91117],"Hüsi Bierhaus":[46.6861,7.85462],"Restaurant Bebbis":[46.68396,7.85213],"Restaurant Goldener Anker":[46.68619,7.85265],"Restaurante del Harder Kulm":[46.69968,7.85614],"Pasarela de los dos lagos (Harder Kulm)":[46.69968,7.85614],"Orilla del lago de Thun en Neuhaus":[46.68539,7.82195],"Mama's House (Fira)":[36.41723,25.43267],"Oia y su castillo":[36.46221,25.37573],"Fira y el paseo de la caldera":[36.41727,25.43242],"Ruta por la caldera de Fira a Oia":[36.4274,25.42828],"Imerovigli y la roca de Skaros":[36.43121,25.42504],"Pyrgos":[36.3826,25.45015],"Museo de la Thera Prehistórica":[36.4165,25.43258],"Yacimiento de Akrotiri":[36.35179,25.40349],"Playa Roja":[36.34734,25.39482],"Playa de Perissa":[36.35233,25.47235],"Playa de Kamari":[36.37615,25.48063],"Bahía de Ammoudi":[36.46041,25.37107],"Catamarán por la caldera":[36.33749,25.43496],"Lucky's Souvlakis":[36.41727,25.43242],"Pitogyros (Oia)":[36.46259,25.37788],"Metaxi Mas":[36.38795,25.45736],"Ammoudi Fish Tavern":[36.46062,25.37023],"Melitini (Oia)":[36.46267,25.38088],"Atardecer en el castillo de Oia":[36.46018,25.37302],"Santo Wines al atardecer":[36.38757,25.43651],"Koo Club":[36.419,25.43159]});
Object.assign(LOCALES,{CH:{n:"Suiza",bk:"08:30",lunch:"12:00",dinner:"19:00",night:"21:30",club:"23:30",tz:1,dst:1,tip:"El servicio va incluido: como mucho se redondea.",meal:"Se come de 11:30 a 13:30 y se cena desde las 18:30-19:00; en los pueblos de montaña las cocinas cierran pronto."}});
Object.assign(KEYCC,{palma:"ES",chamonix:"FR",interlaken:"CH",santorini:"GR"});
Object.assign(FARES,{palma:"billete de bus EMT (~2 €)",chamonix:"bus del valle gratis con la «carte d'hôte» de tu alojamiento",interlaken:"bus local gratis con la Interlaken Guest Card de tu alojamiento",santorini:"~2-3 € (bus KTEL)"});
Object.assign(CURR,{palma:{eur:1,mult:1},chamonix:{eur:1,mult:1.2},interlaken:{sym:"CHF",rate:.94,step:1,mult:1.6},santorini:{eur:1,mult:1.1}});
Object.assign(ALIAS,{palma:"palma","palma de mallorca":"palma",mallorca:"palma",chamonix:"chamonix","chamonix-mont-blanc":"chamonix","chamonix mont blanc":"chamonix",interlaken:"interlaken",santorini:"santorini",santorin:"santorini",thira:"santorini"});
Object.assign(AUXQ,{palma:"Palma",chamonix:"Chamonix-Mont-Blanc",interlaken:"Interlaken",santorini:"Santorini"});
DESTINOS.forEach(d=>{if(d.n==="Santorini")d.key="santorini";});
DESTINOS.push({n:"Palma de Mallorca",c:"España",fl:"🇪🇸",key:"palma"},{n:"Chamonix",c:"Francia",fl:"🇫🇷",key:"chamonix"},{n:"Interlaken",c:"Suiza",fl:"🇨🇭",key:"interlaken"});
Object.assign(TRANSIT,{
  palma:"El casco antiguo se hace andando. Bus EMT para Santa Catalina, Bellver, Portixol y el aeropuerto (línea A1). Para la sierra de Tramuntana, bus TIB o el tren de Sóller desde la plaza de España.",
  chamonix:"Con la «carte d'hôte» que te da el alojamiento, los buses del valle y el tren de Chamonix a Vallorcine son gratis. Los teleféricos se pagan aparte (el Mont Blanc Multipass sale a cuenta si subes a dos o más). Mira el parte: con nubes arriba no se ve nada.",
  interlaken:"Con la Interlaken Guest Card de tu alojamiento, el bus local es gratis. Para el valle de Lauterbrunnen, Grindelwald y el Jungfraujoch, los trenes salen de Interlaken Ost: mira si te compensa el Jungfrau Travel Pass. Todo va puntual: no apures los transbordos.",
  santorini:"Los buses KTEL salen de Fira a Oia, las playas y Akrotiri (se paga en el bus, en efectivo). Para moverte a tu aire, quad o coche de alquiler (aparcar en Oia al atardecer es casi imposible). De noviembre a marzo casi todo cierra.",
});
SEASON.push(
  [/aiguille du midi/i,[1,2,3,4,5,6,7,8,9,10,12],"todo el año salvo noviembre (mantenimiento)"],
  [/montenvers|mar de glace/i,[1,2,3,4,5,6,7,8,9,10,12],"todo el año salvo noviembre"],
  [/br[eé]vent/i,[1,2,3,4,6,7,8,9,10,12],"de junio a octubre y en la temporada de esquí (diciembre a abril)"],
  [/^lac blanc$/i,[6,7,8,9],"de junio a septiembre (con nieve, solo con experiencia de montaña)"],
  [/cascade du dard/i,[5,6,7,8,9,10],"de mayo a octubre"],
  [/harder kulm|dos lagos/i,[4,5,6,7,8,9,10,11],"de abril a noviembre"],
  [/schynige platte/i,[6,7,8,9,10],"de junio a octubre"],
  [/san beato/i,[4,5,6,7,8,9,10,11],"de abril a noviembre (aprox.)"],
  [/catamar[aá]n por la caldera/i,[4,5,6,7,8,9,10],"de abril a octubre"],
  [/koo club/i,[5,6,7,8,9,10],"de mayo a octubre"],
  [/ammoudi fish|melitini|pitogyros|santo wines/i,[4,5,6,7,8,9,10],"de abril a octubre (en invierno muchos cierran)"],
  [/playa de perissa|playa de kamari|playa roja|playa de es trenc/i,[5,6,7,8,9,10],"de mayo a octubre (para bañarse)"]);
CLOSED.push([/es baluard/i,1,"los lunes"],[/almudaina/i,1,"los lunes"],[/catedral de mallorca/i,0,"los domingos (solo misas)"],[/mercat de l'olivar/i,0,"los domingos"]);
BOOK.push([/aiguille du midi/i,"unos días (1-2 semanas en verano)","Subida con hora asignada: en temporada alta se agota."],[/jungfraujoch/i,"unos días","En verano, reserva plaza en el tren; y mira el parte: con nubes no se ve nada."],[/catamar[aá]n/i,"unos días","Plazas limitadas, sobre todo al atardecer."],[/metaxi mas/i,"unos días","Siempre lleno."],[/marc fosh/i,"2-3 semanas","Estrella Michelin: pocas mesas."]);
DURX.push([/aiguille du midi/i,210],[/montenvers/i,180],[/br[eé]vent/i,180],[/^lac blanc$/i,300],[/harder kulm$/i,120],[/akrotiri/i,90],[/catamar[aá]n/i,300],[/caldera de fira a oia/i,240],[/oia y su castillo/i,120],[/san beato/i,90],[/castell de bellver/i,90]);
HILLHOW.push(
  [/castell de bellver/i,"Sube andando por el bosque desde la calle de Bellver (unos 20 min de cuesta) o en taxi hasta la puerta."],
  [/aiguille du midi/i,"Teleférico desde la plaza de la Aiguille du Midi, en el centro: unos 20 minutos hasta arriba (con transbordo en el Plan de l'Aiguille)."],
  [/montenvers|mar de glace/i,"Tren de cremallera del Montenvers, desde su estación junto a la de tren de Chamonix: 20 minutos."],
  [/br[eé]vent/i,"Telecabina de Planpraz desde lo alto del centro y teleférico hasta el Brévent."],
  [/^lac blanc$/i,"Telesilla de La Flégère desde Les Praz (bus del valle) y 1 h 30-2 h de subida a pie."],
  [/harder kulm|dos lagos/i,"Funicular Harderbahn desde Interlaken Ost: 10 minutos."],
  [/skaros|imerovigli/i,"Bus de Fira a Imerovigli y bajada a pie por escaleras hasta la roca (luego toca subirlas)."]);
Object.assign(VENUEX,{
  "Aiguille du Midi":{busy:"Sube en el primer teleférico (desde las 8:00) o a última hora: a media mañana hay colas largas.",bring:"Abrigo, gafas de sol y crema aunque abajo haga calor: arriba puede haber -10 °C. Si te mareas con la altura, sube despacio.",price:"Unos 75-80 € ida y vuelta (adulto)",tip:"Mira las webcams antes de pagar: con nubes arriba no se ve nada. El billete tiene hora de subida."},
  "Tren de Montenvers y Mar de Glace":{busy:"A primera hora o después de comer.",bring:"Calzado cómodo: hay unos 500 escalones hasta la gruta de hielo (y vuelta).",price:"Unos 40 € (adulto)",tip:"Fíjate en los carteles con los años: marcan hasta dónde llegaba el glaciar. Impresiona."},
  "Excursión al Jungfraujoch":{busy:"Sal en los primeros trenes: a mediodía arriba hay mucha gente.",bring:"Abrigo, gafas de sol y crema. A 3.454 m te cansas antes: ve despacio.",price:"Unos 200-240 CHF ida y vuelta (~210-255 €; menos con abonos)",tip:"Si va a estar nublado, cámbialo por Grindelwald First o el Harder Kulm: no merece la pena pagar para ver niebla."},
  "Harder Kulm":{busy:"Al atardecer se llena; por la mañana, tranquilo.",bring:"Una chaqueta: arriba refresca.",price:"Unos 40 CHF ida y vuelta (~43 €)",tip:"Desde la pasarela se ven los dos lagos a la vez. El restaurante de arriba merece una cena en temporada."},
  "Atardecer en el castillo de Oia":{busy:"Una hora antes del ocaso ya no cabe nadie; en verano, más.",bring:"Paciencia y agua.",price:"Gratis",tip:"Para verlo sin agobios, ve al molino de Oia o a una terraza de Imerovigli: el atardecer es el mismo."},
  "Catedral de Mallorca (La Seu)":{busy:"A primera hora (abre a las 10:00) o a última; en crucero hay colas a media mañana.",bring:"Hombros cubiertos.",price:"€€",tip:"En una mañana de sol, la luz del rosetón mayor se proyecta en la pared de enfrente; el 2 de febrero y el 11 de noviembre forma un «8» de luz que la gente va a ver."},
  "Castell de Bellver":{busy:"Por la mañana o a última hora con la luz del atardecer sobre la bahía.",bring:"Agua: la subida tiene cuesta.",price:"Unos 4 € (gratis los domingos)",tip:"Sube a la azotea de la torre: es la mejor vista de Palma."},
});


/* ============ GUÍAS HECHAS A MANO: Nueva York, Marrakech, San Sebastián y Dubrovnik — coordenadas de OpenStreetMap; cierres y temporadas revisados en nov. 2026 ============ */
DB.nuevayork=[
  {cat:"desayuno",nm:"Russ & Daughters",m:["gastro", "cultural"],d:"La tienda judía de ahumados de Houston Street, abierta desde 1914: bagel con salmón y queso crema para llevar.",q:"bagel lox"},
  {cat:"desayuno",nm:"Ess-a-Bagel",m:["gastro"],d:"Bagels enormes hechos cada mañana en la Tercera Avenida. Hay cola, pero va rápida.",q:"bagel New York"},
  {cat:"desayuno",nm:"Clinton St. Baking Company",m:["gastro", "romantico"],d:"Las tortitas de arándanos más famosas de la ciudad, en el Lower East Side. Los fines de semana, espera larga.",q:"pancakes"},
  {cat:"sight",nm:"Estatua de la Libertad y Ellis Island",m:["cultural", "foto"],kind:"monumento",d:"El ferry sale de Castle Clinton, en Battery Park, y para en las dos islas. Compra el billete en la web oficial (Statue City Cruises); el pedestal y la corona tienen cupo.",q:"Statue of Liberty"},
  {cat:"sight",nm:"Central Park",m:["relax", "romantico", "aventura"],kind:"parque",d:"Bethesda Terrace, Bow Bridge, el lago y Strawberry Fields. Mejor en bici o andando de sur a norte.",q:"Central Park"},
  {cat:"sight",nm:"Metropolitan Museum of Art (Met)",m:["cultural"],kind:"museo",d:"Uno de los grandes museos del mundo: el templo de Dendur, los Vermeer y la azotea en verano. Cierra los miércoles.",q:"Metropolitan Museum of Art"},
  {cat:"sight",nm:"MoMA",m:["cultural", "foto"],kind:"museo",d:"Van Gogh, Picasso, Warhol y el mejor diseño del siglo XX. Abre todos los días; los viernes por la tarde se llena.",q:"Museum of Modern Art"},
  {cat:"sight",nm:"Empire State Building",m:["foto", "romantico"],kind:"mirador",d:"El mirador clásico, en la planta 86, abierto hasta tarde. De noche, Manhattan iluminado.",q:"Empire State Building"},
  {cat:"sight",nm:"Top of the Rock",m:["foto"],kind:"mirador",d:"El mirador del Rockefeller Center: desde aquí sale el Empire State en la foto, con Central Park detrás.",q:"Top of the Rock"},
  {cat:"sight",nm:"Memorial y Museo del 11-S",m:["cultural"],kind:"museo",d:"Las dos fuentes donde estaban las Torres Gemelas (gratis) y el museo bajo tierra. El museo cierra los martes.",q:"9/11 Memorial"},
  {cat:"sight",nm:"Puente de Brooklyn",m:["foto", "romantico", "aventura"],kind:"puente",d:"Crúzalo andando de Brooklyn a Manhattan para tener el skyline delante. Temprano, sin gente.",q:"Brooklyn Bridge"},
  {cat:"sight",nm:"High Line",m:["relax", "foto"],kind:"parque",d:"Una antigua vía de tren elevada convertida en parque, de Chelsea a Hudson Yards.",q:"High Line"},
  {cat:"sight",nm:"Grand Central Terminal",m:["cultural", "foto"],kind:"monumento",d:"El vestíbulo con el techo de constelaciones y la galería de los susurros junto al Oyster Bar.",q:"Grand Central Terminal"},
  {cat:"sight",nm:"Times Square",m:["foto", "fiesta"],kind:"plaza",d:"Las pantallas gigantes. Basta con pasar de noche: de día no tiene gracia.",q:"Times Square"},
  {cat:"sight",nm:"Museo Americano de Historia Natural",m:["cultural"],kind:"museo",d:"Los dinosaurios, la ballena azul y el planetario. Ideal con niños.",q:"American Museum of Natural History"},
  {cat:"sight",nm:"Greenwich Village y SoHo",m:["foto", "compras", "romantico"],kind:"barrio",d:"Calles de casas bajas, Washington Square, escaleras de incendios y tiendas en edificios de hierro.",q:"Greenwich Village"},
  {cat:"sight",nm:"DUMBO",m:["foto", "romantico"],kind:"barrio",d:"La foto del puente de Manhattan entre los edificios de ladrillo de Washington Street, y el paseo junto al río.",q:"DUMBO Brooklyn"},
  {cat:"sight",nm:"Ferry de Staten Island",m:["foto", "relax"],kind:"crucero",d:"Gratis, 25 minutos de ida: pasa junto a la Estatua de la Libertad con el skyline de fondo.",q:"Staten Island Ferry"},
  {cat:"sight",nm:"Catedral de San Patricio de Nueva York",m:["cultural"],kind:"iglesia",d:"La catedral neogótica de la Quinta Avenida, frente al Rockefeller Center.",q:"St. Patrick's Cathedral New York"},
  {cat:"sight",nm:"Biblioteca Pública de Nueva York",m:["cultural", "foto"],kind:"museo",d:"La sala de lectura Rose y los leones de la escalera, en la Quinta Avenida con Bryant Park detrás.",q:"New York Public Library"},
  {cat:"sight",nm:"Harlem",m:["cultural", "gastro"],kind:"barrio",d:"El Apollo, las casas de piedra rojiza y, el domingo por la mañana, misa góspel (con respeto: es una iglesia).",q:"Harlem"},
  {cat:"comida",nm:"Katz's Delicatessen",m:["gastro", "cultural"],d:"El sándwich de pastrami de toda la vida, desde 1888. Guarda el ticket que te dan en la puerta.",q:"pastrami sandwich"},
  {cat:"comida",nm:"Joe's Pizza (Carmine St)",m:["gastro"],d:"La porción de pizza neoyorquina por excelencia, para comer de pie en el Village.",q:"New York pizza slice"},
  {cat:"comida",nm:"Chelsea Market",m:["gastro", "compras"],kind:"mercado",d:"Un mercado cubierto en una antigua fábrica de galletas: tacos, langosta, ramen y panaderías. Sale a la High Line.",q:"Chelsea Market"},
  {cat:"comida",nm:"Xi'an Famous Foods",m:["gastro"],d:"Fideos estirados a mano con cordero al comino, picantes y baratos. Varios locales; el de Chinatown es el original de Manhattan.",q:"Chinese noodles"},
  {cat:"cena",nm:"Balthazar",m:["gastro", "romantico"],d:"La brasserie parisina del SoHo: ostras, steak frites y ambiente de película. Reserva.",q:"Balthazar SoHo"},
  {cat:"cena",nm:"Nom Wah Tea Parlor",m:["gastro", "cultural"],d:"Dim sum en la casa de té más antigua de Chinatown (1920), en la curva de Doyers Street.",q:"dim sum"},
  {cat:"cena",nm:"Peter Luger",m:["gastro"],lux:true,d:"El asador de Williamsburg desde 1887: chuletón para dos y servicio a la antigua. Reserva con tiempo.",q:"porterhouse steak"},
  {cat:"atardecer",nm:"Brooklyn Bridge Park",m:["romantico", "foto", "relax"],kind:"parque",d:"Desde el muelle 1, el sol cae detrás de Manhattan con el puente de Brooklyn a la derecha.",q:"Brooklyn Bridge Park"},
  {cat:"atardecer",nm:"Gantry Plaza State Park",m:["romantico", "foto"],kind:"parque",d:"Al otro lado del East River, en Long Island City: el Empire State y la ONU enfrente, con mucha menos gente.",q:"Gantry Plaza State Park"},
  {cat:"desayuno",nm:"Sarabeth's Central Park South",m:["gastro", "romantico"],d:"Desayuno clásico neoyorquino frente a Central Park: huevos Benedict, mermeladas caseras y tortitas.",q:"eggs benedict"},
  {cat:"comida",nm:"Grand Central Oyster Bar",m:["gastro", "cultural"],d:"Ostras y clam chowder bajo las bóvedas de azulejo del sótano de Grand Central, desde 1913.",q:"Grand Central Oyster Bar"},
  {cat:"comida",nm:"Fraunces Tavern",m:["gastro", "cultural"],d:"La taberna de 1762 donde Washington se despidió de sus oficiales: comida de pub en el distrito financiero.",q:"Fraunces Tavern"},
  {cat:"comida",nm:"Juliana's Pizza",m:["gastro"],d:"Pizza de horno de carbón en DUMBO, a los pies del puente de Brooklyn.",q:"coal oven pizza"},
  {cat:"cena",nm:"Keens Steakhouse",m:["gastro", "cultural"],d:"El asador de 1885 junto al Madison Square Garden, con miles de pipas de arcilla en el techo. Pide la chuleta de cordero.",q:"Keens Steakhouse"},
  {cat:"cena",nm:"Carmine's (Times Square)",m:["gastro"],d:"Cocina italoamericana en raciones para compartir, a un paso de los teatros de Broadway.",q:"Italian American family style"},
  {cat:"copas",nm:"The Campbell",m:["fiesta", "romantico"],d:"El antiguo despacho de un magnate de los años 20 dentro de Grand Central, convertido en bar de cócteles.",q:"The Campbell Grand Central"},
  {cat:"copas",nm:"Bemelmans Bar",m:["fiesta", "romantico", "cultural"],d:"El bar del hotel Carlyle, con murales del autor de Madeline y piano en directo. Clásico y caro.",q:"Bemelmans Bar"},
  {cat:"copas",nm:"The Dead Rabbit",m:["fiesta", "gastro"],d:"Un pub irlandés de cócteles en el distrito financiero, de los más premiados del mundo.",q:"cocktail bar"},
  {cat:"copas",nm:"Please Don't Tell (PDT)",m:["fiesta", "romantico"],d:"El bar escondido: se entra por la cabina telefónica de Crif Dogs, en el East Village. Mejor reservar.",q:"speakeasy"},
  {cat:"copas",nm:"Westlight",m:["fiesta", "romantico", "foto"],d:"Azotea en lo alto del hotel William Vale, en Williamsburg, con Manhattan entero delante.",q:"rooftop bar Brooklyn"},
  {cat:"disco",nm:"Le Bain",m:["fiesta"],d:"El club de la azotea del hotel The Standard, sobre la High Line: house, vistas al Hudson y una piscina en la pista. Mayores de 21.",q:"nightclub New York"},
  {cat:"disco",nm:"House of Yes",m:["fiesta"],d:"El club más libre de Bushwick (Brooklyn): acróbatas, fiestas temáticas y disfraces. Mira el programa antes.",q:"party Brooklyn"}
];
DB.marrakech=[
  {cat:"desayuno",nm:"Café des Épices",m:["gastro", "foto"],d:"Terraza sobre la plaza de las especias (Rahba Kedima): té a la menta y desayuno marroquí con el zoco despertando.",q:"Marrakech rooftop cafe"},
  {cat:"desayuno",nm:"Bacha Coffee",m:["gastro", "romantico"],d:"El café del palacio Dar el Bacha: un salón de 1910 con más de 200 cafés. Suele haber cola.",q:"Bacha Coffee"},
  {cat:"sight",nm:"Plaza Jemaa el-Fna",m:["cultural", "foto", "gastro"],kind:"plaza",d:"El corazón de la medina: de día, zumos y encantadores de serpientes; al caer la tarde, humo de los puestos de comida y cuentacuentos.",q:"Jemaa el-Fnaa"},
  {cat:"sight",nm:"Jardín Majorelle",m:["relax", "foto", "romantico"],kind:"parque",d:"El jardín azul que salvó Yves Saint Laurent. Las entradas solo se venden en su web, con hora: cómpralas antes.",q:"Jardin Majorelle"},
  {cat:"sight",nm:"Museo Yves Saint Laurent",m:["cultural", "foto"],kind:"museo",d:"Junto al Majorelle: vestidos, bocetos y el edificio de ladrillo que imita un tejido. Cierra los miércoles.",q:"Musée Yves Saint Laurent Marrakech"},
  {cat:"sight",nm:"Palacio de la Bahía",m:["cultural", "foto"],kind:"palacio",d:"Patios, techos de cedro pintado y zellige del siglo XIX. Ve a primera hora: a media mañana llegan los grupos.",q:"Bahia Palace"},
  {cat:"sight",nm:"Medersa Ben Youssef",m:["cultural", "foto"],kind:"monumento",d:"La antigua escuela coránica, restaurada en 2022: el patio de estuco y madera es de lo más bonito de Marruecos.",q:"Ben Youssef Madrasa"},
  {cat:"sight",nm:"Tumbas Saadíes",m:["cultural"],kind:"monumento",d:"El mausoleo de la dinastía saadí, tapiado durante siglos y redescubierto en 1917. La sala de las doce columnas tiene cola.",q:"Saadian Tombs"},
  {cat:"sight",nm:"Palacio El Badi",m:["cultural", "foto"],kind:"ruinas",d:"Las ruinas inmensas del palacio del sultán al-Mansur, con cigüeñas en las murallas. Sube a la terraza.",q:"El Badi Palace"},
  {cat:"sight",nm:"Mezquita Koutoubia",m:["cultural", "foto"],kind:"monumento",d:"El minarete del siglo XII que se ve desde toda la ciudad. Por dentro no se visita si no eres musulmán; los jardines, sí.",q:"Koutoubia Mosque"},
  {cat:"sight",nm:"Zocos de la medina",m:["compras", "foto", "cultural"],kind:"mercado",d:"Babuchas, alfombras, cerámica y lámparas, cada oficio en su calle. Regatea con calma y sin prisa.",q:"Marrakech souk"},
  {cat:"sight",nm:"Le Jardin Secret",m:["relax", "foto"],kind:"parque",d:"Un riad del siglo XVI con jardín islámico restaurado en plena medina: silencio a dos pasos de los zocos. Sube a la torre.",q:"Le Jardin Secret Marrakech"},
  {cat:"sight",nm:"Maison de la Photographie",m:["cultural", "foto"],kind:"museo",d:"Fotos de Marruecos de 1870 a 1960 en una casa de la medina, con terraza.",q:"Maison de la Photographie Marrakech"},
  {cat:"sight",nm:"Mellah (barrio judío)",m:["cultural"],kind:"barrio",d:"El antiguo barrio judío junto al Palacio de la Bahía: la sinagoga Lazama y el mercado de especias.",q:"Mellah Marrakech"},
  {cat:"sight",nm:"Hammam en Les Bains de Marrakech",m:["relax", "romantico"],kind:"termas",d:"Baño de vapor y exfoliación con jabón negro en un spa con hammam junto a la muralla. Reserva hora.",q:"hammam"},
  {cat:"sight",nm:"Jardines de la Menara",m:["relax", "foto"],kind:"parque",d:"El estanque del siglo XII con el pabellón y el Atlas nevado detrás en invierno. Está a las afueras: ve en taxi.",q:"Menara Gardens"},
  {cat:"sight",nm:"Excursión al valle del Ourika",m:["aventura", "relax"],d:"A una hora, en el Atlas: pueblos bereberes y la subida a las cascadas de Setti Fatma (calzado cómodo).",q:"Ourika Valley"},
  {cat:"sight",nm:"Excursión al desierto de Agafay",m:["aventura", "romantico", "foto"],d:"Desierto de piedra a 40 minutos: paseo en camello o quad y cena en un campamento al atardecer.",q:"Agafay desert"},
  {cat:"comida",nm:"Café Nomad",m:["gastro", "foto"],d:"Cocina marroquí actualizada en una azotea sobre la plaza de las especias.",q:"Moroccan tagine"},
  {cat:"comida",nm:"Chez Lamine Hadj Mustapha",m:["gastro", "cultural"],d:"Mechoui: cordero asado durante horas en un horno bajo tierra, servido al peso con comino y pan. Al mediodía.",q:"mechoui"},
  {cat:"comida",nm:"Le Jardin",m:["gastro", "relax"],d:"Un riad lleno de plantas en el zoco: comida marroquí ligera bajo los árboles.",q:"Moroccan riad restaurant"},
  {cat:"cena",nm:"Al Fassia",m:["gastro", "cultural"],d:"Cocina de Fez de las de siempre, en Gueliz, llevada por mujeres desde 1987. Pide la paletilla y reserva.",q:"Moroccan cuisine"},
  {cat:"cena",nm:"Le Foundouk",m:["gastro", "romantico"],d:"Un antiguo caravasar de la medina con terraza: velas, tajines y cocina francesa.",q:"Le Foundouk Marrakech"},
  {cat:"cena",nm:"Puestos de comida de Jemaa el-Fna",m:["gastro", "cultural"],d:"Cena barata en los bancos de la plaza: caracoles, harira y brochetas. Elige un puesto lleno de gente del lugar.",q:"Jemaa el-Fnaa food stalls"},
  {cat:"atardecer",nm:"Le Grand Balcon du Café Glacier",m:["foto", "romantico"],d:"La terraza más alta sobre la plaza: el sol cae detrás de la Koutoubia mientras se encienden los puestos. Hay que tomar algo.",q:"Jemaa el-Fnaa sunset"},
  {cat:"copas",nm:"Kabana",m:["fiesta", "romantico"],d:"Azotea con cócteles frente a la Koutoubia, a dos minutos de la plaza. Es de los pocos sitios de la medina que sirven alcohol.",q:"rooftop bar Marrakech"},
  {cat:"copas",nm:"Le Salama",m:["fiesta", "gastro"],d:"Bar-restaurante de tres plantas con terraza junto a Jemaa el-Fna; música en directo por la noche.",q:"Le Salama Marrakech"},
  {cat:"disco",nm:"Theatro",m:["fiesta"],d:"El club de la zona de Hivernage, en un antiguo teatro, con espectáculos y DJ. Entrada cara; vestir arreglado.",q:"nightclub Marrakech"}
];
DB.sansebastian=[
  {cat:"desayuno",nm:"Pastelería Otaegui",m:["gastro", "cultural"],d:"La pastelería más antigua de la ciudad (1886): pantxineta y un café en la Parte Vieja.",q:"pastry"},
  {cat:"desayuno",nm:"Old Town Coffee",m:["gastro"],d:"Café de especialidad y bollería casera en la calle Reyes Católicos, junto a la catedral del Buen Pastor.",q:"specialty coffee"},
  {cat:"sight",nm:"Playa de La Concha",m:["relax", "romantico", "foto"],kind:"playa",d:"La bahía con la isla de Santa Clara en medio. El paseo y su barandilla blanca, de punta a punta.",q:"La Concha beach"},
  {cat:"sight",nm:"Monte Igueldo",m:["foto", "romantico"],kind:"mirador",d:"El funicular de 1912 sube al mirador con la bahía entera a tus pies, y arriba hay un parque de atracciones antiguo.",q:"Monte Igueldo"},
  {cat:"sight",nm:"Monte Urgull",m:["foto", "aventura", "cultural"],kind:"mirador",d:"Sube por los caminos del bosque desde el puerto hasta el castillo de la Mota y el Sagrado Corazón.",q:"Monte Urgull"},
  {cat:"sight",nm:"Parte Vieja",m:["cultural", "gastro", "foto"],kind:"barrio",d:"Calles estrechas llenas de bares de pintxos entre la plaza de la Constitución y Santa María.",q:"Parte Vieja Donostia"},
  {cat:"sight",nm:"Peine del Viento",m:["foto", "romantico"],kind:"monumento",d:"Las esculturas de Chillida clavadas en las rocas al final de Ondarreta; con mar de fondo, el agua sale por los agujeros del suelo.",q:"Peine del Viento"},
  {cat:"sight",nm:"San Telmo Museoa",m:["cultural"],kind:"museo",d:"Historia vasca en un convento del siglo XVI con los lienzos dorados de Sert. Cierra los lunes.",q:"San Telmo Museoa"},
  {cat:"sight",nm:"Aquarium de San Sebastián",m:["cultural", "relax"],kind:"zoo",d:"El túnel bajo el tanque de tiburones y el museo naval, al final del puerto. Bien para un día de lluvia.",q:"Aquarium Donostia"},
  {cat:"sight",nm:"Basílica de Santa María del Coro",m:["cultural", "foto"],kind:"iglesia",d:"La fachada barroca al fondo de la calle 31 de Agosto, encajada contra el monte Urgull.",q:"Basilica of Santa María del Coro"},
  {cat:"sight",nm:"Palacio de Miramar",m:["relax", "foto"],kind:"parque",d:"Los jardines del palacio de veraneo de la reina María Cristina, entre La Concha y Ondarreta. Gratis.",q:"Miramar Palace"},
  {cat:"sight",nm:"Gros y playa de Zurriola",m:["relax", "foto", "aventura"],kind:"playa",d:"El barrio surfero: el Kursaal de Moneo, olas para surfear y bares de pintxos con menos turistas.",q:"Zurriola beach"},
  {cat:"sight",nm:"Tabakalera",m:["cultural", "foto"],kind:"museo",d:"La antigua fábrica de tabaco convertida en centro de cultura contemporánea. Sube a la azotea: es gratis y la vista es de las mejores.",q:"Tabakalera"},
  {cat:"sight",nm:"Catedral del Buen Pastor",m:["cultural"],kind:"iglesia",d:"La catedral neogótica en el centro del ensanche, con su torre de 75 metros.",q:"Buen Pastor Cathedral San Sebastian"},
  {cat:"sight",nm:"Isla de Santa Clara",m:["relax", "aventura"],kind:"parque",d:"La barca sale del puerto (junto al Aquarium) cada media hora en verano: merendero, faro y una playita. Solo de junio a septiembre.",q:"Santa Clara island"},
  {cat:"sight",nm:"Excursión a Hondarribia",m:["cultural", "gastro", "foto"],d:"El casco amurallado y el barrio de pescadores de La Marina, con sus balcones de colores. A 30 minutos en bus.",q:"Hondarribia"},
  {cat:"sight",nm:"Excursión a Getaria",m:["gastro", "foto", "relax"],d:"El pueblo de Elkano y Balenciaga (con su museo): pescado a la parrilla y txakoli entre viñedos sobre el mar.",q:"Getaria"},
  {cat:"comida",nm:"Bar Nestor",m:["gastro"],d:"Solo dos tortillas al día, a las 13:00 y a las 20:00: apúntate antes en la barra. Y la txuleta.",q:"tortilla de patatas"},
  {cat:"comida",nm:"La Cuchara de San Telmo",m:["gastro"],d:"Pintxos calientes hechos al momento: carrillera, foie y risotto de idiazábal. Pide en la barra.",q:"pintxos"},
  {cat:"comida",nm:"Gandarias",m:["gastro"],d:"Barra llena a cualquier hora y comedor detrás: solomillo, txangurro y el pintxo de jamón.",q:"pintxos bar"},
  {cat:"cena",nm:"Borda Berri",m:["gastro"],d:"Pintxos calientes de cocina: oreja, kebab de pulpo y risotto de hongos. Pequeño y siempre lleno.",q:"pintxos"},
  {cat:"cena",nm:"Ganbara",m:["gastro"],d:"Las setas de temporada a la plancha con yema y el txangurro. En la barra o en el comedor de abajo.",q:"wild mushrooms"},
  {cat:"cena",nm:"Arzak",m:["gastro", "romantico"],lux:true,d:"Tres estrellas Michelin desde 1989: la cocina vasca de Juan Mari y Elena Arzak. Reserva con semanas.",q:"Arzak"},
  {cat:"atardecer",nm:"Paseo Nuevo",m:["romantico", "foto", "relax"],d:"El paseo que rodea el monte Urgull por el lado del mar: olas contra el muro y el sol cayendo sobre Igueldo.",q:"Paseo Nuevo San Sebastian"},
  {cat:"atardecer",nm:"Mirador de Ulía",m:["romantico", "foto", "aventura"],kind:"mirador",d:"Al otro lado de Gros: subida a pie entre árboles hasta la vista de toda la ciudad con La Concha al fondo.",q:"Monte Ulia"},
  {cat:"copas",nm:"Museo del Whisky",m:["fiesta"],d:"Bar de copas en el Boulevard con miles de botellas en las vitrinas.",q:"whisky bar"},
  {cat:"copas",nm:"Dabadaba",m:["fiesta", "cultural"],d:"Sala de conciertos y club en el barrio de Egia: lo más interesante de la noche donostiarra.",q:"concert club"},
  {cat:"disco",nm:"Bataplan",m:["fiesta"],d:"La discoteca de toda la vida, sobre la arena de La Concha (desde 1979). Sobre todo los sábados; en verano, más noches.",q:"nightclub beach"}
];
DB.dubrovnik=[
  {cat:"desayuno",nm:"Gradska Kavana Arsenal",m:["gastro", "cultural"],d:"El café de la ciudad, en el antiguo arsenal junto al puerto viejo: terraza bajo la torre del reloj.",q:"Dubrovnik cafe"},
  {cat:"desayuno",nm:"Cogito Coffee",m:["gastro"],d:"Café de especialidad croata en una callejuela tranquila del casco antiguo.",q:"specialty coffee"},
  {cat:"sight",nm:"Murallas de Dubrovnik",m:["cultural", "foto", "aventura"],kind:"monumento",d:"Dos kilómetros de muralla alrededor de la ciudad, con el mar a un lado y los tejados al otro. Ve al abrir o a última hora: a mediodía el sol aprieta y hay cola.",q:"Walls of Dubrovnik"},
  {cat:"sight",nm:"Stradun",m:["cultural", "foto"],kind:"barrio",d:"La calle principal de piedra pulida, de la puerta de Pile a la torre del reloj. Temprano, casi vacía.",q:"Stradun"},
  {cat:"sight",nm:"Teleférico al monte Srđ",m:["foto", "romantico"],kind:"mirador",d:"Cuatro minutos de subida a 400 m: la ciudad amurallada, Lokrum y las islas Elafiti. Cierra con viento fuerte.",q:"Mount Srd cable car"},
  {cat:"sight",nm:"Fortaleza de Lovrijenac",m:["cultural", "foto"],kind:"monumento",d:"La fortaleza sobre su roca, fuera de las murallas. La entrada va incluida en la de las murallas si es el mismo día.",q:"Lovrijenac"},
  {cat:"sight",nm:"Isla de Lokrum",m:["relax", "aventura", "romantico"],kind:"parque",d:"El barco sale del puerto viejo (15 minutos): bosque, pavos reales, un lago salado para bañarse y un monasterio. Barcos solo de abril a octubre.",q:"Lokrum"},
  {cat:"sight",nm:"Palacio del Rector",m:["cultural"],kind:"palacio",d:"El palacio gótico-renacentista donde gobernaba la República de Ragusa; hoy, museo de historia.",q:"Rector's Palace Dubrovnik"},
  {cat:"sight",nm:"Monasterio franciscano",m:["cultural"],kind:"iglesia",d:"El claustro románico y una de las farmacias más antiguas de Europa (1317), aún abierta.",q:"Franciscan Monastery Dubrovnik"},
  {cat:"sight",nm:"Catedral de Dubrovnik",m:["cultural"],kind:"iglesia",d:"La catedral barroca de la Asunción, con un tesoro de relicarios y un Tiziano en el altar.",q:"Dubrovnik Cathedral"},
  {cat:"sight",nm:"Iglesia de San Blas",m:["cultural"],kind:"iglesia",d:"La iglesia del patrón de la ciudad, en la plaza Luža, frente a la columna de Orlando.",q:"Church of St Blaise Dubrovnik"},
  {cat:"sight",nm:"Playa de Banje",m:["relax", "foto"],kind:"playa",d:"La playa junto a la puerta de Ploče, con las murallas y Lokrum enfrente. Guijarros: lleva escarpines.",q:"Banje beach"},
  {cat:"sight",nm:"Puerto viejo",m:["foto", "romantico"],kind:"monumento",d:"Barcos de madera bajo las murallas, salidas a Lokrum y Cavtat y el paseo hasta el rompeolas de Porporela.",q:"Old Port Dubrovnik"},
  {cat:"sight",nm:"Kayak bajo las murallas",m:["aventura", "foto"],kind:"crucero",d:"Excursión guiada en kayak de mar desde la playa de Pile, rodeando las murallas hasta Lokrum. De abril a octubre.",q:"sea kayak Dubrovnik"},
  {cat:"sight",nm:"Excursión a Kotor (Montenegro)",m:["cultural", "foto", "aventura"],d:"La bahía de Kotor y su ciudad amurallada, a unas 2 h con paso de frontera: lleva el pasaporte o el DNI.",q:"Kotor"},
  {cat:"sight",nm:"Excursión a las islas Elafiti",m:["relax", "aventura", "gastro"],d:"Barco a Koločep, Lopud y Šipan: playas de arena (Šunj) y pescado en el puerto. Barcos frecuentes de mayo a octubre.",q:"Elaphiti Islands"},
  {cat:"comida",nm:"Taj Mahal",m:["gastro"],d:"Cocina bosnia en el casco antiguo: ćevapi, burek y begova čorba.",q:"cevapi"},
  {cat:"comida",nm:"Barba",m:["gastro"],d:"Comida de mar rápida y barata: bocadillo de pulpo y calamares fritos en cucurucho.",q:"octopus sandwich"},
  {cat:"comida",nm:"Pizzeria Oliva",m:["gastro"],d:"Pizza al horno de leña en una callejuela junto a la catedral.",q:"pizza"},
  {cat:"cena",nm:"Proto",m:["gastro", "romantico"],d:"Pescado y marisco desde 1886, con terraza en la primera planta. Reserva.",q:"Adriatic seafood"},
  {cat:"cena",nm:"Lokanda Peskarija",m:["gastro"],d:"En el puerto viejo, junto a la lonja: risotto negro y mejillones en cazuela, sin reserva.",q:"black risotto"},
  {cat:"cena",nm:"Restaurant 360",m:["gastro", "romantico"],lux:true,d:"Una estrella Michelin en lo alto de las murallas, sobre el puerto. Solo en temporada; reserva.",q:"fine dining terrace"},
  {cat:"atardecer",nm:"Buža Bar",m:["romantico", "relax", "foto"],d:"Se entra por un agujero en la muralla: mesas sobre las rocas, el mar abierto y el sol cayendo. Cierra con mal tiempo y en invierno.",q:"Buza Bar"},
  {cat:"atardecer",nm:"Dubravka 1836",m:["romantico", "foto"],d:"Terraza junto a la puerta de Pile con Lovrijenac y el mar enfrente.",q:"Dubrovnik sunset terrace"},
  {cat:"copas",nm:"D'vino Wine Bar",m:["fiesta", "gastro"],d:"Vinos croatas por copa, con catas de tres, en una escalera del casco antiguo.",q:"wine bar"},
  {cat:"disco",nm:"Revelin",m:["fiesta"],d:"El club dentro de la fortaleza de Revelin, junto a la puerta de Ploče: DJ internacionales. Solo de mayo a octubre.",q:"nightclub fortress"}
];
Object.assign(COORDS,{"Russ & Daughters":[40.72258,-73.98819],"Ess-a-Bagel":[40.73425,-73.98005],"Clinton St. Baking Company":[40.72118,-73.98388],"Estatua de la Libertad y Ellis Island":[40.7035,-74.0168],"Central Park":[40.7689,-73.98159],"Metropolitan Museum of Art (Met)":[40.77944,-73.96338],"MoMA":[40.76161,-73.9775],"Empire State Building":[40.74844,-73.98566],"Top of the Rock":[40.75903,-73.9794],"Memorial y Museo del 11-S":[40.71137,-74.01327],"Puente de Brooklyn":[40.71057,-74.00234],"High Line":[40.7477,-74.00489],"Grand Central Terminal":[40.75269,-73.97725],"Times Square":[40.75701,-73.98597],"Museo Americano de Historia Natural":[40.7811,-73.97424],"Greenwich Village y SoHo":[40.7309,-73.9976],"DUMBO":[40.70328,-73.98943],"Ferry de Staten Island":[40.70096,-74.01306],"Catedral de San Patricio de Nueva York":[40.75856,-73.97636],"Biblioteca Pública de Nueva York":[40.75334,-73.98215],"Harlem":[40.81009,-73.94999],"Katz's Delicatessen":[40.72234,-73.98735],"Joe's Pizza (Carmine St)":[40.73057,-74.00209],"Chelsea Market":[40.74205,-74.0049],"Xi'an Famous Foods":[40.71513,-73.99732],"Balthazar":[40.72266,-73.99816],"Nom Wah Tea Parlor":[40.71446,-73.9982],"Peter Luger":[40.70987,-73.96256],"Brooklyn Bridge Park":[40.70068,-73.99677],"Gantry Plaza State Park":[40.74635,-73.958],"Sarabeth's Central Park South":[40.76522,-73.97556],"Grand Central Oyster Bar":[40.75242,-73.97734],"Fraunces Tavern":[40.70339,-74.01134],"Juliana's Pizza":[40.70274,-73.99343],"Keens Steakhouse":[40.75077,-73.98641],"Carmine's (Times Square)":[40.75751,-73.98671],"The Campbell":[40.75269,-73.97725],"Bemelmans Bar":[40.77445,-73.96362],"The Dead Rabbit":[40.70325,-74.01101],"Please Don't Tell (PDT)":[40.72706,-73.98377],"Westlight":[40.72218,-73.95652],"Le Bain":[40.74085,-74.00808],"House of Yes":[40.70678,-73.92358],"Café des Épices":[31.62904,-7.98732],"Bacha Coffee":[31.6298,-7.99288],"Plaza Jemaa el-Fna":[31.62583,-7.98892],"Jardín Majorelle":[31.64147,-8.00291],"Museo Yves Saint Laurent":[31.64254,-8.00342],"Palacio de la Bahía":[31.62163,-7.98194],"Medersa Ben Youssef":[31.63198,-7.98604],"Tumbas Saadíes":[31.61726,-7.98855],"Palacio El Badi":[31.61818,-7.98649],"Mezquita Koutoubia":[31.62375,-7.99336],"Zocos de la medina":[31.62792,-7.98809],"Le Jardin Secret":[31.63087,-7.99005],"Maison de la Photographie":[31.63199,-7.98437],"Mellah (barrio judío)":[31.62007,-7.9823],"Hammam en Les Bains de Marrakech":[31.61729,-7.99051],"Jardines de la Menara":[31.61411,-8.01917],"Excursión al valle del Ourika":[31.22111,-7.67122],"Excursión al desierto de Agafay":[31.48721,-8.19707],"Café Nomad":[31.62882,-7.98705],"Chez Lamine Hadj Mustapha":[31.62697,-7.98771],"Le Jardin":[31.63205,-7.98876],"Al Fassia":[31.63599,-8.01336],"Le Foundouk":[31.63192,-7.9849],"Puestos de comida de Jemaa el-Fna":[31.62583,-7.98892],"Le Grand Balcon du Café Glacier":[31.62534,-7.98831],"Kabana":[31.62594,-7.99286],"Le Salama":[31.62627,-7.98675],"Theatro":[31.62162,-8.00487],"Pastelería Otaegui":[43.32318,-1.98417],"Old Town Coffee":[43.3153,-1.98046],"Playa de La Concha":[43.3177,-1.98637],"Monte Igueldo":[43.32104,-2.00965],"Monte Urgull":[43.32504,-1.98889],"Parte Vieja":[43.32359,-1.98488],"Peine del Viento":[43.32169,-2.00555],"San Telmo Museoa":[43.32504,-1.985],"Aquarium de San Sebastián":[43.3229,-1.99212],"Basílica de Santa María del Coro":[43.32435,-1.98618],"Palacio de Miramar":[43.31455,-1.99772],"Gros y playa de Zurriola":[43.30629,-1.96147],"Tabakalera":[43.31663,-1.97588],"Catedral del Buen Pastor":[43.31669,-1.98154],"Isla de Santa Clara":[43.32225,-1.9871],"Excursión a Hondarribia":[43.36245,-1.79143],"Excursión a Getaria":[43.30446,-2.20374],"Bar Nestor":[43.32388,-1.9837],"La Cuchara de San Telmo":[43.3245,-1.9853],"Gandarias":[43.32399,-1.98577],"Borda Berri":[43.32348,-1.98382],"Ganbara":[43.3234,-1.98553],"Arzak":[43.32161,-1.94917],"Paseo Nuevo":[43.32579,-1.98435],"Mirador de Ulía":[43.32192,-1.95774],"Museo del Whisky":[43.32249,-1.98243],"Dabadaba":[43.31548,-1.97656],"Bataplan":[43.31534,-1.98916],"Gradska Kavana Arsenal":[42.6407,18.11065],"Cogito Coffee":[42.63989,18.11192],"Murallas de Dubrovnik":[42.64308,18.10859],"Stradun":[42.64134,18.10885],"Teleférico al monte Srđ":[42.64307,18.11157],"Fortaleza de Lovrijenac":[42.6408,18.10423],"Isla de Lokrum":[42.64065,18.11125],"Palacio del Rector":[42.64032,18.11073],"Monasterio franciscano":[42.64178,18.10735],"Catedral de Dubrovnik":[42.63991,18.11042],"Iglesia de San Blas":[42.64066,18.11026],"Playa de Banje":[42.64161,18.11638],"Puerto viejo":[42.64168,18.10431],"Kayak bajo las murallas":[42.641,18.10114],"Excursión a Kotor (Montenegro)":[42.42492,18.77133],"Excursión a las islas Elafiti":[42.68587,17.95078],"Taj Mahal":[42.64051,18.10872],"Barba":[42.6415,18.10991],"Pizzeria Oliva":[42.64052,18.11018],"Proto":[42.64133,18.10846],"Lokanda Peskarija":[42.6403,18.11101],"Restaurant 360":[42.64182,18.11118],"Buža Bar":[42.63899,18.10884],"Dubravka 1836":[42.64175,18.1064],"D'vino Wine Bar":[42.6416,18.10853],"Revelin":[42.64215,18.11172]});
// Nueva York va con su propio huso (UTC-5) y el horario de verano de EE. UU.; el resto del país no tiene uno solo
Object.assign(LOCALES,{USNY:{...LOCALES.US,tz:-5,dst:"us"},
  MA:{n:"Marruecos",bk:"09:00",lunch:"13:00",dinner:"20:00",night:"22:00",club:"00:00",tz:1,dst:0,tip:"Se deja un 10 % en los restaurantes y unas monedas a guías y porteadores.",meal:"Se come de 12:30 a 14:30 y se cena desde las 19:30; en Ramadán cambian los horarios y muchos sitios cierran a mediodía."}});
Object.assign(KEYCC,{nuevayork:"USNY",marrakech:"MA",sansebastian:"ES",dubrovnik:"HR"});
Object.assign(FARES,{nuevayork:"2,90 $ por viaje (paga con la tarjeta o el móvil en el torno: OMNY)",marrakech:"bus urbano ~4 MAD; los «petit taxis» beiges deben llevar taxímetro",sansebastian:"~2 € (bus Dbus)",dubrovnik:"~2-3 € (bus Libertas; más barato en el quiosco que al conductor)"});
Object.assign(CURR,{nuevayork:{sym:"$",rate:1.15,step:5,mult:1.6},marrakech:{sym:"MAD",rate:10.8,step:10,mult:.6},sansebastian:{eur:1,mult:1.15},dubrovnik:{eur:1,mult:1.25}});
Object.assign(ALIAS,{"nueva york":"nuevayork","new york":"nuevayork","new york city":"nuevayork",nyc:"nuevayork",manhattan:"nuevayork",marrakech:"marrakech",marrakesh:"marrakech",marraquech:"marrakech","san sebastian":"sansebastian",donostia:"sansebastian","donostia-san sebastian":"sansebastian","donostia san sebastian":"sansebastian",dubrovnik:"dubrovnik"});
Object.assign(AUXQ,{nuevayork:"New York City",marrakech:"Marrakesh",sansebastian:"San Sebastián",dubrovnik:"Dubrovnik"});
DESTINOS.forEach(d=>{if(d.n==="Nueva York")d.key="nuevayork";if(d.n==="Marrakech")d.key="marrakech";if(d.n==="Dubrovnik")d.key="dubrovnik";});
if(!DESTINOS.some(d=>d.n==="San Sebastián"))DESTINOS.push({n:"San Sebastián",c:"España",fl:"🇪🇸",key:"sansebastian"});
Object.assign(TRANSIT,{
  nuevayork:"El metro funciona las 24 horas: paga con la tarjeta o el móvil en el torno (OMNY) y, tras 12 viajes en una semana, el resto son gratis. Ojo con los «express», que se saltan paradas. Para Brooklyn, el metro o el ferry de NYC Ferry; para Ellis Island, solo el ferry oficial desde Battery Park.",
  marrakech:"La medina se hace andando (y perdiéndose un poco: Google Maps falla en los callejones). Para Gueliz, el Majorelle o la Menara, «petit taxi» beige: pide que pongan el taxímetro o pacta el precio antes. Las excursiones al Atlas y Agafay, con tour o conductor.",
  sansebastian:"Todo el centro, la Parte Vieja y La Concha se recorren andando. El bus Dbus llega a Igueldo, Ondarreta y Gros. Para Hondarribia y Getaria, buses de Lurraldebus desde la estación junto al Boulevard o Pío XII.",
  dubrovnik:"El casco antiguo es peatonal: todo a pie, con muchas escaleras. Los buses Libertas unen la puerta de Pile con Lapad, Gruž (puerto de ferris) y el aeropuerto. A Lokrum y Cavtat, barco desde el puerto viejo.",
});
SEASON.push(
  [/lokrum/i,[4,5,6,7,8,9,10],"de abril a octubre (en invierno no hay barcos)"],
  [/kayak bajo las murallas/i,[4,5,6,7,8,9,10],"de abril a octubre"],
  [/islas elafiti/i,[5,6,7,8,9,10],"de mayo a octubre"],
  [/restaurant 360/i,[4,5,6,7,8,9,10],"de abril a octubre (aprox.)"],
  [/bu[zž]a bar/i,[4,5,6,7,8,9,10],"de abril a octubre, y solo con buen tiempo"],
  [/isla de santa clara/i,[6,7,8,9],"de junio a septiembre (barca desde el puerto)"]);
CLOSED.push([/metropolitan museum|\(met\)/i,3,"los miércoles"],[/museo del 11-s/i,2,"los martes"],[/museo yves saint laurent/i,3,"los miércoles"],[/san telmo museoa/i,1,"los lunes"]);
BOOK.push([/estatua de la libertad/i,"1-2 semanas (más para la corona)","El ferry oficial (Statue City Cruises) sale de Battery Park; el pedestal y la corona tienen cupo."],
  [/jard[ií]n majorelle/i,"1-2 días","Entradas solo en su web, con hora."],[/^arzak$/i,"1-2 meses","Tres estrellas: las mesas vuelan."],[/peter luger/i,"1-2 semanas","Mesas muy pedidas, sobre todo los fines de semana."],
  [/restaurant 360/i,"1-2 semanas","Pocas mesas en la muralla."],[/les bains de marrakech/i,"1-2 días","El hammam va con cita."],[/please don't tell/i,"el mismo día","Reserva por la web desde por la tarde: sin reserva, cola larga."]);
DURX.push([/estatua de la libertad/i,240],[/metropolitan museum/i,180],[/^central park$/i,150],[/^moma$/i,150],[/historia natural/i,150],[/museo del 11-s/i,120],[/puente de brooklyn/i,60],[/^high line$/i,75],[/ferry de staten/i,60],
  [/murallas de dubrovnik/i,120],[/lokrum/i,240],[/kayak bajo/i,180],[/jard[ií]n majorelle/i,75],[/zocos de la medina/i,120],[/hammam en les bains/i,120],[/monte igueldo/i,90],[/monte urgull/i,90],[/isla de santa clara/i,150]);
HILLHOW.push(
  [/monte igueldo/i,"Funicular de Igueldo, desde el final de la playa de Ondarreta (bus 16 o andando por el paseo): 3 minutos."],
  [/monte urgull/i,"A pie desde el puerto o la Parte Vieja: 20-30 minutos de subida por caminos con sombra."],
  [/mirador de ul[ií]a/i,"A pie desde Gros por el paseo de Ulía: 30-40 minutos de subida."],
  [/telef[eé]rico al monte sr[dđ]/i,"Teleférico desde la estación de Kralja Petra Krešimira IV, a 5 minutos a pie sobre la puerta de Buža: 4 minutos."]);
CLUBN.push([/^le bain$/i,[3,4,5,6,0],"de miércoles a domingo"],[/house of yes/i,[3,4,5,6],"mira el programa: cada noche es una fiesta distinta"],[/^theatro$/i,[4,5,6]],[/^bataplan$/i,[5,6],"sobre todo los sábados; en verano, más noches"],[/^revelin$/i,[0,1,2,3,4,5,6],"en temporada abre casi todas las noches",[5,6,7,8,9,10]]);
Object.assign(VENUEX,{
  "Estatua de la Libertad y Ellis Island":{busy:"Coge uno de los primeros ferris (desde las 9:00): a media mañana hay control de seguridad con colas.",bring:"Lo justo: hay control como en un aeropuerto.",price:"Unos 25 $ (ferry y entrada a las dos islas)",tip:"Si solo quieres verla de cerca y gratis, el ferry de Staten Island pasa por delante."},
  "Murallas de Dubrovnik":{busy:"Al abrir (8:00 en verano) o en la última hora: a mediodía hay cruceros y el sol no perdona.",bring:"Agua, gorra y calzado cómodo: hay muchas escaleras y casi no hay sombra.",price:"Unos 40 € (incluye Lovrijenac el mismo día)",tip:"Se recorren en sentido contrario a las agujas del reloj, empezando por la puerta de Pile."},
  "Jardín Majorelle":{busy:"A primera hora (abre a las 8:00) o después de las 16:00.",bring:"La entrada comprada en la web: en la puerta no se venden.",price:"Unos 15 € (jardín; el museo YSL, aparte)",tip:"Junta el jardín y el museo YSL, que está al lado, en la misma mañana."},
  "Bar Nestor":{busy:"Para la tortilla, apúntate en la lista de la barra un rato antes de las 13:00 o las 20:00.",bring:"Efectivo por si acaso y paciencia: es pequeñísimo.",price:"€",tip:"Si no pillas tortilla, la txuleta y los pimientos son igual de famosos."},
});


/* ============ GUÍAS HECHAS A MANO: Kioto, Ciudad de México, Buenos Aires y Reikiavik — coordenadas de OpenStreetMap; cierres y temporadas revisados en nov. 2026 ============ */
DB.kioto=[
  {cat:"desayuno",nm:"Inoda Coffee (Sanjo)",m:["gastro", "cultural"],d:"El café de toda la vida de Kioto (desde 1940): desayuno a la japonesa-occidental, con tostada, huevos y jamón, en un salón con jardín.",q:"Kyoto coffee house"},
  {cat:"desayuno",nm:"Smart Coffee",m:["gastro", "cultural"],d:"Kissaten de 1932 en la galería de Teramachi: tortitas y café de sifón.",q:"Japanese kissaten pancakes"},
  {cat:"desayuno",nm:"% Arabica Arashiyama",m:["gastro", "foto"],d:"El café junto al río Katsura, con vistas a las montañas de Arashiyama. Hay cola desde que abre.",q:"Arabica Arashiyama"},
  {cat:"sight",nm:"Santuario Fushimi Inari",m:["cultural", "foto", "aventura"],d:"Miles de puertas torii rojas que suben por el monte Inari. Abierto día y noche y gratis: ve muy temprano y sube al menos hasta el cruce de Yotsutsuji, a mitad de camino, que es donde se queda la gente.",q:"Fushimi Inari"},
  {cat:"sight",nm:"Kinkaku-ji (Pabellón Dorado)",m:["cultural", "foto"],d:"El templo cubierto de pan de oro reflejado en su estanque. Se ve en un recorrido de sentido único; ve al abrir.",q:"Kinkaku-ji"},
  {cat:"sight",nm:"Ginkaku-ji (Pabellón de Plata)",m:["cultural", "relax"],d:"Más sobrio que el dorado: jardín de arena rastrillada y un camino por el musgo con vistas a la ciudad.",q:"Ginkaku-ji"},
  {cat:"sight",nm:"Camino del Filósofo",m:["relax", "romantico", "foto"],kind:"parque",d:"Paseo de 2 km junto a un canal, entre templos pequeños, desde el Ginkaku-ji hacia el sur. En primavera, túnel de cerezos.",q:"Philosopher's Path"},
  {cat:"sight",nm:"Kiyomizu-dera",m:["cultural", "foto", "romantico"],d:"El templo de la gran terraza de madera colgada sobre el bosque, con la ciudad al fondo. Por la tarde se llena: mejor temprano.",q:"Kiyomizu-dera"},
  {cat:"sight",nm:"Sannenzaka y Ninenzaka",m:["foto", "compras", "cultural"],kind:"barrio",d:"Las cuestas empedradas de casas de madera que bajan del Kiyomizu-dera: tiendas de cerámica, té y dulces.",q:"Sannenzaka"},
  {cat:"sight",nm:"Gion y Hanamikoji",m:["cultural", "foto", "romantico"],kind:"barrio",d:"El barrio de las geishas: casas de té de madera y farolillos. Respeta a las geiko y maiko (sin fotos de cerca), y no entres en los callejones privados: hay multa.",q:"Gion Kyoto"},
  {cat:"sight",nm:"Bosque de bambú de Arashiyama",m:["foto", "relax", "romantico"],kind:"parque",d:"El sendero entre bambúes altísimos. A las 8 de la mañana es mágico; a las 11, un río de gente.",q:"Arashiyama bamboo"},
  {cat:"sight",nm:"Tenryu-ji",m:["cultural", "relax"],kind:"parque",d:"El gran templo zen de Arashiyama, con un jardín del siglo XIV que sale directo al bosque de bambú.",q:"Tenryu-ji"},
  {cat:"sight",nm:"Parque de los monos de Iwatayama",m:["aventura", "foto"],kind:"parque",d:"Veinte minutos de subida por el monte para ver macacos sueltos y Kioto desde arriba. Calzado cómodo.",q:"Iwatayama Monkey Park"},
  {cat:"sight",nm:"Castillo de Nijo",m:["cultural", "foto"],kind:"palacio",d:"El palacio de los shogun, con los «suelos de ruiseñor» que crujían para avisar de intrusos. En enero, julio, agosto y diciembre el palacio Ninomaru cierra los martes (el jardín, no).",q:"Nijo Castle"},
  {cat:"sight",nm:"Sanjusangen-do",m:["cultural"],d:"Un templo de madera de 120 metros con 1.001 estatuas doradas de Kannon en fila. Dentro no se permiten fotos.",q:"Sanjusangendo"},
  {cat:"sight",nm:"Museo Nacional de Kioto",m:["cultural"],kind:"museo",d:"Arte japonés de todas las épocas: budas, biombos, cerámica y caligrafía. Cierra los lunes.",q:"Kyoto National Museum"},
  {cat:"sight",nm:"Museo del Ferrocarril de Kioto",m:["cultural", "aventura"],kind:"museo",d:"Locomotoras de vapor y trenes bala de verdad, con un tren de vapor que da una vuelta corta. Ideal con niños. Cierra los miércoles.",q:"Kyoto Railway Museum"},
  {cat:"sight",nm:"Museo Internacional del Manga",m:["cultural", "aventura"],kind:"museo",d:"Una antigua escuela con 300.000 mangas en las estanterías para leer en el pasillo o en el césped. Cierra los miércoles.",q:"Kyoto International Manga Museum"},
  {cat:"sight",nm:"Santuario Yasaka",m:["cultural", "foto"],d:"El santuario de Gion, al final de la calle Shijo, con cientos de farolillos que se encienden al anochecer. Gratis y siempre abierto.",q:"Yasaka Shrine"},
  {cat:"sight",nm:"Pontocho",m:["foto", "gastro", "romantico"],kind:"barrio",d:"El callejón estrecho de casas de té y restaurantes paralelo al río Kamo. Precioso de noche.",q:"Pontocho"},
  {cat:"sight",nm:"Excursión a Nara",m:["cultural", "foto", "aventura"],d:"A 45 minutos en tren: los ciervos sueltos del parque, el Buda gigante del Todai-ji y el santuario Kasuga, con sus miles de faroles.",q:"Nara deer Todaiji"},
  {cat:"sight",nm:"Excursión a Uji",m:["cultural", "gastro", "relax"],d:"A 25 minutos en tren: el templo Byodo-in (el de la moneda de 10 yenes) y las casas de té verde más antiguas de Japón.",q:"Byodo-in Uji"},
  {cat:"comida",nm:"Honke Owariya",m:["gastro", "cultural"],d:"Fideos soba desde 1465 en una casa de madera del centro: pide la hourai soba, en cinco cuencos apilados.",q:"soba noodles"},
  {cat:"comida",nm:"Omen (Ginkaku-ji)",m:["gastro"],d:"Udon con caldo caliente aparte y verduras de temporada, a la salida del Camino del Filósofo.",q:"udon"},
  {cat:"comida",nm:"Mercado de Nishiki",m:["gastro", "compras", "cultural"],kind:"mercado",d:"La «cocina de Kioto»: 400 metros de puestos de encurtidos, pescado, tofu y brochetas. Se come de pie junto al puesto, no andando.",q:"Nishiki Market"},
  {cat:"comida",nm:"Katsukura (Teramachi)",m:["gastro"],d:"Tonkatsu crujiente: tú mismo mueles el sésamo para la salsa. Arroz, sopa y col, a voluntad.",q:"tonkatsu"},
  {cat:"cena",nm:"Kyoto Gogyo",m:["gastro"],d:"Ramen de miso «quemado», con un caldo negro y ahumado, en una casa de madera del centro.",q:"burnt miso ramen"},
  {cat:"cena",nm:"Ganko Takasegawa Nijoen",m:["gastro", "romantico", "cultural"],d:"Kaiseki y sushi en la antigua villa de un mercader, con jardín y estanque, junto al canal Takase.",q:"Japanese garden restaurant"},
  {cat:"cena",nm:"Kikunoi Honten",m:["gastro", "romantico"],lux:true,d:"Tres estrellas Michelin: el kaiseki de Kioto, plato a plato y según la estación, en una casa junto al Kodai-ji. Reserva con mucho tiempo.",q:"kaiseki"},
  {cat:"atardecer",nm:"Orillas del río Kamo",m:["romantico", "relax"],d:"Al caer la tarde, la gente se sienta junto al río entre los puentes de Sanjo y Shijo, y las parejas guardan siempre la misma distancia entre sí.",q:"Kamo River Kyoto"},
  {cat:"atardecer",nm:"Pagoda de Yasaka",m:["foto", "romantico"],d:"La pagoda de cinco pisos al final de una calle empedrada: la foto clásica de Kioto, con la luz dorada de la tarde.",q:"Yasaka Pagoda"},
  {cat:"copas",nm:"L'Escamoteur",m:["fiesta", "romantico"],d:"Bar de cócteles con decorado de gabinete de magia, en la calle Kiyamachi.",q:"cocktail bar Kyoto"},
  {cat:"copas",nm:"Bar Rocking Chair",m:["fiesta", "romantico"],d:"Coctelería pequeña y premiada, a media luz, de las mejores de Japón.",q:"Japanese cocktail bar"},
  {cat:"disco",nm:"Club Metro",m:["fiesta"],d:"El club de siempre de Kioto, junto a la salida 2 de la estación Jingu-Marutamachi: techno, house y conciertos. No abre todas las noches: mira su agenda.",q:"nightclub Kyoto"}
];
DB.cdmx=[
  {cat:"desayuno",nm:"El Cardenal",m:["gastro", "cultural"],d:"Desayuno mexicano clásico en el Centro: chocolate caliente con nata, conchas recién hechas y huevos en salsa.",q:"Mexican breakfast"},
  {cat:"desayuno",nm:"Café de Tacuba",m:["gastro", "cultural"],d:"Salón de 1912 con azulejos y murales: enchiladas y tamales en un local histórico.",q:"Cafe de Tacuba"},
  {cat:"desayuno",nm:"Panadería Rosetta",m:["gastro", "foto"],d:"El rol de guayaba y el pan de la chef Elena Reygadas, en la colonia Roma. Siempre hay cola.",q:"Mexican bakery"},
  {cat:"sight",nm:"Zócalo",m:["cultural", "foto"],kind:"plaza",d:"Una de las plazas más grandes del mundo, con la catedral, el Palacio Nacional y la gran bandera.",q:"Zocalo Mexico City"},
  {cat:"sight",nm:"Catedral Metropolitana",m:["cultural", "foto"],kind:"iglesia",d:"La catedral más grande de América, levantada durante casi tres siglos sobre el antiguo recinto azteca.",q:"Mexico City Metropolitan Cathedral"},
  {cat:"sight",nm:"Museo del Templo Mayor",m:["cultural"],kind:"museo",d:"Las ruinas del gran templo de Tenochtitlan, a un lado de la catedral, y el museo con la piedra de Coyolxauhqui. Cierra los lunes.",q:"Templo Mayor"},
  {cat:"sight",nm:"Palacio Nacional",m:["cultural"],kind:"palacio",d:"Los murales de Diego Rivera sobre la historia de México en la escalera y el patio principal. Lleva el pasaporte o el DNI: lo piden en la entrada.",q:"Diego Rivera murals Palacio Nacional"},
  {cat:"sight",nm:"Palacio de Bellas Artes",m:["cultural", "foto"],kind:"museo",d:"Mármol por fuera, art déco por dentro, con murales de Rivera, Orozco y Siqueiros. Desde el café del Sears de enfrente se ve entero.",q:"Palacio de Bellas Artes"},
  {cat:"sight",nm:"Museo Nacional de Antropología",m:["cultural"],kind:"museo",d:"El mejor museo de México: la Piedra del Sol, el penacho de Moctezuma (réplica) y salas de cada cultura. Cierra los lunes; reserva al menos tres horas.",q:"Museo Nacional de Antropologia"},
  {cat:"sight",nm:"Bosque de Chapultepec",m:["relax", "romantico"],kind:"parque",d:"El gran parque de la ciudad: lago con barcas, ardillas y museos. Los lunes cierra la primera sección.",q:"Chapultepec park"},
  {cat:"sight",nm:"Castillo de Chapultepec",m:["cultural", "foto"],kind:"palacio",d:"El único castillo real de América, en lo alto del bosque: salones de Maximiliano y Carlota y vistas a Reforma. Cierra los lunes.",q:"Chapultepec Castle"},
  {cat:"sight",nm:"Museo Frida Kahlo (Casa Azul)",m:["cultural", "foto", "romantico"],kind:"museo",d:"La casa donde nació y murió Frida, en Coyoacán. Entradas solo en su web, con hora, y se agotan. Cierra los lunes.",q:"Casa Azul Frida Kahlo"},
  {cat:"sight",nm:"Coyoacán",m:["cultural", "relax", "gastro"],kind:"barrio",d:"Calles empedradas, la plaza Hidalgo, el jardín Centenario con sus coyotes y el mercado de las tostadas.",q:"Coyoacan"},
  {cat:"sight",nm:"Trajineras de Xochimilco",m:["fiesta", "foto", "relax"],kind:"crucero",d:"Barcas de colores por los canales de los antiguos jardines flotantes, con mariachis y comida que llega en otras barcas. Precio fijo por barca y hora: pacta antes.",q:"Xochimilco trajineras"},
  {cat:"sight",nm:"Roma y Condesa",m:["relax", "foto", "gastro", "compras"],kind:"barrio",d:"Las colonias de casonas art déco, avenidas con árboles (Amsterdam, Álvaro Obregón) y cafés. Para andar sin prisa.",q:"Condesa Mexico City"},
  {cat:"sight",nm:"Museo Soumaya",m:["cultural", "foto"],kind:"museo",d:"El edificio plateado de Polanco, con Rodin, Dalí y arte novohispano. Gratis.",q:"Museo Soumaya"},
  {cat:"sight",nm:"Mercado de Artesanías La Ciudadela",m:["compras", "cultural"],kind:"mercado",d:"Artesanía de todo el país en un solo mercado: barro negro de Oaxaca, alebrijes y textiles, a mejor precio que en el Centro.",q:"Mexican handicrafts market"},
  {cat:"sight",nm:"Excursión a Teotihuacán",m:["cultural", "aventura", "foto"],d:"Las pirámides del Sol y de la Luna y la calzada de los Muertos, a una hora en bus desde la Terminal del Norte. Ve temprano: no hay sombra, lleva gorra y agua.",q:"Teotihuacan"},
  {cat:"comida",nm:"Contramar",m:["gastro", "romantico"],d:"El restaurante de mariscos para la comida a la mexicana (abre solo a mediodía): tostadas de atún y pescado a la talla rojo y verde. Reserva.",q:"tuna tostadas"},
  {cat:"comida",nm:"Taquería El Califa de León",m:["gastro"],d:"Una barra minúscula en San Rafael con estrella Michelin: tacos de costilla y de gaonera, de pie y por pocos pesos.",q:"tacos"},
  {cat:"comida",nm:"Los Cocuyos",m:["gastro"],d:"El puesto de tacos de suadero y campechanos del Centro, abierto casi a todas horas.",q:"tacos suadero"},
  {cat:"comida",nm:"Mercado de Coyoacán",m:["gastro", "cultural"],kind:"mercado",d:"Las tostadas de pata, tinga y ceviche, en los puestos de dentro del mercado.",q:"tostadas Coyoacan"},
  {cat:"cena",nm:"Azul Histórico",m:["gastro", "romantico", "cultural"],d:"Cocina mexicana de autor (moles y platos de Oaxaca y Yucatán) bajo los árboles del patio de un palacio del siglo XVII.",q:"mole"},
  {cat:"cena",nm:"Taquería Orinoco",m:["gastro", "fiesta"],d:"Tacos al estilo de Monterrey (trompo, chicharrón de rib-eye) hasta tarde en la Roma.",q:"tacos al pastor"},
  {cat:"cena",nm:"Rosetta",m:["gastro", "romantico"],lux:true,d:"La casona de la Roma de Elena Reygadas, elegida mejor cocinera del mundo por The World's 50 Best en 2023. Reserva.",q:"fine dining Mexico City"},
  {cat:"cena",nm:"Pujol",m:["gastro"],lux:true,d:"El restaurante de Enrique Olvera: menú degustación con el mole madre, añejado más de mil días. Reserva con mucho tiempo.",q:"Pujol mole madre"},
  {cat:"atardecer",nm:"Mirador de la Torre Latinoamericana",m:["foto", "romantico"],kind:"mirador",d:"Desde el piso 44, la ciudad entera hasta los volcanes en días claros, con Bellas Artes a tus pies.",q:"Torre Latinoamericana view"},
  {cat:"atardecer",nm:"Terraza del Gran Hotel Ciudad de México",m:["romantico", "foto"],d:"La terraza sobre el Zócalo, con la catedral delante. Por dentro, la vidriera Tiffany del vestíbulo.",q:"Gran Hotel Ciudad de Mexico"},
  {cat:"copas",nm:"Handshake Speakeasy",m:["fiesta", "romantico"],d:"El bar escondido de la colonia Juárez, número 1 del mundo en The World's 50 Best Bars 2024. Reserva.",q:"speakeasy Mexico City"},
  {cat:"copas",nm:"Licorería Limantour",m:["fiesta"],d:"Coctelería de la Roma de las más premiadas de América Latina: pide el margarita al pastor.",q:"cocktail bar"},
  {cat:"copas",nm:"Bar La Ópera",m:["cultural", "fiesta"],d:"Cantina de finales del siglo XIX con reservados de madera y el agujero de la bala que, según la leyenda, disparó Pancho Villa al techo.",q:"Bar La Opera Mexico"},
  {cat:"copas",nm:"Salón Tenampa",m:["fiesta", "cultural"],d:"La cantina de la plaza Garibaldi desde 1925: los mariachis tocan en la mesa por canción. Ve y vuelve en taxi.",q:"mariachi Garibaldi"}
];
DB.buenosaires=[
  {cat:"desayuno",nm:"Café Tortoni",m:["cultural", "gastro"],d:"El café más antiguo de la ciudad (1858), en la Avenida de Mayo: chocolate con churros bajo las vidrieras.",q:"Cafe Tortoni"},
  {cat:"desayuno",nm:"Las Violetas",m:["gastro", "romantico"],d:"Confitería de 1884 en Almagro: vitrales, medialunas y la «merienda» enorme para compartir.",q:"Las Violetas confiteria"},
  {cat:"desayuno",nm:"La Biela",m:["gastro", "relax"],d:"El café de Recoleta frente a la iglesia del Pilar, con terraza bajo el gran gomero. Café con medialunas.",q:"Buenos Aires cafe medialunas"},
  {cat:"sight",nm:"Plaza de Mayo y Casa Rosada",m:["cultural", "foto"],kind:"plaza",d:"El centro político del país: la Casa Rosada, el Cabildo, la catedral (con la tumba de San Martín) y los pañuelos de las Madres pintados en el suelo.",q:"Casa Rosada"},
  {cat:"sight",nm:"Cementerio de la Recoleta",m:["cultural", "foto"],kind:"monumento",d:"Una ciudad de mausoleos de mármol, con la tumba de Eva Perón. Mejor con mapa o visita guiada.",q:"Recoleta Cemetery"},
  {cat:"sight",nm:"Teatro Colón",m:["cultural", "romantico"],kind:"palacio",d:"Uno de los teatros de ópera con mejor acústica del mundo. Se ve con visita guiada de unos 50 minutos o, mejor aún, en una función.",q:"Teatro Colon"},
  {cat:"sight",nm:"Caminito (La Boca)",m:["foto", "cultural"],kind:"barrio",d:"Las casas de chapa de colores del antiguo barrio de inmigrantes. Muy turístico: quédate en las calles principales y vuelve antes de que anochezca.",q:"Caminito La Boca"},
  {cat:"sight",nm:"La Bombonera",m:["fiesta", "cultural"],kind:"museo",d:"El estadio de Boca Juniors, con el museo y la visita al campo. Ver un partido es otra cosa: solo con entradas de socios o de agencias.",q:"La Bombonera"},
  {cat:"sight",nm:"San Telmo y su feria",m:["cultural", "compras", "foto"],kind:"barrio",d:"El barrio más antiguo: casonas, anticuarios y tango en la calle. Los domingos, la feria de antigüedades llena la calle Defensa desde la plaza Dorrego.",q:"San Telmo"},
  {cat:"sight",nm:"MALBA",m:["cultural"],kind:"museo",d:"Arte latinoamericano moderno: Frida Kahlo, Diego Rivera, Xul Solar y Berni. Cierra los martes.",q:"MALBA Buenos Aires"},
  {cat:"sight",nm:"Museo Nacional de Bellas Artes",m:["cultural"],kind:"museo",d:"La gran colección de arte argentino y europeo, gratis, en Recoleta. Cierra los lunes.",q:"Museo Nacional de Bellas Artes Buenos Aires"},
  {cat:"sight",nm:"El Ateneo Grand Splendid",m:["compras", "foto", "cultural"],d:"Una librería dentro de un teatro de 1919, con los palcos llenos de libros y una cafetería en el escenario.",q:"El Ateneo Grand Splendid"},
  {cat:"sight",nm:"Puerto Madero",m:["foto", "relax", "romantico"],kind:"barrio",d:"Los antiguos docks de ladrillo convertidos en paseo, con el Puente de la Mujer de Calatrava y la fragata Sarmiento.",q:"Puerto Madero"},
  {cat:"sight",nm:"Bosques de Palermo y el Rosedal",m:["relax", "romantico"],kind:"parque",d:"Lagos, bicis y miles de rosas en el parque Tres de Febrero. Los fines de semana, lleno de porteños tomando mate.",q:"Rosedal Palermo"},
  {cat:"sight",nm:"Jardín Japonés",m:["relax", "foto"],kind:"parque",d:"Estanques con carpas, puentes rojos y casa de té en pleno Palermo.",q:"Jardin Japones Buenos Aires"},
  {cat:"sight",nm:"Floralis Genérica",m:["foto"],kind:"monumento",d:"La flor de acero gigante de la plaza de las Naciones Unidas: se abría al amanecer y se cerraba al anochecer, aunque hoy casi siempre está quieta.",q:"Floralis Generica"},
  {cat:"sight",nm:"Palacio Barolo",m:["cultural", "foto"],kind:"monumento",d:"El edificio inspirado en la Divina Comedia, con un faro en lo alto y vistas al Congreso. Solo con visita guiada; las nocturnas son las mejores.",q:"Palacio Barolo"},
  {cat:"sight",nm:"Palermo Soho",m:["compras", "foto", "fiesta"],kind:"barrio",d:"Calles de casas bajas con tiendas de diseño, murales y bares. La plaza Serrano es el centro.",q:"Palermo Soho"},
  {cat:"sight",nm:"Excursión al Tigre y el Delta",m:["relax", "aventura"],d:"A una hora en tren: lancha colectiva por los canales del delta del Paraná, entre casas sobre pilotes, y el Puerto de Frutos.",q:"Tigre Delta"},
  {cat:"sight",nm:"Excursión a Colonia del Sacramento",m:["cultural", "foto", "romantico"],d:"Ferry a Uruguay (1 h 15 min en el rápido): el casco portugués de calles empedradas y la calle de los Suspiros. Lleva el pasaporte.",q:"Colonia del Sacramento"},
  {cat:"comida",nm:"El Cuartito",m:["gastro", "cultural"],d:"Pizzería de 1934 con pósteres de boxeo y fútbol: porción de muzzarella y fainá, de pie en la barra.",q:"Buenos Aires pizza"},
  {cat:"comida",nm:"Pizzería Güerrín",m:["gastro"],d:"La pizza de muzzarella gruesa de la calle Corrientes, desde 1932, entre los teatros.",q:"pizza muzzarella"},
  {cat:"comida",nm:"Mercado de San Telmo",m:["gastro", "compras"],kind:"mercado",d:"El mercado de hierro de 1897: puestos de comida, cafés de especialidad y antigüedades entre los de fruta.",q:"Mercado de San Telmo"},
  {cat:"comida",nm:"El Sanjuanino",m:["gastro"],d:"Empanadas y locro del norte en un local pequeño y tradicional de Recoleta.",q:"empanadas"},
  {cat:"cena",nm:"Don Julio",m:["gastro", "romantico"],lux:true,d:"La parrilla de Palermo considerada de las mejores del mundo: ojo de bife y vinos argentinos. Reserva con semanas, o apúntate en la lista de espera en la puerta.",q:"Argentine steak"},
  {cat:"cena",nm:"La Cabrera",m:["gastro"],d:"Parrilla de raciones enormes y guarniciones pequeñas que no paran de llegar. Si vas temprano, hay descuento.",q:"parrilla Buenos Aires"},
  {cat:"cena",nm:"El Preferido de Palermo",m:["gastro", "cultural"],d:"Antiguo almacén de barrio de 1952 convertido en bodegón: milanesa, tortilla y vermú.",q:"bodegon Buenos Aires"},
  {cat:"atardecer",nm:"Puente de la Mujer",m:["romantico", "foto"],d:"El puente blanco de Calatrava sobre el dique de Puerto Madero, con los rascacielos encendiéndose al caer el sol.",q:"Puente de la Mujer"},
  {cat:"atardecer",nm:"Plaza Francia",m:["relax", "romantico"],kind:"parque",d:"El césped en cuesta junto al cementerio de la Recoleta, con la iglesia del Pilar y la feria de artesanos los fines de semana.",q:"Plaza Francia Recoleta"},
  {cat:"copas",nm:"Florería Atlántico",m:["fiesta", "romantico"],d:"Se entra por una floristería y se baja a un sótano: cócteles con productos argentinos, en las listas de los mejores bares del mundo.",q:"Floreria Atlantico"},
  {cat:"copas",nm:"Bar Sur",m:["cultural", "romantico"],d:"Tango de verdad en un bar diminuto de San Telmo, a un metro de los bailarines. Más íntimo que los grandes espectáculos con cena.",q:"tango bar"},
  {cat:"copas",nm:"La Catedral Club",m:["fiesta", "cultural"],d:"Una milonga en un antiguo almacén con techos altísimos: clases de tango al principio de la noche y baile hasta tarde.",q:"milonga"},
  {cat:"disco",nm:"Niceto Club",m:["fiesta"],d:"La sala de Palermo de conciertos y fiestas, que empiezan pasada la medianoche. Mira la agenda: cada noche es distinta.",q:"nightclub Buenos Aires"}
];
DB.reikiavik=[
  {cat:"desayuno",nm:"Sandholt",m:["gastro"],d:"Panadería familiar de 1920 en Laugavegur: masa madre, bollos de canela y desayuno completo.",q:"Icelandic bakery"},
  {cat:"desayuno",nm:"Brauð & Co",m:["gastro", "foto"],d:"La panadería de la fachada pintada: los bollos de canela salen calientes por la mañana.",q:"cinnamon bun"},
  {cat:"desayuno",nm:"Reykjavík Roasters",m:["gastro", "relax"],d:"Café de especialidad tostado en casa, junto a la Hallgrímskirkja.",q:"specialty coffee"},
  {cat:"sight",nm:"Hallgrímskirkja",m:["cultural", "foto"],kind:"iglesia",d:"La iglesia de hormigón inspirada en las columnas de basalto. Sube a la torre en ascensor: Reikiavik de colores a tus pies.",q:"Hallgrimskirkja"},
  {cat:"sight",nm:"Harpa",m:["cultural", "foto"],kind:"monumento",d:"El auditorio de fachada de cristal frente al puerto. Entrar es gratis y la luz cambia con el día.",q:"Harpa Reykjavik"},
  {cat:"sight",nm:"Perlan",m:["cultural", "aventura", "foto"],kind:"museo",d:"Museo sobre glaciares y volcanes (con una cueva de hielo artificial) en lo alto de los depósitos de agua, con mirador sobre la ciudad.",q:"Perlan Reykjavik"},
  {cat:"sight",nm:"Museo Nacional de Islandia",m:["cultural"],kind:"museo",d:"Mil doscientos años de historia islandesa, de los vikingos a hoy. En invierno suele cerrar los lunes.",q:"National Museum of Iceland"},
  {cat:"sight",nm:"Laugavegur",m:["compras", "foto"],kind:"barrio",d:"La calle principal: jerséis de lana (lopapeysa), tiendas de diseño y la calle arcoíris de Skólavörðustígur subiendo a la iglesia.",q:"Laugavegur"},
  {cat:"sight",nm:"Puerto viejo de Reikiavik",m:["foto", "gastro"],kind:"barrio",d:"Casetas de colores, barcos balleneros y los restaurantes de Grandi, el antiguo barrio de las pesqueras.",q:"Reykjavik old harbour"},
  {cat:"sight",nm:"Lago Tjörnin",m:["relax", "foto"],kind:"parque",d:"El lago del centro, con cisnes y patos frente al ayuntamiento. En invierno, a veces se patina.",q:"Tjornin"},
  {cat:"sight",nm:"Sky Lagoon",m:["relax", "romantico"],kind:"termas",d:"Laguna geotermal con vistas al Atlántico y el ritual de siete pasos (frío, sauna, exfoliación). Reserva hora.",q:"Sky Lagoon"},
  {cat:"sight",nm:"FlyOver Iceland",m:["aventura", "foto"],kind:"museo",d:"Un «vuelo» por Islandia en una pantalla gigante, con las piernas colgando y el asiento moviéndose. Bien para un día de mal tiempo.",q:"FlyOver Iceland"},
  {cat:"sight",nm:"Avistamiento de ballenas",m:["aventura", "foto"],kind:"crucero",d:"Barco de unas 3 horas desde el puerto viejo a la bahía de Faxaflói: ballenas jorobadas, rorcuales y delfines. Sale todo el año; en verano se ven más.",q:"whale watching Iceland"},
  {cat:"sight",nm:"Barco a ver frailecillos",m:["foto", "aventura"],kind:"crucero",d:"Una hora en barco hasta los islotes donde anidan los frailecillos. Solo de mayo a agosto.",q:"Atlantic puffin"},
  {cat:"sight",nm:"Excursión al Círculo Dorado",m:["aventura", "foto"],d:"Thingvellir (la falla entre dos continentes), el géiser Strokkur, que salta cada pocos minutos, y la cascada de Gullfoss. Con tour o coche de alquiler.",q:"Gullfoss"},
  {cat:"sight",nm:"Excursión a la costa sur",m:["aventura", "foto", "romantico"],d:"Las cascadas de Seljalandsfoss y Skógafoss y la playa negra de Reynisfjara. Ojo en Reynisfjara: las olas traicioneras se llevan a gente cada año.",q:"Skogafoss"},
  {cat:"sight",nm:"Excursión a la Laguna Azul",m:["relax", "romantico"],d:"La laguna de agua lechosa azul entre campos de lava, a 45 minutos y cerca del aeropuerto: puedes ir al llegar o antes de volar. Reserva la entrada con hora.",q:"Blue Lagoon Iceland"},
  {cat:"comida",nm:"Bæjarins Beztu Pylsur",m:["gastro"],d:"El puesto de perritos calientes desde 1937: pide uno «eina með öllu» (con todo: cebolla cruda y frita y remolada).",q:"Icelandic hot dog"},
  {cat:"comida",nm:"Icelandic Street Food",m:["gastro"],d:"Sopa de cordero o de marisco servida en un pan, con repetición gratis. Barato para lo que es Reikiavik.",q:"Icelandic lamb soup"},
  {cat:"comida",nm:"Sægreifinn",m:["gastro"],d:"La caseta del puerto de la sopa de langosta y las brochetas de pescado, desde que la abrió un viejo pescador.",q:"lobster soup"},
  {cat:"comida",nm:"Grandi Mathöll",m:["gastro"],kind:"mercado",d:"Mercado de comida en una antigua nave de pescado del puerto, con puestos de todo tipo.",q:"food hall Reykjavik"},
  {cat:"cena",nm:"Messinn",m:["gastro"],d:"Pescado del día servido en la sartén caliente, con patatas y mantequilla.",q:"pan fried fish"},
  {cat:"cena",nm:"Fiskmarkaðurinn",m:["gastro", "romantico"],d:"Pescado islandés con toques japoneses en una casa antigua del centro. Pide el menú degustación.",q:"Icelandic seafood restaurant"},
  {cat:"cena",nm:"Matur og Drykkur",m:["gastro", "cultural"],d:"Recetas islandesas antiguas reinterpretadas (la cabeza de bacalao es la famosa), junto al puerto.",q:"Icelandic cuisine"},
  {cat:"cena",nm:"Dill",m:["gastro", "romantico"],lux:true,d:"El primer restaurante con estrella Michelin de Islandia: menú nórdico con lo que da la isla. Reserva con tiempo.",q:"Nordic fine dining"},
  {cat:"atardecer",nm:"Sun Voyager (Sólfar)",m:["foto", "romantico"],kind:"monumento",d:"La escultura de acero en forma de barco vikingo sobre el paseo marítimo, con el monte Esja enfrente.",q:"Sun Voyager Reykjavik"},
  {cat:"atardecer",nm:"Faro de Grótta",m:["romantico", "foto", "relax"],d:"El faro en la punta de Seltjarnarnes, a 30 minutos andando del centro: atardeceres larguísimos y, en invierno, buen sitio para las auroras. Con la marea alta, el faro queda aislado.",q:"Grotta lighthouse"},
  {cat:"copas",nm:"Kaldi Bar",m:["fiesta", "relax"],d:"El bar de la cervecera islandesa Kaldi, en Laugavegur, con happy hour por la tarde.",q:"Icelandic beer bar"},
  {cat:"copas",nm:"Skúli Craft Bar",m:["fiesta", "gastro"],d:"Cervezas artesanas islandesas de grifo en la plaza Fógetagarður.",q:"craft beer bar"},
  {cat:"copas",nm:"Slippbarinn",m:["fiesta", "romantico"],d:"Bar de cócteles del hotel Marina, junto a los astilleros del puerto viejo.",q:"cocktail bar Reykjavik"},
  {cat:"disco",nm:"Kaffibarinn",m:["fiesta"],d:"De día es un café; los viernes y sábados por la noche hay DJ hasta las 4:30. Mayores de 20 años.",q:"Kaffibarinn"}
];
Object.assign(COORDS,{"Inoda Coffee (Sanjo)":[35.00809,135.76319],"Smart Coffee":[35.00953,135.76724],"% Arabica Arashiyama":[35.01354,135.67644],"Santuario Fushimi Inari":[34.96752,135.77971],"Kinkaku-ji (Pabellón Dorado)":[35.03953,135.72954],"Ginkaku-ji (Pabellón de Plata)":[35.0269,135.79837],"Camino del Filósofo":[35.01941,135.7941],"Kiyomizu-dera":[34.9943,135.78444],"Sannenzaka y Ninenzaka":[34.99648,135.78132],"Gion y Hanamikoji":[35.00448,135.77514],"Bosque de bambú de Arashiyama":[35.01674,135.67115],"Tenryu-ji":[35.01622,135.67294],"Parque de los monos de Iwatayama":[35.00909,135.67497],"Castillo de Nijo":[35.01401,135.74854],"Sanjusangen-do":[34.98817,135.77178],"Museo Nacional de Kioto":[34.9899,135.77286],"Museo del Ferrocarril de Kioto":[34.98649,135.7427],"Museo Internacional del Manga":[35.0117,135.75918],"Santuario Yasaka":[35.0036,135.77826],"Pontocho":[35.00425,135.77121],"Excursión a Nara":[34.6829,135.8546],"Excursión a Uji":[34.8895,135.80745],"Honke Owariya":[35.01275,135.76015],"Omen (Ginkaku-ji)":[35.02616,135.79495],"Mercado de Nishiki":[35.00502,135.76557],"Katsukura (Teramachi)":[35.00388,135.76679],"Kyoto Gogyo":[35.00531,135.76392],"Ganko Takasegawa Nijoen":[35.01281,135.77083],"Kikunoi Honten":[35.00181,135.78155],"Orillas del río Kamo":[35.00904,135.77172],"Pagoda de Yasaka":[34.99849,135.77932],"L'Escamoteur":[35.00182,135.76999],"Bar Rocking Chair":[35.00097,135.76633],"Club Metro":[35.01669,135.77275],"El Cardenal":[19.4337,-99.13527],"Café de Tacuba":[19.43572,-99.13761],"Panadería Rosetta":[19.41997,-99.16061],"Zócalo":[19.43265,-99.1332],"Catedral Metropolitana":[19.43438,-99.13307],"Museo del Templo Mayor":[19.43432,-99.13177],"Palacio Nacional":[19.43255,-99.13127],"Palacio de Bellas Artes":[19.4355,-99.14126],"Museo Nacional de Antropología":[19.42615,-99.18665],"Bosque de Chapultepec":[19.42311,-99.18582],"Castillo de Chapultepec":[19.42046,-99.18209],"Museo Frida Kahlo (Casa Azul)":[19.35514,-99.16236],"Coyoacán":[19.34926,-99.16367],"Trajineras de Xochimilco":[19.25206,-99.09335],"Roma y Condesa":[19.41236,-99.16922],"Museo Soumaya":[19.44078,-99.20457],"Mercado de Artesanías La Ciudadela":[19.43076,-99.14916],"Excursión a Teotihuacán":[19.69336,-98.88313],"Contramar":[19.41961,-99.16723],"Taquería El Califa de León":[19.44103,-99.15913],"Los Cocuyos":[19.43041,-99.13873],"Mercado de Coyoacán":[19.35279,-99.1615],"Azul Histórico":[19.43289,-99.1362],"Taquería Orinoco":[19.41816,-99.15923],"Rosetta":[19.41982,-99.1597],"Pujol":[19.43229,-99.19466],"Mirador de la Torre Latinoamericana":[19.43387,-99.14061],"Terraza del Gran Hotel Ciudad de México":[19.43233,-99.13468],"Handshake Speakeasy":[19.42432,-99.1648],"Licorería Limantour":[19.41813,-99.15941],"Bar La Ópera":[19.43473,-99.13933],"Salón Tenampa":[19.44103,-99.13896],"Café Tortoni":[-34.60869,-58.37814],"Las Violetas":[-34.61127,-58.42092],"La Biela":[-34.58787,-58.39083],"Plaza de Mayo y Casa Rosada":[-34.60845,-58.37218],"Cementerio de la Recoleta":[-34.58766,-58.3936],"Teatro Colón":[-34.60109,-58.38319],"Caminito (La Boca)":[-34.63936,-58.36257],"La Bombonera":[-34.63552,-58.36492],"San Telmo y su feria":[-34.62049,-58.37178],"MALBA":[-34.57688,-58.40339],"Museo Nacional de Bellas Artes":[-34.58392,-58.39292],"El Ateneo Grand Splendid":[-34.59598,-58.39426],"Puerto Madero":[-34.60802,-58.36513],"Bosques de Palermo y el Rosedal":[-34.56968,-58.43196],"Jardín Japonés":[-34.57514,-58.40926],"Floralis Genérica":[-34.58169,-58.394],"Palacio Barolo":[-34.60966,-58.38573],"Palermo Soho":[-34.58875,-58.43017],"Excursión al Tigre y el Delta":[-34.42201,-58.58028],"Excursión a Colonia del Sacramento":[-34.46986,-57.84337],"El Cuartito":[-34.59782,-58.38547],"Pizzería Güerrín":[-34.6041,-58.38599],"Mercado de San Telmo":[-34.61905,-58.37251],"El Sanjuanino":[-34.58727,-58.38739],"Don Julio":[-34.58629,-58.42428],"La Cabrera":[-34.58936,-58.4329],"El Preferido de Palermo":[-34.58544,-58.42539],"Puente de la Mujer":[-34.60802,-58.36513],"Plaza Francia":[-34.58668,-58.39122],"Florería Atlántico":[-34.59182,-58.37934],"Bar Sur":[-34.61835,-58.37009],"La Catedral Club":[-34.60495,-58.42197],"Niceto Club":[-34.58741,-58.43891],"Sandholt":[64.14505,-21.92627],"Brauð & Co":[64.14399,-21.92607],"Reykjavík Roasters":[64.14356,-21.92662],"Hallgrímskirkja":[64.1418,-21.92671],"Harpa":[64.15043,-21.93285],"Perlan":[64.12925,-21.91903],"Museo Nacional de Islandia":[64.14195,-21.94816],"Laugavegur":[64.14524,-21.92741],"Puerto viejo de Reikiavik":[64.15102,-21.94365],"Lago Tjörnin":[64.14452,-21.94234],"Sky Lagoon":[64.11647,-21.94644],"FlyOver Iceland":[64.15658,-21.94879],"Avistamiento de ballenas":[64.15102,-21.94365],"Barco a ver frailecillos":[64.15172,-21.9432],"Excursión al Círculo Dorado":[64.31445,-20.14956],"Excursión a la costa sur":[63.5321,-19.51129],"Excursión a la Laguna Azul":[63.88005,-22.44935],"Bæjarins Beztu Pylsur":[64.14816,-21.93784],"Icelandic Street Food":[64.14645,-21.93804],"Sægreifinn":[64.15081,-21.94402],"Grandi Mathöll":[64.15447,-21.94434],"Messinn":[64.14656,-21.93783],"Fiskmarkaðurinn":[64.14773,-21.94226],"Matur og Drykkur":[64.15267,-21.95132],"Dill":[64.14454,-21.92248],"Sun Voyager (Sólfar)":[64.14701,-21.92131],"Faro de Grótta":[64.16425,-22.02194],"Kaldi Bar":[64.14569,-21.92966],"Skúli Craft Bar":[64.14753,-21.94163],"Slippbarinn":[64.15102,-21.94612],"Kaffibarinn":[64.14595,-21.93133]});
// México (sin horario de verano desde 2022), Argentina (sin horario de verano) e Islandia (UTC todo el año)
Object.assign(LOCALES,{
  MX:{n:"México",bk:"08:30",lunch:"14:30",dinner:"20:30",night:"22:00",club:"00:00",tz:-6,dst:0,tip:"Se deja entre un 10 y un 15 % en los restaurantes; en los puestos de tacos, unas monedas.",meal:"Se come fuerte de 14:00 a 16:30 («la comida») y se cena más ligero desde las 20:00."},
  AR:{n:"Argentina",bk:"09:00",lunch:"13:30",dinner:"21:30",night:"23:30",club:"02:00",tz:-3,dst:0,tip:"Se deja un 10 % en los restaurantes, mejor en efectivo.",meal:"Se cena tarde, de 21:30 a medianoche; entre medias, la «merienda» de las 17:00. Las discotecas no se llenan hasta las 2:00."},
  IS:{n:"Islandia",bk:"08:00",lunch:"12:00",dinner:"19:00",night:"21:00",club:"23:30",tz:0,dst:0,tip:"No se deja propina: el servicio va incluido.",meal:"Se come de 11:30 a 14:00 y se cena de 18:00 a 21:00; muchas cocinas cierran a las 22:00."}});
Object.assign(KEYCC,{kioto:"JP",cdmx:"MX",buenosaires:"AR",reikiavik:"IS"});
Object.assign(FARES,{kioto:"230 ¥ en bus urbano (tarifa única) y desde 220 ¥ en metro; con la tarjeta ICOCA o Suica",cdmx:"5 pesos en metro y 6 en Metrobús (con la tarjeta de Movilidad Integrada)",buenosaires:"con la tarjeta SUBE (el precio sube a menudo: mira el del día)",reikiavik:"bus Strætó: paga con la app Klappið o con tarjeta en el bus"});
// el peso argentino cambia de valor cada pocas semanas: los precios van en euros, sin convertir
Object.assign(CURR,{kioto:{sym:"¥",rate:165,step:100,mult:.85},cdmx:{sym:"MXN",rate:21,step:10,mult:.6},buenosaires:{eur:1,mult:.8},reikiavik:{sym:"ISK",rate:145,step:100,mult:1.6}});
Object.assign(ALIAS,{kioto:"kioto",kyoto:"kioto","ciudad de mexico":"cdmx",cdmx:"cdmx","mexico city":"cdmx","mexico df":"cdmx","mexico d.f.":"cdmx","ciudad de mexico df":"cdmx","buenos aires":"buenosaires",reikiavik:"reikiavik",reykjavik:"reikiavik",reikjavik:"reikiavik"});
Object.assign(AUXQ,{kioto:"Kyoto",cdmx:"Mexico City",buenosaires:"Buenos Aires",reikiavik:"Reykjavík"});
DESTINOS.forEach(d=>{if(d.n==="Kioto")d.key="kioto";if(d.n==="Ciudad de México")d.key="cdmx";if(d.n==="Buenos Aires")d.key="buenosaires";if(d.n==="Reikiavik")d.key="reikiavik";});
Object.assign(TRANSIT,{
  kioto:"Kioto se mueve en bus (tarifa única) y en metro, pero los buses del centro van llenos: para Fushimi Inari, Arashiyama y Uji, mejor el tren (JR o Keihan). Paga con ICOCA o Suica. Muchos templos están en las laderas del este: se enlazan andando.",
  cdmx:"El metro es baratísimo y llega a casi todo, pero en hora punta va a reventar (hay vagones solo para mujeres). Para moverte de noche o a Coyoacán y Xochimilco, taxi por aplicación (Uber, DiDi): no pares taxis en la calle.",
  buenosaires:"Subte (metro) y colectivos (buses) se pagan con la tarjeta SUBE, que se compra en quioscos. San Telmo, el centro y Puerto Madero se hacen andando; para Palermo y Recoleta, subte o taxi por aplicación. A La Boca, mejor en taxi.",
  reikiavik:"El centro se recorre andando en 20 minutos. Para las excursiones (Círculo Dorado, costa sur, Laguna Azul), tour o coche de alquiler: en invierno, solo si sabes conducir sobre hielo. De noviembre a enero hay luz solo de unas 11:00 a 16:00: deja los miradores y las cascadas para esas horas.",
});
SEASON.push([/frailecillos/i,[5,6,7,8],"de mayo a agosto (en el resto del año, no hay)"]);
CLOSED.push([/museo nacional de antropolog/i,1,"los lunes"],[/museo frida kahlo/i,1,"los lunes"],[/castillo de chapultepec/i,1,"los lunes"],[/museo del templo mayor/i,1,"los lunes"],
  [/^malba$/i,2,"los martes"],[/museo nacional de bellas artes/i,1,"los lunes"],[/museo nacional de kioto/i,1,"los lunes"],[/museo del ferrocarril de kioto/i,3,"los miércoles"],[/museo internacional del manga/i,3,"los miércoles"]);
HOURS.unshift([/museo nacional de antropolog/i,"09:00","18:00"],[/museo frida kahlo/i,"10:00","18:00"],[/castillo de chapultepec|museo del templo mayor/i,"09:00","17:00"],[/^malba$/i,"12:00","20:00"],
  [/kinkaku-ji/i,"09:00","17:00"],[/castillo de nijo/i,"08:45","17:00"]);
BOOK.push([/museo frida kahlo/i,"1-2 semanas","Entradas solo en su web, con hora: en taquilla no se venden."],[/^pujol$/i,"1-2 meses","Mesas muy pedidas: abre las reservas con antelación."],[/^rosetta$/i,"2-3 semanas",""],
  [/handshake/i,"1-2 semanas","Sin reserva, cola en la puerta."],[/^contramar$/i,"unos días",""],[/^don julio$/i,"3-4 semanas","Sin reserva, apúntate en la lista de la puerta y espera con una copa de cortesía."],
  [/teatro col[oó]n/i,"unos días","Visitas guiadas con hora; las funciones, con más tiempo."],[/kikunoi/i,"1-2 meses",""],[/sky lagoon/i,"unos días","Entrada con hora."],[/laguna azul/i,"1-2 semanas","Entrada con hora: sin ella no se entra."],[/^dill$/i,"2-4 semanas",""]);
DURX.push([/fushimi inari/i,150],[/kinkaku-ji/i,45],[/bosque de bamb[uú]/i,40],[/camino del fil[oó]sofo/i,60],[/museo nacional de antropolog/i,180],[/trajineras/i,120],[/museo frida kahlo/i,75],[/castillo de chapultepec/i,90],
  [/cementerio de la recoleta/i,75],[/teatro col[oó]n/i,60],[/sky lagoon/i,150],[/avistamiento de ballenas/i,210],[/frailecillos/i,75],[/^perlan$/i,90],[/^hallgr[ií]mskirkja$/i,40]);
HILLHOW.push([/fushimi inari/i,"La subida completa al monte Inari son unas 2-3 horas ida y vuelta, con muchas escaleras: hasta el cruce de Yotsutsuji, unos 45 minutos."],
  [/kiyomizu-dera/i,"Está en lo alto de la cuesta de Kiyomizu-zaka: 15 minutos de subida desde la parada de bus Gojo-zaka o Kiyomizu-michi."],
  [/^perlan$/i,"Está en lo alto de la colina de Öskjuhlíð: bus 18 o 20 minutos de subida a pie desde el centro."]);
CLUBN.push([/^club metro$/i,[5,6],"sobre todo viernes y sábados: mira su agenda"],[/^niceto club$/i,[4,5,6],"de jueves a sábado; mira la agenda"],[/^kaffibarinn$/i,[5,6],"con DJ los viernes y sábados"]);
Object.assign(VENUEX,{
  "Santuario Fushimi Inari":{busy:"Antes de las 8:00 o al anochecer: de 10:00 a 16:00, la parte baja es una procesión.",bring:"Calzado cómodo y agua: son escaleras hasta arriba.",price:"Gratis",tip:"Casi todo el mundo se da la vuelta en la primera media hora; a partir de Yotsutsuji vas casi solo."},
  "Museo Nacional de Antropología":{busy:"Entre semana por la mañana; los domingos se llena (los residentes entran gratis).",bring:"Calma: son 22 salas. Elige: la mexica (Piedra del Sol) y la maya son imprescindibles.",price:"Entrada de pago (el precio sube cada año: míralo en la web del INAH)",tip:"Para comer, el restaurante del propio museo o los puestos del Bosque de Chapultepec."},
  "Cementerio de la Recoleta":{busy:"A primera hora o última de la tarde, con mejor luz.",bring:"Un mapa (en la entrada o en el móvil): es un laberinto.",price:"Entrada de pago para turistas",tip:"La tumba de Evita está en el panteón de la familia Duarte, en un pasillo lateral: sigue a la gente."},
  "Sky Lagoon":{busy:"Al atardecer se agotan las horas: reserva con días.",bring:"Bañador; las toallas van incluidas.",price:"€€€",tip:"En invierno, ir de noche y con nieve es lo mejor del viaje."},
});


/* ============ GUÍAS HECHAS A MANO: Oslo y Varsovia — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.oslo=[
  {cat:"desayuno",nm:"Tim Wendelboe",m:["gastro"],d:"El café de especialidad más famoso de Oslo, tostado en el mismo local de Grünerløkka. Entre semana abre a las 8:30; el fin de semana, a las 11:00.",q:"specialty coffee Oslo"},
  {cat:"desayuno",nm:"Fuglen",m:["gastro", "cultural"],d:"Café de los años 60 con muebles de diseño noruego que se pueden comprar; por la noche se convierte en coctelería.",q:"Scandinavian cafe"},
  {cat:"sight",nm:"Ópera de Oslo",m:["cultural", "foto", "romantico"],kind:"monumento",d:"El edificio blanco que sale del fiordo: se sube andando por el tejado de mármol, gratis y a cualquier hora, con el puerto y Bjørvika a tus pies. Con hielo, cuidado al pisar.",q:"Oslo Opera House"},
  {cat:"sight",nm:"MUNCH",m:["cultural", "foto"],kind:"museo",d:"La mayor colección de Edvard Munch, en la torre inclinada junto a la Ópera. Las versiones de «El grito» se enseñan por turnos, y desde las plantas altas se ve todo el fiordo.",q:"Munch museum Oslo"},
  {cat:"sight",nm:"Museo Nacional de Noruega",m:["cultural"],kind:"museo",d:"Arte, arquitectura y diseño noruegos en el gran edificio nuevo junto al Ayuntamiento: aquí está «El grito» de 1893 y la sala de Munch. Cierra los lunes.",q:"Nasjonalmuseet Oslo"},
  {cat:"sight",nm:"Parque Vigeland",m:["cultural", "foto", "relax"],kind:"parque",d:"Más de 200 esculturas de Gustav Vigeland en el parque Frogner, con el Monolito de figuras humanas en lo alto. Abierto siempre y gratis.",q:"Vigeland park"},
  {cat:"sight",nm:"Fortaleza de Akershus",m:["cultural", "foto"],kind:"palacio",d:"La fortaleza medieval sobre el puerto: las murallas y el recinto son gratis y abren de 6:00 a 21:00. El castillo por dentro es de pago y en invierno abre sobre todo los fines de semana: confirma en su web.",q:"Akershus fortress"},
  {cat:"sight",nm:"Ayuntamiento de Oslo",m:["cultural", "foto"],kind:"monumento",d:"Las dos torres de ladrillo del puerto. Dentro, el gran salón de murales donde se entrega cada 10 de diciembre el Nobel de la Paz.",q:"Oslo City Hall"},
  {cat:"sight",nm:"Centro Nobel de la Paz",m:["cultural"],kind:"museo",d:"El museo de los premios Nobel de la Paz, en la antigua estación del oeste, frente al Ayuntamiento. De septiembre a diciembre cierra los lunes.",q:"Nobel Peace Center"},
  {cat:"sight",nm:"Aker Brygge y Tjuvholmen",m:["foto", "relax", "gastro"],kind:"barrio",d:"Los antiguos astilleros convertidos en paseo sobre el agua, con terrazas, arquitectura nueva y una playita al final de Tjuvholmen.",q:"Aker Brygge"},
  {cat:"sight",nm:"Museo Astrup Fearnley",m:["cultural", "foto"],kind:"museo",d:"Arte contemporáneo (Damien Hirst, Jeff Koons) bajo el tejado de vela de Renzo Piano, en la punta de Tjuvholmen. Cierra los lunes, salvo en julio y agosto.",q:"Astrup Fearnley Museet"},
  {cat:"sight",nm:"Museo Fram",m:["cultural", "aventura"],kind:"museo",d:"El barco polar Fram, el de Nansen y Amundsen, entero dentro del museo: se sube a bordo. En la península de Bygdøy; abre todos los días.",q:"Fram Museum"},
  {cat:"sight",nm:"Museo Kon-Tiki",m:["cultural", "aventura"],kind:"museo",d:"La balsa de troncos con la que Thor Heyerdahl cruzó el Pacífico en 1947, frente al Museo Fram.",q:"Kon-Tiki Museum"},
  {cat:"sight",nm:"Museo del Pueblo Noruego",m:["cultural", "foto"],kind:"museo",d:"Museo al aire libre en Bygdøy con casas de madera de todo el país y una iglesia de madera medieval (stavkirke). De octubre a abril cierra los lunes.",q:"Norsk Folkemuseum stave church"},
  {cat:"sight",nm:"Palacio Real de Oslo",m:["cultural", "foto"],kind:"parque",d:"El palacio en lo alto de la calle Karl Johan, con su parque abierto a todos. Por dentro solo se ve con visita guiada en verano (de finales de junio a mediados de agosto).",q:"Royal Palace Oslo"},
  {cat:"sight",nm:"Grünerløkka",m:["compras", "gastro", "relax"],kind:"barrio",d:"El barrio de cafés, tiendas de segunda mano y bares a orillas del río Akerselva: síguelo río arriba entre cascadas y antiguas fábricas.",q:"Grunerlokka Oslo"},
  {cat:"sight",nm:"Holmenkollen",m:["aventura", "foto"],kind:"mirador",d:"El trampolín de saltos de esquí sobre la ciudad, con el museo del esquí y la plataforma de arriba: vistas a todo el fiordo. Abre todos los días.",q:"Holmenkollen ski jump"},
  {cat:"sight",nm:"Sauna flotante KOK",m:["relax", "aventura"],kind:"termas",d:"Sauna de leña sobre una barca en el puerto, con salto al fiordo entre sesión y sesión. Abre todo el año; reserva la hora en su web.",q:"floating sauna Oslo"},
  {cat:"sight",nm:"Crucero por el fiordo de Oslo",m:["relax", "foto", "romantico"],kind:"crucero",d:"Dos horas en barco entre las islas del fiordo, desde el muelle 3 del Ayuntamiento. Sale todo el año, pero en invierno con menos salidas: mira el horario.",q:"Oslofjord cruise"},
  {cat:"sight",nm:"Excursión a Fredrikstad",m:["cultural", "foto"],d:"La ciudad vieja amurallada (Gamlebyen) mejor conservada de Escandinavia, con fosos y casas de madera, a una hora en tren.",q:"Fredrikstad Gamlebyen"},
  {cat:"comida",nm:"Mathallen",m:["gastro"],kind:"mercado",d:"El mercado gastronómico de Vulkan, junto al río: quesos, pescado, embutidos y barras para comer. Cierra los lunes (en verano a veces abre).",q:"Mathallen Oslo"},
  {cat:"comida",nm:"Fiskeriet Youngstorget",m:["gastro"],d:"Pescadería con mesas en la plaza Youngstorget: fish and chips, sopa de pescado y ostras.",q:"fish and chips"},
  {cat:"comida",nm:"Oslo Street Food",m:["gastro", "fiesta"],d:"Puestos de comida de medio mundo en un antiguo edificio de Torggata, con barra de bar. Para comer barato en una ciudad cara.",q:"street food hall"},
  {cat:"cena",nm:"Engebret Café",m:["gastro", "cultural", "romantico"],d:"El restaurante más antiguo de Oslo (desde 1857), en una casa del siglo XVIII de la plaza Bankplassen: cocina noruega de siempre.",q:"Norwegian traditional restaurant"},
  {cat:"cena",nm:"Lofoten Fiskerestaurant",m:["gastro", "romantico"],d:"Pescado y marisco noruegos con terraza sobre el muelle de Aker Brygge. La carta cambia según lo que entra.",q:"Norwegian seafood"},
  {cat:"cena",nm:"Maaemo",m:["gastro", "romantico"],lux:true,d:"Tres estrellas Michelin: un menú largo con producto noruego, con vistas a Bjørvika. Reserva con mucho tiempo.",q:"Nordic fine dining"},
  {cat:"atardecer",nm:"Parque de Ekeberg",m:["foto", "romantico", "relax"],kind:"parque",d:"Esculturas en el bosque de la colina de Ekeberg y la vista del fiordo y la ciudad que, según se cuenta, inspiró «El grito». Tranvía desde el centro.",q:"Ekebergparken view"},
  {cat:"atardecer",nm:"Tejado de la Ópera",m:["romantico", "foto"],kind:"mirador",d:"Al caer el sol, la gente se sienta en el mármol inclinado mirando al fiordo, con las islas al fondo.",q:"Oslo Opera roof sunset"},
  {cat:"copas",nm:"Himkok",m:["fiesta", "gastro"],d:"Destilería y coctelería de Storgata, fija en la lista de los 50 mejores bares del mundo. Hay patio con sidra y cervezas.",q:"Himkok bar"},
  {cat:"copas",nm:"Blå",m:["fiesta", "cultural"],d:"Sala de conciertos y club en una antigua fábrica a orillas del Akerselva, con terraza sobre el río. Jazz, electrónica y conciertos: mira la agenda.",q:"jazz club Oslo"},
  {cat:"disco",nm:"Jaeger",m:["fiesta"],d:"El club de música electrónica del centro: dos plantas, una fiesta distinta cada noche y terraza. Abre de lunes a sábado hasta las 3:00.",q:"nightclub Oslo"}
];
DB.varsovia=[
  {cat:"desayuno",nm:"Pijalnia Czekolady E. Wedel",m:["gastro", "cultural"],d:"El salón de chocolate de la marca Wedel en la calle Szpitalna: chocolate a la taza espeso y tartas, entre maderas de época.",q:"hot chocolate Warsaw"},
  {cat:"desayuno",nm:"Café Bristol",m:["gastro", "romantico"],d:"El café vienés del hotel Bristol, en la Ruta Real: desayuno y pasteles junto a la ventana.",q:"Vienna cafe Warsaw"},
  {cat:"sight",nm:"Ciudad Vieja de Varsovia",m:["cultural", "foto", "romantico"],kind:"barrio",d:"La plaza del Mercado y sus calles, reconstruidas piedra a piedra tras quedar arrasadas en 1944: Patrimonio de la Humanidad. Sigue hasta la Barbacana y las murallas.",q:"Warsaw Old Town Market Square"},
  {cat:"sight",nm:"Castillo Real de Varsovia",m:["cultural", "foto"],kind:"palacio",d:"La residencia de los reyes polacos, también reconstruida, con salones dorados y dos Rembrandt. Cierra los lunes; los miércoles la entrada es gratis.",q:"Royal Castle Warsaw"},
  {cat:"sight",nm:"Museo del Alzamiento de Varsovia",m:["cultural"],kind:"museo",d:"La insurrección de 1944 contada con objetos, voces y una réplica de las alcantarillas. Duro y muy bien hecho. Cierra los martes; los domingos es gratis.",q:"Warsaw Uprising Museum"},
  {cat:"sight",nm:"Museo POLIN",m:["cultural"],kind:"museo",d:"Mil años de historia de los judíos polacos en un edificio de vidrio frente al monumento a los Héroes del Gueto. Cierra los martes; los jueves es gratis.",q:"POLIN Museum"},
  {cat:"sight",nm:"Palacio de la Cultura y la Ciencia",m:["foto", "cultural"],kind:"mirador",d:"El rascacielos que regaló Stalin. Sube a la terraza del piso 30: toda Varsovia desde arriba. Abre todos los días de 10:00 a 20:00.",q:"Palace of Culture and Science"},
  {cat:"sight",nm:"Parque Łazienki",m:["relax", "romantico", "foto"],kind:"parque",d:"El gran parque real, con ardillas, pavos reales, el monumento a Chopin y el Palacio sobre el Agua. El parque abre a diario de 6:00 a 21:00 y es gratis; el palacio cierra los lunes.",q:"Lazienki Palace on the Isle"},
  {cat:"sight",nm:"Palacio de Wilanów",m:["cultural", "foto", "romantico"],kind:"palacio",d:"El palacio barroco del rey Juan III Sobieski, con jardines junto al lago, a 30 minutos en bus del centro. Cierra los martes; del 21 de diciembre de 2026 al 31 de enero de 2027, cerrado.",q:"Wilanow Palace"},
  {cat:"sight",nm:"Museo Nacional de Varsovia",m:["cultural"],kind:"museo",d:"Pintura polaca (la gran «Batalla de Grunwald» de Matejko) y frescos de Faras, en Nubia. Cierra los lunes.",q:"National Museum Warsaw"},
  {cat:"sight",nm:"Centro de Ciencia Copérnico",m:["aventura", "cultural"],kind:"museo",d:"Cientos de experimentos para tocar y un planetario, junto al Vístula. Ideal con niños. Algunos lunes cierra: confirma en su web.",q:"Copernicus Science Centre"},
  {cat:"sight",nm:"Ruta Real (Krakowskie Przedmieście)",m:["cultural", "foto", "compras"],kind:"barrio",d:"La avenida de palacios, iglesias y la universidad que baja del Castillo hacia Nowy Świat. Mira los bancos con botón que tocan a Chopin.",q:"Krakowskie Przedmiescie"},
  {cat:"sight",nm:"Tumba del Soldado Desconocido",m:["cultural", "foto"],kind:"monumento",d:"Lo que queda del palacio Sajón, con la guardia de honor y la llama perpetua, a la entrada del Jardín Sajón.",q:"Tomb of the Unknown Soldier Warsaw"},
  {cat:"sight",nm:"Barrio de Praga (Varsovia)",m:["cultural", "foto", "fiesta"],kind:"barrio",d:"La orilla derecha del Vístula, la que menos sufrió en la guerra: patios con altares, murales, viejas fábricas convertidas en bares y la calle Ząbkowska.",q:"Praga district Warsaw"},
  {cat:"sight",nm:"Bulevares del Vístula",m:["relax", "fiesta"],kind:"barrio",d:"El paseo junto al río bajo el centro: bici, bares en barcas y escaleras para sentarse. En verano está lleno hasta la noche.",q:"Vistula boulevards"},
  {cat:"sight",nm:"Excursión a Łódź",m:["cultural", "foto"],d:"La ciudad de las fábricas textiles, a algo más de una hora en tren: la calle Piotrkowska y la antigua fábrica de Manufaktura.",q:"Lodz Piotrkowska"},
  {cat:"comida",nm:"Zapiecek",m:["gastro"],d:"Pierogi (empanadillas polacas) de mil rellenos, en la Ciudad Vieja. Pide un plato mixto.",q:"pierogi"},
  {cat:"comida",nm:"Bar Mleczny Pod Barbakanem",m:["gastro", "cultural"],d:"Un «bar de leche» de los de siempre junto a la Barbacana: sopa, pierogi y chuletas a precio de comedor, en bandeja.",q:"milk bar Poland"},
  {cat:"comida",nm:"Hala Koszyki",m:["gastro", "fiesta"],kind:"mercado",d:"Mercado de hierro de 1909 convertido en mercado gastronómico: decenas de barras y mucho ambiente por la noche.",q:"Hala Koszyki"},
  {cat:"cena",nm:"U Fukiera",m:["gastro", "romantico", "cultural"],d:"Cocina polaca clásica en una casa de la plaza del Mercado, con salones de época y patio.",q:"Polish restaurant old town"},
  {cat:"cena",nm:"Stary Dom",m:["gastro"],d:"Cocina polaca tradicional con producto de temporada: arenques, pato y una mesa fría para empezar.",q:"Polish cuisine"},
  {cat:"cena",nm:"Rozbrat 20",m:["gastro", "romantico"],lux:true,d:"Una estrella Michelin: cocina polaca moderna y una gran carta de vinos. Reserva.",q:"fine dining Warsaw"},
  {cat:"cena",nm:"hub.praga",m:["gastro", "cultural"],lux:true,d:"Una estrella Michelin en el barrio de Praga: menú degustación con producto de pequeños productores de la zona. Reserva.",q:"tasting menu"},
  {cat:"atardecer",nm:"Playa Poniatówka",m:["relax", "romantico", "foto"],kind:"playa",d:"La playa de arena de la orilla derecha: el sol se pone detrás de los rascacielos y del Palacio de la Cultura, al otro lado del río.",q:"Warsaw skyline Vistula"},
  {cat:"atardecer",nm:"Terraza de la iglesia de Santa Ana",m:["foto", "romantico"],kind:"mirador",d:"El mirador del campanario de Santa Ana, sobre la plaza del Castillo: la Ciudad Vieja y el Vístula desde arriba.",q:"St Anne church Warsaw view"},
  {cat:"copas",nm:"El Koktel",m:["fiesta"],d:"Coctelería pequeña y premiada cerca de Nowy Świat, con carta corta y cócteles de autor.",q:"cocktail bar Warsaw"},
  {cat:"disco",nm:"Smolna",m:["fiesta"],d:"El club de techno de Varsovia, con sótano y patio. Viernes y sábados desde las 23:00 hasta la mañana; la entrada se paga en la puerta y no se hacen fotos.",q:"techno club"}
];
Object.assign(COORDS,{"Tim Wendelboe":[59.92335,10.75566],"Fuglen":[59.917,10.74013],"Ópera de Oslo":[59.90752,10.75268],"MUNCH":[59.90562,10.75516],"Museo Nacional de Noruega":[59.91163,10.72842],"Parque Vigeland":[59.92659,10.70165],"Fortaleza de Akershus":[59.9061,10.73767],"Ayuntamiento de Oslo":[59.91208,10.73372],"Centro Nobel de la Paz":[59.91161,10.7304],"Aker Brygge y Tjuvholmen":[59.90993,10.72504],"Museo Astrup Fearnley":[59.90693,10.72194],"Museo Fram":[59.90336,10.69955],"Museo Kon-Tiki":[59.90351,10.69806],"Museo del Pueblo Noruego":[59.90681,10.68436],"Palacio Real de Oslo":[59.9172,10.72763],"Grünerløkka":[59.92547,10.77742],"Holmenkollen":[59.96445,10.66679],"Sauna flotante KOK":[59.90709,10.74745],"Crucero por el fiordo de Oslo":[59.91032,10.73147],"Excursión a Fredrikstad":[59.20313,10.9535],"Mathallen":[59.92212,10.75203],"Fiskeriet Youngstorget":[59.91452,10.7497],"Oslo Street Food":[59.91586,10.75081],"Engebret Café":[59.90889,10.74217],"Lofoten Fiskerestaurant":[59.90857,10.72439],"Maaemo":[59.90755,10.75818],"Parque de Ekeberg":[59.89771,10.76006],"Tejado de la Ópera":[59.90752,10.75268],"Himkok":[59.91427,10.75152],"Blå":[59.92016,10.75284],"Jaeger":[59.91392,10.74346],"Pijalnia Czekolady E. Wedel":[52.23337,21.01473],"Café Bristol":[52.2424,21.01572],"Ciudad Vieja de Varsovia":[52.24977,21.01252],"Castillo Real de Varsovia":[52.2479,21.01528],"Museo del Alzamiento de Varsovia":[52.2321,20.98138],"Museo POLIN":[52.24937,20.99316],"Palacio de la Cultura y la Ciencia":[52.23177,21.0058],"Parque Łazienki":[52.21506,21.03581],"Palacio de Wilanów":[52.1651,21.09047],"Museo Nacional de Varsovia":[52.23169,21.02477],"Centro de Ciencia Copérnico":[52.24178,21.0286],"Ruta Real (Krakowskie Przedmieście)":[52.23954,21.01702],"Tumba del Soldado Desconocido":[52.24093,21.01131],"Barrio de Praga (Varsovia)":[52.25409,21.04304],"Bulevares del Vístula":[52.23406,21.03953],"Excursión a Łódź":[51.77689,19.45698],"Zapiecek":[52.24904,21.01183],"Bar Mleczny Pod Barbakanem":[52.25076,21.00977],"Hala Koszyki":[52.22222,21.01102],"U Fukiera":[52.24966,21.01155],"Stary Dom":[52.19577,21.02383],"Rozbrat 20":[52.2242,21.0351],"hub.praga":[52.25114,21.03604],"Playa Poniatówka":[52.23673,21.04237],"Terraza de la iglesia de Santa Ana":[52.24621,21.01436],"El Koktel":[52.23345,21.01507],"Smolna":[52.23278,21.02152]});
// Noruega (horario de verano europeo, como sus vecinos)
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

/* ============ GUÍAS HECHAS A MANO: Zagreb y Hvar — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.zagreb=[
  {cat:"desayuno",nm:"Slastičarnica Vincek",m:["gastro"],d:"La pastelería de siempre de la calle Ilica: kremšnita (milhojas de crema), tartas y helados.",q:"Croatian cream cake"},
  {cat:"desayuno",nm:"Mercado Dolac",m:["gastro", "foto", "cultural"],kind:"mercado",d:"El mercado sobre la plaza, con las sombrillas rojas: fruta, quesos frescos y flores arriba, carne y pescado en la nave de abajo. De 7:00 a 15:00 (los domingos, hasta las 13:00): ve por la mañana.",q:"Dolac market"},
  {cat:"sight",nm:"Plaza Ban Jelačić",m:["cultural", "foto"],kind:"plaza",d:"La plaza mayor de Zagreb, con la estatua ecuestre del ban y los tranvías azules cruzando. Punto de encuentro «bajo el reloj».",q:"Ban Jelacic square"},
  {cat:"sight",nm:"Catedral de Zagreb",m:["cultural", "foto"],kind:"iglesia",d:"La catedral neogótica de las dos torres. Reabrió en abril de 2026 tras las obras por el terremoto de 2020; la fachada sigue con andamios. Entrada gratis.",q:"Zagreb Cathedral"},
  {cat:"sight",nm:"Ciudad Alta (Gornji Grad)",m:["cultural", "foto", "romantico"],kind:"barrio",d:"El barrio medieval sobre la colina: la Puerta de Piedra con su capilla de velas, calles empedradas, farolas de gas y palacios barrocos.",q:"Zagreb Upper Town"},
  {cat:"sight",nm:"Iglesia de San Marcos de Zagreb",m:["cultural", "foto"],kind:"iglesia",d:"El tejado de tejas de colores con los escudos de Croacia y de Zagreb, frente al Parlamento. Restaurada y abierta de nuevo tras el terremoto.",q:"St Mark's Church Zagreb"},
  {cat:"sight",nm:"Torre Lotrščak",m:["foto", "cultural"],kind:"mirador",d:"La torre medieval de la Ciudad Alta: cada día a las 12:00 dispara el cañón del mediodía. Arriba, mirador sobre los tejados. Se sube desde la Ilica en el funicular, uno de los más cortos del mundo.",q:"Lotrscak Tower"},
  {cat:"sight",nm:"Museo de las Relaciones Rotas",m:["cultural", "romantico"],kind:"museo",d:"Objetos donados por gente de todo el mundo tras una ruptura, cada uno con su historia. Abre todos los días.",q:"Museum of Broken Relationships"},
  {cat:"sight",nm:"Museo de la Ciudad de Zagreb",m:["cultural"],kind:"museo",d:"La historia de Zagreb en un antiguo convento de clarisas de la Ciudad Alta. Cierra los lunes.",q:"Zagreb City Museum"},
  {cat:"sight",nm:"Museo Croata de Arte Naíf",m:["cultural"],kind:"museo",d:"Pintura naíf croata (Generalić, Rabuzin) en un pequeño palacio junto a San Marcos. El horario cambia según la fuente: confírmalo en su web.",q:"Croatian naive art"},
  {cat:"sight",nm:"Calle Tkalčićeva",m:["fiesta", "foto", "gastro"],kind:"barrio",d:"La calle de casas de colores bajo la Ciudad Alta, llena de terrazas y bares: el sitio para la primera cerveza de la tarde.",q:"Tkalciceva street"},
  {cat:"sight",nm:"Cementerio de Mirogoj",m:["cultural", "relax", "foto"],kind:"monumento",d:"Arcadas cubiertas de hiedra y cúpulas verdes: uno de los cementerios más bonitos de Europa. Gratis; de abril a octubre abre de 6:00 a 20:00 y en invierno de 7:30 a 18:00. Bus 106 desde la catedral.",q:"Mirogoj cemetery"},
  {cat:"sight",nm:"Parque Maksimir",m:["relax", "romantico"],kind:"parque",d:"El gran parque inglés del siglo XIX, con lagos, bosque, pabellones y el zoo de la ciudad. Tranvía 11 o 12.",q:"Maksimir park"},
  {cat:"sight",nm:"Parque Zrinjevac",m:["relax", "foto"],kind:"parque",d:"El primer parque de la «Herradura verde» de la ciudad baja: plátanos, el quiosco de música y fuentes, entre palacios del siglo XIX.",q:"Zrinjevac park"},
  {cat:"sight",nm:"Adviento en Zagreb",m:["fiesta", "romantico", "gastro"],kind:"plaza",d:"Mercados de Navidad, luces y casetas de vino caliente y salchichas por todo el centro (Zrinjevac, Ciudad Alta, Ban Jelačić). En 2026, del 28 de noviembre al 7 de enero.",q:"Advent Zagreb"},
  {cat:"sight",nm:"Excursión a los lagos de Plitvice",m:["aventura", "foto", "relax"],d:"Dieciséis lagos turquesa unidos por cascadas y pasarelas de madera, a unas dos horas en bus. Abre todo el año; en verano, compra la entrada con hora en su web.",q:"Plitvice lakes"},
  {cat:"sight",nm:"Excursión a Samobor",m:["gastro", "relax", "foto"],d:"El pueblo de la plaza de colores y el río, a 40 minutos en bus: aquí se come la kremšnita más famosa del país.",q:"Samobor"},
  {cat:"comida",nm:"La Štruk",m:["gastro"],d:"Solo štrukli, la masa rellena de queso fresco de Zagorje: cocidos, gratinados o dulces. En una callejuela entre Tkalčićeva y la catedral.",q:"strukli"},
  {cat:"comida",nm:"Konoba Didov San",m:["gastro", "cultural"],d:"Cocina croata tradicional, del interior y de la costa, en una casa de piedra de la Ciudad Alta.",q:"Croatian konoba"},
  {cat:"cena",nm:"Nuré",m:["gastro", "romantico"],d:"Bib Gourmand de la guía Michelin y su «apertura del año» 2026 en Croacia: cocina croata moderna a buen precio, junto a la plaza de las Flores.",q:"modern Croatian cuisine"},
  {cat:"cena",nm:"Noel",m:["gastro", "romantico"],lux:true,d:"Una estrella Michelin: menú degustación con producto croata, en el centro. Reserva.",q:"fine dining Zagreb"},
  {cat:"cena",nm:"Dubravkin Put",m:["gastro", "romantico"],lux:true,d:"Una estrella Michelin en el bosque de Tuškanac, a cinco minutos de la Ciudad Alta: cocina del Adriático y terraza entre árboles. Reserva.",q:"Adriatic fish fine dining"},
  {cat:"atardecer",nm:"Paseo Strossmayer",m:["romantico", "foto", "relax"],kind:"mirador",d:"El paseo bajo los árboles por el borde sur de la Ciudad Alta, junto a la torre Lotrščak: la ciudad baja y sus tejados se encienden al caer el sol.",q:"Strossmayer promenade"},
  {cat:"atardecer",nm:"Lago Jarun",m:["relax", "romantico", "fiesta"],kind:"parque",d:"El lago de los zagrebíes, al oeste: paseo alrededor del agua y bares en la orilla para ver ponerse el sol. Tranvía 17.",q:"Jarun lake"},
  {cat:"copas",nm:"Vinoteca Bornstein",m:["gastro", "romantico"],d:"Tienda de vinos croatas en Kaptol, con bodega de piedra, donde se prueban por copas.",q:"Croatian wine bar"},
  {cat:"disco",nm:"KSET",m:["fiesta", "cultural"],d:"El club de los estudiantes de ingeniería, institución de la noche de Zagreb: conciertos entre semana y fiestas con DJ, sobre todo los sábados. Mira la agenda.",q:"student club"}
];
DB.hvar=[
  {cat:"desayuno",nm:"Nonica",m:["gastro"],d:"Pastelería en una callejuela detrás del teatro: tartas y dulces de la isla con un café.",q:"Croatian pastry"},
  {cat:"sight",nm:"Fortaleza Fortica (Španjola)",m:["foto", "cultural", "aventura"],kind:"palacio",d:"La fortaleza sobre el pueblo: 15 minutos de subida entre pinos y la vista del puerto y las islas Pakleni. Abre de 9:00 a 18:00; la entrada combinada (15 €) incluye también el teatro y la logia.",q:"Hvar fortress view"},
  {cat:"sight",nm:"Plaza de San Esteban (Pjaca)",m:["cultural", "foto"],kind:"plaza",d:"La gran plaza de piedra blanca entre el puerto y la catedral. Siéntate en una terraza a mirar.",q:"Hvar main square"},
  {cat:"sight",nm:"Catedral de San Esteban de Hvar",m:["cultural"],kind:"iglesia",d:"La catedral renacentista al fondo de la plaza, con su campanario. Abre por la mañana y al final de la tarde (cierra a mediodía).",q:"Hvar Cathedral"},
  {cat:"sight",nm:"Teatro de Hvar (1612)",m:["cultural"],kind:"museo",d:"Uno de los primeros teatros públicos de Europa, en el piso alto del Arsenal. El Arsenal en sí está cerrado a las visitas; el teatro abre de 10:00 a 18:00.",q:"Hvar theatre"},
  {cat:"sight",nm:"Convento benedictino de Hvar",m:["cultural"],kind:"museo",d:"Las monjas benedictinas hacen aquí el encaje de fibra de pita, Patrimonio Inmaterial de la Humanidad; pequeño museo. Cierra los domingos y los jueves por la tarde.",q:"agave lace Hvar"},
  {cat:"sight",nm:"Islas Pakleni",m:["relax", "aventura", "romantico"],kind:"playa",d:"Los islotes de pinos frente al puerto: taxibarcos desde la Riva (15-20 minutos) a Palmižana y Jerolim, con calas, restaurantes y beach bars. En temporada salen cada hora; fuera de ella casi no hay barcos.",q:"Pakleni islands"},
  {cat:"sight",nm:"Playa de Pokonji Dol",m:["relax"],kind:"playa",d:"Cala de guijarros a unos 20 minutos andando al este del pueblo, con un islote enfrente. Lleva escarpines.",q:"Pokonji Dol beach"},
  {cat:"sight",nm:"Riva de Hvar",m:["foto", "romantico"],kind:"barrio",d:"El paseo del puerto, con yates, palmeras y el Arsenal; sigue hacia el oeste por el paseo de pinos hasta las calas.",q:"Hvar harbour"},
  {cat:"sight",nm:"Excursión a Stari Grad",m:["cultural", "relax"],d:"El pueblo más antiguo de la isla (fundado por los griegos) y la llanura de Stari Grad, con las parcelas griegas aún visibles: Patrimonio de la Humanidad. Bus de unos 20 minutos.",q:"Stari Grad Hvar"},
  {cat:"sight",nm:"Excursión en barco a la Cueva Azul (Biševo)",m:["aventura", "foto", "relax"],d:"Día en lancha a la Cueva Azul de Biševo y la isla de Vis, con baños por el camino. Solo con buen tiempo: con olas la cueva cierra. Sobre todo de mayo a octubre.",q:"Blue Cave Bisevo"},
  {cat:"comida",nm:"Konoba Menego",m:["gastro", "cultural"],d:"Taberna rústica en una escalera de la parte alta: platos fríos de la isla (queso, jamón, verduras en aceite) y vino de Hvar. Abre de abril a noviembre.",q:"Dalmatian konoba"},
  {cat:"comida",nm:"Giaxa",m:["gastro", "romantico"],d:"Cocina dálmata y pescado en un palacete gótico con jardín, en el centro. Fuera de temporada, confirma que esté abierto.",q:"Dalmatian seafood"},
  {cat:"cena",nm:"Gariful",m:["gastro", "romantico"],lux:true,d:"Pescado y marisco sobre el agua, al final de la Riva, entre los yates. Caro. En invierno, confirma que esté abierto.",q:"seafood terrace"},
  {cat:"atardecer",nm:"Hula Hula",m:["fiesta", "romantico", "relax"],d:"El beach bar sobre las rocas, a 15 minutos andando al oeste del pueblo: la fiesta empieza hacia la puesta de sol. De mayo a octubre.",q:"Hula Hula Hvar sunset"},
  {cat:"copas",nm:"Carpe Diem Beach (Marinkovac)",m:["fiesta"],d:"El beach club en la isla de Marinkovac, a 10 minutos en barco: after-beach con DJ de 16:00 a medianoche. Solo en verano, de junio a mediados de septiembre; las fechas de 2027 aún no están publicadas: confírmalas.",q:"beach club"}
];
Object.assign(COORDS,{"Slastičarnica Vincek":[45.81328,15.97334],"Mercado Dolac":[45.81429,15.97724],"Plaza Ban Jelačić":[45.81309,15.97717],"Catedral de Zagreb":[45.81446,15.97986],"Ciudad Alta (Gornji Grad)":[45.81573,15.97525],"Iglesia de San Marcos de Zagreb":[45.81639,15.97363],"Torre Lotrščak":[45.81463,15.97326],"Museo de las Relaciones Rotas":[45.81497,15.97353],"Museo de la Ciudad de Zagreb":[45.81858,15.97502],"Museo Croata de Arte Naíf":[45.81538,15.97328],"Calle Tkalčićeva":[45.82043,15.97644],"Cementerio de Mirogoj":[45.83785,15.98572],"Parque Maksimir":[45.81875,16.0124],"Parque Zrinjevac":[45.81048,15.97825],"Adviento en Zagreb":[45.81048,15.97825],"Excursión a los lagos de Plitvice":[44.8523,15.59035],"Excursión a Samobor":[45.80177,15.70952],"La Štruk":[45.81492,15.97684],"Konoba Didov San":[45.81747,15.97322],"Nuré":[45.81239,15.97092],"Noel":[45.81099,15.98828],"Dubravkin Put":[45.8185,15.97333],"Paseo Strossmayer":[45.81427,15.97413],"Lago Jarun":[45.78085,15.91333],"Vinoteca Bornstein":[45.81788,15.97816],"KSET":[45.80153,15.97169],"Nonica":[43.17163,16.44163],"Fortaleza Fortica (Španjola)":[43.17474,16.4421],"Plaza de San Esteban (Pjaca)":[43.17242,16.44186],"Catedral de San Esteban de Hvar":[43.17218,16.44335],"Teatro de Hvar (1612)":[43.17212,16.44147],"Convento benedictino de Hvar":[43.17313,16.44204],"Islas Pakleni":[43.16237,16.39383],"Playa de Pokonji Dol":[43.15655,16.45271],"Riva de Hvar":[43.17096,16.44131],"Excursión a Stari Grad":[43.18248,16.59573],"Excursión en barco a la Cueva Azul (Biševo)":[42.98021,16.02211],"Konoba Menego":[43.17325,16.4423],"Giaxa":[43.17264,16.44296],"Gariful":[43.17007,16.44136],"Hula Hula":[43.17149,16.43144],"Carpe Diem Beach (Marinkovac)":[43.15847,16.42639]});
Object.assign(KEYCC,{zagreb:"HR",hvar:"HR"});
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

/* ============ GUÍAS HECHAS A MANO: Córdoba y Toledo — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.cordoba=[
  {cat:"desayuno",nm:"Bar Santos",m:["gastro"],d:"El bar diminuto frente a la Mezquita famoso por su tortilla de patatas gigante: un pincho y un café de pie.",q:"Spanish tortilla"},
  {cat:"sight",nm:"Mezquita-Catedral de Córdoba",m:["cultural", "foto", "romantico"],kind:"iglesia",d:"El bosque de columnas y arcos rojos y blancos, con la catedral renacentista dentro. De lunes a sábado se entra gratis de 8:30 a 9:30 (acceso hasta las 9:20); los domingos por la mañana solo abre de 8:30 a 11:30 por el culto.",q:"Mezquita Cordoba arches"},
  {cat:"sight",nm:"Torre campanario de la Mezquita",m:["foto", "aventura"],kind:"mirador",d:"Subida por turnos con hora, cada media hora más o menos, a la antigua torre del alminar: la Mezquita y los tejados de la Judería desde arriba.",q:"Cordoba bell tower view"},
  {cat:"sight",nm:"Alcázar de los Reyes Cristianos",m:["cultural", "foto", "romantico"],kind:"palacio",d:"La fortaleza de los Reyes Católicos con jardines de estanques, cipreses y naranjos. Cierra los lunes. En 2026 sigue en obras: solo se ve la parte abierta.",q:"Alcazar Cordoba gardens"},
  {cat:"sight",nm:"Judería de Córdoba",m:["cultural", "foto", "romantico"],kind:"barrio",d:"Las callejas blancas junto a la Mezquita: la calleja de las Flores con la torre al fondo, patios con macetas y la estatua de Maimónides.",q:"Calleja de las Flores"},
  {cat:"sight",nm:"Sinagoga de Córdoba",m:["cultural"],kind:"iglesia",d:"Una de las pocas sinagogas medievales que quedan en España (1315), con yeserías mudéjares. Pequeña: se ve en un rato. Cierra los lunes.",q:"Cordoba synagogue"},
  {cat:"sight",nm:"Palacio de Viana",m:["cultural", "romantico", "foto"],kind:"palacio",d:"Un palacio con doce patios llenos de flores, de los que se ven todo el año. Cierra los lunes (salvo algunas aperturas especiales).",q:"Palacio de Viana patios"},
  {cat:"sight",nm:"Fiesta de los Patios de Córdoba",m:["foto", "romantico", "cultural"],kind:"barrio",d:"En mayo, los vecinos abren sus patios cubiertos de macetas al público, gratis, por San Basilio, Santa Marina y San Lorenzo. En 2027 está previsto del 3 al 16 de mayo, aún sin confirmar por el Ayuntamiento: confírmalo.",q:"Cordoba patios festival"},
  {cat:"sight",nm:"Torre de la Calahorra",m:["cultural", "foto"],kind:"museo",d:"La torre que guarda la otra punta del Puente Romano: dentro, un museo sobre la convivencia de las tres culturas; arriba, la mejor vista de la Mezquita sobre el río.",q:"Calahorra tower Cordoba"},
  {cat:"sight",nm:"Templo romano de Córdoba",m:["cultural", "foto"],kind:"ruinas",d:"Columnas de un templo del siglo I levantadas junto al Ayuntamiento. Se ve desde la calle en un minuto.",q:"Roman temple Cordoba"},
  {cat:"sight",nm:"Plaza de la Corredera",m:["foto", "gastro"],kind:"plaza",d:"Plaza mayor porticada del siglo XVII, rodeada de terrazas. Por la mañana, mercado en los bajos.",q:"Plaza de la Corredera"},
  {cat:"sight",nm:"Plaza del Potro",m:["cultural", "foto"],kind:"plaza",d:"La plaza de la fuente del potro, citada en el Quijote, con la Posada del Potro y el museo de Julio Romero de Torres.",q:"Plaza del Potro"},
  {cat:"sight",nm:"Iglesias fernandinas",m:["cultural"],kind:"iglesia",d:"Las iglesias que mandó levantar Fernando III tras conquistar la ciudad (San Lorenzo, Santa Marina, San Pablo...), góticas con rosetones y torres mudéjares, por los barrios de los patios.",q:"Iglesia San Lorenzo Cordoba"},
  {cat:"sight",nm:"Excursión a Medina Azahara",m:["cultural", "foto"],d:"Las ruinas de la ciudad palacio del califa Abderramán III, a 8 km: Patrimonio de la Humanidad, con museo. Cierra los lunes. Bus turístico desde el centro o taxi.",q:"Medina Azahara"},
  {cat:"comida",nm:"Bodegas Campos",m:["gastro", "cultural"],d:"Antigua bodega de 1908 con patios y barricas firmadas por famosos: cocina cordobesa (salmorejo, rabo de toro, flamenquín).",q:"salmorejo"},
  {cat:"comida",nm:"Casa Pepe de la Judería",m:["gastro", "romantico"],d:"Casa de la Judería con patio andaluz y azotea: salmorejo y rabo de toro, a dos calles de la Mezquita.",q:"rabo de toro"},
  {cat:"comida",nm:"Mercado Victoria",m:["gastro", "fiesta"],kind:"mercado",d:"Mercado de hierro de finales del siglo XIX en los jardines de la Victoria, hoy con puestos de comida y barra.",q:"food market"},
  {cat:"cena",nm:"Taberna Salinas",m:["gastro"],d:"Taberna clásica de patio cubierto, sin reservas: berenjenas con miel, naranjas con bacalao y flamenquín.",q:"Andalusian tavern"},
  {cat:"cena",nm:"Noor",m:["gastro", "romantico"],lux:true,d:"Dos estrellas Michelin: Paco Morales cocina la Córdoba andalusí de los califas, con menú degustación. Reserva con tiempo.",q:"fine dining Andalusian"},
  {cat:"cena",nm:"ReComiendo",m:["gastro", "romantico"],lux:true,d:"Estrella Michelin desde la guía de 2026: menú degustación de cocina cordobesa. Reserva.",q:"tasting menu Spain"},
  {cat:"atardecer",nm:"Puente Romano",m:["romantico", "foto"],kind:"puente",d:"Cruza el puente al caer el sol: la Mezquita y el río se tiñen de naranja, con la Calahorra a la espalda.",q:"Roman bridge Cordoba sunset"},
  {cat:"atardecer",nm:"Molino de la Albolafia",m:["romantico", "relax", "foto"],kind:"mirador",d:"La noria árabe sobre el Guadalquivir, junto al puente, entre los sotos del río: buen sitio para ver anochecer.",q:"Albolafia mill"},
  {cat:"copas",nm:"Bodega Guzmán",m:["fiesta", "cultural"],d:"Taberna de la Judería con vino de Montilla-Moriles servido de la barrica y paredes llenas de carteles de toros.",q:"Montilla wine bar"}
];
DB.toledo=[
  {cat:"desayuno",nm:"Confitería Santo Tomé",m:["gastro", "compras"],d:"Obrador histórico de mazapán de Toledo: prueba las figuritas y las «delicias» con un café.",q:"marzipan Toledo"},
  {cat:"sight",nm:"Catedral Primada de Toledo",m:["cultural", "foto"],kind:"iglesia",d:"La gran catedral gótica: el Transparente, la sillería del coro, la sacristía con cuadros del Greco y la custodia de Arfe. Los domingos por la mañana no hay visita turística (misas): ve por la tarde.",q:"Toledo Cathedral"},
  {cat:"sight",nm:"Alcázar y Museo del Ejército",m:["cultural", "foto"],kind:"museo",d:"La fortaleza cuadrada en lo alto de Toledo, hoy museo del Ejército. Cierra los lunes; de 10:00 a 17:00.",q:"Alcazar of Toledo"},
  {cat:"sight",nm:"Sinagoga del Tránsito",m:["cultural"],kind:"museo",d:"La sinagoga de 1357 con yeserías mudéjares y techo de madera, hoy Museo Sefardí. Cierra los lunes; los domingos es gratis.",q:"Synagogue of El Transito"},
  {cat:"sight",nm:"Sinagoga de Santa María la Blanca",m:["cultural", "foto"],kind:"iglesia",d:"Arcos de herradura blancos y capiteles de piñas: una sinagoga del siglo XII que parece una mezquita.",q:"Santa Maria la Blanca"},
  {cat:"sight",nm:"Monasterio de San Juan de los Reyes",m:["cultural", "foto", "romantico"],kind:"iglesia",d:"El monasterio gótico que mandaron hacer los Reyes Católicos, con un claustro precioso. En la fachada cuelgan las cadenas de los cautivos liberados en Granada.",q:"San Juan de los Reyes cloister"},
  {cat:"sight",nm:"Iglesia de Santo Tomé",m:["cultural"],kind:"iglesia",d:"Una iglesia pequeña para un solo cuadro: «El entierro del señor de Orgaz», la obra maestra del Greco. Suele haber cola.",q:"El Greco Burial Count Orgaz"},
  {cat:"sight",nm:"Museo del Greco",m:["cultural"],kind:"museo",d:"Casa y jardín recreados en la judería, con el «Apostolado» y la vista de Toledo del Greco. Cierra los lunes; gratis el sábado desde las 14:00 y el domingo.",q:"El Greco museum"},
  {cat:"sight",nm:"Mezquita del Cristo de la Luz",m:["cultural", "foto"],kind:"iglesia",d:"Una mezquita del año 999, pequeña y casi intacta, con nueve cúpulas distintas y un jardín junto a la Puerta del Sol.",q:"Cristo de la Luz mosque"},
  {cat:"sight",nm:"Puerta de Bisagra",m:["cultural", "foto"],kind:"monumento",d:"La puerta monumental de la muralla, con el escudo de Carlos V, por donde se entra desde la parte nueva.",q:"Puerta de Bisagra"},
  {cat:"sight",nm:"Puente de San Martín",m:["foto", "romantico"],kind:"puente",d:"El puente medieval sobre el Tajo a los pies de San Juan de los Reyes. Hay tirolina sobre el río.",q:"Puente de San Martin Toledo"},
  {cat:"sight",nm:"Plaza de Zocodover",m:["foto", "cultural"],kind:"plaza",d:"La plaza mayor de Toledo, con el arco de la Sangre. Sitio para quedar; para comer, mejor en otras calles.",q:"Zocodover"},
  {cat:"sight",nm:"Museo de Santa Cruz",m:["cultural"],kind:"museo",d:"Un hospital renacentista con un patio plateresco y cuadros del Greco y tapices.",q:"Museo de Santa Cruz Toledo"},
  {cat:"sight",nm:"Judería de Toledo",m:["cultural", "foto", "compras"],kind:"barrio",d:"Las calles de las sinagogas y los talleres de damasquinado y espadas, entre Santo Tomé y San Juan de los Reyes. Fíjate en las baldosas con la estrella de David.",q:"Toledo Jewish quarter"},
  {cat:"sight",nm:"Excursión a Consuegra",m:["foto", "cultural"],d:"Los molinos de viento del Quijote y el castillo sobre el cerro, a una hora en coche.",q:"Consuegra windmills"},
  {cat:"comida",nm:"Bar Ludeña",m:["gastro"],d:"Taberna de toda la vida en la plaza de la Magdalena: pide carcamusas (guiso de magro con tomate y guisantes).",q:"carcamusas"},
  {cat:"comida",nm:"La Orza",m:["gastro", "romantico"],d:"Cocina toledana en la judería: perdiz estofada y lomo de orza. Menú del día entre semana.",q:"partridge stew"},
  {cat:"cena",nm:"Iván Cerdeño",m:["gastro", "romantico"],lux:true,d:"Dos estrellas Michelin en el Cigarral del Ángel, con vistas al Tajo: cocina de caza y del campo castellano. Reserva.",q:"Castilian fine dining"},
  {cat:"cena",nm:"Restaurante Adolfo",m:["gastro", "romantico"],lux:true,d:"Uno de los restaurantes clásicos de Toledo, en una casa junto a la catedral.",q:"Spanish fine dining"},
  {cat:"atardecer",nm:"Mirador del Valle",m:["romantico", "foto"],kind:"mirador",d:"La postal de Toledo entera sobre el Tajo, desde la carretera de circunvalación al otro lado del río. Al atardecer, la ciudad se vuelve dorada.",q:"Toledo skyline sunset"}
];
Object.assign(COORDS,{"Bar Santos":[37.87997,-4.77924],"Mezquita-Catedral de Córdoba":[37.87903,-4.77945],"Torre campanario de la Mezquita":[37.87955,-4.78032],"Alcázar de los Reyes Cristianos":[37.87523,-4.78306],"Judería de Córdoba":[37.88035,-4.77962],"Sinagoga de Córdoba":[37.87981,-4.78338],"Palacio de Viana":[37.88867,-4.77432],"Fiesta de los Patios de Córdoba":[37.87557,-4.78453],"Torre de la Calahorra":[37.87563,-4.77659],"Templo romano de Córdoba":[37.88479,-4.77639],"Plaza de la Corredera":[37.88357,-4.77449],"Plaza del Potro":[37.88101,-4.77482],"Iglesias fernandinas":[37.88856,-4.76886],"Excursión a Medina Azahara":[37.88598,-4.86699],"Bodegas Campos":[37.88172,-4.77323],"Casa Pepe de la Judería":[37.87974,-4.78125],"Mercado Victoria":[37.88385,-4.78543],"Taberna Salinas":[37.88413,-4.77582],"Noor":[37.88979,-4.75849],"ReComiendo":[37.90834,-4.77625],"Puente Romano":[37.87665,-4.77796],"Molino de la Albolafia":[37.87678,-4.77999],"Bodega Guzmán":[37.88046,-4.78368],"Confitería Santo Tomé":[39.85682,-4.02742],"Catedral Primada de Toledo":[39.85691,-4.02427],"Alcázar y Museo del Ejército":[39.85801,-4.0205],"Sinagoga del Tránsito":[39.85568,-4.02961],"Sinagoga de Santa María la Blanca":[39.85696,-4.03029],"Monasterio de San Juan de los Reyes":[39.85782,-4.03193],"Iglesia de Santo Tomé":[39.85675,-4.0282],"Museo del Greco":[39.85586,-4.02877],"Mezquita del Cristo de la Luz":[39.8606,-4.02418],"Puerta de Bisagra":[39.86247,-4.02532],"Puente de San Martín":[39.85668,-4.03413],"Plaza de Zocodover":[39.85948,-4.02142],"Museo de Santa Cruz":[39.86025,-4.02041],"Judería de Toledo":[39.85669,-4.03061],"Excursión a Consuegra":[39.45523,-3.60819],"Bar Ludeña":[39.85865,-4.02229],"La Orza":[39.85562,-4.02789],"Iván Cerdeño":[39.86168,-4.04595],"Restaurante Adolfo":[39.85799,-4.02399],"Mirador del Valle":[39.85031,-4.02279]});
Object.assign(KEYCC,{cordoba:"ES",toledo:"ES"});
Object.assign(FARES,{cordoba:"billete sencillo de bus urbano (Aucorsa), al conductor",toledo:"billete de bus urbano, al conductor; las escaleras mecánicas de Recaredo son gratis"});
Object.assign(CURR,{cordoba:{eur:1,mult:.8},toledo:{eur:1,mult:.85}});
Object.assign(ALIAS,{cordoba:"cordoba","cordoba espana":"cordoba","cordoba, espana":"cordoba",cordova:"cordoba",toledo:"toledo","toledo espana":"toledo"});
Object.assign(AUXQ,{cordoba:"Córdoba, Spain",toledo:"Toledo, Spain"});
if(!DESTINOS.some(d=>d.n==="Córdoba"))DESTINOS.push({n:"Córdoba",c:"España",fl:"🇪🇸",key:"cordoba"});
if(!DESTINOS.some(d=>d.n==="Toledo"))DESTINOS.push({n:"Toledo",c:"España",fl:"🇪🇸",key:"toledo"});
Object.assign(TRANSIT,{
  cordoba:"El casco histórico, la Judería y la ribera se hacen andando: calles estrechas y casi sin coches. Bus urbano (Aucorsa) para la estación de tren; a Medina Azahara, el bus turístico o taxi.",
  toledo:"Toledo es una colina: desde la estación o el aparcamiento, sube por las escaleras mecánicas de Recaredo o de Safont (gratis) o en bus urbano hasta Zocodover. Dentro del casco, todo andando, con cuestas. El AVE desde Madrid tarda unos 35 minutos.",
});
SEASON.push([/fiesta de los patios/i,[5],"en mayo (en 2027, previsto del 3 al 16, sin confirmar)"]);
CLOSED.push([/alc[aá]zar de los reyes cristianos/i,1,"los lunes"],[/^sinagoga de c[oó]rdoba$/i,1,"los lunes"],[/palacio de viana/i,1,"los lunes"],[/medina azahara/i,1,"los lunes"],
  [/alc[aá]zar y museo del ej[eé]rcito/i,1,"los lunes"],[/sinagoga del tr[aá]nsito/i,1,"los lunes"],[/museo del greco/i,1,"los lunes"]);
HOURS.unshift([/alc[aá]zar y museo del ej[eé]rcito/i,"10:00","17:00"],[/sinagoga del tr[aá]nsito/i,"09:30","19:30","18:00"],[/museo del greco/i,"09:30","19:30","18:00"]);
BOOK.push([/mezquita-catedral de c[oó]rdoba/i,"unos días","Compra la entrada en su web oficial (es el único canal oficial)."],[/torre campanario de la mezquita/i,"unos días","Subidas por turnos con hora y pocas plazas."],
  [/hammam al [aá]ndalus/i,"unos días","Con cita."],[/^noor$/i,"1-2 meses","Dos estrellas: mesas muy pedidas."],[/^recomiendo$/i,"1-2 semanas",""],[/iv[aá]n cerde[nñ]o/i,"2-4 semanas",""],
  [/catedral primada de toledo/i,"opcional","La entrada se compra en su web o en taquilla."]);
DURX.push([/mezquita-catedral de c[oó]rdoba/i,120],[/alc[aá]zar de los reyes cristianos/i,90],[/palacio de viana/i,75],[/hammam al [aá]ndalus/i,120],[/fiesta de los patios/i,150],[/torre campanario de la mezquita/i,30],
  [/catedral primada de toledo/i,120],[/alc[aá]zar y museo del ej[eé]rcito/i,120],[/iglesia de santo tom[eé]/i,30],[/sinagoga del tr[aá]nsito/i,60]);
HILLHOW.push([/alc[aá]zar y museo del ej[eé]rcito|plaza de zocodover|catedral primada de toledo/i,"Toledo está en lo alto de un cerro: desde abajo, escaleras mecánicas de Recaredo (junto a la Puerta de Bisagra) o bus urbano hasta Zocodover."],
  [/mirador del valle/i,"Al otro lado del Tajo: en coche, taxi o el tren turístico; andando desde el puente de Alcántara son unos 30-40 minutos de cuesta."]);
Object.assign(VENUEX,{
  "Mezquita-Catedral de Córdoba":{busy:"A primera hora (de lunes a sábado, de 8:30 a 9:30 la entrada es gratis) o a última hora de la tarde.",bring:"La entrada comprada en la web oficial; hombros y rodillas cubiertos.",price:"Entrada de pago (gratis en la primera hora, de lunes a sábado)",tip:"No te pierdas el mihrab, al fondo, con mosaicos bizantinos dorados."},
  "Catedral Primada de Toledo":{busy:"Entre semana a primera hora; el domingo por la mañana no hay visita turística.",bring:"Tiempo: la catedral sola son dos horas largas.",price:"Entrada de pago",tip:"Busca el Transparente detrás del altar mayor: la luz entra por un agujero abierto en la bóveda."},
});
Object.assign(INFO_MAS.best,{cordoba:["Abr – May · Oct – Nov","18° – 28°"],toledo:["Abr – Jun · Sep – Oct","15° – 27°"]});
Object.assign(GUIDE_REV,{cordoba:"nov. 2026",toledo:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Santiago de Compostela, Salamanca y Cádiz — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.santiagodecompostela=[
  {cat:"desayuno",nm:"Café Casino",m:["gastro", "cultural"],d:"Café clásico de techos altos y maderas talladas en la Rúa do Vilar: café con tarta de Santiago.",q:"Tarta de Santiago"},
  {cat:"sight",nm:"Catedral de Santiago",m:["cultural", "foto", "romantico"],kind:"iglesia",d:"El final del Camino: la fachada del Obradoiro, el abrazo al apóstol y la cripta con sus restos. La entrada al templo es gratis; el museo y el Pórtico, de pago.",q:"Santiago de Compostela Cathedral"},
  {cat:"sight",nm:"Pórtico de la Gloria",m:["cultural", "foto"],kind:"monumento",d:"El pórtico románico del maestro Mateo, restaurado con sus colores originales. Se entra con hora reservada y en grupos de 25 como máximo: reserva en la web de la catedral.",q:"Portico de la Gloria"},
  {cat:"sight",nm:"Praza do Obradoiro",m:["foto", "cultural", "romantico"],kind:"plaza",d:"La gran plaza de la catedral, el Hostal dos Reis Católicos, el Pazo de Raxoi y San Xerome. Siéntate en el suelo a ver llegar a los peregrinos.",q:"Praza do Obradoiro"},
  {cat:"sight",nm:"Praza da Quintana",m:["foto", "romantico"],kind:"plaza",d:"La plaza escalonada detrás de la catedral, con la Porta Santa (solo se abre en Año Santo). De noche, busca la sombra del «peregrino» en la pared.",q:"Praza da Quintana"},
  {cat:"sight",nm:"Mercado de Abastos de Santiago",m:["gastro", "foto", "cultural"],kind:"mercado",d:"El mercado de piedra de la ciudad vieja: marisco, quesos de tetilla y grelos. Abre por la mañana de lunes a sábado; compras el marisco y te lo cocinan en algunos puestos.",q:"Mercado de Abastos Santiago"},
  {cat:"sight",nm:"Museo do Pobo Galego",m:["cultural"],kind:"museo",d:"La Galicia de siempre (oficios, aperos, trajes) en el convento de San Domingos de Bonaval, con su escalera de tres espirales. Cierra los lunes; los domingos es gratis.",q:"Museo do Pobo Galego triple staircase"},
  {cat:"sight",nm:"Parque de Bonaval",m:["relax", "foto"],kind:"parque",d:"El antiguo cementerio del convento convertido en parque en terrazas, con vistas a las torres de la catedral.",q:"Bonaval park"},
  {cat:"sight",nm:"Monasterio de San Martiño Pinario",m:["cultural"],kind:"iglesia",d:"El enorme monasterio benedictino frente a la Azabachería, con un retablo barroco desbordante.",q:"San Martino Pinario"},
  {cat:"sight",nm:"Rúa do Franco",m:["gastro", "fiesta", "foto"],kind:"barrio",d:"La calle de los vinos y las tapas que baja del Obradoiro: pulpo, pimientos de Padrón y albariño.",q:"Rua do Franco"},
  {cat:"sight",nm:"Cidade da Cultura",m:["cultural", "foto"],kind:"museo",d:"Los edificios de piedra de Peter Eisenman en el monte Gaiás, con exposiciones y vistas a la ciudad. Bus desde el centro; el horario cambia según el edificio: confírmalo en su web.",q:"Cidade da Cultura Galicia"},
  {cat:"sight",nm:"Excursión a A Coruña",m:["foto", "relax", "cultural"],d:"A media hora en tren: la Torre de Hércules (el faro romano en uso más antiguo del mundo), las galerías acristaladas de la Marina y el paseo marítimo.",q:"Tower of Hercules"},
  {cat:"sight",nm:"Excursión a Fisterra",m:["aventura", "foto", "romantico"],d:"El «fin del mundo» de los romanos: el faro sobre el Atlántico y la Costa da Morte, a unas dos horas en bus o con excursión organizada.",q:"Cape Finisterre"},
  {cat:"comida",nm:"O Dezaseis",m:["gastro", "cultural"],d:"Casa de comidas en un bajo de piedra de la Rúa de San Pedro: empanada, lacón con grelos y cocina gallega casera.",q:"Galician food"},
  {cat:"comida",nm:"Abastos 2.0",m:["gastro"],d:"Barras pegadas al Mercado de Abastos, con lo que se compra ese día en el mercado: pescado, marisco y verdura gallega.",q:"Galician seafood tapas"},
  {cat:"cena",nm:"Casa Marcelo",m:["gastro", "romantico"],lux:true,d:"Estrella Michelin junto al Obradoiro: cocina gallega con guiños japoneses y peruanos, en mesa compartida y cocina abierta. Reserva.",q:"Galician fusion fine dining"},
  {cat:"cena",nm:"A Tafona",m:["gastro", "romantico"],lux:true,d:"Estrella Michelin en la Rúa da Virxe da Cerca: producto gallego de temporada en menú degustación. Reserva.",q:"Galician fine dining"},
  {cat:"atardecer",nm:"Parque da Alameda",m:["romantico", "foto", "relax"],kind:"parque",d:"El Paseo da Ferradura rodea el parque y da la vista clásica de la catedral sobre los tejados; al caer el sol, la piedra se vuelve dorada.",q:"Alameda park Santiago cathedral view"},
  {cat:"atardecer",nm:"Monte Pedroso",m:["aventura", "foto", "romantico"],kind:"mirador",d:"La colina al oeste de la ciudad, con un vía crucis y la mejor panorámica de Santiago: unos 40 minutos de subida a pie.",q:"Monte Pedroso view"},
  {cat:"copas",nm:"Casa das Crechas",m:["fiesta", "cultural"],d:"El pub de música gallega y celta de la Vía Sacra: foliadas en el sótano, que fue una cuadra. Mira la agenda de conciertos.",q:"Celtic music pub"},
  {cat:"copas",nm:"Modus Vivendi",m:["fiesta", "romantico"],d:"Pub en una antigua cuadra de piedra de la Praza de Feixóo, junto a la Rúa da Conga.",q:"stone pub"}
];
DB.salamanca=[
  {cat:"desayuno",nm:"Café Novelty",m:["gastro", "cultural"],d:"El café más antiguo de Salamanca (1905), en la Plaza Mayor, con la estatua de Torrente Ballester sentada a una mesa.",q:"Cafe Novelty Salamanca"},
  {cat:"sight",nm:"Plaza Mayor de Salamanca",m:["foto", "cultural", "romantico"],kind:"plaza",d:"Una de las plazas mayores más bonitas de España, barroca y cerrada. Vuelve de noche, con la piedra iluminada.",q:"Plaza Mayor Salamanca"},
  {cat:"sight",nm:"Catedrales de Salamanca",m:["cultural", "foto"],kind:"iglesia",d:"Dos catedrales pegadas: la Nueva, gótica tardía, y la Vieja, románica, con su retablo de 53 tablas. Busca al astronauta en la puerta de Ramos.",q:"Salamanca Cathedral"},
  {cat:"sight",nm:"Ieronimus (torres de la catedral)",m:["foto", "aventura"],kind:"mirador",d:"Subida por las torres y galerías de las catedrales hasta las cubiertas: Salamanca a tus pies.",q:"Ieronimus Salamanca towers"},
  {cat:"sight",nm:"Universidad de Salamanca (Escuelas Mayores)",m:["cultural", "foto"],kind:"museo",d:"La fachada plateresca (busca la rana sobre la calavera), el aula de fray Luis de León y la biblioteca antigua. De lunes a sábado de 10:00 a 19:00; los domingos, de 10:00 a 14:00.",q:"University of Salamanca facade"},
  {cat:"sight",nm:"Cielo de Salamanca",m:["cultural"],kind:"museo",d:"La bóveda pintada con las constelaciones y el zodiaco del siglo XV, en las Escuelas Menores, frente a la Universidad.",q:"Cielo de Salamanca"},
  {cat:"sight",nm:"Casa de las Conchas",m:["cultural", "foto"],kind:"palacio",d:"El palacio gótico con la fachada cubierta de más de 300 conchas; hoy biblioteca pública, con patio que se puede ver.",q:"Casa de las Conchas"},
  {cat:"sight",nm:"Scala Coeli (torres de la Clerecía)",m:["foto", "aventura"],kind:"mirador",d:"Las torres de la iglesia de la Clerecía, frente a la Casa de las Conchas: la vista de las catedrales desde enfrente. Abre todos los días.",q:"Clerecia towers Salamanca"},
  {cat:"sight",nm:"Convento de San Esteban",m:["cultural", "foto"],kind:"iglesia",d:"Los dominicos de Colón: una fachada plateresca como un retablo de piedra, el claustro y el retablo de Churriguera.",q:"Convento de San Esteban Salamanca"},
  {cat:"sight",nm:"Museo Casa Lis",m:["cultural", "foto"],kind:"museo",d:"Art Nouveau y Art Déco en un palacete de hierro y vidrieras de colores, colgado sobre la muralla y el río. Abre todos los días.",q:"Casa Lis stained glass"},
  {cat:"sight",nm:"Huerto de Calixto y Melibea",m:["romantico", "relax"],kind:"parque",d:"El pequeño jardín sobre la muralla donde se sitúa «La Celestina», con el pozo y las vistas al río. Gratis.",q:"Huerto de Calixto y Melibea"},
  {cat:"sight",nm:"Convento de las Dueñas",m:["cultural", "foto"],kind:"iglesia",d:"Un claustro renacentista de capiteles con figuras fantásticas, junto a San Esteban.",q:"Convento de las Duenas cloister"},
  {cat:"sight",nm:"Excursión a Ciudad Rodrigo",m:["cultural", "foto"],d:"Ciudad amurallada con catedral y plaza mayor, a una hora en bus o coche, camino de Portugal.",q:"Ciudad Rodrigo"},
  {cat:"comida",nm:"Mesón Cervantes",m:["gastro", "foto"],d:"En el primer piso de la Plaza Mayor: pide mesa en el balcón. Raciones, embutidos de Guijuelo y menú del día.",q:"Iberian ham"},
  {cat:"comida",nm:"Mercado Central de Salamanca",m:["gastro"],kind:"mercado",d:"El mercado de hierro junto a la Plaza Mayor: jamón y embutido ibérico de Guijuelo, quesos y barras para tomar algo.",q:"Salamanca market"},
  {cat:"cena",nm:"En la Parra",m:["gastro", "romantico"],lux:true,d:"Estrella Michelin: Rocío Parra cocina el producto salmantino en dos menús, Pizarra y Granito, frente a San Esteban. Reserva.",q:"fine dining Salamanca"},
  {cat:"cena",nm:"Víctor Gutiérrez",m:["gastro", "romantico"],lux:true,d:"Estrella Michelin: cocina con raíces peruanas y producto de Salamanca, en un comedor tranquilo cerca del río. Reserva.",q:"Peruvian Spanish fine dining"},
  {cat:"atardecer",nm:"Puente Romano de Salamanca",m:["romantico", "foto"],kind:"puente",d:"El puente del Tormes, con el toro de piedra del Lazarillo a la entrada: las catedrales se tiñen de dorado al atardecer.",q:"Salamanca Roman bridge sunset"},
  {cat:"copas",nm:"Tío Vivo",m:["fiesta", "cultural"],d:"Bar de copas decorado con caballitos de un tiovivo antiguo, con música en directo y monólogos algunas noches.",q:"quirky bar"}
];
DB.cadiz=[
  {cat:"desayuno",nm:"Café Royalty",m:["gastro", "cultural"],d:"El café histórico de la plaza de la Candelaria, abierto en 1912 para el centenario de la Constitución de 1812, con techos pintados.",q:"historic cafe Cadiz"},
  {cat:"sight",nm:"Catedral de Cádiz",m:["cultural", "foto"],kind:"iglesia",d:"La catedral de la cúpula dorada sobre el Campo del Sur. Sube a la Torre del Reloj para ver la ciudad rodeada de mar.",q:"Cadiz Cathedral"},
  {cat:"sight",nm:"Torre Tavira",m:["foto", "cultural"],kind:"mirador",d:"La torre vigía más alta del casco antiguo, con una cámara oscura que proyecta la ciudad en directo. Solo con reserva previa; de 10:00 a 18:00 (en verano, hasta las 20:00).",q:"Torre Tavira"},
  {cat:"sight",nm:"Mercado Central de Abastos de Cádiz",m:["gastro", "foto"],kind:"mercado",d:"El mercado de columnas del siglo XIX: pescado de la Bahía por la mañana y puestos de comida alrededor. Cierra los domingos.",q:"Cadiz market"},
  {cat:"sight",nm:"Barrio de la Viña",m:["gastro", "fiesta", "foto"],kind:"barrio",d:"El barrio de los pescadores y del Carnaval, entre el mercado y la Caleta: tabancos, freidurías y la calle de la Palma.",q:"La Vina Cadiz"},
  {cat:"sight",nm:"Playa de la Caleta",m:["relax", "romantico", "foto"],kind:"playa",d:"La playa entre los dos castillos, con el balneario blanco de La Palma: la de la película de Bond.",q:"La Caleta Cadiz"},
  {cat:"sight",nm:"Castillo de Santa Catalina",m:["cultural", "foto"],kind:"palacio",d:"Fortaleza del siglo XVI en forma de estrella sobre la Caleta, hoy espacio cultural. Gratis.",q:"Castillo de Santa Catalina Cadiz"},
  {cat:"sight",nm:"Castillo de San Sebastián",m:["foto", "aventura"],kind:"palacio",d:"El castillo al final del espigón de la Caleta, con su faro. Abierto en parte (aún en obras): mira el horario en la web de turismo de Cádiz.",q:"Castillo de San Sebastian Cadiz"},
  {cat:"sight",nm:"Teatro Romano de Cádiz",m:["cultural"],kind:"ruinas",d:"Uno de los teatros romanos más antiguos de Hispania, descubierto bajo el barrio del Pópulo. Entrada gratis.",q:"Roman theatre Cadiz"},
  {cat:"sight",nm:"Museo de Cádiz",m:["cultural"],kind:"museo",d:"Los sarcófagos fenicios de un hombre y una mujer, pinturas de Zurbarán y la historia de una de las ciudades más antiguas de Occidente. Cierra los lunes.",q:"Phoenician sarcophagus"},
  {cat:"sight",nm:"Oratorio de San Felipe Neri",m:["cultural"],kind:"iglesia",d:"La iglesia ovalada donde se reunieron las Cortes que aprobaron la Constitución de 1812 («la Pepa»).",q:"Oratorio San Felipe Neri Cadiz"},
  {cat:"sight",nm:"Parque Genovés",m:["relax", "foto"],kind:"parque",d:"Jardín junto al mar con árboles recortados en formas, una cascada y árboles de todo el mundo.",q:"Parque Genoves"},
  {cat:"sight",nm:"Playa de la Victoria",m:["relax", "aventura"],kind:"playa",d:"Kilómetros de arena fina en la parte nueva, con paseo marítimo y chiringuitos. A 15 minutos en bus del casco.",q:"Playa de la Victoria Cadiz"},
  {cat:"sight",nm:"Carnaval de Cádiz",m:["fiesta", "cultural"],kind:"barrio",d:"Chirigotas y comparsas cantando por las calles y el concurso del Teatro Falla. En 2027, del 4 al 14 de febrero.",q:"Cadiz carnival"},
  {cat:"sight",nm:"Excursión a Jerez de la Frontera",m:["gastro", "cultural"],d:"A unos 40 minutos en tren: bodegas de vino de Jerez con visita y cata, el alcázar y la escuela de arte ecuestre.",q:"Jerez sherry bodega"},
  {cat:"sight",nm:"Excursión a Vejer de la Frontera",m:["foto", "romantico"],d:"Uno de los pueblos blancos más bonitos de Andalucía, en lo alto de una colina, a unos 50 minutos en coche.",q:"Vejer de la Frontera"},
  {cat:"comida",nm:"Freiduría Las Flores",m:["gastro"],d:"El pescaíto frito de Cádiz en cartucho de papel: cazón en adobo, puntillitas y tortillitas de camarones, en la plaza de Topete.",q:"fried fish Cadiz"},
  {cat:"comida",nm:"Casa Manteca",m:["gastro", "fiesta", "cultural"],d:"La taberna de la Viña desde 1953, con carteles de toros y flamenco: chicharrones en papel de estraza y manzanilla.",q:"chicharrones Cadiz"},
  {cat:"cena",nm:"El Faro de Cádiz",m:["gastro", "romantico"],d:"El restaurante de pescado y marisco de los gaditanos, en la Viña: urta, atún de almadraba y arroces. Barra de tapas al lado.",q:"Andalusian seafood"},
  {cat:"atardecer",nm:"Balneario de La Palma (La Caleta)",m:["romantico", "foto", "relax"],d:"El sol se pone en el mar entre los castillos de Santa Catalina y San Sebastián: siéntate en la arena o en el paseo del balneario.",q:"Caleta sunset"},
  {cat:"atardecer",nm:"Campo del Sur",m:["romantico", "foto"],kind:"barrio",d:"El malecón frente al Atlántico con la catedral y las casas de colores: la foto «de La Habana» de Cádiz.",q:"Campo del Sur Cadiz"}
];
Object.assign(COORDS,{"Café Casino":[42.8786,-8.54452],"Catedral de Santiago":[42.8804,-8.54463],"Pórtico de la Gloria":[42.8804,-8.54463],"Praza do Obradoiro":[42.8805,-8.54576],"Praza da Quintana":[42.88034,-8.54379],"Mercado de Abastos de Santiago":[42.87998,-8.54121],"Museo do Pobo Galego":[42.88285,-8.53908],"Parque de Bonaval":[42.88323,-8.53818],"Monasterio de San Martiño Pinario":[42.88213,-8.54428],"Rúa do Franco":[42.87944,-8.54508],"Cidade da Cultura":[42.87107,-8.52574],"Excursión a A Coruña":[43.38594,-8.40652],"Excursión a Fisterra":[42.88242,-9.27199],"O Dezaseis":[42.88162,-8.53929],"Abastos 2.0":[42.87992,-8.54154],"Casa Marcelo":[42.88067,-8.54695],"A Tafona":[42.88077,-8.54019],"Parque da Alameda":[42.87787,-8.54947],"Monte Pedroso":[42.89822,-8.56488],"Casa das Crechas":[42.8811,-8.54327],"Modus Vivendi":[42.87999,-8.54254],"Café Novelty":[40.96536,-5.66364],"Plaza Mayor de Salamanca":[40.96503,-5.66406],"Catedrales de Salamanca":[40.96058,-5.66598],"Ieronimus (torres de la catedral)":[40.96044,-5.66698],"Universidad de Salamanca (Escuelas Mayores)":[40.96133,-5.6672],"Cielo de Salamanca":[40.9614,-5.66796],"Casa de las Conchas":[40.96296,-5.66565],"Scala Coeli (torres de la Clerecía)":[40.96274,-5.66647],"Convento de San Esteban":[40.96011,-5.66259],"Museo Casa Lis":[40.9595,-5.66686],"Huerto de Calixto y Melibea":[40.95949,-5.66533],"Convento de las Dueñas":[40.96112,-5.66328],"Excursión a Ciudad Rodrigo":[40.5975,-6.53371],"Mesón Cervantes":[40.96458,-5.66369],"Mercado Central de Salamanca":[40.96463,-5.6631],"En la Parra":[40.96061,-5.66433],"Víctor Gutiérrez":[40.96304,-5.67031],"Puente Romano de Salamanca":[40.95792,-5.67007],"Tío Vivo":[40.96513,-5.66247],"Café Royalty":[36.53093,-6.29552],"Catedral de Cádiz":[36.52895,-6.29532],"Torre Tavira":[36.53196,-6.2984],"Mercado Central de Abastos de Cádiz":[36.53041,-6.29821],"Barrio de la Viña":[36.52974,-6.30313],"Playa de la Caleta":[36.52848,-6.3065],"Castillo de Santa Catalina":[36.53277,-6.30807],"Castillo de San Sebastián":[36.52829,-6.31561],"Teatro Romano de Cádiz":[36.52826,-6.29367],"Museo de Cádiz":[36.53492,-6.29643],"Oratorio de San Felipe Neri":[36.53286,-6.2998],"Parque Genovés":[36.53574,-6.30434],"Playa de la Victoria":[36.50622,-6.27933],"Carnaval de Cádiz":[36.53374,-6.30242],"Excursión a Jerez de la Frontera":[36.68077,-6.13987],"Excursión a Vejer de la Frontera":[36.25361,-5.96273],"Freiduría Las Flores":[36.53099,-6.29733],"Casa Manteca":[36.53005,-6.30359],"El Faro de Cádiz":[36.52858,-6.30382],"Balneario de La Palma (La Caleta)":[36.53042,-6.30554],"Campo del Sur":[36.52817,-6.30084]});
Object.assign(KEYCC,{santiagodecompostela:"ES",salamanca:"ES",cadiz:"ES"});
Object.assign(FARES,{santiagodecompostela:"billete de bus urbano, al conductor",salamanca:"billete de bus urbano, al conductor",cadiz:"billete de bus urbano, al conductor"});
Object.assign(CURR,{santiagodecompostela:{eur:1,mult:.85},salamanca:{eur:1,mult:.8},cadiz:{eur:1,mult:.85}});
Object.assign(ALIAS,{"santiago de compostela":"santiagodecompostela",compostela:"santiagodecompostela","santiago de compostela espana":"santiagodecompostela",salamanca:"salamanca",cadiz:"cadiz","cadiz espana":"cadiz"});
Object.assign(AUXQ,{santiagodecompostela:"Santiago de Compostela",salamanca:"Salamanca",cadiz:"Cádiz"});
if(!DESTINOS.some(d=>d.n==="Santiago de Compostela"))DESTINOS.push({n:"Santiago de Compostela",c:"España",fl:"🇪🇸",key:"santiagodecompostela"});
if(!DESTINOS.some(d=>d.n==="Salamanca"))DESTINOS.push({n:"Salamanca",c:"España",fl:"🇪🇸",key:"salamanca"});
if(!DESTINOS.some(d=>d.n==="Cádiz"))DESTINOS.push({n:"Cádiz",c:"España",fl:"🇪🇸",key:"cadiz"});
Object.assign(TRANSIT,{
  santiagodecompostela:"La zona vieja es peatonal y se recorre andando en 15 minutos (lleva paraguas: llueve a menudo). Bus urbano a la Cidade da Cultura y la estación; tren a A Coruña en media hora.",
  salamanca:"Todo lo que hay que ver está en el casco antiguo, a menos de 15 minutos andando de la Plaza Mayor. Bus urbano solo para la estación de tren o de autobuses.",
  cadiz:"El casco antiguo, rodeado de mar, se hace andando. Para la playa de la Victoria y la parte nueva, bus urbano o tren de cercanías. Catamarán a El Puerto de Santa María y Rota desde el muelle.",
});
SEASON.push([/carnaval de c[aá]diz/i,[2],"en febrero (en 2027, del 4 al 14)"]);
CLOSED.push([/museo do pobo galego/i,1,"los lunes"],[/mercado de abastos de santiago/i,0,"los domingos"],[/^museo de c[aá]diz$/i,1,"los lunes"]);
HOURS.unshift([/mercado de abastos de santiago/i,"07:00","14:00"],[/museo do pobo galego/i,"11:00","18:00"],[/universidad de salamanca/i,"10:00","19:00"],[/museo casa lis/i,"11:00","19:00"],[/scala coeli/i,"10:00","20:00"],
  [/torre tavira/i,"10:00","20:00","18:00"],[/teatro romano de c[aá]diz/i,"11:00","17:00","16:30"]);
BOOK.push([/p[oó]rtico de la gloria/i,"unos días","Entrada con hora y grupos de 25 como máximo: resérvala en la web de la catedral."],[/^casa marcelo$/i,"1-2 semanas",""],[/^a tafona$/i,"1-2 semanas",""],
  [/^en la parra$/i,"1-2 semanas",""],[/^v[ií]ctor guti[eé]rrez$/i,"1-2 semanas",""],[/torre tavira/i,"unos días","Solo con reserva previa en su web."]);
DURX.push([/catedral de santiago/i,90],[/p[oó]rtico de la gloria/i,45],[/museo do pobo galego/i,90],[/catedrales de salamanca/i,105],[/ieronimus/i,60],[/universidad de salamanca/i,75],[/museo casa lis/i,75],[/scala coeli/i,45],
  [/torre tavira/i,45],[/museo de c[aá]diz/i,90],[/carnaval de c[aá]diz/i,180]);
HILLHOW.push([/monte pedroso/i,"A pie desde el barrio de San Lourenzo o la Rúa do Pedroso: unos 40 minutos de subida por el vía crucis."]);
Object.assign(VENUEX,{
  "Catedral de Santiago":{busy:"Temprano o a última hora; a mediodía llegan los grupos de peregrinos para la misa.",bring:"Si quieres ver el botafumeiro, confirma antes los días en que se usa: no es diario.",price:"Gratis (el museo y el Pórtico, de pago)",tip:"El abrazo al apóstol y la cripta tienen cola: ve a primera hora."},
  "Universidad de Salamanca (Escuelas Mayores)":{busy:"A primera hora; los fines de semana se llena.",bring:"Paciencia para buscar la rana en la fachada: está sobre una calavera, a la derecha.",price:"Entrada de pago",tip:"Cruza al patio de Escuelas Menores para ver el Cielo de Salamanca (gratis)."},
  "Torre Tavira":{busy:"Reserva hora: las sesiones de la cámara oscura son por grupos.",bring:"Un día despejado: con nubes, la proyección se ve peor.",price:"8 € (reducida, 6 €)",tip:"Después, baja al mercado, a cinco minutos."},
});
Object.assign(INFO_MAS.best,{santiagodecompostela:["May – Sep","15° – 25°"],salamanca:["Abr – Jun · Sep – Oct","14° – 26°"],cadiz:["May – Jun · Sep – Oct","20° – 27°"]});
Object.assign(GUIDE_REV,{santiagodecompostela:"nov. 2026",salamanca:"nov. 2026",cadiz:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Brujas y Salzburgo — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.brujas=[
  {cat:"desayuno",nm:"Vero Caffè",m:["gastro", "relax"],d:"Café pequeño en la placita de Sint-Jansplein, en el barrio tranquilo del norte: café, tartas caseras y desayuno.",q:"Bruges cafe"},
  {cat:"sight",nm:"Markt de Brujas",m:["foto", "cultural"],kind:"plaza",d:"La plaza mayor, con las casas de gremios de colores y el Belfort. En Navidad, mercado y pista de hielo.",q:"Bruges Markt"},
  {cat:"sight",nm:"Belfort de Brujas",m:["foto", "aventura", "cultural"],kind:"torre",d:"La torre del campanario del siglo XIII: 366 escalones hasta las campanas y la vista de toda Brujas. Entrada con hora en temporada alta.",q:"Belfry of Bruges"},
  {cat:"sight",nm:"Burg y Ayuntamiento de Brujas",m:["cultural", "foto"],kind:"plaza",d:"La plaza del poder: el ayuntamiento gótico de 1376, con su Sala Gótica de techo policromado, y la Basílica de la Santa Sangre en una esquina.",q:"Bruges City Hall Burg"},
  {cat:"sight",nm:"Basílica de la Santa Sangre",m:["cultural"],kind:"iglesia",d:"Capilla románica abajo y neogótica arriba, con la reliquia de la sangre de Cristo, que se enseña unas horas al día. Gratis; cierra a mediodía.",q:"Basilica of the Holy Blood"},
  {cat:"sight",nm:"Iglesia de Nuestra Señora de Brujas",m:["cultural", "foto"],kind:"iglesia",d:"La torre de ladrillo de 115 metros y, dentro, la Virgen con el Niño de Miguel Ángel. Los domingos solo abre por la tarde (desde las 13:30).",q:"Michelangelo Madonna Bruges"},
  {cat:"sight",nm:"Museo Groeninge",m:["cultural"],kind:"museo",d:"Los primitivos flamencos: Van Eyck, Memling, Van der Goes y el Juicio Final del Bosco. Confirma el día de cierre en la web de los museos de Brujas.",q:"Groeningemuseum Van Eyck"},
  {cat:"sight",nm:"Hospital de San Juan (Memling)",m:["cultural"],kind:"museo",d:"Uno de los hospitales más antiguos de Europa, con su botica y seis obras de Memling, entre ellas el relicario de santa Úrsula. Cierra los lunes.",q:"Sint-Janshospitaal Memling"},
  {cat:"sight",nm:"Beaterio de Brujas (Begijnhof)",m:["relax", "foto", "romantico"],kind:"monumento",d:"Casas blancas alrededor de un prado de árboles altos, donde vivían las beguinas; hoy, monjas benedictinas. Entra en silencio.",q:"Begijnhof Bruges"},
  {cat:"sight",nm:"Minnewater",m:["romantico", "relax", "foto"],kind:"parque",d:"El «lago del amor», con cisnes, a la entrada sur del casco, junto al beaterio.",q:"Minnewater Bruges"},
  {cat:"sight",nm:"Paseo en barco por los canales de Brujas",m:["romantico", "foto", "relax"],kind:"crucero",d:"Media hora en barca por los canales, entre casas medievales y puentes bajos, desde los embarcaderos del centro. Entre noviembre y febrero puede haber menos salidas o ninguna con hielo.",q:"Bruges canal boat"},
  {cat:"sight",nm:"Molino Sint-Janshuis",m:["foto", "cultural"],kind:"monumento",d:"Molino de viento del siglo XVIII sobre la antigua muralla, que aún muele grano. Abre de abril a principios de noviembre; en invierno, solo el segundo domingo de cada mes.",q:"Bruges windmill"},
  {cat:"sight",nm:"Cervecería De Halve Maan",m:["gastro", "cultural"],kind:"museo",d:"La cervecera familiar del centro, con visita guiada que acaba en el tejado y una cerveza Brugse Zot. Tiene una tubería de cerveza bajo la ciudad.",q:"De Halve Maan brewery"},
  {cat:"sight",nm:"Choco-Story",m:["gastro", "cultural"],kind:"museo",d:"El museo del chocolate, con demostración de bombones al final. Bien con niños.",q:"Choco-Story Bruges"},
  {cat:"sight",nm:"Excursión a Gante",m:["cultural", "foto", "fiesta"],d:"A unos 25 minutos en tren: el retablo de los Van Eyck en la catedral de San Bavón, el castillo de los Condes y los muelles del Graslei.",q:"Ghent Graslei"},
  {cat:"sight",nm:"Excursión a Damme",m:["relax", "aventura"],d:"Siete kilómetros en bici por el canal arbolado hasta el pueblo medieval de Damme: llano y precioso.",q:"Damme Belgium"},
  {cat:"comida",nm:"Puestos de patatas fritas del Markt",m:["gastro"],d:"Las dos casetas verdes de patatas fritas a los pies del Belfort: cucurucho con mayonesa o salsa andaluza.",q:"Belgian fries"},
  {cat:"comida",nm:"Cambrinus",m:["gastro"],d:"Brasserie de cocina con cerveza (estofado flamenco, mejillones) y una carta de cientos de cervezas belgas.",q:"Flemish beef stew"},
  {cat:"cena",nm:"Zet'Joe",m:["gastro", "romantico"],lux:true,d:"Estrella Michelin: la cocina clásica de Geert Van Hecke, el chef que dio a Brujas sus tres estrellas, en un local pequeño. Reserva.",q:"Belgian fine dining"},
  {cat:"cena",nm:"Brasserie De Halve Maan",m:["gastro"],d:"El restaurante de la cervecera, con su cerveza de barril y cocina belga sencilla.",q:"Belgian brasserie"},
  {cat:"atardecer",nm:"Rozenhoedkaai",m:["romantico", "foto"],kind:"mirador",d:"El muelle de la foto de Brujas: el canal, las casas y el Belfort detrás. Al atardecer y con las luces encendidas, todavía mejor.",q:"Rozenhoedkaai Bruges"},
  {cat:"copas",nm:"Café Vlissinghe",m:["fiesta", "cultural"],d:"El café más antiguo de Brujas (1515): madera oscura, estufa y patio con juego de petanca.",q:"old Belgian pub"},
  {cat:"copas",nm:"De Garre",m:["fiesta", "gastro"],d:"Bar escondido en un callejón junto al Burg: pide la Tripel van De Garre, que solo se sirve aquí (y con queso).",q:"Belgian tripel beer"}
];
DB.salzburgo=[
  {cat:"desayuno",nm:"Café Tomaselli",m:["gastro", "cultural"],d:"El café vienés del Alter Markt, de principios del siglo XVIII: las camareras pasean la bandeja de tartas entre las mesas.",q:"Viennese cafe cakes"},
  {cat:"desayuno",nm:"Café Sacher Salzburgo",m:["gastro", "romantico"],d:"El café del hotel Sacher junto al río: la Sachertorte original con nata sin azúcar.",q:"Sachertorte"},
  {cat:"sight",nm:"Fortaleza de Hohensalzburg",m:["cultural", "foto", "aventura"],kind:"palacio",d:"Una de las mayores fortalezas medievales de Europa, sobre la ciudad. Sube en el funicular desde la Festungsgasse o a pie (20 minutos). Abre todos los días.",q:"Hohensalzburg Fortress"},
  {cat:"sight",nm:"Casa natal de Mozart",m:["cultural"],kind:"museo",d:"El piso amarillo de la Getreidegasse donde nació Mozart en 1756: su violín de niño, cartas y retratos. Abre todos los días.",q:"Mozart birthplace"},
  {cat:"sight",nm:"Casa de Mozart (Mozart-Wohnhaus)",m:["cultural"],kind:"museo",d:"La casa de la plaza Makartplatz donde vivió la familia Mozart desde 1773, con instrumentos de época.",q:"Mozart residence"},
  {cat:"sight",nm:"Catedral de Salzburgo",m:["cultural", "foto"],kind:"iglesia",d:"Barroco temprano con la gran cúpula y la pila donde bautizaron a Mozart.",q:"Salzburg Cathedral"},
  {cat:"sight",nm:"DomQuartier",m:["cultural"],kind:"palacio",d:"Un recorrido único por la Residencia de los arzobispos, los balcones de la catedral, su museo y la galería de San Pedro. Cierra los martes, salvo en julio, agosto y de diciembre al 6 de enero.",q:"DomQuartier Residenz Salzburg"},
  {cat:"sight",nm:"Jardines de Mirabell",m:["romantico", "foto", "relax"],kind:"parque",d:"Parterres de flores, estatuas y la fuente de Pegaso con la fortaleza al fondo; aquí se rodó «Do-Re-Mi» de Sonrisas y lágrimas. Gratis.",q:"Mirabell Gardens"},
  {cat:"sight",nm:"Getreidegasse",m:["compras", "foto"],kind:"barrio",d:"La calle estrecha de tiendas con letreros de hierro forjado (hasta el McDonald's lo tiene), unida por pasajes a patios interiores.",q:"Getreidegasse signs"},
  {cat:"sight",nm:"Cementerio de San Pedro",m:["cultural", "romantico", "foto"],kind:"monumento",d:"Tumbas con rejas de hierro al pie del Mönchsberg y las catacumbas excavadas en la roca.",q:"St Peter's Cemetery Salzburg"},
  {cat:"sight",nm:"Museo der Moderne Mönchsberg",m:["cultural", "foto"],kind:"museo",d:"Arte moderno en lo alto del Mönchsberg (se sube en el ascensor de la Gstättengasse), con terraza sobre los tejados. Cierra los lunes.",q:"Museum der Moderne Monchsberg view"},
  {cat:"sight",nm:"Palacio de Hellbrunn y juegos de agua",m:["cultural", "aventura", "foto"],kind:"palacio",d:"El palacio de recreo de un arzobispo bromista: chorros de agua escondidos que te mojan durante la visita guiada. A 20 minutos en bus. Los juegos de agua, de abril a principios de noviembre.",q:"Hellbrunn trick fountains"},
  {cat:"sight",nm:"Mercado de Navidad de Salzburgo",m:["romantico", "gastro", "compras"],kind:"plaza",d:"Las casetas del Christkindlmarkt entre la catedral y la Residencia, con vino caliente y villancicos. En 2026, del 19 de noviembre al 1 de enero.",q:"Salzburg Christmas market"},
  {cat:"sight",nm:"Excursión a Hallstatt",m:["foto", "romantico", "relax"],d:"El pueblo junto al lago entre montañas del Salzkammergut, a unas dos horas en bus y tren. Ve temprano: se llena de excursiones.",q:"Hallstatt"},
  {cat:"comida",nm:"Bärenwirt",m:["gastro", "cultural"],d:"Gasthaus tradicional desde 1663: escalope empanado, asado de cerdo y platos de la cocina de Salzburgo.",q:"Wiener Schnitzel"},
  {cat:"comida",nm:"Balkan Grill",m:["gastro"],d:"La caseta de un pasaje de la Getreidegasse que vende desde los años 50 la «Bosna», salchicha picante en pan, con cola siempre.",q:"Bosna sausage"},
  {cat:"cena",nm:"St. Peter Stiftskulinarium",m:["gastro", "romantico", "cultural"],lux:true,d:"El restaurante del monasterio de San Pedro, que presume de servir desde el año 803: salones barrocos y cena-concierto de Mozart.",q:"Mozart dinner concert"},
  {cat:"copas",nm:"Augustiner Bräu Mülln",m:["gastro", "fiesta"],d:"La cervecería de los monjes agustinos: tú mismo coges la jarra de piedra, la lavas y la llenas del barril; comida de los puestos del pasillo. Abre por la tarde (entre semana, desde las 15:00).",q:"Augustiner Brau Mulln"},
  {cat:"atardecer",nm:"Mirador del Mönchsberg",m:["romantico", "foto", "relax"],kind:"mirador",d:"Los caminos por lo alto del Mönchsberg: las cúpulas, la fortaleza y el río con la última luz.",q:"Salzburg skyline sunset"},
  {cat:"atardecer",nm:"Pasarela Makartsteg",m:["romantico", "foto"],kind:"puente",d:"El puente peatonal de los candados sobre el Salzach, con el casco antiguo y la fortaleza al otro lado.",q:"Makartsteg Salzburg"},
  {cat:"sight",nm:"Kapuzinerberg",m:["aventura", "foto", "romantico"],kind:"mirador",d:"Escaleras desde la Linzergasse hasta el convento de los capuchinos y el mirador de la otra orilla, con la fortaleza enfrente.",q:"Kapuzinerberg view"}
];
Object.assign(COORDS,{"Vero Caffè":[51.21077,3.22569],"Markt de Brujas":[51.20871,3.2244],"Belfort de Brujas":[51.20917,3.22362],"Burg y Ayuntamiento de Brujas":[51.2092,3.2269],"Basílica de la Santa Sangre":[51.20813,3.2267],"Iglesia de Nuestra Señora de Brujas":[51.20463,3.22448],"Museo Groeninge":[51.20587,3.22579],"Hospital de San Juan (Memling)":[51.204,3.22397],"Beaterio de Brujas (Begijnhof)":[51.20135,3.22288],"Minnewater":[51.19953,3.22398],"Paseo en barco por los canales de Brujas":[51.20696,3.22708],"Molino Sint-Janshuis":[51.21548,3.23811],"Cervecería De Halve Maan":[51.20217,3.22394],"Choco-Story":[51.21081,3.22628],"Excursión a Gante":[51.05481,3.72077],"Excursión a Damme":[51.25164,3.28145],"Puestos de patatas fritas del Markt":[51.20871,3.2244],"Cambrinus":[51.20963,3.22614],"Zet'Joe":[51.20974,3.23205],"Brasserie De Halve Maan":[51.20217,3.22394],"Rozenhoedkaai":[51.20696,3.22708],"Café Vlissinghe":[51.21291,3.23022],"De Garre":[51.20826,3.22576],"Café Tomaselli":[47.79922,13.04488],"Café Sacher Salzburgo":[47.80234,13.04305],"Fortaleza de Hohensalzburg":[47.79521,13.0481],"Casa natal de Mozart":[47.79994,13.04355],"Casa de Mozart (Mozart-Wohnhaus)":[47.80265,13.04377],"Catedral de Salzburgo":[47.79785,13.04662],"DomQuartier":[47.79831,13.04564],"Jardines de Mirabell":[47.80466,13.04164],"Getreidegasse":[47.80004,13.04255],"Cementerio de San Pedro":[47.79672,13.04545],"Museo der Moderne Mönchsberg":[47.79751,13.04198],"Palacio de Hellbrunn y juegos de agua":[47.76211,13.06027],"Mercado de Navidad de Salzburgo":[47.79791,13.04545],"Excursión a Hallstatt":[47.5624,13.64905],"Bärenwirt":[47.80593,13.03583],"Balkan Grill":[47.79986,13.04132],"St. Peter Stiftskulinarium":[47.79698,13.04416],"Augustiner Bräu Mülln":[47.80541,13.03384],"Mirador del Mönchsberg":[47.79899,13.03693],"Pasarela Makartsteg":[47.80176,13.04218],"Kapuzinerberg":[47.80411,13.05759]});
Object.assign(KEYCC,{brujas:"BE",salzburgo:"AT"});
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
HOURS.unshift([/hospital de san juan \(memling\)/i,"09:30","17:00"],[/iglesia de nuestra se[nñ]ora de brujas/i,"09:30","17:00"],[/^domquartier$/i,"10:00","17:00"],[/museo der moderne/i,"10:00","18:00"],[/augustiner br[aä]u m[uü]lln/i,"15:00","23:00"]);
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

/* ============ GUÍAS HECHAS A MANO: Lyon, Marsella y Burdeos — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.lyon=[
  {cat:"desayuno",nm:"Pralus (Rue Tupin)",m:["gastro"],d:"La «praluline»: brioche con pralinés rosas, la especialidad dulce de Lyon, para desayunar o llevar.",q:"praline brioche"},
  {cat:"sight",nm:"Basílica de Notre-Dame de Fourvière",m:["cultural", "foto", "romantico"],kind:"iglesia",d:"La basílica blanca sobre la colina, con mosaicos dorados por dentro y la explanada con toda Lyon a tus pies. Sube en el funicular desde Vieux Lyon.",q:"Fourviere basilica"},
  {cat:"sight",nm:"Teatros romanos de Fourvière",m:["cultural", "foto"],kind:"ruinas",d:"El gran teatro y el odeón de Lugdunum, la capital romana de las Galias, en la ladera junto a la basílica.",q:"Roman theatre Lyon"},
  {cat:"sight",nm:"Vieux Lyon y sus traboules",m:["cultural", "foto"],kind:"barrio",d:"El barrio renacentista junto al Saona: busca las «traboules», pasajes que cruzan las casas de una calle a otra (empuja las puertas de la Rue Saint-Jean y la Rue du Bœuf).",q:"Vieux Lyon traboule"},
  {cat:"sight",nm:"Catedral de San Juan de Lyon",m:["cultural"],kind:"iglesia",d:"La catedral gótica de Vieux Lyon, con un reloj astronómico del siglo XIV que se mueve varias veces al día.",q:"Lyon Cathedral astronomical clock"},
  {cat:"sight",nm:"Museo de Bellas Artes de Lyon",m:["cultural"],kind:"museo",d:"Uno de los grandes museos de Francia, en una antigua abadía con un claustro-jardín: de Egipto a Picasso. Cierra los martes.",q:"Musee des Beaux-Arts Lyon"},
  {cat:"sight",nm:"Museo de las Confluencias",m:["cultural", "foto"],kind:"museo",d:"Ciencia y antropología en un edificio de vidrio y acero donde se juntan el Ródano y el Saona. Cierra los lunes (salvo en algunas vacaciones escolares).",q:"Musee des Confluences"},
  {cat:"sight",nm:"Place Bellecour",m:["foto"],kind:"plaza",d:"Una de las plazas más grandes de Europa, con la estatua de Luis XIV y la noria en invierno. Centro de la Presqu'île.",q:"Place Bellecour"},
  {cat:"sight",nm:"Croix-Rousse",m:["cultural", "foto", "compras"],kind:"barrio",d:"La colina de los tejedores de seda: escaleras, traboules y el enorme «Mur des Canuts» pintado. Por la mañana, mercado en el bulevar.",q:"Mur des Canuts"},
  {cat:"sight",nm:"Parque de la Tête d'Or",m:["relax", "romantico"],kind:"parque",d:"El gran parque de Lyon, con lago, barcas, rosaleda, invernaderos y un zoo gratis.",q:"Parc de la Tete d'Or"},
  {cat:"sight",nm:"Halles de Lyon Paul Bocuse",m:["gastro", "compras"],kind:"mercado",d:"El mercado cubierto de los gourmets: quesos de la Mère Richard, embutidos, ostras con vino blanco a media mañana. El lunes casi todo está cerrado.",q:"Halles Paul Bocuse"},
  {cat:"sight",nm:"Excursión a Pérouges",m:["foto", "cultural", "gastro"],d:"Pueblo medieval amurallado a unos 35 km: calles empedradas y la «galette» de azúcar de Pérouges.",q:"Perouges"},
  {cat:"comida",nm:"Café Comptoir Abel",m:["gastro", "cultural"],d:"Uno de los «bouchons» más antiguos de Lyon, de madera oscura: quenelle de lucio en salsa Nantua y andouillette.",q:"Lyon bouchon quenelle"},
  {cat:"comida",nm:"Daniel et Denise (Saint-Jean)",m:["gastro"],d:"Bouchon de Joseph Viola, Mejor Obrero de Francia: paté en croûte premiado y cocina lionesa de siempre.",q:"pate en croute"},
  {cat:"cena",nm:"Le Bouchon des Filles",m:["gastro", "fiesta"],d:"Bouchon de ambiente joven con menú cerrado: ensaladas lionesas, cervelle de canut y platos de abuela.",q:"Lyonnaise food"},
  {cat:"cena",nm:"La Mère Brazier",m:["gastro", "romantico"],lux:true,d:"La casa de Eugénie Brazier (la primera chef con seis estrellas Michelin en 1933), hoy de Mathieu Viannay: pollo de Bresse «demi-deuil». Reserva.",q:"fine dining Lyon"},
  {cat:"atardecer",nm:"Explanada de Fourvière",m:["romantico", "foto"],kind:"mirador",d:"El mirador junto a la basílica: los tejados rojos, los dos ríos y, en días claros, el Mont Blanc. Al caer la tarde la ciudad se enciende.",q:"Lyon view Fourviere"},
  {cat:"atardecer",nm:"Orillas del Ródano",m:["relax", "fiesta", "romantico"],kind:"barrio",d:"Los muelles peatonales del Ródano, con jardines y barcazas-bar amarradas: el paseo de la tarde de los lioneses.",q:"Berges du Rhone Lyon"},
  {cat:"disco",nm:"Le Sucre",m:["fiesta"],d:"El club en la azotea de un antiguo almacén de azúcar en Confluence: electrónica con vistas al Saona. Viernes y sábados por la noche, y fiestas de tarde los domingos.",q:"rooftop club"}
];
DB.marsella=[
  {cat:"desayuno",nm:"Four des Navettes",m:["gastro", "cultural"],d:"La panadería más antigua de Marsella (1781), junto a la abadía de San Víctor: las «navettes», galletas con forma de barca y azahar.",q:"navettes Marseille"},
  {cat:"sight",nm:"Notre-Dame de la Garde",m:["cultural", "foto", "romantico"],kind:"iglesia",d:"La «Bonne Mère», la basílica en lo alto de la ciudad, con exvotos de barcos colgados del techo y vista de 360º sobre Marsella y las islas. Bus 60 desde el Puerto Viejo.",q:"Notre-Dame de la Garde"},
  {cat:"sight",nm:"MuCEM",m:["cultural", "foto"],kind:"museo",d:"El museo de las civilizaciones del Mediterráneo, con su piel de hormigón calado, unido por una pasarela al fuerte de San Juan. Cierra los martes.",q:"MuCEM"},
  {cat:"sight",nm:"Fuerte de San Juan",m:["foto", "relax"],kind:"palacio",d:"El fuerte a la entrada del Puerto Viejo, con jardines y pasarelas sobre el mar, por donde se llega al MuCEM.",q:"Fort Saint-Jean Marseille"},
  {cat:"sight",nm:"Puerto Viejo de Marsella",m:["foto", "gastro"],kind:"barrio",d:"El corazón de la ciudad: por la mañana, el mercado de pescado del Quai des Belges; el techo de espejo de Norman Foster; barcos a las calanques y al castillo de If.",q:"Vieux-Port Marseille"},
  {cat:"sight",nm:"Le Panier",m:["cultural", "foto", "compras"],kind:"barrio",d:"El barrio más antiguo, en la colina sobre el puerto: callejuelas, ropa tendida, arte urbano y la Vieille Charité.",q:"Le Panier Marseille"},
  {cat:"sight",nm:"Vallon des Auffes",m:["foto", "romantico", "gastro"],kind:"barrio",d:"Un puertecito de pescadores escondido bajo el puente de la Corniche, con barcas y casitas.",q:"Vallon des Auffes"},
  {cat:"sight",nm:"Castillo de If",m:["cultural", "aventura", "foto"],kind:"palacio",d:"La fortaleza-prisión de «El conde de Montecristo», en un islote frente al puerto: barco desde el Puerto Viejo (unos 20 minutos). De octubre a marzo cierra los lunes, y no abre con mal tiempo.",q:"Chateau d'If"},
  {cat:"sight",nm:"Calanque de Sugiton",m:["aventura", "relax", "foto"],kind:"playa",d:"Senda de una hora desde Luminy hasta una cala de agua turquesa entre acantilados blancos. En verano (de finales de junio a finales de agosto) hay que reservar gratis en la web del Parque Nacional, y con riesgo de incendio cierran los macizos.",q:"Calanque de Sugiton"},
  {cat:"sight",nm:"Cité Radieuse",m:["cultural", "foto"],kind:"monumento",d:"La «unidad de habitación» de Le Corbusier (1952), Patrimonio de la Humanidad: sube a la azotea y recorre la calle comercial interior.",q:"Cite Radieuse Le Corbusier"},
  {cat:"sight",nm:"Palacio Longchamp",m:["foto", "relax"],kind:"monumento",d:"Una fuente monumental con columnatas y cascadas que celebra la llegada del agua del Durance a la ciudad, con jardín detrás.",q:"Palais Longchamp"},
  {cat:"sight",nm:"Catedral de la Major",m:["cultural", "foto"],kind:"iglesia",d:"La enorme catedral rayada de piedra verde y blanca frente al puerto de la Joliette.",q:"Marseille Cathedral La Major"},
  {cat:"sight",nm:"Excursión a Cassis",m:["relax", "foto", "gastro"],d:"El puerto de casas de colores bajo el cabo Canaille, a unos 40 minutos: barcos a las calanques de Port-Miou, Port-Pin y En-Vau, y vino blanco de Cassis.",q:"Cassis harbour"},
  {cat:"comida",nm:"Chez Etienne",m:["gastro"],d:"Pizzería de toda la vida en Le Panier: pizza al horno de leña y calamares fritos.",q:"pizza Marseille"},
  {cat:"comida",nm:"Chez Fonfon",m:["gastro", "romantico"],d:"La bouillabaisse de cuatro generaciones, servida en dos tiempos (sopa y pescados), sobre el puertecito del Vallon des Auffes. Abre todos los días.",q:"bouillabaisse"},
  {cat:"cena",nm:"Le Petit Nice Passédat",m:["gastro", "romantico"],lux:true,d:"El restaurante de Gérald Passédat sobre las rocas de la Corniche, con estrellas Michelin: el pescado del Mediterráneo en menú degustación. Reserva con tiempo.",q:"Mediterranean fine dining"},
  {cat:"cena",nm:"La Caravelle",m:["fiesta", "romantico"],d:"Bar-restaurante en el primer piso del Quai du Port, con un balcón estrecho sobre el Puerto Viejo y Notre-Dame de la Garde enfrente.",q:"Vieux-Port balcony bar"},
  {cat:"atardecer",nm:"Jardín del Faro",m:["romantico", "foto", "relax"],kind:"parque",d:"El parque del palacio del Faro, a la entrada del puerto: el sol se pone sobre el mar y el fuerte de San Juan.",q:"Jardin du Pharo sunset"},
  {cat:"atardecer",nm:"Corniche Kennedy",m:["romantico", "foto"],kind:"barrio",d:"El paseo sobre el mar con el banco más largo del mundo (dicen), mirando a las islas del Frioul y al castillo de If.",q:"Corniche Kennedy Marseille"}
];
DB.burdeos=[
  {cat:"desayuno",nm:"Baillardran (Cours de l'Intendance)",m:["gastro"],d:"Canelés recién hechos: el pastelito de Burdeos, caramelizado por fuera y blando por dentro, con ron y vainilla.",q:"canele"},
  {cat:"sight",nm:"Place de la Bourse y Miroir d'eau",m:["foto", "romantico"],kind:"plaza",d:"La plaza del siglo XVIII frente al Garona, reflejada en el «espejo de agua» de 3.450 m², que a ratos se cubre de niebla.",q:"Miroir d'eau Bordeaux"},
  {cat:"sight",nm:"La Cité du Vin",m:["cultural", "gastro", "foto"],kind:"museo",d:"El museo del vino del mundo en un edificio curvo junto al río: recorrido interactivo y copa con vistas en el mirador de la planta 8.",q:"Cite du Vin Bordeaux"},
  {cat:"sight",nm:"Catedral de Saint-André y torre Pey-Berland",m:["cultural", "foto"],kind:"iglesia",d:"La catedral gótica donde se casó Leonor de Aquitania y su campanario exento, al que se sube para ver la ciudad.",q:"Bordeaux Cathedral Pey-Berland"},
  {cat:"sight",nm:"Gran Campana (Grosse Cloche)",m:["cultural", "foto"],kind:"monumento",d:"La puerta medieval con campanario y reloj, una de las imágenes de Burdeos, en la calle Saint-James.",q:"Grosse Cloche Bordeaux"},
  {cat:"sight",nm:"Museo de Aquitania",m:["cultural"],kind:"museo",d:"La historia de Burdeos y la región, de la Venus de Laussel a la trata atlántica y el comercio del vino. Abre de martes a domingo: los lunes, cerrado.",q:"Musee d'Aquitaine"},
  {cat:"sight",nm:"Barrio de Saint-Pierre",m:["cultural", "gastro", "foto"],kind:"barrio",d:"Calles medievales entre la Bourse y la Porte Cailhau, llenas de terrazas en la place du Parlement.",q:"Saint-Pierre Bordeaux"},
  {cat:"sight",nm:"Puerta Cailhau",m:["foto", "cultural"],kind:"monumento",d:"La puerta-castillo del siglo XV junto al Garona, con torrecillas de cuento.",q:"Porte Cailhau"},
  {cat:"sight",nm:"Chartrons",m:["compras", "gastro", "relax"],kind:"barrio",d:"El antiguo barrio de los comerciantes de vino: anticuarios en la Rue Notre-Dame, mercado del domingo en el muelle y bares de barrio.",q:"Chartrons Bordeaux"},
  {cat:"sight",nm:"Bassins des Lumières",m:["cultural", "foto"],kind:"museo",d:"Exposiciones de arte digital proyectadas sobre el agua de los enormes depósitos de la antigua base de submarinos alemana.",q:"Bassins des Lumieres"},
  {cat:"sight",nm:"Jardin Public de Burdeos",m:["relax", "romantico"],kind:"parque",d:"El jardín a la inglesa del siglo XVIII, con estanque, puentes y el jardín botánico.",q:"Jardin Public Bordeaux"},
  {cat:"sight",nm:"Excursión a Saint-Émilion",m:["gastro", "cultural", "foto"],d:"El pueblo medieval de los viñedos (Patrimonio de la Humanidad), con su iglesia monolítica excavada en la roca: unos 35 minutos en tren.",q:"Saint-Emilion"},
  {cat:"sight",nm:"Excursión a la duna de Pilat",m:["aventura", "foto", "relax"],d:"La duna de arena más alta de Europa, sobre la bahía de Arcachon, a una hora de Burdeos: sube por la escalera y mira el atardecer sobre el Atlántico.",q:"Dune du Pilat"},
  {cat:"comida",nm:"La Tupina",m:["gastro", "cultural"],d:"Cocina del suroeste junto a la chimenea donde se asan las carnes: patatas fritas en grasa de pato, confit y cassoulet.",q:"duck confit"},
  {cat:"comida",nm:"Le Petit Commerce",m:["gastro"],d:"Bistró de pescado y marisco del Atlántico en Saint-Pierre: ostras de Arcachon, chipirones y pescado del día.",q:"oysters Arcachon"},
  {cat:"cena",nm:"Le Pressoir d'Argent",m:["gastro", "romantico"],lux:true,d:"Dos estrellas Michelin (guía 2026): el restaurante de Gordon Ramsay en el Grand Hôtel, frente a la Ópera. Reserva.",q:"fine dining Bordeaux"},
  {cat:"atardecer",nm:"Puente de Piedra de Burdeos",m:["romantico", "foto"],kind:"puente",d:"El puente de ladrillo y piedra de Napoleón sobre el Garona: los muelles y la Bourse se iluminan al caer el sol.",q:"Pont de Pierre Bordeaux"},
  {cat:"copas",nm:"Bar à Vin (Maison du Vin)",m:["gastro", "romantico"],d:"El bar del consejo de vinos de Burdeos: copas de todas las denominaciones a buen precio, servidas por sumilleres.",q:"Bordeaux wine bar"}
];
Object.assign(COORDS,{"Pralus (Rue Tupin)":[45.76281,4.83319],"Basílica de Notre-Dame de Fourvière":[45.76228,4.82259],"Teatros romanos de Fourvière":[45.75784,4.82112],"Vieux Lyon y sus traboules":[45.76136,4.82714],"Catedral de San Juan de Lyon":[45.76071,4.82742],"Museo de Bellas Artes de Lyon":[45.7667,4.83365],"Museo de las Confluencias":[45.73268,4.81816],"Place Bellecour":[45.75766,4.83243],"Croix-Rousse":[45.77793,4.82797],"Parque de la Tête d'Or":[45.77858,4.8521],"Halles de Lyon Paul Bocuse":[45.76283,4.85055],"Excursión a Pérouges":[45.90343,5.17946],"Café Comptoir Abel":[45.75428,4.826],"Daniel et Denise (Saint-Jean)":[45.76031,4.82546],"Le Bouchon des Filles":[45.76868,4.82932],"La Mère Brazier":[45.77139,4.83717],"Explanada de Fourvière":[45.76269,4.82291],"Orillas del Ródano":[45.76582,4.84093],"Le Sucre":[45.73664,4.81501],"Four des Navettes":[43.30605,5.36593],"Notre-Dame de la Garde":[43.28395,5.37124],"MuCEM":[43.29673,5.36103],"Fuerte de San Juan":[43.29545,5.36181],"Puerto Viejo de Marsella":[43.29601,5.37421],"Le Panier":[43.29906,5.36803],"Vallon des Auffes":[43.28513,5.35222],"Castillo de If":[43.27986,5.32528],"Calanque de Sugiton":[43.21102,5.45507],"Cité Radieuse":[43.26146,5.39628],"Palacio Longchamp":[43.30424,5.39461],"Catedral de la Major":[43.29979,5.36494],"Excursión a Cassis":[43.21404,5.53963],"Chez Etienne":[43.30008,5.36996],"Chez Fonfon":[43.28554,5.35143],"Le Petit Nice Passédat":[43.28022,5.35207],"La Caravelle":[43.2965,5.37205],"Jardín del Faro":[43.29244,5.36136],"Corniche Kennedy":[43.26856,5.36965],"Baillardran (Cours de l'Intendance)":[44.84218,-0.57494],"Place de la Bourse y Miroir d'eau":[44.84169,-0.56908],"La Cité du Vin":[44.86078,-0.55428],"Catedral de Saint-André y torre Pey-Berland":[44.83766,-0.5778],"Gran Campana (Grosse Cloche)":[44.83545,-0.57136],"Museo de Aquitania":[44.83562,-0.57469],"Barrio de Saint-Pierre":[44.84067,-0.57204],"Puerta Cailhau":[44.83875,-0.56849],"Chartrons":[44.85178,-0.57123],"Bassins des Lumières":[44.87064,-0.55949],"Jardin Public de Burdeos":[44.84885,-0.57797],"Excursión a Saint-Émilion":[44.89315,-0.15607],"Excursión a la duna de Pilat":[44.58878,-1.21417],"La Tupina":[44.83287,-0.56208],"Le Petit Commerce":[44.84024,-0.57124],"Le Pressoir d'Argent":[44.84232,-0.57476],"Puente de Piedra de Burdeos":[44.83842,-0.56284],"Bar à Vin (Maison du Vin)":[44.84371,-0.57479]});
Object.assign(KEYCC,{lyon:"FR",marsella:"FR",burdeos:"FR"});
Object.assign(FARES,{lyon:"billete TCL (metro, tranvía, bus y funiculares) en máquina o app",marsella:"billete RTM (metro, tranvía y bus) en máquina o app",burdeos:"billete TBM (tranvía y bus) en máquina o app"});
Object.assign(CURR,{lyon:{eur:1,mult:1},marsella:{eur:1,mult:.95},burdeos:{eur:1,mult:1}});
Object.assign(ALIAS,{lyon:"lyon",lion:"lyon",lione:"lyon",marsella:"marsella",marseille:"marsella",burdeos:"burdeos",bordeaux:"burdeos"});
Object.assign(AUXQ,{lyon:"Lyon",marsella:"Marseille",burdeos:"Bordeaux"});
if(!DESTINOS.some(d=>d.n==="Lyon"))DESTINOS.push({n:"Lyon",c:"Francia",fl:"🇫🇷",key:"lyon"});
if(!DESTINOS.some(d=>d.n==="Marsella"))DESTINOS.push({n:"Marsella",c:"Francia",fl:"🇫🇷",key:"marsella"});
if(!DESTINOS.some(d=>d.n==="Burdeos"))DESTINOS.push({n:"Burdeos",c:"Francia",fl:"🇫🇷",key:"burdeos"});
Object.assign(TRANSIT,{
  lyon:"Metro, tranvía, bus y los dos funiculares de Fourvière van con el mismo billete TCL. La Presqu'île y Vieux Lyon se hacen andando; a Fourvière, funicular desde Vieux Lyon. Del 5 al 8 de diciembre de 2026 es la Fiesta de las Luces: la ciudad se llena y conviene reservar todo.",
  marsella:"Metro (dos líneas), tranvía y bus RTM con el mismo billete. El Puerto Viejo, Le Panier y el MuCEM se hacen andando; a Notre-Dame de la Garde, bus 60 o 30 minutos de cuesta. Barcos al castillo de If y a las islas del Frioul desde el Quai des Belges.",
  burdeos:"El centro histórico es casi peatonal y llano: andando o en tranvía (las líneas A, B y C cruzan el centro). Para la Cité du Vin y los Bassins des Lumières, tranvía B. A Saint-Émilion, tren regional; a la duna de Pilat, tren a Arcachon y bus.",
});
CLOSED.push([/museo de bellas artes de lyon/i,2,"los martes"],[/museo de las confluencias/i,1,"los lunes (salvo en algunas vacaciones escolares)"],[/halles de lyon paul bocuse/i,1,"los lunes (casi todo)"],
  [/^mucem$/i,2,"los martes"],[/castillo de if/i,1,"los lunes de octubre a marzo"],[/museo de aquitania/i,1,"los lunes"]);
HOURS.unshift([/museo de bellas artes de lyon/i,"10:00","18:00"],[/museo de las confluencias/i,"10:30","18:30"],[/castillo de if/i,"10:30","18:00","17:00"],[/museo de aquitania/i,"11:00","18:00"],[/la cit[eé] du vin/i,"10:00","19:00"]);
BOOK.push([/la m[eè]re brazier/i,"2-3 semanas",""],[/le petit nice/i,"1-2 meses","Mesas muy pedidas."],[/le pressoir d'argent/i,"2-3 semanas",""],[/calanque de sugiton/i,"3 días antes (en verano)","De finales de junio a finales de agosto, reserva gratuita en la web del Parque Nacional de las Calanques, desde tres días antes."],
  [/castillo de if/i,"opcional","El barco sale del Quai des Belges; en verano, compra el billete con antelación."]);
DURX.push([/notre-dame de fourvi[eè]re/i,60],[/vieux lyon y sus traboules/i,90],[/museo de bellas artes de lyon/i,150],[/museo de las confluencias/i,150],[/parque de la t[eê]te d'or/i,90],
  [/notre-dame de la garde/i,75],[/^mucem$/i,150],[/castillo de if/i,180],[/calanque de sugiton/i,240],[/la cit[eé] du vin/i,150],[/bassins des lumi[eè]res/i,75]);
HILLHOW.push([/notre-dame de fourvi[eè]re|explanada de fourvi[eè]re|teatros romanos de fourvi[eè]re/i,"Funicular F2 desde la estación de Vieux Lyon (con el billete TCL); a pie, por la Montée des Chazeaux, unos 20 minutos de escaleras."],
  [/notre-dame de la garde/i,"Bus 60 desde el Puerto Viejo o 30 minutos de cuesta a pie."],
  [/^croix-rousse$/i,"Metro C (de cremallera) desde Hôtel de Ville, o a pie por las escaleras de la Montée de la Grande Côte."],
  [/calanque de sugiton/i,"Bus hasta el campus de Luminy y una hora de sendero (la vuelta es cuesta arriba): calzado de montaña y agua."]);
CLUBN.push([/^le sucre$/i,[5,6,0],"viernes y sábados por la noche; los domingos, fiesta de tarde: mira su agenda"]);
Object.assign(VENUEX,{
  "Notre-Dame de la Garde":{busy:"A primera hora o al atardecer; a mediodía llegan los autobuses de cruceros.",bring:"Algo de abrigo: arriba sopla el mistral.",price:"Gratis",tip:"Fíjate en los impactos de bala de 1944 en la fachada y en los barquitos que cuelgan dentro."},
  "Vieux Lyon y sus traboules":{busy:"Entre semana por la mañana; las traboules son patios de vecinos: entra en silencio.",bring:"Un plano de traboules (en la oficina de turismo) o la app de la ciudad.",price:"Gratis",tip:"La traboule más larga va del 54 de la Rue Saint-Jean al 27 de la Rue du Bœuf."},
});
Object.assign(INFO_MAS.best,{lyon:["Abr – Jun · Sep – Oct · Fiesta de las Luces (5-8 dic.)","14° – 25°"],marsella:["May – Jun · Sep – Oct","20° – 27°"],burdeos:["May – Jun · Sep – Oct (vendimia)","17° – 26°"]});
Object.assign(GUIDE_REV,{lyon:"nov. 2026",marsella:"nov. 2026",burdeos:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Bolonia, Verona y Palermo — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.bolonia=[
  {cat:"desayuno",nm:"Caffè Terzi",m:["gastro"],d:"El café de especialidad de Bolonia, tostado por ellos: un espresso o un cappuccino en la barra, a la italiana.",q:"Italian espresso bar"},
  {cat:"sight",nm:"Piazza Maggiore y Fuente de Neptuno",m:["foto", "cultural"],kind:"plaza",d:"La plaza mayor de Bolonia entre San Petronio, el Palazzo d'Accursio y el Palazzo del Podestà, con el Neptuno de Giambologna al lado. Busca el «teléfono» de susurros bajo el arco del Podestà.",q:"Piazza Maggiore Bologna"},
  {cat:"sight",nm:"Basílica de San Petronio",m:["cultural"],kind:"iglesia",d:"La enorme iglesia gótica de fachada sin terminar, con una de las meridianas más largas del mundo dibujada en el suelo. La terraza panorámica está cerrada para siempre tras las obras.",q:"San Petronio Bologna"},
  {cat:"sight",nm:"Torre del Reloj de Bolonia",m:["foto", "aventura"],kind:"mirador",d:"La terraza de la torre del Palazzo d'Accursio, sobre la Piazza Maggiore: la vista alta de los tejados ahora que la torre Asinelli está cerrada.",q:"Bologna rooftops view"},
  {cat:"sight",nm:"Las Dos Torres",m:["foto", "cultural"],kind:"monumento",d:"Las torres Asinelli y Garisenda, inclinadas, símbolo de la ciudad. La Asinelli está cerrada a la subida desde 2023 por las obras de la Garisenda (se habla de reabrir hacia 2028): se ven desde fuera.",q:"Two Towers Bologna"},
  {cat:"sight",nm:"Archiginnasio y Teatro Anatómico",m:["cultural", "foto"],kind:"palacio",d:"La antigua sede de la universidad, con el patio cubierto de escudos de estudiantes y el teatro anatómico de madera. Para entrar al teatro hay que reservar; los domingos cierra.",q:"Teatro Anatomico Bologna"},
  {cat:"sight",nm:"Quadrilatero",m:["gastro", "compras", "foto"],kind:"barrio",d:"Las callejuelas medievales de tiendas de comida junto a la Piazza Maggiore: pasta fresca, mortadela, quesos y puestos de fruta.",q:"Quadrilatero Bologna market"},
  {cat:"sight",nm:"Santo Stefano (las Siete Iglesias)",m:["cultural", "romantico"],kind:"iglesia",d:"Un conjunto de iglesias encajadas unas en otras desde el siglo V, frente a una plaza triangular muy bonita.",q:"Santo Stefano Bologna"},
  {cat:"sight",nm:"Santuario de San Luca",m:["aventura", "foto", "cultural"],kind:"mirador",d:"El santuario sobre la colina al que se llega por el pórtico más largo del mundo (unos 3,8 km y 666 arcos), Patrimonio de la Humanidad. También hay trenecito turístico.",q:"San Luca portico"},
  {cat:"sight",nm:"Pinacoteca Nacional de Bolonia",m:["cultural"],kind:"museo",d:"La pintura boloñesa y la «Santa Cecilia» de Rafael. Cierra los lunes.",q:"Pinacoteca Nazionale Bologna"},
  {cat:"sight",nm:"Finestrella de via Piella",m:["foto", "romantico"],kind:"monumento",d:"Una ventanita en una pared que se abre sobre un canal escondido entre casas: la «pequeña Venecia» de Bolonia.",q:"Finestrella via Piella"},
  {cat:"sight",nm:"Excursión a Módena",m:["gastro", "cultural"],d:"A unos 25 minutos en tren: la catedral románica y la torre Ghirlandina (Patrimonio de la Humanidad), el mercado Albinelli y el vinagre balsámico.",q:"Modena Cathedral"},
  {cat:"sight",nm:"Excursión a Rávena",m:["cultural", "foto"],d:"A poco más de una hora en tren: los mosaicos bizantinos dorados de San Vitale y el mausoleo de Gala Placidia.",q:"Ravenna mosaics"},
  {cat:"comida",nm:"Trattoria Anna Maria",m:["gastro", "cultural"],d:"Trattoria de 1985 de pasta estirada a mano: tortellini en caldo y tagliatelle al ragú, con fotos de cantantes en las paredes.",q:"tortellini in brodo"},
  {cat:"comida",nm:"Sfoglia Rina",m:["gastro"],d:"Las «sfogline» hacen la pasta a la vista: tortelloni, lasaña y tagliatelle. No reservan: suele haber cola.",q:"fresh pasta"},
  {cat:"comida",nm:"Mercato di Mezzo",m:["gastro", "fiesta"],kind:"mercado",d:"Mercado cubierto del Quadrilatero con barras de comida boloñesa: tablas de mortadela, piadina y vino.",q:"mortadella"},
  {cat:"cena",nm:"Osteria dell'Orsa",m:["gastro", "fiesta"],d:"Osteria de estudiantes, con mesas corridas y precios bajos: tagliatelle al ragú y crescentine.",q:"tagliatelle ragu"},
  {cat:"atardecer",nm:"San Michele in Bosco",m:["romantico", "foto", "relax"],kind:"mirador",d:"La explanada del antiguo monasterio en la colina al sur del centro: Bolonia entera, con sus torres, a tus pies.",q:"Bologna view San Michele in Bosco"},
  {cat:"copas",nm:"Via del Pratello",m:["fiesta"],kind:"barrio",d:"La calle de los bares y osterie baratas donde salen los estudiantes, con gente en la calle hasta tarde.",q:"Bologna nightlife street"}
];
DB.verona=[
  {cat:"desayuno",nm:"Pasticceria Flego",m:["gastro"],d:"Pastelería del Corso Porta Borsari: cappuccino y bollería, y en Navidad el pandoro, que es de Verona.",q:"pandoro"},
  {cat:"sight",nm:"Arena de Verona",m:["cultural", "foto"],kind:"ruinas",d:"El anfiteatro romano del siglo I, uno de los mejor conservados, en la plaza Bra. En verano es el escenario del festival de ópera (en 2027, del 11 de junio al 11 de septiembre: Aida, La Traviata...), con funciones por la noche; de día se visita por dentro.",q:"Arena di Verona"},
  {cat:"sight",nm:"Casa de Julieta",m:["romantico", "foto"],kind:"museo",d:"El patio con el balcón y la estatua de bronce de Julieta. Por dentro, casa-museo. Cierra los lunes.",q:"Juliet's balcony Verona"},
  {cat:"sight",nm:"Piazza delle Erbe",m:["foto", "gastro", "compras"],kind:"plaza",d:"La antigua plaza del foro romano, con puestos, palacios con frescos y la fuente de Madonna Verona.",q:"Piazza delle Erbe"},
  {cat:"sight",nm:"Torre dei Lamberti",m:["foto", "aventura"],kind:"mirador",d:"La torre de 84 metros junto a la Piazza delle Erbe: ascensor casi hasta arriba y los tejados de Verona dentro del meandro del Adigio.",q:"Torre dei Lamberti view"},
  {cat:"sight",nm:"Piazza dei Signori",m:["cultural", "foto"],kind:"plaza",d:"La plaza de los palacios de los Scaligeri, con la estatua de Dante, y al lado las tumbas góticas de los Scaligeri.",q:"Piazza dei Signori Verona"},
  {cat:"sight",nm:"Castelvecchio",m:["cultural", "foto"],kind:"museo",d:"El castillo de los Scaligeri con su puente almenado sobre el Adigio; dentro, el museo de arte remodelado por Carlo Scarpa. Cierra los lunes.",q:"Castelvecchio Verona"},
  {cat:"sight",nm:"Ponte Pietra",m:["foto", "romantico"],kind:"puente",d:"El puente romano de piedra y ladrillo, reconstruido tras la guerra con las piedras sacadas del río.",q:"Ponte Pietra Verona"},
  {cat:"sight",nm:"Basílica de San Zeno",m:["cultural"],kind:"iglesia",d:"Joya románica con puertas de bronce y el tríptico de Mantegna; según la leyenda, en su cripta se casaron Romeo y Julieta.",q:"San Zeno Verona"},
  {cat:"sight",nm:"Jardín Giusti",m:["relax", "romantico", "foto"],kind:"parque",d:"Jardín renacentista en terrazas, con laberinto, cipreses y un mirador al final de la subida.",q:"Giardino Giusti"},
  {cat:"sight",nm:"Excursión a Sirmione (lago de Garda)",m:["relax", "romantico", "foto"],d:"El castillo sobre el agua y las ruinas romanas de las Grutas de Catulo, en la punta de una península del lago, a unos 40 minutos.",q:"Sirmione castle"},
  {cat:"comida",nm:"Osteria Sottoriva",m:["gastro", "cultural"],d:"Osteria bajo los soportales de una calle junto al Adigio: platos veroneses sencillos (risotto, polenta, guisos) y vino de la zona.",q:"Verona osteria"},
  {cat:"cena",nm:"Antica Bottega del Vino",m:["gastro", "romantico"],d:"Bodega histórica con miles de botellas: amarone, risotto al amarone y cocina véneta. Reserva.",q:"amarone risotto"},
  {cat:"atardecer",nm:"Castel San Pietro",m:["romantico", "foto"],kind:"mirador",d:"La colina sobre el Ponte Pietra (se sube en funicular o por escaleras): el mejor atardecer de Verona, con los tejados y el río.",q:"Verona view Castel San Pietro"}
];
DB.palermo=[
  {cat:"desayuno",nm:"Pasticceria Cappello",m:["gastro"],d:"La pastelería de la tarta «setteveli» (siete capas de chocolate), con cannoli y granizado.",q:"setteveli cake"},
  {cat:"desayuno",nm:"I Segreti del Chiostro",m:["gastro", "cultural"],d:"Dulces de las antiguas recetas de los conventos, en el claustro del monasterio de Santa Caterina: cannoli rellenos al momento.",q:"cannoli"},
  {cat:"sight",nm:"Capilla Palatina y Palacio de los Normandos",m:["cultural", "foto"],kind:"palacio",d:"Los mosaicos dorados árabe-normandos de la capilla del palacio real. Los domingos y festivos solo abre por la mañana, con un hueco por la misa.",q:"Cappella Palatina mosaics"},
  {cat:"sight",nm:"Catedral de Palermo",m:["cultural", "foto"],kind:"iglesia",d:"La catedral de todos los estilos (normando, gótico, barroco), con las tumbas reales y el paseo por los tejados.",q:"Palermo Cathedral"},
  {cat:"sight",nm:"Quattro Canti y Fontana Pretoria",m:["foto", "cultural"],kind:"plaza",d:"El cruce barroco de las cuatro esquinas y, al lado, la fuente de las estatuas desnudas que los palermitanos llamaban «de la vergüenza».",q:"Quattro Canti Palermo"},
  {cat:"sight",nm:"La Martorana y San Cataldo",m:["cultural"],kind:"iglesia",d:"Dos iglesias juntas en la Piazza Bellini: mosaicos bizantinos en una y cúpulas rojas árabes en la otra.",q:"La Martorana Palermo"},
  {cat:"sight",nm:"Teatro Massimo",m:["cultural", "romantico"],kind:"palacio",d:"El teatro de ópera más grande de Italia, el de la escalinata de «El Padrino III». Visitas guiadas cada día: mira los horarios en su web.",q:"Teatro Massimo Palermo"},
  {cat:"sight",nm:"Mercado de Ballarò",m:["gastro", "foto", "cultural"],kind:"mercado",d:"El mercado árabe más vivo de la ciudad: gritos de los vendedores (la «abbanniata»), pescado, verdura y comida callejera. Ve por la mañana.",q:"Ballaro market"},
  {cat:"sight",nm:"Mercado del Capo",m:["gastro", "foto"],kind:"mercado",d:"Otro de los mercados históricos, detrás del Teatro Massimo, menos turístico que Ballarò.",q:"Mercato del Capo"},
  {cat:"sight",nm:"Catacumbas de los Capuchinos",m:["cultural", "aventura"],kind:"museo",d:"Pasillos con miles de cuerpos momificados y vestidos, de los siglos XVI al XX. Impresiona: no es para todo el mundo. Horario de mañana y tarde: confírmalo antes de ir.",q:"Capuchin catacombs Palermo"},
  {cat:"sight",nm:"Palacio de la Zisa",m:["cultural"],kind:"palacio",d:"El palacio de recreo árabe-normando del siglo XII, con su sala de la fuente y un museo de arte islámico.",q:"La Zisa Palermo"},
  {cat:"sight",nm:"Jardín Botánico de Palermo",m:["relax"],kind:"parque",d:"Ficus gigantes, papiros y plantas tropicales en uno de los jardines botánicos más antiguos de Italia.",q:"Orto Botanico Palermo"},
  {cat:"sight",nm:"Playa de Mondello",m:["relax", "foto"],kind:"playa",d:"La playa de arena blanca y agua turquesa de los palermitanos, entre dos montes, a media hora en bus. En verano, llena.",q:"Mondello beach"},
  {cat:"sight",nm:"Excursión a Monreale",m:["cultural", "foto"],d:"La catedral de los mosaicos dorados, con el Cristo Pantocrátor enorme y un claustro de columnas labradas, a 30 minutos en bus.",q:"Monreale Cathedral mosaics"},
  {cat:"sight",nm:"Excursión a Cefalù",m:["relax", "foto", "cultural"],d:"El pueblo de pescadores bajo la roca, con su catedral normanda y una playa junto al casco viejo, a una hora en tren.",q:"Cefalu"},
  {cat:"comida",nm:"Antica Focacceria San Francesco",m:["gastro", "cultural"],d:"La focaccería de 1834 frente a la iglesia de San Francisco: pane con la milza (bazo), panelle y arancine.",q:"pane con la milza"},
  {cat:"comida",nm:"Ke Palle",m:["gastro"],d:"Arancine (bolas de arroz fritas) de mil sabores en la Via Maqueda: la de ragú es la clásica.",q:"arancine"},
  {cat:"atardecer",nm:"Monte Pellegrino",m:["foto", "romantico", "aventura"],kind:"mirador",d:"El promontorio sobre la ciudad y el santuario de Santa Rosalía, la patrona: Palermo y la Conca d'Oro desde arriba. Bus o coche.",q:"Monte Pellegrino view"}
];
Object.assign(COORDS,{"Caffè Terzi":[44.49531,11.34559],"Piazza Maggiore y Fuente de Neptuno":[44.49366,11.34305],"Basílica de San Petronio":[44.49274,11.34303],"Torre del Reloj de Bolonia":[44.49365,11.3422],"Las Dos Torres":[44.4942,11.34677],"Archiginnasio y Teatro Anatómico":[44.49187,11.34385],"Quadrilatero":[44.4936,11.3446],"Santo Stefano (las Siete Iglesias)":[44.49203,11.34872],"Santuario de San Luca":[44.4791,11.29817],"Pinacoteca Nacional de Bolonia":[44.49791,11.35362],"Finestrella de via Piella":[44.49857,11.34516],"Excursión a Módena":[44.64631,10.92551],"Excursión a Rávena":[44.42058,12.19631],"Trattoria Anna Maria":[44.49758,11.3496],"Sfoglia Rina":[44.49318,11.34634],"Mercato di Mezzo":[44.49339,11.34485],"Osteria dell'Orsa":[44.49709,11.34743],"San Michele in Bosco":[44.48224,11.34187],"Via del Pratello":[44.49542,11.32921],"Pasticceria Flego":[45.44329,10.99613],"Arena de Verona":[45.43902,10.99493],"Casa de Julieta":[45.44201,10.99862],"Piazza delle Erbe":[45.44306,10.99717],"Torre dei Lamberti":[45.44298,10.99772],"Piazza dei Signori":[45.44347,10.99808],"Castelvecchio":[45.4396,10.98739],"Ponte Pietra":[45.44785,11.0001],"Basílica de San Zeno":[45.44258,10.97923],"Jardín Giusti":[45.44368,11.00758],"Excursión a Sirmione (lago de Garda)":[45.49203,10.60826],"Osteria Sottoriva":[45.4445,11.00038],"Antica Bottega del Vino":[45.44164,10.99711],"Castel San Pietro":[45.44802,11.00297],"Pasticceria Cappello":[38.11214,13.35025],"I Segreti del Chiostro":[38.11538,13.36287],"Capilla Palatina y Palacio de los Normandos":[38.11121,13.35325],"Catedral de Palermo":[38.11435,13.35601],"Quattro Canti y Fontana Pretoria":[38.11568,13.36146],"La Martorana y San Cataldo":[38.11474,13.36289],"Teatro Massimo":[38.12017,13.35715],"Mercado de Ballarò":[38.11136,13.36158],"Mercado del Capo":[38.11862,13.35407],"Catacumbas de los Capuchinos":[38.11183,13.33924],"Palacio de la Zisa":[38.11677,13.34106],"Jardín Botánico de Palermo":[38.11123,13.37408],"Playa de Mondello":[38.20621,13.32455],"Excursión a Monreale":[38.08203,13.29228],"Excursión a Cefalù":[38.03981,14.02359],"Antica Focacceria San Francesco":[38.11633,13.36614],"Ke Palle":[38.11769,13.36008],"Monte Pellegrino":[38.16801,13.35184]});
Object.assign(KEYCC,{bolonia:"IT",verona:"IT",palermo:"IT"});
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

/* ============ GUÍAS HECHAS A MANO: La Valeta — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.lavaleta=[
  {cat:"desayuno",nm:"Caffè Cordina",m:["gastro", "cultural"],d:"El café histórico de la calle de la República (desde 1837), con techos pintados: pastizzi, café y dulces malteses.",q:"pastizzi"},
  {cat:"sight",nm:"Concatedral de San Juan",m:["cultural", "foto"],kind:"iglesia",d:"Por fuera, sobria; por dentro, oro barroco, el suelo de lápidas de mármol de los caballeros y dos Caravaggio, entre ellos la «Decapitación de san Juan». De lunes a sábado de 9:00 a 16:45; cierra los domingos y festivos.",q:"St John's Co-Cathedral"},
  {cat:"sight",nm:"Jardines de la Alta Barrakka",m:["foto", "romantico", "relax"],kind:"mirador",d:"El balcón sobre el Gran Puerto y las Tres Ciudades. Abajo, la Batería de Saludo dispara el cañón a las 12:00 y a las 16:00.",q:"Upper Barrakka Gardens"},
  {cat:"sight",nm:"Batería de Saludo",m:["cultural", "foto"],kind:"monumento",d:"Los cañones bajo la Alta Barrakka; el disparo del mediodía se ve gratis desde los jardines, y se puede bajar a la batería con entrada.",q:"Saluting Battery Valletta"},
  {cat:"sight",nm:"Palacio del Gran Maestre",m:["cultural"],kind:"palacio",d:"El palacio de los caballeros de la Orden de Malta, hoy sede de la Presidencia: salones con frisos y la armería.",q:"Grandmaster's Palace Valletta"},
  {cat:"sight",nm:"Fuerte de San Telmo y Museo de la Guerra",m:["cultural", "foto"],kind:"museo",d:"El fuerte en estrella de la punta de La Valeta, que resistió el Gran Sitio de 1565, con el museo de la guerra (la Cruz de San Jorge que recibió la isla en 1942).",q:"Fort St Elmo"},
  {cat:"sight",nm:"MUŻA",m:["cultural"],kind:"museo",d:"El museo nacional de arte, en el antiguo albergue de los caballeros de Italia: pintura de Mattia Preti y arte maltés.",q:"MUZA Valletta"},
  {cat:"sight",nm:"Casa Rocca Piccola",m:["cultural"],kind:"palacio",d:"Un palacio del siglo XVI donde todavía vive una familia noble maltesa, que lo enseña con visita guiada, con refugio antiaéreo incluido.",q:"Casa Rocca Piccola"},
  {cat:"sight",nm:"Jardines de la Baja Barrakka",m:["relax", "romantico"],kind:"parque",d:"El jardín pequeño y tranquilo con un templete neoclásico, sobre la entrada del Gran Puerto.",q:"Lower Barrakka Gardens"},
  {cat:"sight",nm:"Las Tres Ciudades (Birgu)",m:["cultural", "foto", "romantico"],kind:"barrio",d:"Birgu, Senglea y Cospicua, al otro lado del puerto: callejuelas y el fuerte de San Ángelo. Se cruza en ferry o en dgħajsa (la barca maltesa) en unos minutos.",q:"Birgu Three Cities"},
  {cat:"sight",nm:"Hipogeo de Ħal Saflieni",m:["cultural", "aventura"],kind:"museo",d:"Un templo funerario subterráneo excavado en la roca hace más de 5.000 años, Patrimonio de la Humanidad. Visitas en grupos muy pequeños: las entradas se agotan con semanas.",q:"Hal Saflieni Hypogeum"},
  {cat:"sight",nm:"Calle de la República",m:["compras", "foto"],kind:"barrio",d:"La calle principal, de la puerta de la ciudad (de Renzo Piano) al fuerte de San Telmo, con los balcones de madera de colores en las calles que la cruzan.",q:"Valletta balconies"},
  {cat:"sight",nm:"Excursión a Mdina",m:["cultural", "romantico", "foto"],d:"La «ciudad del silencio», amurallada en lo alto del centro de la isla: calles estrechas, palacios y la catedral. Bus de unos 30-40 minutos.",q:"Mdina"},
  {cat:"sight",nm:"Excursión a Gozo",m:["relax", "aventura", "foto"],d:"La isla verde del norte: la ciudadela de Victoria, los templos de Ġgantija y las calas de Xlendi y Ramla. Ferry desde Ċirkewwa o fast ferry desde La Valeta.",q:"Gozo Citadel"},
  {cat:"sight",nm:"Excursión a la Laguna Azul (Comino)",m:["relax", "foto", "aventura"],d:"El agua turquesa de la isla de Comino: barcos desde Ċirkewwa o Sliema. Hay que sacar antes un pase gratis con hora (blcomino.com). Sobre todo de mayo a octubre; en invierno, menos barcos y se cancelan con mar.",q:"Blue Lagoon Comino"},
  {cat:"sight",nm:"Excursión a Marsaxlokk",m:["gastro", "foto"],d:"El pueblo de pescadores de las barcas de colores (luzzu) con el ojo pintado en la proa. El domingo por la mañana, mercado de pescado.",q:"Marsaxlokk luzzu boats"},
  {cat:"comida",nm:"Is-Suq tal-Belt",m:["gastro", "fiesta"],kind:"mercado",d:"El mercado victoriano de hierro restaurado, convertido en mercado gastronómico con puestos de todo tipo.",q:"Valletta food market"},
  {cat:"comida",nm:"Ta' Nenu",m:["gastro", "cultural"],d:"Cocina maltesa casera: ftira (el pan maltés relleno, al horno), conejo estofado y pastizzi.",q:"Maltese ftira"},
  {cat:"cena",nm:"Rubino",m:["gastro", "cultural"],d:"Restaurante de cocina maltesa en un antiguo local de pastelería de principios del siglo XX, con carta que cambia según el mercado.",q:"Maltese rabbit stew"},
  {cat:"cena",nm:"Legligin",m:["gastro", "romantico"],d:"Bodega pequeña donde el dueño saca una sucesión de platos malteses para compartir, con vino de la isla.",q:"Maltese tasting plates"},
  {cat:"atardecer",nm:"Paseo de Tigné (vista de La Valeta)",m:["romantico", "foto", "relax"],kind:"mirador",d:"Desde Sliema, al otro lado de la bahía de Marsamxett, se ve ponerse el sol sobre las cúpulas y murallas de La Valeta. Ferry de Sliema en 10 minutos.",q:"Valletta skyline from Sliema"},
  {cat:"atardecer",nm:"Jardín de Hastings",m:["romantico", "foto", "relax"],kind:"parque",d:"El jardín sobre los bastiones junto a la Puerta de la Ciudad, mirando a la bahía de Marsamxett, a Sliema y a la isla de Manoel: el sol cae por ese lado.",q:"Valletta bastions sunset"},
  {cat:"copas",nm:"Tico-Tico (Strait Street)",m:["fiesta", "cultural"],d:"La calle Estrecha, antiguo barrio de marineros y cabarés, hoy de bares: este es uno de los clásicos, con mesas en la calle.",q:"Strait Street Valletta"},
  {cat:"copas",nm:"Yard 32",m:["fiesta", "romantico"],d:"Bar de ginebras y tapas en la Strait Street, con más de cien ginebras.",q:"gin bar"}
];
Object.assign(COORDS,{"Caffè Cordina":[35.89872,14.51321],"Concatedral de San Juan":[35.8977,14.51264],"Jardines de la Alta Barrakka":[35.89496,14.51201],"Batería de Saludo":[35.8946,14.51255],"Palacio del Gran Maestre":[35.89856,14.5145],"Fuerte de San Telmo y Museo de la Guerra":[35.90198,14.51881],"MUŻA":[35.89665,14.51124],"Casa Rocca Piccola":[35.89988,14.51535],"Jardines de la Baja Barrakka":[35.89744,14.51708],"Las Tres Ciudades (Birgu)":[35.88811,14.52384],"Hipogeo de Ħal Saflieni":[35.86955,14.50689],"Calle de la República":[35.89944,14.51447],"Excursión a Mdina":[35.88481,14.40352],"Excursión a Gozo":[36.04632,14.23961],"Excursión a la Laguna Azul (Comino)":[36.01404,14.32338],"Excursión a Marsaxlokk":[35.84177,14.54484],"Is-Suq tal-Belt":[35.89783,14.51453],"Ta' Nenu":[35.89905,14.51638],"Rubino":[35.89978,14.51288],"Legligin":[35.89923,14.51185],"Paseo de Tigné (vista de La Valeta)":[35.90678,14.50916],"Jardín de Hastings":[35.89805,14.50808],"Tico-Tico (Strait Street)":[35.89932,14.5131],"Yard 32":[35.8984,14.51161]});
// Malta: zona euro, horario de verano europeo, enchufe británico
Object.assign(LOCALES,{
  MT:{n:"Malta",bk:"08:30",lunch:"12:30",dinner:"19:30",night:"22:00",club:"00:00",tz:1,dst:1,tip:"Se deja un 10 % en los restaurantes si no va incluido.",meal:"Se come de 12:00 a 14:30 y se cena desde las 19:00. En La Valeta muchas cocinas cierran pronto; la noche está en Sliema y St Julian's (Paceville)."}});
Object.assign(KEYCC,{lavaleta:"MT"});
Object.assign(FARES,{lavaleta:"bus de Malta Public Transport (tarjeta Tallinja o tarjeta contactless); ferry a Sliema y a las Tres Ciudades, aparte"});
Object.assign(CURR,{lavaleta:{eur:1,mult:.9}});
Object.assign(ALIAS,{"la valeta":"lavaleta",valeta:"lavaleta",valletta:"lavaleta","la valletta":"lavaleta",malta:"lavaleta","il-belt valletta":"lavaleta"});
Object.assign(AUXQ,{lavaleta:"Valletta"});
if(!DESTINOS.some(d=>d.n==="La Valeta"))DESTINOS.push({n:"La Valeta",c:"Malta",fl:"🇲🇹",key:"lavaleta"});
Object.assign(TRANSIT,{
  lavaleta:"La Valeta es pequeña y se recorre andando (con cuestas y escaleras). Todos los buses de la isla salen de la terminal de la Puerta de la Ciudad. Ferries a Sliema (bahía de Marsamxett) y a las Tres Ciudades (Gran Puerto) cada poco. A Gozo, ferry desde Ċirkewwa o fast ferry desde La Valeta. Se conduce por la izquierda.",
});
CLOSED.push([/concatedral de san juan/i,0,"los domingos y festivos"]);
HOURS.unshift([/concatedral de san juan/i,"09:00","16:45"]);
SEASON.push([/laguna azul \(comino\)/i,[5,6,7,8,9,10],"sobre todo de mayo a octubre (en invierno hay menos barcos y se cancelan con mar)"]);
BOOK.push([/hipogeo de [hħ]al saflieni/i,"varias semanas","Grupos muy pequeños: las entradas salen con semanas y se agotan; hay algunas de última hora en el propio sitio."],
  [/laguna azul \(comino\)/i,"unos días en verano","Pase gratuito con hora en blcomino.com, obligatorio además del barco."],[/casa rocca piccola/i,"opcional","Solo con visita guiada, a horas fijas."]);
DURX.push([/concatedral de san juan/i,90],[/fuerte de san telmo/i,105],[/hipogeo de [hħ]al saflieni/i,75],[/las tres ciudades/i,180],[/laguna azul \(comino\)/i,360]);
Object.assign(VENUEX,{
  "Concatedral de San Juan":{busy:"Al abrir (9:00) o a última hora: a media mañana llegan los cruceros.",bring:"Hombros y rodillas tapados; no se puede entrar con tacones de aguja (dañan el suelo).",price:"Entrada de pago con audioguía",tip:"El oratorio con los Caravaggio está al fondo a la derecha: no te vayas sin verlo."},
  "Jardines de la Alta Barrakka":{busy:"Cerca de las 12:00, para el cañonazo del mediodía.",bring:"Nada: es gratis.",price:"Gratis",tip:"El ascensor de la Barrakka baja al puerto, donde salen las barcas a las Tres Ciudades."},
});
Object.assign(INFO_MAS.best,{lavaleta:["Abr – Jun · Sep – Oct","19° – 27°"]});
Object.assign(INFO_MAS.country,{"Malta":["Maltés e inglés (oficiales)","Tipo G (británico) · 230V: lleva adaptador"]});
Object.assign(INFO_MAS.cur,{lavaleta:"Euro (€)"});
Object.assign(GUIDE_REV,{lavaleta:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Zúrich, Ginebra y Lucerna — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.zurich=[
  {cat:"desayuno",nm:"Confiserie Sprüngli (Paradeplatz)",m:["gastro", "romantico"],d:"El salón de té de la Paradeplatz, de 1859: los Luxemburgerli (macarons diminutos) y desayuno en el primer piso.",q:"Luxemburgerli Spruengli"},
  {cat:"sight",nm:"Altstadt y Niederdorf",m:["foto", "compras", "gastro"],kind:"barrio",d:"El casco antiguo a los dos lados del río Limmat: callejuelas, casas gremiales y la animada Niederdorfstrasse.",q:"Zurich old town"},
  {cat:"sight",nm:"Grossmünster",m:["cultural", "foto"],kind:"iglesia",d:"La iglesia de las dos torres, donde predicó Zwinglio y empezó la Reforma suiza. Se puede subir a una de las torres.",q:"Grossmunster Zurich"},
  {cat:"sight",nm:"Fraumünster",m:["cultural", "romantico"],kind:"iglesia",d:"La iglesia del campanario verde con las cinco vidrieras de colores de Marc Chagall en el coro. Entrada de pago.",q:"Fraumunster Chagall windows"},
  {cat:"sight",nm:"Lindenhof",m:["relax", "foto", "romantico"],kind:"mirador",d:"Una plaza con tilos en lo alto de una colina del casco antiguo, sobre el antiguo fuerte romano: vista del Limmat y de las torres.",q:"Lindenhof Zurich"},
  {cat:"sight",nm:"Kunsthaus Zürich",m:["cultural"],kind:"museo",d:"Uno de los grandes museos de arte de Suiza: Giacometti, Munch, los impresionistas y la colección Bührle. Cierra los lunes.",q:"Kunsthaus Zurich"},
  {cat:"sight",nm:"Museo Nacional Suizo",m:["cultural"],kind:"museo",d:"La historia de Suiza en un castillo de cuento junto a la estación central. Cierra los lunes.",q:"Swiss National Museum Zurich"},
  {cat:"sight",nm:"Bahnhofstrasse",m:["compras"],kind:"barrio",d:"La calle de las joyerías, los relojes y los bancos, de la estación al lago.",q:"Bahnhofstrasse Zurich"},
  {cat:"sight",nm:"Lago de Zúrich y Bürkliplatz",m:["relax", "romantico", "foto"],kind:"crucero",d:"El paseo junto al lago desde la Bürkliplatz, de donde salen los barcos de línea que lo recorren. En días claros se ven los Alpes.",q:"Lake Zurich"},
  {cat:"sight",nm:"Uetliberg",m:["aventura", "foto", "relax"],kind:"mirador",d:"La montaña de Zúrich, a 20 minutos en el tren S10 desde la estación central: torre-mirador sobre la ciudad, el lago y los Alpes.",q:"Uetliberg view"},
  {cat:"sight",nm:"Zürich West e Im Viadukt",m:["compras", "fiesta", "gastro"],kind:"barrio",d:"El antiguo barrio industrial: tiendas y un mercado cubierto bajo los arcos de un viaducto del tren, y la torre de contenedores de Freitag.",q:"Im Viadukt Zurich"},
  {cat:"sight",nm:"Excursión a las cataratas del Rin",m:["aventura", "foto"],d:"La cascada más caudalosa de Europa, en Neuhausen, a unos 45 minutos en tren: barcas hasta la roca del centro.",q:"Rhine Falls"},
  {cat:"comida",nm:"Zeughauskeller",m:["gastro", "cultural"],d:"Cervecería en un arsenal del siglo XV junto a la Paradeplatz: salchichas, Zürcher Geschnetzeltes (ternera en salsa con rösti) y cerveza. Abre todos los días.",q:"Zurcher Geschnetzeltes rosti"},
  {cat:"comida",nm:"Haus Hiltl",m:["gastro"],d:"El restaurante vegetariano más antiguo del mundo (1898): bufé enorme que se paga al peso y carta.",q:"vegetarian buffet"},
  {cat:"cena",nm:"Kronenhalle",m:["gastro", "romantico", "cultural"],lux:true,d:"El restaurante clásico de Zúrich, con cuadros de Chagall, Miró y Picasso en las paredes. Reserva.",q:"Kronenhalle restaurant"},
  {cat:"atardecer",nm:"Paseo del lago (Utoquai)",m:["romantico", "relax"],kind:"mirador",d:"La orilla este del lago al atardecer, con los cisnes y la luz sobre la otra orilla.",q:"Lake Zurich sunset"},
  {cat:"disco",nm:"Hive",m:["fiesta"],d:"Club de electrónica en Zürich West, uno de los más veteranos de la ciudad, con terraza. Abre de jueves a domingo según la agenda.",q:"Zurich techno club"}
];
DB.ginebra=[
  {cat:"sight",nm:"Jet d'Eau",m:["foto", "romantico"],kind:"monumento",d:"El chorro de agua de 140 metros sobre el lago. Se apaga con viento fuerte (bise), con heladas y por mantenimiento.",q:"Jet d'Eau Geneva"},
  {cat:"sight",nm:"Catedral de San Pedro de Ginebra",m:["cultural", "foto"],kind:"iglesia",d:"La catedral donde predicaba Calvino, con las torres a las que se sube para ver el lago y la ciudad vieja; debajo, el yacimiento arqueológico.",q:"St Pierre Cathedral Geneva"},
  {cat:"sight",nm:"Ciudad Vieja de Ginebra",m:["cultural", "foto", "compras"],kind:"barrio",d:"Las calles empedradas en lo alto de la colina: la Place du Bourg-de-Four, el Ayuntamiento con su rampa y anticuarios.",q:"Geneva old town"},
  {cat:"sight",nm:"Muro de la Reforma",m:["cultural", "foto"],kind:"monumento",d:"El gran monumento a Calvino y los reformadores en el Parque de los Bastiones, junto a la universidad.",q:"Reformation Wall Geneva"},
  {cat:"sight",nm:"Jardín Inglés y Reloj de Flores",m:["relax", "foto"],kind:"parque",d:"El reloj hecho de flores junto al lago, símbolo de la relojería ginebrina, con vista al Jet d'Eau.",q:"Flower clock Geneva"},
  {cat:"sight",nm:"Palacio de las Naciones",m:["cultural"],kind:"palacio",d:"La sede europea de la ONU: visita guiada de una hora (salas de Asambleas y de los Derechos Humanos, con la cúpula de Barceló). Reserva online; las fechas salen el día 20 del mes anterior y vuelan. Pasaporte o DNI obligatorio.",q:"Palais des Nations"},
  {cat:"sight",nm:"Museo de la Cruz Roja",m:["cultural"],kind:"museo",d:"La historia de la ayuda humanitaria contada en tres salas impactantes, frente a la ONU. Cierra los lunes; en 2026 se renueva la exposición por partes.",q:"Red Cross Museum"},
  {cat:"sight",nm:"Museo Patek Philippe",m:["cultural", "compras"],kind:"museo",d:"Cinco siglos de relojes, autómatas y esmaltes de Ginebra en un edificio de Plainpalais. Cierra los lunes.",q:"Patek Philippe Museum"},
  {cat:"sight",nm:"CERN Science Gateway",m:["cultural", "aventura"],kind:"museo",d:"El centro de visitantes del CERN, el laboratorio del acelerador de partículas: exposiciones y talleres gratis. Cierra los lunes; tranvía 18 desde el centro.",q:"CERN Science Gateway"},
  {cat:"sight",nm:"Bains des Pâquis",m:["relax", "gastro"],kind:"termas",d:"Los baños públicos en un espigón del lago: baño en verano y sauna y hammam en invierno, con su buvette famosa por la fondue en temporada fría.",q:"Bains des Paquis"},
  {cat:"sight",nm:"Carouge",m:["compras", "relax", "gastro"],kind:"barrio",d:"La «Niza de Ginebra»: un pueblo de estilo sardo del siglo XVIII con plazas, artesanos y cafés, a 10 minutos en tranvía.",q:"Carouge Geneva"},
  {cat:"sight",nm:"Excursión a Lausana y Montreux",m:["foto", "relax", "romantico"],d:"En tren por la orilla del lago Lemán: la catedral de Lausana y el castillo de Chillon, sobre el agua, junto a Montreux.",q:"Chillon Castle"},
  {cat:"comida",nm:"Café du Soleil",m:["gastro"],d:"El bistró del pueblo de Petit-Saconnex, conocido por su fondue de queso.",q:"cheese fondue"},
  {cat:"cena",nm:"Brasserie des Halles de l'Île",m:["gastro", "romantico"],d:"En el antiguo mercado sobre una isla del Ródano, con terraza encima del agua.",q:"Geneva brasserie Rhone"},
  {cat:"atardecer",nm:"Bains des Pâquis al atardecer",m:["romantico", "relax"],kind:"mirador",d:"El final del espigón de los Bains, frente al Jet d'Eau y la ciudad vieja: la gente se sienta en las rocas a ver caer el sol.",q:"Geneva lake sunset"}
];
DB.lucerna=[
  {cat:"sight",nm:"Puente de la Capilla (Kapellbrücke)",m:["foto", "romantico", "cultural"],kind:"puente",d:"El puente cubierto de madera del siglo XIV sobre el río Reuss, con pinturas en el techo y la torre del Agua. Se cruza a cualquier hora.",q:"Kapellbrucke Lucerne"},
  {cat:"sight",nm:"Monumento al León",m:["cultural", "foto"],kind:"monumento",d:"El león moribundo esculpido en la roca, en memoria de los guardias suizos caídos en París en 1792. Gratis.",q:"Lion Monument Lucerne"},
  {cat:"sight",nm:"Murallas de Musegg",m:["foto", "aventura"],kind:"mirador",d:"Las murallas medievales con nueve torres sobre la ciudad: se recorren gratis y se sube a varias torres. Del 1 de abril al 1 de noviembre, de 8:00 a 19:00; en invierno, cerradas.",q:"Musegg Wall"},
  {cat:"sight",nm:"Casco antiguo de Lucerna",m:["foto", "compras"],kind:"barrio",d:"Plazas con fachadas pintadas (Weinmarkt, Hirschenplatz) y el puente de Spreuer, con su danza de la muerte pintada.",q:"Lucerne old town Weinmarkt"},
  {cat:"sight",nm:"Museo Suizo del Transporte",m:["aventura", "cultural"],kind:"museo",d:"Trenes, barcos, aviones y un planetario a orillas del lago. Ideal con niños.",q:"Swiss Museum of Transport"},
  {cat:"sight",nm:"Colección Rosengart",m:["cultural"],kind:"museo",d:"Picasso y Paul Klee en una colección privada junto a la estación.",q:"Rosengart Collection"},
  {cat:"sight",nm:"Iglesia de los Jesuitas de Lucerna",m:["cultural", "foto"],kind:"iglesia",d:"La primera gran iglesia barroca de Suiza, blanca y rosa, sobre el río.",q:"Jesuit Church Lucerne"},
  {cat:"sight",nm:"Barco por el lago de los Cuatro Cantones",m:["relax", "romantico", "foto"],kind:"crucero",d:"Los barcos de línea (algunos de vapor) recorren el lago entre montañas desde el muelle de la estación.",q:"Lake Lucerne steamer"},
  {cat:"sight",nm:"Excursión al monte Pilatus",m:["aventura", "foto"],d:"La montaña de Lucerna: el tren cremallera más empinado del mundo desde Alpnachstad (de mediados de mayo a noviembre; las fechas de 2027 aún no están publicadas) y, el resto del año, teleférico desde Kriens (salvo semanas de mantenimiento en otoño).",q:"Mount Pilatus"},
  {cat:"sight",nm:"Excursión al Rigi",m:["aventura", "foto", "relax"],d:"La «reina de las montañas»: barco hasta Vitznau y tren cremallera hasta Rigi Kulm, con vistas al lago y los Alpes.",q:"Rigi Kulm"},
  {cat:"comida",nm:"Wirtshaus Galliker",m:["gastro", "cultural"],d:"Taberna lucernesa de toda la vida: la Luzerner Chügelipastete (volován de ternera en salsa) y rösti.",q:"Swiss pastry vol au vent"},
  {cat:"cena",nm:"Old Swiss House",m:["gastro", "romantico"],lux:true,d:"Casa con entramado de madera junto al Monumento al León: el escalope vienés se prepara en la mesa.",q:"Wiener Schnitzel"},
  {cat:"atardecer",nm:"Paseo del lago de Lucerna (Nationalquai)",m:["romantico", "relax"],kind:"mirador",d:"El paseo con castaños junto al lago, con el Pilatus recortado al fondo al caer el sol.",q:"Lucerne promenade sunset"}
];
Object.assign(COORDS,{"Confiserie Sprüngli (Paradeplatz)":[47.36948,8.53914],"Altstadt y Niederdorf":[47.37513,8.54385],"Grossmünster":[47.37012,8.54391],"Fraumünster":[47.36972,8.5412],"Lindenhof":[47.37292,8.54018],"Kunsthaus Zürich":[47.37022,8.54798],"Museo Nacional Suizo":[47.37924,8.5407],"Bahnhofstrasse":[47.37196,8.53835],"Lago de Zúrich y Bürkliplatz":[47.36638,8.54119],"Uetliberg":[47.34986,8.49071],"Zürich West e Im Viadukt":[47.38774,8.52639],"Excursión a las cataratas del Rin":[47.67836,8.61487],"Zeughauskeller":[47.37037,8.53992],"Haus Hiltl":[47.3733,8.53675],"Kronenhalle":[47.36755,8.54572],"Paseo del lago (Utoquai)":[47.36212,8.54748],"Hive":[47.38487,8.52024],"Jet d'Eau":[46.20738,6.15589],"Catedral de San Pedro de Ginebra":[46.20109,6.1485],"Ciudad Vieja de Ginebra":[46.20032,6.14914],"Muro de la Reforma":[46.20015,6.14591],"Jardín Inglés y Reloj de Flores":[46.20418,6.15098],"Palacio de las Naciones":[46.22571,6.14081],"Museo de la Cruz Roja":[46.2274,6.13679],"Museo Patek Philippe":[46.1984,6.13827],"CERN Science Gateway":[46.23367,6.05664],"Bains des Pâquis":[46.2101,6.1537],"Carouge":[46.18412,6.14082],"Excursión a Lausana y Montreux":[46.41424,6.9276],"Café du Soleil":[46.22324,6.12767],"Brasserie des Halles de l'Île":[46.20475,6.14089],"Bains des Pâquis al atardecer":[46.21,6.15693],"Puente de la Capilla (Kapellbrücke)":[47.05183,8.30771],"Monumento al León":[47.05844,8.31087],"Murallas de Musegg":[47.05514,8.30719],"Casco antiguo de Lucerna":[47.05201,8.30482],"Museo Suizo del Transporte":[47.05275,8.33664],"Colección Rosengart":[47.04968,8.30732],"Iglesia de los Jesuitas de Lucerna":[47.05044,8.30515],"Barco por el lago de los Cuatro Cantones":[47.05134,8.31012],"Excursión al monte Pilatus":[46.97926,8.25564],"Excursión al Rigi":[47.05519,8.48518],"Wirtshaus Galliker":[47.05096,8.3008],"Old Swiss House":[47.05733,8.31118],"Paseo del lago de Lucerna (Nationalquai)":[47.05442,8.31244]});
Object.assign(KEYCC,{zurich:"CH",ginebra:"CH",lucerna:"CH"});
Object.assign(FARES,{zurich:"billete ZVV (tranvía, bus, tren y barcos del lago), en máquina o app",ginebra:"billete TPG (tranvía, bus y Mouettes del lago); muchos hoteles dan la Geneva Transport Card gratis",lucerna:"billete Passepartout de bus, en máquina o app"});
Object.assign(CURR,{zurich:{sym:"CHF",rate:.94,step:1,mult:1.7},ginebra:{sym:"CHF",rate:.94,step:1,mult:1.7},lucerna:{sym:"CHF",rate:.94,step:1,mult:1.6}});
Object.assign(ALIAS,{zurich:"zurich",zuerich:"zurich",ginebra:"ginebra",geneve:"ginebra",geneva:"ginebra",genf:"ginebra",lucerna:"lucerna",luzern:"lucerna",lucerne:"lucerna"});
Object.assign(AUXQ,{zurich:"Zürich",ginebra:"Geneva",lucerna:"Lucerne"});
if(!DESTINOS.some(d=>d.n==="Zúrich"))DESTINOS.push({n:"Zúrich",c:"Suiza",fl:"🇨🇭",key:"zurich"});
if(!DESTINOS.some(d=>d.n==="Ginebra"))DESTINOS.push({n:"Ginebra",c:"Suiza",fl:"🇨🇭",key:"ginebra"});
if(!DESTINOS.some(d=>d.n==="Lucerna"))DESTINOS.push({n:"Lucerna",c:"Suiza",fl:"🇨🇭",key:"lucerna"});
Object.assign(TRANSIT,{
  zurich:"El casco antiguo y el lago se hacen andando; para lo demás, tranvía. El mismo billete ZVV vale para tranvía, bus, tren de cercanías (al Uetliberg, S10) y los barcos del lago.",
  ginebra:"El centro, la ciudad vieja y el lago se recorren andando. Tranvía y bus TPG; las «Mouettes» amarillas cruzan el lago con el mismo billete. Al CERN, tranvía 18. Si duermes en hotel, pide la Geneva Transport Card: transporte gratis.",
  lucerna:"Todo el centro se hace andando en 15 minutos. Los barcos del lago salen frente a la estación. Al Pilatus: barco o tren a Alpnachstad y cremallera (de mayo a noviembre), o bus a Kriens y teleférico.",
});
SEASON.push([/murallas de musegg/i,[4,5,6,7,8,9,10],"del 1 de abril al 1 de noviembre (en invierno, cerradas)"]);
CLOSED.push([/^kunsthaus z[uü]rich$/i,1,"los lunes"],[/museo nacional suizo/i,1,"los lunes"],[/museo de la cruz roja/i,1,"los lunes"],[/museo patek philippe/i,1,"los lunes"],[/cern science gateway/i,1,"los lunes"]);
HOURS.unshift([/murallas de musegg/i,"08:00","19:00"],[/cern science gateway/i,"09:00","17:00"],[/museo de la cruz roja/i,"10:00","17:00"],[/museo patek philippe/i,"14:00","18:00"],[/zeughauskeller/i,"11:30","23:00"]);
BOOK.push([/palacio de las naciones/i,"en cuanto salgan las fechas (el día 20 del mes anterior)","Visitas guiadas con cupo; lleva pasaporte o DNI y llega 30 minutos antes por el control."],[/cern science gateway/i,"unos días","Gratis, pero con registro previo."],[/^kronenhalle$/i,"unos días",""],[/old swiss house/i,"unos días",""]);
DURX.push([/^kunsthaus z[uü]rich$/i,150],[/museo nacional suizo/i,120],[/^uetliberg$/i,180],[/palacio de las naciones/i,120],[/cern science gateway/i,150],[/bains des p[aâ]quis$/i,120],[/museo suizo del transporte/i,240],[/murallas de musegg/i,60],[/barco por el lago de los cuatro/i,90]);
HILLHOW.push([/^uetliberg$/i,"Tren S10 desde la estación central hasta Uetliberg (20 minutos) y 10 minutos de cuesta hasta la torre."],[/^lindenhof$/i,"Cuesta corta desde la Rennweg o la orilla del Limmat."],
  [/murallas de musegg/i,"Cuesta corta desde el casco antiguo (por la Museggstrasse); a las torres se sube por escaleras de madera."]);
CLUBN.push([/^hive$/i,[4,5,6,0],"de jueves a domingo según la agenda"]);
Object.assign(VENUEX,{
  "Palacio de las Naciones":{busy:"Reserva en cuanto salgan las fechas (el día 20 del mes anterior): los grupos se llenan en horas.",bring:"Pasaporte o DNI y equipaje pequeño (hay control de seguridad).",price:"22 CHF",tip:"Fuera, en la Place des Nations, está la «Silla rota», el monumento contra las minas."},
  "Puente de la Capilla (Kapellbrücke)":{busy:"A primera hora de la mañana o de noche, iluminado: de día pasan grupos sin parar.",bring:"Nada: es gratis y está siempre abierto.",price:"Gratis",tip:"Muchas pinturas del techo se perdieron en el incendio de 1993: fíjate en las que están quemadas."},
});
Object.assign(INFO_MAS.best,{zurich:["May – Sep","16° – 25°"],ginebra:["May – Sep","17° – 27°"],lucerna:["May – Oct","15° – 24°"]});
Object.assign(INFO_MAS.country,{"Suiza":["Alemán, francés o italiano según la zona (inglés muy extendido)","Tipo J (vale el C) · 230V: lleva adaptador"]});
Object.assign(INFO_MAS.cur,{zurich:"Franco suizo (CHF)",ginebra:"Franco suizo (CHF)",lucerna:"Franco suizo (CHF)"});
Object.assign(GUIDE_REV,{zurich:"nov. 2026",ginebra:"nov. 2026",lucerna:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Hamburgo y Colonia — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.hamburgo=[
  {cat:"desayuno",nm:"Café Paris",m:["gastro", "romantico"],d:"Brasserie francesa junto al Ayuntamiento, en una antigua carnicería con techo de azulejos: desayuno y café con croissant.",q:"Hamburg cafe tiles"},
  {cat:"sight",nm:"Plaza de la Elbphilharmonie",m:["foto", "cultural"],kind:"mirador",d:"El mirador a 37 metros que rodea el edificio entre el ladrillo y el cristal: el puerto, las grúas y el río. Gratis, abre todos los días (en la entrada dan un ticket con hora).",q:"Elbphilharmonie Plaza"},
  {cat:"sight",nm:"Speicherstadt y barrio de Kontorhäuser",m:["foto", "cultural"],kind:"barrio",d:"Los almacenes de ladrillo sobre canales y, enfrente, el Chilehaus con forma de proa: Patrimonio de la Humanidad. Al anochecer se iluminan.",q:"Speicherstadt Hamburg"},
  {cat:"sight",nm:"Miniatur Wunderland",m:["aventura", "cultural"],kind:"museo",d:"La mayor maqueta de trenes del mundo, con aeropuerto que funciona, en la Speicherstadt. Abre todos los días; compra la entrada con hora en su web.",q:"Miniatur Wunderland"},
  {cat:"sight",nm:"Hamburger Kunsthalle",m:["cultural"],kind:"museo",d:"De los maestros antiguos a Caspar David Friedrich (el «Caminante sobre el mar de nubes») y arte contemporáneo. Cierra los lunes.",q:"Hamburger Kunsthalle"},
  {cat:"sight",nm:"Mercado del pescado de Hamburgo",m:["gastro", "fiesta", "foto"],kind:"mercado",d:"Solo los domingos, al amanecer: vendedores a voz en grito, bocadillos de pescado y banda en vivo en la vieja lonja. De 5:00 a 9:30 (de mediados de noviembre a mediados de marzo, desde las 7:00).",q:"Hamburg Fischmarkt"},
  {cat:"sight",nm:"Ferry 62 por el puerto",m:["foto", "relax"],kind:"crucero",d:"El ferry de línea HADAG 62 desde Landungsbrücken hasta Finkenwerder: un crucero por el puerto con el billete normal de transporte.",q:"Hamburg harbour ferry"},
  {cat:"sight",nm:"Túnel viejo del Elba",m:["aventura", "cultural"],kind:"monumento",d:"El túnel de 1911 bajo el río, con ascensores para coches y paredes de azulejos; al otro lado, la mejor vista de Landungsbrücken.",q:"St Pauli Elbtunnel"},
  {cat:"sight",nm:"Iglesia de San Miguel (Michel)",m:["cultural", "foto"],kind:"iglesia",d:"La iglesia barroca blanca de Hamburgo: sube a la torre (también en ascensor) para ver el puerto.",q:"St Michaelis Hamburg"},
  {cat:"sight",nm:"Ayuntamiento de Hamburgo",m:["cultural", "foto"],kind:"palacio",d:"El ayuntamiento neorrenacentista de 647 salas, con visitas guiadas, y la plaza junto a las arcadas del Alster.",q:"Hamburg Rathaus"},
  {cat:"sight",nm:"Lago Alster",m:["relax", "romantico"],kind:"parque",d:"El lago en pleno centro: paseo por el Jungfernstieg, barcos de vela y la vuelta al Außenalster en bici o a pie.",q:"Alster lake Hamburg"},
  {cat:"sight",nm:"Planten un Blomen",m:["relax"],kind:"parque",d:"El gran parque del centro, con jardín japonés y, en verano, fuentes de agua y luz por la noche.",q:"Planten un Blomen"},
  {cat:"sight",nm:"St. Pauli y la Reeperbahn",m:["fiesta", "cultural"],kind:"barrio",d:"El barrio del puerto, de los Beatles (Beatles-Platz) y la noche, con bares, clubs y teatros musicales.",q:"Reeperbahn Hamburg"},
  {cat:"sight",nm:"Excursión a Lübeck",m:["cultural", "foto"],d:"La reina de la Hansa, a 45 minutos en tren: la puerta de Holsten, iglesias de ladrillo y el mazapán de Niederegger. Patrimonio de la Humanidad.",q:"Lubeck Holstentor"},
  {cat:"comida",nm:"Brücke 10",m:["gastro"],d:"El puesto de bocadillos de pescado (Fischbrötchen) del muelle de Landungsbrücken: arenque, gambas o salmón, mirando al puerto.",q:"Fischbrotchen"},
  {cat:"cena",nm:"Old Commercial Room",m:["gastro", "cultural"],d:"Casa de cocina del norte junto al Michel: el plato es el Labskaus, el guiso de los marineros, con huevo frito y arenque.",q:"Labskaus"},
  {cat:"cena",nm:"Bullerei",m:["gastro", "fiesta"],d:"El restaurante de Tim Mälzer en un antiguo matadero del barrio de Schanze: carne, pasta y ambiente.",q:"Hamburg restaurant Schanze"},
  {cat:"atardecer",nm:"Mirador de Dockland",m:["foto", "romantico"],kind:"mirador",d:"El edificio de oficinas en forma de proa sobre el Elba: se suben sus escaleras exteriores, gratis, para ver el sol ponerse sobre el puerto.",q:"Dockland Hamburg sunset"},
  {cat:"copas",nm:"Clouds – Heaven's Bar",m:["fiesta", "romantico"],d:"Bar en lo alto de las Tanzende Türme, al principio de la Reeperbahn, con vista del puerto y la ciudad.",q:"rooftop bar Hamburg"},
  {cat:"disco",nm:"Uebel & Gefährlich",m:["fiesta"],d:"Club en un búnker antiaéreo de la Segunda Guerra Mundial, en el piso 4: electrónica y conciertos. Mira la agenda.",q:"bunker club Hamburg"}
];
DB.colonia=[
  {cat:"desayuno",nm:"Café Reichard",m:["gastro", "romantico"],d:"El café clásico frente a la catedral, con terraza y tartas: desayuno con el Dom delante.",q:"Cologne cafe cathedral"},
  {cat:"sight",nm:"Catedral de Colonia",m:["cultural", "foto"],kind:"iglesia",d:"La catedral gótica más grande del norte de Europa, Patrimonio de la Humanidad, con el relicario de los Reyes Magos. Se puede subir a la torre sur: más de 500 escalones.",q:"Cologne Cathedral"},
  {cat:"sight",nm:"Museo Ludwig",m:["cultural"],kind:"museo",d:"Arte del siglo XX junto a la catedral: Picasso, pop art (Warhol, Lichtenstein) y vanguardia rusa. Cierra los lunes.",q:"Museum Ludwig"},
  {cat:"sight",nm:"Museo Wallraf-Richartz",m:["cultural"],kind:"museo",d:"Pintura de la Edad Media al impresionismo, con la escuela de Colonia y Rembrandt. Confirma el día de cierre en su web.",q:"Wallraf-Richartz Museum"},
  {cat:"sight",nm:"Museo del Chocolate de Colonia",m:["gastro", "aventura"],kind:"museo",d:"En un barco-edificio sobre el Rin: la historia del cacao, una pequeña fábrica y la fuente de chocolate.",q:"Chocolate Museum Cologne"},
  {cat:"sight",nm:"Puente Hohenzollern",m:["foto", "romantico"],kind:"puente",d:"El puente del tren con miles de candados de enamorados, con la catedral al fondo.",q:"Hohenzollern Bridge locks"},
  {cat:"sight",nm:"Casco antiguo y orilla del Rin",m:["foto", "gastro", "relax"],kind:"barrio",d:"Las casas de colores del Fischmarkt, la iglesia románica de Groß St. Martin y el paseo junto al río.",q:"Cologne old town Rhine"},
  {cat:"sight",nm:"Mercados de Navidad de Colonia",m:["romantico", "gastro", "compras"],kind:"plaza",d:"Varios mercados: el del Dom, el de los ángeles en Neumarkt y el de la Altstadt. En 2026, del 16 de noviembre al 23 de diciembre (el de la Altstadt sigue hasta enero).",q:"Cologne Christmas market"},
  {cat:"sight",nm:"Rheinpark",m:["relax"],kind:"parque",d:"El gran parque de la orilla derecha, con vistas a la catedral y el teleférico que cruza el Rin.",q:"Rheinpark Cologne"},
  {cat:"sight",nm:"Excursión a Aquisgrán",m:["cultural"],d:"La catedral de Carlomagno (la primera de Alemania en la lista de Patrimonio de la Humanidad) y su trono, a una hora en tren.",q:"Aachen Cathedral"},
  {cat:"sight",nm:"Excursión a Bonn",m:["cultural", "relax"],d:"La antigua capital, a media hora en tren: la casa natal de Beethoven y el paseo por el Rin.",q:"Beethoven House Bonn"},
  {cat:"comida",nm:"Früh am Dom",m:["gastro", "cultural"],d:"La cervecería clásica junto al Dom: los camareros (Köbes) te cambian el vaso de Kölsch sin preguntar hasta que pones el posavasos encima. Salchichas y codillo.",q:"Kolsch beer"},
  {cat:"comida",nm:"Brauerei zur Malzmühle",m:["gastro"],d:"Pequeña cervecería del Heumarkt con su propia Kölsch (Mühlen) y cocina renana: pide «Himmel un Ääd» (puré con manzana y morcilla).",q:"German brewery food"},
  {cat:"cena",nm:"Brauerei Päffgen",m:["gastro", "fiesta"],d:"Cervecería de la Friesenstraße que todavía hace su Kölsch en la casa: mesas largas y patio en verano.",q:"Cologne brewhouse"},
  {cat:"atardecer",nm:"Mirador del KölnTriangle",m:["foto", "romantico"],kind:"mirador",d:"La plataforma del piso 29 de la torre de Deutz, al otro lado del Rin: la catedral y el puente Hohenzollern frente a ti al caer el sol. De pago.",q:"Cologne skyline view"},
  {cat:"copas",nm:"Barrio Belga",m:["fiesta", "compras"],kind:"barrio",d:"El barrio de calles con nombres de ciudades belgas, lleno de bares, tiendas pequeñas y terrazas en la Brüsseler Platz.",q:"Belgisches Viertel Cologne"},
  {cat:"disco",nm:"Bootshaus",m:["fiesta"],d:"Uno de los grandes clubs de electrónica de Europa, en el puerto de Mülheim. Viernes y sábados por la noche; mayores de 18.",q:"EDM club"}
];
Object.assign(COORDS,{"Café Paris":[53.54989,9.99435],"Plaza de la Elbphilharmonie":[53.54129,9.98421],"Speicherstadt y barrio de Kontorhäuser":[53.54827,10.00191],"Miniatur Wunderland":[53.54382,9.98894],"Hamburger Kunsthalle":[53.55529,10.003],"Mercado del pescado de Hamburgo":[53.54481,9.95168],"Ferry 62 por el puerto":[53.54623,9.97114],"Túnel viejo del Elba":[53.54587,9.9666],"Iglesia de San Miguel (Michel)":[53.54843,9.97889],"Ayuntamiento de Hamburgo":[53.54991,9.99365],"Lago Alster":[53.5521,9.9934],"Planten un Blomen":[53.56196,9.98133],"St. Pauli y la Reeperbahn":[53.54991,9.95733],"Excursión a Lübeck":[53.86627,10.67968],"Brücke 10":[53.54543,9.96365],"Old Commercial Room":[53.54818,9.97791],"Bullerei":[53.56313,9.96615],"Mirador de Dockland":[53.543,9.9355],"Clouds – Heaven's Bar":[53.54945,9.968],"Uebel & Gefährlich":[53.55655,9.97042],"Café Reichard":[50.941,6.95587],"Catedral de Colonia":[50.9413,6.95814],"Museo Ludwig":[50.94083,6.96002],"Museo Wallraf-Richartz":[50.93741,6.95844],"Museo del Chocolate de Colonia":[50.93198,6.96444],"Puente Hohenzollern":[50.94156,6.96571],"Casco antiguo y orilla del Rin":[50.93858,6.96162],"Mercados de Navidad de Colonia":[50.94044,6.9582],"Rheinpark":[50.94947,6.97645],"Excursión a Aquisgrán":[50.77476,6.08399],"Excursión a Bonn":[50.7369,7.10128],"Früh am Dom":[50.93977,6.95696],"Brauerei zur Malzmühle":[50.93461,6.96053],"Brauerei Päffgen":[50.94074,6.94179],"Mirador del KölnTriangle":[50.94038,6.97184],"Barrio Belga":[50.93855,6.93421],"Bootshaus":[50.9517,6.98195]});
Object.assign(KEYCC,{hamburgo:"DE",colonia:"DE"});
Object.assign(FARES,{hamburgo:"billete HVV (metro, tren, bus y ferris del puerto), en máquina o app",colonia:"billete KVB (tranvía y bus), en máquina o app"});
Object.assign(CURR,{hamburgo:{eur:1,mult:1.05},colonia:{eur:1,mult:1}});
Object.assign(ALIAS,{hamburgo:"hamburgo",hamburg:"hamburgo",colonia:"colonia",koln:"colonia",koeln:"colonia",cologne:"colonia"});
Object.assign(AUXQ,{hamburgo:"Hamburg",colonia:"Cologne"});
if(!DESTINOS.some(d=>d.n==="Hamburgo"))DESTINOS.push({n:"Hamburgo",c:"Alemania",fl:"🇩🇪",key:"hamburgo"});
if(!DESTINOS.some(d=>d.n==="Colonia"))DESTINOS.push({n:"Colonia",c:"Alemania",fl:"🇩🇪",key:"colonia"});
Object.assign(TRANSIT,{
  hamburgo:"Metro (U-Bahn), tren de cercanías (S-Bahn), bus y ferris del puerto van con el mismo billete HVV. El centro, la Speicherstadt y la HafenCity se hacen andando; a St. Pauli y Landungsbrücken, U3 o S-Bahn.",
  colonia:"El centro (catedral, Altstadt, museos) se hace andando desde la estación central, que está al lado del Dom. Tranvía y bus KVB para lo demás; a Deutz y el KölnTriangle, cruzando el puente Hohenzollern a pie (10 minutos).",
});
SEASON.push([/mercados de navidad de colonia/i,[12],"en diciembre (en 2026, del 16 de noviembre al 23 de diciembre)",[["11-16","12-23"]]]);
CLOSED.push([/hamburger kunsthalle/i,1,"los lunes"],[/mercado del pescado de hamburgo/i,[1,2,3,4,5,6],"de lunes a sábado (solo abre los domingos)"],[/^museo ludwig$/i,1,"los lunes"]);
HOURS.unshift([/mercado del pescado de hamburgo/i,"05:00","09:30","09:30"],[/hamburger kunsthalle/i,"10:00","18:00"],[/^museo ludwig$/i,"10:00","18:00"]);
BOOK.push([/miniatur wunderland/i,"unos días","Entrada con hora en su web: sin ella, cola o no entras."],[/plaza de la elbphilharmonie/i,"opcional","El ticket es gratis en la entrada; online se reserva con hora por un pequeño cargo."]);
DURX.push([/miniatur wunderland/i,180],[/plaza de la elbphilharmonie/i,45],[/hamburger kunsthalle/i,120],[/mercado del pescado de hamburgo/i,90],[/ferry 62/i,90],[/^catedral de colonia$/i,90],[/^museo ludwig$/i,120],[/mercados de navidad de colonia/i,90]);
HILLHOW.push([/^catedral de colonia$/i,"La torre sur se sube a pie: más de 500 escalones de caracol, sin ascensor."]);
CLUBN.push([/^bootshaus$/i,[5,6],"viernes y sábados (según el programa)"]);
Object.assign(VENUEX,{
  "Miniatur Wunderland":{busy:"A primera hora o a última; los fines de semana y en vacaciones, con entrada comprada.",bring:"La entrada con hora en el móvil.",price:"Entrada de pago",tip:"Cada 15 minutos se hace de noche en la maqueta: espera a ver cómo se encienden las luces."},
  "Catedral de Colonia":{busy:"Temprano: a mediodía se llena de grupos. Durante las misas se restringe la visita.",bring:"Piernas para la torre.",price:"Gratis (la torre y el tesoro, de pago)",tip:"Busca detrás del altar el relicario dorado de los Reyes Magos."},
});
Object.assign(INFO_MAS.best,{hamburgo:["May – Sep","15° – 23°"],colonia:["May – Sep · Adviento","15° – 25°"]});
Object.assign(GUIDE_REV,{hamburgo:"nov. 2026",colonia:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Tallin, Riga y Vilna — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.tallin=[
  {cat:"desayuno",nm:"Maiasmokk",m:["gastro", "cultural"],d:"El café más antiguo de Estonia, en la calle Pikk: pasteles, café y la tienda de figuras de mazapán pintadas a mano.",q:"Tallinn marzipan cafe"},
  {cat:"sight",nm:"Plaza del Ayuntamiento de Tallin",m:["foto", "cultural"],kind:"plaza",d:"El corazón de la Ciudad Vieja (Patrimonio de la Humanidad), con el ayuntamiento gótico y la farmacia que funciona desde la Edad Media. En invierno, mercado de Navidad.",q:"Tallinn Town Hall Square"},
  {cat:"sight",nm:"Toompea",m:["cultural", "foto"],kind:"barrio",d:"La colina alta de la Ciudad Vieja: el castillo (Parlamento), la catedral luterana y los miradores sobre los tejados rojos y el mar.",q:"Toompea Tallinn"},
  {cat:"sight",nm:"Catedral de Alejandro Nevski",m:["cultural", "foto"],kind:"iglesia",d:"La catedral ortodoxa de cúpulas negras en lo alto de Toompea, frente al Parlamento.",q:"Alexander Nevsky Cathedral Tallinn"},
  {cat:"sight",nm:"Torre de San Olaf",m:["foto", "aventura"],kind:"mirador",d:"La torre de la iglesia que fue la más alta del mundo: escalera estrecha hasta el mirador. Del 1 de abril al 31 de octubre.",q:"St Olaf's Church tower view"},
  {cat:"sight",nm:"Palacio y parque de Kadriorg",m:["cultural", "relax", "romantico"],kind:"palacio",d:"El palacio barroco que Pedro el Grande hizo para Catalina, con jardines; dentro, el museo de arte extranjero, que cierra los lunes.",q:"Kadriorg Palace"},
  {cat:"sight",nm:"KUMU",m:["cultural"],kind:"museo",d:"El museo de arte de Estonia, en un edificio moderno junto al parque de Kadriorg. Cierra los lunes.",q:"Kumu Art Museum"},
  {cat:"sight",nm:"Puerto de los Hidroaviones",m:["cultural", "aventura"],kind:"museo",d:"El museo marítimo en unos hangares de hormigón de 1917: un submarino que se visita por dentro, barcos y hidroaviones. De octubre a abril cierra los lunes.",q:"Seaplane Harbour Tallinn"},
  {cat:"sight",nm:"Telliskivi y Kalamaja",m:["compras", "gastro", "foto"],kind:"barrio",d:"Antiguas fábricas convertidas en barrio creativo (tiendas, murales, cafés) y, al lado, las casas de madera de Kalamaja.",q:"Telliskivi Creative City"},
  {cat:"sight",nm:"Excursión a Helsinki",m:["cultural", "foto"],d:"En ferry, unas dos horas por el golfo de Finlandia: la catedral blanca, la plaza del Senado y el mercado del puerto.",q:"Helsinki Cathedral"},
  {cat:"sight",nm:"Excursión al parque nacional de Lahemaa",m:["aventura", "relax"],d:"Bosques, turberas con pasarelas, cantos rodados en la costa y casas señoriales, a una hora en coche o con excursión.",q:"Lahemaa bog boardwalk"},
  {cat:"comida",nm:"Balti Jaama Turg",m:["gastro", "compras"],kind:"mercado",d:"El mercado junto a la estación de tren: puestos de comida, productos estonios y segunda mano.",q:"Tallinn market"},
  {cat:"comida",nm:"III Draakon",m:["gastro", "cultural"],d:"Taberna medieval a la luz de las velas en los bajos del ayuntamiento: sopa de alce en cuenco de barro y empanadillas, sin cubiertos.",q:"medieval tavern"},
  {cat:"cena",nm:"Rataskaevu 16",m:["gastro", "romantico"],d:"Cocina estonia moderna en la Ciudad Vieja (el cordero y el pan negro con mantequilla son famosos). Reserva.",q:"Estonian cuisine"},
  {cat:"cena",nm:"Olde Hansa",m:["gastro", "fiesta", "cultural"],d:"Banquete de la época de la Hansa con camareros disfrazados y música de laúd. Turístico, pero divertido.",q:"medieval feast"},
  {cat:"atardecer",nm:"Mirador de Kohtuotsa",m:["romantico", "foto"],kind:"mirador",d:"La terraza de Toompea con la vista clásica de Tallin: torres, tejados rojos y el puerto al fondo.",q:"Tallinn viewpoint"}
];
DB.riga=[
  {cat:"sight",nm:"Ciudad Vieja de Riga",m:["cultural", "foto"],kind:"barrio",d:"Calles medievales y plazas (Patrimonio de la Humanidad), con los Tres Hermanos, las casas más antiguas, y la Casa de los Gatos.",q:"Riga Old Town"},
  {cat:"sight",nm:"Casa de los Cabezas Negras",m:["cultural", "foto"],kind:"palacio",d:"El edificio gótico-manierista de la gran plaza del Ayuntamiento, reconstruido en 1999 tras su destrucción en la guerra.",q:"House of the Blackheads"},
  {cat:"sight",nm:"Iglesia de San Pedro de Riga",m:["foto", "cultural"],kind:"mirador",d:"La iglesia gótica de ladrillo con la torre de 123 metros: un ascensor sube al mirador sobre la ciudad y el río.",q:"St Peter's Church Riga"},
  {cat:"sight",nm:"Catedral de Riga",m:["cultural"],kind:"iglesia",d:"La catedral luterana más grande del Báltico, con un órgano monumental y un claustro.",q:"Riga Cathedral"},
  {cat:"sight",nm:"Monumento a la Libertad",m:["cultural", "foto"],kind:"monumento",d:"La figura de la Libertad con tres estrellas en alto, con guardia de honor, entre la Ciudad Vieja y el parque.",q:"Freedom Monument Riga"},
  {cat:"sight",nm:"Barrio Art Nouveau",m:["foto", "cultural"],kind:"barrio",d:"Riga tiene la mayor concentración de edificios modernistas del mundo: las fachadas de Alberta iela y Elizabetes iela, con caras, pavos reales y dragones.",q:"Riga Art Nouveau Alberta iela"},
  {cat:"sight",nm:"Museo Art Nouveau de Riga",m:["cultural"],kind:"museo",d:"El piso del arquitecto Konstantīns Pēkšēns, amueblado como a principios del siglo XX, con su escalera de caracol pintada. Cierra los lunes.",q:"Riga Art Nouveau Museum"},
  {cat:"sight",nm:"Museo Nacional de Arte de Letonia",m:["cultural"],kind:"museo",d:"Pintura letona y rusa en un palacio de 1905 junto al parque de la Esplanada. Confirma el día de cierre en su web.",q:"Latvian National Museum of Art"},
  {cat:"sight",nm:"Mercado Central de Riga",m:["gastro", "foto", "compras"],kind:"mercado",d:"Cinco antiguos hangares de zepelines convertidos en mercado: pescado ahumado, pan negro y miel. Abre todos los días de 7:00 a 18:00.",q:"Riga Central Market hangars"},
  {cat:"sight",nm:"Parque de Bastejkalns",m:["relax", "romantico"],kind:"parque",d:"El parque del canal que rodea la Ciudad Vieja, con puentes llenos de candados y barcas.",q:"Bastejkalns park Riga"},
  {cat:"sight",nm:"Excursión a Jūrmala",m:["relax", "foto"],d:"La playa de arena de 30 km entre pinos y casas de madera, a media hora en tren.",q:"Jurmala beach"},
  {cat:"sight",nm:"Excursión al palacio de Rundāle",m:["cultural", "foto", "romantico"],d:"El «Versalles báltico» de Rastrelli, con jardines franceses, a una hora y media en coche.",q:"Rundale Palace"},
  {cat:"comida",nm:"Lido Vērmanītis",m:["gastro"],d:"La cadena letona de bufé de cocina casera: se elige y se paga por plato, barato y rápido.",q:"Latvian buffet"},
  {cat:"cena",nm:"Folkklubs ALA Pagrabs",m:["gastro", "fiesta", "cultural"],d:"Sótano enorme de cervezas letonas y comida tradicional (guisantes grises con tocino), a menudo con música folk en directo.",q:"Latvian beer cellar"},
  {cat:"atardecer",nm:"Orilla del Daugava",m:["romantico", "foto"],kind:"mirador",d:"El paseo junto al río al pie de la Ciudad Vieja, con las torres recortadas al atardecer y el puente de Vanšu al fondo.",q:"Riga skyline Daugava"}
];
DB.vilna=[
  {cat:"sight",nm:"Casco antiguo de Vilna",m:["cultural", "foto"],kind:"barrio",d:"Uno de los cascos barrocos más grandes del este de Europa, Patrimonio de la Humanidad: iglesias, patios y la calle Pilies.",q:"Vilnius old town"},
  {cat:"sight",nm:"Catedral de Vilna",m:["cultural", "foto"],kind:"iglesia",d:"La catedral neoclásica blanca con el campanario exento, en la gran plaza al pie del castillo. Busca la baldosa «Stebuklas» (milagro).",q:"Vilnius Cathedral"},
  {cat:"sight",nm:"Colina del castillo de Gediminas",m:["foto", "aventura", "cultural"],kind:"mirador",d:"La torre roja de ladrillo sobre la colina, símbolo de la ciudad. Se sube a pie en unos 10 minutos; el funicular ha tenido paradas largas: confirma si funciona.",q:"Gediminas Tower"},
  {cat:"sight",nm:"Palacio de los Grandes Duques de Lituania",m:["cultural"],kind:"palacio",d:"El palacio reconstruido junto a la catedral, con las ruinas originales en el sótano y salones renacentistas. De septiembre a mayo cierra los lunes.",q:"Palace of the Grand Dukes of Lithuania"},
  {cat:"sight",nm:"Iglesia de Santa Ana",m:["cultural", "foto", "romantico"],kind:"iglesia",d:"El gótico de ladrillo más fino: dicen que Napoleón quiso llevársela a París en la palma de la mano.",q:"St Anne's Church Vilnius"},
  {cat:"sight",nm:"Puerta de la Aurora",m:["cultural"],kind:"monumento",d:"La única puerta que queda de la muralla, con la capilla del icono de la Virgen, lugar de peregrinación.",q:"Gate of Dawn Vilnius"},
  {cat:"sight",nm:"Užupis",m:["foto", "relax", "fiesta"],kind:"barrio",d:"La «república» independiente de artistas al otro lado del río, con su constitución grabada en placas en muchos idiomas.",q:"Uzupis"},
  {cat:"sight",nm:"Universidad de Vilna",m:["cultural", "foto"],kind:"monumento",d:"Una de las universidades más antiguas del este de Europa: trece patios y la iglesia de San Juan, con un mirador en el campanario.",q:"Vilnius University courtyards"},
  {cat:"sight",nm:"Museo de las Ocupaciones y de las Luchas por la Libertad",m:["cultural"],kind:"museo",d:"La antigua sede del KGB, con las celdas del sótano. Duro e imprescindible. Cierra los lunes y los martes.",q:"KGB Museum Vilnius"},
  {cat:"sight",nm:"Halės turgus",m:["gastro", "compras"],kind:"mercado",d:"El mercado cubierto de hierro de principios del siglo XX: puestos de productos lituanos y barras para comer.",q:"Vilnius market hall"},
  {cat:"sight",nm:"Excursión a Trakai",m:["cultural", "foto", "romantico"],d:"El castillo de ladrillo rojo en una isla del lago Galvė, a 40 minutos en bus o tren. Prueba los kibinai (empanadas caraítas). El horario cambia según la estación: confírmalo.",q:"Trakai Island Castle"},
  {cat:"comida",nm:"Etno Dvaras",m:["gastro"],d:"Cocina lituana tradicional junto a la Puerta de la Aurora: cepelinai (bolas de patata rellenas) y sopa fría de remolacha.",q:"cepelinai"},
  {cat:"cena",nm:"Lokys",m:["gastro", "cultural"],d:"Restaurante de caza en sótanos góticos del casco antiguo: ciervo, jabalí y castor.",q:"game restaurant"},
  {cat:"atardecer",nm:"Colina de las Tres Cruces",m:["romantico", "foto", "aventura"],kind:"mirador",d:"Las tres cruces blancas sobre el parque de Kalnai: el mejor atardecer sobre las torres del casco antiguo.",q:"Three Crosses Vilnius"}
];
Object.assign(COORDS,{"Maiasmokk":[59.43836,24.74569],"Plaza del Ayuntamiento de Tallin":[59.43735,24.74521],"Toompea":[59.4368,24.73968],"Catedral de Alejandro Nevski":[59.43575,24.73932],"Torre de San Olaf":[59.44132,24.7479],"Palacio y parque de Kadriorg":[59.43847,24.79102],"KUMU":[59.43634,24.79583],"Puerto de los Hidroaviones":[59.45451,24.73885],"Telliskivi y Kalamaja":[59.43893,24.72873],"Excursión a Helsinki":[60.16951,24.95227],"Excursión al parque nacional de Lahemaa":[59.47124,25.65977],"Balti Jaama Turg":[59.44109,24.73528],"III Draakon":[59.437,24.74554],"Rataskaevu 16":[59.43687,24.74252],"Olde Hansa":[59.43668,24.74598],"Mirador de Kohtuotsa":[59.43773,24.74221],"Ciudad Vieja de Riga":[56.94793,24.10797],"Casa de los Cabezas Negras":[56.94714,24.10692],"Iglesia de San Pedro de Riga":[56.94752,24.10932],"Catedral de Riga":[56.94911,24.10474],"Monumento a la Libertad":[56.95151,24.11338],"Barrio Art Nouveau":[56.95901,24.10985],"Museo Art Nouveau de Riga":[56.95961,24.10852],"Museo Nacional de Arte de Letonia":[56.95578,24.11307],"Mercado Central de Riga":[56.9446,24.11967],"Parque de Bastejkalns":[56.95189,24.11038],"Excursión a Jūrmala":[56.97366,23.80492],"Excursión al palacio de Rundāle":[56.41365,24.02443],"Lido Vērmanītis":[56.95279,24.11991],"Folkklubs ALA Pagrabs":[56.94616,24.10782],"Orilla del Daugava":[56.95201,24.09859],"Casco antiguo de Vilna":[54.68193,25.28917],"Catedral de Vilna":[54.68589,25.28779],"Colina del castillo de Gediminas":[54.68687,25.29145],"Palacio de los Grandes Duques de Lituania":[54.68621,25.28944],"Iglesia de Santa Ana":[54.68302,25.29321],"Puerta de la Aurora":[54.67431,25.28956],"Užupis":[54.68128,25.29938],"Universidad de Vilna":[54.68282,25.28783],"Museo de las Ocupaciones y de las Luchas por la Libertad":[54.68802,25.27069],"Halės turgus":[54.67337,25.28646],"Excursión a Trakai":[54.65273,24.93392],"Etno Dvaras":[54.6764,25.28876],"Lokys":[54.67994,25.28638],"Colina de las Tres Cruces":[54.68693,25.29642]});
// Estonia, Letonia y Lituania: UTC+2 con horario de verano europeo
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

/* ============ GUÍAS HECHAS A MANO: Helsinki y Bergen — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.helsinki=[
  {cat:"desayuno",nm:"Karl Fazer Café",m:["gastro", "cultural"],d:"El café de la marca de chocolate finlandesa desde 1891, en la Kluuvikatu: bollo de canela (korvapuusti) y chocolate.",q:"Finnish cinnamon bun"},
  {cat:"desayuno",nm:"Café Regatta",m:["gastro", "romantico"],d:"Una casita roja de madera junto al mar, cerca del monumento a Sibelius: bollos de canela y hoguera fuera para asar salchichas.",q:"Cafe Regatta Helsinki"},
  {cat:"sight",nm:"Plaza del Senado y Catedral de Helsinki",m:["cultural", "foto"],kind:"plaza",d:"La plaza neoclásica con la catedral blanca de cúpulas verdes en lo alto de la escalinata.",q:"Helsinki Cathedral Senate Square"},
  {cat:"sight",nm:"Catedral Uspenski",m:["cultural", "foto"],kind:"iglesia",d:"La catedral ortodoxa de ladrillo rojo y cúpulas doradas sobre la colina de Katajanokka, la mayor de Europa occidental.",q:"Uspenski Cathedral"},
  {cat:"sight",nm:"Plaza del Mercado y Mercado Antiguo",m:["gastro", "compras", "foto"],kind:"mercado",d:"El mercado del puerto (salmón, frutos rojos, artesanía) y, al lado, el mercado cubierto de 1889 con puestos de comida.",q:"Helsinki Market Square"},
  {cat:"sight",nm:"Fortaleza de Suomenlinna",m:["cultural", "relax", "foto"],kind:"palacio",d:"La fortaleza marítima en islas frente a la ciudad, Patrimonio de la Humanidad: murallas, cañones y paseos. Ferry de línea de HSL desde la Plaza del Mercado todo el año (15 minutos).",q:"Suomenlinna"},
  {cat:"sight",nm:"Iglesia de la Roca (Temppeliaukio)",m:["cultural", "foto"],kind:"iglesia",d:"Una iglesia excavada en el granito, con cúpula de cobre y luz natural. Los horarios cambian según el día: confírmalos.",q:"Temppeliaukio Rock Church"},
  {cat:"sight",nm:"Ateneum",m:["cultural"],kind:"museo",d:"El museo de arte nacional: la edad de oro de la pintura finlandesa (Gallen-Kallela, Schjerfbeck). Cierra los lunes.",q:"Ateneum Helsinki"},
  {cat:"sight",nm:"Kiasma",m:["cultural"],kind:"museo",d:"El museo de arte contemporáneo en un edificio curvo de Steven Holl, frente al Parlamento. Confirma el día de cierre en su web.",q:"Kiasma Helsinki"},
  {cat:"sight",nm:"Biblioteca Oodi",m:["cultural", "relax", "foto"],kind:"museo",d:"La biblioteca central, con forma de ola de madera: impresoras 3D, estudios de música y una terraza-mirador en la planta de arriba. Gratis.",q:"Oodi library"},
  {cat:"sight",nm:"Sauna Löyly",m:["relax", "romantico", "aventura"],kind:"termas",d:"Sauna pública de madera junto al mar, con salto al Báltico (también en invierno). Reserva hora en su web.",q:"Loyly sauna Helsinki"},
  {cat:"sight",nm:"Monumento a Sibelius",m:["foto", "cultural"],kind:"monumento",d:"Seiscientos tubos de acero como un órgano, en un parque de Töölö junto al mar.",q:"Sibelius Monument"},
  {cat:"sight",nm:"Isla de Seurasaari",m:["relax", "cultural"],kind:"parque",d:"Isla-parque unida por un puente, con un museo al aire libre de casas de madera de toda Finlandia y ardillas que comen de la mano.",q:"Seurasaari"},
  {cat:"sight",nm:"Distrito del Diseño",m:["compras", "foto"],kind:"barrio",d:"Calles de tiendas de diseño finlandés (Marimekko, Iittala) y galerías entre la Esplanadi y el barrio de Punavuori.",q:"Design District Helsinki"},
  {cat:"sight",nm:"Excursión a Porvoo",m:["foto", "romantico"],d:"El pueblo de casas de madera rojas junto al río, el segundo más antiguo de Finlandia, a una hora en bus.",q:"Porvoo red houses"},
  {cat:"comida",nm:"Savotta",m:["gastro", "cultural"],d:"Cocina finlandesa tradicional (reno, salmón, setas) servida en un comedor de cabaña de leñadores, frente a la catedral.",q:"Finnish reindeer"},
  {cat:"atardecer",nm:"Paseo de la playa de Hietaniemi",m:["romantico", "relax"],kind:"playa",d:"La playa de la ciudad mirando al oeste, sobre el mar: en verano el atardecer dura horas.",q:"Helsinki sunset sea"}
];
DB.bergen=[
  {cat:"desayuno",nm:"Det Lille Kaffekompaniet",m:["gastro", "relax"],d:"Café diminuto en una cuesta detrás de Bryggen, junto a la estación del funicular: café y bollo de canela.",q:"Bergen cafe"},
  {cat:"sight",nm:"Bryggen",m:["cultural", "foto"],kind:"barrio",d:"El muelle hanseático de casas de madera de colores, Patrimonio de la Humanidad: métete por los pasajes de madera entre las casas.",q:"Bryggen Bergen"},
  {cat:"sight",nm:"Museo de Bryggen",m:["cultural"],kind:"museo",d:"Los restos de la Bergen medieval excavados bajo el museo, con runas y objetos de la época hanseática.",q:"Bryggens Museum"},
  {cat:"sight",nm:"Funicular del monte Fløyen",m:["foto", "aventura", "relax"],kind:"mirador",d:"El funicular sube en 6 minutos a 320 metros: la ciudad, el puerto y los fiordos. Arriba, senderos y un lago. Abre de 7:30 (los fines de semana, de 8:00) a medianoche.",q:"Floyen view Bergen"},
  {cat:"sight",nm:"Mercado de pescado de Bergen",m:["gastro", "foto"],kind:"mercado",d:"El mercado del puerto, con marisco, salmón ahumado y puestos para comer. Abre todos los días de 9:00 a 21:30.",q:"Bergen fish market"},
  {cat:"sight",nm:"Teleférico de Ulriken",m:["aventura", "foto"],kind:"mirador",d:"El monte más alto de las siete colinas de Bergen (643 m): teleférico y bus exprés desde el centro; en verano abre de 9:00 a 23:00.",q:"Ulriken Bergen"},
  {cat:"sight",nm:"Museos KODE",m:["cultural"],kind:"museo",d:"Cuatro edificios junto al lago Lille Lungegårdsvann con Munch, J. C. Dahl y la colección de Rasmus Meyer. Cierran los lunes.",q:"KODE Bergen"},
  {cat:"sight",nm:"Fortaleza de Bergenhus",m:["cultural", "foto"],kind:"palacio",d:"La sala Håkonshallen del siglo XIII y la torre de Rosenkrantz, junto a Bryggen.",q:"Haakon's Hall Bergen"},
  {cat:"sight",nm:"Iglesia de madera de Fantoft",m:["cultural", "foto"],kind:"iglesia",d:"Una stavkirke reconstruida tras un incendio en 1992, en un bosque del sur de la ciudad (tren ligero). Horario de temporada: confírmalo en su web.",q:"Fantoft stave church"},
  {cat:"sight",nm:"Crucero por el fiordo desde Bergen",m:["relax", "foto", "aventura"],kind:"crucero",d:"Barcos al fiordo de Mostraumen o al Osterfjord, con cascadas y paredes de roca, desde el muelle del mercado de pescado.",q:"Norway fjord cruise"},
  {cat:"sight",nm:"Excursión «Norway in a Nutshell»",m:["aventura", "foto", "romantico"],d:"El clásico de un día: tren a Myrdal, tren de Flåm, barco por el Nærøyfjord (Patrimonio de la Humanidad) y bus de vuelta. Se compra como paquete.",q:"Flam railway Naeroyfjord"},
  {cat:"comida",nm:"Pingvinen",m:["gastro", "cultural"],d:"Bar-restaurante de cocina noruega casera: albóndigas de pescado, estofado de cordero y platos del día.",q:"Norwegian home cooking"},
  {cat:"cena",nm:"Bryggeloftet & Stuene",m:["gastro", "romantico"],d:"Comedor de madera en Bryggen desde hace décadas: bacalao, reno y sopa de pescado de Bergen.",q:"Bergen fish soup"},
  {cat:"atardecer",nm:"Mirador de Fløyen al atardecer",m:["romantico", "foto"],kind:"mirador",d:"La terraza de arriba del funicular cuando se encienden las luces del puerto.",q:"Bergen night view"},
  {cat:"copas",nm:"Apollon",m:["fiesta", "cultural"],d:"Bar y tienda de discos a la vez: cervezas noruegas entre vinilos.",q:"record store bar"}
];
Object.assign(COORDS,{"Karl Fazer Café":[60.16851,24.94769],"Café Regatta":[60.18017,24.91179],"Plaza del Senado y Catedral de Helsinki":[60.16951,24.95227],"Catedral Uspenski":[60.16846,24.95993],"Plaza del Mercado y Mercado Antiguo":[60.16616,24.95279],"Fortaleza de Suomenlinna":[60.14439,24.9854],"Iglesia de la Roca (Temppeliaukio)":[60.17296,24.92523],"Ateneum":[60.17002,24.94407],"Kiasma":[60.17204,24.93674],"Biblioteca Oodi":[60.17394,24.93798],"Sauna Löyly":[60.15218,24.93044],"Monumento a Sibelius":[60.18203,24.91342],"Isla de Seurasaari":[60.18279,24.88606],"Distrito del Diseño":[60.16139,24.94114],"Excursión a Porvoo":[60.39444,25.662],"Savotta":[60.16883,24.95263],"Paseo de la playa de Hietaniemi":[60.174,24.9066],"Det Lille Kaffekompaniet":[60.39639,5.32904],"Bryggen":[60.39773,5.32293],"Museo de Bryggen":[60.39837,5.32281],"Funicular del monte Fløyen":[60.39478,5.34265],"Mercado de pescado de Bergen":[60.39468,5.32424],"Teleférico de Ulriken":[60.37399,5.36381],"Museos KODE":[60.3892,5.32911],"Fortaleza de Bergenhus":[60.39968,5.31743],"Iglesia de madera de Fantoft":[60.33934,5.3533],"Crucero por el fiordo desde Bergen":[60.39515,5.32206],"Excursión «Norway in a Nutshell»":[60.86295,7.11318],"Pingvinen":[60.39117,5.32172],"Bryggeloftet & Stuene":[60.39645,5.32472],"Mirador de Fløyen al atardecer":[60.39456,5.34285],"Apollon":[60.3896,5.32323]});
// Finlandia: UTC+2 con horario de verano europeo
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

/* ============ GUÍAS HECHAS A MANO: Liubliana, Bratislava y Gdansk — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.liubliana=[
  {cat:"sight",nm:"Castillo de Liubliana",m:["cultural", "foto", "romantico"],kind:"palacio",d:"El castillo sobre la colina, con torre-mirador sobre los tejados y los Alpes al fondo. Sube en el funicular desde la plaza junto al Mercado Central (un minuto) o andando. El horario cambia según la estación.",q:"Ljubljana Castle"},
  {cat:"sight",nm:"Triple Puente y plaza Prešeren",m:["foto", "cultural"],kind:"puente",d:"Los tres puentes de Plečnik sobre el río Ljubljanica, la iglesia franciscana rosa y la estatua del poeta Prešeren.",q:"Triple Bridge Ljubljana"},
  {cat:"sight",nm:"Puente de los Dragones",m:["foto"],kind:"puente",d:"El puente modernista de 1901 con cuatro dragones de bronce, el símbolo de la ciudad.",q:"Dragon Bridge Ljubljana"},
  {cat:"sight",nm:"Mercado Central de Liubliana",m:["gastro", "compras"],kind:"mercado",d:"El mercado al aire libre y las columnatas de Plečnik junto al río: fruta, quesos, miel y pescado. Cierra los domingos.",q:"Ljubljana Central Market"},
  {cat:"sight",nm:"Catedral de San Nicolás",m:["cultural"],kind:"iglesia",d:"La catedral barroca de cúpula verde, con las puertas de bronce esculpidas en 1996 para la visita del papa.",q:"Ljubljana Cathedral"},
  {cat:"sight",nm:"Parque Tivoli",m:["relax", "romantico"],kind:"parque",d:"El gran parque de la ciudad, con el paseo de Jakopič (exposiciones de fotos al aire libre) y la colina de Rožnik.",q:"Tivoli Park Ljubljana"},
  {cat:"sight",nm:"Metelkova",m:["fiesta", "foto", "cultural"],kind:"barrio",d:"Antiguos cuarteles convertidos en centro autónomo de cultura alternativa, cubiertos de grafitis y esculturas; de noche, bares y conciertos.",q:"Metelkova Ljubljana"},
  {cat:"sight",nm:"Galería Nacional de Eslovenia",m:["cultural"],kind:"museo",d:"Arte esloveno y europeo de la Edad Media al siglo XX, con la fuente de Robba original. Confirma el día de cierre en su web.",q:"National Gallery Slovenia"},
  {cat:"sight",nm:"Excursión al lago de Bled",m:["romantico", "foto", "relax"],d:"La isla con su iglesia en medio del lago y el castillo sobre el acantilado, a una hora y cuarto en bus. Barca tradicional (pletna) hasta la isla y tarta de crema (kremšnita).",q:"Lake Bled"},
  {cat:"sight",nm:"Excursión a las cuevas de Postojna",m:["aventura", "cultural"],d:"Un tren eléctrico entra varios kilómetros en una de las grandes cuevas de Europa, a una hora de Liubliana; al lado, el castillo de Predjama, encajado en la roca.",q:"Postojna Cave"},
  {cat:"comida",nm:"Gostilna Sokol",m:["gastro", "cultural"],d:"Taberna eslovena tradicional junto a la catedral: salchicha de Carniola, žlikrofi (raviolis de patata) y štruklji.",q:"Slovenian food"},
  {cat:"cena",nm:"Restavracija Manna",m:["gastro", "romantico"],lux:true,d:"Cocina eslovena creativa en una villa con jardín del barrio de Trnovo, junto al río. Reserva.",q:"Slovenian fine dining"},
  {cat:"atardecer",nm:"Terraza del Nebotičnik",m:["romantico", "foto"],kind:"mirador",d:"El «rascacielos» de 1933, el primero de la ciudad: café-bar en la azotea con vista del castillo y los tejados.",q:"Neboticnik Ljubljana terrace"},
  {cat:"copas",nm:"Orillas del Ljubljanica",m:["fiesta", "romantico"],kind:"barrio",d:"Las terrazas junto al río, bajo los sauces, entre el Triple Puente y el Puente de los Zapateros: aquí sale toda la ciudad.",q:"Ljubljanica riverside bars"}
];
DB.bratislava=[
  {cat:"sight",nm:"Castillo de Bratislava",m:["cultural", "foto"],kind:"palacio",d:"El castillo blanco de cuatro torres sobre el Danubio: jardines barrocos y vistas a tres países. El museo cierra un día a la semana (martes según el Museo Nacional; alguna fuente dice lunes); el recinto abre a diario.",q:"Bratislava Castle"},
  {cat:"sight",nm:"Catedral de San Martín",m:["cultural"],kind:"iglesia",d:"La catedral gótica donde se coronaron once reyes de Hungría; en lo alto de la torre, una corona dorada.",q:"St Martin's Cathedral Bratislava"},
  {cat:"sight",nm:"Ciudad Vieja de Bratislava",m:["foto", "cultural"],kind:"barrio",d:"La plaza Mayor, el Ayuntamiento Viejo, la Puerta de Miguel y las estatuas de bronce como Čumil, el obrero que asoma de una alcantarilla.",q:"Bratislava Old Town Cumil"},
  {cat:"sight",nm:"Iglesia Azul",m:["foto", "romantico"],kind:"iglesia",d:"La iglesia de Santa Isabel, toda azul celeste por dentro y por fuera, de estilo modernista húngaro.",q:"Blue Church Bratislava"},
  {cat:"sight",nm:"Palacio Primacial",m:["cultural"],kind:"palacio",d:"El palacio neoclásico rosa del Ayuntamiento, con el Salón de los Espejos y tapices ingleses del siglo XVII.",q:"Primate's Palace Bratislava"},
  {cat:"sight",nm:"Kamzík",m:["relax", "aventura", "foto"],kind:"mirador",d:"La colina boscosa sobre la ciudad, con la torre de televisión y senderos: el pulmón de Bratislava. Bus hasta Koliba y subida corta.",q:"Kamzik TV tower"},
  {cat:"sight",nm:"Excursión al castillo de Devín",m:["cultural", "foto"],d:"Las ruinas sobre una roca donde el Morava se une al Danubio, frente a Austria, a 20 minutos en bus. En invierno abre de 10:00 a 16:00 y la parte alta puede cerrar con hielo.",q:"Devin Castle"},
  {cat:"sight",nm:"Excursión a Viena",m:["cultural", "romantico"],d:"A una hora en tren o en barco por el Danubio: dos capitales en un mismo viaje.",q:"Vienna"},
  {cat:"comida",nm:"1. Slovenská krčma",m:["gastro", "cultural"],d:"Taberna de cocina eslovaca de siempre: bryndzové halušky (ñoquis de patata con queso de oveja y tocino).",q:"bryndzove halusky"},
  {cat:"atardecer",nm:"Mirador UFO",m:["foto", "romantico"],kind:"mirador",d:"El platillo volante sobre el puente SNP, a 95 metros: mirador de pago y bar-restaurante con el castillo y el Danubio enfrente. Confirma el horario.",q:"UFO tower Bratislava"}
];
DB.gdansk=[
  {cat:"sight",nm:"Calle Larga y Mercado Largo",m:["foto", "cultural"],kind:"barrio",d:"La vía real de Gdansk: fachadas de colores de los mercaderes, el Ayuntamiento de la ciudad principal y la Fuente de Neptuno.",q:"Gdansk Long Market Neptune"},
  {cat:"sight",nm:"Basílica de Santa María de Gdansk",m:["cultural", "foto"],kind:"iglesia",d:"Una de las mayores iglesias de ladrillo del mundo, con un reloj astronómico; se sube a la torre por más de 400 escalones (confirma si está abierta).",q:"St Mary's Church Gdansk"},
  {cat:"sight",nm:"Calle Mariacka",m:["foto", "compras", "romantico"],kind:"barrio",d:"La calle más bonita de la ciudad: terrazas de piedra con gárgolas y tiendas de ámbar, frente a la basílica.",q:"Mariacka Street Gdansk"},
  {cat:"sight",nm:"Grúa medieval de Gdansk",m:["cultural", "foto"],kind:"monumento",d:"La gran grúa de madera y ladrillo del puerto del Motława, una de las grúas portuarias medievales más grandes de Europa.",q:"Gdansk Crane"},
  {cat:"sight",nm:"Centro Europeo de la Solidaridad",m:["cultural"],kind:"museo",d:"El museo del sindicato Solidaridad, junto a los astilleros donde empezó todo en 1980. De octubre a abril cierra los martes.",q:"European Solidarity Centre"},
  {cat:"sight",nm:"Museo de la Segunda Guerra Mundial",m:["cultural"],kind:"museo",d:"Un gran museo sobre la guerra que empezó aquí, en un edificio inclinado junto al río. Cierra los lunes.",q:"Museum of the Second World War Gdansk"},
  {cat:"sight",nm:"Westerplatte",m:["cultural"],kind:"monumento",d:"La península donde sonaron los primeros disparos de la Segunda Guerra Mundial, el 1 de septiembre de 1939: monumento y ruinas. Barco o bus desde el centro.",q:"Westerplatte monument"},
  {cat:"sight",nm:"Excursión al castillo de Malbork",m:["cultural", "foto"],d:"La fortaleza de ladrillo más grande del mundo, de los caballeros teutónicos, Patrimonio de la Humanidad, a unos 40 minutos en tren.",q:"Malbork Castle"},
  {cat:"sight",nm:"Excursión a Sopot",m:["relax", "fiesta"],d:"El balneario de al lado, a 20 minutos en tren de cercanías: el muelle de madera más largo de Europa y la Casa Torcida.",q:"Sopot pier"},
  {cat:"comida",nm:"Pierogarnia Mandu",m:["gastro"],d:"Pierogi de todo tipo, hechos a mano a la vista, cerca de la estación.",q:"pierogi Gdansk"},
  {cat:"atardecer",nm:"Muelle del Motława",m:["romantico", "foto"],kind:"mirador",d:"El paseo junto al río frente a la isla de los Graneros: las fachadas y la grúa se encienden al caer el sol.",q:"Motlawa river Gdansk"}
];
Object.assign(COORDS,{"Castillo de Liubliana":[46.04878,14.50854],"Triple Puente y plaza Prešeren":[46.05113,14.50621],"Puente de los Dragones":[46.05193,14.51041],"Mercado Central de Liubliana":[46.05122,14.50964],"Catedral de San Nicolás":[46.05076,14.50825],"Parque Tivoli":[46.05515,14.49573],"Metelkova":[46.05691,14.51693],"Galería Nacional de Eslovenia":[46.05402,14.50026],"Excursión al lago de Bled":[46.36391,14.09381],"Excursión a las cuevas de Postojna":[45.78271,14.20386],"Gostilna Sokol":[46.05028,14.50752],"Restavracija Manna":[46.04335,14.50511],"Terraza del Nebotičnik":[46.05316,14.50359],"Orillas del Ljubljanica":[46.0518,14.50814],"Castillo de Bratislava":[48.14253,17.10011],"Catedral de San Martín":[48.14198,17.10488],"Ciudad Vieja de Bratislava":[48.14347,17.10824],"Iglesia Azul":[48.14336,17.11674],"Palacio Primacial":[48.14374,17.10956],"Kamzík":[48.18185,17.09337],"Excursión al castillo de Devín":[48.17311,16.98037],"Excursión a Viena":[48.20846,16.37204],"1. Slovenská krčma":[48.14833,17.11241],"Mirador UFO":[48.14073,17.10435],"Calle Larga y Mercado Largo":[54.34855,18.65323],"Basílica de Santa María de Gdansk":[54.34981,18.65301],"Calle Mariacka":[54.34963,18.65528],"Grúa medieval de Gdansk":[54.35056,18.65748],"Centro Europeo de la Solidaridad":[54.36136,18.64942],"Museo de la Segunda Guerra Mundial":[54.35594,18.66112],"Westerplatte":[54.40931,18.66997],"Excursión al castillo de Malbork":[54.04002,19.02782],"Excursión a Sopot":[54.44741,18.57473],"Pierogarnia Mandu":[54.35375,18.64672],"Muelle del Motława":[54.34858,18.65626]});
// Eslovenia y Eslovaquia: zona euro, UTC+1 con horario de verano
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

/* ============ GUÍAS HECHAS A MANO: Mykonos y Chania — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.mykonos=[
  {cat:"sight",nm:"Chora (el pueblo de Mykonos)",m:["foto", "compras", "romantico"],kind:"barrio",d:"El laberinto de callejuelas encaladas con puertas azules y buganvillas, pensado para despistar a los piratas. La calle Matoyianni es la de las tiendas.",q:"Mykonos Chora streets"},
  {cat:"sight",nm:"Iglesia de Paraportiani",m:["cultural", "foto"],kind:"iglesia",d:"Cinco capillas encaladas fundidas en una sola, a la entrada de la Pequeña Venecia: la iglesia más fotografiada de las Cícladas.",q:"Paraportiani church"},
  {cat:"sight",nm:"Molinos de Kato Mili",m:["foto", "romantico"],kind:"mirador",d:"La hilera de molinos blancos sobre la colina al sur de la Pequeña Venecia, el símbolo de la isla.",q:"Mykonos windmills"},
  {cat:"sight",nm:"Museo Arqueológico de Mykonos",m:["cultural"],kind:"museo",d:"Cerámica y esculturas de Delos y de la necrópolis de Rheneia, junto al puerto viejo.",q:"Archaeological Museum of Mykonos"},
  {cat:"sight",nm:"Excursión a Delos",m:["cultural", "foto", "aventura"],d:"La isla sagrada de Apolo, toda ella un yacimiento (Patrimonio de la Humanidad): la terraza de los leones y las casas con mosaicos. Barco desde el puerto viejo, unos 30-45 minutos. Abre de abril a noviembre; de diciembre a marzo, cerrada.",q:"Delos lions"},
  {cat:"sight",nm:"Playa de Paradise",m:["fiesta", "relax"],kind:"playa",d:"La playa de las fiestas, al sur de la isla, con beach bars. Bus o barco-taxi desde el pueblo.",q:"Paradise Beach Mykonos"},
  {cat:"sight",nm:"Monasterio de Tourliani",m:["cultural"],kind:"iglesia",d:"El monasterio del pueblo de Ano Mera, con un iconostasio de madera tallada y un campanario de mármol.",q:"Tourliani Monastery"},
  {cat:"comida",nm:"Kiki's Tavern",m:["gastro", "relax"],d:"Taberna sin electricidad sobre la cala de Agios Sostis: parrilla de carne y pescado y ensaladas, a la sombra. No hay reservas: se espera con una copa de vino. En invierno, confirma que esté abierta.",q:"Greek grill taverna"},
  {cat:"cena",nm:"Niko's Taverna",m:["gastro", "cultural"],d:"Taberna clásica del pueblo, detrás del puerto: pescado, moussaka y mesas en la calle.",q:"Greek taverna Mykonos"},
  {cat:"atardecer",nm:"Pequeña Venecia",m:["romantico", "foto", "fiesta"],kind:"mirador",d:"Las casas de los capitanes con balcones sobre el mar: el atardecer clásico de Mykonos, con los molinos al lado. Llega pronto para coger sitio en un bar.",q:"Little Venice Mykonos sunset"},
  {cat:"atardecer",nm:"Faro de Armenistis",m:["romantico", "foto", "relax"],kind:"mirador",d:"El faro en el cabo noroeste, con la puesta de sol sobre Tinos. Hay que ir en coche o moto.",q:"Armenistis lighthouse"},
  {cat:"disco",nm:"Cavo Paradiso",m:["fiesta"],d:"El club al aire libre sobre el acantilado de Paradise, con DJs internacionales hasta el amanecer. Solo en verano (aprox. de junio a septiembre).",q:"Cavo Paradiso"}
];
DB.chania=[
  {cat:"desayuno",nm:"Bougatsa Iordanis",m:["gastro", "cultural"],d:"La «bougatsa» de Chania desde hace un siglo: hojaldre relleno de queso fresco (mizithra) con azúcar, y nada más en la carta.",q:"bougatsa"},
  {cat:"sight",nm:"Puerto veneciano de Chania",m:["foto", "romantico", "gastro"],kind:"barrio",d:"El puerto en media luna con casas venecianas de colores, la mezquita de los Jenízaros y el arsenal: el paseo de la tarde.",q:"Chania Venetian harbour"},
  {cat:"sight",nm:"Museo Arqueológico de Chania",m:["cultural"],kind:"museo",d:"El museo nuevo en Chalepa: hallazgos minoicos, mosaicos romanos y tablillas en lineal A. Cierra los martes; de abril a octubre de 8:00 a 20:00 y en invierno de 8:30 a 15:30.",q:"Archaeological Museum of Chania"},
  {cat:"sight",nm:"Museo Marítimo de Creta",m:["cultural"],kind:"museo",d:"Barcos, maquetas y la historia naval de Creta en el bastión Firkas, a la entrada del puerto.",q:"Maritime Museum Crete"},
  {cat:"sight",nm:"Barrio judío y sinagoga Etz Hayyim",m:["cultural", "foto"],kind:"barrio",d:"Las callejas de Evraiki y la única sinagoga que queda en Creta, restaurada tras la guerra.",q:"Etz Hayyim synagogue"},
  {cat:"sight",nm:"Splantzia",m:["relax", "gastro", "foto"],kind:"barrio",d:"El barrio turco del casco viejo, con su plaza bajo un plátano enorme, cafés y la iglesia de San Nicolás, con campanario y minarete.",q:"Splantzia Chania"},
  {cat:"sight",nm:"Excursión a Balos y Gramvousa",m:["relax", "foto", "aventura"],d:"La laguna de agua turquesa y la fortaleza veneciana de Gramvousa: barco diario desde el puerto de Kissamos, a una hora de Chania, de principios de mayo a finales de octubre si el tiempo lo permite.",q:"Balos lagoon"},
  {cat:"sight",nm:"Excursión a la garganta de Samaria",m:["aventura", "foto"],d:"Dieciséis kilómetros de bajada por uno de los cañones más largos de Europa hasta el mar de Libia, con barco de vuelta. Solo de mayo a octubre (en 2026 abrió el 19 de mayo); con calor o lluvia fuerte la cierran.",q:"Samaria Gorge"},
  {cat:"sight",nm:"Excursión a Elafonisi",m:["relax", "foto"],d:"La playa de arena rosada y agua poco profunda en el suroeste, a unas dos horas en coche o en el bus de KTEL (un viaje al día).",q:"Elafonisi pink sand"},
  {cat:"comida",nm:"Tamam",m:["gastro"],d:"Cocina cretense y de Oriente Próximo en un antiguo baño turco del barrio judío.",q:"Cretan food"},
  {cat:"atardecer",nm:"Faro de Chania",m:["romantico", "foto"],kind:"mirador",d:"El faro egipcio-veneciano al final del rompeolas: se llega andando por el espigón y se ve el sol caer tras el puerto.",q:"Chania lighthouse sunset"}
];
Object.assign(COORDS,{"Chora (el pueblo de Mykonos)":[37.44617,25.32892],"Iglesia de Paraportiani":[37.4471,25.32571],"Molinos de Kato Mili":[37.4446,25.32567],"Museo Arqueológico de Mykonos":[37.45015,25.32941],"Excursión a Delos":[37.39975,25.26826],"Playa de Paradise":[37.41006,25.3557],"Monasterio de Tourliani":[37.4475,25.39193],"Kiki's Tavern":[37.48596,25.36051],"Niko's Taverna":[37.44708,25.32688],"Pequeña Venecia":[37.44674,25.3259],"Faro de Armenistis":[37.48966,25.31462],"Cavo Paradiso":[37.4103,25.35545],"Bougatsa Iordanis":[35.51291,24.01994],"Puerto veneciano de Chania":[35.51812,24.01354],"Museo Arqueológico de Chania":[35.51672,24.03684],"Museo Marítimo de Creta":[35.51818,24.01595],"Barrio judío y sinagoga Etz Hayyim":[35.51579,24.01669],"Splantzia":[35.5167,24.02245],"Excursión a Balos y Gramvousa":[35.58094,23.59121],"Excursión a la garganta de Samaria":[35.29134,23.95854],"Excursión a Elafonisi":[35.26945,23.53164],"Tamam":[35.51652,24.0163],"Faro de Chania":[35.51952,24.0167]});
Object.assign(KEYCC,{mykonos:"GR",chania:"GR"});
Object.assign(FARES,{mykonos:"bus KTEL de la isla (al conductor o en la parada); barco-taxi a algunas playas",chania:"bus urbano y KTEL (al conductor o en la estación)"});
Object.assign(CURR,{mykonos:{eur:1,mult:1.5},chania:{eur:1,mult:.8}});
Object.assign(ALIAS,{mykonos:"mykonos",miconos:"mykonos",chania:"chania",xania:"chania",hania:"chania",canea:"chania","la canea":"chania"});
Object.assign(AUXQ,{mykonos:"Mykonos",chania:"Chania"});
if(!DESTINOS.some(d=>d.n==="Mykonos"))DESTINOS.push({n:"Mykonos",c:"Grecia",fl:"🇬🇷",key:"mykonos"});
if(!DESTINOS.some(d=>d.n==="Chania"))DESTINOS.push({n:"Chania",c:"Grecia (Creta)",fl:"🇬🇷",key:"chania"});
Object.assign(TRANSIT,{
  mykonos:"El pueblo (Chora) se recorre andando. Buses KTEL desde las estaciones de Fabrika y del puerto viejo a las playas; barco-taxi a Paradise y otras playas del sur en temporada. De noviembre a abril cierran muchos bares, restaurantes y hoteles, y hay pocos barcos.",
  chania:"El casco viejo y el puerto se hacen andando. Bus KTEL desde la estación central a Kissamos (Balos), Omalos (Samaria) y Elafonisi; para moverte por el oeste de Creta, lo más cómodo es alquilar coche.",
});
SEASON.push([/excursi[oó]n a delos/i,[4,5,6,7,8,9,10,11],"de abril a noviembre (de diciembre a marzo, cerrada)"],
  [/balos y gramvousa/i,[5,6,7,8,9,10],"de mayo a octubre (con buen tiempo)"],[/garganta de samaria/i,[5,6,7,8,9,10],"de mayo a octubre"]);
CLOSED.push([/museo arqueol[oó]gico de chania/i,2,"los martes"]);
HOURS.unshift([/museo arqueol[oó]gico de chania/i,"08:00","20:00","15:30"]);
CLUBN.push([/^cavo paradiso$/i,[0,1,2,3,4,5,6],"en temporada, casi todas las noches (mira la agenda)",[6,7,8,9]]);
DURX.push([/excursi[oó]n a delos/i,300],[/museo arqueol[oó]gico de chania/i,90],[/garganta de samaria/i,600],[/balos y gramvousa/i,480]);
Object.assign(VENUEX,{
  "Excursión a Delos":{busy:"El primer barco de la mañana: a mediodía el sol aprieta y no hay sombra.",bring:"Agua, gorra y calzado cómodo: en la isla no hay casi nada.",price:"Entrada de pago al yacimiento (más el barco)",tip:"Sube al monte Cinto, detrás del yacimiento: la vista de las Cícladas es enorme."},
});
Object.assign(INFO_MAS.best,{mykonos:["Jun – Sep (de noviembre a abril casi todo cierra)","23° – 29°"],chania:["May – Jun · Sep – Oct","20° – 28°"]});
Object.assign(INFO_MAS.cur,{mykonos:"Euro (€)",chania:"Euro (€)"});
Object.assign(GUIDE_REV,{mykonos:"nov. 2026",chania:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Funchal y Lagos — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.funchal=[
  {cat:"desayuno",nm:"Fábrica Santo António",m:["gastro", "cultural"],d:"Galletas, bolo de mel (pastel de melaza de caña) y dulces de Madeira en una tienda antigua del centro.",q:"bolo de mel Madeira"},
  {cat:"sight",nm:"Mercado dos Lavradores",m:["gastro", "foto", "compras"],kind:"mercado",d:"El mercado de 1940 con azulejos: frutas tropicales, flores y, al fondo, el sable negro y los atunes. De lunes a viernes de 7:00 a 20:00 y los sábados hasta las 14:00; domingos y festivos, cerrado.",q:"Mercado dos Lavradores"},
  {cat:"sight",nm:"Teleférico al Monte",m:["foto", "aventura"],kind:"mirador",d:"Quince minutos colgado sobre la ciudad y la bahía, desde la Zona Velha hasta el Monte. Todos los días de 9:00 a 17:45.",q:"Funchal cable car"},
  {cat:"sight",nm:"Carreiros do Monte",m:["aventura", "foto"],kind:"monumento",d:"La bajada en los «carros de cesto», trineos de mimbre empujados por dos hombres con botas de goma, desde el Monte hasta Livramento. Los domingos no está claro que funcionen: confírmalo.",q:"Monte toboggan"},
  {cat:"sight",nm:"Jardín Tropical Monte Palace",m:["relax", "foto", "romantico"],kind:"parque",d:"Jardín enorme en la ladera del Monte, con lagos, azulejos y plantas de todo el mundo. Confirma el horario en su web.",q:"Monte Palace Tropical Garden"},
  {cat:"sight",nm:"Jardín Botánico de Madeira",m:["relax", "foto"],kind:"parque",d:"Terrazas de flores y plantas endémicas sobre la bahía, con el famoso parterre de colores en ajedrez.",q:"Madeira Botanical Garden"},
  {cat:"sight",nm:"Zona Velha y calle de Santa María",m:["foto", "gastro", "fiesta"],kind:"barrio",d:"El barrio viejo de pescadores, con las puertas pintadas por artistas en la calle de Santa María y muchos restaurantes.",q:"Rua de Santa Maria painted doors"},
  {cat:"sight",nm:"Catedral de Funchal",m:["cultural"],kind:"iglesia",d:"La Sé de principios del siglo XVI, con un techo de madera de cedro tallado con incrustaciones.",q:"Funchal Cathedral"},
  {cat:"sight",nm:"Blandy's Wine Lodge",m:["gastro", "cultural"],kind:"museo",d:"Las bodegas del vino de Madeira en un antiguo convento franciscano del centro, con catas y visita guiada.",q:"Madeira wine lodge"},
  {cat:"sight",nm:"Museo CR7",m:["cultural"],kind:"museo",d:"Los trofeos de Cristiano Ronaldo, nacido en Funchal, junto al puerto.",q:"CR7 Museum"},
  {cat:"sight",nm:"Excursión a Cabo Girão",m:["foto", "aventura"],d:"Uno de los acantilados más altos de Europa, con una plataforma de cristal (skywalk) a 580 metros sobre el mar, a 20 minutos del centro.",q:"Cabo Girao skywalk"},
  {cat:"sight",nm:"Excursión a la levada de las 25 Fontes",m:["aventura", "relax", "foto"],d:"La caminata clásica de Madeira por un canal de riego entre laurisilva hasta una laguna con decenas de cascadas. Desde 2026 los senderos oficiales piden reserva online con hora (plataforma SIMplifica) y una tasa.",q:"Levada 25 Fontes"},
  {cat:"sight",nm:"Excursión al Pico do Arieiro",m:["aventura", "foto", "romantico"],d:"El tercer pico de la isla, con carretera hasta arriba: amanecer sobre un mar de nubes y el sendero (exigente) hasta el Pico Ruivo.",q:"Pico do Arieiro"},
  {cat:"comida",nm:"Taberna Ruel",m:["gastro"],d:"Taberna de la calle de Santa María: espetada (brocheta de ternera en rama de laurel), lapas a la plancha y bolo do caco.",q:"espetada Madeira"},
  {cat:"cena",nm:"Armazém do Sal",m:["gastro", "romantico"],d:"Cocina portuguesa y de Madeira en un antiguo almacén de sal de muros de piedra. Reserva.",q:"Madeira fine dining"},
  {cat:"atardecer",nm:"Paseo marítimo de Funchal",m:["romantico", "relax"],kind:"barrio",d:"El paseo junto al mar desde el puerto hasta el CR7: la bahía y las luces de la ladera al anochecer.",q:"Funchal promenade sunset"},
  {cat:"atardecer",nm:"Câmara de Lobos",m:["foto", "romantico", "gastro"],d:"El pueblo de pescadores de barcas de colores donde pintaba Churchill, a 15 minutos: atardecer frente al Cabo Girão con una poncha.",q:"Camara de Lobos boats"}
];
DB.lagos=[
  {cat:"sight",nm:"Ponta da Piedade",m:["foto", "romantico", "aventura"],kind:"mirador",d:"Arcos, columnas y grutas de roca dorada sobre agua turquesa, con escaleras hasta el mar. En barca o kayak desde el puerto deportivo se entra en las grutas (con mar en calma).",q:"Ponta da Piedade"},
  {cat:"sight",nm:"Playa de Dona Ana",m:["relax", "foto"],kind:"playa",d:"La playa de las postales, entre farallones de roca, a 20 minutos andando del centro.",q:"Praia Dona Ana"},
  {cat:"sight",nm:"Playa do Camilo",m:["relax", "romantico"],kind:"playa",d:"Una cala pequeña al final de una escalera de madera de unos 200 escalones, entre acantilados.",q:"Praia do Camilo"},
  {cat:"sight",nm:"Iglesia de Santo António y Museo de Lagos",m:["cultural"],kind:"iglesia",d:"Una iglesia de talla dorada desbordante, de las más ricas del Algarve, que se visita con el museo municipal. De martes a sábado (de 10:00 a 13:00 y de 14:00 a 18:00).",q:"Igreja de Santo Antonio Lagos"},
  {cat:"sight",nm:"Casco antiguo de Lagos",m:["foto", "compras", "fiesta"],kind:"barrio",d:"Calles empedradas y encaladas dentro de las murallas, la plaza Gil Eanes y el fuerte de Ponta da Bandeira junto al puerto.",q:"Lagos old town"},
  {cat:"sight",nm:"Meia Praia",m:["relax", "aventura"],kind:"playa",d:"Cuatro kilómetros de arena al otro lado del puerto, con chiringuitos y escuelas de kitesurf.",q:"Meia Praia"},
  {cat:"sight",nm:"Excursión a Sagres y el cabo de San Vicente",m:["foto", "aventura", "romantico"],d:"La fortaleza de Sagres y el faro sobre los acantilados del «fin del mundo», donde se ve el sol caer en el Atlántico, a unos 40 minutos.",q:"Cabo de Sao Vicente"},
  {cat:"sight",nm:"Excursión a la cueva de Benagil",m:["aventura", "foto"],d:"La gruta con un agujero en la cúpula, a una hora en coche. Solo se entra en barco o kayak guiado: desde 2024 está prohibido desembarcar en la arena y llegar nadando.",q:"Benagil cave"},
  {cat:"comida",nm:"A Forja",m:["gastro"],d:"Casa de comidas de toda la vida en el casco viejo: pescado a la brasa y platos del día a buen precio.",q:"Portuguese grilled fish"},
  {cat:"cena",nm:"Casinha do Petisco",m:["gastro", "romantico"],d:"Local diminuto de petiscos y marisco (cataplana, almejas): sin reserva, hay que esperar.",q:"cataplana"},
  {cat:"atardecer",nm:"Faro de Ponta da Piedade",m:["romantico", "foto"],kind:"mirador",d:"El faro sobre los acantilados, con el sol cayendo en el mar y la costa de grutas a los pies.",q:"Ponta da Piedade lighthouse sunset"}
];
Object.assign(COORDS,{"Fábrica Santo António":[32.64965,-16.90741],"Mercado dos Lavradores":[32.64869,-16.90351],"Teleférico al Monte":[32.64724,-16.90225],"Carreiros do Monte":[32.67543,-16.90263],"Jardín Tropical Monte Palace":[32.67364,-16.90283],"Jardín Botánico de Madeira":[32.6622,-16.89536],"Zona Velha y calle de Santa María":[32.64736,-16.89912],"Catedral de Funchal":[32.64821,-16.90822],"Blandy's Wine Lodge":[32.64783,-16.91058],"Museo CR7":[32.64412,-16.91385],"Excursión a Cabo Girão":[32.65678,-17.00454],"Excursión a la levada de las 25 Fontes":[32.76153,-17.13443],"Excursión al Pico do Arieiro":[32.73573,-16.92871],"Taberna Ruel":[32.64804,-16.90168],"Armazém do Sal":[32.64777,-16.90648],"Paseo marítimo de Funchal":[32.64646,-16.91101],"Câmara de Lobos":[32.64898,-16.97854],"Ponta da Piedade":[37.07919,-8.66778],"Playa de Dona Ana":[37.09209,-8.66888],"Playa do Camilo":[37.08737,-8.66845],"Iglesia de Santo António y Museo de Lagos":[37.09959,-8.67133],"Casco antiguo de Lagos":[37.10277,-8.67328],"Meia Praia":[37.11858,-8.64747],"Excursión a Sagres y el cabo de San Vicente":[37.02262,-8.99661],"Excursión a la cueva de Benagil":[37.0872,-8.42372],"A Forja":[37.10317,-8.67363],"Casinha do Petisco":[37.10093,-8.67375],"Faro de Ponta da Piedade":[37.08061,-8.66942]});
Object.assign(KEYCC,{funchal:"PT",lagos:"PT"});
Object.assign(FARES,{funchal:"bus urbano Horários do Funchal (tarjeta Giro o al conductor)",lagos:"bus urbano A Onda; a Sagres y la costa, bus Vamus"});
Object.assign(CURR,{funchal:{eur:1,mult:.85},lagos:{eur:1,mult:.9}});
Object.assign(ALIAS,{funchal:"funchal",madeira:"funchal","isla de madeira":"funchal",lagos:"lagos","lagos algarve":"lagos","lagos portugal":"lagos"});
Object.assign(AUXQ,{funchal:"Funchal",lagos:"Lagos, Portugal"});
if(!DESTINOS.some(d=>d.n==="Funchal"))DESTINOS.push({n:"Funchal",c:"Portugal (Madeira)",fl:"🇵🇹",key:"funchal"});
if(!DESTINOS.some(d=>d.n==="Lagos"))DESTINOS.push({n:"Lagos",c:"Portugal (Algarve)",fl:"🇵🇹",key:"lagos"});
Object.assign(TRANSIT,{
  funchal:"El centro y la Zona Velha se hacen andando (con cuestas). Teleférico al Monte desde la Zona Velha. Para levadas, picos y la costa norte, coche de alquiler o excursión: los buses son lentos y las carreteras, de curvas.",
  lagos:"El casco antiguo y las playas de Dona Ana y Camilo se hacen andando. Bus Vamus a Sagres; a Benagil, mejor coche. En verano hay barcas y kayaks desde el puerto deportivo a las grutas de Ponta da Piedade.",
});
CLOSED.push([/mercado dos lavradores/i,0,"los domingos y festivos"],[/carreiros do monte/i,0,"los domingos (las fuentes no coinciden: confírmalo)"],[/iglesia de santo ant[oó]nio y museo de lagos/i,[0,1],"los domingos y lunes"]);
HOURS.unshift([/mercado dos lavradores/i,"07:00","20:00"],[/^telef[eé]rico al monte$/i,"09:00","17:45"],[/iglesia de santo ant[oó]nio y museo de lagos/i,"10:00","18:00"]);
BOOK.push([/levada de las 25 fontes/i,"unos días","Reserva obligatoria con hora en la plataforma SIMplifica (desde enero de 2026) y tasa de acceso."],[/armaz[eé]m do sal/i,"unos días",""]);
DURX.push([/^telef[eé]rico al monte$/i,40],[/carreiros do monte/i,30],[/monte palace/i,120],[/levada de las 25 fontes/i,420],[/ponta da piedade$/i,90],[/cueva de benagil/i,360]);
HILLHOW.push([/jard[ií]n tropical monte palace|carreiros do monte/i,"Teleférico desde la Zona Velha (15 minutos) o bus urbano hasta el Monte."],[/playa do camilo/i,"Unos 200 escalones de madera desde el aparcamiento de arriba."],[/^ponta da piedade$/i,"Andando por el camino de los acantilados desde Dona Ana (unos 30 minutos); hay escaleras hasta el agua."]);
Object.assign(VENUEX,{
  "Mercado dos Lavradores":{busy:"Por la mañana, sobre todo el viernes y el sábado, cuando bajan los agricultores.",bring:"Paciencia con los vendedores de fruta que te dan a probar: los precios para turistas son altos.",price:"Gratis",tip:"Mira la lonja del fondo: el sable negro, feo como él solo, es el pescado típico de Madeira."},
});
Object.assign(INFO_MAS.best,{funchal:["Todo el año (abr – oct, más seco)","18° – 25°"],lagos:["May – Jun · Sep – Oct","21° – 28°"]});
Object.assign(INFO_MAS.cur,{funchal:"Euro (€)",lagos:"Euro (€)"});
Object.assign(GUIDE_REV,{funchal:"nov. 2026",lagos:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Santa Cruz de Tenerife, Las Palmas de Gran Canaria e Ibiza — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.santacruzdetenerife=[
  {cat:"desayuno",nm:"Charcutería La Garriga",m:["gastro"],d:"Un clásico de los desayunos rápidos del centro desde hace décadas: bocadillos y café en la barra.",q:"Spanish bocadillo breakfast"},
  {cat:"sight",nm:"Mercado Nuestra Señora de África",m:["gastro", "foto", "compras"],kind:"mercado",d:"El mercado de la ciudad, con patio de arcadas: fruta tropical, mojos, quesos y pescado, y bares para picar. Abre todos los días por la mañana, hasta las 14:00.",q:"Mercado Nuestra Señora de África"},
  {cat:"sight",nm:"MUNA, Museo de Naturaleza y Arqueología",m:["cultural"],kind:"museo",d:"Volcanes, fauna de las islas y la mejor colección sobre los guanches, con sus momias. Abre todos los días (cierra el 24, 25 y 31 de diciembre, el 1 y 6 de enero y el martes de Carnaval).",q:"Museo de la Naturaleza y Arqueología Tenerife"},
  {cat:"sight",nm:"TEA Tenerife Espacio de las Artes",m:["cultural", "foto"],kind:"museo",d:"El centro de arte de Herzog & de Meuron junto al barranco de Santos, con la colección de Óscar Domínguez. Cerrado los lunes (salvo festivos).",q:"TEA Tenerife Espacio de las Artes"},
  {cat:"sight",nm:"Auditorio de Tenerife",m:["foto", "cultural"],kind:"monumento",d:"La ola blanca de Santiago Calatrava sobre el mar, junto al Castillo Negro. Se ve por fuera en cualquier momento; dentro, en un concierto o en visita guiada (confírmala en su web).",q:"Auditorio de Tenerife"},
  {cat:"sight",nm:"Palmetum",m:["relax", "foto"],kind:"parque",d:"Jardín botánico de palmeras de todo el mundo levantado sobre un antiguo vertedero, frente al mar. Todos los días de 10:00 a 18:00 (última entrada a las 17:00).",q:"Palmetum Santa Cruz de Tenerife"},
  {cat:"sight",nm:"Parque García Sanabria",m:["relax", "romantico"],kind:"parque",d:"El gran parque del centro, con su reloj de flores, fuentes y esculturas entre árboles tropicales.",q:"Parque Garcia Sanabria"},
  {cat:"sight",nm:"Plaza de España de Santa Cruz",m:["foto", "relax"],kind:"plaza",d:"La plaza junto al puerto con un gran estanque que refleja el monumento a los caídos y el edificio del Cabildo.",q:"Plaza de España Santa Cruz de Tenerife"},
  {cat:"sight",nm:"Iglesia de la Concepción de Santa Cruz",m:["cultural"],kind:"iglesia",d:"La iglesia más antigua de la ciudad, de torre blanca, en el barrio que dio origen a Santa Cruz.",q:"Iglesia de la Concepcion Santa Cruz de Tenerife"},
  {cat:"sight",nm:"Playa de Las Teresitas",m:["relax"],kind:"playa",d:"Playa de arena dorada y agua tranquila tras un rompeolas, junto al pueblo de pescadores de San Andrés, a 15 minutos del centro.",q:"Playa de Las Teresitas"},
  {cat:"sight",nm:"Excursión a La Laguna",m:["cultural", "foto", "gastro"],d:"La vieja capital de la isla, Patrimonio de la Humanidad: calles rectas de casas de colores, la catedral y bares de estudiantes. Se llega en tranvía desde el centro.",q:"San Cristobal de La Laguna"},
  {cat:"sight",nm:"Excursión al macizo de Anaga",m:["aventura", "foto", "relax"],d:"Laurisilva, crestas y pueblos colgados sobre el mar (Taganana, Roque de las Bodegas). Sendas desde el centro de visitantes de Cruz del Carmen.",q:"Anaga Tenerife"},
  {cat:"sight",nm:"Excursión al Teide",m:["aventura", "foto"],d:"El volcán del Parque Nacional: teleférico hasta cerca de la cumbre (cierra con viento) y paisaje lunar de lava. Subir al pico pide un permiso del Parque Nacional aparte, que se agota pronto.",q:"Teide"},
  {cat:"comida",nm:"Bodeguita Canaria",m:["gastro"],d:"Casa de comida canaria cerca de la plaza de España: papas arrugadas con mojo, carne fiesta y queso asado, a buen precio.",q:"papas arrugadas mojo"},
  {cat:"cena",nm:"La Hierbita",m:["gastro", "romantico"],d:"Cocina canaria en una casa del siglo XIX del casco viejo: pescado del día, guisos y un menú degustación para probarlo todo.",q:"Canarian food"},
  {cat:"atardecer",nm:"Mirador de Jardina",m:["romantico", "foto"],kind:"mirador",d:"Mirador de Anaga sobre la vega de La Laguna, con el Teide al fondo cuando cae el sol.",q:"Mirador de Jardina"},
  {cat:"atardecer",nm:"Mirador Pico del Inglés",m:["romantico", "foto", "aventura"],kind:"mirador",d:"En lo alto de Anaga, con las dos costas a los pies y el Teide enfrente al atardecer.",q:"Pico del Ingles Anaga"},
  {cat:"copas",nm:"Calle La Noria",m:["fiesta", "gastro"],d:"La calle de casas de colores junto a la iglesia de la Concepción, llena de terrazas y bares de copas por la noche.",q:"Calle La Noria Santa Cruz"}
];
DB.laspalmas=[
  {cat:"sight",nm:"Casa de Colón",m:["cultural"],kind:"museo",d:"Casona de Vegueta con patios de madera donde, según la tradición, paró Colón: museo de sus viajes y de Canarias como escala hacia América. De lunes a sábado de 10:00 a 18:00 y los domingos de 10:00 a 15:00.",q:"Casa de Colón Las Palmas"},
  {cat:"sight",nm:"Catedral de Santa Ana de Las Palmas",m:["cultural", "foto"],kind:"iglesia",d:"La catedral de Vegueta, con un ascensor a la torre sur para ver la ciudad desde el tejado. El domingo por la mañana hay misas y puede que solo se suba a la torre: confírmalo.",q:"Catedral de Santa Ana Las Palmas"},
  {cat:"sight",nm:"Barrio de Vegueta",m:["foto", "cultural", "gastro"],kind:"barrio",d:"El barrio fundacional de la ciudad: casas de balcones de madera, plazas empedradas y las calles de tapas de Pelota y Mendizábal.",q:"Vegueta Las Palmas"},
  {cat:"sight",nm:"Museo Canario",m:["cultural"],kind:"museo",d:"El museo arqueológico de los antiguos canarios, con su sala de momias y cráneos. De lunes a viernes de 10:00 a 20:00; sábados, domingos y festivos, hasta las 14:00.",q:"El Museo Canario"},
  {cat:"sight",nm:"CAAM, Centro Atlántico de Arte Moderno",m:["cultural"],kind:"museo",d:"Arte contemporáneo de África, América y Europa en una casona de Vegueta con un interior blanco de Sáenz de Oiza. Mira las exposiciones y el horario en su web.",q:"CAAM Las Palmas"},
  {cat:"sight",nm:"Mercado de Vegueta",m:["gastro", "compras"],kind:"mercado",d:"El mercado más antiguo de la ciudad: fruta, quesos de la isla y puestos para tomar algo, junto al barranco Guiniguada.",q:"Mercado de Vegueta"},
  {cat:"sight",nm:"Calle Mayor de Triana",m:["compras", "foto"],kind:"barrio",d:"La calle peatonal de tiendas con fachadas modernistas, que lleva de Vegueta al parque de San Telmo.",q:"Calle Mayor de Triana"},
  {cat:"sight",nm:"Playa de Las Canteras",m:["relax", "aventura"],kind:"playa",d:"Tres kilómetros de arena en plena ciudad, con un arrecife (La Barra) que deja el agua en calma: buena para nadar y bucear con gafas.",q:"Playa de Las Canteras"},
  {cat:"sight",nm:"Auditorio Alfredo Kraus",m:["foto", "cultural"],kind:"monumento",d:"El auditorio de piedra sobre el mar al final de Las Canteras, con un gran ventanal al Atlántico detrás del escenario.",q:"Auditorio Alfredo Kraus"},
  {cat:"sight",nm:"Castillo de la Luz",m:["cultural", "foto"],kind:"monumento",d:"La fortaleza más antigua de la isla, junto al puerto, convertida en espacio de arte con la obra de Martín Chirino.",q:"Castillo de la Luz Las Palmas"},
  {cat:"sight",nm:"Jardín Botánico Canario Viera y Clavijo",m:["relax", "foto"],kind:"parque",d:"Jardín enorme de plantas canarias en las laderas de un barranco de Tafira, a 20 minutos del centro.",q:"Jardin Botanico Canario"},
  {cat:"sight",nm:"Excursión al Roque Nublo",m:["aventura", "foto"],d:"El monolito de basalto del centro de la isla, a unos 30 minutos andando desde la carretera. De 9:00 a 17:00 hay que reservar en la web del Cabildo, y ya no se aparca en la Degollada de la Goleta: lanzadera desde Cruz de Los Llanos o Tejeda.",q:"Roque Nublo"},
  {cat:"sight",nm:"Excursión a las dunas de Maspalomas",m:["relax", "foto"],d:"Dunas de arena junto al mar y el faro, en el sur de la isla, a unos 45 minutos en coche o guagua.",q:"Dunas de Maspalomas"},
  {cat:"sight",nm:"Excursión a Teror",m:["cultural", "foto"],d:"Pueblo de balcones de madera en las medianías, con la basílica de la Virgen del Pino, patrona de Gran Canaria.",q:"Teror Gran Canaria"},
  {cat:"comida",nm:"Kano 31",m:["gastro"],d:"Cocina canaria de temporada en la zona de Triana, con carta que cambia según el producto.",q:"Canarian cuisine"},
  {cat:"cena",nm:"Ribera del Río Miño",m:["gastro"],d:"Pescado y marisco traídos de Galicia, cerca de Las Canteras.",q:"Galician seafood"},
  {cat:"atardecer",nm:"Paseo de Las Canteras",m:["romantico", "relax"],kind:"barrio",d:"El paseo de la playa mira al oeste: el sol cae en el mar y, en días claros, se ve el Teide.",q:"Las Canteras sunset"},
  {cat:"atardecer",nm:"El Confital",m:["romantico", "foto"],kind:"playa",d:"La bahía de roca volcánica al norte de Las Canteras, más salvaje y tranquila, para ver el sol caer sobre el mar.",q:"El Confital Las Palmas"},
  {cat:"copas",nm:"Calles Pelota y Mendizábal",m:["fiesta", "gastro"],d:"Las calles de bares y terrazas de Vegueta; los jueves por la noche, la tradición de las tapas llena el barrio.",q:"Vegueta night"}
];
DB.ibiza=[
  {cat:"desayuno",nm:"Can Moreta",m:["gastro"],d:"Bar de toda la vida en el centro de Vila: desayunos, tapas y platos para compartir.",q:"Spanish tapas bar"},
  {cat:"sight",nm:"Dalt Vila",m:["cultural", "foto", "romantico"],kind:"barrio",d:"La ciudad alta dentro de las murallas renacentistas, Patrimonio de la Humanidad: cuestas de casas blancas, baluartes y vistas al puerto y a Formentera.",q:"Dalt Vila Ibiza"},
  {cat:"sight",nm:"Catedral de Ibiza",m:["cultural", "foto"],kind:"iglesia",d:"La catedral en lo más alto de Dalt Vila, con una explanada desde la que se ve toda la bahía.",q:"Ibiza Cathedral"},
  {cat:"sight",nm:"MACE, Museo de Arte Contemporáneo de Ibiza",m:["cultural"],kind:"museo",d:"Arte contemporáneo en un antiguo polvorín del baluarte, con restos fenicios bajo el suelo de cristal. Cerrado los lunes.",q:"MACE Ibiza"},
  {cat:"sight",nm:"Necrópolis del Puig des Molins",m:["cultural"],kind:"ruinas",d:"La necrópolis fenicio-púnica en una ladera de olivos, Patrimonio de la Humanidad, con su museo. Cerrada los lunes y festivos.",q:"Puig des Molins"},
  {cat:"sight",nm:"Mercat Vell",m:["compras", "foto"],kind:"mercado",d:"El mercado viejo neoclásico al pie de las murallas, con puestos de fruta y artesanía.",q:"Mercat Vell Ibiza"},
  {cat:"sight",nm:"Barrio de La Marina",m:["compras", "fiesta", "foto"],kind:"barrio",d:"El barrio del puerto, entre las murallas y los muelles: tiendas adlib, terrazas y el ambiente de la noche.",q:"La Marina Ibiza"},
  {cat:"sight",nm:"Playa de Talamanca",m:["relax"],kind:"playa",d:"Playa larga y tranquila al otro lado del puerto, con vistas a Dalt Vila, a 20 minutos andando.",q:"Talamanca Ibiza"},
  {cat:"sight",nm:"Platja d'en Bossa",m:["relax", "fiesta"],kind:"playa",d:"La playa más larga de la isla, con chiringuitos y los clubes de día, a 10 minutos del centro.",q:"Platja d'en Bossa"},
  {cat:"sight",nm:"Excursión a ses Salines",m:["relax", "foto"],kind:"playa",d:"Las salinas y la playa del Parque Natural de ses Salines, al sur, con agua clara y la torre de ses Portes al fondo.",q:"Ses Salines Ibiza"},
  {cat:"sight",nm:"Excursión a Formentera",m:["relax", "aventura", "romantico"],kind:"crucero",d:"La isla vecina, a media hora larga de ferry desde el puerto de Ibiza: playas de Illetes y Llevant, en bici o moto.",q:"Formentera Illetes"},
  {cat:"cena",nm:"La Gaia",m:["gastro", "romantico"],lux:true,d:"El restaurante de alta cocina del Ibiza Gran Hotel, con menús degustación. Reserva.",q:"fine dining"},
  {cat:"cena",nm:"Lydia's Downtown",m:["gastro"],d:"Hamburguesas con pan de brioche casero, costillas a la barbacoa y tarta de lima.",q:"barbecue ribs"},
  {cat:"atardecer",nm:"Mirador de Es Vedrà",m:["romantico", "foto", "aventura"],kind:"mirador",d:"El islote de Es Vedrà frente a los acantilados de Cala d'Hort, con el sol cayendo detrás.",q:"Es Vedra sunset"},
  {cat:"atardecer",nm:"Caló des Moro",m:["romantico", "fiesta"],kind:"playa",d:"Las rocas de la bahía de Sant Antoni, donde se juntan cientos de personas a aplaudir la puesta de sol.",q:"Sant Antoni sunset"},
  {cat:"disco",nm:"Pacha",m:["fiesta"],d:"El club de las cerezas, junto al puerto deportivo. Cada noche una fiesta y un DJ distintos: mira el calendario. En invierno el club grande cierra (a veces abre la sala pequeña los fines de semana).",q:"Pacha Ibiza"},
  {cat:"disco",nm:"Hï Ibiza",m:["fiesta"],d:"Club grande en Platja d'en Bossa, frente a Ushuaïa, con residencias de DJ casi cada noche de la semana en temporada.",q:"Hi Ibiza"},
  {cat:"disco",nm:"Amnesia",m:["fiesta"],d:"El club de Sant Rafel, a 10 minutos en coche, con su gran terraza. Solo en temporada, de mayo a mediados de octubre.",q:"Amnesia Ibiza"}
];
Object.assign(COORDS,{"Charcutería La Garriga":[28.46799,-16.25205],"Mercado Nuestra Señora de África":[28.46359,-16.25135],"MUNA, Museo de Naturaleza y Arqueología":[28.46387,-16.24948],"TEA Tenerife Espacio de las Artes":[28.46389,-16.25056],"Auditorio de Tenerife":[28.45607,-16.25124],"Palmetum":[28.45288,-16.25624],"Parque García Sanabria":[28.4724,-16.25418],"Plaza de España de Santa Cruz":[28.46707,-16.24671],"Iglesia de la Concepción de Santa Cruz":[28.46438,-16.24893],"Playa de Las Teresitas":[28.50793,-16.18737],"Excursión a La Laguna":[28.48577,-16.31594],"Excursión al macizo de Anaga":[28.50349,-16.19286],"Excursión al Teide":[28.26225,-16.63236],"Bodeguita Canaria":[28.46596,-16.24952],"La Hierbita":[28.46611,-16.24974],"Mirador de Jardina":[28.52397,-16.28819],"Mirador Pico del Inglés":[28.53253,-16.26379],"Calle La Noria":[28.46481,-16.24991],"Casa de Colón":[28.10138,-15.41411],"Catedral de Santa Ana de Las Palmas":[28.10083,-15.41473],"Barrio de Vegueta":[28.09936,-15.41447],"Museo Canario":[28.09959,-15.41536],"CAAM, Centro Atlántico de Arte Moderno":[28.10086,-15.41362],"Mercado de Vegueta":[28.10258,-15.41342],"Calle Mayor de Triana":[28.10528,-15.41595],"Playa de Las Canteras":[28.13955,-15.43663],"Auditorio Alfredo Kraus":[28.13021,-15.44901],"Castillo de la Luz":[28.14864,-15.4248],"Jardín Botánico Canario Viera y Clavijo":[28.06441,-15.46231],"Excursión al Roque Nublo":[27.97082,-15.6126],"Excursión a las dunas de Maspalomas":[27.74388,-15.5829],"Excursión a Teror":[28.0593,-15.54781],"Kano 31":[28.10505,-15.41692],"Ribera del Río Miño":[28.13509,-15.43651],"Paseo de Las Canteras":[28.14211,-15.4339],"El Confital":[28.15945,-15.43543],"Calles Pelota y Mendizábal":[28.1018,-15.41299],"Can Moreta":[38.91191,1.42979],"Dalt Vila":[38.90739,1.43579],"Catedral de Ibiza":[38.90664,1.43671],"MACE, Museo de Arte Contemporáneo de Ibiza":[38.90836,1.43631],"Necrópolis del Puig des Molins":[38.90533,1.4291],"Mercat Vell":[38.90893,1.4367],"Barrio de La Marina":[38.90954,1.43699],"Playa de Talamanca":[38.91547,1.45255],"Platja d'en Bossa":[38.88549,1.40702],"Excursión a ses Salines":[38.84107,1.39186],"Excursión a Formentera":[38.7344,1.41508],"La Gaia":[38.91649,1.44153],"Lydia's Downtown":[38.90997,1.43252],"Mirador de Es Vedrà":[38.88987,1.22458],"Caló des Moro":[38.98522,1.29667],"Pacha":[38.91844,1.44332],"Hï Ibiza":[38.88599,1.40386],"Amnesia":[38.94766,1.40823]});
if(!LOCALES.IC)LOCALES.IC=Object.assign({},LOCALES.ES,{n:"España (Canarias)",tz:0});
Object.assign(KEYCC,{santacruzdetenerife:"IC",laspalmas:"IC",ibiza:"ES"});
Object.assign(INFO_MAS.country,{"España (Canarias)":["Español","Tipo C y F · 230V"],"España (Baleares)":["Español y catalán","Tipo C y F · 230V"],"Portugal (Madeira)":["Portugués","Tipo C y F · 230V"],"Portugal (Algarve)":["Portugués","Tipo C y F · 230V"]});
Object.assign(FARES,{santacruzdetenerife:"guagua de TITSA y tranvía (bono Ten+ en el móvil o tarjeta)",laspalmas:"guagua amarilla de Guaguas Municipales; a la isla, Global",ibiza:"bus urbano y de la isla (Alsa); taxis caros en verano"});
Object.assign(CURR,{santacruzdetenerife:{eur:1,mult:.8},laspalmas:{eur:1,mult:.8},ibiza:{eur:1,mult:1.25}});
Object.assign(ALIAS,{"santa cruz de tenerife":"santacruzdetenerife",tenerife:"santacruzdetenerife","isla de tenerife":"santacruzdetenerife","las palmas de gran canaria":"laspalmas","las palmas":"laspalmas","gran canaria":"laspalmas","isla de gran canaria":"laspalmas",ibiza:"ibiza",eivissa:"ibiza","ibiza ciudad":"ibiza","ibiza town":"ibiza","isla de ibiza":"ibiza"});
Object.assign(AUXQ,{santacruzdetenerife:"Santa Cruz de Tenerife",laspalmas:"Las Palmas de Gran Canaria",ibiza:"Ibiza (town)"});
if(!DESTINOS.some(d=>d.n==="Santa Cruz de Tenerife"))DESTINOS.push({n:"Santa Cruz de Tenerife",c:"España (Canarias)",fl:"🇪🇸",key:"santacruzdetenerife"});
if(!DESTINOS.some(d=>d.n==="Las Palmas de Gran Canaria"))DESTINOS.push({n:"Las Palmas de Gran Canaria",c:"España (Canarias)",fl:"🇪🇸",key:"laspalmas"});
if(!DESTINOS.some(d=>d.n==="Ibiza"))DESTINOS.push({n:"Ibiza",c:"España (Baleares)",fl:"🇪🇸",key:"ibiza"});
Object.assign(TRANSIT,{
  santacruzdetenerife:"El centro se hace andando. Tranvía a La Laguna; guagua a Las Teresitas y a Anaga (pocas frecuencias). Para el Teide y los miradores de Anaga, mejor coche o excursión. Canarias va una hora por detrás de la Península.",
  laspalmas:"Vegueta, Triana y Las Canteras están a 15-20 minutos en guagua. Para el Roque Nublo, Teror o Maspalomas, coche o guaguas Global. Canarias va una hora por detrás de la Península.",
  ibiza:"Dalt Vila, La Marina y el puerto se hacen andando. Bus a Platja d'en Bossa, Sant Antoni y ses Salines; ferry a Formentera desde el puerto. De noviembre a abril muchos negocios cierran.",
});
CLOSED.push([/^tea tenerife espacio de las artes$/i,1,"los lunes (salvo festivos)"],[/^mace, museo de arte contempor[aá]neo de ibiza$/i,1,"los lunes"],[/necr[oó]polis del puig des molins/i,1,"los lunes y festivos"]);
HOURS.unshift([/mercado nuestra se[nñ]ora de [aá]frica/i,"07:00","14:00"],[/^palmetum$/i,"10:00","17:00"],[/^casa de col[oó]n$/i,"10:00","18:00"],[/^museo canario$/i,"10:00","20:00"]);
BOOK.push([/excursi[oó]n al teide/i,"semanas","Teleférico con billete en volcanoteide.com; subir al pico pide permiso del Parque Nacional (las reservas abren cada lunes para los 56 días siguientes)."],[/excursi[oó]n al roque nublo/i,"unos días","De 9:00 a 17:00, reserva gratuita en la web del Cabildo (60 personas por hora)."],[/^la gaia$/i,"semanas",""]);
DURX.push([/excursi[oó]n al teide/i,420],[/excursi[oó]n al macizo de anaga/i,360],[/excursi[oó]n a la laguna/i,240],[/excursi[oó]n al roque nublo/i,300],[/excursi[oó]n a formentera/i,480],[/^dalt vila$/i,150],[/^palmetum$/i,90]);
HILLHOW.push([/^dalt vila$/i,"Andando desde el Portal de ses Taules: cuestas y escaleras hasta la catedral."],[/mirador pico del ingl[eé]s|mirador de jardina/i,"En coche por la carretera de Anaga desde La Laguna (unos 20 minutos)."],[/excursi[oó]n al roque nublo/i,"Lanzadera desde Cruz de Los Llanos o Tejeda y unos 30 minutos de sendero."]);
CLUBN.push([/^pacha$/i,[0,1,2,3,4,5,6],"cada noche una fiesta distinta en temporada: mira su calendario",[4,5,6,7,8,9,10]],[/^h[iï] ibiza$/i,[0,1,2,3,4,5,6],"en temporada, casi todas las noches (mira su calendario)",[4,5,6,7,8,9,10]],[/^amnesia$/i,[0,1,2,3,4,5,6],"en temporada, casi todas las noches (mira su calendario)",[5,6,7,8,9,10]]);
Object.assign(VENUEX,{
  "Mercado Nuestra Señora de África":{busy:"Sábado y domingo por la mañana, con ambiente de bares.",bring:"Ganas de probar mojo y queso: muchos puestos dan a probar.",price:"Gratis",tip:"Ve antes del mediodía: a las 14:00 cierra."},
  "Dalt Vila":{busy:"Al atardecer en verano y cuando llegan cruceros.",bring:"Calzado cómodo: todo son cuestas empedradas.",price:"Gratis",tip:"Sube por el Portal de ses Taules y baja por el baluarte de Santa Llúcia, con vistas al puerto."},
});
Object.assign(INFO_MAS.best,{santacruzdetenerife:["Todo el año (primavera y otoño, lo más agradable)","18° – 27°"],laspalmas:["Todo el año (primavera y otoño, lo más agradable)","19° – 26°"],ibiza:["May – Jun · Sep – Oct","21° – 29°"]});
Object.assign(INFO_MAS.cur,{santacruzdetenerife:"Euro (€)",laspalmas:"Euro (€)",ibiza:"Euro (€)"});
Object.assign(GUIDE_REV,{santacruzdetenerife:"nov. 2026",laspalmas:"nov. 2026",ibiza:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Segovia, Zaragoza y Alicante — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.segovia=[
  {cat:"sight",nm:"Acueducto de Segovia",m:["foto", "cultural"],kind:"monumento",d:"El acueducto romano de granito sin argamasa que cruza la plaza del Azoguejo. Gratis y siempre a la vista; sube las escaleras de su lado para verlo desde arriba.",q:"Aqueduct of Segovia"},
  {cat:"sight",nm:"Alcázar de Segovia",m:["cultural", "foto", "romantico"],kind:"palacio",d:"El castillo sobre la roca donde se juntan el Eresma y el Clamores, con salones reales y la torre de Juan II para ver la sierra. Abre todos los días.",q:"Alcazar of Segovia"},
  {cat:"sight",nm:"Catedral de Segovia",m:["cultural", "foto"],kind:"iglesia",d:"Catedral gótica del siglo XVI en lo alto de la Plaza Mayor. La subida a la torre es con visita guiada a horas fijas.",q:"Segovia Cathedral"},
  {cat:"sight",nm:"Plaza Mayor de Segovia",m:["foto", "gastro"],kind:"plaza",d:"El centro de la ciudad, con el ábside de la catedral, el teatro Juan Bravo y terrazas.",q:"Plaza Mayor Segovia"},
  {cat:"sight",nm:"Real Casa de Moneda de Segovia",m:["cultural"],kind:"museo",d:"La fábrica de moneda que mandó construir Felipe II, movida por el agua del Eresma, con su museo y el centro de interpretación del acueducto. Cerrada los lunes y martes.",q:"Real Casa de Moneda Segovia"},
  {cat:"sight",nm:"Iglesia de la Vera Cruz",m:["cultural", "foto"],kind:"iglesia",d:"Iglesia románica de doce lados del siglo XIII, fuera de las murallas, con vistas al Alcázar. Cerrada los lunes (en invierno, también los martes: confírmalo).",q:"Iglesia de la Vera Cruz Segovia"},
  {cat:"sight",nm:"Casa-Museo de Antonio Machado",m:["cultural"],kind:"museo",d:"La pensión donde vivió el poeta cuando daba clases en Segovia, con su habitación tal cual. Visita guiada en castellano.",q:"Casa Museo Antonio Machado Segovia"},
  {cat:"sight",nm:"Museo de Arte Contemporáneo Esteban Vicente",m:["cultural"],kind:"museo",d:"La obra del pintor abstracto segoviano en un palacio de Enrique IV con capilla mudéjar. Cerrado los lunes.",q:"Museo Esteban Vicente"},
  {cat:"sight",nm:"Judería de Segovia",m:["cultural", "foto"],kind:"barrio",d:"Las calles de la antigua aljama, con el centro didáctico de la Judería y la antigua sinagoga (hoy iglesia del Corpus Christi).",q:"Juderia Segovia"},
  {cat:"sight",nm:"Excursión a La Granja de San Ildefonso",m:["cultural", "relax", "foto"],kind:"palacio",d:"El palacio de verano de Felipe V, a 20 minutos, con jardines y fuentes monumentales que se encienden algunos días de primavera y verano (mira el calendario de Patrimonio Nacional). El palacio cierra los lunes: confírmalo.",q:"La Granja de San Ildefonso"},
  {cat:"comida",nm:"Mesón de Cándido",m:["gastro"],d:"El mesón del cochinillo asado al pie del acueducto, que se trincha con el canto de un plato. Reserva.",q:"cochinillo asado Segovia"},
  {cat:"cena",nm:"Restaurante José María",m:["gastro"],d:"Asador clásico junto a la Plaza Mayor: cochinillo, cordero y judiones de La Granja.",q:"judiones de La Granja"},
  {cat:"atardecer",nm:"Mirador de la Pradera de San Marcos",m:["romantico", "foto"],kind:"mirador",d:"La pradera bajo la Vera Cruz desde donde el Alcázar parece la proa de un barco.",q:"Alcazar Segovia from San Marcos"},
  {cat:"atardecer",nm:"Mirador de la Canaleja",m:["romantico", "foto"],kind:"mirador",d:"Mirador de la muralla sur, con el barrio de San Millán y la sierra de Guadarrama al fondo.",q:"Segovia viewpoint"}
];
DB.zaragoza=[
  {cat:"sight",nm:"Basílica del Pilar",m:["cultural", "foto"],kind:"iglesia",d:"La basílica barroca de cúpulas de tejas de colores junto al Ebro, con frescos de Goya. Entrada libre; la torre con ascensor, aparte.",q:"Basilica del Pilar Zaragoza"},
  {cat:"sight",nm:"Plaza del Pilar",m:["foto"],kind:"plaza",d:"La gran plaza peatonal entre el Pilar, La Seo y la Lonja, con la fuente de la Hispanidad.",q:"Plaza del Pilar Zaragoza"},
  {cat:"sight",nm:"La Seo",m:["cultural", "foto"],kind:"iglesia",d:"La catedral del Salvador, con su muro mudéjar de ladrillo y azulejo (Patrimonio de la Humanidad) y el Museo de Tapices. Abre todos los días.",q:"La Seo Zaragoza"},
  {cat:"sight",nm:"Palacio de la Aljafería",m:["cultural", "foto"],kind:"palacio",d:"El palacio musulmán del siglo XI con patio de arcos entrelazados, luego palacio de los Reyes Católicos y hoy sede de las Cortes de Aragón.",q:"Aljaferia Palace"},
  {cat:"sight",nm:"Museo del Teatro de Caesaraugusta",m:["cultural"],kind:"museo",d:"Las gradas del teatro romano, bajo una gran cubierta, y el museo que lo explica. Cerrado los lunes.",q:"Teatro romano Caesaraugusta"},
  {cat:"sight",nm:"Museo del Foro de Caesaraugusta",m:["cultural"],kind:"museo",d:"Los restos del foro romano bajo la plaza de La Seo, con las cloacas y el mercado. Cerrado los lunes.",q:"Foro Caesaraugusta"},
  {cat:"sight",nm:"Museo Goya",m:["cultural"],kind:"museo",d:"Pinturas y la serie completa de grabados de Goya en un palacio renacentista, reabierto en octubre de 2026 tras su renovación. Cerrado los lunes.",q:"Museo Goya Zaragoza"},
  {cat:"sight",nm:"Puente de Piedra",m:["foto", "romantico"],kind:"puente",d:"El puente sobre el Ebro con los leones, desde donde se ve la mejor estampa del Pilar.",q:"Puente de Piedra Zaragoza"},
  {cat:"sight",nm:"El Tubo",m:["gastro", "fiesta"],kind:"barrio",d:"El laberinto de callejones entre Estébanes y Libertad donde cada bar tiene su tapa.",q:"El Tubo Zaragoza tapas"},
  {cat:"sight",nm:"Mercado Central de Zaragoza",m:["gastro", "compras"],kind:"mercado",d:"El mercado modernista de hierro y cristal, renovado en 2020. De lunes a viernes de 9:00 a 14:00 y de 17:00 a 20:00 (el fin de semana, confirma).",q:"Mercado Central Zaragoza"},
  {cat:"sight",nm:"Parque Grande José Antonio Labordeta",m:["relax"],kind:"parque",d:"El gran parque de la ciudad, con la escalinata, el jardín botánico y paseos bajo los árboles.",q:"Parque Grande Zaragoza"},
  {cat:"comida",nm:"Casa Pascualillo",m:["gastro"],d:"Bar de tapas de la calle Libertad, en El Tubo, abierto desde 1939.",q:"tapas Zaragoza"},
  {cat:"cena",nm:"Doña Casta",m:["gastro", "fiesta"],d:"La taberna de las croquetas de El Tubo, grandes y de muchos sabores.",q:"croquetas"},
  {cat:"copas",nm:"Bodegas Almau",m:["gastro", "fiesta"],d:"Bodega antigua de El Tubo, famosa por sus anchoas y su carta de vinos.",q:"anchoas"}
];
DB.alicante=[
  {cat:"sight",nm:"Castillo de Santa Bárbara",m:["foto", "cultural"],kind:"mirador",d:"La fortaleza en lo alto del monte Benacantil, con toda la bahía a los pies. Se sube en ascensor desde la playa del Postiguet o andando por el barrio de Santa Cruz.",q:"Castillo de Santa Barbara Alicante"},
  {cat:"sight",nm:"MARQ, Museo Arqueológico de Alicante",m:["cultural"],kind:"museo",d:"Museo arqueológico moderno y muy visual, de los íberos a la Edad Media. Cerrado los lunes.",q:"MARQ Alicante"},
  {cat:"sight",nm:"Explanada de España",m:["relax", "foto"],kind:"barrio",d:"El paseo de palmeras junto al puerto, con su suelo de mosaico ondulado.",q:"Explanada de Espana Alicante"},
  {cat:"sight",nm:"Barrio de Santa Cruz de Alicante",m:["foto"],kind:"barrio",d:"Casitas blancas, macetas y escaleras en la ladera del castillo, sobre el casco antiguo.",q:"Barrio Santa Cruz Alicante"},
  {cat:"sight",nm:"Basílica de Santa María de Alicante",m:["cultural"],kind:"iglesia",d:"La iglesia más antigua de la ciudad, gótica con fachada barroca, levantada sobre la antigua mezquita.",q:"Basilica Santa Maria Alicante"},
  {cat:"sight",nm:"Concatedral de San Nicolás",m:["cultural"],kind:"iglesia",d:"La concatedral renacentista del casco antiguo, con su cúpula azul y un claustro tranquilo.",q:"Concatedral San Nicolas Alicante"},
  {cat:"sight",nm:"Playa del Postiguet",m:["relax"],kind:"playa",d:"La playa del centro, a los pies del castillo y junto a la Explanada.",q:"Playa del Postiguet"},
  {cat:"sight",nm:"Playa de San Juan",m:["relax", "aventura"],kind:"playa",d:"Siete kilómetros de arena fina al norte de la ciudad, a 20 minutos en tranvía.",q:"Playa de San Juan Alicante"},
  {cat:"sight",nm:"Mercado Central de Alicante",m:["gastro", "compras"],kind:"mercado",d:"El mercado modernista de la avenida Alfonso X el Sabio: pescado, salazones y puestos para el aperitivo. Los domingos, cerrado (salvo aperturas especiales).",q:"Mercado Central Alicante"},
  {cat:"sight",nm:"Excursión a la isla de Tabarca",m:["relax", "aventura"],kind:"crucero",d:"La pequeña isla amurallada con reserva marina, buena para nadar y comer caldero. Barcos desde el puerto de Alicante y desde Santa Pola; los horarios cambian según la temporada.",q:"Isla de Tabarca"},
  {cat:"comida",nm:"Nou Manolín",m:["gastro"],d:"Un clásico de la ciudad desde 1971, con una barra famosa para tapear y arroces.",q:"arroz alicantino"},
  {cat:"cena",nm:"Piripi",m:["gastro"],lux:true,d:"Arrocería con pescado y marisco de las lonjas de la zona: gamba roja y arroces.",q:"arroz a banda"},
  {cat:"atardecer",nm:"Paseo del puerto de Alicante",m:["romantico", "relax"],kind:"barrio",d:"El paseo por los muelles del puerto deportivo, con el castillo iluminado detrás al caer la tarde.",q:"Alicante port sunset"}
];
Object.assign(COORDS,{"Acueducto de Segovia":[40.94361,-4.1093],"Alcázar de Segovia":[40.95248,-4.13218],"Catedral de Segovia":[40.95012,-4.12538],"Plaza Mayor de Segovia":[40.95033,-4.12399],"Real Casa de Moneda de Segovia":[40.95432,-4.12852],"Iglesia de la Vera Cruz":[40.95569,-4.13224],"Casa-Museo de Antonio Machado":[40.95167,-4.12592],"Museo de Arte Contemporáneo Esteban Vicente":[40.9493,-4.12111],"Judería de Segovia":[40.94946,-4.12445],"Excursión a La Granja de San Ildefonso":[40.89817,-4.00453],"Mesón de Cándido":[40.94766,-4.11789],"Restaurante José María":[40.9505,-4.12273],"Mirador de la Pradera de San Marcos":[40.95444,-4.13416],"Mirador de la Canaleja":[40.94778,-4.12041],"Basílica del Pilar":[41.65677,-0.87852],"Plaza del Pilar":[41.6563,-0.87894],"La Seo":[41.65465,-0.87566],"Palacio de la Aljafería":[41.65649,-0.89666],"Museo del Teatro de Caesaraugusta":[41.65254,-0.87739],"Museo del Foro de Caesaraugusta":[41.65518,-0.87629],"Museo Goya":[41.65481,-0.87817],"Puente de Piedra":[41.65719,-0.87534],"El Tubo":[41.65282,-0.87928],"Mercado Central de Zaragoza":[41.65611,-0.88288],"Parque Grande José Antonio Labordeta":[41.6332,-0.89509],"Casa Pascualillo":[41.65322,-0.88051],"Doña Casta":[41.65349,-0.88014],"Bodegas Almau":[41.65339,-0.88001],"Castillo de Santa Bárbara":[38.34911,-0.47751],"MARQ, Museo Arqueológico de Alicante":[38.35388,-0.47621],"Explanada de España":[38.34314,-0.48329],"Barrio de Santa Cruz de Alicante":[38.34814,-0.48615],"Basílica de Santa María de Alicante":[38.34621,-0.47921],"Concatedral de San Nicolás":[38.34562,-0.48234],"Playa del Postiguet":[38.3462,-0.47631],"Playa de San Juan":[38.3703,-0.40977],"Mercado Central de Alicante":[38.34814,-0.48615],"Excursión a la isla de Tabarca":[38.16492,-0.47317],"Nou Manolín":[38.34529,-0.48512],"Piripi":[38.34228,-0.49402],"Paseo del puerto de Alicante":[38.32829,-0.49471]});
Object.assign(KEYCC,{segovia:"ES",zaragoza:"ES",alicante:"ES"});
Object.assign(FARES,{segovia:"bus urbano de Segovia; a La Granja, bus interurbano",zaragoza:"bus y tranvía de Zaragoza (tarjeta Bus o pago con tarjeta)",alicante:"TRAM d'Alacant y bus urbano"});
Object.assign(CURR,{segovia:{eur:1,mult:.85},zaragoza:{eur:1,mult:.8},alicante:{eur:1,mult:.85}});
Object.assign(ALIAS,{segovia:"segovia","segovia espana":"segovia",zaragoza:"zaragoza",saragossa:"zaragoza","zaragoza espana":"zaragoza",alicante:"alicante",alacant:"alicante","alicante espana":"alicante"});
Object.assign(AUXQ,{segovia:"Segovia",zaragoza:"Zaragoza",alicante:"Alicante"});
if(!DESTINOS.some(d=>d.n==="Segovia"))DESTINOS.push({n:"Segovia",c:"España",fl:"🇪🇸",key:"segovia"});
if(!DESTINOS.some(d=>d.n==="Zaragoza"))DESTINOS.push({n:"Zaragoza",c:"España",fl:"🇪🇸",key:"zaragoza"});
if(!DESTINOS.some(d=>d.n==="Alicante"))DESTINOS.push({n:"Alicante",c:"España",fl:"🇪🇸",key:"alicante"});
Object.assign(TRANSIT,{
  segovia:"El casco antiguo se hace andando, del acueducto al Alcázar (con cuestas). Bus a La Granja. Desde Madrid, AVE de media hora a la estación Segovia-Guiomar, lejos del centro: bus urbano al acueducto.",
  zaragoza:"El casco, El Tubo, el Pilar y La Seo se hacen andando. Tranvía por el eje norte-sur; bus a la Aljafería y al Parque Grande.",
  alicante:"El centro, la Explanada y el Postiguet se hacen andando; ascensor al castillo desde la playa. TRAM a la playa de San Juan. Barcos a Tabarca desde el puerto.",
});
CLOSED.push([/^real casa de moneda de segovia$/i,[1,2],"los lunes y martes"],[/^iglesia de la vera cruz$/i,[1,2],"los lunes y, de noviembre a marzo, también los martes"],[/museo de arte contempor[aá]neo esteban vicente/i,1,"los lunes"],[/museo del teatro de caesaraugusta/i,1,"los lunes"],[/museo del foro de caesaraugusta/i,1,"los lunes"],[/^museo goya$/i,1,"los lunes"],[/^marq, museo arqueol[oó]gico de alicante$/i,1,"los lunes"],[/^mercado central de alicante$/i,0,"los domingos"]);
HOURS.unshift([/^alc[aá]zar de segovia$/i,"10:00","19:30","18:00"],[/^mercado central de zaragoza$/i,"09:00","20:00"],[/museo del teatro de caesaraugusta/i,"10:00","19:00"],[/^marq, museo arqueol[oó]gico de alicante$/i,"10:00","19:00"]);
BOOK.push([/^mes[oó]n de c[aá]ndido$/i,"unos días",""]);
DURX.push([/^alc[aá]zar de segovia$/i,90],[/la granja de san ildefonso/i,240],[/^bas[ií]lica del pilar$/i,60],[/palacio de la aljafer[ií]a/i,90],[/isla de tabarca/i,360],[/^castillo de santa b[aá]rbara$/i,90]);
HILLHOW.push([/^castillo de santa b[aá]rbara$/i,"Ascensor desde la playa del Postiguet (avenida de Jovellanos) o a pie por el barrio de Santa Cruz."],[/mirador de la pradera de san marcos/i,"Bajando a pie desde el Alcázar por la cuesta de los Hoyos o el camino del río (unos 15 minutos)."]);
Object.assign(VENUEX,{
  "Alcázar de Segovia":{busy:"Los fines de semana y puentes, sobre todo a media mañana.",bring:"Calzado cómodo: la torre de Juan II se sube por una escalera estrecha.",price:"Entrada de pago (palacio, museo y torre por separado o juntos)",tip:"Ve a primera hora y baja luego a la pradera de San Marcos para verlo desde abajo."},
  "Basílica del Pilar":{busy:"Domingos y el 12 de octubre (Fiestas del Pilar).",bring:"Ropa respetuosa: es un templo en uso.",price:"Gratis (la torre, de pago)",tip:"Cruza luego el Puente de Piedra para la foto con las cúpulas reflejadas en el Ebro."},
});
Object.assign(INFO_MAS.best,{segovia:["Abr – Jun · Sep – Oct","12° – 25°"],zaragoza:["Abr – Jun · Sep – Oct (Fiestas del Pilar, en torno al 12 de octubre)","14° – 27°"],alicante:["Abr – Jun · Sep – Oct (Hogueras, del 20 al 24 de junio)","20° – 28°"]});
Object.assign(INFO_MAS.cur,{segovia:"Euro (€)",zaragoza:"Euro (€)",alicante:"Euro (€)"});
Object.assign(GUIDE_REV,{segovia:"nov. 2026",zaragoza:"nov. 2026",alicante:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Estrasburgo, Toulouse y Annecy — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.estrasburgo=[
  {cat:"sight",nm:"Catedral de Estrasburgo",m:["cultural", "foto"],kind:"iglesia",d:"La catedral gótica de arenisca rosa, con su única torre, el reloj astronómico y la plataforma a 66 metros a la que se sube por escaleras.",q:"Strasbourg Cathedral"},
  {cat:"sight",nm:"La Petite France",m:["foto", "romantico"],kind:"barrio",d:"El barrio de los curtidores y molineros: casas de entramado sobre los canales del Ill y puentes giratorios.",q:"Petite France Strasbourg"},
  {cat:"sight",nm:"Ponts Couverts y presa Vauban",m:["foto"],kind:"puente",d:"Las tres torres medievales sobre el Ill y, enfrente, la terraza de la presa Vauban con la vista de la Petite France.",q:"Ponts Couverts Strasbourg"},
  {cat:"sight",nm:"Palais Rohan",m:["cultural"],kind:"palacio",d:"El palacio de los obispos junto a la catedral, con tres museos: artes decorativas, bellas artes y arqueología. Las artes decorativas y la arqueología cierran los martes.",q:"Palais Rohan Strasbourg"},
  {cat:"sight",nm:"Museo de la Obra de Nuestra Señora",m:["cultural"],kind:"museo",d:"Las esculturas originales y vidrieras de la catedral, en una casa medieval a sus pies. Confirma el día de cierre en la web de los museos.",q:"Musee de l'Oeuvre Notre-Dame"},
  {cat:"sight",nm:"MAMCS, Museo de Arte Moderno y Contemporáneo de Estrasburgo",m:["cultural"],kind:"museo",d:"Arte de 1870 a hoy junto al río, con obra de Arp, Kandinsky y Gustave Doré. Cerrado los lunes.",q:"MAMCS Strasbourg"},
  {cat:"sight",nm:"Museo Histórico de Estrasburgo",m:["cultural"],kind:"museo",d:"La historia de la ciudad en la antigua carnicería, con una gran maqueta en relieve de 1727. Cerrado los lunes.",q:"Musee Historique Strasbourg"},
  {cat:"sight",nm:"Neustadt y plaza de la República",m:["foto", "relax"],kind:"barrio",d:"El barrio alemán de finales del siglo XIX, Patrimonio de la Humanidad: avenidas, el palacio del Rin y la universidad.",q:"Place de la Republique Strasbourg"},
  {cat:"sight",nm:"Parlamento Europeo de Estrasburgo",m:["cultural"],kind:"monumento",d:"La sede del Parlamento Europeo junto al Ill; el centro de visitantes (Parlamentarium Simone Veil) explica cómo funciona.",q:"European Parliament Strasbourg"},
  {cat:"sight",nm:"Parque de la Orangerie",m:["relax", "romantico"],kind:"parque",d:"El parque más antiguo de la ciudad, con lago, barcas y nidos de cigüeñas, frente a las instituciones europeas.",q:"Parc de l'Orangerie"},
  {cat:"sight",nm:"Mercado de Navidad de Estrasburgo",m:["romantico", "gastro", "compras"],kind:"plaza",d:"El Christkindelsmärik, uno de los mercados navideños más antiguos de Europa, repartido por las plazas del centro. En 2026, del 27 de noviembre al 24 de diciembre.",q:"Strasbourg Christmas market"},
  {cat:"sight",nm:"Excursión a Colmar",m:["foto", "romantico", "gastro"],d:"La ciudad alsaciana de casas de colores y la Petite Venise, a 30 minutos en tren.",q:"Colmar Petite Venise"},
  {cat:"comida",nm:"Chez Yvonne",m:["gastro"],d:"Winstub clásica junto a la catedral: chucrut, baeckeoffe y tarte flambée. Reserva.",q:"choucroute garnie"},
  {cat:"cena",nm:"Maison Kammerzell",m:["gastro", "romantico"],d:"La casa de entramado tallado más famosa de la plaza de la catedral, con cocina alsaciana.",q:"Maison Kammerzell"},
  {cat:"atardecer",nm:"Terraza de la presa Vauban",m:["romantico", "foto"],kind:"mirador",d:"Desde lo alto de la presa, la Petite France y las torres de los Ponts Couverts con la última luz.",q:"Barrage Vauban sunset"}
];
DB.toulouse=[
  {cat:"sight",nm:"Plaza del Capitolio",m:["foto", "cultural"],kind:"plaza",d:"La gran plaza de la «ciudad rosa», con el ayuntamiento de ladrillo y la cruz occitana en el suelo. Dentro del Capitole se ve gratis la Salle des Illustres.",q:"Place du Capitole Toulouse"},
  {cat:"sight",nm:"Basílica de Saint-Sernin",m:["cultural", "foto"],kind:"iglesia",d:"La gran iglesia románica de ladrillo del Camino de Santiago, Patrimonio de la Humanidad, con su campanario octogonal. Se visita sin billete.",q:"Basilique Saint-Sernin"},
  {cat:"sight",nm:"Convento de los Jacobinos",m:["cultural", "foto"],kind:"iglesia",d:"La iglesia gótica con la «palmera», una columna de la que salen veintidós nervios, y un claustro tranquilo. De 10:00 a 18:00; cerrado los lunes y los jueves solo entran grupos con reserva.",q:"Couvent des Jacobins Toulouse"},
  {cat:"sight",nm:"Museo de los Agustinos",m:["cultural"],kind:"museo",d:"El museo de bellas artes en un convento gótico, reabierto en diciembre de 2025 tras años de obras, con su claustro y las gárgolas.",q:"Musee des Augustins Toulouse"},
  {cat:"sight",nm:"Fundación Bemberg",m:["cultural"],kind:"museo",d:"Pintura de Bonnard, Monet o Cranach en el Hôtel d'Assézat, un palacete renacentista de un comerciante de pastel, reabierto en 2024.",q:"Hotel d'Assezat Toulouse"},
  {cat:"sight",nm:"Pont Neuf de Toulouse",m:["foto", "romantico"],kind:"puente",d:"El puente de ladrillo sobre el Garona, con sus «ojos» sobre los pilares.",q:"Pont Neuf Toulouse"},
  {cat:"sight",nm:"Mercado Victor Hugo",m:["gastro", "compras"],kind:"mercado",d:"El mercado cubierto de la ciudad: quesos, foie y salchicha de Toulouse, con restaurantes en el piso de arriba para comer lo de abajo. De martes a domingo por la mañana; cerrado los lunes.",q:"Marche Victor Hugo Toulouse"},
  {cat:"sight",nm:"Cité de l'espace",m:["aventura", "cultural"],kind:"museo",d:"El parque del espacio, con una Ariane 5 de tamaño real, la estación Mir y un planetario, a las afueras. Mira el calendario de apertura en su web.",q:"Cite de l'espace Toulouse"},
  {cat:"sight",nm:"Canal du Midi",m:["relax", "romantico"],kind:"parque",d:"El canal del siglo XVII, Patrimonio de la Humanidad, con caminos bajo los plátanos para pasear o ir en bici.",q:"Canal du Midi Toulouse"},
  {cat:"sight",nm:"Excursión a Carcasona",m:["cultural", "foto"],d:"La ciudadela amurallada medieval, a una hora en tren.",q:"Carcassonne Cite"},
  {cat:"comida",nm:"Restaurante del Mercado Victor Hugo",m:["gastro"],d:"Los restaurantes del primer piso del mercado: menú del día con producto del mercado, como la salchicha de Toulouse.",q:"saucisse de Toulouse"},
  {cat:"atardecer",nm:"Quai de la Daurade",m:["romantico", "relax", "fiesta"],kind:"barrio",d:"Los muelles de ladrillo junto al Garona, donde se sienta media ciudad al atardecer mirando el Pont Neuf.",q:"Quai de la Daurade sunset"},
  {cat:"atardecer",nm:"Prairie des Filtres",m:["relax", "romantico"],kind:"parque",d:"El parque de la otra orilla, con el sol cayendo sobre el Garona y la cúpula de La Grave.",q:"Prairie des Filtres"}
];
DB.annecy=[
  {cat:"sight",nm:"Palais de l'Isle",m:["foto", "cultural"],kind:"museo",d:"La antigua prisión en forma de barco en medio del canal del Thiou, símbolo de la ciudad, con un pequeño museo. Cerrado los martes.",q:"Palais de l'Isle Annecy"},
  {cat:"sight",nm:"Casco antiguo de Annecy",m:["foto", "romantico", "compras"],kind:"barrio",d:"Calles con soportales y canales con flores, entre el Thiou y el castillo.",q:"Annecy old town"},
  {cat:"sight",nm:"Castillo de Annecy",m:["cultural", "foto"],kind:"museo",d:"El castillo de los condes de Ginebra sobre el casco antiguo, con museo y vista sobre los tejados. Comparte entrada con el Palais de l'Isle.",q:"Chateau d'Annecy"},
  {cat:"sight",nm:"Jardines de Europa y Puente de los Amores",m:["romantico", "relax"],kind:"parque",d:"El parque junto al lago y el pequeño puente sobre el canal del Vassé, con el lago y las montañas al fondo.",q:"Pont des Amours Annecy"},
  {cat:"sight",nm:"Paseo en barco por el lago de Annecy",m:["relax", "romantico", "foto"],kind:"crucero",d:"Cruceros de una hora o del lago entero desde el muelle del centro, con las montañas reflejadas en el agua.",q:"Lake Annecy boat"},
  {cat:"sight",nm:"Playa de Annecy (Plage d'Albigny)",m:["relax"],kind:"playa",d:"La playa de césped de la ciudad, en la orilla de Annecy-le-Vieux, para bañarse en el lago en verano.",q:"Plage d'Albigny"},
  {cat:"sight",nm:"Excursión al Semnoz",m:["aventura", "foto"],d:"La montaña de Annecy, a 30 minutos en coche: desde el Crêt de Châtillon se ven el lago y el Mont Blanc.",q:"Semnoz"},
  {cat:"sight",nm:"Excursión a Talloires",m:["romantico", "relax"],d:"El pueblo de la orilla este del lago, frente al castillo de Duingt, con embarcadero.",q:"Talloires"},
  {cat:"atardecer",nm:"Pâquier de Annecy",m:["romantico", "relax"],kind:"parque",d:"El gran césped junto al lago, con el sol bajando sobre las montañas.",q:"Annecy lake sunset"}
];
Object.assign(COORDS,{"Catedral de Estrasburgo":[48.58189,7.75105],"La Petite France":[48.58136,7.74218],"Ponts Couverts y presa Vauban":[48.5796,7.738],"Palais Rohan":[48.58101,7.75265],"Museo de la Obra de Nuestra Señora":[48.58087,7.75129],"MAMCS, Museo de Arte Moderno y Contemporáneo de Estrasburgo":[48.57948,7.7361],"Museo Histórico de Estrasburgo":[48.57995,7.75077],"Neustadt y plaza de la República":[48.58758,7.75312],"Parlamento Europeo de Estrasburgo":[48.59748,7.76989],"Parque de la Orangerie":[48.59173,7.77448],"Mercado de Navidad de Estrasburgo":[48.58475,7.74906],"Excursión a Colmar":[48.07775,7.35796],"Chez Yvonne":[48.58277,7.74949],"Maison Kammerzell":[48.58197,7.74975],"Terraza de la presa Vauban":[48.5796,7.738],"Plaza del Capitolio":[43.6044,1.44335],"Basílica de Saint-Sernin":[43.60838,1.44197],"Convento de los Jacobinos":[43.60348,1.44023],"Museo de los Agustinos":[43.60094,1.44634],"Fundación Bemberg":[43.60038,1.44188],"Pont Neuf de Toulouse":[43.59934,1.43906],"Mercado Victor Hugo":[43.60651,1.44665],"Cité de l'espace":[43.58602,1.49278],"Canal du Midi":[43.59525,1.4563],"Excursión a Carcasona":[43.20633,2.36405],"Restaurante del Mercado Victor Hugo":[43.60651,1.44665],"Quai de la Daurade":[43.60047,1.43973],"Prairie des Filtres":[43.5956,1.437],"Palais de l'Isle":[45.89857,6.12706],"Casco antiguo de Annecy":[45.89833,6.12455],"Castillo de Annecy":[45.89754,6.12667],"Jardines de Europa y Puente de los Amores":[45.9002,6.13136],"Paseo en barco por el lago de Annecy":[45.89802,6.12995],"Playa de Annecy (Plage d'Albigny)":[45.90434,6.14701],"Excursión al Semnoz":[45.79766,6.10716],"Excursión a Talloires":[45.8395,6.21496],"Pâquier de Annecy":[45.90187,6.13249]});
Object.assign(KEYCC,{estrasburgo:"FR",toulouse:"FR",annecy:"FR"});
Object.assign(FARES,{estrasburgo:"tranvía y bus de la CTS (billete en la app o en las máquinas)",toulouse:"metro, tranvía y bus Tisséo",annecy:"bus Sibra; el centro se hace andando"});
Object.assign(CURR,{estrasburgo:{eur:1,mult:1.05},toulouse:{eur:1,mult:1},annecy:{eur:1,mult:1.1}});
Object.assign(ALIAS,{estrasburgo:"estrasburgo",strasbourg:"estrasburgo",strassburg:"estrasburgo",toulouse:"toulouse",tolosa:"toulouse","toulouse francia":"toulouse",annecy:"annecy","annecy francia":"annecy"});
Object.assign(AUXQ,{estrasburgo:"Strasbourg",toulouse:"Toulouse",annecy:"Annecy"});
if(!DESTINOS.some(d=>d.n==="Estrasburgo"))DESTINOS.push({n:"Estrasburgo",c:"Francia",fl:"🇫🇷",key:"estrasburgo"});
if(!DESTINOS.some(d=>d.n==="Toulouse"))DESTINOS.push({n:"Toulouse",c:"Francia",fl:"🇫🇷",key:"toulouse"});
if(!DESTINOS.some(d=>d.n==="Annecy"))DESTINOS.push({n:"Annecy",c:"Francia",fl:"🇫🇷",key:"annecy"});
Object.assign(TRANSIT,{
  estrasburgo:"La Grande Île (catedral, Petite France) se hace andando; tranvía al Parlamento y a la Orangerie. Tren a Colmar en media hora.",
  toulouse:"El centro se hace andando; metro a la Cité de l'espace (y bus). Tren a Carcasona en una hora.",
  annecy:"Todo el centro y el lago se hacen andando. Bus o coche al Semnoz y a Talloires; en temporada, también barco a los pueblos del lago.",
});
CLOSED.push([/^mamcs, museo de arte moderno/i,1,"los lunes"],[/^museo hist[oó]rico de estrasburgo$/i,1,"los lunes"],[/^convento de los jacobinos$/i,[1,4],"los lunes (y los jueves, solo grupos con reserva)"],[/^mercado victor hugo$|^restaurante del mercado victor hugo$/i,1,"los lunes"],[/^palais de l'isle$/i,2,"los martes"]);
SEASON.push([/^mercado de navidad de estrasburgo$/i,[11,12],"del 27 de noviembre al 24 de diciembre (2026)",[["11-27","12-24"]]]);
HOURS.unshift([/^convento de los jacobinos$/i,"10:00","18:00"],[/^mercado victor hugo$/i,"07:00","13:30"]);
BOOK.push([/^chez yvonne$/i,"unos días",""]);
DURX.push([/^catedral de estrasburgo$/i,75],[/excursi[oó]n a colmar/i,300],[/cit[eé] de l'espace/i,240],[/excursi[oó]n a carcasona/i,360],[/paseo en barco por el lago de annecy/i,75]);
HILLHOW.push([/^castillo de annecy$/i,"Subiendo a pie por las rampas y escaleras del casco antiguo (unos 10 minutos)."],[/excursi[oó]n al semnoz/i,"En coche por la carretera del Semnoz (unos 30 minutos); en verano hay alguna lanzadera."]);
Object.assign(VENUEX,{
  "Catedral de Estrasburgo":{busy:"En diciembre, con el mercado de Navidad, y los fines de semana.",bring:"Piernas para los 332 escalones de la plataforma.",price:"La catedral, gratis; la plataforma y el reloj astronómico, de pago",tip:"El reloj astronómico hace su desfile de figuras a las 12:30: llega antes."},
});
Object.assign(INFO_MAS.best,{estrasburgo:["May – Sep · Dic (mercado de Navidad)","15° – 25°"],toulouse:["Abr – Jun · Sep – Oct","17° – 27°"],annecy:["Jun – Sep","20° – 27°"]});
Object.assign(INFO_MAS.cur,{estrasburgo:"Euro (€)",toulouse:"Euro (€)",annecy:"Euro (€)"});
Object.assign(GUIDE_REV,{estrasburgo:"nov. 2026",toulouse:"nov. 2026",annecy:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Aviñón, Biarritz y Turín — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.avinon=[
  {cat:"sight",nm:"Palacio de los Papas",m:["cultural", "foto"],kind:"palacio",d:"El enorme palacio gótico que fue residencia de los papas en el siglo XIV, con sus salas vacías, frescos y la terraza de los jardines. Abre todos los días; la taquilla cierra una hora antes.",q:"Palais des Papes Avignon"},
  {cat:"sight",nm:"Puente de Aviñón",m:["foto", "romantico"],kind:"puente",d:"El Pont Saint-Bénezet de la canción, cortado a mitad del Ródano, con su capilla. Entrada con el Palacio de los Papas o aparte.",q:"Pont Saint-Benezet"},
  {cat:"sight",nm:"Museo del Petit Palais",m:["cultural"],kind:"museo",d:"Pintura italiana medieval y del Renacimiento (Botticelli) en el antiguo palacio de los arzobispos. Cerrado los lunes.",q:"Musee du Petit Palais Avignon"},
  {cat:"sight",nm:"Museo Calvet",m:["cultural"],kind:"museo",d:"Bellas artes, de los primitivos a la pintura moderna, en un palacete del siglo XVIII. Cerrado los lunes.",q:"Musee Calvet Avignon"},
  {cat:"sight",nm:"Plaza del Reloj de Aviñón",m:["foto", "gastro"],kind:"plaza",d:"La plaza mayor, con el ayuntamiento, la ópera y un tiovivo antiguo, rodeada de terrazas.",q:"Place de l'Horloge Avignon"},
  {cat:"sight",nm:"Rue des Teinturiers",m:["foto", "relax"],kind:"barrio",d:"La calle de los tintoreros junto al canal de la Sorgue, con norias, plátanos y cafés.",q:"Rue des Teinturiers Avignon"},
  {cat:"sight",nm:"Les Halles de Aviñón",m:["gastro", "compras"],kind:"mercado",d:"El mercado cubierto con su fachada de plantas (muro vegetal): quesos, aceitunas y bares para comer. De martes a domingo de 6:00 a 14:00; los lunes, cerrado.",q:"Les Halles Avignon"},
  {cat:"sight",nm:"Excursión al Pont du Gard",m:["foto", "aventura", "relax"],d:"El acueducto romano de tres pisos sobre el río Gardon, a 30 minutos en coche, Patrimonio de la Humanidad.",q:"Pont du Gard"},
  {cat:"sight",nm:"Excursión a Châteauneuf-du-Pape",m:["gastro", "foto"],d:"El pueblo del vino del Ródano, con las ruinas del castillo de los papas sobre las viñas y bodegas para catar, a 25 minutos.",q:"Chateauneuf-du-Pape"},
  {cat:"atardecer",nm:"Jardín del Rocher des Doms",m:["romantico", "relax", "foto"],kind:"mirador",d:"El parque en lo alto de la roca junto al palacio, con el Ródano, el puente y el monte Ventoux al fondo.",q:"Rocher des Doms Avignon"}
];
DB.biarritz=[
  {cat:"sight",nm:"Grande Plage de Biarritz",m:["relax", "aventura"],kind:"playa",d:"La playa principal frente al casino y el Hôtel du Palais, con olas para el surf.",q:"Grande Plage Biarritz"},
  {cat:"sight",nm:"Roca de la Virgen",m:["foto", "romantico"],kind:"mirador",d:"La roca con la Virgen sobre el mar, unida a tierra por una pasarela de hierro, donde rompen las olas.",q:"Rocher de la Vierge Biarritz"},
  {cat:"sight",nm:"Puerto de los Pescadores de Biarritz",m:["foto", "gastro"],kind:"barrio",d:"El pequeño puerto de casetas de pescadores bajo el acantilado, con restaurantes de pescado.",q:"Port des Pecheurs Biarritz"},
  {cat:"sight",nm:"Faro de Biarritz",m:["foto"],kind:"mirador",d:"El faro de la punta de San Martín, con vista de la costa vasca hasta las Landas. Abre sobre todo los fines de semana y en vacaciones por la tarde: confírmalo.",q:"Phare de Biarritz"},
  {cat:"sight",nm:"Acuario de Biarritz",m:["cultural", "relax"],kind:"zoo",d:"El museo del mar en un edificio art déco sobre la Roca de la Virgen, con focas y tiburones.",q:"Aquarium de Biarritz"},
  {cat:"sight",nm:"Côte des Basques",m:["relax", "aventura", "romantico"],kind:"playa",d:"La playa de los surfistas, bajo el acantilado, con la costa de España enfrente.",q:"Cote des Basques Biarritz"},
  {cat:"sight",nm:"Les Halles de Biarritz",m:["gastro", "compras"],kind:"mercado",d:"El mercado cubierto, con bares alrededor para tomar pintxos y ostras por la mañana.",q:"Les Halles Biarritz"},
  {cat:"sight",nm:"Excursión a San Juan de Luz",m:["foto", "gastro", "relax"],d:"El puerto pesquero y la bahía de San Juan de Luz, con la casa donde se alojó Luis XIV para su boda, a 20 minutos en tren.",q:"Saint-Jean-de-Luz"},
  {cat:"sight",nm:"Excursión a Bayona",m:["cultural", "gastro"],d:"La capital del País Vasco francés, con casas de entramado sobre el Nive, la catedral y su jamón y chocolate, a 15 minutos.",q:"Bayonne"},
  {cat:"atardecer",nm:"Plateau de l'Atalaye",m:["romantico", "foto"],kind:"mirador",d:"La explanada sobre el puerto de los pescadores y la Roca de la Virgen, con el sol cayendo en el Atlántico.",q:"Biarritz sunset"}
];
DB.turin=[
  {cat:"sight",nm:"Museo Egipcio de Turín",m:["cultural"],kind:"museo",d:"Una de las grandes colecciones egipcias del mundo, con estatuas, papiros y momias. Lunes de 9:00 a 14:00 y de martes a domingo hasta las 18:30; entrada con hora.",q:"Museo Egizio Torino"},
  {cat:"sight",nm:"Mole Antonelliana y Museo del Cine",m:["cultural", "foto"],kind:"museo",d:"La torre símbolo de Turín, con el Museo Nacional del Cine dentro y un ascensor de cristal hasta el mirador. Cerrado los martes.",q:"Mole Antonelliana"},
  {cat:"sight",nm:"Palacio Real de Turín",m:["cultural", "foto"],kind:"palacio",d:"El palacio de los Saboya, con la Armería Real, la Galería Sabauda y la capilla de la Sábana Santa (Musei Reali). Cerrado los lunes (confírmalo).",q:"Palazzo Reale Torino"},
  {cat:"sight",nm:"Piazza Castello",m:["foto"],kind:"plaza",d:"La gran plaza del centro, con el Palazzo Madama y el Palacio Real.",q:"Piazza Castello Torino"},
  {cat:"sight",nm:"Piazza San Carlo",m:["foto", "gastro"],kind:"plaza",d:"La «sala de estar» de Turín, con soportales, iglesias gemelas y cafés históricos.",q:"Piazza San Carlo Torino"},
  {cat:"sight",nm:"Mercado de Porta Palazzo",m:["gastro", "compras"],kind:"mercado",d:"El gran mercado al aire libre de la ciudad, con puestos de fruta, quesos y pescado. De lunes a viernes por la mañana y el sábado todo el día; los domingos, cerrado.",q:"Porta Palazzo market"},
  {cat:"sight",nm:"Parque del Valentino",m:["relax", "romantico"],kind:"parque",d:"El parque a orillas del Po, con el castillo del Valentino y el burgo medieval de imitación.",q:"Parco del Valentino"},
  {cat:"sight",nm:"Basílica de Superga",m:["foto", "cultural"],kind:"iglesia",d:"La basílica barroca en lo alto de la colina, con vistas a los Alpes, a la que se sube en el tranvía de cremallera de Sassi.",q:"Basilica di Superga"},
  {cat:"sight",nm:"Excursión a la Reggia di Venaria",m:["cultural", "relax", "foto"],kind:"palacio",d:"El palacio de caza de los Saboya, con la Galería Grande y enormes jardines, a 30 minutos. Cerrado los lunes (salvo algunos festivos).",q:"Reggia di Venaria"},
  {cat:"desayuno",nm:"Caffè Al Bicerin",m:["gastro", "romantico"],d:"El café diminuto de 1763 frente a la Consolata donde se inventó el bicerin, de café, chocolate y nata.",q:"bicerin Torino"},
  {cat:"atardecer",nm:"Monte dei Cappuccini",m:["romantico", "foto"],kind:"mirador",d:"El mirador de la iglesia de los capuchinos, con el Po, la Mole y los Alpes detrás.",q:"Monte dei Cappuccini Torino"},
  {cat:"copas",nm:"Quadrilatero Romano",m:["fiesta", "gastro"],d:"El barrio viejo de callejuelas entre via Garibaldi y Porta Palazzo, lleno de bares para el aperitivo y la noche.",q:"Quadrilatero Romano Torino"}
];
Object.assign(COORDS,{"Palacio de los Papas":[43.95071,4.80769],"Puente de Aviñón":[43.95375,4.80509],"Museo del Petit Palais":[43.95275,4.80634],"Museo Calvet":[43.94697,4.80363],"Plaza del Reloj de Aviñón":[43.94935,4.8062],"Rue des Teinturiers":[43.9452,4.81297],"Les Halles de Aviñón":[43.94787,4.81059],"Excursión al Pont du Gard":[43.94707,4.5356],"Excursión a Châteauneuf-du-Pape":[44.05599,4.83174],"Jardín del Rocher des Doms":[43.95171,4.80726],"Grande Plage de Biarritz":[43.48533,-1.55839],"Roca de la Virgen":[43.48411,-1.57047],"Puerto de los Pescadores de Biarritz":[43.48313,-1.56603],"Faro de Biarritz":[43.49377,-1.5539],"Acuario de Biarritz":[43.48318,-1.56741],"Côte des Basques":[43.4749,-1.56882],"Les Halles de Biarritz":[43.48072,-1.56174],"Excursión a San Juan de Luz":[43.38722,-1.66369],"Excursión a Bayona":[43.49451,-1.47367],"Plateau de l'Atalaye":[43.48389,-1.56674],"Museo Egipcio de Turín":[45.06844,7.68435],"Mole Antonelliana y Museo del Cine":[45.06899,7.69319],"Palacio Real de Turín":[45.07305,7.68696],"Piazza Castello":[45.0702,7.6867],"Piazza San Carlo":[45.06792,7.68272],"Mercado de Porta Palazzo":[45.07676,7.68361],"Parque del Valentino":[45.05239,7.68494],"Basílica de Superga":[45.08087,7.76867],"Excursión a la Reggia di Venaria":[45.13582,7.62336],"Caffè Al Bicerin":[45.07624,7.67898],"Monte dei Cappuccini":[45.05958,7.69745],"Quadrilatero Romano":[45.07533,7.67973]});
Object.assign(KEYCC,{avinon:"FR",biarritz:"FR",turin:"IT"});
Object.assign(FARES,{avinon:"bus Orizo; el centro amurallado se hace andando",biarritz:"bus Txik Txak (Chronoplus)",turin:"metro, tranvía y bus GTT (billete en la app o en estancos)"});
Object.assign(CURR,{avinon:{eur:1,mult:1},biarritz:{eur:1,mult:1.15},turin:{eur:1,mult:.95}});
Object.assign(ALIAS,{avinon:"avinon",avignon:"avinon","avinon francia":"avinon",biarritz:"biarritz","biarritz francia":"biarritz",turin:"turin",torino:"turin","turin italia":"turin"});
Object.assign(AUXQ,{avinon:"Avignon",biarritz:"Biarritz",turin:"Turin"});
if(!DESTINOS.some(d=>d.n==="Aviñón"))DESTINOS.push({n:"Aviñón",c:"Francia",fl:"🇫🇷",key:"avinon"});
if(!DESTINOS.some(d=>d.n==="Biarritz"))DESTINOS.push({n:"Biarritz",c:"Francia",fl:"🇫🇷",key:"biarritz"});
if(!DESTINOS.some(d=>d.n==="Turín"))DESTINOS.push({n:"Turín",c:"Italia",fl:"🇮🇹",key:"turin"});
Object.assign(TRANSIT,{
  avinon:"Dentro de las murallas todo se hace andando. Para el Pont du Gard y los pueblos, coche o bus regional (pocas frecuencias).",
  biarritz:"El centro, las playas y el puerto se hacen andando, con cuestas. Tren o bus a Bayona y San Juan de Luz.",
  turin:"El centro se hace andando bajo los soportales. Metro y tranvía; a Superga, tranvía de cremallera desde Sassi; a Venaria, bus o tren.",
});
CLOSED.push([/^museo del petit palais$/i,1,"los lunes"],[/^museo calvet$/i,1,"los lunes"],[/^les halles de avi[nñ][oó]n$/i,1,"los lunes"],[/^mole antonelliana y museo del cine$/i,2,"los martes"],[/^palacio real de tur[ií]n$/i,1,"los lunes"],[/^mercado de porta palazzo$/i,0,"los domingos"],[/reggia di venaria/i,1,"los lunes"]);
HOURS.unshift([/^les halles de avi[nñ][oó]n$/i,"06:00","14:00"],[/^museo egipcio de tur[ií]n$/i,"09:00","18:30"],[/^mole antonelliana y museo del cine$/i,"09:00","19:00"],[/^mercado de porta palazzo$/i,"07:00","14:00"]);
BOOK.push([/^museo egipcio de tur[ií]n$/i,"unos días","Entrada con hora: reserva en su web, sobre todo los fines de semana."]);
DURX.push([/^palacio de los papas$/i,120],[/excursi[oó]n al pont du gard/i,240],[/^museo egipcio de tur[ií]n$/i,180],[/reggia di venaria/i,300],[/^mole antonelliana y museo del cine$/i,120]);
HILLHOW.push([/^bas[ií]lica de superga$/i,"Tranvía de cremallera desde Sassi (unos 20 minutos) o en coche."],[/^monte dei cappuccini$/i,"A pie desde el puente Vittorio Emanuele I, por una rampa empinada (10 minutos)."],[/jard[ií]n del rocher des doms/i,"A pie desde la plaza del Palacio de los Papas por escaleras o la rampa del jardín."]);
Object.assign(VENUEX,{
  "Museo Egipcio de Turín":{busy:"Fines de semana y mañanas de vacaciones escolares.",bring:"Entrada reservada con hora.",price:"De pago",tip:"Calcula al menos tres horas: es enorme."},
});
Object.assign(INFO_MAS.best,{avinon:["Abr – Jun · Sep – Oct (festival de teatro en julio)","17° – 28°"],biarritz:["Jun – Sep","20° – 25°"],turin:["Abr – Jun · Sep – Oct","15° – 26°"]});
Object.assign(INFO_MAS.cur,{avinon:"Euro (€)",biarritz:"Euro (€)",turin:"Euro (€)"});
Object.assign(GUIDE_REV,{avinon:"nov. 2026",biarritz:"nov. 2026",turin:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Génova y Cinque Terre, Siena y Como — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.genova=[
  {cat:"sight",nm:"Via Garibaldi y Palazzi dei Rolli",m:["cultural", "foto"],kind:"barrio",d:"La calle de los palacios de los banqueros genoveses, Patrimonio de la Humanidad, con los museos de Strada Nuova (Palazzo Rosso, Bianco y Tursi). Los museos cierran los lunes.",q:"Via Garibaldi Genova"},
  {cat:"sight",nm:"Palazzo Bianco",m:["cultural"],kind:"museo",d:"Pintura genovesa, flamenca y española (Rubens, Van Dyck, Zurbarán) en uno de los palacios de Strada Nuova. Cerrado los lunes.",q:"Palazzo Bianco Genova"},
  {cat:"sight",nm:"Acuario de Génova",m:["relax", "cultural"],kind:"zoo",d:"El gran acuario del Porto Antico, con delfines, tiburones y pingüinos. Abre todos los días del año.",q:"Acquario di Genova"},
  {cat:"sight",nm:"Porto Antico de Génova",m:["relax", "foto"],kind:"barrio",d:"El puerto viejo renovado por Renzo Piano, con el Bigo, la biosfera y paseos junto al agua.",q:"Porto Antico Genova"},
  {cat:"sight",nm:"Palazzo Ducale de Génova",m:["cultural"],kind:"palacio",d:"El palacio de los dux, hoy centro de exposiciones, junto a la plaza De Ferrari.",q:"Palazzo Ducale Genova"},
  {cat:"sight",nm:"Catedral de San Lorenzo de Génova",m:["cultural", "foto"],kind:"iglesia",d:"La catedral de rayas blancas y negras, con los leones de la escalinata.",q:"Cattedrale di San Lorenzo Genova"},
  {cat:"sight",nm:"Caruggi del centro histórico",m:["foto", "gastro"],kind:"barrio",d:"Los callejones estrechos del casco viejo medieval, con tiendas de focaccia y friggitorie.",q:"caruggi Genova"},
  {cat:"sight",nm:"Boccadasse",m:["romantico", "foto", "relax"],kind:"playa",d:"El pueblecito de pescadores de casas de colores y playa de cantos dentro de la ciudad, al final del paseo de Corso Italia.",q:"Boccadasse"},
  {cat:"sight",nm:"Excursión a las Cinque Terre",m:["aventura", "foto", "romantico"],d:"Los cinco pueblos de colores sobre el mar, a hora y media en tren. El Sentiero Azzurro pide la Cinque Terre Card y algunos tramos cierran por obras o lluvia: mira el estado en la web del Parque Nacional. La Via dell'Amore (Riomaggiore-Manarola) va con entrada aparte y hora.",q:"Cinque Terre Vernazza"},
  {cat:"sight",nm:"Excursión a Portofino",m:["romantico", "foto"],d:"El puerto de lujo de casas pintadas, a una hora entre tren a Santa Margherita y bus o barco.",q:"Portofino"},
  {cat:"atardecer",nm:"Spianata Castelletto",m:["romantico", "foto"],kind:"mirador",d:"El mirador sobre los tejados de pizarra y el puerto, al que se sube en el ascensor Castelletto Levante.",q:"Spianata Castelletto Genova"}
];
DB.siena=[
  {cat:"sight",nm:"Piazza del Campo",m:["foto", "romantico", "relax"],kind:"plaza",d:"La plaza en forma de concha donde se corre el Palio, con el Palazzo Pubblico y la Fonte Gaia.",q:"Piazza del Campo Siena"},
  {cat:"sight",nm:"Torre del Mangia",m:["foto", "aventura"],kind:"mirador",d:"La torre del Palazzo Pubblico, con unos 400 escalones hasta la vista sobre los tejados. Cierra si hay tormenta; en verano se agotan los turnos.",q:"Torre del Mangia"},
  {cat:"sight",nm:"Museo Cívico de Siena",m:["cultural"],kind:"museo",d:"Las salas del Palazzo Pubblico con los frescos del Buen y el Mal Gobierno de Lorenzetti y la Maestà de Simone Martini.",q:"Museo Civico Siena"},
  {cat:"sight",nm:"Catedral de Siena",m:["cultural", "foto"],kind:"iglesia",d:"El Duomo de rayas blancas y negras, con el suelo de mármol taraceado y la Librería Piccolomini. La entrada combinada (Opa Si Pass) incluye museo, cripta y baptisterio.",q:"Siena Cathedral"},
  {cat:"sight",nm:"Facciatone y Museo dell'Opera",m:["foto", "cultural"],kind:"museo",d:"El museo de la catedral, con la Maestà de Duccio, y la subida a la fachada inacabada para ver la ciudad.",q:"Facciatone Siena"},
  {cat:"sight",nm:"Antiguo hospital de Santa María (Siena)",m:["cultural"],kind:"museo",d:"Santa Maria della Scala, el antiguo hospital frente a la catedral, con frescos del siglo XV y museos bajo tierra.",q:"Santa Maria della Scala Siena"},
  {cat:"sight",nm:"Basílica de San Domenico de Siena",m:["cultural"],kind:"iglesia",d:"La gran iglesia de ladrillo con la capilla de Santa Catalina, con vistas a la catedral.",q:"San Domenico Siena"},
  {cat:"sight",nm:"Excursión a San Gimignano",m:["foto", "romantico"],d:"El pueblo de las torres medievales, a una hora en bus, entre viñedos de vernaccia.",q:"San Gimignano"},
  {cat:"sight",nm:"Excursión al Val d'Orcia",m:["foto", "relax", "gastro"],d:"Colinas de cipreses y pueblos como Pienza (pecorino) y Montalcino (brunello), a una hora en coche.",q:"Val d'Orcia"},
  {cat:"atardecer",nm:"Fortaleza Medicea de Siena",m:["romantico", "relax"],kind:"mirador",d:"Las murallas de la fortaleza, con paseo en lo alto y la ciudad recortada al atardecer.",q:"Fortezza Medicea Siena"}
];
DB.como=[
  {cat:"sight",nm:"Catedral de Como",m:["cultural", "foto"],kind:"iglesia",d:"La catedral de mármol entre gótico y Renacimiento, junto al Broletto.",q:"Duomo di Como"},
  {cat:"sight",nm:"Funicular de Brunate",m:["foto", "aventura"],kind:"mirador",d:"El funicular desde el paseo del lago hasta el pueblo de Brunate, con el lago y los Alpes a los pies.",q:"Funicolare Como Brunate"},
  {cat:"sight",nm:"Paseo del lago de Como",m:["relax", "romantico"],kind:"barrio",d:"El paseo de villas y jardines a la orilla del lago, de la plaza Cavour al Tempio Voltiano y Villa Olmo.",q:"Lake Como promenade"},
  {cat:"sight",nm:"Villa Olmo",m:["relax", "foto"],kind:"parque",d:"Villa neoclásica con jardín abierto sobre el lago, a 20 minutos a pie del centro por el paseo.",q:"Villa Olmo Como"},
  {cat:"sight",nm:"Excursión a Bellagio",m:["romantico", "foto"],kind:"crucero",d:"El pueblo de la punta del lago, con callejuelas de escaleras y los jardines de Villa Melzi. Se llega en barco (más de una hora el lento; menos el rápido).",q:"Bellagio Lake Como"},
  {cat:"sight",nm:"Excursión a Villa Carlotta",m:["relax", "foto", "cultural"],kind:"palacio",d:"Villa con jardín botánico de azaleas y camelias en Tremezzo, con obras de Canova. Temporada del 20 de marzo al 8 de noviembre (de 10:00 a 19:00), y algún fin de semana más.",q:"Villa Carlotta"},
  {cat:"sight",nm:"Excursión a Villa del Balbianello",m:["romantico", "foto"],kind:"palacio",d:"La villa de la punta de Lavedo, con jardines en terrazas sobre el lago. Reserva en la web del FAI; cerrada los lunes y miércoles (salvo festivos) y fuera de temporada.",q:"Villa del Balbianello"},
  {cat:"atardecer",nm:"Brunate al atardecer",m:["romantico", "foto"],kind:"mirador",d:"Desde el mirador de Brunate, arriba del funicular, el lago y Como se encienden al caer la tarde.",q:"Brunate sunset"}
];
Object.assign(COORDS,{"Via Garibaldi y Palazzi dei Rolli":[44.41126,8.93233],"Palazzo Bianco":[44.41162,8.93176],"Acuario de Génova":[44.41014,8.92629],"Porto Antico de Génova":[44.4085,8.92393],"Palazzo Ducale de Génova":[44.4075,8.93328],"Catedral de San Lorenzo de Génova":[44.40763,8.93141],"Caruggi del centro histórico":[44.40974,8.92929],"Boccadasse":[44.38978,8.97484],"Excursión a las Cinque Terre":[44.13494,9.68278],"Excursión a Portofino":[44.30325,9.20956],"Spianata Castelletto":[44.41281,8.93303],"Piazza del Campo":[43.31844,11.33156],"Torre del Mangia":[43.31829,11.3322],"Museo Cívico de Siena":[43.318,11.33201],"Catedral de Siena":[43.31779,11.32909],"Facciatone y Museo dell'Opera":[43.31758,11.32966],"Antiguo hospital de Santa María (Siena)":[43.31719,11.32797],"Basílica de San Domenico de Siena":[43.3198,11.32692],"Excursión a San Gimignano":[43.4678,11.04321],"Excursión al Val d'Orcia":[43.07655,11.67891],"Fortaleza Medicea de Siena":[43.32227,11.32339],"Catedral de Como":[45.81177,9.08366],"Funicular de Brunate":[45.81816,9.08603],"Paseo del lago de Como":[45.81447,9.06944],"Villa Olmo":[45.81888,9.06536],"Excursión a Bellagio":[45.98725,9.2613],"Excursión a Villa Carlotta":[45.9864,9.23084],"Excursión a Villa del Balbianello":[45.96509,9.2025],"Brunate al atardecer":[45.81947,9.09599]});
Object.assign(KEYCC,{genova:"IT",siena:"IT",como:"IT"});
Object.assign(FARES,{genova:"bus, metro y ascensores de AMT; tren regional a las Cinque Terre",siena:"bus urbano de Autolinee Toscane; el centro es peatonal",como:"barcos de Navigazione Laghi y bus ASF"});
Object.assign(CURR,{genova:{eur:1,mult:.95},siena:{eur:1,mult:1},como:{eur:1,mult:1.1}});
Object.assign(ALIAS,{genova:"genova","genova italia":"genova",genoa:"genova",genes:"genova","cinque terre":"genova",siena:"siena","siena italia":"siena",como:"como","lago de como":"como","lago di como":"como","lake como":"como"});
Object.assign(AUXQ,{genova:"Genoa",siena:"Siena",como:"Como"});
if(!DESTINOS.some(d=>d.n==="Génova"))DESTINOS.push({n:"Génova",c:"Italia",fl:"🇮🇹",key:"genova"});
if(!DESTINOS.some(d=>d.n==="Siena"))DESTINOS.push({n:"Siena",c:"Italia",fl:"🇮🇹",key:"siena"});
if(!DESTINOS.some(d=>d.n==="Como"))DESTINOS.push({n:"Como",c:"Italia",fl:"🇮🇹",key:"como"});
Object.assign(TRANSIT,{
  genova:"El casco viejo y el Porto Antico se hacen andando; ascensores y funiculares para las alturas. Tren regional a las Cinque Terre (hora y media) y a Santa Margherita para Portofino.",
  siena:"El centro amurallado es peatonal y con cuestas. Bus a San Gimignano; al Val d'Orcia, mejor coche.",
  como:"El centro y el paseo se hacen andando. Barcos al resto del lago (Bellagio, Tremezzo); funicular a Brunate.",
});
CLOSED.push([/^palazzo bianco$/i,1,"los lunes"],[/^excursi[oó]n a villa del balbianello$/i,[1,3],"los lunes y miércoles (salvo festivos)"]);
SEASON.push([/^excursi[oó]n a villa carlotta$/i,[3,4,5,6,7,8,9,10,11],"del 20 de marzo al 8 de noviembre"],[/^excursi[oó]n a villa del balbianello$/i,[3,4,5,6,7,8,9,10,11],"de mediados de marzo a otoño (confirma las fechas en la web del FAI)"]);
HOURS.unshift([/^excursi[oó]n a villa carlotta$/i,"10:00","19:00"]);
BOOK.push([/^excursi[oó]n a villa del balbianello$/i,"unos días","Reserva en la web del FAI."],[/^torre del mangia$/i,"un día","En verano los turnos se agotan por la mañana."]);
DURX.push([/^acuario de g[eé]nova$/i,150],[/excursi[oó]n a las cinque terre/i,540],[/excursi[oó]n a portofino/i,360],[/^torre del mangia$/i,60],[/excursi[oó]n a bellagio/i,360],[/excursi[oó]n a san gimignano/i,300]);
HILLHOW.push([/^spianata castelletto$/i,"Ascensor Castelletto Levante desde la piazza del Portello."],[/^funicular de brunate$|^brunate al atardecer$/i,"Funicular desde el paseo del lago."],[/^torre del mangia$/i,"Por la escalera de la torre: unos 400 escalones, sin ascensor."]);
Object.assign(VENUEX,{
  "Piazza del Campo":{busy:"El 2 de julio y el 16 de agosto, días del Palio, la plaza se llena desde por la mañana.",bring:"Algo para sentarte en el suelo inclinado de ladrillo, como hacen los sieneses.",price:"Gratis",tip:"Toma algo en las terrazas del borde a última hora, cuando se va la gente de excursión."},
});
Object.assign(INFO_MAS.best,{genova:["Abr – Jun · Sep – Oct","16° – 26°"],siena:["Abr – Jun · Sep – Oct","15° – 27°"],como:["Abr – Jun · Sep – Oct","15° – 26°"]});
Object.assign(INFO_MAS.cur,{genova:"Euro (€)",siena:"Euro (€)",como:"Euro (€)"});
Object.assign(GUIDE_REV,{genova:"nov. 2026",siena:"nov. 2026",como:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Catania, Bari y Lecce — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.catania=[
  {cat:"sight",nm:"Piazza del Duomo de Catania",m:["foto", "cultural"],kind:"plaza",d:"La plaza barroca de piedra volcánica negra, con la fuente del elefante (u Liotru) y la catedral de Santa Ágata.",q:"Piazza Duomo Catania elephant"},
  {cat:"sight",nm:"Catedral de Santa Ágata",m:["cultural"],kind:"iglesia",d:"La catedral de la patrona de la ciudad, reconstruida en barroco tras el terremoto de 1693, con la tumba de Bellini.",q:"Catania Cathedral"},
  {cat:"sight",nm:"Pescheria de Catania",m:["gastro", "foto"],kind:"mercado",d:"El mercado de pescado detrás de la catedral, a gritos y con el pez espada en el mostrador. De lunes a sábado por la mañana (hasta las 14:30); los domingos, cerrado.",q:"La Pescheria Catania"},
  {cat:"sight",nm:"Via Etnea",m:["compras", "foto"],kind:"barrio",d:"La calle principal, recta hacia el Etna, con iglesias barrocas, cafés y tiendas.",q:"Via Etnea Catania"},
  {cat:"sight",nm:"Teatro Romano de Catania",m:["cultural"],kind:"ruinas",d:"Las gradas del teatro romano de piedra de lava, metidas entre las casas del centro.",q:"Teatro Romano Catania"},
  {cat:"sight",nm:"Castello Ursino",m:["cultural", "foto"],kind:"museo",d:"El castillo de Federico II, hoy museo cívico, que la lava de 1669 dejó lejos del mar.",q:"Castello Ursino Catania"},
  {cat:"sight",nm:"Via dei Crociferi",m:["foto", "romantico"],kind:"barrio",d:"La calle barroca de iglesias y conventos, de las más bonitas de la ciudad.",q:"Via dei Crociferi Catania"},
  {cat:"sight",nm:"Teatro Massimo Bellini",m:["cultural"],kind:"monumento",d:"El teatro de ópera dedicado a Bellini, con visitas guiadas (confirma días y horas en su web).",q:"Teatro Massimo Bellini"},
  {cat:"sight",nm:"Excursión al Etna",m:["aventura", "foto"],d:"El volcán activo, a una hora: cráteres Silvestri, teleférico desde el Rifugio Sapienza y paisajes de lava. A los cráteres de la cima solo se sube con guía y cuando la Prefectura lo permite: según la actividad, se cierran.",q:"Mount Etna"},
  {cat:"sight",nm:"Excursión a Taormina",m:["foto", "romantico", "cultural"],d:"El pueblo sobre el mar con el teatro griego y el Etna al fondo, a una hora en tren o bus.",q:"Taormina teatro antico"},
  {cat:"sight",nm:"Excursión a Siracusa y Ortigia",m:["cultural", "foto", "gastro"],d:"La isla de Ortigia, con la catedral sobre un templo griego, y el parque arqueológico de Neápolis, a una hora en tren.",q:"Ortigia Siracusa"}
];
DB.bari=[
  {cat:"sight",nm:"Basílica de San Nicolás de Bari",m:["cultural", "foto"],kind:"iglesia",d:"La gran basílica románica con las reliquias de San Nicolás, peregrinación también de ortodoxos. Entrada libre.",q:"Basilica di San Nicola Bari"},
  {cat:"sight",nm:"Catedral de San Sabino",m:["cultural"],kind:"iglesia",d:"La catedral románica de Bari Vecchia, con su cripta.",q:"Cattedrale di San Sabino Bari"},
  {cat:"sight",nm:"Castillo Normando-Suabo de Bari",m:["cultural", "foto"],kind:"monumento",d:"El castillo de Federico II junto al casco viejo. Cerrado los martes.",q:"Castello Svevo Bari"},
  {cat:"sight",nm:"Bari Vecchia",m:["foto", "gastro"],kind:"barrio",d:"El laberinto de callejones del casco viejo sobre el mar, con capillas, patios y ropa tendida.",q:"Bari Vecchia"},
  {cat:"sight",nm:"Via Arco Basso",m:["gastro", "foto"],kind:"barrio",d:"La «calle de las orecchiette», donde las vecinas hacen la pasta a mano en la puerta de casa y la venden.",q:"orecchiette Bari Vecchia"},
  {cat:"sight",nm:"Lungomare de Bari",m:["relax", "romantico"],kind:"barrio",d:"El largo paseo marítimo de farolas y edificios de los años 30, hacia el sur desde el casco viejo.",q:"Lungomare Bari"},
  {cat:"sight",nm:"Teatro Petruzzelli",m:["cultural"],kind:"monumento",d:"El gran teatro de ópera del Murattiano, reconstruido tras el incendio de 1991.",q:"Teatro Petruzzelli"},
  {cat:"sight",nm:"Excursión a Polignano a Mare",m:["foto", "romantico", "relax"],d:"El pueblo blanco colgado sobre el acantilado, con la cala de Lama Monachile, a media hora en tren.",q:"Polignano a Mare"},
  {cat:"sight",nm:"Excursión a Alberobello",m:["foto", "cultural"],d:"Los trulli, casas de piedra con tejado cónico, Patrimonio de la Humanidad, a una hora y media en tren.",q:"Alberobello trulli"},
  {cat:"sight",nm:"Excursión a Matera",m:["foto", "cultural", "aventura"],d:"Los Sassi, barrios excavados en la roca, a una hora y cuarto en tren o bus.",q:"Matera Sassi"},
  {cat:"desayuno",nm:"Panificio Fiore",m:["gastro"],d:"La panadería histórica de Bari Vecchia: focaccia barese de horno de leña con tomate y aceitunas. Cerrado los domingos.",q:"focaccia barese"}
];
DB.lecce=[
  {cat:"sight",nm:"Basílica de la Santa Cruz de Lecce",m:["cultural", "foto"],kind:"iglesia",d:"La fachada más famosa del barroco de Lecce, tallada en la piedra local, con animales, frutas y figuras. Entrada con el billete conjunto de las iglesias.",q:"Basilica di Santa Croce Lecce"},
  {cat:"sight",nm:"Piazza del Duomo de Lecce",m:["foto", "cultural"],kind:"plaza",d:"La plaza cerrada de la catedral, con el campanario y el palacio del obispo.",q:"Piazza del Duomo Lecce"},
  {cat:"sight",nm:"Piazza Sant'Oronzo y anfiteatro romano",m:["foto", "cultural"],kind:"plaza",d:"La plaza central con el anfiteatro romano medio excavado, reabierto en octubre de 2025 tras su restauración.",q:"Piazza Sant'Oronzo Lecce"},
  {cat:"sight",nm:"Porta Napoli",m:["foto"],kind:"monumento",d:"El arco del triunfo del siglo XVI dedicado a Carlos V, entrada al casco antiguo.",q:"Porta Napoli Lecce"},
  {cat:"sight",nm:"Museo Faggiano",m:["cultural"],kind:"museo",d:"Una casa donde, buscando una fuga de agua, salieron capas de historia: tumbas mesapias, un convento y pasadizos templarios.",q:"Museo Faggiano Lecce"},
  {cat:"sight",nm:"Iglesia de San Matteo de Lecce",m:["cultural"],kind:"iglesia",d:"Iglesia barroca de fachada cóncava y convexa en el casco antiguo.",q:"Chiesa di San Matteo Lecce"},
  {cat:"sight",nm:"Excursión a Otranto",m:["foto", "cultural", "relax"],d:"El puerto amurallado del Adriático, con el mosaico de la catedral y el castillo, a 45 minutos.",q:"Otranto"},
  {cat:"sight",nm:"Excursión a Gallipoli",m:["relax", "foto", "gastro"],d:"La ciudad vieja en una isla del Jónico, con playas y pescado fresco, a 45 minutos.",q:"Gallipoli Puglia"},
  {cat:"desayuno",nm:"Pasticceria Natale",m:["gastro"],d:"Pasticciotto leccese (pastaflora rellena de crema) y rustico en una pastelería del centro.",q:"pasticciotto leccese"}
];
Object.assign(COORDS,{"Piazza del Duomo de Catania":[37.50241,15.08719],"Catedral de Santa Ágata":[37.50252,15.08824],"Pescheria de Catania":[37.5016,15.08716],"Via Etnea":[37.50743,15.0859],"Teatro Romano de Catania":[37.50249,15.08403],"Castello Ursino":[37.49897,15.08439],"Via dei Crociferi":[37.50522,15.0849],"Teatro Massimo Bellini":[37.50416,15.08983],"Excursión al Etna":[37.69972,15.00035],"Excursión a Taormina":[37.85237,15.29227],"Excursión a Siracusa y Ortigia":[37.06064,15.29472],"Basílica de San Nicolás de Bari":[41.13027,16.87019],"Catedral de San Sabino":[41.12855,16.86908],"Castillo Normando-Suabo de Bari":[41.1283,16.86638],"Bari Vecchia":[41.12968,16.86958],"Via Arco Basso":[41.12708,16.86723],"Lungomare de Bari":[41.12097,16.88375],"Teatro Petruzzelli":[41.12356,16.87316],"Excursión a Polignano a Mare":[40.99482,17.21726],"Excursión a Alberobello":[40.78412,17.2377],"Excursión a Matera":[40.66606,16.61156],"Panificio Fiore":[41.1297,16.87095],"Basílica de la Santa Cruz de Lecce":[40.35469,18.17326],"Piazza del Duomo de Lecce":[40.35184,18.16807],"Piazza Sant'Oronzo y anfiteatro romano":[40.35279,18.17264],"Porta Napoli":[40.35645,18.16855],"Museo Faggiano":[40.35011,18.17238],"Iglesia de San Matteo de Lecce":[40.35059,18.17196],"Excursión a Otranto":[40.14567,18.49076],"Excursión a Gallipoli":[40.05469,17.97578],"Pasticceria Natale":[40.35334,18.17341]});
Object.assign(KEYCC,{catania:"IT",bari:"IT",lecce:"IT"});
Object.assign(FARES,{catania:"bus AMTS y metro; al Etna, bus AST desde la estación",bari:"bus AMTAB; tren a Polignano y Alberobello",lecce:"el centro se hace andando; bus SGM"});
Object.assign(CURR,{catania:{eur:1,mult:.85},bari:{eur:1,mult:.85},lecce:{eur:1,mult:.85}});
Object.assign(ALIAS,{catania:"catania","catania italia":"catania",bari:"bari","bari italia":"bari",lecce:"lecce","lecce italia":"lecce"});
Object.assign(AUXQ,{catania:"Catania",bari:"Bari",lecce:"Lecce"});
if(!DESTINOS.some(d=>d.n==="Catania"))DESTINOS.push({n:"Catania",c:"Italia",fl:"🇮🇹",key:"catania"});
if(!DESTINOS.some(d=>d.n==="Bari"))DESTINOS.push({n:"Bari",c:"Italia",fl:"🇮🇹",key:"bari"});
if(!DESTINOS.some(d=>d.n==="Lecce"))DESTINOS.push({n:"Lecce",c:"Italia",fl:"🇮🇹",key:"lecce"});
Object.assign(TRANSIT,{
  catania:"El centro barroco se hace andando. Al Etna, bus AST hasta el Rifugio Sapienza o excursión; tren o bus a Taormina y Siracusa.",
  bari:"Bari Vecchia y el lungomare se hacen andando. Trenes regionales a Polignano, Alberobello (Ferrovie del Sud Est) y Matera (Ferrovie Appulo Lucane).",
  lecce:"El casco antiguo se hace andando. A Otranto y Gallipoli, tren regional (Ferrovie del Sud Est) o coche.",
});
CLOSED.push([/^pescheria de catania$/i,0,"los domingos"],[/^castillo normando-suabo de bari$/i,2,"los martes"],[/^panificio fiore$/i,0,"los domingos"]);
HOURS.unshift([/^pescheria de catania$/i,"08:00","14:30"],[/^castillo normando-suabo de bari$/i,"09:00","19:00"]);
DURX.push([/excursi[oó]n al etna/i,480],[/excursi[oó]n a taormina/i,360],[/excursi[oó]n a siracusa/i,420],[/excursi[oó]n a matera/i,420],[/excursi[oó]n a alberobello/i,300]);
Object.assign(VENUEX,{
  "Pescheria de Catania":{busy:"Por la mañana temprano, cuando llega el pescado.",bring:"Calzado que pueda mojarse: el suelo está siempre encharcado.",price:"Gratis",tip:"Ve antes de mediodía: a primera hora de la tarde ya han recogido."},
});
Object.assign(INFO_MAS.best,{catania:["Abr – Jun · Sep – Oct","18° – 30°"],bari:["May – Jun · Sep – Oct","19° – 28°"],lecce:["May – Jun · Sep – Oct","19° – 29°"]});
Object.assign(INFO_MAS.cur,{catania:"Euro (€)",bari:"Euro (€)",lecce:"Euro (€)"});
Object.assign(GUIDE_REV,{catania:"nov. 2026",bari:"nov. 2026",lecce:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Sorrento y costa Amalfitana — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.sorrento=[
  {cat:"sight",nm:"Piazza Tasso",m:["foto", "compras"],kind:"plaza",d:"La plaza central de Sorrento, sobre el barranco, con cafés y la salida de las calles del centro.",q:"Piazza Tasso Sorrento"},
  {cat:"sight",nm:"Vallone dei Mulini",m:["foto"],kind:"mirador",d:"El barranco con las ruinas de un molino del siglo XIII comidas por la vegetación; se ve desde la barandilla, junto a Piazza Tasso.",q:"Vallone dei Mulini Sorrento"},
  {cat:"sight",nm:"Claustro de San Francisco de Sorrento",m:["cultural", "romantico"],kind:"iglesia",d:"Un claustro del siglo XIV con arcos entrelazados y buganvillas, al lado de la Villa Comunale.",q:"Chiostro di San Francesco Sorrento"},
  {cat:"sight",nm:"Catedral de Sorrento",m:["cultural"],kind:"iglesia",d:"La catedral de San Felipe y Santiago, con el coro de madera taraceada, la artesanía de la ciudad.",q:"Duomo di Sorrento"},
  {cat:"sight",nm:"Museo Correale de Terranova",m:["cultural"],kind:"museo",d:"Pintura napolitana, porcelanas y muebles en la villa de una familia noble, con jardín sobre el acantilado. Cierra los lunes y abre por la mañana; del 10 de enero al 16 de marzo de 2027, cerrado.",q:"Museo Correale Sorrento"},
  {cat:"sight",nm:"Marina Grande de Sorrento",m:["foto", "gastro", "relax"],kind:"barrio",d:"El barrio de pescadores bajo el centro, con barcas en la playa y restaurantes de pescado.",q:"Marina Grande Sorrento"},
  {cat:"sight",nm:"Bagni della Regina Giovanna",m:["relax", "aventura", "foto"],kind:"playa",d:"Una piscina natural de roca entre las ruinas de una villa romana, a 2 km del centro: se baja andando por un camino. Gratis.",q:"Bagni della Regina Giovanna"},
  {cat:"sight",nm:"Barco de Sorrento a Positano y Amalfi",m:["foto", "romantico", "relax"],kind:"crucero",d:"El barco de línea por la costa Amalfitana, la mejor manera de ver los pueblos desde el mar. Solo de abril a octubre, y se suspende con mar movida; en invierno, el bus SITA.",q:"Amalfi coast ferry Positano"},
  {cat:"sight",nm:"Excursión a Positano",m:["foto", "romantico", "relax"],d:"El pueblo de casas de colores colgado del acantilado, con la Spiaggia Grande y la iglesia de cúpula de azulejos. En bus SITA (una hora) o en barco de abril a octubre.",q:"Positano"},
  {cat:"sight",nm:"Excursión a Amalfi y Ravello",m:["cultural", "foto", "romantico"],d:"Amalfi, con la catedral de San Andrés y su claustro del Paraíso, y arriba Ravello (bus desde Amalfi), con los jardines de Villa Rufolo, abiertos todos los días, y la terraza del Infinito de Villa Cimbrone (de 9 al atardecer, unos 10 €).",q:"Amalfi Duomo"},
  {cat:"sight",nm:"Excursión al Sendero de los Dioses",m:["aventura", "foto"],d:"El Sentiero degli Dei, de Bomerano (Agerola) a Nocelle, sobre Positano: unas 3 horas de camino a media ladera. Bus SITA desde Amalfi a Bomerano; calzado de montaña y agua.",q:"Sentiero degli Dei"},
  {cat:"sight",nm:"Excursión a Capri desde Sorrento",m:["romantico", "relax", "foto"],d:"El barco a Capri sale de Marina Piccola todo el año (unos 25 minutos): la Piazzetta, los Jardines de Augusto y Anacapri.",q:"Capri Faraglioni"},
  {cat:"sight",nm:"Excursión a Pompeya desde Sorrento",m:["cultural"],d:"La ciudad romana sepultada por el Vesubio, a media hora en el tren Circumvesuviana (parada Pompei Scavi). Reserva la entrada en su web.",q:"Pompeii ruins"},
  {cat:"comida",nm:"Da Emilia (Marina Grande)",m:["gastro", "relax"],d:"La trattoria de pescadores de Marina Grande, abierta desde 1947: pescado del día y ñoquis a la sorrentina junto a las barcas.",q:"Marina Grande Sorrento trattoria"},
  {cat:"atardecer",nm:"Villa Comunale de Sorrento",m:["romantico", "foto", "relax"],kind:"mirador",d:"El jardín-mirador sobre Marina Piccola, con el golfo de Nápoles y el Vesubio enfrente; de aquí baja un ascensor al puerto.",q:"Villa Comunale Sorrento"}
];
Object.assign(COORDS,{"Piazza Tasso":[40.62617,14.37581],"Vallone dei Mulini":[40.6249,14.37627],"Claustro de San Francisco de Sorrento":[40.62792,14.37321],"Catedral de Sorrento":[40.62559,14.37355],"Museo Correale de Terranova":[40.62878,14.38092],"Marina Grande de Sorrento":[40.6275,14.36563],"Bagni della Regina Giovanna":[40.63418,14.35121],"Barco de Sorrento a Positano y Amalfi":[40.62991,14.3768],"Excursión a Positano":[40.62763,14.48774],"Excursión a Amalfi y Ravello":[40.63446,14.60344],"Excursión al Sendero de los Dioses":[40.6297,14.53836],"Excursión a Capri desde Sorrento":[40.55576,14.23907],"Excursión a Pompeya desde Sorrento":[40.74851,14.48309],"Da Emilia (Marina Grande)":[40.62735,14.36524],"Villa Comunale de Sorrento":[40.62809,14.37284]});
Object.assign(KEYCC,{sorrento:"IT"});
Object.assign(FARES,{sorrento:"bus SITA por la costa (billete en estancos y bares); tren Circumvesuviana a Pompeya y Nápoles"});
Object.assign(CURR,{sorrento:{eur:1,mult:1.1}});
Object.assign(ALIAS,{sorrento:"sorrento","sorrento italia":"sorrento","costa amalfitana":"sorrento","costiera amalfitana":"sorrento","amalfi coast":"sorrento","sorrento y costa amalfitana":"sorrento",amalfi:"sorrento",positano:"sorrento",ravello:"sorrento"});
Object.assign(AUXQ,{sorrento:"Sorrento"});
if(!DESTINOS.some(d=>d.n==="Sorrento"))DESTINOS.push({n:"Sorrento",c:"Italia",fl:"🇮🇹",key:"sorrento"});
if(!DESTINOS.some(d=>d.n==="Costa Amalfitana"))DESTINOS.push({n:"Costa Amalfitana",c:"Italia",fl:"🇮🇹",key:"sorrento"});
Object.assign(TRANSIT,{
  sorrento:"El centro de Sorrento se hace andando. Por la costa Amalfitana, bus SITA (Positano, Amalfi; en Amalfi se cambia para Ravello) o barco de abril a octubre; a Pompeya y Nápoles, tren Circumvesuviana; a Capri, barco desde Marina Piccola.",
});
CLOSED.push([/^museo correale de terranova$/i,1,"los lunes"]);
HOURS.unshift([/^museo correale de terranova$/i,"09:30","14:30","14:30"]);
SEASON.push([/^barco de sorrento a positano y amalfi$/i,[4,5,6,7,8,9,10],"de abril a octubre"],[/^museo correale de terranova$/i,[4,5,6,7,8,9,10,11,12],"de abril a diciembre (del 10 de enero al 16 de marzo de 2027, cerrado)"]);
DURX.push([/excursi[oó]n a positano/i,360],[/excursi[oó]n a amalfi y ravello/i,480],[/sendero de los dioses/i,480],[/excursi[oó]n a capri desde sorrento/i,480],[/excursi[oó]n a pompeya desde sorrento/i,360],[/^barco de sorrento a positano y amalfi$/i,240]);
Object.assign(VENUEX,{
  "Barco de Sorrento a Positano y Amalfi":{busy:"Los barcos de la mañana van llenos en julio y agosto.",bring:"Chaqueta: en cubierta hace viento.",price:"Confírmalo en la web de la naviera",tip:"Si hay mar movida se suspende: vuelve en bus SITA."},
});
Object.assign(INFO_MAS.best,{sorrento:["May – Jun · Sep – Oct","20° – 28°"]});
Object.assign(INFO_MAS.cur,{sorrento:"Euro (€)"});
Object.assign(GUIDE_REV,{sorrento:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Cagliari, Mánchester y Liverpool — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.cagliari=[
  {cat:"sight",nm:"Barrio de Castello (Cagliari)",m:["foto", "cultural", "romantico"],kind:"barrio",d:"La ciudadela amurallada en lo alto de la colina, con callejones, torres pisanas y miradores sobre el puerto.",q:"Castello Cagliari"},
  {cat:"sight",nm:"Catedral de Cagliari",m:["cultural"],kind:"iglesia",d:"La catedral de Santa María, en Castello, con fachada neorrománica, púlpitos medievales y una cripta llena de santos.",q:"Cattedrale di Cagliari"},
  {cat:"sight",nm:"Torre dell'Elefante",m:["foto", "cultural"],kind:"monumento",d:"La torre pisana de 1307 con el elefante de piedra, puerta de Castello. Reabierta tras obras de consolidación: confirma el horario en la web del ayuntamiento.",q:"Torre dell'Elefante Cagliari"},
  {cat:"sight",nm:"Museo Arqueológico Nacional de Cagliari",m:["cultural"],kind:"museo",d:"Los bronces nurágicos y algunos gigantes de Mont'e Prama, en la Cittadella dei Musei. De 8:30 a 19:30 (confirma el día de cierre en su web).",q:"Museo Archeologico Cagliari bronzetti"},
  {cat:"sight",nm:"Barrio de Marina (Cagliari)",m:["gastro", "foto"],kind:"barrio",d:"El barrio entre el puerto y Castello, de calles estrechas llenas de trattorias, con la via Roma y sus soportales.",q:"Marina Cagliari"},
  {cat:"sight",nm:"Mercado de San Benedetto",m:["gastro"],kind:"mercado",d:"El gran mercado de abastos de la ciudad (pescado, quesos, embutidos sardos), mientras se reforma el edificio, en una carpa provisional en piazza Nazzari. Por la mañana; los domingos, cerrado.",q:"Mercato San Benedetto Cagliari"},
  {cat:"sight",nm:"Basílica de Bonaria",m:["cultural"],kind:"iglesia",d:"El santuario de la virgen de los marineros (la que dio nombre a Buenos Aires), en lo alto de una escalinata con vistas al golfo.",q:"Basilica di Bonaria"},
  {cat:"sight",nm:"Poetto",m:["relax", "fiesta"],kind:"playa",d:"La playa de la ciudad, casi 8 km de arena entre la Sella del Diavolo y Quartu, con chiringuitos que en verano ponen música por la noche. Bus CTM desde el centro.",q:"Poetto beach Cagliari"},
  {cat:"sight",nm:"Sella del Diavolo",m:["aventura", "foto"],kind:"mirador",d:"El promontorio sobre el Poetto: un sendero sube desde Calamosca a las ruinas y a vistas de todo el golfo. Lleva agua y no vayas a mediodía en verano.",q:"Sella del Diavolo Cagliari"},
  {cat:"sight",nm:"Parque de Molentargius",m:["foto", "relax"],kind:"parque",d:"Las salinas y lagunas junto al Poetto, con flamencos todo el año, a pie o en bici. Entrada libre.",q:"Molentargius flamingos"},
  {cat:"sight",nm:"Excursión a Nora",m:["cultural", "foto"],d:"Las ruinas de la ciudad fenicia y romana sobre el mar, junto a Pula, a unos 40 minutos: teatro, termas y mosaicos.",q:"Nora archaeological site Pula"},
  {cat:"sight",nm:"Excursión a Su Nuraxi de Barumini",m:["cultural", "aventura"],d:"El poblado nurágico Patrimonio de la Humanidad, a una hora en coche. Solo se visita con guía, en grupos que salen cada poco.",q:"Su Nuraxi Barumini"},
  {cat:"sight",nm:"Excursión a Villasimius",m:["relax", "foto"],d:"Las playas de agua transparente del cabo Carbonara, a una hora en coche o bus.",q:"Villasimius beach"},
  {cat:"atardecer",nm:"Bastione di Saint Remy",m:["romantico", "foto"],kind:"mirador",d:"La gran terraza del bastión, siempre abierta y gratis, con la ciudad, el puerto y el golfo a tus pies. Se sube por la escalinata de piazza Costituzione.",q:"Bastione Saint Remy Cagliari"}
];
DB.manchester=[
  {cat:"sight",nm:"Biblioteca John Rylands",m:["cultural", "foto"],kind:"museo",d:"La biblioteca neogótica de Deansgate, con la sala de lectura histórica y un fragmento del Evangelio de Juan del siglo II. Abre de miércoles a sábado, de 10 a 17.",q:"John Rylands Library reading room"},
  {cat:"sight",nm:"Catedral de Mánchester",m:["cultural"],kind:"iglesia",d:"La catedral gótica junto al mercado medieval de Shambles, con la sillería de madera tallada.",q:"Manchester Cathedral"},
  {cat:"sight",nm:"Museo de Mánchester",m:["cultural"],kind:"museo",d:"El museo de la universidad: dinosaurios, Egipto y la galería del sur de Asia. Gratis; cerrado los lunes, y el miércoles abre hasta las 21.",q:"Manchester Museum"},
  {cat:"sight",nm:"Whitworth",m:["cultural"],kind:"museo",d:"La galería de arte de la universidad, con papel pintado, textiles y obra gráfica, abierta al parque. Gratis; cerrada los lunes.",q:"Whitworth gallery Manchester"},
  {cat:"sight",nm:"Manchester Art Gallery",m:["cultural"],kind:"museo",d:"Prerrafaelitas y arte británico en el centro. Gratis; confirma los días de apertura en su web.",q:"Manchester Art Gallery"},
  {cat:"sight",nm:"Museo de la Ciencia y la Industria",m:["cultural", "aventura"],kind:"museo",d:"El museo de la ciudad que inventó la revolución industrial, en la estación de tren de pasajeros más antigua del mundo. Gratis, todos los días de 10 a 17; hay salas en obras.",q:"Science and Industry Museum Manchester"},
  {cat:"sight",nm:"People's History Museum",m:["cultural"],kind:"museo",d:"El museo de la democracia británica: estandartes sindicales, sufragistas y protestas. Gratis; cerrado los martes.",q:"People's History Museum Manchester"},
  {cat:"sight",nm:"National Football Museum",m:["cultural", "aventura"],kind:"museo",d:"El museo del fútbol inglés, en el edificio de cristal de Urbis. Todos los días de 10 a 17; de pago.",q:"National Football Museum"},
  {cat:"sight",nm:"Estadio de Old Trafford (museo y visita)",m:["aventura"],kind:"monumento",d:"El museo y la visita al estadio del Manchester United, a 20 minutos en tranvía. Los días de partido en casa no hay visitas: reserva en su web.",q:"Old Trafford stadium"},
  {cat:"sight",nm:"Albert Square y el Ayuntamiento",m:["foto", "cultural"],kind:"plaza",d:"La plaza del ayuntamiento neogótico de Mánchester. El edificio está en obras hasta 2027: se ve por fuera.",q:"Manchester Town Hall Albert Square"},
  {cat:"sight",nm:"Northern Quarter",m:["compras", "foto", "fiesta"],kind:"barrio",d:"El barrio de ladrillo de las tiendas de discos, los murales, los cafés y los bares.",q:"Northern Quarter Manchester"},
  {cat:"sight",nm:"Castlefield",m:["foto", "relax"],kind:"barrio",d:"Los canales, los puentes de hierro del ferrocarril y los restos del fuerte romano, al final de Deansgate.",q:"Castlefield Manchester canal"},
  {cat:"sight",nm:"Excursión al Peak District (Castleton)",m:["aventura", "foto"],d:"El parque nacional, a una hora: Castleton, con cuevas y las ruinas del castillo, y la subida a Mam Tor. Tren a Hope y un paseo, o bus.",q:"Castleton Peak District"},
  {cat:"comida",nm:"Mackie Mayor",m:["gastro"],d:"El antiguo mercado de la carne, de 1858, convertido en un comedor de puestos de comida bajo la cubierta de hierro. Cerrado los lunes.",q:"Mackie Mayor Manchester"},
  {cat:"copas",nm:"Canal Street",m:["fiesta"],d:"La calle de los bares del barrio gay, junto al canal de Rochdale, animada todas las noches.",q:"Canal Street Manchester"},
  {cat:"disco",nm:"The Warehouse Project",m:["fiesta"],d:"La temporada de clubbing de la ciudad, en la antigua estación de Mayfield (Depot Mayfield): de septiembre a fin de año, sobre todo viernes y sábados. Entradas anticipadas.",q:"Warehouse Project Manchester"}
];
DB.liverpool=[
  {cat:"sight",nm:"Royal Albert Dock",m:["foto", "compras"],kind:"barrio",d:"Los almacenes victorianos de ladrillo y hierro alrededor de la dársena, hoy con museos, tiendas y restaurantes.",q:"Royal Albert Dock Liverpool"},
  {cat:"sight",nm:"The Beatles Story",m:["cultural"],kind:"museo",d:"El museo de los Beatles en el Albert Dock, de Hamburgo al Cavern y la ruptura. Todos los días desde las 9 (en invierno cierra a las 17:30; los sábados, a las 18:30).",q:"The Beatles Story Liverpool"},
  {cat:"sight",nm:"Museum of Liverpool",m:["cultural"],kind:"museo",d:"La historia de la ciudad, del puerto al fútbol y la música, en el edificio blanco de Pier Head. Gratis; confirma los días de apertura en su web.",q:"Museum of Liverpool"},
  {cat:"sight",nm:"Merseyside Maritime Museum",m:["cultural"],kind:"museo",d:"El museo del puerto: emigrantes, el Titanic y, en el último piso, el Museo Internacional de la Esclavitud. Gratis; confirma los días en su web.",q:"Merseyside Maritime Museum"},
  {cat:"sight",nm:"Catedral de Liverpool",m:["cultural", "foto"],kind:"iglesia",d:"La catedral anglicana, la más grande de Gran Bretaña, de piedra arenisca roja, con torre a la que se puede subir.",q:"Liverpool Cathedral"},
  {cat:"sight",nm:"Catedral Metropolitana de Liverpool",m:["cultural", "foto"],kind:"iglesia",d:"La catedral católica de los años 60, redonda y con corona de vidrieras, al otro extremo de Hope Street.",q:"Liverpool Metropolitan Cathedral"},
  {cat:"sight",nm:"St George's Hall",m:["cultural"],kind:"monumento",d:"El gran edificio neoclásico frente a la estación de Lime Street, con su sala de conciertos y los antiguos juzgados.",q:"St George's Hall Liverpool"},
  {cat:"sight",nm:"Walker Art Gallery",m:["cultural"],kind:"museo",d:"La pinacoteca de la ciudad, de los maestros antiguos a los prerrafaelitas y Hockney. Gratis; confirma los días de apertura en su web.",q:"Walker Art Gallery"},
  {cat:"sight",nm:"Mathew Street",m:["fiesta", "foto"],kind:"barrio",d:"La calle del Cavern Club, con la estatua de John Lennon y bares con música en directo.",q:"Mathew Street Liverpool"},
  {cat:"sight",nm:"Ferry del Mersey (River Explorer)",m:["foto", "relax"],kind:"crucero",d:"El crucero de 50 minutos por el Mersey en el ferry de la canción, desde Pier Head, todos los días, cada hora de 10 a 16.",q:"Mersey Ferry"},
  {cat:"sight",nm:"Estadio de Anfield (museo y visita)",m:["aventura"],kind:"monumento",d:"El museo y la visita al estadio del Liverpool FC, a 20 minutos en bus. Hay días sin visita (partidos, conciertos): reserva en su web.",q:"Anfield stadium"},
  {cat:"sight",nm:"Baltic Triangle",m:["fiesta", "foto"],kind:"barrio",d:"El antiguo barrio de almacenes junto a los muelles, hoy de murales, cervecerías y locales de música.",q:"Baltic Triangle Liverpool"},
  {cat:"sight",nm:"Excursión a Chester",m:["cultural", "foto", "compras"],d:"La ciudad amurallada romana con las «Rows», galerías de madera de dos pisos, a 45 minutos en tren.",q:"Chester Rows"},
  {cat:"copas",nm:"Cavern Club",m:["fiesta"],d:"El sótano donde tocaron los Beatles, reconstruido, con música en directo todos los días desde las 11 (de domingo a miércoles hasta medianoche; viernes y sábados, hasta las 2). Entrada unas 6 £, solo con tarjeta.",q:"Cavern Club"},
  {cat:"atardecer",nm:"Pier Head",m:["romantico", "foto"],kind:"mirador",d:"El muelle de las Tres Gracias (Royal Liver Building, Cunard y Port of Liverpool), mirando al oeste sobre el Mersey.",q:"Pier Head Liverpool Three Graces"}
];
Object.assign(COORDS,{"Barrio de Castello (Cagliari)":[39.22025,9.11708],"Catedral de Cagliari":[39.21876,9.11698],"Torre dell'Elefante":[39.21796,9.1149],"Museo Arqueológico Nacional de Cagliari":[39.22235,9.11665],"Barrio de Marina (Cagliari)":[39.21251,9.11056],"Mercado de San Benedetto":[39.22583,9.12292],"Basílica de Bonaria":[39.20844,9.12547],"Poetto":[39.2139,9.17732],"Sella del Diavolo":[39.18745,9.16041],"Parque de Molentargius":[39.21941,9.16248],"Excursión a Nora":[38.98442,9.01638],"Excursión a Su Nuraxi de Barumini":[39.70587,8.99089],"Excursión a Villasimius":[39.14314,9.52085],"Bastione di Saint Remy":[39.21625,9.11639],"Biblioteca John Rylands":[53.48042,-2.24914],"Catedral de Mánchester":[53.48523,-2.2444],"Museo de Mánchester":[53.46604,-2.23373],"Whitworth":[53.46021,-2.22955],"Manchester Art Gallery":[53.47864,-2.24142],"Museo de la Ciencia y la Industria":[53.47726,-2.2547],"People's History Museum":[53.48135,-2.25343],"National Football Museum":[53.48576,-2.24211],"Estadio de Old Trafford (museo y visita)":[53.46311,-2.29139],"Albert Square y el Ayuntamiento":[53.47951,-2.24493],"Northern Quarter":[53.48354,-2.23511],"Castlefield":[53.47582,-2.2557],"Excursión al Peak District (Castleton)":[53.3407,-1.78679],"Mackie Mayor":[53.48549,-2.23486],"Canal Street":[53.47666,-2.2375],"The Warehouse Project":[53.47568,-2.22802],"Royal Albert Dock":[53.40009,-2.99247],"The Beatles Story":[53.39927,-2.99207],"Museum of Liverpool":[53.40296,-2.99558],"Merseyside Maritime Museum":[53.40134,-2.99275],"Catedral de Liverpool":[53.39732,-2.97318],"Catedral Metropolitana de Liverpool":[53.40472,-2.96871],"St George's Hall":[53.40866,-2.98016],"Walker Art Gallery":[53.41002,-2.97963],"Mathew Street":[53.40635,-2.98732],"Ferry del Mersey (River Explorer)":[53.40457,-2.99836],"Estadio de Anfield (museo y visita)":[53.43021,-2.96193],"Baltic Triangle":[53.39574,-2.98004],"Excursión a Chester":[53.19681,-2.85431],"Cavern Club":[53.40627,-2.9879],"Pier Head":[53.40518,-2.9953]});
Object.assign(KEYCC,{cagliari:"IT",manchester:"GB",liverpool:"GB"});
Object.assign(FARES,{cagliari:"bus CTM (también al Poetto)",manchester:"tranvía Metrolink y bus Bee Network",liverpool:"bus Merseytravel y tren Merseyrail; a Anfield, bus desde el centro"});
Object.assign(CURR,{cagliari:{eur:1,mult:.85},manchester:{sym:"£",rate:.85,step:1,mult:1.05},liverpool:{sym:"£",rate:.85,step:1,mult:1}});
Object.assign(ALIAS,{cagliari:"cagliari","cagliari italia":"cagliari","cagliari cerdena":"cagliari",casteddu:"cagliari",manchester:"manchester","manchester reino unido":"manchester","manchester inglaterra":"manchester",liverpool:"liverpool","liverpool reino unido":"liverpool","liverpool inglaterra":"liverpool"});
Object.assign(AUXQ,{cagliari:"Cagliari",manchester:"Manchester",liverpool:"Liverpool"});
if(!DESTINOS.some(d=>d.n==="Liverpool"))DESTINOS.push({n:"Liverpool",c:"Reino Unido",fl:"🇬🇧",key:"liverpool"});
if(!DESTINOS.some(d=>d.n==="Cagliari"))DESTINOS.push({n:"Cagliari",c:"Italia",fl:"🇮🇹",key:"cagliari"});
if(!DESTINOS.some(d=>d.n==="Mánchester"))DESTINOS.push({n:"Mánchester",c:"Reino Unido",fl:"🇬🇧",key:"manchester"});
Object.assign(TRANSIT,{
  cagliari:"Castello, Marina y Villanova se hacen andando (con cuestas). Al Poetto y Molentargius, bus CTM; a Nora, Barumini y Villasimius, mejor en coche (hay bus ARST a Pula y Villasimius).",
  manchester:"El centro se hace andando. A Old Trafford y Salford Quays, tranvía Metrolink; al Peak District, tren desde Piccadilly.",
  liverpool:"El centro, el Albert Dock y Pier Head se hacen andando. Al otro lado del Mersey, el ferry; a Anfield, bus (unos 20 minutos); a Chester, tren Merseyrail.",
});
CLOSED.push([/^mercado de san benedetto$/i,0,"los domingos"],[/^biblioteca john rylands$/i,[0,1,2],"de domingo a martes"],[/^museo de m[aá]nchester$/i,1,"los lunes"],[/^whitworth$/i,1,"los lunes"],[/^people's history museum$/i,2,"los martes"],[/^mackie mayor$/i,1,"los lunes"]);
HOURS.unshift([/^the beatles story$/i,"09:00","17:30","17:30"],[/^ferry del mersey/i,"10:00","17:00","17:00"],[/^museo arqueol[oó]gico nacional de cagliari$/i,"08:30","19:30","19:30"],[/^biblioteca john rylands$/i,"10:00","17:00","17:00"],[/^museo de m[aá]nchester$/i,"10:00","17:00","17:00"],[/^people's history museum$/i,"10:00","17:00","17:00"],[/^museo de la ciencia y la industria$/i,"10:00","17:00","17:00"],[/^national football museum$/i,"10:00","17:00","17:00"]);
BOOK.push([/^estadio de anfield/i,"unos días","Hay días sin visita (partidos y conciertos): mira las fechas en su web."],[/^estadio de old trafford/i,"unos días","Sin visitas los días de partido en casa; mira las fechas en su web."],[/^the warehouse project$/i,"semanas","Las noches grandes se agotan: entrada anticipada."],[/su nuraxi de barumini/i,"el mismo día","Solo con visita guiada, por turnos."]);
DURX.push([/excursi[oó]n a chester/i,360],[/^estadio de anfield/i,150],[/^ferry del mersey/i,60],[/excursi[oó]n a nora/i,300],[/excursi[oó]n a su nuraxi/i,360],[/excursi[oó]n a villasimius/i,420],[/^sella del diavolo$/i,180],[/excursi[oó]n al peak district/i,480],[/^estadio de old trafford/i,150]);
CLUBN.push([/^the warehouse project$/i,[5,6],"sobre todo viernes y sábados: mira el calendario de la temporada",[9,10,11,12]]);
Object.assign(INFO_MAS.best,{cagliari:["May – Jun · Sep – Oct","20° – 29°"],manchester:["May – Sep","15° – 20°"],liverpool:["May – Sep","15° – 20°"]});
Object.assign(INFO_MAS.cur,{cagliari:"Euro (€)",manchester:"Libra esterlina (£)",liverpool:"Libra esterlina (£)"});
Object.assign(GUIDE_REV,{cagliari:"nov. 2026",manchester:"nov. 2026",liverpool:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Bath, Oxford y York — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.bath=[
  {cat:"sight",nm:"Termas romanas de Bath",m:["cultural", "foto"],kind:"museo",d:"Los baños romanos de aguas calientes, con la gran piscina verde, el templo de Sulis Minerva y el museo. En invierno, de 9:30 a 17:00; en verano, hasta las 18:00. Mejor con entrada reservada.",q:"Roman Baths Bath"},
  {cat:"sight",nm:"Abadía de Bath",m:["cultural", "foto"],kind:"iglesia",d:"La abadía gótica con la fachada de los ángeles subiendo por escaleras y bóvedas de abanico. De lunes a sábado; el domingo solo de 13:00 a 15:30, entre servicios. Subida a la torre con visita guiada.",q:"Bath Abbey"},
  {cat:"sight",nm:"Pulteney Bridge",m:["foto", "romantico"],kind:"puente",d:"El puente georgiano con tiendas a los dos lados, sobre la presa en herradura del Avon.",q:"Pulteney Bridge Bath"},
  {cat:"sight",nm:"Royal Crescent",m:["foto", "romantico"],kind:"monumento",d:"La media luna de 30 casas georgianas frente al césped de Royal Victoria Park, el gran símbolo de la ciudad.",q:"Royal Crescent Bath"},
  {cat:"sight",nm:"No. 1 Royal Crescent",m:["cultural"],kind:"museo",d:"Una de las casas de la media luna, amueblada como en el siglo XVIII, de la cocina al salón. Cerrada los lunes.",q:"No 1 Royal Crescent"},
  {cat:"sight",nm:"The Circus (Bath)",m:["foto"],kind:"plaza",d:"La plaza circular de casas georgianas de John Wood, a un paso del Royal Crescent.",q:"The Circus Bath"},
  {cat:"sight",nm:"Thermae Bath Spa",m:["relax", "romantico"],kind:"termas",d:"El balneario moderno con las aguas termales de la ciudad y una piscina en la azotea con vistas a la abadía. Todos los días de 9:00 a 21:30; reserva, sobre todo el fin de semana.",q:"Thermae Bath Spa rooftop pool"},
  {cat:"sight",nm:"Holburne Museum",m:["cultural"],kind:"museo",d:"La colección de arte (Gainsborough, Stubbs, porcelanas) en una mansión al final de Great Pulteney Street. Todos los días; el domingo desde las 11.",q:"Holburne Museum Bath"},
  {cat:"sight",nm:"Mercado de Navidad de Bath",m:["compras", "romantico"],d:"Las casetas de madera entre la abadía y las termas; en 2026, del 26 de noviembre al 13 de diciembre. Entrada libre.",q:"Bath Christmas Market"},
  {cat:"sight",nm:"Excursión a Stonehenge",m:["cultural", "aventura", "foto"],d:"El círculo de piedras de hace 4.500 años, a una hora en bus turístico o coche. Compra la entrada en la web de English Heritage (más barata que en taquilla).",q:"Stonehenge"}
];
DB.oxford=[
  {cat:"sight",nm:"Biblioteca Bodleiana",m:["cultural", "foto"],kind:"monumento",d:"La biblioteca de la universidad, con el patio de las Escuelas y la Divinity School; la antigua biblioteca de Duke Humfrey solo con visita guiada (reserva en su web).",q:"Bodleian Library"},
  {cat:"sight",nm:"Radcliffe Camera",m:["foto"],kind:"monumento",d:"La rotonda de cúpula de la biblioteca, en el centro de Radcliffe Square; por dentro solo para lectores o con visita guiada.",q:"Radcliffe Camera"},
  {cat:"sight",nm:"Christ Church (Oxford)",m:["cultural", "foto"],kind:"monumento",d:"El college más grande, con el comedor que inspiró el de Harry Potter, la catedral y Tom Quad. Entrada con hora: las entradas salen los viernes para la semana siguiente; el comedor cierra a la hora de comer de los estudiantes.",q:"Christ Church Oxford Great Hall"},
  {cat:"sight",nm:"Museo Ashmolean",m:["cultural"],kind:"museo",d:"El museo de arte y arqueología de la universidad, el más antiguo del país abierto al público. Gratis, todos los días de 10 a 17.",q:"Ashmolean Museum"},
  {cat:"sight",nm:"Pitt Rivers Museum",m:["cultural", "foto"],kind:"museo",d:"Un almacén victoriano de vitrinas con medio millón de objetos de todo el mundo, detrás del museo de historia natural. Gratis; de 10 a 17 (los lunes, desde las 12).",q:"Pitt Rivers Museum"},
  {cat:"sight",nm:"Puente de los Suspiros de Oxford",m:["foto", "romantico"],kind:"puente",d:"El puente cubierto de Hertford College sobre New College Lane.",q:"Bridge of Sighs Oxford"},
  {cat:"sight",nm:"Torre de la iglesia de St Mary (Oxford)",m:["foto"],kind:"mirador",d:"La torre de la iglesia de la universidad, con la mejor vista de Radcliffe Square y las agujas de los colleges. Subida de pago por escalera estrecha.",q:"University Church St Mary Oxford tower view"},
  {cat:"sight",nm:"Covered Market de Oxford",m:["gastro", "compras"],d:"El mercado cubierto del siglo XVIII, con carnicerías, pastelerías y cafés.",q:"Covered Market Oxford"},
  {cat:"sight",nm:"Paseo en batea por el Cherwell",m:["romantico", "relax"],kind:"crucero",d:"Alquilar un punt (batea de pértiga) en Magdalen Bridge y bajar por el río entre prados. Solo en temporada (de mayo a septiembre, según el tiempo).",q:"punting Oxford Magdalen Bridge"},
  {cat:"sight",nm:"Excursión a Blenheim Palace",m:["cultural", "foto"],d:"El palacio barroco donde nació Churchill, con sus jardines, a media hora en bus. Confirma fechas y entrada en su web.",q:"Blenheim Palace"},
  {cat:"copas",nm:"Turf Tavern",m:["fiesta", "gastro"],d:"El pub escondido entre callejones bajo las murallas, con patios y siglos de historia.",q:"Turf Tavern Oxford"}
];
DB.york=[
  {cat:"sight",nm:"Catedral de York",m:["cultural", "foto"],kind:"iglesia",d:"York Minster, la gran catedral gótica, con la vidriera del Este y la torre central (desde 8 años). El domingo, horario corto y entrada con reserva.",q:"York Minster"},
  {cat:"sight",nm:"The Shambles",m:["foto", "compras"],kind:"barrio",d:"La calle medieval de casas de entramado que casi se tocan por arriba.",q:"The Shambles York"},
  {cat:"sight",nm:"Murallas de York",m:["foto", "aventura"],kind:"monumento",d:"El paseo por lo alto de las murallas medievales, unos 3 km de puerta a puerta (bar).",q:"York city walls"},
  {cat:"sight",nm:"Jorvik Viking Centre",m:["cultural", "aventura"],kind:"museo",d:"La York vikinga reconstruida en el sitio de la excavación, con un recorrido en vagoneta. Entrada solo con reserva; última entrada a las 16:30 (en invierno, a las 15:30).",q:"Jorvik Viking Centre"},
  {cat:"sight",nm:"National Railway Museum",m:["cultural", "aventura"],kind:"museo",d:"El museo del ferrocarril, con locomotoras de vapor, trenes reales y un Shinkansen. Gratis; confirma los días de apertura en su web.",q:"National Railway Museum York"},
  {cat:"sight",nm:"Clifford's Tower",m:["foto", "cultural"],kind:"monumento",d:"La torre del castillo normando sobre su montículo, con vistas de la ciudad desde arriba.",q:"Clifford's Tower York"},
  {cat:"sight",nm:"York Castle Museum",m:["cultural"],kind:"museo",d:"El museo de la vida cotidiana, con una calle victoriana entera reconstruida y la antigua cárcel.",q:"York Castle Museum Kirkgate"},
  {cat:"sight",nm:"Museum Gardens y abadía de St Mary",m:["relax", "foto"],kind:"parque",d:"Los jardines junto al río con las ruinas de la abadía benedictina de St Mary.",q:"St Mary's Abbey York"},
  {cat:"sight",nm:"Excursión a Whitby",m:["foto", "aventura"],d:"El puerto pesquero con las ruinas de la abadía sobre el acantilado que inspiraron Drácula, a unas dos horas en bus.",q:"Whitby Abbey"},
  {cat:"desayuno",nm:"Bettys (York)",m:["gastro", "romantico"],d:"El salón de té de 1936 en St Helen's Square: desayuno inglés, té y pasteles. Suele haber cola.",q:"Bettys York tea room"}
];
Object.assign(COORDS,{"Termas romanas de Bath":[51.38103,-2.35955],"Abadía de Bath":[51.38145,-2.35887],"Pulteney Bridge":[51.38304,-2.35792],"Royal Crescent":[51.38727,-2.36823],"No. 1 Royal Crescent":[51.38663,-2.36713],"The Circus (Bath)":[51.3862,-2.36376],"Thermae Bath Spa":[51.38057,-2.36103],"Holburne Museum":[51.38575,-2.35082],"Mercado de Navidad de Bath":[51.38134,-2.35968],"Excursión a Stonehenge":[51.18433,-1.85733],"Biblioteca Bodleiana":[51.75406,-1.2547],"Radcliffe Camera":[51.75345,-1.25399],"Christ Church (Oxford)":[51.75043,-1.25542],"Museo Ashmolean":[51.7555,-1.26026],"Pitt Rivers Museum":[51.75876,-1.25506],"Puente de los Suspiros de Oxford":[51.7545,-1.25378],"Torre de la iglesia de St Mary (Oxford)":[51.75276,-1.25377],"Covered Market de Oxford":[51.75273,-1.25672],"Paseo en batea por el Cherwell":[51.75087,-1.24564],"Excursión a Blenheim Palace":[51.84743,-1.37743],"Turf Tavern":[51.75469,-1.25286],"Catedral de York":[53.96236,-1.08208],"The Shambles":[53.9593,-1.08003],"Murallas de York":[53.96272,-1.08505],"Jorvik Viking Centre":[53.95739,-1.08029],"National Railway Museum":[53.9605,-1.09611],"Clifford's Tower":[53.95583,-1.08018],"York Castle Museum":[53.95522,-1.07813],"Museum Gardens y abadía de St Mary":[53.96211,-1.08817],"Excursión a Whitby":[54.48758,-0.60657],"Bettys (York)":[53.96012,-1.08422]});
Object.assign(KEYCC,{bath:"GB",oxford:"GB",york:"GB"});
Object.assign(FARES,{bath:"el centro se hace andando; bus First",oxford:"el centro se hace andando; bus Oxford Bus Company",york:"el centro se hace andando"});
Object.assign(CURR,{bath:{sym:"£",rate:.85,step:1,mult:1.1},oxford:{sym:"£",rate:.85,step:1,mult:1.1},york:{sym:"£",rate:.85,step:1,mult:1}});
Object.assign(ALIAS,{bath:"bath","bath inglaterra":"bath","bath reino unido":"bath",oxford:"oxford","oxford inglaterra":"oxford","oxford reino unido":"oxford",york:"york","york inglaterra":"york","york reino unido":"york"});
Object.assign(AUXQ,{bath:"Bath",oxford:"Oxford",york:"York"});
if(!DESTINOS.some(d=>d.n==="Bath"))DESTINOS.push({n:"Bath",c:"Reino Unido",fl:"🇬🇧",key:"bath"});
if(!DESTINOS.some(d=>d.n==="Oxford"))DESTINOS.push({n:"Oxford",c:"Reino Unido",fl:"🇬🇧",key:"oxford"});
if(!DESTINOS.some(d=>d.n==="York"))DESTINOS.push({n:"York",c:"Reino Unido",fl:"🇬🇧",key:"york"});
Object.assign(TRANSIT,{
  bath:"El centro se hace andando (cuesta arriba hacia el Royal Crescent). A Stonehenge, bus turístico o coche; a Londres, tren desde Bath Spa.",
  oxford:"El centro de los colleges se hace andando. A Blenheim Palace, bus desde el centro; a Londres, tren o bus.",
  york:"Todo el casco se hace andando, también por las murallas. A Whitby, bus; a Londres, tren desde la estación, junto al museo del ferrocarril.",
});
CLOSED.push([/^no\. 1 royal crescent$/i,1,"los lunes"]);
HOURS.unshift([/^termas romanas de bath$/i,"09:30","17:00","17:00"],[/^abad[ií]a de bath$/i,"10:00","17:30","17:30"],[/^thermae bath spa$/i,"09:00","21:30","21:30"],[/^holburne museum$/i,"10:00","17:00","17:00"],[/^no\. 1 royal crescent$/i,"10:00","17:30","17:30"],[/^museo ashmolean$/i,"10:00","17:00","17:00"],[/^pitt rivers museum$/i,"10:00","17:00","17:00",{1:["12:00",null]}]);
SEASON.push([/^mercado de navidad de bath$/i,[11,12],"de finales de noviembre a mediados de diciembre"],[/^paseo en batea por el cherwell$/i,[5,6,7,8,9],"de mayo a septiembre"]);
BOOK.push([/^termas romanas de bath$/i,"unos días","Con entrada reservada entras a tu hora y evitas la cola."],[/^thermae bath spa$/i,"unos días","Los fines de semana se llena."],[/excursi[oó]n a stonehenge/i,"unos días","Online es más barata; en verano, reserva sí o sí."],[/^christ church \(oxford\)$/i,"la semana antes","Las entradas salen los viernes para la semana siguiente."],[/^biblioteca bodleiana$/i,"unos días","Las visitas guiadas por dentro tienen plazas limitadas."],[/^jorvik viking centre$/i,"unos días","Solo con entrada reservada."]);
DURX.push([/excursi[oó]n a stonehenge/i,300],[/excursi[oó]n a blenheim/i,360],[/excursi[oó]n a whitby/i,540],[/^thermae bath spa$/i,150],[/^paseo en batea por el cherwell$/i,90],[/^murallas de york$/i,120]);
Object.assign(INFO_MAS.best,{bath:["May – Sep","16° – 22°"],oxford:["May – Sep","16° – 22°"],york:["May – Sep","15° – 21°"]});
Object.assign(INFO_MAS.cur,{bath:"Libra esterlina (£)",oxford:"Libra esterlina (£)",york:"Libra esterlina (£)"});
Object.assign(GUIDE_REV,{bath:"nov. 2026",oxford:"nov. 2026",york:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Glasgow, Belfast y Brighton — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.glasgow=[
  {cat:"sight",nm:"Kelvingrove Art Gallery and Museum",m:["cultural", "foto"],kind:"museo",d:"El gran museo de arenisca roja del West End: Dalí, impresionistas, Mackintosh y un Spitfire colgado del techo. Gratis, todos los días de 10 a 17 (viernes y domingo, desde las 11).",q:"Kelvingrove Art Gallery and Museum"},
  {cat:"sight",nm:"Riverside Museum",m:["cultural", "aventura"],kind:"museo",d:"El museo del transporte en el edificio de zigzag de Zaha Hadid junto al Clyde, con calles antiguas reconstruidas y el velero Glenlee amarrado delante. Gratis; confirma el horario en su web.",q:"Riverside Museum Glasgow"},
  {cat:"sight",nm:"Burrell Collection",m:["cultural", "relax"],kind:"museo",d:"La colección de arte de un naviero (tapices, Degas, arte chino) en un edificio de cristal dentro del parque de Pollok. Gratis; de 10 a 17 (viernes y domingo, desde las 11).",q:"Burrell Collection Glasgow"},
  {cat:"sight",nm:"Catedral de Glasgow",m:["cultural"],kind:"iglesia",d:"La catedral gótica medieval que se salvó entera de la Reforma, con la cripta de San Mungo.",q:"Glasgow Cathedral"},
  {cat:"sight",nm:"Necrópolis de Glasgow",m:["foto", "romantico"],kind:"mirador",d:"El cementerio victoriano en la colina detrás de la catedral, lleno de mausoleos, con vistas de la ciudad.",q:"Glasgow Necropolis"},
  {cat:"sight",nm:"George Square",m:["foto"],kind:"plaza",d:"La plaza central, con las estatuas y el City Chambers victoriano.",q:"George Square Glasgow"},
  {cat:"sight",nm:"Universidad de Glasgow",m:["foto", "cultural"],kind:"monumento",d:"El edificio neogótico de Gilbert Scott sobre Kelvingrove Park, con los claustros abovedados.",q:"University of Glasgow cloisters"},
  {cat:"sight",nm:"Merchant City",m:["fiesta", "gastro", "compras"],kind:"barrio",d:"El barrio de los antiguos comerciantes, con edificios restaurados, bares y restaurantes.",q:"Merchant City Glasgow"},
  {cat:"sight",nm:"Excursión al lago Lomond",m:["relax", "foto", "aventura"],d:"El gran lago de las Tierras Altas, a 45 minutos en tren hasta Balloch, con barcos y paseos por la orilla.",q:"Loch Lomond Balloch"},
  {cat:"sight",nm:"Excursión al castillo de Stirling",m:["cultural", "foto"],d:"El castillo de los reyes de Escocia sobre su roca, con el palacio renacentista restaurado, a 45 minutos en tren.",q:"Stirling Castle"},
  {cat:"copas",nm:"Ashton Lane",m:["fiesta", "romantico"],d:"El callejón empedrado del West End con lucecitas, pubs y un cine, junto a la universidad.",q:"Ashton Lane Glasgow"},
  {cat:"disco",nm:"Sub Club",m:["fiesta"],d:"El club de música electrónica en un sótano de Jamaica Street, abierto desde 1987. Viernes y sábados, de 23:00 a 4:00.",q:"Sub Club Glasgow"}
];
DB.belfast=[
  {cat:"sight",nm:"Titanic Belfast",m:["cultural", "aventura"],kind:"museo",d:"El museo del Titanic en el astillero donde se construyó, con el edificio en forma de proas. Todos los días; reserva la entrada con hora.",q:"Titanic Belfast"},
  {cat:"sight",nm:"Ayuntamiento de Belfast",m:["cultural", "foto"],kind:"monumento",d:"El City Hall eduardiano de cúpula verde, en el centro, con sus jardines.",q:"Belfast City Hall"},
  {cat:"sight",nm:"St George's Market",m:["gastro", "compras"],kind:"mercado",d:"El mercado victoriano cubierto, con puestos de comida y música en directo. Solo de viernes a domingo, por la mañana (el viernes desde las 8; el domingo, de 10 a 15).",q:"St George's Market Belfast"},
  {cat:"sight",nm:"Ulster Museum",m:["cultural"],kind:"museo",d:"El museo de historia, arte y ciencias naturales, junto al Jardín Botánico, con una sala sobre los Troubles. Cerrado los lunes; de 10 a 17.",q:"Ulster Museum"},
  {cat:"sight",nm:"Jardín Botánico de Belfast",m:["relax", "foto"],kind:"parque",d:"El parque victoriano con la Palm House de hierro y cristal, junto a la universidad.",q:"Palm House Belfast Botanic Gardens"},
  {cat:"sight",nm:"Cathedral Quarter",m:["fiesta", "foto"],kind:"barrio",d:"Las calles empedradas de pubs, murales y música tradicional junto a la catedral de Santa Ana.",q:"Cathedral Quarter Belfast"},
  {cat:"sight",nm:"Murales y muros de la paz",m:["cultural", "foto"],kind:"barrio",d:"Los murales políticos de Falls Road y Shankill y el muro que todavía separa los dos barrios; mejor con un taxi-tour de la zona.",q:"Belfast peace wall murals"},
  {cat:"sight",nm:"Excursión a la Calzada del Gigante",m:["foto", "aventura"],d:"Las columnas de basalto hexagonales de la costa de Antrim, Patrimonio de la Humanidad, a hora y cuarto en coche o tour.",q:"Giant's Causeway"},
  {cat:"copas",nm:"The Crown Liquor Saloon",m:["fiesta", "foto"],d:"El pub victoriano de azulejos, vidrieras y reservados de madera, frente a la estación de Great Victoria Street.",q:"Crown Liquor Saloon Belfast"}
];
DB.brighton=[
  {cat:"sight",nm:"Royal Pavilion",m:["cultural", "foto"],kind:"palacio",d:"El palacio de recreo de Jorge IV, por fuera de cúpulas indias y por dentro de dragones chinos. Todos los días: de abril a septiembre, de 9:30 a 17:45; de octubre a marzo, de 10 a 17:15.",q:"Royal Pavilion Brighton"},
  {cat:"sight",nm:"Brighton Palace Pier",m:["fiesta", "foto"],kind:"monumento",d:"El muelle victoriano con atracciones, salones recreativos y fish and chips sobre el mar.",q:"Brighton Palace Pier"},
  {cat:"sight",nm:"The Lanes",m:["compras", "foto"],kind:"barrio",d:"El laberinto de callejuelas del viejo Brighton, con joyerías, anticuarios y cafés.",q:"The Lanes Brighton"},
  {cat:"sight",nm:"North Laine",m:["compras", "gastro"],kind:"barrio",d:"El barrio alternativo de tiendas vintage, discos y cafés entre la estación y el Pavilion.",q:"North Laine Brighton"},
  {cat:"sight",nm:"Playa de Brighton",m:["relax", "fiesta"],kind:"playa",d:"La playa de guijarros con el paseo marítimo y los arcos del Seafront, llena en cuanto sale el sol.",q:"Brighton beach"},
  {cat:"sight",nm:"Kemptown",m:["fiesta", "foto"],kind:"barrio",d:"El barrio al este del muelle, con casas de colores, plazas georgianas y el ambiente LGTB de la ciudad.",q:"Kemptown Brighton"},
  {cat:"sight",nm:"Excursión a los acantilados de Seven Sisters",m:["aventura", "foto"],d:"Los acantilados blancos de tiza entre Seaford y Eastbourne: bus 12 hasta el parque de Seven Sisters (una hora) y, por el sendero de los acantilados, a Birling Gap.",q:"Seven Sisters cliffs"},
  {cat:"atardecer",nm:"Ruinas del West Pier",m:["romantico", "foto"],kind:"mirador",d:"El esqueleto de hierro del viejo muelle quemado, en el mar; al atardecer de invierno, con las bandadas de estorninos.",q:"West Pier ruins Brighton sunset"}
];
Object.assign(COORDS,{"Kelvingrove Art Gallery and Museum":[55.86858,-4.29063],"Riverside Museum":[55.86523,-4.30617],"Burrell Collection":[55.83089,-4.30764],"Catedral de Glasgow":[55.86301,-4.23462],"Necrópolis de Glasgow":[55.86271,-4.23076],"George Square":[55.86116,-4.25022],"Universidad de Glasgow":[55.87144,-4.28849],"Merchant City":[55.85913,-4.24632],"Excursión al lago Lomond":[56.00236,-4.58328],"Excursión al castillo de Stirling":[56.12403,-3.94801],"Ashton Lane":[55.87474,-4.293],"Sub Club":[55.85791,-4.25724],"Titanic Belfast":[54.60814,-5.90984],"Ayuntamiento de Belfast":[54.59644,-5.92951],"St George's Market":[54.59589,-5.92202],"Ulster Museum":[54.58225,-5.93532],"Jardín Botánico de Belfast":[54.58062,-5.93032],"Cathedral Quarter":[54.60251,-5.92774],"Murales y muros de la paz":[54.60112,-5.95689],"Excursión a la Calzada del Gigante":[55.24075,-6.51155],"The Crown Liquor Saloon":[54.5947,-5.93407],"Royal Pavilion":[50.82239,-0.13765],"Brighton Palace Pier":[50.81803,-0.13664],"The Lanes":[50.8206,-0.14026],"North Laine":[50.82572,-0.14004],"Playa de Brighton":[50.81897,-0.13802],"Kemptown":[50.81928,-0.12316],"Excursión a los acantilados de Seven Sisters":[50.76487,0.16384],"Ruinas del West Pier":[50.819,-0.15201]});
Object.assign(KEYCC,{glasgow:"GB",belfast:"GB",brighton:"GB"});
Object.assign(FARES,{glasgow:"metro (el «Clockwork Orange») y bus First",belfast:"bus Metro y Glider",brighton:"bus Brighton & Hove"});
Object.assign(CURR,{glasgow:{sym:"£",rate:.85,step:1,mult:1},belfast:{sym:"£",rate:.85,step:1,mult:.95},brighton:{sym:"£",rate:.85,step:1,mult:1.1}});
Object.assign(ALIAS,{glasgow:"glasgow","glasgow escocia":"glasgow","glasgow reino unido":"glasgow",belfast:"belfast","belfast irlanda del norte":"belfast","belfast reino unido":"belfast",brighton:"brighton","brighton inglaterra":"brighton","brighton reino unido":"brighton"});
Object.assign(AUXQ,{glasgow:"Glasgow",belfast:"Belfast",brighton:"Brighton"});
if(!DESTINOS.some(d=>d.n==="Glasgow"))DESTINOS.push({n:"Glasgow",c:"Reino Unido",fl:"🇬🇧",key:"glasgow"});
if(!DESTINOS.some(d=>d.n==="Belfast"))DESTINOS.push({n:"Belfast",c:"Reino Unido",fl:"🇬🇧",key:"belfast"});
if(!DESTINOS.some(d=>d.n==="Brighton"))DESTINOS.push({n:"Brighton",c:"Reino Unido",fl:"🇬🇧",key:"brighton"});
Object.assign(TRANSIT,{
  glasgow:"El centro y Merchant City se hacen andando; al West End (Kelvingrove, universidad), metro. A la Burrell, tren a Pollokshaws West; a Balloch y Stirling, tren desde Queen Street.",
  belfast:"El centro se hace andando; al barrio del Titanic, 20 minutos a pie o Glider. A la Calzada del Gigante, tour de un día o coche.",
  brighton:"Todo se hace andando, del muelle a North Laine. A Seven Sisters, bus 12 hacia Eastbourne (parada del parque); a Londres, tren (una hora).",
});
CLOSED.push([/^ulster museum$/i,1,"los lunes"],[/^st george's market$/i,[1,2,3,4],"de lunes a jueves"]);
HOURS.unshift([/^kelvingrove art gallery/i,"10:00","17:00","17:00",{5:["11:00",null],0:["11:00",null]}],[/^burrell collection$/i,"10:00","17:00","17:00",{5:["11:00",null],0:["11:00",null]}],[/^ulster museum$/i,"10:00","17:00","17:00"],[/^st george's market$/i,"09:00","14:00","14:00"],[/^royal pavilion$/i,"10:00","17:45","17:15"]);
BOOK.push([/^titanic belfast$/i,"unos días","Entrada con hora; en verano se llena."]);
DURX.push([/excursi[oó]n al lago lomond/i,420],[/excursi[oó]n al castillo de stirling/i,360],[/excursi[oó]n a la calzada del gigante/i,480],[/excursi[oó]n a los acantilados de seven sisters/i,360],[/^titanic belfast$/i,150]);
CLUBN.push([/^sub club$/i,[5,6],"viernes y sábados, de 23:00 a 4:00"]);
Object.assign(INFO_MAS.best,{glasgow:["May – Sep","14° – 19°"],belfast:["May – Sep","14° – 19°"],brighton:["Jun – Sep","18° – 22°"]});
Object.assign(INFO_MAS.cur,{glasgow:"Libra esterlina (£)",belfast:"Libra esterlina (£)",brighton:"Libra esterlina (£)"});
Object.assign(GUIDE_REV,{glasgow:"nov. 2026",belfast:"nov. 2026",brighton:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Galway, Cork y Fráncfort — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.galway=[
  {cat:"sight",nm:"Barrio Latino de Galway",m:["fiesta", "foto", "compras"],kind:"barrio",d:"Las calles peatonales de Shop Street y Quay Street, con músicos callejeros, pubs y tiendas.",q:"Quay Street Galway"},
  {cat:"sight",nm:"Spanish Arch y Long Walk",m:["foto", "romantico"],kind:"monumento",d:"El arco de la antigua muralla junto al río Corrib y, al lado, la hilera de casas de colores del Long Walk.",q:"Spanish Arch Long Walk Galway"},
  {cat:"sight",nm:"Catedral de Galway",m:["cultural"],kind:"iglesia",d:"La catedral de piedra caliza y cúpula verde, de los años 60, junto al puente del Salmón.",q:"Galway Cathedral"},
  {cat:"sight",nm:"Galway City Museum",m:["cultural"],kind:"museo",d:"El museo de la ciudad junto al Spanish Arch: historia, el mar y el hooker, el barco tradicional de vela roja. Gratis; de martes a sábado de 10 a 17 (los domingos, solo de Semana Santa a mediados de septiembre, de 12 a 17).",q:"Galway City Museum"},
  {cat:"sight",nm:"Eyre Square",m:["relax"],kind:"plaza",d:"La plaza-parque del centro, donde empiezan las calles peatonales.",q:"Eyre Square Galway"},
  {cat:"sight",nm:"The Claddagh",m:["foto"],kind:"barrio",d:"El antiguo barrio de pescadores al otro lado del río, cuna del anillo de Claddagh, con cisnes en la orilla.",q:"Claddagh Galway"},
  {cat:"sight",nm:"Excursión a los acantilados de Moher desde Galway",m:["foto", "aventura"],d:"Los acantilados de 200 metros sobre el Atlántico, a hora y media. El centro de visitantes abre todo el año salvo del 24 al 26 de diciembre (de noviembre a febrero, de 9 a 17).",q:"Cliffs of Moher"},
  {cat:"sight",nm:"Excursión a Inis Mór (islas Aran)",m:["aventura", "foto", "relax"],d:"La mayor de las islas Aran, con el fuerte prehistórico de Dún Aonghasa al borde del acantilado. Ferry desde Rossaveal (40 minutos) todo el año; en bici o minibús por la isla.",q:"Dun Aonghasa Inis Mor"},
  {cat:"sight",nm:"Excursión a Connemara",m:["foto", "relax"],d:"Montañas, lagos y turberas al oeste de Galway, con la abadía de Kylemore junto al lago, en coche o tour de un día.",q:"Kylemore Abbey Connemara"},
  {cat:"copas",nm:"Tig Cóilí",m:["fiesta"],d:"Un pub pequeño de música tradicional irlandesa en directo, en el Barrio Latino.",q:"Tig Coili Galway"},
  {cat:"atardecer",nm:"Paseo de Salthill",m:["romantico", "relax"],kind:"mirador",d:"El paseo marítimo de la bahía de Galway, mirando al oeste hacia las colinas de Clare.",q:"Salthill Promenade sunset"}
];
DB.cork=[
  {cat:"sight",nm:"English Market",m:["gastro", "foto"],kind:"mercado",d:"El mercado cubierto victoriano: pescado, quesos irlandeses, drisheen y cafés. De lunes a sábado de 8 a 18; los domingos y festivos, cerrado.",q:"English Market Cork"},
  {cat:"sight",nm:"Catedral de San Fin Barre",m:["cultural", "foto"],kind:"iglesia",d:"La catedral neogótica de tres agujas de William Burges, sobre el lugar del monasterio que fundó la ciudad. Entrada de pago.",q:"St Fin Barre's Cathedral Cork"},
  {cat:"sight",nm:"Iglesia de Shandon",m:["foto"],kind:"iglesia",d:"La torre de St Anne, con el pez de la veleta y las campanas que puedes tocar tú mismo, en el barrio de Shandon.",q:"Shandon Bells Cork"},
  {cat:"sight",nm:"Cárcel de Cork",m:["cultural"],kind:"museo",d:"La cárcel decimonónica con forma de castillo, con las celdas y la vida de los presos contada en el recorrido.",q:"Cork City Gaol"},
  {cat:"sight",nm:"Elizabeth Fort",m:["foto", "cultural"],kind:"monumento",d:"El fuerte en estrella del siglo XVII, con paseo por la muralla y vistas de la ciudad.",q:"Elizabeth Fort Cork"},
  {cat:"sight",nm:"St Patrick's Street",m:["compras"],kind:"barrio",d:"La calle comercial curva de la isla del centro, con las callejuelas de Huguenot Quarter al lado.",q:"St Patrick's Street Cork"},
  {cat:"sight",nm:"Excursión al castillo de Blarney",m:["foto", "aventura"],d:"El castillo de la piedra de la elocuencia, con jardines, a media hora en bus. Abre todo el año; mejor con la entrada comprada en su web.",q:"Blarney Castle"},
  {cat:"sight",nm:"Excursión a Cobh",m:["foto", "cultural"],d:"El puerto de casas de colores bajo la catedral, última escala del Titanic, a 25 minutos en tren.",q:"Cobh colourful houses cathedral"},
  {cat:"sight",nm:"Excursión a Kinsale",m:["gastro", "foto"],d:"El pueblo marinero de casas pintadas y restaurantes de pescado, con el fuerte Charles, a una hora en bus.",q:"Kinsale"}
];
DB.francfort=[
  {cat:"sight",nm:"Römerberg",m:["foto", "cultural"],kind:"plaza",d:"La plaza mayor con las casas de entramado y el Römer, el ayuntamiento desde el siglo XV.",q:"Römerberg Frankfurt"},
  {cat:"sight",nm:"Nueva Ciudad Vieja de Fráncfort",m:["foto"],kind:"barrio",d:"Las calles entre el Römer y la catedral, reconstruidas casa a casa en 2018.",q:"Neue Altstadt Frankfurt"},
  {cat:"sight",nm:"Catedral de Fráncfort",m:["cultural"],kind:"iglesia",d:"La catedral gótica de San Bartolomé, donde se coronaba a los emperadores.",q:"Frankfurter Dom"},
  {cat:"sight",nm:"Städel Museum",m:["cultural"],kind:"museo",d:"Siete siglos de pintura, de Van Eyck a Rembrandt y Monet, al otro lado del río. Cerrado los lunes; de 10 a 18 (los jueves, hasta las 21).",q:"Städel Museum"},
  {cat:"sight",nm:"Main Tower",m:["foto"],kind:"mirador",d:"El mirador en la azotea de un rascacielos de 200 metros, con todo el skyline de «Mainhattan». Todos los días desde las 10 (en invierno, hasta las 19).",q:"Main Tower Frankfurt skyline"},
  {cat:"sight",nm:"Kleinmarkthalle",m:["gastro"],kind:"mercado",d:"El mercado cubierto de la ciudad: embutidos, quesos, las hierbas de la salsa verde y puestos para comer. De lunes a viernes de 8 a 18 y los sábados hasta las 16; los domingos, cerrado.",q:"Kleinmarkthalle Frankfurt"},
  {cat:"sight",nm:"Museumsufer",m:["cultural", "relax"],kind:"barrio",d:"La orilla de Sachsenhausen con una fila de museos y paseo junto al río.",q:"Museumsufer Frankfurt"},
  {cat:"sight",nm:"Palmengarten",m:["relax"],kind:"parque",d:"El jardín botánico con invernaderos de palmeras y plantas tropicales, en el Westend.",q:"Palmengarten Frankfurt"},
  {cat:"sight",nm:"Excursión al valle del Rin (Rüdesheim)",m:["foto", "romantico", "gastro"],d:"Viñedos, castillos y el pueblo de Rüdesheim con su callejón de tabernas, a una hora en tren.",q:"Rüdesheim am Rhein"},
  {cat:"copas",nm:"Alt-Sachsenhausen",m:["fiesta", "gastro"],d:"El barrio de tabernas de sidra (Apfelwein) en jarra de piedra, con mesas corridas.",q:"Alt-Sachsenhausen Apfelwein"},
  {cat:"atardecer",nm:"Eiserner Steg",m:["romantico", "foto"],kind:"puente",d:"El puente peatonal de hierro sobre el Meno, con el skyline y la catedral al atardecer.",q:"Eiserner Steg Frankfurt"}
];
Object.assign(COORDS,{"Barrio Latino de Galway":[53.27105,-9.05415],"Spanish Arch y Long Walk":[53.2698,-9.05399],"Catedral de Galway":[53.27522,-9.05758],"Galway City Museum":[53.26982,-9.05346],"Eyre Square":[53.27438,-9.04923],"The Claddagh":[53.26656,-9.05757],"Excursión a los acantilados de Moher desde Galway":[52.97192,-9.42582],"Excursión a Inis Mór (islas Aran)":[53.11804,-9.66721],"Excursión a Connemara":[53.56174,-9.88941],"Tig Cóilí":[53.27236,-9.05355],"Paseo de Salthill":[53.25887,-9.07661],"English Market":[51.89774,-8.47448],"Catedral de San Fin Barre":[51.89436,-8.4805],"Iglesia de Shandon":[51.90326,-8.47616],"Cárcel de Cork":[51.89948,-8.49899],"Elizabeth Fort":[51.89455,-8.47796],"St Patrick's Street":[51.89999,-8.47053],"Excursión al castillo de Blarney":[51.9291,-8.57089],"Excursión a Cobh":[51.85023,-8.29506],"Excursión a Kinsale":[51.70574,-8.52298],"Römerberg":[50.11021,8.68217],"Nueva Ciudad Vieja de Fráncfort":[50.11093,8.68394],"Catedral de Fráncfort":[50.11067,8.68534],"Städel Museum":[50.10329,8.67386],"Main Tower":[50.11254,8.6722],"Kleinmarkthalle":[50.11272,8.68304],"Museumsufer":[50.10494,8.6681],"Palmengarten":[50.12367,8.65596],"Excursión al valle del Rin (Rüdesheim)":[50.0293,7.8902],"Alt-Sachsenhausen":[50.10571,8.69095],"Eiserner Steg":[50.10808,8.68213]});
Object.assign(KEYCC,{galway:"IE",cork:"IE",francfort:"DE"});
Object.assign(FARES,{galway:"el centro se hace andando; bus urbano",cork:"el centro se hace andando; bus urbano y tren a Cobh",francfort:"U-Bahn, S-Bahn y tranvía RMV"});
Object.assign(CURR,{galway:{eur:1,mult:1.1},cork:{eur:1,mult:1.1},francfort:{eur:1,mult:1.05}});
Object.assign(ALIAS,{galway:"galway","galway irlanda":"galway",gaillimh:"galway",cork:"cork","cork irlanda":"cork",corcaigh:"cork",francfort:"francfort",frankfurt:"francfort","frankfurt am main":"francfort","francfort del meno":"francfort","francfort alemania":"francfort"});
Object.assign(AUXQ,{galway:"Galway",cork:"Cork",francfort:"Frankfurt am Main"});
if(!DESTINOS.some(d=>d.n==="Galway"))DESTINOS.push({n:"Galway",c:"Irlanda",fl:"🇮🇪",key:"galway"});
if(!DESTINOS.some(d=>d.n==="Cork"))DESTINOS.push({n:"Cork",c:"Irlanda",fl:"🇮🇪",key:"cork"});
if(!DESTINOS.some(d=>d.n==="Fráncfort"))DESTINOS.push({n:"Fráncfort",c:"Alemania",fl:"🇩🇪",key:"francfort"});
Object.assign(TRANSIT,{
  galway:"Todo el centro se hace andando; a Salthill, paseo junto al mar o bus. A los acantilados de Moher y Connemara, tour o coche; a Inis Mór, bus al puerto de Rossaveal y ferry.",
  cork:"El centro, en una isla entre dos brazos del río, se hace andando (con cuesta a Shandon). A Cobh, tren desde Kent Station; a Blarney y Kinsale, bus.",
  francfort:"El centro y Sachsenhausen se hacen andando, cruzando el Meno. U-Bahn, S-Bahn y tranvía para lo demás; al valle del Rin, tren regional.",
});
CLOSED.push([/^galway city museum$/i,[0,1],"los lunes, y los domingos fuera de temporada"],[/^english market$/i,0,"los domingos"],[/^st[aä]del museum$/i,1,"los lunes"],[/^kleinmarkthalle$/i,0,"los domingos"]);
HOURS.unshift([/^galway city museum$/i,"10:00","17:00","17:00"],[/^english market$/i,"08:00","18:00","18:00"],[/^st[aä]del museum$/i,"10:00","18:00","18:00"],[/^main tower$/i,"10:00","19:00","19:00"],[/^kleinmarkthalle$/i,"08:00","16:00","16:00"]);
BOOK.push([/excursi[oó]n al castillo de blarney/i,"unos días","Online, entrada más barata y sin cola."]);
DURX.push([/excursi[oó]n a los acantilados de moher/i,540],[/excursi[oó]n a in[ií]s m[oó]r/i,540],[/excursi[oó]n a connemara/i,540],[/excursi[oó]n al castillo de blarney/i,240],[/excursi[oó]n a cobh/i,300],[/excursi[oó]n a kinsale/i,360],[/excursi[oó]n al valle del rin/i,480]);
Object.assign(INFO_MAS.best,{galway:["May – Sep","14° – 19°"],cork:["May – Sep","15° – 20°"],francfort:["May – Sep","19° – 25°"]});
Object.assign(INFO_MAS.cur,{galway:"Euro (€)",cork:"Euro (€)",francfort:"Euro (€)"});
Object.assign(GUIDE_REV,{galway:"nov. 2026",cork:"nov. 2026",francfort:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Dresde, Heidelberg y Núremberg — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.dresde=[
  {cat:"sight",nm:"Zwinger",m:["foto", "cultural"],kind:"palacio",d:"El palacio barroco de pabellones y fuentes alrededor de un gran patio, que se cruza libremente.",q:"Zwinger Dresden"},
  {cat:"sight",nm:"Gemäldegalerie Alte Meister",m:["cultural"],kind:"museo",d:"La pinacoteca del Zwinger, con la Madonna Sixtina de Rafael y los angelitos más famosos del mundo. Cerrada los lunes; de 10 a 17.",q:"Sistine Madonna Gemäldegalerie Alte Meister"},
  {cat:"sight",nm:"Bóveda Verde (Grünes Gewölbe)",m:["cultural"],kind:"museo",d:"El tesoro de los príncipes de Sajonia en el palacio real: la Bóveda histórica va con entrada a hora fija (resérvala) y la nueva, aparte. Cerrada los martes.",q:"Grünes Gewölbe Dresden"},
  {cat:"sight",nm:"Frauenkirche de Dresde",m:["cultural", "foto"],kind:"iglesia",d:"La iglesia barroca reconstruida piedra a piedra tras la guerra. Subida a la cúpula: de marzo a octubre, de 10 a 18 (domingo desde las 13); de noviembre a febrero, hasta las 16.",q:"Frauenkirche Dresden"},
  {cat:"sight",nm:"Terraza de Brühl",m:["romantico", "foto"],kind:"mirador",d:"El «balcón de Europa», el paseo elevado sobre el Elba entre la Academia de Arte y el castillo.",q:"Brühlsche Terrasse Dresden"},
  {cat:"sight",nm:"Fürstenzug",m:["foto"],kind:"monumento",d:"El desfile de los príncipes de Sajonia en 102 metros de azulejos de porcelana de Meissen, en la calle Augustusstraße.",q:"Fürstenzug Dresden"},
  {cat:"sight",nm:"Semperoper",m:["cultural", "romantico"],kind:"monumento",d:"La ópera de Gottfried Semper junto al Elba, en la plaza del Teatro.",q:"Semperoper Dresden"},
  {cat:"sight",nm:"Neustadt de Dresde",m:["fiesta", "foto", "compras"],kind:"barrio",d:"El barrio alternativo al otro lado del río, con la Kunsthofpassage de fachadas pintadas, bares y tiendas.",q:"Kunsthofpassage Dresden"},
  {cat:"sight",nm:"Striezelmarkt",m:["compras", "romantico", "gastro"],d:"El mercado de Navidad más antiguo de Alemania, en el Altmarkt, con el stollen de Dresde. En 2026, del 25 de noviembre al 24 de diciembre, de 10 a 21.",q:"Striezelmarkt Dresden"},
  {cat:"sight",nm:"Excursión a la Suiza sajona (Bastei)",m:["aventura", "foto"],d:"Las agujas de arenisca sobre el Elba y el puente de la Bastei, a 40 minutos en tren hasta Rathen y una subida a pie.",q:"Bastei bridge Saxon Switzerland"}
];
DB.heidelberg=[
  {cat:"sight",nm:"Castillo de Heidelberg",m:["cultural", "foto", "romantico"],kind:"palacio",d:"Las ruinas rojas del palacio de los príncipes electores sobre la ciudad, con el Gran Tonel y el museo de la farmacia. Todos los días de 9 a 18; la entrada incluye el funicular, y por dentro solo con visita guiada.",q:"Heidelberg Castle"},
  {cat:"sight",nm:"Puente Viejo de Heidelberg",m:["foto", "romantico"],kind:"puente",d:"El puente de piedra sobre el Neckar con la puerta de dos torres y la estatua del mono.",q:"Alte Brücke Heidelberg"},
  {cat:"sight",nm:"Iglesia del Espíritu Santo (Heidelberg)",m:["cultural"],kind:"iglesia",d:"La iglesia gótica de la plaza del Mercado, con puestos entre los contrafuertes.",q:"Heiliggeistkirche Heidelberg"},
  {cat:"sight",nm:"Hauptstraße de Heidelberg",m:["compras"],kind:"barrio",d:"La larga calle peatonal del casco antiguo, de la plaza Bismarck a la plaza del Mercado.",q:"Hauptstraße Heidelberg"},
  {cat:"sight",nm:"Universidad Antigua y cárcel de estudiantes",m:["cultural"],kind:"museo",d:"El aula magna de la universidad más antigua de Alemania y la cárcel donde se encerraba a los estudiantes, con las paredes pintadas por ellos. Confirma los días de apertura en su web.",q:"Studentenkarzer Heidelberg"},
  {cat:"sight",nm:"Königstuhl",m:["foto", "aventura"],kind:"mirador",d:"La montaña sobre el castillo, a la que sube el funicular histórico, con vistas del valle del Neckar.",q:"Königstuhl Heidelberg view"},
  {cat:"sight",nm:"Excursión a Espira (Speyer)",m:["cultural"],d:"La catedral románica de los emperadores, Patrimonio de la Humanidad, a 45 minutos en tren.",q:"Speyer Cathedral"},
  {cat:"atardecer",nm:"Paseo de los Filósofos",m:["romantico", "foto"],kind:"mirador",d:"El camino a media ladera al otro lado del Neckar, con la vista clásica del castillo y el puente viejo.",q:"Philosophenweg Heidelberg view"}
];
DB.nuremberg=[
  {cat:"sight",nm:"Castillo imperial de Núremberg",m:["cultural", "foto"],kind:"palacio",d:"La Kaiserburg sobre la roca, con el pozo profundo, la torre Sinwell y vistas de los tejados. De abril a septiembre, de 9 a 18; de octubre a marzo, de 10 a 16.",q:"Kaiserburg Nürnberg"},
  {cat:"sight",nm:"Hauptmarkt de Núremberg",m:["foto", "gastro"],kind:"plaza",d:"La plaza del mercado con la Fuente Bonita y la Frauenkirche, donde se pone el mercado de Navidad.",q:"Hauptmarkt Nürnberg Schöner Brunnen"},
  {cat:"sight",nm:"Casa de Durero",m:["cultural"],kind:"museo",d:"La casa donde vivió y pintó Alberto Durero, con su taller reconstruido. De martes a domingo (los lunes solo abre de julio a septiembre y durante el mercado de Navidad).",q:"Albrecht Dürer Haus"},
  {cat:"sight",nm:"Germanisches Nationalmuseum",m:["cultural"],kind:"museo",d:"El gran museo de la cultura alemana, del primer globo terráqueo a Durero. Cerrado los lunes.",q:"Germanisches Nationalmuseum"},
  {cat:"sight",nm:"Centro de Documentación del Campo Zeppelin",m:["cultural"],kind:"museo",d:"El museo sobre los congresos nazis en el edificio inacabado de la Sala de Congresos, reabierto entero con la nueva exposición en noviembre de 2026; alrededor, el campo de desfiles.",q:"Dokumentationszentrum Reichsparteitagsgelände"},
  {cat:"sight",nm:"Iglesia de San Lorenzo (Núremberg)",m:["cultural", "foto"],kind:"iglesia",d:"La gran iglesia gótica de dos torres, con el tabernáculo de piedra de Adam Kraft.",q:"St. Lorenz Nürnberg"},
  {cat:"sight",nm:"Weißgerbergasse",m:["foto"],kind:"barrio",d:"La calle mejor conservada de casas de entramado, la de los antiguos curtidores.",q:"Weißgerbergasse Nürnberg"},
  {cat:"sight",nm:"Christkindlesmarkt",m:["compras", "romantico", "gastro"],d:"El mercado de Navidad del Hauptmarkt, con salchichitas de Núremberg y lebkuchen. En 2026, del 27 de noviembre al 24 de diciembre, de 10 a 21.",q:"Christkindlesmarkt Nürnberg"},
  {cat:"sight",nm:"Excursión a Bamberg",m:["foto", "gastro", "cultural"],d:"La ciudad episcopal Patrimonio de la Humanidad, con el ayuntamiento sobre el río y la cerveza ahumada, a 40 minutos en tren.",q:"Bamberg Altes Rathaus"}
];
Object.assign(COORDS,{"Zwinger":[51.05303,13.73498],"Gemäldegalerie Alte Meister":[51.05347,13.73464],"Bóveda Verde (Grünes Gewölbe)":[51.05201,13.73739],"Frauenkirche de Dresde":[51.05196,13.74162],"Terraza de Brühl":[51.05341,13.74061],"Fürstenzug":[51.05276,13.73897],"Semperoper":[51.05454,13.73523],"Neustadt de Dresde":[51.06789,13.7543],"Striezelmarkt":[51.04963,13.73788],"Excursión a la Suiza sajona (Bastei)":[50.96174,14.073],"Castillo de Heidelberg":[49.41047,8.7152],"Puente Viejo de Heidelberg":[49.41418,8.70956],"Iglesia del Espíritu Santo (Heidelberg)":[49.4121,8.70966],"Hauptstraße de Heidelberg":[49.41304,8.71454],"Universidad Antigua y cárcel de estudiantes":[49.41128,8.70639],"Königstuhl":[49.40266,8.72979],"Excursión a Espira (Speyer)":[49.31719,8.4424],"Paseo de los Filósofos":[49.42104,8.71163],"Castillo imperial de Núremberg":[49.45808,11.07539],"Hauptmarkt de Núremberg":[49.45368,11.07727],"Casa de Durero":[49.45716,11.0738],"Germanisches Nationalmuseum":[49.44808,11.07616],"Centro de Documentación del Campo Zeppelin":[49.43384,11.11247],"Iglesia de San Lorenzo (Núremberg)":[49.451,11.07866],"Weißgerbergasse":[49.45519,11.07284],"Christkindlesmarkt":[49.45368,11.07727],"Excursión a Bamberg":[49.89166,10.88679]});
Object.assign(KEYCC,{dresde:"DE",heidelberg:"DE",nuremberg:"DE"});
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
HOURS.unshift([/^gem[aä]ldegalerie alte meister$/i,"10:00","17:00","17:00"],[/^b[oó]veda verde/i,"10:00","17:00","17:00"],[/^frauenkirche de dresde$/i,"10:00","18:00","16:00",{0:["13:00",null]}],[/^striezelmarkt$/i,"10:00","21:00","21:00"],[/^castillo de heidelberg$/i,"09:00","18:00","18:00"],[/^castillo imperial de n[uú]remberg$/i,"09:00","18:00","16:00"],[/^christkindlesmarkt$/i,"10:00","21:00","21:00"],[/^casa de durero$/i,"10:00","17:00","17:00"]);
SEASON.push([/^striezelmarkt$/i,[11,12],"del 25 de noviembre al 24 de diciembre",[["11-25","12-24"]]],[/^christkindlesmarkt$/i,[11,12],"del 27 de noviembre al 24 de diciembre",[["11-27","12-24"]]]);
BOOK.push([/^b[oó]veda verde/i,"unos días","La Bóveda histórica va con entrada a hora fija; en temporada alta se agota."]);
DURX.push([/excursi[oó]n a la suiza sajona/i,420],[/excursi[oó]n a espira/i,300],[/excursi[oó]n a bamberg/i,420],[/^castillo de heidelberg$/i,150]);
HILLHOW.push([/^k[oö]nigstuhl$/i,"en el funicular histórico desde Kornmarkt, con parada en el castillo"],[/^castillo de heidelberg$/i,"en el funicular desde Kornmarkt (va incluido en la entrada) o a pie por la cuesta del Burgweg"]);
Object.assign(INFO_MAS.best,{dresde:["May – Sep · Dic","19° – 25°"],heidelberg:["Abr – Oct","16° – 26°"],nuremberg:["May – Sep · Dic","19° – 25°"]});
Object.assign(INFO_MAS.cur,{dresde:"Euro (€)",heidelberg:"Euro (€)",nuremberg:"Euro (€)"});
Object.assign(GUIDE_REV,{dresde:"nov. 2026",heidelberg:"nov. 2026",nuremberg:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Leipzig, Innsbruck y Hallstatt — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.leipzig=[
  {cat:"sight",nm:"Monumento a la Batalla de las Naciones",m:["foto", "cultural"],kind:"monumento",d:"El gigantesco monumento de 91 metros a la derrota de Napoleón en 1813, con mirador arriba y la cripta de los guerreros. Todos los días: de abril a octubre, de 10 a 18; de noviembre a marzo, hasta las 16.",q:"Völkerschlachtdenkmal"},
  {cat:"sight",nm:"Iglesia de Santo Tomás (Leipzig)",m:["cultural"],kind:"iglesia",d:"La iglesia donde Bach fue cantor 27 años y está enterrado; los sábados por la tarde, motete con el coro de los Thomaner (confirma la hora en su web).",q:"Thomaskirche Leipzig"},
  {cat:"sight",nm:"Iglesia de San Nicolás (Leipzig)",m:["cultural"],kind:"iglesia",d:"La iglesia de las columnas-palmera donde empezaron las oraciones de los lunes que acabaron con la RDA en 1989.",q:"Nikolaikirche Leipzig"},
  {cat:"sight",nm:"Markt y Antiguo Ayuntamiento de Leipzig",m:["foto"],kind:"plaza",d:"La plaza mayor con el ayuntamiento renacentista de la torre descentrada.",q:"Altes Rathaus Leipzig"},
  {cat:"sight",nm:"Mädler-Passage",m:["compras", "foto"],kind:"barrio",d:"La galería comercial de 1914, con la bodega de Auerbach donde Goethe ambientó una escena del Fausto.",q:"Mädler-Passage Leipzig"},
  {cat:"sight",nm:"Museo de Bellas Artes de Leipzig",m:["cultural"],kind:"museo",d:"El cubo de cristal del MdbK, con pintura de Cranach a Neo Rauch y la escuela de Leipzig. Confirma los días de apertura en su web.",q:"Museum der bildenden Künste Leipzig"},
  {cat:"sight",nm:"Museo de la Stasi (Runde Ecke)",m:["cultural"],kind:"museo",d:"La antigua sede de la policía secreta de la RDA, con su exposición sobre la vigilancia, en el edificio original.",q:"Runde Ecke Leipzig"},
  {cat:"sight",nm:"Spinnerei",m:["cultural", "foto"],kind:"barrio",d:"La antigua hilandería de algodón de Plagwitz convertida en barrio de galerías y talleres de artistas.",q:"Spinnerei Leipzig"},
  {cat:"sight",nm:"Excursión a Wittenberg",m:["cultural"],d:"La ciudad de Lutero, con la iglesia del castillo donde clavó sus tesis y la casa de Lutero, en tren.",q:"Lutherstadt Wittenberg Schlosskirche"},
  {cat:"copas",nm:"Karl-Liebknecht-Straße",m:["fiesta", "gastro"],d:"La «KarLi», la calle de bares, cafés y restaurantes de la Südvorstadt.",q:"Karl-Liebknecht-Straße Leipzig"}
];
DB.innsbruck=[
  {cat:"sight",nm:"Tejadillo de Oro",m:["foto", "cultural"],kind:"monumento",d:"El balcón de 2.657 tejas de cobre dorado que mandó hacer el emperador Maximiliano, en el corazón del casco antiguo.",q:"Goldenes Dachl Innsbruck"},
  {cat:"sight",nm:"Casco antiguo de Innsbruck",m:["foto", "compras"],kind:"barrio",d:"Las calles de soportales y casas pintadas de la Altstadt, con las montañas al fondo.",q:"Innsbruck Altstadt Herzog-Friedrich-Strasse"},
  {cat:"sight",nm:"Hofburg de Innsbruck",m:["cultural"],kind:"palacio",d:"La Hofburg de los Habsburgo, con las salas de María Teresa y Sissi. Todos los días de 9 a 17; cerrada del 11 de enero al 7 de febrero de 2027 por obras.",q:"Hofburg Innsbruck"},
  {cat:"sight",nm:"Iglesia de la Corte (Hofkirche)",m:["cultural"],kind:"iglesia",d:"La iglesia con el cenotafio de Maximiliano rodeado de 28 estatuas de bronce más grandes que una persona.",q:"Hofkirche Innsbruck"},
  {cat:"sight",nm:"Castillo de Ambras",m:["cultural", "foto"],kind:"palacio",d:"El castillo renacentista sobre la ciudad, con la armería y la galería de retratos de los Habsburgo. Todos los días de 10 a 17, salvo en noviembre; desde junio de 2026, entrada con franja horaria.",q:"Schloss Ambras Innsbruck"},
  {cat:"sight",nm:"Nordkette",m:["aventura", "foto"],kind:"mirador",d:"Del centro a los 2.256 metros del Hafelekar en funicular y dos teleféricos, con vistas de los Alpes y de la ciudad.",q:"Nordkette Innsbruck Hafelekar"},
  {cat:"sight",nm:"Trampolín de Bergisel",m:["foto", "aventura"],kind:"mirador",d:"El trampolín de saltos de esquí de Zaha Hadid, con mirador y café en lo alto.",q:"Bergisel ski jump Innsbruck"},
  {cat:"sight",nm:"Excursión a Hall in Tirol",m:["foto", "cultural"],d:"La ciudad de la sal y de la moneda, con el casco antiguo medieval y la torre de la ceca, a 15 minutos en tren.",q:"Hall in Tirol Altstadt"}
];
DB.hallstatt=[
  {cat:"sight",nm:"Marktplatz de Hallstatt",m:["foto", "romantico"],kind:"plaza",d:"La plaza del pueblo entre el lago y la montaña, con casas de colores y la fuente de la Trinidad.",q:"Hallstatt Marktplatz"},
  {cat:"sight",nm:"Mirador de la postal de Hallstatt",m:["foto"],kind:"mirador",d:"El punto al norte del pueblo, junto a la carretera, de donde sale la foto famosa con el campanario y el lago. A primera hora, sin colas.",q:"Hallstatt postcard view"},
  {cat:"sight",nm:"Osario de Hallstatt",m:["cultural"],kind:"iglesia",d:"La capilla de San Miguel con más de 600 calaveras pintadas con nombres y flores. De mayo a septiembre, de 10 a 18; entrada unos 2 €.",q:"Hallstatt Beinhaus skulls"},
  {cat:"sight",nm:"Iglesia evangélica de Hallstatt",m:["foto"],kind:"iglesia",d:"La iglesia de torre puntiaguda a la orilla del lago, la de todas las fotos.",q:"Evangelische Kirche Hallstatt"},
  {cat:"sight",nm:"Mina de sal y Skywalk de Hallstatt",m:["aventura", "foto", "cultural"],d:"La mina de sal más antigua del mundo y, al lado del funicular, el mirador Skywalk sobre el pueblo. Reabrió el 29 de agosto de 2026 con funicular nuevo. Abre de marzo a diciembre (en invierno, con horario más corto); las webs no coinciden en enero y febrero: confirma fechas en su web.",q:"Salzwelten Hallstatt Skywalk"},
  {cat:"sight",nm:"Paseo por la orilla del Hallstätter See",m:["relax", "romantico"],kind:"barrio",d:"El camino junto al lago de la Seestraße, entre los embarcaderos y las casas de madera.",q:"Hallstätter See lakeside"},
  {cat:"sight",nm:"Excursión al lago Gosau",m:["foto", "relax", "aventura"],d:"El lago verde bajo el glaciar del Dachstein y el Gosaukamm, con un paseo llano alrededor, a media hora en bus.",q:"Gosausee Dachstein"}
];
Object.assign(COORDS,{"Monumento a la Batalla de las Naciones":[51.31243,12.41212],"Iglesia de Santo Tomás (Leipzig)":[51.33933,12.3726],"Iglesia de San Nicolás (Leipzig)":[51.34032,12.37855],"Markt y Antiguo Ayuntamiento de Leipzig":[51.34055,12.37468],"Mädler-Passage":[51.33958,12.3755],"Museo de Bellas Artes de Leipzig":[51.34234,12.37577],"Museo de la Stasi (Runde Ecke)":[51.34175,12.37],"Spinnerei":[51.32795,12.31989],"Excursión a Wittenberg":[51.86638,12.63803],"Karl-Liebknecht-Straße":[51.32867,12.37348],"Tejadillo de Oro":[47.26857,11.39328],"Casco antiguo de Innsbruck":[47.26751,11.3935],"Hofburg de Innsbruck":[47.26918,11.39471],"Iglesia de la Corte (Hofkirche)":[47.26821,11.39526],"Castillo de Ambras":[47.25664,11.4352],"Nordkette":[47.28523,11.4011],"Trampolín de Bergisel":[47.24675,11.40014],"Excursión a Hall in Tirol":[47.28166,11.50753],"Marktplatz de Hallstatt":[47.5624,13.64905],"Mirador de la postal de Hallstatt":[47.56335,13.64908],"Osario de Hallstatt":[47.56364,13.64869],"Iglesia evangélica de Hallstatt":[47.5627,13.64955],"Mina de sal y Skywalk de Hallstatt":[47.55834,13.64402],"Paseo por la orilla del Hallstätter See":[47.55941,13.64744],"Excursión al lago Gosau":[47.52775,13.50815]});
Object.assign(KEYCC,{leipzig:"DE",innsbruck:"AT",hallstatt:"AT"});
Object.assign(FARES,{leipzig:"tranvía LVB y S-Bahn",innsbruck:"tranvía y bus IVB",hallstatt:"el pueblo se hace andando"});
Object.assign(CURR,{leipzig:{eur:1,mult:.85},innsbruck:{eur:1,mult:1.05},hallstatt:{eur:1,mult:1.1}});
Object.assign(ALIAS,{leipzig:"leipzig",lipsia:"leipzig","leipzig alemania":"leipzig",innsbruck:"innsbruck","innsbruck austria":"innsbruck",hallstatt:"hallstatt","hallstatt austria":"hallstatt"});
Object.assign(AUXQ,{leipzig:"Leipzig",innsbruck:"Innsbruck",hallstatt:"Hallstatt"});
if(!DESTINOS.some(d=>d.n==="Leipzig"))DESTINOS.push({n:"Leipzig",c:"Alemania",fl:"🇩🇪",key:"leipzig"});
if(!DESTINOS.some(d=>d.n==="Innsbruck"))DESTINOS.push({n:"Innsbruck",c:"Austria",fl:"🇦🇹",key:"innsbruck"});
if(!DESTINOS.some(d=>d.n==="Hallstatt"))DESTINOS.push({n:"Hallstatt",c:"Austria",fl:"🇦🇹",key:"hallstatt"});
Object.assign(TRANSIT,{
  leipzig:"El centro, dentro del anillo, se hace andando. Al Monumento a la Batalla de las Naciones y a la Spinnerei, tranvía; a Wittenberg, tren.",
  innsbruck:"El casco antiguo se hace andando; a la Nordkette, funicular desde el Congress. A Ambras, bus; a Hall in Tirol, tren o bus.",
  hallstatt:"El pueblo se recorre a pie en una hora. Desde la estación de tren, barco al pueblo; al lago Gosau, bus.",
});
HOURS.unshift([/^monumento a la batalla de las naciones$/i,"10:00","18:00","16:00"],[/^hofburg de innsbruck$/i,"09:00","17:00","17:00"],[/^castillo de ambras$/i,"10:00","17:00","17:00"],[/^osario de hallstatt$/i,"10:00","18:00","18:00"]);
SEASON.push([/^castillo de ambras$/i,[1,2,3,4,5,6,7,8,9,10,12],"todo el año salvo noviembre"],[/^osario de hallstatt$/i,[5,6,7,8,9],"de mayo a septiembre"],[/^mina de sal y skywalk de hallstatt$/i,[3,4,5,6,7,8,9,10,11,12],"de marzo a diciembre (confirma la temporada: las webs no coinciden en invierno)"]);
BOOK.push([/^castillo de ambras$/i,"unos días","Desde junio de 2026, solo con franja horaria reservada."],[/^mina de sal y skywalk de hallstatt$/i,"unos días","La visita a la mina va con inscripción."]);
DURX.push([/excursi[oó]n a wittenberg/i,360],[/excursi[oó]n a hall in tirol/i,240],[/excursi[oó]n al lago gosau/i,300],[/^nordkette$/i,240],[/^mina de sal y skywalk de hallstatt$/i,180]);
Object.assign(INFO_MAS.best,{leipzig:["May – Sep","19° – 25°"],innsbruck:["Jun – Sep · Dic – Mar","20° – 26°"],hallstatt:["May – Jun · Sep","17° – 23°"]});
Object.assign(INFO_MAS.cur,{leipzig:"Euro (€)",innsbruck:"Euro (€)",hallstatt:"Euro (€)"});
Object.assign(GUIDE_REV,{leipzig:"nov. 2026",innsbruck:"nov. 2026",hallstatt:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Graz, Berna y Zermatt — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.graz=[
  {cat:"sight",nm:"Schlossberg y Torre del Reloj",m:["foto", "romantico"],kind:"mirador",d:"La colina sobre el casco antiguo con la Torre del Reloj (Uhrturm), símbolo de la ciudad; se sube a pie por la escalera, en funicular o en ascensor.",q:"Uhrturm Graz Schlossberg"},
  {cat:"sight",nm:"Hauptplatz de Graz",m:["foto"],kind:"plaza",d:"La plaza mayor con el ayuntamiento y las casas pintadas, a los pies del Schlossberg.",q:"Hauptplatz Graz"},
  {cat:"sight",nm:"Kunsthaus Graz",m:["cultural", "foto"],kind:"museo",d:"El museo de arte contemporáneo en forma de burbuja azul junto al Mur, el «amigable alienígena». Confirma los días de apertura en su web.",q:"Kunsthaus Graz friendly alien"},
  {cat:"sight",nm:"Murinsel",m:["foto"],kind:"puente",d:"La isla-puente de acero y cristal en mitad del río Mur, con café.",q:"Murinsel Graz"},
  {cat:"sight",nm:"Arsenal de Estiria (Landeszeughaus)",m:["cultural"],kind:"museo",d:"La mayor armería histórica del mundo, con miles de armaduras y armas del siglo XVII. De noviembre a diciembre, solo con visita guiada; cerrada del 7 de enero al 31 de marzo de 2027 por obras, y los lunes.",q:"Landeszeughaus Graz armour"},
  {cat:"sight",nm:"Palacio de Eggenberg",m:["cultural", "romantico"],kind:"palacio",d:"El palacio barroco Patrimonio de la Humanidad, con pavos reales en el parque. Las salas de gala, solo con visita guiada, de finales de marzo a octubre (cerrado los lunes).",q:"Schloss Eggenberg Graz"},
  {cat:"sight",nm:"Catedral y Mausoleo de Graz",m:["cultural"],kind:"iglesia",d:"La catedral gótica y, al lado, el mausoleo manierista del emperador Fernando II.",q:"Mausoleum Graz"},
  {cat:"sight",nm:"Herrengasse",m:["compras", "foto"],kind:"barrio",d:"La calle principal, con la Casa Pintada y el patio renacentista del Landhaus.",q:"Herrengasse Graz Landhaus"},
  {cat:"sight",nm:"Excursión a la ruta del vino de Estiria del Sur",m:["gastro", "relax", "foto"],d:"Colinas de viñedos junto a la frontera eslovena, con tabernas (Buschenschank) y vino blanco, a una hora en coche.",q:"Südsteirische Weinstraße"}
];
DB.berna=[
  {cat:"sight",nm:"Casco antiguo de Berna",m:["foto", "compras"],kind:"barrio",d:"Seis kilómetros de soportales de piedra, fuentes de colores y sótanos con tiendas, Patrimonio de la Humanidad, en un meandro del Aare.",q:"Bern old town arcades"},
  {cat:"sight",nm:"Zytglogge",m:["foto", "cultural"],kind:"monumento",d:"La torre del reloj medieval con su reloj astronómico y las figuras que se mueven unos minutos antes de cada hora.",q:"Zytglogge Bern"},
  {cat:"sight",nm:"Catedral de Berna",m:["cultural", "foto"],kind:"iglesia",d:"La catedral gótica con el Juicio Final tallado en la portada y la torre más alta de Suiza.",q:"Berner Münster"},
  {cat:"sight",nm:"Palacio Federal (Bundeshaus)",m:["cultural"],kind:"monumento",d:"El parlamento suizo, con cúpula y terraza sobre el Aare. Visitas guiadas gratis de martes a sábado fuera de las sesiones, con reserva online (como mucho, tres días antes); del 27 de enero al 2 de febrero de 2027, sin visitas.",q:"Bundeshaus Bern"},
  {cat:"sight",nm:"Parque de los Osos de Berna",m:["relax"],kind:"parque",d:"El recinto de los osos, símbolo de la ciudad, en la ladera junto al puente de Nydegg.",q:"BärenPark Bern"},
  {cat:"sight",nm:"Zentrum Paul Klee",m:["cultural"],kind:"museo",d:"El museo de Paul Klee en las tres olas de acero de Renzo Piano, a las afueras. Cerrado los lunes; de 10 a 17.",q:"Zentrum Paul Klee"},
  {cat:"sight",nm:"Orilla del Aare (Marzili)",m:["relax"],kind:"barrio",d:"El paseo por el río verde bajo el Bundeshaus, con los baños públicos de Marzili.",q:"Aare Marzili Bern"},
  {cat:"sight",nm:"Excursión a Thun",m:["foto", "relax"],d:"El castillo y el lago de Thun, con las montañas del Oberland al fondo, a 20 minutos en tren.",q:"Thun castle lake"},
  {cat:"atardecer",nm:"Rosengarten de Berna",m:["romantico", "foto"],kind:"mirador",d:"La rosaleda en la colina frente al casco antiguo, con la mejor vista de los tejados y el meandro.",q:"Rosengarten Bern view"}
];
DB.zermatt=[
  {cat:"sight",nm:"Gornergrat",m:["foto", "aventura"],kind:"mirador",d:"El tren cremallera a 3.089 metros, con el Cervino y 29 cumbres de más de 4.000 metros delante. Sale cada 24 minutos casi todo el año, salvo algunas semanas de obras: confirma fechas en su web.",q:"Gornergrat Matterhorn view"},
  {cat:"sight",nm:"Matterhorn Glacier Paradise",m:["aventura", "foto"],kind:"mirador",d:"El teleférico más alto de Europa, a 3.883 metros, con el palacio de hielo y vistas a Italia. Cerrado del 1 de noviembre de 2026 al 2 de mayo de 2027.",q:"Matterhorn Glacier Paradise"},
  {cat:"sight",nm:"Bahnhofstrasse de Zermatt",m:["compras", "foto"],kind:"barrio",d:"La calle principal del pueblo sin coches, de la estación a la iglesia, con chalés, tiendas y relojerías.",q:"Zermatt Bahnhofstrasse"},
  {cat:"sight",nm:"Hinterdorf",m:["foto", "cultural"],kind:"barrio",d:"El barrio viejo de graneros de madera sobre losas de piedra (contra los ratones), junto a la iglesia.",q:"Hinterdorf Zermatt"},
  {cat:"sight",nm:"Puente de la iglesia (Kirchbrücke)",m:["foto", "romantico"],kind:"mirador",d:"El puente sobre el río Vispa con la vista clásica del Cervino; al amanecer, la cumbre se enciende de rosa.",q:"Kirchbrücke Zermatt Matterhorn"},
  {cat:"sight",nm:"Sunnegga",m:["aventura", "foto", "relax"],kind:"mirador",d:"El funicular subterráneo hasta los 2.288 metros, con el lago Leisee y el Cervino reflejado.",q:"Sunnegga Leisee Matterhorn"}
];
Object.assign(COORDS,{"Schlossberg y Torre del Reloj":[47.07354,15.43773],"Hauptplatz de Graz":[47.0715,15.43781],"Kunsthaus Graz":[47.0713,15.43412],"Murinsel":[47.07316,15.43458],"Arsenal de Estiria (Landeszeughaus)":[47.0698,15.43988],"Palacio de Eggenberg":[47.07392,15.3918],"Catedral y Mausoleo de Graz":[47.07167,15.44269],"Herrengasse":[47.06869,15.44158],"Excursión a la ruta del vino de Estiria del Sur":[46.72138,15.55331],"Casco antiguo de Berna":[46.94797,7.45021],"Zytglogge":[46.94795,7.4478],"Catedral de Berna":[46.94724,7.45158],"Palacio Federal (Bundeshaus)":[46.9462,7.44254],"Parque de los Osos de Berna":[46.94768,7.45918],"Zentrum Paul Klee":[46.94902,7.47439],"Orilla del Aare (Marzili)":[46.94191,7.44403],"Excursión a Thun":[46.75992,7.62972],"Rosengarten de Berna":[46.95197,7.4603],"Gornergrat":[45.98331,7.78463],"Matterhorn Glacier Paradise":[45.93741,7.72945],"Bahnhofstrasse de Zermatt":[46.02368,7.7481],"Hinterdorf":[46.02085,7.74761],"Puente de la iglesia (Kirchbrücke)":[46.01891,7.74806],"Sunnegga":[46.01717,7.76976]});
Object.assign(KEYCC,{graz:"AT",berna:"CH",zermatt:"CH"});
Object.assign(FARES,{graz:"tranvía Graz Linien",berna:"tranvía y bus Bernmobil",zermatt:"el pueblo se hace andando; buses eléctricos"});
Object.assign(CURR,{graz:{eur:1,mult:.95},berna:{sym:"CHF",rate:.94,step:1,mult:1.6},zermatt:{sym:"CHF",rate:.94,step:1,mult:1.9}});
Object.assign(ALIAS,{graz:"graz","graz austria":"graz",berna:"berna",bern:"berna",berne:"berna","berna suiza":"berna",zermatt:"zermatt","zermatt suiza":"zermatt",cervino:"zermatt",matterhorn:"zermatt"});
Object.assign(AUXQ,{graz:"Graz",berna:"Bern",zermatt:"Zermatt"});
if(!DESTINOS.some(d=>d.n==="Graz"))DESTINOS.push({n:"Graz",c:"Austria",fl:"🇦🇹",key:"graz"});
if(!DESTINOS.some(d=>d.n==="Berna"))DESTINOS.push({n:"Berna",c:"Suiza",fl:"🇨🇭",key:"berna"});
if(!DESTINOS.some(d=>d.n==="Zermatt"))DESTINOS.push({n:"Zermatt",c:"Suiza",fl:"🇨🇭",key:"zermatt"});
Object.assign(TRANSIT,{
  graz:"El casco antiguo se hace andando; al Schlossberg, funicular o ascensor. A Eggenberg, tranvía.",
  berna:"El casco antiguo se hace andando, con bajadas al río. Al Zentrum Paul Klee, bus; a Thun, tren.",
  zermatt:"Zermatt no tiene coches: se llega en tren desde Täsch o Visp. Todo se hace andando o en bus eléctrico; a las cumbres, el tren del Gornergrat y los teleféricos.",
});
CLOSED.push([/^arsenal de estiria/i,1,"los lunes"],[/^palacio de eggenberg$/i,1,"los lunes"],[/^zentrum paul klee$/i,1,"los lunes"],[/^palacio federal \(bundeshaus\)$/i,[0,1],"los domingos y los lunes"]);
HOURS.unshift([/^zentrum paul klee$/i,"10:00","17:00","17:00"],[/^palacio de eggenberg$/i,"10:00","18:00","18:00"]);
SEASON.push([/^arsenal de estiria/i,[4,5,6,7,8,9,10,11,12],"de abril a diciembre (del 7 de enero al 31 de marzo de 2027, cerrado)"],[/^palacio de eggenberg$/i,[4,5,6,7,8,9,10],"de finales de marzo a octubre"],[/^matterhorn glacier paradise$/i,[5,6,7,8,9,10],"de mayo a octubre (del 1-11-2026 al 2-05-2027, cerrado)"]);
BOOK.push([/^palacio federal \(bundeshaus\)$/i,"3 días","La reserva online se abre tres días antes; 30 plazas por visita."]);
DURX.push([/excursi[oó]n a la ruta del vino de estiria/i,420],[/excursi[oó]n a thun/i,300],[/^gornergrat$/i,240],[/^matterhorn glacier paradise$/i,240],[/^sunnegga$/i,180]);
HILLHOW.push([/^gornergrat$/i,"en el tren cremallera desde la estación de Zermatt"],[/^matterhorn glacier paradise$/i,"en los teleféricos desde la estación del sur del pueblo"],[/^sunnegga$/i,"en el funicular subterráneo desde el río, junto al centro"]);
Object.assign(INFO_MAS.best,{graz:["May – Sep","19° – 26°"],berna:["May – Sep","18° – 24°"],zermatt:["Jul – Sep · Dic – Abr","15° – 20°"]});
Object.assign(INFO_MAS.cur,{graz:"Euro (€)",berna:"Franco suizo (CHF)",zermatt:"Franco suizo (CHF)"});
Object.assign(GUIDE_REV,{graz:"nov. 2026",berna:"nov. 2026",zermatt:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Basilea, Róterdam y Utrecht — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.basilea=[
  {cat:"sight",nm:"Catedral de Basilea",m:["cultural", "foto"],kind:"iglesia",d:"El Münster de arenisca roja y tejado de colores, con el claustro y la tumba de Erasmo.",q:"Basler Münster"},
  {cat:"sight",nm:"Ayuntamiento de Basilea",m:["foto"],kind:"monumento",d:"El ayuntamiento rojo con frescos en el patio, en la Marktplatz.",q:"Basel Rathaus"},
  {cat:"sight",nm:"Kunstmuseum Basel",m:["cultural"],kind:"museo",d:"La colección pública de arte más antigua del mundo, de Holbein a Picasso. Cerrado los lunes; de martes a domingo, de 10 a 18.",q:"Kunstmuseum Basel"},
  {cat:"sight",nm:"Fondation Beyeler",m:["cultural", "relax"],kind:"museo",d:"El museo de Renzo Piano en un parque de Riehen, con Monet, Giacometti y grandes exposiciones, a 20 minutos en tranvía. Todos los días de 10 a 18 (los miércoles, hasta las 20).",q:"Fondation Beyeler"},
  {cat:"sight",nm:"Spalentor",m:["foto"],kind:"monumento",d:"La puerta gótica de la antigua muralla, con tejado de tejas vidriadas.",q:"Spalentor Basel"},
  {cat:"sight",nm:"Orilla del Rin en Kleinbasel",m:["relax", "fiesta"],kind:"barrio",d:"El paseo de la orilla norte, con bares de temporada y, en verano, gente bajando el río a nado con su bolsa impermeable.",q:"Rhine Basel Kleinbasel"},
  {cat:"sight",nm:"Excursión al Vitra Campus",m:["cultural", "foto"],d:"Arquitectura de Gehry, Hadid y Herzog & de Meuron y el museo del diseño, al otro lado de la frontera alemana, en bus.",q:"Vitra Design Museum"},
  {cat:"atardecer",nm:"Pfalz de Basilea",m:["romantico", "foto"],kind:"mirador",d:"La terraza detrás de la catedral, sobre el Rin, con vistas a Kleinbasel y a la Selva Negra.",q:"Pfalz Basel Münster terrace"}
];
DB.roterdam=[
  {cat:"sight",nm:"Markthal",m:["gastro", "foto"],kind:"mercado",d:"El mercado cubierto en forma de arco con un techo pintado de frutas y flores gigantes, y viviendas en las paredes.",q:"Markthal Rotterdam"},
  {cat:"sight",nm:"Casas Cubo",m:["foto"],kind:"monumento",d:"Las casas inclinadas de Piet Blom sobre pilares; una de ellas, la Kijk-Kubus, se visita por dentro.",q:"Cube houses Rotterdam"},
  {cat:"sight",nm:"Puente Erasmus",m:["foto"],kind:"puente",d:"El puente atirantado blanco, «el Cisne», sobre el Mosa, con los rascacielos de Kop van Zuid detrás.",q:"Erasmusbrug Rotterdam"},
  {cat:"sight",nm:"Depot Boijmans Van Beuningen",m:["cultural", "foto"],kind:"museo",d:"El primer almacén de arte visitable del mundo, un cuenco de espejos con 150.000 obras y una terraza de árboles arriba. Cerrado los lunes; de 11 a 17.",q:"Depot Boijmans Van Beuningen"},
  {cat:"sight",nm:"Euromast",m:["foto"],kind:"mirador",d:"La torre mirador de 185 metros junto al parque, con todo el puerto a la vista. Reabrió en abril de 2026 tras la reforma.",q:"Euromast Rotterdam"},
  {cat:"sight",nm:"Delfshaven",m:["foto", "relax"],kind:"barrio",d:"El viejo puerto que se salvó de las bombas, con canal, casas antiguas y el molino, de donde zarparon los Padres Peregrinos.",q:"Delfshaven Rotterdam"},
  {cat:"sight",nm:"Kop van Zuid y Hotel New York",m:["foto", "gastro"],kind:"barrio",d:"La península de rascacielos al otro lado del puente, con el antiguo edificio de la naviera, hoy hotel y restaurante.",q:"Hotel New York Rotterdam"},
  {cat:"sight",nm:"Excursión a Kinderdijk",m:["foto", "relax"],d:"Los 19 molinos del siglo XVIII entre canales, Patrimonio de la Humanidad, a unos 40 minutos en barco o bici.",q:"Kinderdijk windmills"},
  {cat:"sight",nm:"Excursión a Delft",m:["cultural", "foto"],d:"La ciudad de Vermeer y la loza azul, con canales y la plaza del mercado, a 15 minutos en tren.",q:"Delft Markt"},
  {cat:"copas",nm:"Witte de Withstraat",m:["fiesta", "gastro"],d:"La calle de bares, terrazas y galerías del centro, animada todas las noches.",q:"Witte de Withstraat Rotterdam"}
];
DB.utrecht=[
  {cat:"sight",nm:"Torre de la catedral de Utrecht",m:["foto", "aventura"],kind:"mirador",d:"La Domtoren, la torre de iglesia más alta de los Países Bajos: 465 escalones y solo con visita guiada, todos los días de 10 a 17. Reserva.",q:"Domtoren Utrecht"},
  {cat:"sight",nm:"Oudegracht",m:["foto", "romantico"],kind:"barrio",d:"El canal del centro con muelles bajos y bodegas abiertas al agua, convertidas en terrazas.",q:"Oudegracht Utrecht"},
  {cat:"sight",nm:"Centraal Museum",m:["cultural"],kind:"museo",d:"El museo de la ciudad, con Rietveld, la pintura caravaggista de Utrecht y Miffy. Cerrado los lunes; de 11 a 17.",q:"Centraal Museum Utrecht"},
  {cat:"sight",nm:"Casa Rietveld Schröder",m:["cultural", "foto"],kind:"museo",d:"La casa de 1924 de Gerrit Rietveld, manifiesto de De Stijl, Patrimonio de la Humanidad. Solo con entrada online a hora fija; de martes a domingo, de 11 a 16.",q:"Rietveld Schröder House"},
  {cat:"sight",nm:"Claustro de la catedral (Pandhof)",m:["relax", "romantico"],kind:"iglesia",d:"El jardín del claustro gótico entre la iglesia y la universidad, tranquilo en pleno centro.",q:"Pandhof Utrecht"},
  {cat:"sight",nm:"Excursión al castillo De Haar",m:["foto", "cultural"],d:"El castillo neogótico más grande de los Países Bajos, con jardines, a las afueras. Confirma días y horario en su web.",q:"Kasteel de Haar"},
  {cat:"copas",nm:"Muelles del Oudegracht",m:["fiesta", "romantico"],d:"Las terrazas de las antiguas bodegas, a la altura del agua, para tomar algo junto al canal.",q:"Oudegracht wharf terraces Utrecht"}
];
Object.assign(COORDS,{"Catedral de Basilea":[47.55642,7.59224],"Ayuntamiento de Basilea":[47.55826,7.58852],"Kunstmuseum Basel":[47.55393,7.59445],"Fondation Beyeler":[47.58805,7.65099],"Spalentor":[47.55795,7.58145],"Orilla del Rin en Kleinbasel":[47.55913,7.59291],"Excursión al Vitra Campus":[47.60167,7.61886],"Pfalz de Basilea":[47.55679,7.59293],"Markthal":[51.91977,4.48626],"Casas Cubo":[51.92033,4.49033],"Puente Erasmus":[51.90961,4.48546],"Depot Boijmans Van Beuningen":[51.91395,4.47113],"Euromast":[51.9054,4.4666],"Delfshaven":[51.9081,4.44837],"Kop van Zuid y Hotel New York":[51.90409,4.48451],"Excursión a Kinderdijk":[51.8887,4.6357],"Excursión a Delft":[52.01171,4.35919],"Witte de Withstraat":[51.91552,4.47678],"Torre de la catedral de Utrecht":[52.09065,5.12131],"Oudegracht":[52.08982,5.12077],"Centraal Museum":[52.08361,5.12566],"Casa Rietveld Schröder":[52.08533,5.14758],"Claustro de la catedral (Pandhof)":[52.09058,5.12246],"Excursión al castillo De Haar":[52.12144,4.98622],"Muelles del Oudegracht":[52.09179,5.11871]});
Object.assign(KEYCC,{basilea:"CH",roterdam:"NL",utrecht:"NL"});
Object.assign(FARES,{basilea:"tranvía y bus BVB",roterdam:"metro, tranvía y bus RET",utrecht:"el centro se hace andando; bus U-OV"});
Object.assign(CURR,{basilea:{sym:"CHF",rate:.94,step:1,mult:1.6},roterdam:{eur:1,mult:1.05},utrecht:{eur:1,mult:1.05}});
Object.assign(ALIAS,{basilea:"basilea",basel:"basilea",bale:"basilea","basilea suiza":"basilea",roterdam:"roterdam",rotterdam:"roterdam","roterdam paises bajos":"roterdam",utrecht:"utrecht","utrecht paises bajos":"utrecht"});
Object.assign(AUXQ,{basilea:"Basel",roterdam:"Rotterdam",utrecht:"Utrecht"});
if(!DESTINOS.some(d=>d.n==="Basilea"))DESTINOS.push({n:"Basilea",c:"Suiza",fl:"🇨🇭",key:"basilea"});
if(!DESTINOS.some(d=>d.n==="Róterdam"))DESTINOS.push({n:"Róterdam",c:"Países Bajos",fl:"🇳🇱",key:"roterdam"});
if(!DESTINOS.some(d=>d.n==="Utrecht"))DESTINOS.push({n:"Utrecht",c:"Países Bajos",fl:"🇳🇱",key:"utrecht"});
Object.assign(TRANSIT,{
  basilea:"El casco antiguo se hace andando, cruzando el Rin por los puentes o en los pequeños transbordadores. A la Fondation Beyeler, tranvía; al Vitra Campus, bus.",
  roterdam:"Centro y Kop van Zuid andando o en bici; metro y tranvía para Delfshaven y el Euromast. A Delft, tren; a Kinderdijk, waterbus o bici.",
  utrecht:"El centro, entre canales, se hace andando o en bici. A la casa Rietveld, bus o 20 minutos a pie; al castillo De Haar, bus o bici.",
});
CLOSED.push([/^kunstmuseum basel$/i,1,"los lunes"],[/^depot boijmans/i,1,"los lunes"],[/^centraal museum$/i,1,"los lunes"],[/^casa rietveld schr[oö]der$/i,1,"los lunes"]);
HOURS.unshift([/^kunstmuseum basel$/i,"10:00","18:00","18:00"],[/^fondation beyeler$/i,"10:00","18:00","18:00",{3:[null,"20:00"]}],[/^markthal$/i,"12:00","18:00","18:00"],[/^casas cubo$/i,"11:00","17:00","17:00"],[/^depot boijmans/i,"11:00","17:00","17:00"],[/^torre de la catedral de utrecht$/i,"10:00","17:00","17:00"],[/^centraal museum$/i,"11:00","17:00","17:00"],[/^casa rietveld schr[oö]der$/i,"11:00","16:00","16:00"]);
BOOK.push([/^torre de la catedral de utrecht$/i,"unos días","Solo con visita guiada y plazas limitadas: en fin de semana se agota."],[/^casa rietveld schr[oö]der$/i,"unos días","Solo con entrada online a hora fija."]);
DURX.push([/excursi[oó]n al vitra campus/i,300],[/excursi[oó]n a kinderdijk/i,300],[/excursi[oó]n a delft/i,300],[/excursi[oó]n al castillo de haar/i,300]);
Object.assign(INFO_MAS.best,{basilea:["May – Sep","19° – 25°"],roterdam:["May – Sep","17° – 22°"],utrecht:["May – Sep","17° – 22°"]});
Object.assign(INFO_MAS.cur,{basilea:"Franco suizo (CHF)",roterdam:"Euro (€)",utrecht:"Euro (€)"});
Object.assign(GUIDE_REV,{basilea:"nov. 2026",roterdam:"nov. 2026",utrecht:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: La Haya, Gante y Amberes — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.lahaya=[
  {cat:"sight",nm:"Mauritshuis",m:["cultural"],kind:"museo",d:"La pinacoteca de la Joven de la perla, la Vista de Delft y el Jilguero, en un palacete junto al estanque del Binnenhof. Los lunes abre a las 13; desde 2026, entrada reducida de 16 a 18.",q:"Mauritshuis Girl with a Pearl Earring"},
  {cat:"sight",nm:"Binnenhof y Ridderzaal",m:["foto", "cultural"],kind:"monumento",d:"El patio del parlamento con la Sala de los Caballeros gótica. Está en obras de restauración durante años: se ve por fuera, desde el estanque Hofvijver.",q:"Binnenhof Hofvijver"},
  {cat:"sight",nm:"Lange Voorhout",m:["foto", "relax"],kind:"barrio",d:"El paseo arbolado de palacios y embajadas en el centro.",q:"Lange Voorhout Den Haag"},
  {cat:"sight",nm:"Palacio de la Paz",m:["foto", "cultural"],kind:"monumento",d:"La sede del Tribunal Internacional de Justicia, un palacio neorrenacentista con jardines; se ve desde la verja.",q:"Vredespaleis Den Haag"},
  {cat:"sight",nm:"Kunstmuseum Den Haag",m:["cultural"],kind:"museo",d:"El museo de arte con la mayor colección de Mondrian del mundo, en un edificio art déco de Berlage. Confirma los días de apertura en su web.",q:"Kunstmuseum Den Haag Mondrian"},
  {cat:"sight",nm:"Playa de Scheveningen",m:["relax", "fiesta"],kind:"playa",d:"La playa de arena de la ciudad, con el balneario Kurhaus y chiringuitos, a 15 minutos en tranvía.",q:"Scheveningen beach Kurhaus"},
  {cat:"sight",nm:"Excursión a Leiden",m:["cultural", "foto"],d:"La ciudad universitaria de canales y molinos donde nació Rembrandt, a 15 minutos en tren.",q:"Leiden canals"},
  {cat:"atardecer",nm:"Muelle de Scheveningen",m:["romantico", "foto"],kind:"mirador",d:"El muelle sobre el mar del Norte, mirando al oeste, con la noria al final.",q:"Scheveningen pier sunset"}
];
DB.gante=[
  {cat:"sight",nm:"Castillo de los Condes (Gravensteen)",m:["cultural", "foto"],kind:"monumento",d:"El castillo medieval de foso en pleno centro, con almenas y vistas desde la torre. Confirma el horario en su web.",q:"Gravensteen Ghent"},
  {cat:"sight",nm:"Catedral de San Bavón",m:["cultural"],kind:"iglesia",d:"La catedral con el Cordero Místico de los hermanos Van Eyck, que se ve con entrada en el centro de visitantes. Reserva la entrada.",q:"Ghent Altarpiece St Bavo"},
  {cat:"sight",nm:"Graslei y Korenlei",m:["foto", "romantico"],kind:"barrio",d:"Los dos muelles del río Lys con las fachadas de los antiguos gremios, el corazón de la postal de Gante.",q:"Graslei Korenlei Ghent"},
  {cat:"sight",nm:"Iglesia de San Nicolás (Gante)",m:["cultural"],kind:"iglesia",d:"La iglesia gótica de piedra gris azulada del Escalda, entre la catedral y el puente.",q:"Sint-Niklaaskerk Gent"},
  {cat:"sight",nm:"Patershol",m:["gastro", "foto"],kind:"barrio",d:"El barrio de callejuelas medievales detrás del castillo, lleno de restaurantes.",q:"Patershol Ghent"},
  {cat:"sight",nm:"Vrijdagmarkt",m:["foto"],kind:"plaza",d:"La gran plaza del mercado de los viernes, con la estatua de Jacob van Artevelde.",q:"Vrijdagmarkt Ghent"},
  {cat:"sight",nm:"Werregarenstraat",m:["foto"],kind:"barrio",d:"El callejón de los grafiti, donde está permitido pintar y las paredes cambian cada semana.",q:"Werregarenstraat graffiti Ghent"},
  {cat:"atardecer",nm:"Puente de San Miguel (Gante)",m:["romantico", "foto"],kind:"puente",d:"El puente desde el que se ven en fila las tres torres de la ciudad y los muelles del Lys.",q:"Sint-Michielsbrug Ghent towers"}
];
DB.amberes=[
  {cat:"sight",nm:"Catedral de Amberes",m:["cultural", "foto"],kind:"iglesia",d:"La catedral gótica de Nuestra Señora, con la torre más alta del Benelux y cuatro cuadros de Rubens.",q:"Antwerp Cathedral Rubens"},
  {cat:"sight",nm:"Grote Markt de Amberes",m:["foto"],kind:"plaza",d:"La plaza mayor con el ayuntamiento renacentista, las casas de los gremios y la fuente de Brabo.",q:"Grote Markt Antwerp Brabo"},
  {cat:"sight",nm:"MAS (Museo junto al río)",m:["cultural", "foto"],kind:"museo",d:"La torre de piedra roja y cristal ondulado del puerto, con colecciones de la ciudad y un mirador en la azotea. Confirma los días de apertura en su web.",q:"MAS Museum aan de Stroom"},
  {cat:"sight",nm:"Estación Central de Amberes",m:["foto"],kind:"monumento",d:"La «catedral del ferrocarril», con cúpula, mármoles y andenes en tres niveles.",q:"Antwerpen-Centraal station"},
  {cat:"sight",nm:"Casa de Rubens",m:["cultural"],kind:"museo",d:"La casa-taller de Rubens: la vivienda está en obras hasta al menos 2030, pero se visitan el jardín barroco, la biblioteca y la Rubens Experience.",q:"Rubenshuis Antwerp garden"},
  {cat:"sight",nm:"Museo Plantin-Moretus",m:["cultural"],kind:"museo",d:"La imprenta del siglo XVI con las prensas más antiguas del mundo, Patrimonio de la Humanidad. Reabre el 5 y 6 de diciembre de 2026 tras cuatro meses de obras.",q:"Museum Plantin-Moretus"},
  {cat:"sight",nm:"Het Steen",m:["foto"],kind:"monumento",d:"El castillo medieval a orillas del Escalda, la construcción más antigua de la ciudad.",q:"Het Steen Antwerp"},
  {cat:"sight",nm:"Zurenborg",m:["foto"],kind:"barrio",d:"El barrio de las casas modernistas y art nouveau de Cogels-Osylei.",q:"Cogels-Osylei Zurenborg"},
  {cat:"sight",nm:"Excursión a Malinas",m:["cultural", "foto"],d:"La ciudad de la catedral de San Rumoldo, con su torre y los beaterios, a 20 minutos en tren.",q:"Mechelen Sint-Romboutskathedraal"}
];
Object.assign(COORDS,{"Mauritshuis":[52.08039,4.31431],"Binnenhof y Ridderzaal":[52.07933,4.31237],"Lange Voorhout":[52.08251,4.31312],"Palacio de la Paz":[52.08639,4.29563],"Kunstmuseum Den Haag":[52.08972,4.28073],"Playa de Scheveningen":[52.09959,4.2618],"Excursión a Leiden":[52.16632,4.48229],"Muelle de Scheveningen":[52.11778,4.28],"Castillo de los Condes (Gravensteen)":[51.05718,3.72077],"Catedral de San Bavón":[51.05298,3.72716],"Graslei y Korenlei":[51.05481,3.72077],"Iglesia de San Nicolás (Gante)":[51.05398,3.72289],"Patershol":[51.05792,3.72263],"Vrijdagmarkt":[51.05679,3.72625],"Werregarenstraat":[51.0551,3.72439],"Puente de San Miguel (Gante)":[51.05387,3.72056],"Catedral de Amberes":[51.22029,4.40136],"Grote Markt de Amberes":[51.22117,4.40035],"MAS (Museo junto al río)":[51.22894,4.40473],"Estación Central de Amberes":[51.21622,4.42107],"Casa de Rubens":[51.21701,4.40964],"Museo Plantin-Moretus":[51.2185,4.39816],"Het Steen":[51.22277,4.39742],"Zurenborg":[51.20457,4.43316],"Excursión a Malinas":[51.02887,4.47895]});
Object.assign(KEYCC,{lahaya:"NL",gante:"BE",amberes:"BE"});
Object.assign(FARES,{lahaya:"tranvía y bus HTM",gante:"tranvía y bus De Lijn",amberes:"tranvía y bus De Lijn"});
Object.assign(CURR,{lahaya:{eur:1,mult:1.05},gante:{eur:1,mult:1},amberes:{eur:1,mult:1}});
Object.assign(ALIAS,{lahaya:"lahaya","la haya":"lahaya","den haag":"lahaya","the hague":"lahaya","s gravenhage":"lahaya",gante:"gante",gent:"gante",ghent:"gante",gand:"gante",amberes:"amberes",antwerpen:"amberes",antwerp:"amberes",anvers:"amberes"});
Object.assign(AUXQ,{lahaya:"The Hague",gante:"Ghent",amberes:"Antwerp"});
if(!DESTINOS.some(d=>d.n==="La Haya"))DESTINOS.push({n:"La Haya",c:"Países Bajos",fl:"🇳🇱",key:"lahaya"});
if(!DESTINOS.some(d=>d.n==="Gante"))DESTINOS.push({n:"Gante",c:"Bélgica",fl:"🇧🇪",key:"gante"});
if(!DESTINOS.some(d=>d.n==="Amberes"))DESTINOS.push({n:"Amberes",c:"Bélgica",fl:"🇧🇪",key:"amberes"});
Object.assign(TRANSIT,{
  lahaya:"El centro se hace andando; a Scheveningen y al Palacio de la Paz, tranvía. A Leiden y Delft, tren.",
  gante:"El centro es casi todo peatonal y se hace andando; tranvía desde la estación de Sint-Pieters.",
  amberes:"El centro se hace andando de la estación a la catedral por la Meir; tranvía para Zurenborg y el puerto. A Malinas, tren.",
});
BOOK.push([/^catedral de san bav[oó]n$/i,"unos días","Para el Cordero Místico, mejor con la entrada reservada."]);
DURX.push([/excursi[oó]n a leiden/i,300],[/excursi[oó]n a malinas/i,300]);
Object.assign(INFO_MAS.best,{lahaya:["May – Sep","17° – 22°"],gante:["May – Sep","18° – 23°"],amberes:["May – Sep","18° – 23°"]});
Object.assign(INFO_MAS.cur,{lahaya:"Euro (€)",gante:"Euro (€)",amberes:"Euro (€)"});
Object.assign(GUIDE_REV,{lahaya:"nov. 2026",gante:"nov. 2026",amberes:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Luxemburgo, Mónaco y Tesalónica — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.luxemburgo=[
  {cat:"sight",nm:"Casamatas del Bock",m:["cultural", "aventura"],kind:"monumento",d:"Las galerías excavadas en la roca bajo la antigua fortaleza, con troneras sobre el valle del Alzette. El horario cambia mucho según la época: confírmalo en la web de turismo.",q:"Bock Casemates Luxembourg"},
  {cat:"sight",nm:"Chemin de la Corniche",m:["foto", "romantico"],kind:"mirador",d:"El paseo sobre las murallas, «el balcón más bonito de Europa», con el barrio del Grund abajo.",q:"Chemin de la Corniche Luxembourg"},
  {cat:"sight",nm:"Barrio del Grund",m:["foto", "relax"],kind:"barrio",d:"El barrio junto al río al pie de las murallas, con la abadía de Neumünster y puentes de piedra; se baja en ascensor desde la ciudad alta.",q:"Grund Luxembourg"},
  {cat:"sight",nm:"Palacio Gran Ducal",m:["foto"],kind:"palacio",d:"La fachada renacentista flamenca de la residencia del Gran Duque, en la ciudad vieja.",q:"Grand Ducal Palace Luxembourg"},
  {cat:"sight",nm:"Catedral de Nuestra Señora de Luxemburgo",m:["cultural"],kind:"iglesia",d:"La catedral de agujas finas, gótica tardía, con la cripta de los grandes duques.",q:"Notre-Dame Cathedral Luxembourg"},
  {cat:"sight",nm:"Place Guillaume II",m:["foto"],kind:"plaza",d:"La plaza del ayuntamiento, «Knuedler», con la estatua ecuestre de Guillermo II.",q:"Place Guillaume II Luxembourg"},
  {cat:"sight",nm:"Mudam y Kirchberg",m:["cultural", "foto"],kind:"museo",d:"El museo de arte contemporáneo de I. M. Pei sobre los restos del fuerte Thüngen, en el barrio europeo.",q:"Mudam Luxembourg"},
  {cat:"sight",nm:"Excursión al castillo de Vianden",m:["foto", "cultural"],d:"El castillo restaurado sobre el pueblo del valle del Our, a una hora en tren y bus.",q:"Vianden Castle"}
];
DB.monaco=[
  {cat:"sight",nm:"Palacio del Príncipe de Mónaco",m:["cultural", "foto"],kind:"palacio",d:"La residencia de los Grimaldi en la Roca; las salas de gala solo se visitan del 30 de marzo al 15 de octubre (2026), y cierran el fin de semana del Gran Premio.",q:"Prince's Palace Monaco"},
  {cat:"sight",nm:"Museo Oceanográfico de Mónaco",m:["cultural", "aventura"],kind:"zoo",d:"El palacio del mar sobre el acantilado, con acuario, tiburones y terraza. Todos los días: de 10 a 19 en primavera y septiembre, de 9:30 a 20 en julio y agosto y de 10 a 18 de octubre a marzo.",q:"Oceanographic Museum Monaco"},
  {cat:"sight",nm:"Catedral de Mónaco",m:["cultural"],kind:"iglesia",d:"La catedral de piedra blanca donde están enterrados Grace Kelly y el príncipe Raniero.",q:"Monaco Cathedral"},
  {cat:"sight",nm:"Plaza del Casino de Monte-Carlo",m:["foto", "romantico"],kind:"plaza",d:"El casino de la Belle Époque con sus jardines, el Hôtel de Paris y los coches de lujo aparcados delante.",q:"Casino de Monte-Carlo"},
  {cat:"sight",nm:"Puerto Hércules",m:["foto", "relax"],kind:"barrio",d:"El puerto de los yates gigantes, con la curva del circuito de Fórmula 1 alrededor.",q:"Port Hercule Monaco"},
  {cat:"sight",nm:"Jardines de San Martín",m:["relax", "foto"],kind:"parque",d:"Los jardines colgados sobre el mar en la Roca, entre el museo y la catedral.",q:"Jardins Saint-Martin Monaco"},
  {cat:"sight",nm:"Playa del Larvotto",m:["relax"],kind:"playa",d:"La playa pública de la ciudad, en el este, renovada.",q:"Larvotto beach Monaco"},
  {cat:"sight",nm:"Excursión a Èze",m:["foto", "romantico"],d:"El pueblo medieval colgado a 400 metros sobre el mar, con jardín exótico arriba, a 20 minutos en bus.",q:"Eze village"}
];
DB.tesalonica=[
  {cat:"sight",nm:"Torre Blanca de Tesalónica",m:["foto", "cultural"],kind:"monumento",d:"La torre otomana del paseo marítimo, símbolo de la ciudad, con un museo de su historia y vistas desde arriba. En invierno (noviembre a marzo), de 8:30 a 15:30 y cerrada los martes.",q:"White Tower Thessaloniki"},
  {cat:"sight",nm:"Rotonda y Arco de Galerio",m:["cultural", "foto"],kind:"ruinas",d:"El arco triunfal romano con relieves y, detrás, la Rotonda, mausoleo convertido en iglesia y mezquita, con mosaicos. Confirma el horario de la Rotonda.",q:"Arch of Galerius Rotunda"},
  {cat:"sight",nm:"Museo Arqueológico de Tesalónica",m:["cultural"],kind:"museo",d:"El oro de Macedonia, la crátera de Derveni y los mosaicos romanos. Confirma el horario en su web.",q:"Archaeological Museum Thessaloniki"},
  {cat:"sight",nm:"Iglesia de San Demetrio (Tesalónica)",m:["cultural"],kind:"iglesia",d:"La gran basílica del patrón de la ciudad, Patrimonio de la Humanidad, con su cripta romana.",q:"Hagios Demetrios Thessaloniki"},
  {cat:"sight",nm:"Ano Poli",m:["foto", "romantico"],kind:"barrio",d:"La ciudad alta de casas otomanas y callejuelas que sube hasta las murallas bizantinas y el Heptapyrgion.",q:"Ano Poli Thessaloniki walls"},
  {cat:"sight",nm:"Plaza Aristóteles",m:["foto"],kind:"plaza",d:"La gran plaza abierta al mar, el centro de la ciudad.",q:"Aristotelous Square Thessaloniki"},
  {cat:"sight",nm:"Mercado Modiano",m:["gastro", "compras"],kind:"mercado",d:"El mercado cubierto de 1922, renovado, con puestos, tabernas y, al lado, el mercado callejero de Kapani.",q:"Modiano market Thessaloniki"},
  {cat:"sight",nm:"Excursión a Vergina",m:["cultural"],d:"Las tumbas reales de Macedonia bajo el túmulo, con la de Filipo II, padre de Alejandro Magno, a una hora y cuarto. Confirma el horario.",q:"Vergina royal tombs"},
  {cat:"copas",nm:"Ladadika",m:["fiesta", "gastro"],d:"El antiguo barrio de almacenes de aceite junto al puerto, hoy de tabernas, bares y música.",q:"Ladadika Thessaloniki"},
  {cat:"atardecer",nm:"Paseo marítimo de Tesalónica",m:["romantico", "foto"],kind:"mirador",d:"El largo paseo de Nea Paralia hasta los Paraguas de Zongolopoulos, con el sol poniéndose sobre el golfo.",q:"Thessaloniki Umbrellas sunset"}
];
Object.assign(COORDS,{"Casamatas del Bock":[49.61166,6.13669],"Chemin de la Corniche":[49.61141,6.1355],"Barrio del Grund":[49.61028,6.1359],"Palacio Gran Ducal":[49.61094,6.13287],"Catedral de Nuestra Señora de Luxemburgo":[49.60981,6.13156],"Place Guillaume II":[49.61062,6.13089],"Mudam y Kirchberg":[49.61686,6.14028],"Excursión al castillo de Vianden":[49.93488,6.2028],"Palacio del Príncipe de Mónaco":[43.73131,7.42125],"Museo Oceanográfico de Mónaco":[43.73068,7.42551],"Catedral de Mónaco":[43.73025,7.42265],"Plaza del Casino de Monte-Carlo":[43.73936,7.42782],"Puerto Hércules":[43.73709,7.42115],"Jardines de San Martín":[43.73004,7.42428],"Playa del Larvotto":[43.74595,7.43307],"Excursión a Èze":[43.73024,7.36136],"Torre Blanca de Tesalónica":[40.62633,22.94838],"Rotonda y Arco de Galerio":[40.6322,22.9518],"Museo Arqueológico de Tesalónica":[40.62504,22.95395],"Iglesia de San Demetrio (Tesalónica)":[40.63876,22.94786],"Ano Poli":[40.6419,22.95464],"Plaza Aristóteles":[40.63234,22.9409],"Mercado Modiano":[40.63497,22.94188],"Excursión a Vergina":[40.48747,22.31937],"Ladadika":[40.6351,22.93694],"Paseo marítimo de Tesalónica":[40.62189,22.95144]});
Object.assign(LOCALES,{LU:{...LOCALES.BE,n:"Luxemburgo"},MC:{...LOCALES.FR,n:"Mónaco"}});
Object.assign(KEYCC,{luxemburgo:"LU",monaco:"MC",tesalonica:"GR"});
Object.assign(FARES,{luxemburgo:"el transporte público es gratis en todo el país",monaco:"bus CAM; ascensores públicos gratis",tesalonica:"bus OASTH y metro"});
Object.assign(CURR,{luxemburgo:{eur:1,mult:1.15},monaco:{eur:1,mult:1.5},tesalonica:{eur:1,mult:.75}});
Object.assign(ALIAS,{luxemburgo:"luxemburgo",luxembourg:"luxemburgo","luxemburgo ciudad":"luxemburgo","ciudad de luxemburgo":"luxemburgo",monaco:"monaco","monte carlo":"monaco","montecarlo":"monaco",tesalonica:"tesalonica",salonica:"tesalonica",thessaloniki:"tesalonica",thessalonica:"tesalonica"});
Object.assign(AUXQ,{luxemburgo:"Luxembourg",monaco:"Monaco",tesalonica:"Thessaloniki"});
if(!DESTINOS.some(d=>d.n==="Luxemburgo"))DESTINOS.push({n:"Luxemburgo",c:"Luxemburgo",fl:"🇱🇺",key:"luxemburgo"});
if(!DESTINOS.some(d=>d.n==="Mónaco"))DESTINOS.push({n:"Mónaco",c:"Mónaco",fl:"🇲🇨",key:"monaco"});
if(!DESTINOS.some(d=>d.n==="Tesalónica"))DESTINOS.push({n:"Tesalónica",c:"Grecia",fl:"🇬🇷",key:"tesalonica"});
Object.assign(TRANSIT,{
  luxemburgo:"La ciudad alta se hace andando; al Grund, ascensor público (Pfaffenthal y Saint-Esprit); a Kirchberg, tranvía. Bus, tren y tranvía son gratis en todo el país.",
  monaco:"Todo se hace andando, con escaleras y ascensores públicos entre niveles; bus CAM para subir a la Roca. A Èze, bus desde la plaza.",
  tesalonica:"El centro y el paseo marítimo se hacen andando; a Ano Poli, cuesta arriba o bus. Metro y bus OASTH para lo demás.",
});
CLOSED.push([/^torre blanca de tesal[oó]nica$/i,2,"los martes (en invierno)"]);
HOURS.unshift([/^museo oceanogr[aá]fico de m[oó]naco$/i,"10:00","19:00","18:00"],[/^torre blanca de tesal[oó]nica$/i,"08:30","15:30","15:30"]);
SEASON.push([/^palacio del pr[ií]ncipe de m[oó]naco$/i,[4,5,6,7,8,9,10],"de finales de marzo a mediados de octubre"]);
DURX.push([/excursi[oó]n al castillo de vianden/i,360],[/excursi[oó]n a [eè]ze/i,240],[/excursi[oó]n a vergina/i,360]);
Object.assign(INFO_MAS.country,{"Luxemburgo":["Luxemburgués, francés y alemán","Tipo C y F · 230V"],"Mónaco":["Francés","Tipo C y E · 230V"]});
Object.assign(INFO_MAS.best,{luxemburgo:["May – Sep","18° – 23°"],monaco:["May – Jun · Sep – Oct","20° – 27°"],tesalonica:["May – Jun · Sep – Oct","22° – 30°"]});
Object.assign(INFO_MAS.cur,{luxemburgo:"Euro (€)",monaco:"Euro (€)",tesalonica:"Euro (€)"});
Object.assign(GUIDE_REV,{luxemburgo:"nov. 2026",monaco:"nov. 2026",tesalonica:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Rodas, Corfú y Pafos — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.rodas=[
  {cat:"sight",nm:"Palacio del Gran Maestre de Rodas",m:["cultural", "foto"],kind:"palacio",d:"El castillo de los caballeros de San Juan, reconstruido por los italianos, con mosaicos romanos en las salas. En invierno (noviembre a marzo), de 8:30 a 15:30 y cerrado los martes.",q:"Palace of the Grand Master Rhodes"},
  {cat:"sight",nm:"Calle de los Caballeros",m:["foto", "cultural"],kind:"barrio",d:"La calle empedrada medieval con las posadas de cada «lengua» de la orden, en la ciudad vieja amurallada.",q:"Street of the Knights Rhodes"},
  {cat:"sight",nm:"Ciudad vieja de Rodas",m:["foto", "compras"],kind:"barrio",d:"Una de las ciudades medievales amuralladas mejor conservadas de Europa, Patrimonio de la Humanidad, con mezquitas, plazas y callejones.",q:"Rhodes Old Town"},
  {cat:"sight",nm:"Puerto de Mandraki",m:["foto", "relax"],kind:"barrio",d:"El puerto de los ciervos de bronce, donde según la leyenda estaba el Coloso, con los molinos en el espigón.",q:"Mandraki harbour Rhodes deer"},
  {cat:"sight",nm:"Museo Arqueológico de Rodas",m:["cultural"],kind:"museo",d:"El antiguo hospital de los caballeros, con la Afrodita de Rodas y un jardín de esculturas. Confirma el horario.",q:"Archaeological Museum Rhodes"},
  {cat:"sight",nm:"Excursión a Lindos",m:["foto", "cultural", "relax"],d:"El pueblo blanco bajo la acrópolis sobre el mar, a una hora en bus. La acrópolis, en invierno, de martes a domingo de 8 a 15.",q:"Lindos Acropolis"},
  {cat:"sight",nm:"Excursión a la bahía de Anthony Quinn",m:["relax", "aventura"],d:"La cala de agua turquesa entre rocas y pinos de la costa este, a media hora.",q:"Anthony Quinn Bay Rhodes"}
];
DB.corfu=[
  {cat:"sight",nm:"Fortaleza Vieja de Corfú",m:["cultural", "foto"],kind:"monumento",d:"La fortaleza veneciana sobre el promontorio separado por un foso, con vistas de la ciudad y de Albania. De abril a octubre, de 8 a 20; en invierno, horario corto (confírmalo).",q:"Old Fortress Corfu"},
  {cat:"sight",nm:"Spianada y Liston",m:["foto", "relax"],kind:"plaza",d:"La gran explanada con el campo de críquet y los soportales de cafés del Liston, de estilo francés.",q:"Liston Corfu"},
  {cat:"sight",nm:"Ciudad vieja de Corfú",m:["foto", "compras"],kind:"barrio",d:"Las callejuelas venecianas (los «kantounia») de casas altas y ropa tendida, Patrimonio de la Humanidad.",q:"Corfu Old Town"},
  {cat:"sight",nm:"Iglesia de San Espiridón",m:["cultural"],kind:"iglesia",d:"La iglesia del patrón de la isla, con el campanario rojo más alto de la ciudad y el cuerpo del santo.",q:"Saint Spyridon Church Corfu"},
  {cat:"sight",nm:"Fortaleza Nueva de Corfú",m:["foto"],kind:"monumento",d:"La fortaleza veneciana del otro lado del puerto viejo, con vistas de los tejados.",q:"New Fortress Corfu"},
  {cat:"sight",nm:"Kanoni y Pontikonisi",m:["foto", "romantico"],kind:"mirador",d:"El mirador sobre el monasterio de Vlacherna en su islote y la isla del Ratón, al sur de la ciudad.",q:"Vlacherna Pontikonisi Kanoni"},
  {cat:"sight",nm:"Excursión a Paleokastritsa",m:["relax", "foto"],d:"Las calas de agua turquesa de la costa oeste bajo el monasterio en el cabo, a 40 minutos.",q:"Paleokastritsa"}
];
DB.pafos=[
  {cat:"sight",nm:"Parque Arqueológico de Kato Pafos",m:["cultural", "foto"],kind:"ruinas",d:"Los mosaicos romanos de las casas de Dioniso y Teseo, el odeón y el faro, Patrimonio de la Humanidad. De 8:30 a 17:00 en invierno; en verano, hasta las 19:30.",q:"Kato Paphos mosaics House of Dionysus"},
  {cat:"sight",nm:"Tumbas de los Reyes",m:["cultural", "aventura"],kind:"ruinas",d:"La necrópolis excavada en la roca junto al mar, con patios de columnas dóricas. De 8:30 a 17:00 en invierno; en verano, hasta las 19:30.",q:"Tombs of the Kings Paphos"},
  {cat:"sight",nm:"Puerto y castillo de Pafos",m:["foto", "relax"],kind:"monumento",d:"El puerto pesquero con el pequeño castillo medieval al final del muelle.",q:"Paphos Castle harbour"},
  {cat:"sight",nm:"Agia Kyriaki y columna de San Pablo",m:["cultural"],kind:"iglesia",d:"La iglesia bizantina entre ruinas de una basílica paleocristiana, con la columna donde, según la tradición, azotaron a San Pablo.",q:"Agia Kyriaki Chrysopolitissa"},
  {cat:"sight",nm:"Excursión a la roca de Afrodita",m:["foto", "romantico"],d:"Petra tou Romiou, la roca en el mar donde, según el mito, nació Afrodita, a 25 kilómetros por la costa.",q:"Petra tou Romiou"},
  {cat:"sight",nm:"Excursión a Akamas y los baños de Afrodita",m:["aventura", "relax", "foto"],d:"La península salvaje del noroeste, con senderos sobre el mar desde los Baños de Afrodita y la Laguna Azul, a 45 minutos.",q:"Akamas peninsula Blue Lagoon"},
  {cat:"atardecer",nm:"Paseo marítimo de Kato Pafos",m:["romantico", "relax"],kind:"mirador",d:"El paseo junto al mar del puerto hacia el norte, mirando al oeste.",q:"Paphos promenade sunset"}
];
Object.assign(COORDS,{"Palacio del Gran Maestre de Rodas":[36.44548,28.22416],"Calle de los Caballeros":[36.44503,28.22589],"Ciudad vieja de Rodas":[36.44654,28.22187],"Puerto de Mandraki":[36.44913,28.22659],"Museo Arqueológico de Rodas":[36.44463,28.22625],"Excursión a Lindos":[36.09192,28.08618],"Excursión a la bahía de Anthony Quinn":[36.32237,28.21021],"Fortaleza Vieja de Corfú":[39.62341,19.92951],"Spianada y Liston":[39.62432,19.92392],"Ciudad vieja de Corfú":[39.62684,19.92035],"Iglesia de San Espiridón":[39.62512,19.92258],"Fortaleza Nueva de Corfú":[39.62494,19.91686],"Kanoni y Pontikonisi":[39.59954,19.92137],"Excursión a Paleokastritsa":[39.67577,19.7119],"Parque Arqueológico de Kato Pafos":[34.75601,32.40844],"Tumbas de los Reyes":[34.7763,32.40504],"Puerto y castillo de Pafos":[34.75367,32.40696],"Agia Kyriaki y columna de San Pablo":[34.75785,32.41427],"Excursión a la roca de Afrodita":[34.66409,32.62707],"Excursión a Akamas y los baños de Afrodita":[35.05636,32.34385],"Paseo marítimo de Kato Pafos":[34.75595,32.41133]});
Object.assign(LOCALES,{CY:{...LOCALES.GR,n:"Chipre"}});
Object.assign(KEYCC,{rodas:"GR",corfu:"GR",pafos:"CY"});
Object.assign(FARES,{rodas:"bus KTEL y RODA",corfu:"bus azul urbano y verde KTEL",pafos:"bus OSYPA"});
Object.assign(CURR,{rodas:{eur:1,mult:.85},corfu:{eur:1,mult:.85},pafos:{eur:1,mult:.85}});
Object.assign(ALIAS,{rodas:"rodas",rhodes:"rodas",rodos:"rodas","isla de rodas":"rodas",corfu:"corfu",kerkyra:"corfu","isla de corfu":"corfu",pafos:"pafos",paphos:"pafos","pafos chipre":"pafos"});
Object.assign(AUXQ,{rodas:"Rhodes",corfu:"Corfu",pafos:"Paphos"});
if(!DESTINOS.some(d=>d.n==="Rodas"))DESTINOS.push({n:"Rodas",c:"Grecia",fl:"🇬🇷",key:"rodas"});
if(!DESTINOS.some(d=>d.n==="Corfú"))DESTINOS.push({n:"Corfú",c:"Grecia",fl:"🇬🇷",key:"corfu"});
if(!DESTINOS.some(d=>d.n==="Pafos"))DESTINOS.push({n:"Pafos",c:"Chipre",fl:"🇨🇾",key:"pafos"});
Object.assign(TRANSIT,{
  rodas:"La ciudad vieja se hace andando. A Lindos y a las playas, bus KTEL desde la ciudad o coche de alquiler.",
  corfu:"La ciudad vieja se hace andando; a Kanoni, bus urbano. Para el resto de la isla, bus KTEL o coche.",
  pafos:"Kato Pafos se hace andando; a las Tumbas de los Reyes, bus o paseo. A la roca de Afrodita y Akamas, coche o bus.",
});
CLOSED.push([/^palacio del gran maestre de rodas$/i,2,"los martes (en invierno)"]);
HOURS.unshift([/^palacio del gran maestre de rodas$/i,"08:30","15:30","15:30"],[/^fortaleza vieja de corf[uú]$/i,"08:00","20:00","15:00"],[/^parque arqueol[oó]gico de kato pafos$/i,"08:30","17:00","17:00"],[/^tumbas de los reyes$/i,"08:30","17:00","17:00"]);
DURX.push([/excursi[oó]n a lindos/i,420],[/excursi[oó]n a la bah[ií]a de anthony quinn/i,300],[/excursi[oó]n a paleokastritsa/i,360],[/excursi[oó]n a la roca de afrodita/i,180],[/excursi[oó]n a akamas/i,360]);
Object.assign(INFO_MAS.country,{"Chipre":["Griego y turco (inglés muy extendido)","Tipo G (británico) · 240V: lleva adaptador"]});
Object.assign(INFO_MAS.best,{rodas:["May – Jun · Sep – Oct","24° – 30°"],corfu:["May – Jun · Sep","23° – 30°"],pafos:["Abr – Jun · Sep – Nov","22° – 31°"]});
Object.assign(INFO_MAS.cur,{rodas:"Euro (€)",corfu:"Euro (€)",pafos:"Euro (€)"});
Object.assign(GUIDE_REV,{rodas:"nov. 2026",corfu:"nov. 2026",pafos:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Lárnaca, Zadar y Rovinj — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.larnaca=[
  {cat:"sight",nm:"Iglesia de San Lázaro (Lárnaca)",m:["cultural", "foto"],kind:"iglesia",d:"La iglesia bizantina de piedra con iconostasio dorado y la tumba del santo en la cripta. Entrada libre; cierra al mediodía en invierno y por la tarde abre según la época.",q:"Agios Lazaros Larnaca"},
  {cat:"sight",nm:"Paseo de Finikoudes",m:["relax", "fiesta"],kind:"playa",d:"El paseo de palmeras frente a la playa de la ciudad, con cafés y bares.",q:"Finikoudes Larnaca"},
  {cat:"sight",nm:"Lago Salado de Lárnaca",m:["foto", "relax"],kind:"parque",d:"La laguna salada junto al aeropuerto, con flamencos y, en la orilla, la mezquita de Hala Sultan Tekke.",q:"Larnaca Salt Lake flamingos Hala Sultan Tekke"},
  {cat:"sight",nm:"Fuerte de Lárnaca",m:["cultural", "foto"],kind:"monumento",d:"El pequeño fuerte medieval y otomano al final del paseo marítimo, junto al mar.",q:"Larnaca Fort"},
  {cat:"sight",nm:"Acueducto de Kamares",m:["foto"],kind:"monumento",d:"El acueducto otomano del siglo XVIII de arcos de piedra, a las afueras.",q:"Kamares Aqueduct Larnaca"},
  {cat:"sight",nm:"Playa de Mackenzie",m:["relax", "fiesta"],kind:"playa",d:"La playa al sur, junto a la pista del aeropuerto, con chiringuitos y aviones pasando bajo.",q:"Mackenzie Beach Larnaca"},
  {cat:"sight",nm:"Excursión a Lefkara",m:["foto", "compras", "cultural"],d:"El pueblo de montaña de piedra famoso por su encaje y su plata, a 40 minutos.",q:"Lefkara village"}
];
DB.zadar=[
  {cat:"sight",nm:"Órgano del Mar",m:["romantico", "relax"],kind:"mirador",d:"Las escaleras de mármol sobre el agua que suenan con las olas, en el extremo del paseo. Gratis y siempre abierto.",q:"Zadar Sea Organ"},
  {cat:"sight",nm:"Foro romano e iglesia de San Donato",m:["cultural", "foto"],kind:"ruinas",d:"El foro romano con la rotonda prerrománica de San Donato del siglo IX, símbolo de la ciudad.",q:"St Donatus Zadar forum"},
  {cat:"sight",nm:"Catedral de Santa Anastasia (Zadar)",m:["cultural", "foto"],kind:"iglesia",d:"La catedral románica más grande de Dalmacia, con un campanario al que se puede subir.",q:"Zadar Cathedral St Anastasia"},
  {cat:"sight",nm:"Plaza de los Cinco Pozos",m:["foto"],kind:"plaza",d:"La plaza veneciana con los cinco brocales de las cisternas, junto a las murallas.",q:"Five Wells Square Zadar"},
  {cat:"sight",nm:"Puerta de Tierra (Zadar)",m:["foto"],kind:"monumento",d:"La puerta renacentista de la muralla veneciana, con el león de San Marcos.",q:"Land Gate Zadar"},
  {cat:"sight",nm:"Museo del Vidrio Antiguo",m:["cultural"],kind:"museo",d:"Copas, frascos y joyas de vidrio romano en un palacio junto al mar. Confirma el horario, cambia mucho según la temporada.",q:"Museum of Ancient Glass Zadar"},
  {cat:"sight",nm:"Excursión a los lagos de Plitvice desde Zadar",m:["foto", "aventura"],d:"Los lagos escalonados y cascadas del parque nacional, a dos horas en coche o bus.",q:"Plitvice Lakes"},
  {cat:"atardecer",nm:"Saludo al Sol",m:["romantico", "foto"],kind:"mirador",d:"El círculo de placas solares en el suelo que se enciende de colores al anochecer, junto al Órgano del Mar, el sitio del famoso atardecer de Zadar.",q:"Greeting to the Sun Zadar"}
];
DB.rovinj=[
  {cat:"sight",nm:"Iglesia de Santa Eufemia (Rovinj)",m:["cultural", "foto"],kind:"iglesia",d:"La iglesia barroca en lo alto de la ciudad vieja, con el sarcófago de la santa y un campanario con vistas (subida unos 4 €). Entrada libre; el horario cambia según la época.",q:"St Euphemia Rovinj"},
  {cat:"sight",nm:"Ciudad vieja de Rovinj",m:["foto", "romantico", "compras"],kind:"barrio",d:"La antigua isla unida a tierra, con casas de colores sobre el agua y la calle Grisia de galerías.",q:"Rovinj old town Grisia"},
  {cat:"sight",nm:"Casa de la Batana",m:["cultural"],kind:"museo",d:"El ecomuseo de la barca de pesca tradicional, Patrimonio Inmaterial de la UNESCO. Horario según la temporada (en enero y febrero, solo con cita): confírmalo.",q:"Batana House Rovinj"},
  {cat:"sight",nm:"Arco de Balbi",m:["foto"],kind:"monumento",d:"La puerta barroca de la antigua muralla, entrada a la ciudad vieja desde la plaza.",q:"Balbi Arch Rovinj"},
  {cat:"sight",nm:"Parque del Cabo de Oro (Zlatni rt)",m:["relax", "aventura"],kind:"parque",d:"El bosque de pinos y cipreses al sur, con calas de roca y caminos para pasear o ir en bici.",q:"Zlatni rt Rovinj"},
  {cat:"sight",nm:"Puerto de Rovinj",m:["foto", "relax"],kind:"barrio",d:"El puerto pesquero bajo la ciudad vieja, con barcas y restaurantes en el muelle.",q:"Rovinj harbour"},
  {cat:"sight",nm:"Excursión al fiordo de Lim",m:["foto", "gastro"],d:"El brazo de mar entre bosques de la costa de Istria, con criaderos de ostras y mejillones, a 20 minutos.",q:"Lim fjord Istria"}
];
Object.assign(COORDS,{"Iglesia de San Lázaro (Lárnaca)":[34.91147,33.63483],"Paseo de Finikoudes":[34.91248,33.63677],"Lago Salado de Lárnaca":[34.88536,33.60996],"Fuerte de Lárnaca":[34.91028,33.63767],"Acueducto de Kamares":[34.91225,33.5989],"Playa de Mackenzie":[34.89053,33.63812],"Excursión a Lefkara":[34.86655,33.30685],"Órgano del Mar":[44.11704,15.22],"Foro romano e iglesia de San Donato":[44.11585,15.22438],"Catedral de Santa Anastasia (Zadar)":[44.11624,15.2244],"Plaza de los Cinco Pozos":[44.11245,15.22874],"Puerta de Tierra (Zadar)":[44.1121,15.22845],"Museo del Vidrio Antiguo":[44.11433,15.22953],"Excursión a los lagos de Plitvice desde Zadar":[44.8523,15.59035],"Saludo al Sol":[44.1176,15.21986],"Iglesia de Santa Eufemia (Rovinj)":[45.08317,13.63099],"Ciudad vieja de Rovinj":[45.08246,13.63305],"Casa de la Batana":[45.08405,13.63198],"Arco de Balbi":[45.08215,13.63421],"Parque del Cabo de Oro (Zlatni rt)":[45.06763,13.63201],"Puerto de Rovinj":[45.08161,13.63387],"Excursión al fiordo de Lim":[45.13236,13.65388]});
Object.assign(KEYCC,{larnaca:"CY",zadar:"HR",rovinj:"HR"});
Object.assign(FARES,{larnaca:"bus Zinonas",zadar:"bus Liburnija",rovinj:"el centro se hace andando"});
Object.assign(CURR,{larnaca:{eur:1,mult:.85},zadar:{eur:1,mult:.85},rovinj:{eur:1,mult:.95}});
Object.assign(ALIAS,{larnaca:"larnaca",larnaka:"larnaca","larnaca chipre":"larnaca",zadar:"zadar","zadar croacia":"zadar",rovinj:"rovinj",rovigno:"rovinj","rovinj croacia":"rovinj"});
Object.assign(AUXQ,{larnaca:"Larnaca",zadar:"Zadar",rovinj:"Rovinj"});
if(!DESTINOS.some(d=>d.n==="Lárnaca"))DESTINOS.push({n:"Lárnaca",c:"Chipre",fl:"🇨🇾",key:"larnaca"});
if(!DESTINOS.some(d=>d.n==="Zadar"))DESTINOS.push({n:"Zadar",c:"Croacia",fl:"🇭🇷",key:"zadar"});
if(!DESTINOS.some(d=>d.n==="Rovinj"))DESTINOS.push({n:"Rovinj",c:"Croacia",fl:"🇭🇷",key:"rovinj"});
Object.assign(TRANSIT,{
  larnaca:"El centro y el paseo se hacen andando; al Lago Salado, a Mackenzie y al acueducto, bus o taxi. A Lefkara, coche.",
  zadar:"La península del casco antiguo se hace andando. A Plitvice, bus o coche.",
  rovinj:"La ciudad vieja es peatonal; al Cabo de Oro, paseo junto al mar o bici. Al fiordo de Lim, coche o excursión en barco.",
});
DURX.push([/excursi[oó]n a lefkara/i,300],[/excursi[oó]n a los lagos de plitvice desde zadar/i,600],[/excursi[oó]n al fiordo de lim/i,300]);
Object.assign(INFO_MAS.best,{larnaca:["Abr – Jun · Sep – Nov","22° – 31°"],zadar:["May – Jun · Sep","22° – 28°"],rovinj:["May – Jun · Sep","21° – 27°"]});
Object.assign(INFO_MAS.cur,{larnaca:"Euro (€)",zadar:"Euro (€)",rovinj:"Euro (€)"});
Object.assign(GUIDE_REV,{larnaca:"nov. 2026",zadar:"nov. 2026",rovinj:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: mesa y noche en Lárnaca, Zadar y Rovinj — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.larnaca.push(
  {cat:"cena",nm:"Zenon Tavern",m:["gastro"],d:"Taberna de siempre a un paseo del centro, de las que hacen meze completo de carne o de pescado; ve con hambre.",q:"Zenon Tavern Larnaca"},
  {cat:"cena",nm:"To Arxontikon (Finikoudes)",m:["gastro", "romantico"],d:"Cocina griega en una casa antigua frente al paseo de las palmeras; buena para cenar con el mar delante.",q:"Arxontikon Larnaca"},
  {cat:"comida",nm:"Sawa (Lárnaca)",m:["gastro"],d:"Meze libanés y egipcio: hummus, falafel y parrilla, para cambiar de la taberna chipriota.",q:"Sawa Larnaca Lebanese"}
);
DB.zadar.push(
  {cat:"comida",nm:"Konoba Dalmatina (Zadar)",m:["gastro"],d:"Taberna dálmata pequeña en la calle Kovačka; suele haber cola: ve pronto o pide mesa fuera.",q:"Konoba Dalmatina Zadar"},
  {cat:"comida",nm:"Pet Bunara",m:["gastro"],d:"Cocina dálmata de «slow food» junto a la plaza de los Cinco Pozos, con más de 40 años en la ciudad.",q:"Pet Bunara Zadar"},
  {cat:"cena",nm:"Foša",m:["gastro", "romantico"],lux:true,d:"Pescado y marisco en una terraza junto a la puerta del puerto pequeño (Foša), recomendado por la Guía Michelin.",q:"Fosa restaurant Zadar"},
  {cat:"cena",nm:"Kaštel (Hotel Bastion)",m:["gastro", "romantico"],lux:true,d:"Pescado dálmata y menú degustación en los baluartes medievales del Hotel Bastion; recomendado por la Guía Michelin. Reserva.",q:"Hotel Bastion Zadar"},
  {cat:"cena",nm:"Konoba Martinac",m:["gastro"],d:"Taberna sencilla de la ciudad vieja con pescado a la parrilla y vino de la zona en mesas compartidas.",q:"Konoba Martinac Zadar"}
);
DB.rovinj.push(
  {cat:"comida",nm:"Veli Jože",m:["gastro"],d:"Konoba istriana de toda la vida en el puerto, llena de trastos antiguos: pasta istriana, trufa y pescado.",q:"Veli Joze Rovinj"},
  {cat:"cena",nm:"Puntulina",m:["gastro", "romantico"],lux:true,d:"Pescado y carne en terrazas sobre las rocas de la ciudad vieja, con carta larga de vinos de Istria. Reserva para la puesta de sol.",q:"Puntulina Rovinj"},
  {cat:"cena",nm:"Giannino (Rovinj)",m:["gastro"],d:"Restaurante de pescado de los de siempre en una callejuela de la ciudad vieja.",q:"Giannino Rovinj"},
  {cat:"copas",nm:"Mediterraneo Cocktail Bar",m:["fiesta", "romantico"],d:"Cojines sobre las rocas de la ciudad vieja, al borde del agua: el sitio para la copa del atardecer.",q:"Mediterraneo bar Rovinj"},
  {cat:"desayuno",nm:"Augusto Coffee Shop",m:["gastro"],d:"Café de especialidad para empezar el día en la ciudad vieja.",q:"Augusto coffee Rovinj"},
  {cat:"atardecer",nm:"Rocas de la calle Svetog Križa",m:["romantico", "foto"],kind:"mirador",d:"La orilla rocosa del lado oeste de la ciudad vieja, bajo Santa Eufemia: aquí se ve el sol caer en el mar.",q:"Rovinj sunset old town rocks"}
);
Object.assign(COORDS,{"Zenon Tavern":[34.91148,33.62046],"To Arxontikon (Finikoudes)":[34.91386,33.63753],"Sawa (Lárnaca)":[34.92265,33.63638],"Konoba Dalmatina (Zadar)":[44.11275,15.22665],"Pet Bunara":[44.11303,15.22919],"Foša":[44.1113,15.22801],"Kaštel (Hotel Bastion)":[44.11795,15.22355],"Konoba Martinac":[44.11706,15.22294],"Veli Jože":[45.08166,13.63253],"Puntulina":[45.08226,13.6303],"Giannino (Rovinj)":[45.08362,13.63495],"Mediterraneo Cocktail Bar":[45.08182,13.63122],"Augusto Coffee Shop":[45.08101,13.63746],"Rocas de la calle Svetog Križa":[45.08189,13.63123]});
BOOK.push([/^kaštel \(hotel bastion\)$/i,"unos días antes","menú degustación"],[/^puntulina$/i,"un día antes en verano","pide mesa en la terraza para el atardecer"]);

/* ============ GUÍAS HECHAS A MANO: Pula, Bled y Český Krumlov — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.pula=[
  {cat:"sight",nm:"Anfiteatro de Pula",m:["cultural", "foto"],kind:"ruinas",d:"La Arena, uno de los anfiteatros romanos mejor conservados, con su anillo exterior completo y las galerías subterráneas. En invierno, de 9 a 17 (la taquilla cierra una hora antes); en verano, más tarde.",q:"Pula Arena amphitheatre"},
  {cat:"sight",nm:"Foro y Templo de Augusto",m:["cultural", "foto"],kind:"plaza",d:"La plaza del foro romano, todavía la plaza mayor, con el templo de Augusto casi entero y el ayuntamiento.",q:"Temple of Augustus Pula"},
  {cat:"sight",nm:"Arco de los Sergios",m:["foto"],kind:"monumento",d:"El arco triunfal romano del siglo I a. C. que da paso a la calle peatonal del centro.",q:"Arch of the Sergii Pula"},
  {cat:"sight",nm:"Castillo de Pula (Kaštel)",m:["foto", "cultural"],kind:"mirador",d:"La fortaleza veneciana en estrella sobre la colina del centro, con el museo de historia de Istria y vistas del puerto.",q:"Kastel Pula fortress"},
  {cat:"sight",nm:"Excursión al cabo Kamenjak",m:["relax", "aventura", "foto"],d:"El parque natural de la punta sur de Istria, con calas de roca, acantilados y agua transparente, a 20 minutos.",q:"Kamenjak cape"},
  {cat:"sight",nm:"Excursión al parque nacional de Brijuni",m:["relax", "foto", "cultural"],d:"Las islas de la residencia de Tito, con ruinas romanas y safari, en barco desde Fažana. Confirma horarios en su web.",q:"Brijuni islands"},
  {cat:"comida",nm:"Bistro Alighieri",m:["gastro"],d:"Bistró en el corazón de la ciudad vieja, a unos pasos del anfiteatro.",q:"Bistro Alighieri Pula"},
  {cat:"cena",nm:"Farabuto",m:["gastro", "romantico"],lux:true,d:"Pescado y cocina de mercado lejos del centro, en el barrio de Veruda; la gente de Pula lo pone el primero. Reserva.",q:"Farabuto Pula"},
  {cat:"cena",nm:"Konoba Boccaporta",m:["gastro"],d:"Konoba tradicional al sureste del centro, llena de gente de aquí; merece el taxi.",q:"Konoba Boccaporta Pula"},
  {cat:"cena",nm:"Trattoria Vodnjanka",m:["gastro"],d:"Trattoria pequeña y sin pretensiones de cocina istriana casera.",q:"Vodnjanka Pula"},
  {cat:"copas",nm:"Old City Bar (Pula)",m:["fiesta"],d:"Bar del centro con mucha variedad de bebidas y fútbol sin sonido en la tele.",q:"Old City Bar Pula"}
];
DB.bled=[
  {cat:"sight",nm:"Castillo de Bled",m:["foto", "cultural"],kind:"palacio",d:"El castillo sobre el acantilado del lago, con museo, imprenta y vistas a la isla y los Alpes Julianos. Todos los días: de noviembre a marzo, de 8 a 18; el resto del año, hasta las 20.",q:"Bled Castle"},
  {cat:"sight",nm:"Isla de Bled en pletna",m:["romantico", "foto"],kind:"crucero",d:"La barca de madera de remo hasta la isla de la iglesia de la Asunción, con 99 escalones y la campana de los deseos. Todos los días; de noviembre a marzo, de 10 a 15.",q:"Bled Island pletna"},
  {cat:"sight",nm:"Paseo alrededor del lago de Bled",m:["relax", "romantico"],kind:"parque",d:"El camino llano de unos 6 kilómetros alrededor del lago, con la isla siempre a la vista.",q:"Lake Bled path"},
  {cat:"sight",nm:"Garganta de Vintgar",m:["aventura", "foto"],kind:"parque",d:"Pasarelas de madera sobre el río Radovna entre paredes de roca y rápidos, a 4 km. Solo de abril a octubre; compra el pase online (las plazas son limitadas).",q:"Vintgar Gorge"},
  {cat:"sight",nm:"Mirador de Ojstrica",m:["foto", "aventura"],kind:"mirador",d:"La subida corta y empinada por el bosque al mirador de la postal del lago con la isla y el castillo.",q:"Ojstrica viewpoint Bled"},
  {cat:"sight",nm:"Excursión al lago Bohinj",m:["relax", "foto", "aventura"],d:"El lago grande y salvaje del parque nacional del Triglav, con la cascada Savica, a media hora.",q:"Lake Bohinj"},
  {cat:"desayuno",nm:"Kavarna Park (Bled)",m:["gastro", "relax"],d:"El café del paseo del lago donde nació la kremšnita, la tarta de crema de Bled, en 1953.",q:"Kavarna Park Bled kremsnita"},
  {cat:"comida",nm:"Market by the Lake",m:["gastro", "relax"],d:"Bocadillos, ensaladas y tartas junto al lago, para comer sin complicarse.",q:"Market by the Lake Bled"},
  {cat:"comida",nm:"Old Cellar Bled",m:["gastro"],d:"Cocina eslovena en un sótano de piedra; recomendado por la Guía Michelin 2026.",q:"Old Cellar Bled"},
  {cat:"cena",nm:"Restavracija 1906",m:["gastro", "romantico"],lux:true,d:"Menú degustación con producto de Gorenjska y vistas al lago; recomendado por la Guía Michelin 2026. Reserva.",q:"Restavracija 1906 Bled"},
  {cat:"cena",nm:"Julijana (Grand Hotel Toplice)",m:["gastro", "romantico"],lux:true,d:"El restaurante del Grand Hotel Toplice, de alta cocina eslovena; recomendado por la Guía Michelin 2026. Reserva.",q:"Grand Hotel Toplice Bled"}
];
DB.ceskykrumlov=[
  {cat:"sight",nm:"Castillo de Český Krumlov",m:["cultural", "foto"],kind:"palacio",d:"El segundo castillo más grande de Chequia, con patios pintados, el foso de los osos y el teatro barroco. Las salas, solo con visita guiada de abril a octubre, cerradas los lunes.",q:"Cesky Krumlov Castle"},
  {cat:"sight",nm:"Torre del castillo de Český Krumlov",m:["foto"],kind:"mirador",d:"La torre pintada del castillo, con la mejor vista de la ciudad en el meandro del Moldava. En invierno, de martes a domingo de 9 a 15:30; entrada aparte.",q:"Cesky Krumlov castle tower view"},
  {cat:"sight",nm:"Puente de Capa",m:["foto"],kind:"puente",d:"El puente cubierto de tres pisos que une el castillo con los jardines sobre el barranco.",q:"Plášťový most Cesky Krumlov"},
  {cat:"sight",nm:"Plaza Svornosti",m:["foto"],kind:"plaza",d:"La plaza mayor del casco antiguo, Patrimonio de la Humanidad, con la columna de la peste.",q:"Náměstí Svornosti Cesky Krumlov"},
  {cat:"sight",nm:"Iglesia de San Vito (Český Krumlov)",m:["cultural"],kind:"iglesia",d:"La iglesia gótica de torre afilada que domina el casco antiguo junto al castillo.",q:"St Vitus Church Cesky Krumlov"},
  {cat:"sight",nm:"Egon Schiele Art Centrum",m:["cultural"],kind:"museo",d:"El centro de arte dedicado al pintor, que vivió aquí, en una antigua fábrica de cerveza. Confirma el horario.",q:"Egon Schiele Art Centrum"},
  {cat:"atardecer",nm:"Jardín del Seminario",m:["romantico", "foto"],kind:"mirador",d:"El jardín en la ladera frente al castillo, con la vista de los tejados rojos y la torre.",q:"Seminární zahrada Cesky Krumlov view"},
  {cat:"comida",nm:"Hospoda Na Louži",m:["gastro"],d:"La taberna checa de siempre, con paredes de madera llenas de trastos: trucha y tortitas de patata. Llena a mediodía.",q:"Hospoda Na Louzi Cesky Krumlov"},
  {cat:"cena",nm:"Papa's Living Restaurant",m:["gastro"],d:"Cocina internacional en la orilla del Moldava, de los mejor valorados del pueblo. Reserva para cenar.",q:"Papas Living Restaurant Cesky Krumlov"},
  {cat:"cena",nm:"Restaurace Švejk (Český Krumlov)",m:["gastro", "fiesta"],d:"Cocina checa contundente (codillo, goulash) y cerveza de barril; tiene zona de pub.",q:"Svejk restaurant Cesky Krumlov"},
  {cat:"copas",nm:"Apotheka (Český Krumlov)",m:["fiesta", "romantico"],d:"Bar de cócteles en una antigua botica del casco histórico, para la copa después de cenar.",q:"Apotheka bar Cesky Krumlov"},
  {cat:"desayuno",nm:"Ideál Coffee Roastery",m:["gastro"],d:"Tostador de café de especialidad en el casco antiguo, para el primer café.",q:"Ideal coffee Cesky Krumlov"}
];
Object.assign(COORDS,{"Anfiteatro de Pula":[44.8732,13.85012],"Foro y Templo de Augusto":[44.87018,13.84184],"Arco de los Sergios":[44.86824,13.84701],"Castillo de Pula (Kaštel)":[44.87048,13.84562],"Excursión al cabo Kamenjak":[44.76789,13.92371],"Excursión al parque nacional de Brijuni":[44.92733,13.80508],"Bistro Alighieri":[44.8676,13.84482],"Farabuto":[44.85568,13.83457],"Konoba Boccaporta":[44.85148,13.86033],"Trattoria Vodnjanka":[44.86167,13.8465],"Old City Bar (Pula)":[44.86817,13.84471],"Castillo de Bled":[46.3697,14.10052],"Isla de Bled en pletna":[46.36229,14.09005],"Paseo alrededor del lago de Bled":[46.36391,14.09381],"Garganta de Vintgar":[46.39862,14.09275],"Mirador de Ojstrica":[46.35963,14.07846],"Excursión al lago Bohinj":[46.28227,13.86453],"Kavarna Park (Bled)":[46.36759,14.10862],"Market by the Lake":[46.36804,14.10935],"Old Cellar Bled":[46.36653,14.108],"Restavracija 1906":[46.3697,14.08382],"Julijana (Grand Hotel Toplice)":[46.36567,14.10738],"Castillo de Český Krumlov":[48.81262,14.31634],"Torre del castillo de Český Krumlov":[48.81232,14.31592],"Puente de Capa":[48.81262,14.31297],"Plaza Svornosti":[48.8106,14.315],"Iglesia de San Vito (Český Krumlov)":[48.81016,14.31614],"Egon Schiele Art Centrum":[48.81057,14.31342],"Jardín del Seminario":[48.81062,14.31728],"Hospoda Na Louži":[48.8102,14.31407],"Papa's Living Restaurant":[48.81174,14.31682],"Restaurace Švejk (Český Krumlov)":[48.81211,14.31664],"Apotheka (Český Krumlov)":[48.81263,14.3176],"Ideál Coffee Roastery":[48.80827,14.31692]});
Object.assign(KEYCC,{pula:"HR",bled:"SI",ceskykrumlov:"CZ"});
Object.assign(FARES,{pula:"bus Pulapromet",bled:"el pueblo se hace andando; bus a Bohinj",ceskykrumlov:"el centro se hace andando"});
Object.assign(CURR,{pula:{eur:1,mult:.85},bled:{eur:1,mult:.95},ceskykrumlov:{sym:"Kč",rate:25,step:10,mult:.75}});
Object.assign(ALIAS,{pula:"pula","pula croacia":"pula",pola:"pula",bled:"bled","lago de bled":"bled","bled eslovenia":"bled",ceskykrumlov:"ceskykrumlov","cesky krumlov":"ceskykrumlov",krumlov:"ceskykrumlov"});
Object.assign(AUXQ,{pula:"Pula",bled:"Bled",ceskykrumlov:"Český Krumlov"});
if(!DESTINOS.some(d=>d.n==="Pula"))DESTINOS.push({n:"Pula",c:"Croacia",fl:"🇭🇷",key:"pula"});
if(!DESTINOS.some(d=>d.n==="Bled"))DESTINOS.push({n:"Bled",c:"Eslovenia",fl:"🇸🇮",key:"bled"});
if(!DESTINOS.some(d=>d.n==="Český Krumlov"))DESTINOS.push({n:"Český Krumlov",c:"Chequia",fl:"🇨🇿",key:"ceskykrumlov"});
Object.assign(TRANSIT,{
  pula:"El centro se hace andando. Al cabo Kamenjak, coche o bici; a Brijuni, bus a Fažana y barco.",
  bled:"Todo se hace andando alrededor del lago. A Vintgar, lanzadera o bus en temporada; a Bohinj, bus.",
  ceskykrumlov:"El casco antiguo es peatonal y se recorre andando; se llega en bus o tren desde Praga o České Budějovice.",
});
CLOSED.push([/^castillo de [cč]esk[yý] krumlov$/i,1,"los lunes"],[/^torre del castillo de [cč]esk[yý] krumlov$/i,1,"los lunes (en invierno)"]);
HOURS.unshift([/^anfiteatro de pula$/i,"09:00","17:00","17:00"],[/^castillo de bled$/i,"08:00","20:00","18:00"],[/^isla de bled en pletna$/i,"10:00","18:00","15:00"],[/^torre del castillo de [cč]esk[yý] krumlov$/i,"09:00","15:30","15:30"],[/^castillo de [cč]esk[yý] krumlov$/i,"09:00","16:00","16:00"]);
SEASON.push([/^garganta de vintgar$/i,[4,5,6,7,8,9,10],"de abril a octubre"],[/^castillo de [cč]esk[yý] krumlov$/i,[4,5,6,7,8,9,10],"de abril a octubre (las salas)"]);
BOOK.push([/^garganta de vintgar$/i,"unos días","Las plazas son limitadas: compra el pase online."]);
DURX.push([/excursi[oó]n al cabo kamenjak/i,300],[/excursi[oó]n al parque nacional de brijuni/i,420],[/excursi[oó]n al lago bohinj/i,360],[/^garganta de vintgar$/i,180],[/^paseo alrededor del lago de bled$/i,120]);
Object.assign(INFO_MAS.best,{pula:["May – Jun · Sep","22° – 28°"],bled:["May – Sep","19° – 25°"],ceskykrumlov:["May – Sep","18° – 24°"]});
Object.assign(INFO_MAS.cur,{pula:"Euro (€)",bled:"Euro (€)",ceskykrumlov:"Corona checa (Kč)"});
BOOK.push([/^farabuto$/i,"unos días antes en verano",""],[/^restavracija 1906$/i,"unos días antes","menú degustación"],[/^julijana \(grand hotel toplice\)$/i,"unos días antes",""]);
Object.assign(GUIDE_REV,{pula:"nov. 2026",bled:"nov. 2026",ceskykrumlov:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Brno, Karlovy Vary y Breslavia — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.brno=[
  {cat:"sight",nm:"Villa Tugendhat",m:["cultural", "foto"],kind:"museo",d:"La casa de Mies van der Rohe de 1930, Patrimonio de la Humanidad. El interior, solo con visita y entrada comprada antes (se agotan pronto); el jardín, libre. Cerrada los lunes.",q:"Villa Tugendhat Brno"},
  {cat:"sight",nm:"Castillo de Špilberk",m:["cultural", "foto"],kind:"monumento",d:"La fortaleza sobre la colina, antigua cárcel de los Habsburgo, con las casamatas y vistas de la ciudad. Confirma el horario de las casamatas.",q:"Špilberk Castle Brno"},
  {cat:"sight",nm:"Catedral de San Pedro y San Pablo (Brno)",m:["cultural", "foto"],kind:"iglesia",d:"La catedral neogótica de dos agujas en la colina de Petrov, que da las doce a las once.",q:"Petrov Cathedral Brno"},
  {cat:"sight",nm:"Plaza de la Libertad (Brno)",m:["foto"],kind:"plaza",d:"La plaza principal, con el reloj negro en forma de bala que suelta una canica cada día a las once.",q:"Náměstí Svobody Brno"},
  {cat:"sight",nm:"Antiguo Ayuntamiento de Brno",m:["cultural", "foto"],kind:"monumento",d:"El ayuntamiento gótico con el «dragón» (un cocodrilo disecado) colgado en el pasaje y una torre mirador.",q:"Old Town Hall Brno dragon"},
  {cat:"sight",nm:"Mercado de la Col (Zelný trh)",m:["gastro", "foto"],kind:"mercado",d:"La plaza del mercado de frutas y verduras desde la Edad Media, con la fuente barroca del Parnaso.",q:"Zelný trh Brno"},
  {cat:"sight",nm:"Excursión a Lednice y Valtice",m:["cultural", "foto", "relax"],d:"Los palacios y el gran parque paisajista de Lednice-Valtice, Patrimonio de la Humanidad, a una hora. El parque se recorre todo el año; las visitas de los palacios, confírmalas.",q:"Lednice Castle"},
  {cat:"desayuno",nm:"Café Podnebí",m:["gastro", "relax"],d:"Café de estudiantes bajo el castillo de Špilberk, con jardín y desayunos sanos.",q:"Cafe Podnebi Brno"},
  {cat:"desayuno",nm:"Industra Coffee",m:["gastro"],d:"Tostador de café de especialidad en una nave industrial; de los cafés con más fama de Brno.",q:"Industra Coffee Brno"},
  {cat:"comida",nm:"Atelier Bar & Bistro",m:["gastro"],d:"Cocina checa puesta al día, recomendada por el centro de expatriados de Brno.",q:"Atelier Bistro Brno"},
  {cat:"cena",nm:"Pavillon Steak House",m:["gastro"],d:"Carne a la parrilla en un pabellón; ganador de su categoría en Gourmet Brno 2025.",q:"Pavillon Brno"},
  {cat:"copas",nm:"Bar, který neexistuje",m:["fiesta"],d:"El «bar que no existe», el bar de cócteles más conocido de la ciudad; se llena, reserva.",q:"Bar ktery neexistuje Brno"},
  {cat:"copas",nm:"Super Panda Circus",m:["fiesta"],d:"Bar de cócteles sin carta, inspirado en Tokio: el camarero te pone un juego para decidir qué bebes.",q:"Super Panda Circus Brno"},
  {cat:"comida",nm:"4pokoje",m:["gastro", "fiesta"],d:"Café-bar de cuatro salas abierto hasta tarde, que también da desayunos (huevos benedict con champán).",q:"4pokoje Brno"}
];
DB.karlovyvary=[
  {cat:"sight",nm:"Columnata del Molino",m:["foto", "relax"],kind:"monumento",d:"La gran columnata neorrenacentista sobre el río Teplá, con cinco fuentes de agua termal que se bebe en la taza de porcelana típica.",q:"Mill Colonnade Karlovy Vary"},
  {cat:"sight",nm:"Columnata del Vřídlo",m:["foto"],kind:"termas",d:"El pabellón del géiser termal de la ciudad, que brota a 72 grados. Parte del recinto tiene el acceso limitado: confirma el horario.",q:"Vřídlo Hot Spring Colonnade"},
  {cat:"sight",nm:"Museo y fábrica de cristal Moser",m:["cultural", "compras"],kind:"museo",d:"El museo del cristal de Bohemia de la casa Moser y la visita a los hornos (con reserva). De lunes a sábado, de 9 a 16; los domingos, cerrado.",q:"Moser glass Karlovy Vary"},
  {cat:"sight",nm:"Mirador Diana",m:["foto", "aventura"],kind:"mirador",d:"La torre mirador sobre el bosque, a la que sube un funicular desde el centro.",q:"Diana lookout tower Karlovy Vary"},
  {cat:"sight",nm:"Grandhotel Pupp",m:["foto", "romantico"],kind:"monumento",d:"El gran hotel de la belle époque al final del paseo del río, sede del festival de cine.",q:"Grandhotel Pupp Karlovy Vary"},
  {cat:"sight",nm:"Iglesia de Santa María Magdalena (Karlovy Vary)",m:["cultural"],kind:"iglesia",d:"La iglesia barroca de Dientzenhofer sobre el Vřídlo.",q:"Church of St Mary Magdalene Karlovy Vary"},
  {cat:"sight",nm:"Excursión al castillo de Loket",m:["foto", "cultural"],d:"El castillo gótico sobre un meandro del río Ohře, con el pueblo a sus pies, a 20 minutos. Confirma el horario.",q:"Loket Castle"},
  {cat:"desayuno",nm:"Freedom Café (Karlovy Vary)",m:["gastro"],d:"Desayunos completos de tortitas, huevos y beicon.",q:"Freedom Cafe Karlovy Vary"},
  {cat:"desayuno",nm:"Café Elefant",m:["gastro", "relax"],d:"Café clásico del paseo del balneario con pastelería francesa y terraza en el piso de arriba.",q:"Cafe Elefant Karlovy Vary"},
  {cat:"comida",nm:"Café Pupp",m:["gastro", "romantico"],d:"La cafetería del Grandhotel Pupp, de techos altos y aire de balneario imperial.",q:"Cafe Pupp Karlovy Vary"},
  {cat:"cena",nm:"Charleston (Karlovy Vary)",m:["gastro"],d:"Restaurante de cocina checa e internacional que sale en todas las listas de la ciudad.",q:"Charleston restaurant Karlovy Vary"},
  {cat:"cena",nm:"Embassy (Karlovy Vary)",m:["gastro", "romantico"],d:"Restaurante de cocina checa con toque francés en una casa antigua junto al río Teplá.",q:"Embassy restaurant Karlovy Vary"}
];
DB.breslavia=[
  {cat:"sight",nm:"Rynek de Breslavia",m:["foto", "fiesta"],kind:"plaza",d:"La gran plaza del mercado, con el ayuntamiento gótico y casas de colores, llena de terrazas.",q:"Wrocław Rynek town hall"},
  {cat:"sight",nm:"Ostrów Tumski",m:["romantico", "foto", "cultural"],kind:"barrio",d:"La isla de la catedral, el barrio más antiguo, con calles empedradas y faroles de gas; se cruza por el puente Tumski.",q:"Ostrów Tumski Wrocław"},
  {cat:"sight",nm:"Panorama de Racławice",m:["cultural"],kind:"museo",d:"El cuadro circular de 114 metros de una batalla de 1794, en su rotonda. En invierno, cerrada los lunes; de martes a domingo, desde las 9:30. Pases cada media hora.",q:"Racławice Panorama"},
  {cat:"sight",nm:"Hala Stulecia",m:["foto", "cultural"],kind:"monumento",d:"El gran pabellón de hormigón de 1913, Patrimonio de la Humanidad, con la pérgola y la fuente musical delante.",q:"Centennial Hall Wrocław"},
  {cat:"sight",nm:"Ruta de los enanos de Breslavia",m:["foto", "relax"],kind:"barrio",d:"Cientos de enanitos de bronce escondidos por las calles del centro, desde el primero, junto a la calle Świdnicka.",q:"Wrocław dwarfs krasnale"},
  {cat:"sight",nm:"Zoo de Breslavia y Afrykarium",m:["aventura", "relax"],kind:"zoo",d:"El zoo más antiguo de Polonia, con el Afrykarium, un gran acuario dedicado a África. En invierno, de 9 a 16.",q:"Afrykarium Wrocław"},
  {cat:"sight",nm:"Isla de Słodowa",m:["relax", "fiesta"],kind:"parque",d:"La isla del Oder en el centro, con césped y ambiente de picnic en verano.",q:"Wyspa Słodowa Wrocław"},
  {cat:"comida",nm:"Pierogarnia Rynek 26",m:["gastro"],d:"Pierogi de todo tipo en una casa del siglo XIV de la plaza del Mercado.",q:"Pierogarnia Rynek 26 Wroclaw"},
  {cat:"comida",nm:"Pierogarnia Stary Młyn",m:["gastro"],d:"Pierogi hechos a mano, para probar los de carne, de requesón o de temporada.",q:"Pierogarnia Stary Mlyn Wroclaw"},
  {cat:"cena",nm:"Lwia Brama",m:["gastro", "romantico"],d:"Cocina polaca cuidada (pierogi de ciervo, pato) en la isla de la catedral; en la Guía Michelin.",q:"Lwia Brama Wroclaw"},
  {cat:"cena",nm:"Między Mostami",m:["gastro", "romantico"],lux:true,d:"Cocina polaca moderna entre los puentes del Óder; recomendado por la Guía Michelin 2025.",q:"Miedzy Mostami Wroclaw"},
  {cat:"cena",nm:"Restauracja Konspira",m:["gastro"],d:"Restaurante temático de la resistencia de los años 80, con pierogi con salsa de setas muy celebrados.",q:"Konspira Wroclaw"},
  {cat:"desayuno",nm:"Gniazdo (Breslavia)",m:["gastro"],d:"De los sitios de desayuno más recomendados: huevos revueltos, tostadas con aguacate.",q:"Gniazdo Wroclaw breakfast"},
  {cat:"copas",nm:"Pod Papugami",m:["fiesta"],d:"Restaurante y bar de cócteles junto a la plaza del Mercado.",q:"Pod Papugami Wroclaw"},
  {cat:"copas",nm:"Vertigo Jazz Club",m:["fiesta", "romantico"],d:"Club de jazz con conciertos y cócteles en el centro.",q:"Vertigo Jazz Club Wroclaw"}
];
Object.assign(COORDS,{"Villa Tugendhat":[49.20717,16.61606],"Castillo de Špilberk":[49.1945,16.59935],"Catedral de San Pedro y San Pablo (Brno)":[49.19101,16.60747],"Plaza de la Libertad (Brno)":[49.19473,16.60843],"Antiguo Ayuntamiento de Brno":[49.19301,16.60807],"Mercado de la Col (Zelný trh)":[49.19231,16.60895],"Excursión a Lednice y Valtice":[48.8016,16.80537],"Café Podnebí":[49.1959,16.60199],"Industra Coffee":[49.20823,16.63382],"Atelier Bar & Bistro":[49.19524,16.60904],"Pavillon Steak House":[49.19753,16.61347],"Bar, který neexistuje":[49.19588,16.60973],"Super Panda Circus":[49.19266,16.60519],"4pokoje":[49.19574,16.61175],"Columnata del Molino":[50.22529,12.88179],"Columnata del Vřídlo":[50.22273,12.88344],"Museo y fábrica de cristal Moser":[50.22817,12.83756],"Mirador Diana":[50.21898,12.87226],"Grandhotel Pupp":[50.21915,12.87878],"Iglesia de Santa María Magdalena (Karlovy Vary)":[50.2227,12.88444],"Excursión al castillo de Loket":[50.18719,12.75466],"Freedom Café (Karlovy Vary)":[50.23033,12.87022],"Café Elefant":[50.22168,12.88111],"Café Pupp":[50.21915,12.87878],"Charleston (Karlovy Vary)":[50.23013,12.87036],"Embassy (Karlovy Vary)":[50.22036,12.87993],"Rynek de Breslavia":[51.11005,17.03068],"Ostrów Tumski":[51.11501,17.04649],"Panorama de Racławice":[51.11025,17.04461],"Hala Stulecia":[51.10689,17.07732],"Ruta de los enanos de Breslavia":[51.10836,17.03269],"Zoo de Breslavia y Afrykarium":[51.10425,17.07485],"Isla de Słodowa":[51.11607,17.03735],"Pierogarnia Rynek 26":[51.10904,17.03248],"Pierogarnia Stary Młyn":[51.10918,17.03309],"Lwia Brama":[51.11426,17.04417],"Między Mostami":[51.11479,17.0311],"Restauracja Konspira":[51.10926,17.0283],"Gniazdo (Breslavia)":[51.10541,17.0315],"Pod Papugami":[51.11006,17.03132],"Vertigo Jazz Club":[51.10836,17.03541]});
Object.assign(KEYCC,{brno:"CZ",karlovyvary:"CZ",breslavia:"PL"});
Object.assign(FARES,{brno:"tranvía DPMB",karlovyvary:"el centro se hace andando; bus urbano",breslavia:"tranvía y bus MPK"});
Object.assign(CURR,{brno:{sym:"Kč",rate:25,step:10,mult:.7},karlovyvary:{sym:"Kč",rate:25,step:10,mult:.8},breslavia:{sym:"zł",rate:4.3,step:5,mult:.65}});
Object.assign(ALIAS,{brno:"brno","brno chequia":"brno",karlovyvary:"karlovyvary","karlovy vary":"karlovyvary",carlsbad:"karlovyvary",karlsbad:"karlovyvary",breslavia:"breslavia",wroclaw:"breslavia",breslau:"breslavia"});
Object.assign(AUXQ,{brno:"Brno",karlovyvary:"Karlovy Vary",breslavia:"Wrocław"});
if(!DESTINOS.some(d=>d.n==="Brno"))DESTINOS.push({n:"Brno",c:"Chequia",fl:"🇨🇿",key:"brno"});
if(!DESTINOS.some(d=>d.n==="Karlovy Vary"))DESTINOS.push({n:"Karlovy Vary",c:"Chequia",fl:"🇨🇿",key:"karlovyvary"});
if(!DESTINOS.some(d=>d.n==="Breslavia"))DESTINOS.push({n:"Breslavia",c:"Polonia",fl:"🇵🇱",key:"breslavia"});
Object.assign(TRANSIT,{
  brno:"El centro se hace andando; a la villa Tugendhat, tranvía y un paseo cuesta arriba. A Lednice, bus o tren y bus.",
  karlovyvary:"Todo se hace andando por el paseo del río; al mirador Diana, funicular. A Loket, bus o tren.",
  breslavia:"El centro y Ostrów Tumski se hacen andando; a la Hala Stulecia y al zoo, tranvía.",
});
CLOSED.push([/^villa tugendhat$/i,1,"los lunes"],[/^museo y f[aá]brica de cristal moser$/i,0,"los domingos"],[/^panorama de rac[lł]awice$/i,1,"los lunes (en invierno)"]);
HOURS.unshift([/^villa tugendhat$/i,"10:00","18:00","17:00"],[/^museo y f[aá]brica de cristal moser$/i,"09:00","16:00","16:00"],[/^panorama de rac[lł]awice$/i,"09:30","19:00","16:00"],[/^zoo de breslavia/i,"09:00","18:00","16:00"]);
BOOK.push([/^villa tugendhat$/i,"semanas","Las entradas del interior se agotan el mismo día que salen a la venta en su web."],[/^museo y f[aá]brica de cristal moser$/i,"unos días","La visita a la fábrica, con reserva."]);
DURX.push([/excursi[oó]n a lednice/i,420],[/excursi[oó]n al castillo de loket/i,240]);
Object.assign(INFO_MAS.best,{brno:["May – Sep","19° – 25°"],karlovyvary:["May – Sep","17° – 23°"],breslavia:["May – Sep","19° – 24°"]});
Object.assign(INFO_MAS.cur,{brno:"Corona checa (Kč)",karlovyvary:"Corona checa (Kč)",breslavia:"Esloti (zł)"});
Object.assign(GUIDE_REV,{brno:"nov. 2026",karlovyvary:"nov. 2026",breslavia:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Poznań, Gotemburgo y Malmö — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.poznan=[
  {cat:"sight",nm:"Stary Rynek y Ayuntamiento de Poznań",m:["foto", "fiesta"],kind:"plaza",d:"La plaza del mercado de casas de colores y el ayuntamiento renacentista, en cuya torre dos cabritos mecánicos se topan cada día a las 12.",q:"Poznań town hall goats"},
  {cat:"sight",nm:"Puerta de Poznań (Brama Poznania)",m:["cultural"],kind:"museo",d:"El centro interactivo sobre el nacimiento de Polonia, frente a la isla de la catedral. Cerrado los lunes; de martes a viernes de 9 a 18, fines de semana de 10 a 19.",q:"Brama Poznania ICHOT"},
  {cat:"sight",nm:"Catedral de Poznań",m:["cultural"],kind:"iglesia",d:"La catedral de Ostrów Tumski, en la isla donde empezó el país, con las tumbas de los primeros reyes.",q:"Poznań Cathedral Ostrów Tumski"},
  {cat:"sight",nm:"Museo del Croissant de San Martín",m:["gastro", "cultural"],kind:"museo",d:"La demostración, con cata, del rogal świętomarciński, el cruasán relleno de semilla de amapola blanca de la ciudad, junto a la plaza. Pases a hora fija: confírmalos.",q:"Rogal świętomarciński Poznań"},
  {cat:"sight",nm:"Iglesia de la Fara (Poznań)",m:["cultural", "foto"],kind:"iglesia",d:"La gran iglesia barroca de San Estanislao, con su órgano histórico.",q:"Fara Poznań"},
  {cat:"sight",nm:"Castillo Imperial de Poznań",m:["foto", "cultural"],kind:"monumento",d:"El castillo neorrománico del káiser Guillermo II, hoy centro cultural.",q:"Zamek Cesarski Poznań"},
  {cat:"sight",nm:"Lago Malta",m:["relax", "aventura"],kind:"parque",d:"El lago con paseo alrededor, pistas de deporte y tren de juguete, al este del centro.",q:"Malta lake Poznań"},
  {cat:"desayuno",nm:"Lavenda (Poznań)",m:["gastro"],d:"De los primeros sitios de desayuno de la ciudad, junto a la plaza del Mercado; abre a las 8 todos los días.",q:"Lavenda Poznan"},
  {cat:"desayuno",nm:"Kaferdm",m:["gastro"],d:"Café de especialidad y bollería de la casa a dos minutos de la plaza, con mesas fuera en verano.",q:"Kaferdm Poznan"},
  {cat:"comida",nm:"Brovaria",m:["gastro", "fiesta"],d:"Cervecería con fábrica propia y restaurante en la misma plaza del Mercado.",q:"Brovaria Poznan"},
  {cat:"cena",nm:"Młyńska 12",m:["gastro", "romantico"],d:"Restaurante recomendado por la Guía Michelin, con café de desayunos y bar de cócteles en la azotea (Twelve).",q:"Mlynska 12 Poznan"},
  {cat:"copas",nm:"Lot Chmiela",m:["fiesta"],d:"Cerveza artesana a un paso de la plaza, con juegos de mesa y patio en verano.",q:"Lot Chmiela Poznan"},
  {cat:"copas",nm:"PRL Pub",m:["fiesta"],d:"Bar en un sótano decorado con objetos de la Polonia comunista.",q:"PRL pub Poznan"}
];
DB.gotemburgo=[
  {cat:"sight",nm:"Navidad en Liseberg",m:["romantico", "fiesta", "gastro"],d:"El parque de atracciones se convierte en mercado de Navidad con millones de luces; en 2026, del 14 de noviembre al 30 de diciembre. En verano abre como parque: confirma fechas.",q:"Liseberg Christmas"},
  {cat:"sight",nm:"Haga",m:["foto", "gastro", "compras"],kind:"barrio",d:"El barrio de casas de madera de Haga Nygata, con cafés y bollos de canela gigantes.",q:"Haga Göteborg"},
  {cat:"sight",nm:"Feskekörka",m:["gastro", "foto"],kind:"mercado",d:"La «iglesia del pescado», el mercado de pescado y marisco en un edificio neogótico junto al canal.",q:"Feskekörka Göteborg"},
  {cat:"sight",nm:"Museo de Arte de Gotemburgo",m:["cultural"],kind:"museo",d:"Arte nórdico de los siglos XIX y XX en lo alto de Götaplatsen, junto a la estatua de Poseidón. Confirma los días de apertura.",q:"Göteborgs konstmuseum Poseidon"},
  {cat:"sight",nm:"Slottsskogen",m:["relax"],kind:"parque",d:"El gran parque de la ciudad, con lagos, focas, pingüinos y alces del pequeño zoo gratuito.",q:"Slottsskogen Göteborg"},
  {cat:"sight",nm:"Skansen Kronan",m:["foto"],kind:"mirador",d:"El fuerte del siglo XVII en la colina sobre Haga, con vistas de la ciudad.",q:"Skansen Kronan Göteborg"},
  {cat:"sight",nm:"Excursión al archipiélago sur de Gotemburgo",m:["relax", "foto", "aventura"],d:"Islas de granito sin coches como Styrsö o Vrångö, en el ferry de línea desde Saltholmen (con el billete de transporte urbano).",q:"Gothenburg southern archipelago Styrsö"},
  {cat:"desayuno",nm:"Café Husaren",m:["gastro", "relax"],d:"La parada de fika de Haga, famosa por sus bollos de canela gigantes; también sándwiches.",q:"Cafe Husaren Haga"},
  {cat:"desayuno",nm:"da Matteo (Magasinsgatan)",m:["gastro"],d:"Café, panadería y tostador en el patio de Magasinsgatan.",q:"da Matteo Magasinsgatan"},
  {cat:"cena",nm:"Fiskekrogen",m:["gastro", "romantico"],lux:true,d:"Pescado y marisco de lujo frente al canal; en la Guía Michelin. Reserva.",q:"Fiskekrogen Gothenburg"},
  {cat:"copas",nm:"Bar Bruno",m:["fiesta"],d:"Bar de cócteles en el centro.",q:"Bar Bruno Gothenburg"},
  {cat:"copas",nm:"Brewers Beer Bar (Magasinsgatan)",m:["fiesta"],d:"Cervezas artesanas suecas en la calle de los bares de moda.",q:"Brewers Beer Bar Magasinsgatan"}
];
DB.malmo=[
  {cat:"sight",nm:"Castillo de Malmöhus",m:["cultural", "foto"],kind:"museo",d:"La fortaleza renacentista con foso, hoy Malmö Museum y museo de arte. De septiembre a mayo, cerrado los lunes (de martes a domingo, de 11 a 17; los jueves, hasta las 19); en verano, todos los días.",q:"Malmöhus Castle"},
  {cat:"sight",nm:"Turning Torso",m:["foto"],kind:"monumento",d:"El rascacielos retorcido de Calatrava, de 190 metros, en el barrio nuevo de Västra Hamnen.",q:"Turning Torso Malmö"},
  {cat:"sight",nm:"Lilla Torg",m:["foto", "fiesta"],kind:"plaza",d:"La plaza pequeña de casas de entramado y terrazas, la más animada del casco viejo.",q:"Lilla Torg Malmö"},
  {cat:"sight",nm:"Parques del castillo de Malmö",m:["relax"],kind:"parque",d:"Kungsparken y Slottsparken, con canales, molino y jardines junto al castillo.",q:"Kungsparken Malmö"},
  {cat:"sight",nm:"Ribersborg y su baño de agua fría",m:["relax", "aventura"],kind:"termas",d:"La playa de la ciudad con el kallbadhus de madera sobre el agua, con saunas y baño en el mar todo el año. Confirma el horario.",q:"Ribersborgs kallbadhus"},
  {cat:"sight",nm:"Excursión a Copenhague desde Malmö",m:["cultural", "foto", "compras"],d:"Al otro lado del puente de Øresund, a 35 minutos en tren.",q:"Øresund Bridge Copenhagen"},
  {cat:"sight",nm:"Excursión a Lund",m:["cultural", "foto"],d:"La ciudad universitaria con la catedral románica y su reloj astronómico, a 10 minutos en tren.",q:"Lund Cathedral"},
  {cat:"desayuno",nm:"Lilla Kafferosteriet",m:["gastro", "relax"],d:"Microtostador en una casa antigua con jardín: el fika de siempre en Malmö.",q:"Lilla Kafferosteriet Malmo"},
  {cat:"desayuno",nm:"Pronto (Lilla Torg)",m:["gastro"],d:"Café de la plaza Lilla Torg famoso por sus tartas de queso.",q:"Pronto Lilla Torg Malmo"},
  {cat:"cena",nm:"Johan P",m:["gastro", "romantico"],d:"Pescado y marisco: salmón ahumado, cigalas, sopa de pescado y mejillones.",q:"Johan P Malmo"},
  {cat:"cena",nm:"La Grappa (Malmö)",m:["gastro"],d:"Clásicos italianos de pasta, pizza y risotto con buen producto.",q:"La Grappa Malmo"},
  {cat:"copas",nm:"Mello Yello",m:["fiesta"],d:"De los bares más conocidos de Lilla Torg, con su terraza amarilla enorme.",q:"Mello Yello Malmo"}
];
Object.assign(COORDS,{"Stary Rynek y Ayuntamiento de Poznań":[52.40829,16.9336],"Puerta de Poznań (Brama Poznania)":[52.4117,16.95168],"Catedral de Poznań":[52.41157,16.94865],"Museo del Croissant de San Martín":[52.40838,16.93501],"Iglesia de la Fara (Poznań)":[52.40625,16.93405],"Castillo Imperial de Poznań":[52.40803,16.91869],"Lago Malta":[52.40387,16.96203],"Lavenda (Poznań)":[52.40747,16.93546],"Kaferdm":[52.40703,16.93811],"Brovaria":[52.40805,16.93244],"Młyńska 12":[52.41084,16.92592],"Lot Chmiela":[52.40949,16.93493],"PRL Pub":[52.40989,16.93507],"Navidad en Liseberg":[57.69452,11.9937],"Haga":[57.69841,11.9579],"Feskekörka":[57.701,11.9578],"Museo de Arte de Gotemburgo":[57.69656,11.98074],"Slottsskogen":[57.68704,11.94194],"Skansen Kronan":[57.69601,11.95534],"Excursión al archipiélago sur de Gotemburgo":[57.6601,11.84301],"Café Husaren":[57.69838,11.95975],"da Matteo (Magasinsgatan)":[57.70318,11.96237],"Fiskekrogen":[57.70553,11.96135],"Bar Bruno":[57.70438,11.96293],"Brewers Beer Bar (Magasinsgatan)":[57.7047,11.96172],"Castillo de Malmöhus":[55.60477,12.9881],"Turning Torso":[55.61333,12.97634],"Lilla Torg":[55.60509,12.99877],"Parques del castillo de Malmö":[55.60368,12.99286],"Ribersborg y su baño de agua fría":[55.60522,12.96572],"Excursión a Copenhague desde Malmö":[55.67276,12.56468],"Excursión a Lund":[55.70406,13.19359],"Lilla Kafferosteriet":[55.60456,13.00289],"Pronto (Lilla Torg)":[55.60534,12.99928],"Johan P":[55.60416,12.99887],"La Grappa (Malmö)":[55.60508,12.99933],"Mello Yello":[55.6055,12.99893]});
Object.assign(KEYCC,{poznan:"PL",gotemburgo:"SE",malmo:"SE"});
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
SEASON.push([/^navidad en liseberg$/i,[11,12],"del 14 de noviembre al 30 de diciembre",[["11-14","12-30"]]]);
DURX.push([/excursi[oó]n al archipi[eé]lago sur de gotemburgo/i,360],[/excursi[oó]n a copenhague desde malm[oö]/i,480],[/excursi[oó]n a lund/i,240],[/^navidad en liseberg$/i,180]);
Object.assign(INFO_MAS.best,{poznan:["May – Sep","19° – 24°"],gotemburgo:["Jun – Ago","18° – 21°"],malmo:["Jun – Ago","19° – 22°"]});
Object.assign(INFO_MAS.cur,{poznan:"Esloti (zł)",gotemburgo:"Corona sueca (kr)",malmo:"Corona sueca (kr)"});
Object.assign(GUIDE_REV,{poznan:"nov. 2026",gotemburgo:"nov. 2026",malmo:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Kiruna y Abisko, Tromsø y Rovaniemi — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.kiruna=[
  {cat:"sight",nm:"Icehotel",m:["romantico", "foto", "aventura"],d:"El hotel de hielo de Jukkasjärvi, que se rehace cada invierno con hielo del río Torne, con visitas de día. En la temporada 2026-27, del 11 de diciembre a abril.",q:"Icehotel Jukkasjärvi"},
  {cat:"sight",nm:"Mina de hierro de LKAB",m:["cultural", "aventura"],kind:"museo",d:"La visita guiada de tres horas a la mina subterránea que obliga a mudar la ciudad, desde el centro de turismo. Todo el año, con reserva.",q:"LKAB Kiruna mine visitor centre"},
  {cat:"sight",nm:"Iglesia de Kiruna",m:["cultural", "foto"],kind:"iglesia",d:"La gran iglesia de madera de 1912, trasladada entera cinco kilómetros en 2025 por la mina. Confirma si ya ha reabierto en su nuevo sitio.",q:"Kiruna kyrka"},
  {cat:"sight",nm:"Excursión a la Aurora Sky Station (Abisko)",m:["romantico", "aventura", "foto"],d:"El telesilla nocturno al monte Nuolja, en uno de los mejores sitios para ver auroras, a hora y media. Visitas de noche del 19 de octubre al 27 de marzo; con mal tiempo, cierra.",q:"Aurora Sky Station Abisko"},
  {cat:"sight",nm:"Excursión al parque nacional de Abisko",m:["aventura", "foto", "relax"],d:"El cañón del Abiskojåkka y los lagos y montañas del parque, junto al lago Torneträsk.",q:"Abisko canyon"},
  {cat:"comida",nm:"Stejk Street Food",m:["gastro"],d:"Comida callejera de carne de reno y alce, de lo mejor valorado de Kiruna para comer.",q:"Stejk Street Food Kiruna"},
  {cat:"copas",nm:"Bar de la azotea del Scandic Kiruna",m:["fiesta", "romantico"],d:"El bar en lo alto del hotel junto al ayuntamiento nuevo, con vistas de la ciudad que se muda y las montañas.",q:"Scandic Kiruna"}
];
DB.tromso=[
  {cat:"sight",nm:"Fjellheisen",m:["foto", "romantico"],kind:"mirador",d:"El teleférico al monte Storsteinen, a 421 metros, con toda la isla y los fiordos a los pies. Todos los días de 9 a medianoche.",q:"Fjellheisen Tromsø view"},
  {cat:"sight",nm:"Catedral del Ártico",m:["cultural", "foto"],kind:"iglesia",d:"La iglesia triangular blanca de 1965 al otro lado del puente, con una gran vidriera. El horario cambia cada semana: confírmalo en su web.",q:"Arctic Cathedral Tromsø"},
  {cat:"sight",nm:"Polaria",m:["cultural", "aventura"],kind:"zoo",d:"El centro del Ártico con acuario y focas barbudas, en un edificio de bloques de hielo inclinados. Confirma el horario.",q:"Polaria Tromsø"},
  {cat:"sight",nm:"Storgata de Tromsø",m:["compras", "foto"],kind:"barrio",d:"La calle principal de casas de madera del siglo XIX, con la catedral de madera y el puerto al lado.",q:"Storgata Tromsø"},
  {cat:"sight",nm:"Excursión a Kvaløya y Sommarøy",m:["foto", "relax", "aventura"],d:"Fiordos, montañas y playas blancas de la isla de las Ballenas hasta el pueblo pesquero de Sommarøy, a una hora en coche.",q:"Sommarøy"},
  {cat:"copas",nm:"Ølhallen",m:["fiesta"],d:"La cervecería de la fábrica Mack, abierta desde 1928, con decenas de grifos.",q:"Ølhallen Tromsø Mack"},
  {cat:"desayuno",nm:"Risø mat og kaffebar",m:["gastro"],d:"Café de barra con desayunos y comidas sanas de toque nórdico, donde desayuna la gente de Tromsø.",q:"Riso kaffebar Tromso"},
  {cat:"desayuno",nm:"Kaffebønna Stortorget",m:["gastro"],d:"El café de la plaza Stortorget, de los favoritos para el primer café.",q:"Kaffebonna Stortorget Tromso"},
  {cat:"comida",nm:"Smørtorget",m:["gastro", "compras"],d:"Café y tienda de segunda mano de aire vintage: comidas calientes, gachas y postres.",q:"Smortorget Tromso"},
  {cat:"cena",nm:"Mathallen (Tromsø)",m:["gastro"],lux:true,d:"Bistró de cocina noruega moderna con producto del Ártico (bacalao skrei, reno). Reserva en invierno.",q:"Mathallen Tromso"},
  {cat:"cena",nm:"Hildr Gastro Bar",m:["gastro"],d:"Cocina del norte de Noruega puesta al día, en plan bar de raciones.",q:"Hildr Gastro Bar Tromso"},
  {cat:"copas",nm:"Emma's Winebar",m:["romantico"],d:"Bar de vinos para el aperitivo antes de cenar.",q:"Emmas Tromso"}
];
DB.rovaniemi=[
  {cat:"sight",nm:"Aldea de Papá Noel",m:["romantico", "foto", "compras"],d:"La aldea sobre el Círculo Polar Ártico, con la oficina de Papá Noel y la oficina de correos, a 8 km del centro. Pasear y ver a Papá Noel es gratis; cada empresa tiene su horario, más largo en Navidad.",q:"Santa Claus Village Rovaniemi"},
  {cat:"sight",nm:"Arktikum",m:["cultural"],kind:"museo",d:"El museo de Laponia y del Ártico bajo un largo túnel de cristal junto al río. Del 1 de diciembre al 28 de febrero, todos los días de 10 a 18; el resto del año, de martes a domingo.",q:"Arktikum Rovaniemi"},
  {cat:"sight",nm:"Puente de la Vela del Leñador",m:["foto"],kind:"puente",d:"El puente sobre el Kemijoki con las dos torres de la «vela», símbolo de la ciudad.",q:"Jätkänkynttilä bridge Rovaniemi"},
  {cat:"sight",nm:"Ounasvaara",m:["aventura", "foto"],kind:"mirador",d:"La colina de esquí y senderos frente a la ciudad, con vistas del río y del centro.",q:"Ounasvaara Rovaniemi"},
  {cat:"cena",nm:"Restaurant Nili",m:["gastro", "romantico"],d:"Cocina de Laponia (reno salteado con puré y arándanos rojos) entre lámparas de cuernos de reno. Reserva en invierno.",q:"Restaurant Nili Rovaniemi"},
  {cat:"comida",nm:"Café & Bar 21",m:["gastro", "fiesta"],d:"Café-bar del centro con sopa de reno, de oso y gofres salados.",q:"Cafe Bar 21 Rovaniemi"},
  {cat:"cena",nm:"Arctic Boulevard",m:["gastro"],d:"El restaurante del Arctic Light Hotel, platos tradicionales lapones con presentación moderna.",q:"Arctic Light Hotel Rovaniemi"},
  {cat:"comida",nm:"Roka Street Bistro",m:["gastro"],d:"Bocadillo de reno con salsa de bayas y gofres salados de reno, salmón y gambas.",q:"Roka Rovaniemi"},
  {cat:"cena",nm:"Gustav Kitchen & Bar",m:["gastro"],d:"Cocina informal pero cuidada en el centro.",q:"Gustav Rovaniemi"}
];
Object.assign(COORDS,{"Icehotel":[67.85021,20.59642],"Mina de hierro de LKAB":[67.849,20.30277],"Iglesia de Kiruna":[67.84959,20.28885],"Excursión a la Aurora Sky Station (Abisko)":[68.35738,18.78247],"Excursión al parque nacional de Abisko":[68.32692,18.70065],"Stejk Street Food":[67.85897,20.22318],"Bar de la azotea del Scandic Kiruna":[67.8487,20.30466],"Fjellheisen":[69.63852,18.99084],"Catedral del Ártico":[69.64803,18.98742],"Polaria":[69.64368,18.9499],"Storgata de Tromsø":[69.65453,18.96137],"Excursión a Kvaløya y Sommarøy":[68.90551,15.06286],"Ølhallen":[69.6459,18.95047],"Risø mat og kaffebar":[69.64955,18.95809],"Kaffebønna Stortorget":[69.65158,18.95923],"Smørtorget":[69.64937,18.95975],"Mathallen (Tromsø)":[69.64893,18.95336],"Hildr Gastro Bar":[69.65302,18.96197],"Emma's Winebar":[69.64844,18.95605],"Aldea de Papá Noel":[66.54326,25.84583],"Arktikum":[66.50754,25.72598],"Puente de la Vela del Leñador":[66.50309,25.74123],"Ounasvaara":[66.5025,25.8021],"Restaurant Nili":[66.50191,25.73436],"Café & Bar 21":[66.50128,25.72708],"Arctic Boulevard":[66.50146,25.73457],"Roka Street Bistro":[66.50166,25.72552],"Gustav Kitchen & Bar":[66.50243,25.73301]});
Object.assign(KEYCC,{kiruna:"SE",tromso:"NO",rovaniemi:"FI"});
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

/* ============ GUÍAS HECHAS A MANO: Aarhus, Akureyri y Coímbra — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.aarhus=[
  {cat:"sight",nm:"ARoS",m:["cultural", "foto"],kind:"museo",d:"El museo de arte con «Your rainbow panorama» de Olafur Eliasson, el pasillo circular de cristal de colores en la azotea. Confirma los días de apertura (algunas semanas cierra los lunes).",q:"ARoS rainbow panorama"},
  {cat:"sight",nm:"Den Gamle By",m:["cultural", "foto", "romantico"],kind:"museo",d:"El museo al aire libre de casas antiguas danesas traídas de todo el país, con calles de 1864, 1927 y 1974. Todos los días de 10 a 17; del 14 de noviembre al 31 de diciembre, en modo Navidad.",q:"Den Gamle By Aarhus"},
  {cat:"sight",nm:"Museo Moesgaard",m:["cultural", "aventura"],kind:"museo",d:"El museo de prehistoria en un edificio con tejado de césped por el que se sube, con el Hombre de Grauballe, de la Edad del Hierro. De 10 a 17.",q:"Moesgaard Museum"},
  {cat:"sight",nm:"Catedral de Aarhus",m:["cultural"],kind:"iglesia",d:"La catedral más larga de Dinamarca, con frescos medievales y un gran retablo dorado.",q:"Aarhus Cathedral"},
  {cat:"sight",nm:"Barrio Latino de Aarhus",m:["compras", "gastro", "foto"],kind:"barrio",d:"Las calles más antiguas de la ciudad, de casas de colores, cafés y tiendas.",q:"Latinerkvarteret Aarhus"},
  {cat:"sight",nm:"Aarhus Ø e Isbjerget",m:["foto"],kind:"barrio",d:"El barrio nuevo del puerto, con los edificios blancos en forma de iceberg y el mar alrededor.",q:"Isbjerget Aarhus"},
  {cat:"sight",nm:"Dokk1",m:["cultural", "relax"],kind:"monumento",d:"La gran biblioteca pública junto al puerto, con terrazas y zonas para niños.",q:"Dokk1 Aarhus"},
  {cat:"desayuno",nm:"La Cabra (Aarhus)",m:["gastro"],d:"El tostador de café que abre temprano en el centro, con pan de masa madre y bollos de cardamomo.",q:"La Cabra Aarhus"},
  {cat:"comida",nm:"Aarhus Street Food",m:["gastro", "fiesta"],kind:"mercado",d:"Mercado de comida callejera en una antigua cochera de autobuses, con más de 30 puestos y bares.",q:"Aarhus Street Food"},
  {cat:"cena",nm:"Restaurant Mefisto",m:["gastro", "romantico"],d:"De los restaurantes con más fama de la ciudad, en el Barrio Latino, con patio.",q:"Restaurant Mefisto Aarhus"},
  {cat:"cena",nm:"Restaurant Domestic",m:["gastro", "romantico"],lux:true,d:"Menú degustación de producto local en el Barrio Latino; una estrella Michelin (2025). Reserva.",q:"Restaurant Domestic Aarhus"},
  {cat:"cena",nm:"Cinco Aarhus",m:["gastro", "fiesta"],d:"Cocina latinoamericana en un comedor de aire selvático, de los económicos.",q:"Cinco Aarhus"}
];
DB.akureyri=[
  {cat:"sight",nm:"Iglesia de Akureyri",m:["foto", "cultural"],kind:"iglesia",d:"La iglesia de torres gemelas del arquitecto de Hallgrímskirkja, en lo alto de la escalinata del centro.",q:"Akureyrarkirkja"},
  {cat:"sight",nm:"Avistamiento de ballenas en el Eyjafjörður",m:["aventura", "foto"],kind:"crucero",d:"Barcos desde el puerto al fiordo más largo de Islandia, con ballenas jorobadas. Todo el año; en invierno, una sola salida al día.",q:"Humpback whale Eyjafjörður"},
  {cat:"sight",nm:"Forest Lagoon",m:["relax", "romantico"],kind:"termas",d:"Las piscinas de agua termal en el bosque al otro lado del fiordo, con vistas a la ciudad, a 4 km. De 9 a medianoche (hay que salir del agua a las 23:30).",q:"Forest Lagoon Akureyri"},
  {cat:"sight",nm:"Jardín botánico de Akureyri",m:["relax"],kind:"parque",d:"Lystigarðurinn, uno de los jardines botánicos más al norte del mundo, junto al centro.",q:"Lystigarður Akureyri"},
  {cat:"sight",nm:"Hafnarstræti",m:["compras", "gastro"],kind:"barrio",d:"La calle peatonal del centro, con tiendas, cafés y los semáforos con corazones rojos.",q:"Hafnarstræti Akureyri"},
  {cat:"sight",nm:"Excursión a Goðafoss",m:["foto", "aventura"],d:"La «cascada de los dioses», en herradura, a 35 minutos en coche.",q:"Goðafoss"},
  {cat:"sight",nm:"Excursión al lago Mývatn",m:["aventura", "foto", "relax"],d:"El lago volcánico de pseudocráteres, campos de lava y fumarolas, con sus baños termales, a una hora y cuarto.",q:"Mývatn"},
  {cat:"desayuno",nm:"Bakaríið við Brúna",m:["gastro"],d:"La panadería favorita de la gente de Akureyri, junto al puente.",q:"Bakariid vid Bruna Akureyri"},
  {cat:"desayuno",nm:"Bláa Kannan",m:["gastro", "relax"],d:"El café de la casa azul de la calle principal, para el brunch.",q:"Blaa Kannan Akureyri"},
  {cat:"comida",nm:"Rub23",m:["gastro"],d:"Pescado y sushi; a mediodía tiene un menú de sushi sin límite a buen precio.",q:"Rub23 Akureyri"},
  {cat:"cena",nm:"Múlaberg Bistro & Bar",m:["gastro"],d:"Bistró del histórico Hotel Kea en Hafnarstræti; reserva en temporada.",q:"Mulaberg Hotel Kea Akureyri"},
  {cat:"cena",nm:"Centrum Kitchen & Bar",m:["gastro"],d:"Cocina islandesa en la calle comercial; reserva antes.",q:"Centrum Kitchen Akureyri"},
  {cat:"copas",nm:"Bautinn",m:["fiesta"],d:"Restaurante y bar de la calle principal, de los clásicos de la ciudad.",q:"Bautinn Akureyri"}
];
DB.coimbra=[
  {cat:"sight",nm:"Universidad de Coimbra y Biblioteca Joanina",m:["cultural", "foto"],kind:"museo",d:"El patio de la universidad sobre la colina, la Sala de los Actos y la biblioteca barroca de oro y madera, que se visita en grupos pequeños a hora fija. De abril a septiembre, de 9 a 20; de octubre a marzo, de 9 a 17:30.",q:"Biblioteca Joanina Coimbra"},
  {cat:"sight",nm:"Catedral Vieja de Coimbra",m:["cultural"],kind:"iglesia",d:"La Sé Velha, catedral románica con aspecto de fortaleza, en la cuesta de la ciudad alta.",q:"Sé Velha Coimbra"},
  {cat:"sight",nm:"Monasterio de Santa Cruz (Coimbra)",m:["cultural"],kind:"iglesia",d:"La iglesia manuelina con las tumbas de los primeros reyes de Portugal, en la Baixa.",q:"Mosteiro de Santa Cruz Coimbra"},
  {cat:"sight",nm:"Portugal dos Pequenitos",m:["aventura", "foto"],kind:"parque",d:"El parque de 1940 con el país y sus colonias en miniatura. De marzo a mediados de octubre, de 10 a 19; en invierno, de 10 a 17.",q:"Portugal dos Pequenitos"},
  {cat:"sight",nm:"Jardín Botánico de Coimbra",m:["relax", "romantico"],kind:"parque",d:"El jardín de la universidad, del siglo XVIII, en terrazas bajo el acueducto.",q:"Jardim Botânico Coimbra"},
  {cat:"sight",nm:"Baixa de Coimbra",m:["compras", "gastro"],kind:"barrio",d:"La ciudad baja de calles comerciales entre el río y la puerta de Almedina.",q:"Rua Ferreira Borges Coimbra"},
  {cat:"sight",nm:"Excursión a Conímbriga",m:["cultural", "foto"],d:"Las ruinas de la ciudad romana con mosaicos y casas enteras, a 15 km. Confirma el horario.",q:"Conímbriga ruins mosaics"},
  {cat:"atardecer",nm:"Puente Pedro e Inês",m:["romantico", "foto"],kind:"puente",d:"La pasarela peatonal sobre el Mondego, con la colina de la universidad enfrente.",q:"Ponte Pedro e Inês Coimbra"},
  {cat:"comida",nm:"Zé Manel dos Ossos",m:["gastro"],d:"Tasca diminuta de seis mesas, con huesos de cerdo y cocina casera de siempre: ve pronto.",q:"Ze Manel dos Ossos Coimbra"},
  {cat:"cena",nm:"Terraço da Alta",m:["gastro", "romantico"],d:"Bar-restaurante en la parte alta con algunas de las mejores vistas de la ciudad.",q:"Terraco da Alta Coimbra"},
  {cat:"sight",nm:"Fado ao Centro",m:["cultural", "romantico"],kind:"museo",d:"Fado de Coímbra en directo, el que cantan los estudiantes, con explicación de cada canción; el espectáculo es a las 18:00 todos los días. Reserva.",q:"Fado ao Centro Coimbra"}
];
Object.assign(COORDS,{"ARoS":[56.15389,10.1996],"Den Gamle By":[56.15896,10.19152],"Museo Moesgaard":[56.08635,10.22252],"Catedral de Aarhus":[56.15685,10.21065],"Barrio Latino de Aarhus":[56.15866,10.20989],"Aarhus Ø e Isbjerget":[56.16494,10.23013],"Dokk1":[56.15342,10.21417],"La Cabra (Aarhus)":[56.15875,10.21039],"Aarhus Street Food":[56.15146,10.20941],"Restaurant Mefisto":[56.15851,10.20921],"Restaurant Domestic":[56.15915,10.21154],"Cinco Aarhus":[56.15817,10.20581],"Iglesia de Akureyri":[65.67986,-18.09094],"Avistamiento de ballenas en el Eyjafjörður":[65.6814,-18.08703],"Forest Lagoon":[65.66992,-18.0418],"Jardín botánico de Akureyri":[65.67511,-18.09367],"Hafnarstræti":[65.67378,-18.08759],"Excursión a Goðafoss":[65.68282,-17.55062],"Excursión al lago Mývatn":[65.64156,-16.91001],"Bakaríið við Brúna":[65.68764,-18.10497],"Bláa Kannan":[65.68122,-18.08972],"Rub23":[65.68066,-18.0909],"Múlaberg Bistro & Bar":[65.68056,-18.08979],"Centrum Kitchen & Bar":[65.68183,-18.09052],"Bautinn":[65.68081,-18.08903],"Universidad de Coimbra y Biblioteca Joanina":[40.2074,-8.426],"Catedral Vieja de Coimbra":[40.20878,-8.427],"Monasterio de Santa Cruz (Coimbra)":[40.21121,-8.42813],"Portugal dos Pequenitos":[40.20197,-8.43424],"Jardín Botánico de Coimbra":[40.2035,-8.4234],"Baixa de Coimbra":[40.20857,-8.4291],"Excursión a Conímbriga":[40.09898,-8.4924],"Puente Pedro e Inês":[40.20091,-8.42779],"Zé Manel dos Ossos":[40.20785,-8.43015],"Terraço da Alta":[40.21059,-8.42541],"Fado ao Centro":[40.20886,-8.4284]});
Object.assign(KEYCC,{aarhus:"DK",akureyri:"IS",coimbra:"PT"});
Object.assign(FARES,{aarhus:"bus y tranvía (Letbane) Midttrafik",akureyri:"el bus urbano de Akureyri es gratis",coimbra:"bus SMTUC"});
Object.assign(CURR,{aarhus:{sym:"kr",rate:7.5,step:10,mult:1.2},akureyri:{sym:"ISK",rate:145,step:100,mult:1.5},coimbra:{eur:1,mult:.75}});
Object.assign(ALIAS,{aarhus:"aarhus",arhus:"aarhus","aarhus dinamarca":"aarhus",akureyri:"akureyri","akureyri islandia":"akureyri",coimbra:"coimbra","coimbra portugal":"coimbra"});
Object.assign(AUXQ,{aarhus:"Aarhus",akureyri:"Akureyri",coimbra:"Coimbra"});
if(!DESTINOS.some(d=>d.n==="Aarhus"))DESTINOS.push({n:"Aarhus",c:"Dinamarca",fl:"🇩🇰",key:"aarhus"});
if(!DESTINOS.some(d=>d.n==="Akureyri"))DESTINOS.push({n:"Akureyri",c:"Islandia",fl:"🇮🇸",key:"akureyri"});
if(!DESTINOS.some(d=>d.n==="Coímbra"))DESTINOS.push({n:"Coímbra",c:"Portugal",fl:"🇵🇹",key:"coimbra"});
Object.assign(TRANSIT,{
  aarhus:"El centro se hace andando o en bici; a Moesgaard, bus; Aarhus Ø, andando desde el centro.",
  akureyri:"El centro se hace andando; a la Forest Lagoon, lanzadera o coche. A Goðafoss y Mývatn, coche o excursión.",
  coimbra:"La ciudad alta tiene cuestas fuertes: hay ascensor del mercado. Al otro lado del río (Portugal dos Pequenitos), andando por el puente.",
});
HOURS.unshift([/^den gamle by$/i,"10:00","17:00","17:00"],[/^museo moesgaard$/i,"10:00","17:00","17:00"],[/^forest lagoon$/i,"09:00","23:30","23:30"],[/^universidad de coimbra/i,"09:00","20:00","17:30"],[/^portugal dos pequenitos$/i,"10:00","19:00","17:00"]);
BOOK.push([/^universidad de coimbra/i,"unos días","La Biblioteca Joanina va a hora fija y en grupos pequeños: compra la entrada antes."],[/^avistamiento de ballenas en el eyjafj/i,"unos días","En invierno solo hay una salida al día."]);
DURX.push([/excursi[oó]n a go[dð]afoss/i,240],[/excursi[oó]n al lago m[yý]vatn/i,480],[/excursi[oó]n a con[ií]mbriga/i,240],[/^avistamiento de ballenas en el eyjafj/i,210],[/^forest lagoon$/i,150]);
Object.assign(INFO_MAS.best,{aarhus:["Jun – Ago","19° – 22°"],akureyri:["Jun – Ago · Feb – Mar (auroras)","10° – 16°"],coimbra:["Abr – Jun · Sep – Oct","20° – 29°"]});
Object.assign(INFO_MAS.cur,{aarhus:"Corona danesa (kr)",akureyri:"Corona islandesa (ISK)",coimbra:"Euro (€)"});
HOURS.unshift([/^fado ao centro$/i,"18:00","19:00","19:00"]);
BOOK.push([/^restaurant domestic$/i,"semanas","menú degustación"],[/^fado ao centro$/i,"un día antes",""]);
DURX.push([/^fado ao centro$/i,60]);
Object.assign(GUIDE_REV,{aarhus:"nov. 2026",akureyri:"nov. 2026",coimbra:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Évora, Ponta Delgada y Bucarest — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.evora=[
  {cat:"sight",nm:"Templo romano de Évora",m:["cultural", "foto"],kind:"ruinas",d:"Las columnas corintias del templo del siglo I en lo alto de la ciudad, al aire libre.",q:"Roman Temple Évora"},
  {cat:"sight",nm:"Capilla de los Huesos",m:["cultural"],kind:"iglesia",d:"La capilla de la iglesia de San Francisco forrada de huesos y calaveras, con su lema «nosotros, los huesos que aquí estamos, por los vuestros esperamos». Todos los días desde las 9; última entrada a las 18:30 en verano y a las 17:00 en invierno.",q:"Capela dos Ossos Évora"},
  {cat:"sight",nm:"Catedral de Évora",m:["cultural", "foto"],kind:"iglesia",d:"La Sé gótica de piedra, con claustro y una terraza en el tejado con vistas de la llanura del Alentejo.",q:"Sé de Évora"},
  {cat:"sight",nm:"Praça do Giraldo",m:["foto", "gastro"],kind:"plaza",d:"La plaza mayor de soportales y fuente de mármol, centro de la ciudad Patrimonio de la Humanidad.",q:"Praça do Giraldo Évora"},
  {cat:"sight",nm:"Acueducto de Água de Prata",m:["foto"],kind:"monumento",d:"El acueducto del siglo XVI que entra en la ciudad con casas metidas entre sus arcos.",q:"Aqueduto da Água de Prata Évora"},
  {cat:"sight",nm:"Excursión al Cromeleque de los Almendres",m:["cultural", "foto"],d:"El mayor conjunto de menhires de la península, en un alcornocal a 15 km. Al aire libre y gratis.",q:"Cromeleque dos Almendres"},
  {cat:"sight",nm:"Excursión a Monsaraz",m:["foto", "romantico"],d:"El pueblo blanco amurallado sobre el embalse de Alqueva, a una hora.",q:"Monsaraz"},
  {cat:"comida",nm:"Botequim da Mouraria",m:["gastro"],d:"Barra diminuta con pocos taburetes y petiscos alentejanos; ve pronto, no reservan.",q:"Botequim da Mouraria Evora"},
  {cat:"comida",nm:"Tua Madre",m:["gastro"],d:"En la Guía Repsol, famosa por su «carbonara alentejana».",q:"Tua Madre Evora"},
  {cat:"cena",nm:"Fialho",m:["gastro"],d:"La casa de cocina alentejana de referencia desde 1945; reserva el fin de semana.",q:"Fialho Evora"},
  {cat:"cena",nm:"Dom Joaquim",m:["gastro"],d:"El que te dice la gente de Évora si preguntas por comida típica; precios honestos (20-35 € por persona).",q:"Dom Joaquim Evora"},
  {cat:"cena",nm:"Cavalariça (Évora)",m:["gastro", "romantico"],lux:true,d:"Cocina alentejana puesta al día en unas antiguas caballerizas; en la Guía Michelin.",q:"Cavalarica Evora"}
];
DB.pontadelgada=[
  {cat:"sight",nm:"Portas da Cidade",m:["foto"],kind:"monumento",d:"Los tres arcos del siglo XVIII de la antigua entrada a la ciudad, frente al puerto.",q:"Portas da Cidade Ponta Delgada"},
  {cat:"sight",nm:"Iglesia Matriz de San Sebastián",m:["cultural"],kind:"iglesia",d:"La iglesia mayor de portada manuelina en piedra de basalto, en el centro.",q:"Igreja Matriz Ponta Delgada"},
  {cat:"sight",nm:"Mercado da Graça",m:["gastro"],kind:"mercado",d:"El mercado de abastos con piñas de invernadero, quesos de la isla y pescado.",q:"Mercado da Graça Ponta Delgada"},
  {cat:"sight",nm:"Jardín António Borges",m:["relax"],kind:"parque",d:"El jardín romántico del siglo XIX con grutas, túneles y árboles gigantes.",q:"Jardim António Borges Ponta Delgada"},
  {cat:"sight",nm:"Excursión a Sete Cidades",m:["foto", "aventura", "romantico"],d:"Las dos lagunas, verde y azul, dentro del cráter, con el mirador de Vista do Rei, a 40 minutos.",q:"Sete Cidades lagoons Vista do Rei"},
  {cat:"sight",nm:"Excursión a Furnas y Terra Nostra",m:["relax", "gastro", "foto"],d:"El valle de fumarolas donde se cuece el cocido en la tierra, y el jardín de Terra Nostra con su piscina termal naranja (todos los días de 10 a 18), a 45 minutos.",q:"Terra Nostra Furnas"},
  {cat:"sight",nm:"Excursión a la Lagoa do Fogo",m:["aventura", "foto"],d:"La laguna en el cráter de la sierra de Água de Pau, con miradores y un sendero de bajada, a 30 minutos.",q:"Lagoa do Fogo"},
  {cat:"desayuno",nm:"Café Central (Ponta Delgada)",m:["gastro"],d:"El café frente a la iglesia matriz, para desayunar; a mediodía, sopa de pescado.",q:"Cafe Central Ponta Delgada"},
  {cat:"desayuno",nm:"Louvre Michaelense",m:["gastro", "compras"],d:"Una tienda de 1904 convertida en café, restaurante y bar de cócteles todo el día.",q:"Louvre Michaelense Ponta Delgada"},
  {cat:"comida",nm:"Alcides",m:["gastro"],d:"Casa azoriana de siempre: el bistec a la azoriana con pimiento rojo salado, ajo y vino blanco.",q:"Alcides Ponta Delgada"},
  {cat:"cena",nm:"Tasca (1A Tasca)",m:["gastro"],d:"La tasca más reseñada de la ciudad, con cocina azoriana en raciones.",q:"Tasca Ponta Delgada"}
];
DB.bucarest=[
  {cat:"sight",nm:"Palacio del Parlamento",m:["cultural", "foto"],kind:"palacio",d:"Uno de los edificios más grandes del mundo, el que levantó Ceaușescu, solo con visita guiada. Confirma horarios y reserva.",q:"Palace of the Parliament Bucharest"},
  {cat:"sight",nm:"Ateneo Rumano",m:["cultural", "foto"],kind:"monumento",d:"La sala de conciertos de cúpula y columnas de 1888, con el gran fresco de la historia del país.",q:"Romanian Athenaeum"},
  {cat:"sight",nm:"Casco antiguo de Bucarest",m:["fiesta", "foto"],kind:"barrio",d:"Las calles de Lipscani, de bancos de la belle époque, iglesias y terrazas, el centro de la noche.",q:"Lipscani Old Town Bucharest"},
  {cat:"sight",nm:"Monasterio Stavropoleos",m:["cultural", "romantico"],kind:"iglesia",d:"La pequeña iglesia de 1724 de estilo brâncovenesc, con patio de lápidas talladas, en pleno casco antiguo.",q:"Stavropoleos Monastery"},
  {cat:"sight",nm:"Calea Victoriei",m:["compras", "foto"],kind:"barrio",d:"La avenida más antigua, de palacios, el Museo Nacional de Arte y la plaza de la Revolución.",q:"Calea Victoriei Bucharest"},
  {cat:"sight",nm:"Cărturești Carusel",m:["compras", "foto"],d:"La librería en un edificio del XIX restaurado, de pisos blancos curvos.",q:"Cărturești Carusel"},
  {cat:"sight",nm:"Museo de la Aldea",m:["cultural", "relax"],kind:"museo",d:"Casas, iglesias de madera y molinos traídos de todo el país, al aire libre junto al lago Herăstrău. Confirma el horario.",q:"Village Museum Bucharest"},
  {cat:"sight",nm:"Parque Rey Miguel I",m:["relax"],kind:"parque",d:"El gran parque del lago Herăstrău, con barcas y paseos.",q:"Herăstrău Park Bucharest"},
  {cat:"comida",nm:"Caru' cu Bere",m:["gastro", "foto"],d:"La cervecería de 1879 de vidrieras y madera tallada, con cocina rumana (sarmale, mici).",q:"Caru cu Bere Bucharest"},
  {cat:"sight",nm:"Excursión al castillo de Peleș",m:["cultural", "foto"],d:"El castillo neorrenacentista de los reyes de Rumanía en Sinaia, en los Cárpatos, a dos horas en tren. Confirma los días de apertura.",q:"Peleș Castle"},
  {cat:"cena",nm:"Lacrimi și Sfinți",m:["gastro", "romantico"],d:"El restaurante del poeta Mircea Dinescu en el casco antiguo: platos rumanos antiguos puestos al día.",q:"Lacrimi si Sfinti Bucharest"},
  {cat:"cena",nm:"Hanul lui Manuc",m:["gastro", "foto"],d:"La posada histórica de patio con galerías de madera, con cocina rumana y música en directo.",q:"Hanul lui Manuc"},
  {cat:"comida",nm:"Berăria Hanul cu Tei",m:["gastro"],d:"Cervecería en una de las pocas posadas antiguas que quedan; buen bufé a mediodía.",q:"Hanul cu Tei Bucharest"},
  {cat:"comida",nm:"Terasa Obor",m:["gastro"],kind:"mercado",d:"Los mejores mici (rollitos de carne a la brasa) de la ciudad, en el mercado de Obor, como los toma la gente de aquí.",q:"Mici Obor market Bucharest"}
];
Object.assign(COORDS,{"Templo romano de Évora":[38.57263,-7.90734],"Capilla de los Huesos":[38.56875,-7.90837],"Catedral de Évora":[38.57174,-7.90672],"Praça do Giraldo":[38.57105,-7.90968],"Acueducto de Água de Prata":[38.5748,-7.91135],"Excursión al Cromeleque de los Almendres":[38.5575,-8.06117],"Excursión a Monsaraz":[38.4244,-7.53471],"Botequim da Mouraria":[38.57353,-7.90977],"Tua Madre":[38.5703,-7.90822],"Fialho":[38.57357,-7.91275],"Dom Joaquim":[38.57101,-7.9145],"Cavalariça (Évora)":[38.57299,-7.90723],"Portas da Cidade":[37.73951,-25.66846],"Iglesia Matriz de San Sebastián":[37.74006,-25.66824],"Mercado da Graça":[37.74196,-25.66431],"Jardín António Borges":[37.74384,-25.67598],"Excursión a Sete Cidades":[37.83935,-25.79487],"Excursión a Furnas y Terra Nostra":[37.77044,-25.31198],"Excursión a la Lagoa do Fogo":[37.76215,-25.47637],"Café Central (Ponta Delgada)":[37.74,-25.6687],"Louvre Michaelense":[37.7405,-25.66872],"Alcides":[37.74101,-25.66872],"Tasca (1A Tasca)":[37.741,-25.66742],"Palacio del Parlamento":[44.42751,26.08725],"Ateneo Rumano":[44.44136,26.09736],"Casco antiguo de Bucarest":[44.43177,26.1022],"Monasterio Stavropoleos":[44.4318,26.09871],"Calea Victoriei":[44.43598,26.09787],"Cărturești Carusel":[44.43189,26.10158],"Museo de la Aldea":[44.47158,26.07791],"Parque Rey Miguel I":[44.47355,26.08943],"Caru' cu Bere":[44.432,26.09811],"Excursión al castillo de Peleș":[45.36009,25.54273],"Lacrimi și Sfinți":[44.43056,26.10284],"Hanul lui Manuc":[44.42952,26.10184],"Berăria Hanul cu Tei":[44.43214,26.10206],"Terasa Obor":[44.44904,26.12428]});
Object.assign(LOCALES,{RO:{...LOCALES.GR,n:"Rumanía"}});
Object.assign(KEYCC,{evora:"PT",pontadelgada:"PT",bucarest:"RO"});
Object.assign(FARES,{evora:"el centro se hace andando",pontadelgada:"minibuses urbanos; para la isla, coche de alquiler",bucarest:"metro y bus STB"});
Object.assign(CURR,{evora:{eur:1,mult:.75},pontadelgada:{eur:1,mult:.8},bucarest:{sym:"lei",rate:5,step:5,mult:.65}});
Object.assign(ALIAS,{evora:"evora","evora portugal":"evora",pontadelgada:"pontadelgada","ponta delgada":"pontadelgada","sao miguel":"pontadelgada",azores:"pontadelgada","islas azores":"pontadelgada",acores:"pontadelgada",bucarest:"bucarest",bucharest:"bucarest",bucuresti:"bucarest"});
Object.assign(AUXQ,{evora:"Évora",pontadelgada:"Ponta Delgada",bucarest:"Bucharest"});
if(!DESTINOS.some(d=>d.n==="Évora"))DESTINOS.push({n:"Évora",c:"Portugal",fl:"🇵🇹",key:"evora"});
if(!DESTINOS.some(d=>d.n==="Ponta Delgada"))DESTINOS.push({n:"Ponta Delgada",c:"Portugal (Azores)",fl:"🇵🇹",key:"pontadelgada"});
if(!DESTINOS.some(d=>d.n==="Bucarest"))DESTINOS.push({n:"Bucarest",c:"Rumanía",fl:"🇷🇴",key:"bucarest"});
Object.assign(TRANSIT,{
  evora:"La ciudad amurallada se hace andando. A los Almendres y a Monsaraz, coche.",
  pontadelgada:"El centro se hace andando. Para Sete Cidades, Furnas y la Lagoa do Fogo, coche de alquiler o excursión.",
  bucarest:"El casco antiguo y Calea Victoriei se hacen andando; metro para el Parlamento y el norte. A Sinaia, tren desde Gara de Nord.",
});
HOURS.unshift([/^capilla de los huesos$/i,"09:00","18:30","17:00"]);
DURX.push([/excursi[oó]n al cromeleque/i,180],[/excursi[oó]n a monsaraz/i,300],[/excursi[oó]n a sete cidades/i,360],[/excursi[oó]n a furnas/i,420],[/excursi[oó]n a la lagoa do fogo/i,240],[/excursi[oó]n al castillo de pele/i,540]);
BOOK.push([/^palacio del parlamento$/i,"unos días","Solo con visita guiada; las plazas se llenan."]);
Object.assign(INFO_MAS.country,{"Rumanía":["Rumano (inglés entre los jóvenes)","Tipo C y F · 230V"],"Portugal (Azores)":["Portugués","Tipo C y F · 230V"]});
Object.assign(INFO_MAS.best,{evora:["Abr – Jun · Sep – Oct","20° – 30°"],pontadelgada:["May – Sep","19° – 25°"],bucarest:["May – Jun · Sep","22° – 28°"]});
Object.assign(INFO_MAS.cur,{evora:"Euro (€)",pontadelgada:"Euro (€)",bucarest:"Leu rumano (lei)"});
BOOK.push([/^fialho$/i,"un día antes el fin de semana",""],[/^cavala?ri[cç]a \(évora\)$/i,"unos días antes",""]);
Object.assign(GUIDE_REV,{evora:"nov. 2026",pontadelgada:"nov. 2026",bucarest:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Brașov, Sibiu y Cluj-Napoca — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.brasov=[
  {cat:"sight",nm:"Iglesia Negra",m:["cultural"],kind:"iglesia",d:"La mayor iglesia gótica de Rumanía, ennegrecida por un incendio en 1689, con alfombras otomanas colgadas en las tribunas. Confirma el horario.",q:"Black Church Brașov"},
  {cat:"sight",nm:"Piața Sfatului",m:["foto", "gastro"],kind:"plaza",d:"La plaza del Consejo, con el antiguo ayuntamiento y casas sajonas de colores, bajo el monte Tâmpa.",q:"Piața Sfatului Brașov"},
  {cat:"sight",nm:"Strada Sforii",m:["foto"],kind:"barrio",d:"La «calle de la Cuerda», uno de los callejones más estrechos de Europa, de poco más de un metro.",q:"Strada Sforii Brașov"},
  {cat:"sight",nm:"Puerta de Catalina",m:["foto", "cultural"],kind:"monumento",d:"La puerta medieval de cuatro torrecillas de la muralla sajona.",q:"Catherine's Gate Brașov"},
  {cat:"sight",nm:"Monte Tâmpa",m:["foto", "aventura"],kind:"mirador",d:"La montaña boscosa sobre el casco viejo, con el letrero de Brașov y vistas de toda la ciudad; se sube a pie o en teleférico.",q:"Tâmpa Brașov sign view"},
  {cat:"sight",nm:"Excursión al castillo de Bran",m:["cultural", "foto"],d:"El castillo sobre la roca que se vende como «de Drácula», a 45 minutos en bus. Abre todo el año; los lunes, desde mediodía.",q:"Bran Castle"},
  {cat:"sight",nm:"Excursión a la fortaleza de Râșnov",m:["foto", "aventura"],d:"La ciudadela campesina sobre la colina, con vistas de los Cárpatos, a media hora.",q:"Râșnov Fortress"},
  {cat:"desayuno",nm:"La Ceaun",m:["gastro"],d:"Desayuno rumano contundente junto a la plaza del Consejo; se llena cuando no abren la terraza.",q:"La Ceaun Brasov"},
  {cat:"desayuno",nm:"Tipografia (Brașov)",m:["gastro"],d:"Café del casco antiguo con café de especialidad y vistas al monte Tâmpa.",q:"Tipografia Brasov"},
  {cat:"comida",nm:"Sergiana",m:["gastro"],d:"Cocina de Transilvania en sótanos abovedados, con camareros vestidos de traje típico.",q:"Sergiana Brasov"},
  {cat:"cena",nm:"Bistro de l'Arte",m:["gastro", "romantico"],d:"Cocina rumana moderna en un bistró lleno de arte del casco antiguo.",q:"Bistro de l Arte Brasov"},
  {cat:"cena",nm:"Dei Frati",m:["gastro", "romantico"],d:"Pasta casera italiana en un local pequeño del casco antiguo; reserva.",q:"Dei Frati Brasov"},
  {cat:"cena",nm:"Roata Norocului",m:["gastro"],d:"Cocina rumana de verdad, muy bien valorada (diciembre de 2025).",q:"Roata Norocului Brasov"}
];
DB.sibiu=[
  {cat:"sight",nm:"Plaza Grande de Sibiu",m:["foto"],kind:"plaza",d:"La gran plaza de la ciudad sajona, con casas cuyos tragaluces parecen ojos que te miran desde los tejados.",q:"Piața Mare Sibiu"},
  {cat:"sight",nm:"Plaza Pequeña y Puente de las Mentiras",m:["foto", "romantico"],kind:"puente",d:"La plaza de los gremios y el puente de hierro de 1859 del que, según la leyenda, se cae el que miente.",q:"Bridge of Lies Sibiu"},
  {cat:"sight",nm:"Museo Brukenthal",m:["cultural"],kind:"museo",d:"El palacio barroco del gobernador con su colección de pintura europea, uno de los museos más antiguos del sureste de Europa. Cerrado los lunes; de 10 a 18.",q:"Brukenthal Palace Sibiu"},
  {cat:"sight",nm:"Torre del Consejo de Sibiu",m:["foto"],kind:"mirador",d:"La torre que separa las dos plazas, con mirador sobre los tejados. Confirma el horario.",q:"Council Tower Sibiu"},
  {cat:"sight",nm:"Catedral evangélica de Sibiu",m:["cultural"],kind:"iglesia",d:"La iglesia luterana gótica de la plaza Huet, con el gran órgano y la torre.",q:"Evangelical Cathedral Sibiu"},
  {cat:"sight",nm:"Ciudad baja de Sibiu",m:["foto", "relax"],kind:"barrio",d:"Las calles de casas de colores y pasajes con escaleras bajo la muralla, más tranquilas que la ciudad alta.",q:"Sibiu lower town"},
  {cat:"sight",nm:"Museo ASTRA",m:["cultural", "relax"],kind:"museo",d:"El gran museo al aire libre de la civilización popular, con molinos y casas de madera junto a un lago en el bosque, a 4 km. Confirma el horario.",q:"ASTRA Museum Sibiu"},
  {cat:"desayuno",nm:"Café Wien (Sibiu)",m:["gastro", "relax"],d:"Café vienés sobre la muralla con desayunos, de los huevos benedict al café solo.",q:"Cafe Wien Sibiu"},
  {cat:"desayuno",nm:"Arhiva de Cafea și Ceai",m:["gastro"],d:"Café de entrada pequeña a unos pasos de la plaza Mayor, de los mejores de Sibiu.",q:"Arhiva de Cafea si Ceai Sibiu"},
  {cat:"comida",nm:"La Taifas",m:["gastro"],d:"En la plaza Mayor: ciorbă, guisos y tortillas; mejor de lo que hace pensar el sitio.",q:"La Taifas Sibiu"},
  {cat:"comida",nm:"The Rabbit Hole (Sibiu)",m:["gastro", "relax"],d:"De los más baratos de la plaza Mayor: sopas rumanas y pizza, mirando a la gente pasar.",q:"Rabbit Hole Sibiu"},
  {cat:"cena",nm:"Benjamin Steakhouse",m:["gastro"],d:"Carnes a dos minutos de la plaza Mayor, en una calle tranquila del casco antiguo.",q:"Benjamin Steakhouse Sibiu"},
  {cat:"cena",nm:"La Turn",m:["gastro"],d:"Restaurante en la plaza Mayor, número 1, junto a la torre del Consejo.",q:"La Turn Sibiu"},
  {cat:"copas",nm:"Nod (Piața Mică)",m:["fiesta"],d:"Café de la plaza Pequeña que por la noche se convierte en bar.",q:"Nod Piata Mica Sibiu"}
];
DB.cluj=[
  {cat:"sight",nm:"Plaza de la Unión e iglesia de San Miguel",m:["foto", "cultural"],kind:"plaza",d:"La plaza central con la gran iglesia gótica de San Miguel y la estatua ecuestre de Matías Corvino.",q:"St Michael's Church Cluj"},
  {cat:"sight",nm:"Catedral ortodoxa de Cluj",m:["cultural"],kind:"iglesia",d:"La catedral de la Dormición, de cúpulas y frescos, frente al Teatro Nacional.",q:"Orthodox Cathedral Cluj"},
  {cat:"sight",nm:"Teatro Nacional de Cluj",m:["cultural", "foto"],kind:"monumento",d:"El edificio neobarroco de la ópera y el teatro, en la plaza Avram Iancu.",q:"National Theatre Cluj"},
  {cat:"sight",nm:"Jardín Botánico de Cluj",m:["relax"],kind:"parque",d:"El jardín de la universidad, con jardín japonés e invernaderos. Confirma el horario.",q:"Cluj Botanical Garden"},
  {cat:"sight",nm:"Excursión a la salina de Turda",m:["aventura", "foto"],d:"La antigua mina de sal convertida en parque bajo tierra, con noria y barcas en un lago subterráneo, a 40 minutos. Todos los días desde las 9 (la hora de cierre cambia: confírmala).",q:"Salina Turda"},
  {cat:"atardecer",nm:"Cetățuia de Cluj",m:["romantico", "foto"],kind:"mirador",d:"La colina de la antigua ciudadela austríaca, con la vista de todo el centro al otro lado del río Someș.",q:"Cetățuia Cluj view"},
  {cat:"desayuno",nm:"Olivo Coffee Culture",m:["gastro"],d:"Café de especialidad en una antigua sala con bóveda del centro.",q:"Olivo Cluj"},
  {cat:"desayuno",nm:"Meron (Cluj)",m:["gastro"],d:"Café de especialidad, de los mejor valorados para desayunar.",q:"Meron Cluj"},
  {cat:"comida",nm:"Roots Urban Tastery",m:["gastro"],d:"Café y cocina de temporada, el primer nombre que sale cuando se habla de café en Cluj.",q:"Roots Urban Tastery Cluj"},
  {cat:"cena",nm:"Da Pino (Cluj)",m:["gastro"],d:"Italiano del centro, de los restaurantes mejor valorados de la ciudad.",q:"Da Pino Cluj"},
  {cat:"copas",nm:"Insomnia (Cluj)",m:["fiesta"],d:"Bar que empezó como galería de fotos; de los clásicos de la noche de Cluj.",q:"Insomnia Cluj"},
  {cat:"copas",nm:"Booha Bar",m:["fiesta"],d:"Bar recomendado por la gente de Cluj para salir.",q:"Booha Bar Cluj"}
];
Object.assign(COORDS,{"Iglesia Negra":[45.641,25.58807],"Piața Sfatului":[45.6422,25.58922],"Strada Sforii":[45.63954,25.58859],"Puerta de Catalina":[45.63952,25.5861],"Monte Tâmpa":[45.63417,25.59291],"Excursión al castillo de Bran":[45.51508,25.36724],"Excursión a la fortaleza de Râșnov":[45.59059,25.46938],"La Ceaun":[45.64325,25.59137],"Tipografia (Brașov)":[45.64181,25.59077],"Sergiana":[45.64463,25.58936],"Bistro de l'Arte":[45.64323,25.59074],"Dei Frati":[45.64291,25.58989],"Roata Norocului":[45.64838,25.58326],"Plaza Grande de Sibiu":[45.79678,24.15183],"Plaza Pequeña y Puente de las Mentiras":[45.79832,24.1508],"Museo Brukenthal":[45.79655,24.15066],"Torre del Consejo de Sibiu":[45.79761,24.15213],"Catedral evangélica de Sibiu":[45.79777,24.15008],"Ciudad baja de Sibiu":[45.79903,24.15232],"Museo ASTRA":[45.75378,24.11595],"Café Wien (Sibiu)":[45.7976,24.1495],"Arhiva de Cafea și Ceai":[45.79584,24.15183],"La Taifas":[45.7963,24.15224],"The Rabbit Hole (Sibiu)":[45.79639,24.15247],"Benjamin Steakhouse":[45.79547,24.14985],"La Turn":[45.79759,24.15188],"Nod (Piața Mică)":[45.79819,24.15212],"Plaza de la Unión e iglesia de San Miguel":[46.76997,23.58957],"Catedral ortodoxa de Cluj":[46.77189,23.59631],"Teatro Nacional de Cluj":[46.77013,23.59749],"Jardín Botánico de Cluj":[46.7603,23.587],"Excursión a la salina de Turda":[46.5877,23.78733],"Cetățuia de Cluj":[46.77516,23.57928],"Olivo Coffee Culture":[46.76972,23.59197],"Meron (Cluj)":[46.77286,23.58918],"Roots Urban Tastery":[46.77403,23.62063],"Da Pino (Cluj)":[46.76731,23.59006],"Insomnia (Cluj)":[46.76811,23.5897],"Booha Bar":[46.76374,23.57727]});
Object.assign(KEYCC,{brasov:"RO",sibiu:"RO",cluj:"RO"});
Object.assign(FARES,{brasov:"bus RATBV; a Bran, bus",sibiu:"el centro se hace andando; bus Tursib",cluj:"bus y trolebús CTP"});
Object.assign(CURR,{brasov:{sym:"lei",rate:5,step:5,mult:.6},sibiu:{sym:"lei",rate:5,step:5,mult:.6},cluj:{sym:"lei",rate:5,step:5,mult:.6}});
Object.assign(ALIAS,{brasov:"brasov","brasov rumania":"brasov",kronstadt:"brasov",sibiu:"sibiu",hermannstadt:"sibiu",cluj:"cluj","cluj napoca":"cluj",kolozsvar:"cluj"});
Object.assign(AUXQ,{brasov:"Brașov",sibiu:"Sibiu",cluj:"Cluj-Napoca"});
if(!DESTINOS.some(d=>d.n==="Brașov"))DESTINOS.push({n:"Brașov",c:"Rumanía",fl:"🇷🇴",key:"brasov"});
if(!DESTINOS.some(d=>d.n==="Sibiu"))DESTINOS.push({n:"Sibiu",c:"Rumanía",fl:"🇷🇴",key:"sibiu"});
if(!DESTINOS.some(d=>d.n==="Cluj-Napoca"))DESTINOS.push({n:"Cluj-Napoca",c:"Rumanía",fl:"🇷🇴",key:"cluj"});
Object.assign(TRANSIT,{
  brasov:"El casco viejo se hace andando; al Tâmpa, a pie o en teleférico. A Bran y Râșnov, bus o coche.",
  sibiu:"Las dos plazas y la ciudad baja se hacen andando. Al museo ASTRA, bus o taxi.",
  cluj:"El centro se hace andando; a la Cetățuia, subida a pie. A la salina de Turda, bus o coche.",
});
CLOSED.push([/^museo brukenthal$/i,1,"los lunes"]);
HOURS.unshift([/^museo brukenthal$/i,"10:00","18:00","18:00"]);
DURX.push([/excursi[oó]n al castillo de bran/i,360],[/excursi[oó]n a la fortaleza de r[aâ][sș]nov/i,240],[/excursi[oó]n a la salina de turda/i,300]);
Object.assign(INFO_MAS.best,{brasov:["May – Sep","20° – 25°"],sibiu:["May – Sep","20° – 26°"],cluj:["May – Sep","20° – 26°"]});
Object.assign(INFO_MAS.cur,{brasov:"Leu rumano (lei)",sibiu:"Leu rumano (lei)",cluj:"Leu rumano (lei)"});
Object.assign(GUIDE_REV,{brasov:"nov. 2026",sibiu:"nov. 2026",cluj:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Sofía, Plovdiv y Belgrado — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.sofia=[
  {cat:"sight",nm:"Catedral de Alejandro Nevski de Sofía",m:["cultural", "foto"],kind:"iglesia",d:"La gran catedral neobizantina de cúpulas doradas, símbolo de la ciudad; entrada libre. En la cripta, el museo de iconos de la Galería Nacional (de martes a domingo, de 10 a 18).",q:"Alexander Nevsky Cathedral Sofia"},
  {cat:"sight",nm:"Rotonda de San Jorge (Sofía)",m:["cultural", "foto"],kind:"iglesia",d:"La iglesia de ladrillo del siglo IV, la construcción más antigua de la ciudad, en un patio entre edificios oficiales, con frescos medievales.",q:"Rotunda of St George Sofia"},
  {cat:"sight",nm:"Iglesia rusa de San Nicolás",m:["foto", "cultural"],kind:"iglesia",d:"La pequeña iglesia de cúpulas doradas y fachada de azulejos de estilo moscovita.",q:"Russian Church Sofia"},
  {cat:"sight",nm:"Bulevar Vitosha",m:["compras", "gastro"],kind:"barrio",d:"La calle peatonal de tiendas y terrazas, con la montaña Vitosha al fondo.",q:"Vitosha Boulevard Sofia"},
  {cat:"sight",nm:"Mezquita Banya Bashi y Baños Centrales",m:["foto", "cultural"],kind:"monumento",d:"La mezquita otomana del siglo XVI y, al lado, el edificio de los antiguos baños minerales, junto a una fuente de agua caliente de la que bebe la gente.",q:"Banya Bashi Mosque Sofia"},
  {cat:"sight",nm:"Excursión al monasterio de Rila",m:["cultural", "foto"],d:"El monasterio de franjas rojas y blancas en el valle de las montañas de Rila, Patrimonio de la Humanidad, a dos horas.",q:"Rila Monastery"},
  {cat:"sight",nm:"Excursión a la iglesia de Boyana",m:["cultural"],d:"La iglesia medieval de frescos de 1259, Patrimonio de la Humanidad, al pie del Vitosha. Confirma el horario.",q:"Boyana Church"},
  {cat:"desayuno",nm:"Furna",m:["gastro"],d:"Panadería moderna con banitsa (hojaldre de queso) de muchos rellenos y buen café: el desayuno búlgaro.",q:"Furna bakery Sofia banitsa"},
  {cat:"desayuno",nm:"Mekitsa & Coffee",m:["gastro"],d:"La mejor mekitsa (masa frita) de la ciudad, en la calle Graf Ignatiev.",q:"Mekitsa and Coffee Sofia"},
  {cat:"comida",nm:"Divaka",m:["gastro"],d:"Cadena sencilla y barata de cocina búlgara: pide los huevos a la Panagyurishte.",q:"Divaka Sofia"},
  {cat:"cena",nm:"Moma Bulgarian Food and Wine",m:["gastro"],d:"El más recomendado para cocina búlgara y vino del país, en la calle Solunska.",q:"Moma Sofia"},
  {cat:"cena",nm:"Hadjidraganovite Kashti",m:["gastro", "fiesta"],d:"Casas de estilo antiguo con cocina búlgara tradicional y música en directo.",q:"Hadjidraganovite Kashti Sofia"},
  {cat:"cena",nm:"Manastirska Magernitsa",m:["gastro"],d:"Recetas de monasterio en una casa con jardín, de los clásicos de la cocina búlgara.",q:"Manastirska Magernitsa Sofia"}
];
DB.plovdiv=[
  {cat:"sight",nm:"Teatro romano de Plovdiv",m:["cultural", "foto"],kind:"ruinas",d:"El teatro de mármol del siglo II, uno de los mejor conservados del mundo, todavía con conciertos en verano. Confirma el horario (las fuentes no coinciden).",q:"Plovdiv Roman Theatre"},
  {cat:"sight",nm:"Ciudad vieja de Plovdiv",m:["foto", "cultural"],kind:"barrio",d:"Las colinas de casas del renacimiento búlgaro, con miradores de madera de colores y calles empedradas.",q:"Old Town Plovdiv houses"},
  {cat:"sight",nm:"Kapana",m:["fiesta", "gastro", "foto"],kind:"barrio",d:"El barrio de «la trampa», de calles estrechas llenas de galerías, murales, bares y cafés.",q:"Kapana Plovdiv"},
  {cat:"sight",nm:"Estadio romano de Plovdiv",m:["cultural"],kind:"ruinas",d:"La curva de las gradas del estadio romano, medio enterrada bajo la calle peatonal.",q:"Roman Stadium Plovdiv"},
  {cat:"sight",nm:"Calle Knyaz Alexander I",m:["compras"],kind:"barrio",d:"La larga calle peatonal del centro, entre la plaza principal y el estadio romano.",q:"Knyaz Alexander I street Plovdiv"},
  {cat:"sight",nm:"Excursión al monasterio de Bachkovo",m:["cultural", "relax"],d:"El segundo monasterio más grande de Bulgaria, en las montañas Ródope, a 40 minutos.",q:"Bachkovo Monastery"},
  {cat:"atardecer",nm:"Nebet Tepe",m:["romantico", "foto"],kind:"mirador",d:"La colina de las ruinas de la fortaleza tracia, con la vista de toda la ciudad y sus siete colinas.",q:"Nebet Tepe Plovdiv"},
  {cat:"comida",nm:"Pavazh",m:["gastro"],d:"Platos búlgaros de siempre con una vuelta, en el barrio de Kapana.",q:"Pavazh Plovdiv"},
  {cat:"cena",nm:"Hemingway (Plovdiv)",m:["gastro", "romantico"],d:"El restaurante mejor valorado de la ciudad, junto al centro.",q:"Hemingway Plovdiv"},
  {cat:"cena",nm:"Philippopolis (restaurante-galería)",m:["gastro", "romantico"],d:"Cocina cuidada en una casa-galería con jardín de la ciudad vieja; de 10 a medianoche.",q:"Philippopolis gallery Plovdiv"},
  {cat:"copas",nm:"Rahat Tepe",m:["fiesta", "relax"],d:"Terraza de cerveza en la ladera de la colina Nebet, con sitio para cientos de personas en verano.",q:"Rahat Tepe Plovdiv"},
  {cat:"copas",nm:"Cat and Mouse (Kapana)",m:["fiesta"],d:"Bar de cerveza artesana con más de 100 cervezas búlgaras y europeas.",q:"Cat and Mouse Plovdiv"}
];
DB.belgrado=[
  {cat:"sight",nm:"Fortaleza de Belgrado",m:["cultural", "foto"],kind:"monumento",d:"La fortaleza sobre la confluencia del Sava y el Danubio, con murallas, puertas y el parque Kalemegdan; entrada libre.",q:"Belgrade Fortress Kalemegdan"},
  {cat:"sight",nm:"Templo de San Sava",m:["cultural", "foto"],kind:"iglesia",d:"Una de las mayores iglesias ortodoxas del mundo, de mármol blanco, con la cripta y la cúpula cubiertas de mosaicos dorados.",q:"Temple of Saint Sava Belgrade"},
  {cat:"sight",nm:"Knez Mihailova",m:["compras", "foto"],kind:"barrio",d:"La calle peatonal principal, de edificios del XIX, desde la plaza de la República hasta Kalemegdan.",q:"Knez Mihailova Belgrade"},
  {cat:"sight",nm:"Skadarlija",m:["gastro", "fiesta"],kind:"barrio",d:"La calle empedrada de la bohemia, con tabernas (kafanas) y música en directo.",q:"Skadarlija Belgrade"},
  {cat:"sight",nm:"Museo de Yugoslavia",m:["cultural"],kind:"museo",d:"La Casa de las Flores con la tumba de Tito y los regalos de medio mundo. Cerrado los lunes (las fuentes no coinciden sobre el martes: confírmalo).",q:"Museum of Yugoslavia House of Flowers"},
  {cat:"sight",nm:"Museo Nikola Tesla",m:["cultural", "aventura"],kind:"museo",d:"El museo del inventor, con sus aparatos funcionando y la urna con sus cenizas, con visitas guiadas. Confirma horarios.",q:"Nikola Tesla Museum Belgrade"},
  {cat:"sight",nm:"Zemun",m:["foto", "gastro", "relax"],kind:"barrio",d:"El antiguo pueblo austrohúngaro junto al Danubio, con la torre Gardoš y restaurantes de pescado en la orilla.",q:"Zemun Gardoš tower"},
  {cat:"atardecer",nm:"Mirador de Kalemegdan",m:["romantico", "foto"],kind:"mirador",d:"El borde de la fortaleza sobre la confluencia de los dos ríos, el atardecer clásico de Belgrado.",q:"Kalemegdan sunset confluence"},
  {cat:"desayuno",nm:"Ćiribu Ćiriba",m:["gastro"],d:"Uštipci (buñuelos) para desayunar en Zemun, el barrio de casas bajas junto al Danubio, como recomienda Lonely Planet.",q:"Ciribu Ciriba Belgrade"},
  {cat:"desayuno",nm:"Smokvica (Dorćol)",m:["gastro", "relax"],d:"Brunch en Dorćol que por la noche se vuelve bar de vinos.",q:"Smokvica Belgrade"},
  {cat:"comida",nm:"Stara Hercegovina",m:["gastro"],d:"Cocina de la región, contundente y casera.",q:"Stara Hercegovina Belgrade"},
  {cat:"cena",nm:"Tri Šešira",m:["gastro", "fiesta"],d:"La kafana de Skadarlija abierta desde 1864, con cocina serbia y tamburica en directo.",q:"Tri Sesira Skadarlija"},
  {cat:"cena",nm:"Dva Jelena",m:["gastro", "fiesta"],d:"Restaurante y bar en el centro de Skadarlija: ćevapi, pljeskavica, sarma.",q:"Dva Jelena Skadarlija"},
  {cat:"cena",nm:"Langouste",m:["gastro", "romantico"],lux:true,d:"La primera estrella Michelin de Belgrado (2025), en Kosančićev venac sobre el río. Reserva.",q:"Langouste Belgrade"},
  {cat:"copas",nm:"Bar Central (Belgrado)",m:["fiesta"],d:"Entre Skadarlija y Dorćol, de los que mejor hacen cócteles en Belgrado.",q:"Bar Central Belgrade"},
  {cat:"copas",nm:"Rakia Bar",m:["fiesta", "gastro"],d:"Para probar rakija de varias frutas antes de ir a cenar a una kafana.",q:"Rakia Bar Belgrade"}
];
Object.assign(COORDS,{"Catedral de Alejandro Nevski de Sofía":[42.69581,23.33279],"Rotonda de San Jorge (Sofía)":[42.69691,23.32285],"Iglesia rusa de San Nicolás":[42.69569,23.32893],"Bulevar Vitosha":[42.69435,23.32097],"Mezquita Banya Bashi y Baños Centrales":[42.6995,23.32257],"Excursión al monasterio de Rila":[42.1333,23.34019],"Excursión a la iglesia de Boyana":[42.64462,23.26619],"Furna":[42.69925,23.31618],"Mekitsa & Coffee":[42.69087,23.32551],"Divaka":[42.69305,23.32124],"Moma Bulgarian Food and Wine":[42.693,23.31892],"Hadjidraganovite Kashti":[42.70659,23.32261],"Manastirska Magernitsa":[42.68934,23.3246],"Teatro romano de Plovdiv":[42.14699,24.7511],"Ciudad vieja de Plovdiv":[42.14986,24.75265],"Kapana":[42.14927,24.74891],"Estadio romano de Plovdiv":[42.14774,24.748],"Calle Knyaz Alexander I":[42.14478,24.74941],"Excursión al monasterio de Bachkovo":[41.94195,24.8495],"Nebet Tepe":[42.15131,24.75199],"Pavazh":[42.14914,24.74879],"Hemingway (Plovdiv)":[42.1438,24.75002],"Philippopolis (restaurante-galería)":[42.14831,24.75047],"Rahat Tepe":[42.15091,24.75302],"Cat and Mouse (Kapana)":[42.14924,24.74907],"Fortaleza de Belgrado":[44.8235,20.44976],"Templo de San Sava":[44.79805,20.46919],"Knez Mihailova":[44.81795,20.45686],"Skadarlija":[44.8181,20.46476],"Museo de Yugoslavia":[44.78802,20.45231],"Museo Nikola Tesla":[44.8051,20.4707],"Zemun":[44.84832,20.40973],"Mirador de Kalemegdan":[44.82303,20.44771],"Ćiribu Ćiriba":[44.84442,20.41529],"Smokvica (Dorćol)":[44.82162,20.4573],"Stara Hercegovina":[44.81877,20.47428],"Tri Šešira":[44.81815,20.46462],"Dva Jelena":[44.8175,20.4641],"Langouste":[44.81772,20.45077],"Bar Central (Belgrado)":[44.82093,20.45633],"Rakia Bar":[44.81777,20.46012]});
Object.assign(LOCALES,{BG:{...LOCALES.GR,n:"Bulgaria"},RS:{...LOCALES.HR,n:"Serbia"}});
Object.assign(KEYCC,{sofia:"BG",plovdiv:"BG",belgrado:"RS"});
Object.assign(FARES,{sofia:"metro, tranvía y bus",plovdiv:"el centro se hace andando; bus urbano",belgrado:"bus, tranvía y trolebús GSP"});
Object.assign(CURR,{sofia:{eur:1,mult:.6},plovdiv:{eur:1,mult:.55},belgrado:{sym:"din",rate:117,step:100,mult:.6}});
Object.assign(ALIAS,{sofia:"sofia","sofia bulgaria":"sofia",plovdiv:"plovdiv","plovdiv bulgaria":"plovdiv",belgrado:"belgrado",belgrade:"belgrado",beograd:"belgrado"});
Object.assign(AUXQ,{sofia:"Sofia",plovdiv:"Plovdiv",belgrado:"Belgrade"});
if(!DESTINOS.some(d=>d.n==="Sofía"))DESTINOS.push({n:"Sofía",c:"Bulgaria",fl:"🇧🇬",key:"sofia"});
if(!DESTINOS.some(d=>d.n==="Plovdiv"))DESTINOS.push({n:"Plovdiv",c:"Bulgaria",fl:"🇧🇬",key:"plovdiv"});
if(!DESTINOS.some(d=>d.n==="Belgrado"))DESTINOS.push({n:"Belgrado",c:"Serbia",fl:"🇷🇸",key:"belgrado"});
Object.assign(TRANSIT,{
  sofia:"El centro se hace andando; metro para lo demás. A Rila, excursión o coche; a Boyana, bus o taxi.",
  plovdiv:"Todo el centro, la ciudad vieja y Kapana se hacen andando (con cuestas en las colinas).",
  belgrado:"El centro, Kalemegdan y Skadarlija se hacen andando; a Zemun, bus o paseo junto al río; al Museo de Yugoslavia, trolebús.",
});
CLOSED.push([/^museo de yugoslavia$/i,1,"los lunes"]);
DURX.push([/excursi[oó]n al monasterio de rila/i,540],[/excursi[oó]n a la iglesia de boyana/i,180],[/excursi[oó]n al monasterio de bachkovo/i,300]);
Object.assign(INFO_MAS.country,{"Bulgaria":["Búlgaro (alfabeto cirílico)","Tipo C y F · 230V"],"Serbia":["Serbio (alfabetos cirílico y latino)","Tipo C y F · 230V"]});
Object.assign(INFO_MAS.best,{sofia:["May – Jun · Sep","20° – 27°"],plovdiv:["May – Jun · Sep","23° – 30°"],belgrado:["May – Jun · Sep","22° – 28°"]});
Object.assign(INFO_MAS.cur,{sofia:"Euro (€)",plovdiv:"Euro (€)",belgrado:"Dinar serbio (din)"});
BOOK.push([/^langouste$/i,"unos días antes",""]);
Object.assign(GUIDE_REV,{sofia:"nov. 2026",plovdiv:"nov. 2026",belgrado:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Novi Sad, Sarajevo y Mostar — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.novisad=[
  {cat:"sight",nm:"Fortaleza de Petrovaradin",m:["foto", "cultural", "romantico"],kind:"mirador",d:"La gran fortaleza austríaca sobre el Danubio, con la torre del «reloj borracho», de agujas al revés (la grande marca las horas) para que se viera desde el río. Se llega cruzando a pie el puente.",q:"Petrovaradin Fortress clock tower"},
  {cat:"sight",nm:"Plaza de la Libertad (Novi Sad)",m:["foto"],kind:"plaza",d:"La plaza central con el ayuntamiento neorrenacentista y la iglesia católica del Nombre de María.",q:"Trg slobode Novi Sad"},
  {cat:"sight",nm:"Calle Zmaj Jovina",m:["compras", "gastro"],kind:"barrio",d:"La calle peatonal de casas de colores del XIX entre la plaza y la calle Dunavska.",q:"Zmaj Jovina Novi Sad"},
  {cat:"sight",nm:"Sinagoga de Novi Sad",m:["cultural", "foto"],kind:"monumento",d:"La gran sinagoga modernista de 1909, hoy también sala de conciertos.",q:"Novi Sad Synagogue"},
  {cat:"sight",nm:"Parque del Danubio",m:["relax"],kind:"parque",d:"El parque romántico del centro, con lago, puentecillos y sauces.",q:"Dunavski park Novi Sad"},
  {cat:"sight",nm:"Excursión a Sremski Karlovci",m:["cultural", "gastro", "foto"],d:"El pueblo barroco de las bodegas del vino Bermet, con la catedral ortodoxa y el patriarcado, a 20 minutos en bus.",q:"Sremski Karlovci"},
  {cat:"copas",nm:"Laze Telečkog",m:["fiesta"],d:"La calle de los bares y terrazas del centro, animada por la noche.",q:"Laze Telečkog Novi Sad"},
  {cat:"desayuno",nm:"Wake Up Juice Bar",m:["gastro"],d:"Desayunos (tostadas, huevos, dulces) en el patio de Katolička porta, con terraza al casco antiguo.",q:"Wake Up Novi Sad"},
  {cat:"desayuno",nm:"Kafeterija (Kralja Aleksandra)",m:["gastro"],d:"Café de especialidad con desayunos todo el día en la calle peatonal.",q:"Kafeterija Novi Sad"},
  {cat:"comida",nm:"Veliki (Novi Sad)",m:["gastro"],d:"Café-restaurante en una casa antigua del casco histórico, bueno para comer a mediodía.",q:"Veliki Novi Sad"},
  {cat:"cena",nm:"Sokače",m:["gastro"],d:"Carne a la serbia de las de antes en un patio pequeño, a unos minutos de la sinagoga.",q:"Sokace Novi Sad"},
  {cat:"copas",nm:"Radio Café (Novi Sad)",m:["fiesta"],d:"Café-bar lleno de radios antiguas.",q:"Radio Cafe Novi Sad"}
];
DB.sarajevo=[
  {cat:"sight",nm:"Baščaršija",m:["foto", "gastro", "compras"],kind:"barrio",d:"El viejo bazar otomano, con la fuente de madera Sebilj, talleres de cobre y casas de ćevapi y café bosnio.",q:"Baščaršija Sebilj Sarajevo"},
  {cat:"sight",nm:"Mezquita de Gazi Husrev-beg",m:["cultural"],kind:"iglesia",d:"La gran mezquita otomana del siglo XVI con su patio y fuente de abluciones; se visita fuera de las horas de oración.",q:"Gazi Husrev-beg Mosque"},
  {cat:"sight",nm:"Puente Latino",m:["cultural", "foto"],kind:"puente",d:"El puente otomano junto al que mataron al archiduque Francisco Fernando en 1914.",q:"Latin Bridge Sarajevo"},
  {cat:"sight",nm:"Ayuntamiento de Sarajevo (Vijećnica)",m:["cultural", "foto"],kind:"monumento",d:"El edificio neomorisco de la antigua biblioteca nacional, quemada en 1992 y reconstruida.",q:"Vijećnica Sarajevo"},
  {cat:"sight",nm:"Catedral del Sagrado Corazón (Sarajevo)",m:["cultural"],kind:"iglesia",d:"La catedral católica neogótica de la calle Ferhadija.",q:"Sacred Heart Cathedral Sarajevo"},
  {cat:"sight",nm:"Túnel de la Esperanza",m:["cultural"],kind:"museo",d:"El tramo conservado del túnel bajo el aeropuerto por el que entraba todo en la ciudad sitiada, con su museo, junto a Butmir. Todos los días; confirma el horario.",q:"Tunnel of Hope Sarajevo"},
  {cat:"sight",nm:"Teleférico del Trebević",m:["foto", "aventura"],kind:"mirador",d:"El teleférico reabierto a la montaña olímpica, con la pista de bobsleigh abandonada y llena de grafitis. Confirma el horario.",q:"Trebević cable car Sarajevo"},
  {cat:"atardecer",nm:"Fortaleza Amarilla (Žuta tabija)",m:["romantico", "foto"],kind:"mirador",d:"El bastión sobre el valle, con la ciudad iluminándose abajo y la llamada a la oración desde los minaretes.",q:"Žuta tabija Sarajevo sunset"},
  {cat:"comida",nm:"Ćevabdžinica Željo",m:["gastro"],d:"Los ćevapi más famosos de Sarajevo, con somun, cebolla y kajmak; se comen con la mano.",q:"Zeljo cevapi Sarajevo"},
  {cat:"comida",nm:"Buregdžinica Bosna",m:["gastro"],d:"Burek de carne enrollado en espiral y otras pitas, recién salidos del horno.",q:"Buregdzinica Bosna Sarajevo"},
  {cat:"cena",nm:"Nanina Kuhinja",m:["gastro"],d:"Cocina casera bosnia sentado: pimientos y verduras rellenos (dolma) y guisos.",q:"Nanina Kuhinja Sarajevo"},
  {cat:"copas",nm:"Caffe Tito",m:["fiesta", "cultural"],d:"El bar dedicado a Tito, con jeeps y recuerdos yugoslavos en el patio, junto al museo de historia.",q:"Caffe Tito Sarajevo"}
];
DB.mostar=[
  {cat:"sight",nm:"Puente Viejo de Mostar",m:["foto", "romantico", "cultural"],kind:"puente",d:"El puente otomano de 1566 sobre el Neretva, destruido en 1993 y reconstruido en 2004; en verano, los saltadores se tiran desde lo alto.",q:"Stari Most Mostar"},
  {cat:"sight",nm:"Kujundžiluk",m:["compras", "foto"],kind:"barrio",d:"La calle empedrada del bazar junto al puente, con tiendas de cobre y alfombras.",q:"Kujundžiluk Mostar"},
  {cat:"sight",nm:"Mezquita de Koski Mehmed Pasha",m:["foto", "cultural"],kind:"iglesia",d:"La mezquita del siglo XVII junto al río, con la vista clásica del puente desde su patio y su minarete. Confirma el horario.",q:"Koski Mehmed Pasha Mosque Mostar"},
  {cat:"sight",nm:"Excursión a Blagaj",m:["cultural", "foto", "relax"],d:"El monasterio derviche de 1520 al pie del acantilado, junto al manantial del Buna, a 20 minutos. Abre todos los días desde las 8:30; ropa que tape hombros y piernas.",q:"Blagaj Tekke"},
  {cat:"sight",nm:"Excursión a las cascadas de Kravica",m:["relax", "foto", "aventura"],d:"Las cascadas en anfiteatro de toba sobre una laguna, a 40 minutos; bañarse, solo de junio a septiembre.",q:"Kravica waterfall"},
  {cat:"sight",nm:"Excursión a Počitelj",m:["foto", "cultural"],d:"El pueblo-fortaleza otomano escalonado sobre el Neretva, a 30 minutos.",q:"Počitelj"},
  {cat:"desayuno",nm:"Café de Alma",m:["gastro", "cultural"],d:"Café pequeño del casco viejo que tuesta su café y te enseña a tomar el café bosnio.",q:"Cafe de Alma Mostar"},
  {cat:"comida",nm:"Food House Mostar",m:["gastro"],d:"En un callejón tranquilo junto al puente: falafel y comida rápida bien hecha.",q:"Food House Mostar"},
  {cat:"cena",nm:"Hindin Han",m:["gastro", "romantico"],d:"Parrilla bosnia frente al puente Torcido, de los mejor valorados y a buen precio.",q:"Hindin Han Mostar"},
  {cat:"cena",nm:"Konoba Taurus",m:["gastro", "romantico"],d:"Casa de piedra con dos terrazas sobre el Neretva, con vistas al bazar y al puente.",q:"Konoba Taurus Mostar"},
  {cat:"comida",nm:"Tima-Irma",m:["gastro"],d:"Restaurante familiar de más de 30 años con vistas al puente.",q:"Tima Irma Mostar"}
];
Object.assign(COORDS,{"Fortaleza de Petrovaradin":[45.25216,19.86383],"Plaza de la Libertad (Novi Sad)":[45.25512,19.84503],"Calle Zmaj Jovina":[45.25617,19.84703],"Sinagoga de Novi Sad":[45.25306,19.8408],"Parque del Danubio":[45.2552,19.85106],"Excursión a Sremski Karlovci":[45.18603,19.95714],"Laze Telečkog":[45.25662,19.84564],"Wake Up Juice Bar":[45.25606,19.84562],"Kafeterija (Kralja Aleksandra)":[45.25453,19.84441],"Veliki (Novi Sad)":[45.25845,19.84626],"Sokače":[45.25479,19.83945],"Radio Café (Novi Sad)":[45.25769,19.8431],"Baščaršija":[43.85871,18.43179],"Mezquita de Gazi Husrev-beg":[43.85915,18.429],"Puente Latino":[43.85763,18.42893],"Ayuntamiento de Sarajevo (Vijećnica)":[43.85917,18.43335],"Catedral del Sagrado Corazón (Sarajevo)":[43.85943,18.42536],"Túnel de la Esperanza":[43.82461,18.34083],"Teleférico del Trebević":[43.83744,18.45191],"Fortaleza Amarilla (Žuta tabija)":[43.86146,18.43772],"Ćevabdžinica Željo":[43.85885,18.42981],"Buregdžinica Bosna":[43.85888,18.42369],"Nanina Kuhinja":[43.85868,18.4303],"Caffe Tito":[43.85474,18.40083],"Puente Viejo de Mostar":[43.33726,17.81504],"Kujundžiluk":[43.33782,17.81546],"Mezquita de Koski Mehmed Pasha":[43.33867,17.81478],"Excursión a Blagaj":[43.2572,17.90308],"Excursión a las cascadas de Kravica":[43.15615,17.60789],"Excursión a Počitelj":[43.13458,17.73196],"Café de Alma":[43.33742,17.81425],"Food House Mostar":[43.33754,17.81358],"Hindin Han":[43.33676,17.81381],"Konoba Taurus":[43.33673,17.81296],"Tima-Irma":[43.33714,17.81399]});
Object.assign(LOCALES,{BA:{...LOCALES.HR,n:"Bosnia y Herzegovina"}});
Object.assign(KEYCC,{novisad:"RS",sarajevo:"BA",mostar:"BA"});
Object.assign(FARES,{novisad:"bus urbano",sarajevo:"tranvía y bus GRAS",mostar:"el centro se hace andando"});
Object.assign(CURR,{novisad:{sym:"din",rate:117,step:100,mult:.55},sarajevo:{sym:"KM",rate:1.96,step:1,mult:.55},mostar:{sym:"KM",rate:1.96,step:1,mult:.55}});
Object.assign(ALIAS,{novisad:"novisad","novi sad":"novisad",sarajevo:"sarajevo",mostar:"mostar","mostar bosnia":"mostar"});
Object.assign(AUXQ,{novisad:"Novi Sad",sarajevo:"Sarajevo",mostar:"Mostar"});
if(!DESTINOS.some(d=>d.n==="Novi Sad"))DESTINOS.push({n:"Novi Sad",c:"Serbia",fl:"🇷🇸",key:"novisad"});
if(!DESTINOS.some(d=>d.n==="Sarajevo"))DESTINOS.push({n:"Sarajevo",c:"Bosnia y Herzegovina",fl:"🇧🇦",key:"sarajevo"});
if(!DESTINOS.some(d=>d.n==="Mostar"))DESTINOS.push({n:"Mostar",c:"Bosnia y Herzegovina",fl:"🇧🇦",key:"mostar"});
Object.assign(TRANSIT,{
  novisad:"El centro se hace andando; a Petrovaradin, cruzando el puente a pie. A Sremski Karlovci, bus.",
  sarajevo:"La ciudad vieja se hace andando; el tranvía recorre el valle hasta el oeste. Al Túnel de la Esperanza, tranvía y taxi o excursión.",
  mostar:"El casco viejo se hace andando, con empedrado resbaladizo. A Blagaj, Počitelj y Kravica, coche o excursión.",
});
DURX.push([/excursi[oó]n a sremski karlovci/i,300],[/excursi[oó]n a blagaj/i,180],[/excursi[oó]n a las cascadas de kravica/i,300],[/excursi[oó]n a po[cč]itelj/i,180],[/^t[uú]nel de la esperanza$/i,150]);
Object.assign(INFO_MAS.country,{"Bosnia y Herzegovina":["Bosnio, croata y serbio","Tipo C y F · 230V"]});
Object.assign(INFO_MAS.best,{novisad:["May – Jun · Sep","22° – 28°"],sarajevo:["May – Jun · Sep","20° – 26°"],mostar:["May – Jun · Sep – Oct","24° – 32°"]});
Object.assign(INFO_MAS.cur,{novisad:"Dinar serbio (din)",sarajevo:"Marco convertible (KM)",mostar:"Marco convertible (KM)"});
Object.assign(GUIDE_REV,{novisad:"nov. 2026",sarajevo:"nov. 2026",mostar:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Kotor, Budva y Tirana — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.kotor=[
  {cat:"sight",nm:"Murallas y fortaleza de San Juan (Kotor)",m:["aventura", "foto"],kind:"mirador",d:"La subida por las murallas zigzagueantes, unos 1.350 escalones, hasta la fortaleza sobre la bahía. Con entrada; de mayo a septiembre, de 7 a 20 (en marzo y abril, 8-18; en octubre y noviembre, 8-17). Sube temprano: no hay sombra.",q:"Kotor fortress walls bay view"},
  {cat:"sight",nm:"Casco antiguo de Kotor",m:["foto", "romantico"],kind:"barrio",d:"La ciudad amurallada veneciana entre la bahía y la montaña, Patrimonio de la Humanidad, de plazas y callejones llenos de gatos.",q:"Kotor Old Town"},
  {cat:"sight",nm:"Catedral de San Trifón",m:["cultural"],kind:"iglesia",d:"La catedral románica de 1166, con dos torres y un tesoro de relicarios.",q:"Cathedral of Saint Tryphon Kotor"},
  {cat:"sight",nm:"Excursión a Perast y Nuestra Señora de las Rocas",m:["foto", "romantico", "cultural"],d:"El pueblo barroco de palacios de capitanes y, enfrente, el islote artificial con su iglesia, al que se va en barca desde el muelle, a 20 minutos de Kotor.",q:"Our Lady of the Rocks Perast"},
  {cat:"cena",nm:"Konoba Scala Santa",m:["gastro", "romantico"],d:"De los restaurantes más antiguos de Kotor, en pleno casco viejo: langosta, mejillones y pescado del día. Reserva.",q:"Konoba Scala Santa Kotor"},
  {cat:"comida",nm:"BBQ Tanjga",m:["gastro"],d:"Parrilla familiar sin adornos justo fuera de las murallas: pljeskavica y ćevapi, una institución local.",q:"BBQ Tanjga Kotor"},
  {cat:"comida",nm:"Konoba Roma (Kotor)",m:["gastro"],d:"Taberna del casco antiguo con cocina de la bahía.",q:"Konoba Roma Kotor"},
  {cat:"cena",nm:"Galion (Kotor)",m:["gastro", "romantico"],lux:true,d:"Restaurante elegante sobre el agua, frente a las murallas, más caro que la media.",q:"Galion Kotor"}
];
DB.budva=[
  {cat:"sight",nm:"Ciudad vieja de Budva",m:["foto", "fiesta"],kind:"barrio",d:"La pequeña ciudad amurallada sobre el mar, de calles de piedra, iglesias y terrazas.",q:"Budva Old Town"},
  {cat:"sight",nm:"Ciudadela de Budva",m:["foto", "cultural"],kind:"monumento",d:"La fortaleza en la punta de la ciudad vieja, con vistas a la isla de San Nicolás. Confirma el horario.",q:"Citadela Budva"},
  {cat:"sight",nm:"Playa de Mogren",m:["relax", "foto"],kind:"playa",d:"Dos calas de arena bajo el acantilado, a las que se llega por un camino junto a las rocas desde la ciudad vieja.",q:"Mogren beach Budva"},
  {cat:"sight",nm:"Paseo marítimo de Budva",m:["fiesta", "relax"],kind:"playa",d:"El paseo de la playa larga de la ciudad, con bares y restaurantes.",q:"Budva promenade Slovenska plaza"},
  {cat:"sight",nm:"Playa de Jaz",m:["relax"],kind:"playa",d:"La gran playa al oeste de Budva, a 10 minutos, más tranquila que la de la ciudad.",q:"Jaz beach Budva"},
  {cat:"sight",nm:"Excursión a Sveti Stefan",m:["foto", "romantico"],d:"El islote-pueblo de piedra unido por un istmo, hoy hotel de lujo (reabierto en julio de 2026); su playa pública y la vista desde la carretera, a 20 minutos.",q:"Sveti Stefan"},
  {cat:"cena",nm:"Jadran kod Krsta",m:["gastro"],d:"Pescado y cocina de la costa en el paseo marítimo desde hace más de 40 años, con música en directo.",q:"Jadran kod Krsta Budva"},
  {cat:"comida",nm:"Konoba Stari Grad (Budva)",m:["gastro"],d:"Restaurante tradicional montenegrino tras una fachada de piedra del casco antiguo.",q:"Konoba Stari Grad Budva"},
  {cat:"copas",nm:"Casper Bar",m:["fiesta", "relax"],d:"Bar de jazz del casco antiguo frente al museo arqueológico, con terraza bajo limoneros y pinos.",q:"Casper Bar Budva"},
  {cat:"cena",nm:"Mogren 2",m:["gastro", "romantico"],d:"Restaurante junto al mar, a un paseo por el camino de la costa desde el casco antiguo.",q:"Mogren Budva"}
];
DB.tirana=[
  {cat:"sight",nm:"Plaza Skanderbeg",m:["foto"],kind:"plaza",d:"La gran plaza peatonal de la capital, con la estatua del héroe nacional, la ópera y el Museo Nacional.",q:"Skanderbeg Square Tirana"},
  {cat:"sight",nm:"Mezquita Et'hem Bey",m:["cultural", "foto"],kind:"iglesia",d:"La pequeña mezquita del siglo XVIII con frescos de árboles y cascadas, junto a la torre del reloj.",q:"Et'hem Bey Mosque"},
  {cat:"sight",nm:"Bunk'Art 2",m:["cultural"],kind:"museo",d:"El búnker antinuclear del Ministerio del Interior convertido en museo de la policía secreta comunista, en el centro. De 9:30 a 18 (viernes y sábado, hasta las 20).",q:"Bunk'Art 2 Tirana"},
  {cat:"sight",nm:"Bunk'Art 1",m:["cultural", "aventura"],kind:"museo",d:"El enorme búnker de Enver Hoxha en la colina, cinco pisos bajo tierra con exposición y arte. De miércoles a domingo, de 9:30 a 16.",q:"Bunk'Art 1 Tirana"},
  {cat:"sight",nm:"Pirámide de Tirana",m:["foto"],kind:"monumento",d:"El antiguo mausoleo de Hoxha, renovado como centro tecnológico, con escaleras para subir a lo alto.",q:"Pyramid of Tirana"},
  {cat:"sight",nm:"Blloku",m:["fiesta", "gastro", "compras"],kind:"barrio",d:"El antiguo barrio prohibido de los dirigentes comunistas, hoy de bares, cafés y restaurantes.",q:"Blloku Tirana"},
  {cat:"sight",nm:"Teleférico Dajti Ekspres",m:["aventura", "foto"],kind:"mirador",d:"El teleférico al monte Dajti, con toda la ciudad a los pies. Confirma el horario.",q:"Dajti Ekspres cable car"},
  {cat:"sight",nm:"Excursión a Krujë",m:["cultural", "foto"],d:"El castillo de Skanderbeg y el viejo bazar de madera en la montaña, a 45 minutos.",q:"Krujë castle bazaar"},
  {cat:"comida",nm:"Piceri Era",m:["gastro"],d:"Cocina albanesa tradicional con producto local en el Blloku; de los favoritos de la gente de aquí.",q:"Era restaurant Tirana"},
  {cat:"cena",nm:"Oda (Tirana)",m:["gastro", "cultural"],d:"Restaurante-museo de cocina albanesa tradicional, decorado con objetos de las costumbres del país.",q:"Oda restaurant Tirana"},
  {cat:"cena",nm:"Mullixhiu",m:["gastro", "romantico"],lux:true,d:"Cocina albanesa de la granja a la mesa con harina de su propio molino; para una cena especial. Reserva.",q:"Mullixhiu Tirana"},
  {cat:"cena",nm:"Artigiano (Tirana)",m:["gastro"],d:"Fusión italoalbanesa, premio Travellers' Choice de Tripadvisor 2025.",q:"Artigiano Tirana"},
  {cat:"copas",nm:"West Bar (Tirana)",m:["fiesta"],d:"Cerveza barata en el centro, para empezar la noche.",q:"West Bar Tirana"}
];
Object.assign(COORDS,{"Murallas y fortaleza de San Juan (Kotor)":[42.42479,18.77012],"Casco antiguo de Kotor":[42.42555,18.77162],"Catedral de San Trifón":[42.42417,18.77154],"Excursión a Perast y Nuestra Señora de las Rocas":[42.48627,18.69886],"Konoba Scala Santa":[42.42364,18.77152],"BBQ Tanjga":[42.42195,18.77039],"Konoba Roma (Kotor)":[42.42375,18.77137],"Galion (Kotor)":[42.4227,18.76935],"Ciudad vieja de Budva":[42.27826,18.83803],"Ciudadela de Budva":[42.27707,18.83808],"Playa de Mogren":[42.27698,18.83206],"Paseo marítimo de Budva":[42.28426,18.84247],"Playa de Jaz":[42.28219,18.80237],"Excursión a Sveti Stefan":[42.2559,18.89118],"Jadran kod Krsta":[42.28199,18.83858],"Konoba Stari Grad (Budva)":[42.27821,18.837],"Casper Bar":[42.2783,18.83858],"Mogren 2":[42.27613,18.83028],"Plaza Skanderbeg":[41.32814,19.81843],"Mezquita Et'hem Bey":[41.3278,19.81933],"Bunk'Art 2":[41.32702,19.81955],"Bunk'Art 1":[41.35314,19.86121],"Pirámide de Tirana":[41.32302,19.82159],"Blloku":[41.32133,19.81607],"Teleférico Dajti Ekspres":[41.35083,19.86116],"Excursión a Krujë":[41.50689,19.79393],"Piceri Era":[41.32012,19.81467],"Oda (Tirana)":[41.33154,19.82461],"Mullixhiu":[41.31348,19.81666],"Artigiano (Tirana)":[41.31945,19.81883],"West Bar (Tirana)":[41.32274,19.81958]});
Object.assign(LOCALES,{ME:{...LOCALES.HR,n:"Montenegro"},AL:{...LOCALES.HR,n:"Albania"}});
Object.assign(KEYCC,{kotor:"ME",budva:"ME",tirana:"AL"});
Object.assign(FARES,{kotor:"bus de la bahía; el casco se hace andando",budva:"bus y taxi; el centro se hace andando",tirana:"bus urbano"});
Object.assign(CURR,{kotor:{eur:1,mult:.8},budva:{eur:1,mult:.8},tirana:{sym:"lek",rate:100,step:100,mult:.55}});
Object.assign(ALIAS,{kotor:"kotor","bahia de kotor":"kotor",budva:"budva","budva montenegro":"budva",tirana:"tirana",tirane:"tirana","tirana albania":"tirana"});
Object.assign(AUXQ,{kotor:"Kotor",budva:"Budva",tirana:"Tirana"});
if(!DESTINOS.some(d=>d.n==="Kotor"))DESTINOS.push({n:"Kotor",c:"Montenegro",fl:"🇲🇪",key:"kotor"});
if(!DESTINOS.some(d=>d.n==="Budva"))DESTINOS.push({n:"Budva",c:"Montenegro",fl:"🇲🇪",key:"budva"});
if(!DESTINOS.some(d=>d.n==="Tirana"))DESTINOS.push({n:"Tirana",c:"Albania",fl:"🇦🇱",key:"tirana"});
Object.assign(TRANSIT,{
  kotor:"El casco antiguo es peatonal. A Perast, bus de la bahía o taxi; a Budva, bus (media hora).",
  budva:"La ciudad vieja y el paseo se hacen andando. A Sveti Stefan y Jaz, bus o taxi; a Kotor, bus.",
  tirana:"El centro y Blloku se hacen andando; a Bunk'Art 1 y al Dajti, bus o taxi. A Krujë, furgoneta o coche.",
});
CLOSED.push([/^bunk'?art 1$/i,[1,2],"los lunes y martes"]);
HOURS.unshift([/^murallas y fortaleza de san juan \(kotor\)$/i,"07:00","20:00","17:00"],[/^bunk'?art 2$/i,"09:30","18:00","18:00"],[/^bunk'?art 1$/i,"09:30","16:00","16:00"]);
DURX.push([/excursi[oó]n a perast/i,300],[/excursi[oó]n a sveti stefan/i,240],[/excursi[oó]n a kruj/i,300],[/^murallas y fortaleza de san juan \(kotor\)$/i,150]);
HILLHOW.push([/^murallas y fortaleza de san juan \(kotor\)$/i,"a pie por las escaleras de la muralla, desde dentro del casco antiguo"]);
Object.assign(INFO_MAS.country,{"Montenegro":["Montenegrino (serbio; inglés en la costa)","Tipo C y F · 230V"],"Albania":["Albanés (italiano e inglés entre los jóvenes)","Tipo C y F · 230V"]});
Object.assign(INFO_MAS.best,{kotor:["May – Jun · Sep – Oct","22° – 29°"],budva:["Jun – Sep","24° – 30°"],tirana:["Abr – Jun · Sep – Oct","22° – 30°"]});
Object.assign(INFO_MAS.cur,{kotor:"Euro (€)",budva:"Euro (€)",tirana:"Lek albanés (lek)"});
BOOK.push([/^konoba scala santa$/i,"un día antes en verano",""],[/^mullixhiu$/i,"unos días antes",""]);
Object.assign(GUIDE_REV,{kotor:"nov. 2026",budva:"nov. 2026",tirana:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Berat, Sarandë y Ohrid — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.berat=[
  {cat:"sight",nm:"Castillo de Berat",m:["cultural", "foto"],kind:"monumento",d:"La ciudadela en lo alto de la colina, todavía habitada, con iglesias bizantinas y el museo de iconos de Onufri dentro. Confirma el horario del museo.",q:"Berat Castle"},
  {cat:"sight",nm:"Barrio de Mangalem",m:["foto", "romantico"],kind:"barrio",d:"La «ciudad de las mil ventanas»: casas otomanas blancas escalonadas en la ladera sobre el río Osum, Patrimonio de la Humanidad.",q:"Mangalem Berat windows"},
  {cat:"sight",nm:"Barrio de Gorica y su puente",m:["foto"],kind:"barrio",d:"El barrio cristiano frente a Mangalem, al otro lado del puente de piedra, con la mejor vista de las ventanas.",q:"Gorica bridge Berat"},
  {cat:"sight",nm:"Mezquita de Plomo (Berat)",m:["cultural"],kind:"iglesia",d:"La mezquita otomana del siglo XVI, llamada así por el plomo de su cúpula, en la plaza del centro.",q:"Lead Mosque Berat"},
  {cat:"sight",nm:"Museo Etnográfico de Berat",m:["cultural"],kind:"museo",d:"Una casa otomana tradicional con sus salas de madera, telares y objetos de uso diario. Confirma el horario.",q:"Ethnographic Museum Berat"},
  {cat:"comida",nm:"Homemade Food Lili",m:["gastro"],d:"Comida casera en el patio de la casa de Lili, en Mangalem, bajo el castillo: fërgesë, burek de calabaza en temporada y pollo al yogur.",q:"Homemade Food Lili Berat"},
  {cat:"cena",nm:"Mangalemi (restaurante)",m:["gastro", "romantico"],d:"Quizá la mejor comida albanesa de Berat, en el hotel Mangalemi, con terraza; reserva.",q:"Mangalemi restaurant Berat"},
  {cat:"cena",nm:"Antigoni",m:["gastro", "romantico"],d:"Terraza con vista al barrio de Mangalem: pide mesa fuera al atardecer (el servicio va despacio).",q:"Antigoni Berat"}
];
DB.sarande=[
  {cat:"sight",nm:"Excursión a Butrint",m:["cultural", "foto"],d:"La ciudad griega, romana y veneciana en un bosque junto a la laguna, Patrimonio de la Humanidad, a 30 minutos. De abril a octubre, de 8:30 a 20; en invierno, de 9 a 17:30 (la taquilla cierra antes).",q:"Butrint ruins theatre"},
  {cat:"sight",nm:"Excursión al Ojo Azul",m:["foto", "relax"],d:"El manantial de agua azul intenso que brota de un pozo de más de 50 metros, entre robles, a 40 minutos.",q:"Blue Eye Syri i Kaltër"},
  {cat:"sight",nm:"Excursión a Ksamil",m:["relax", "foto"],d:"Las calas de agua turquesa e islotes frente a Corfú, a 25 minutos.",q:"Ksamil beach islands"},
  {cat:"atardecer",nm:"Castillo de Lëkurësi",m:["romantico", "foto"],kind:"mirador",d:"La fortaleza otomana en la colina sobre la ciudad, con la bahía, Butrint y Corfú al atardecer.",q:"Lekuresi Castle Saranda sunset"},
  {cat:"cena",nm:"Marini (Sarandë)",m:["gastro"],d:"Pescado y marisco muy bien valorado; cena a las 18:30 o después de las 21 para evitar el paseo lleno.",q:"Marini Sarande"},
  {cat:"comida",nm:"Haxhi",m:["gastro"],d:"Cocina albanesa tradicional, para cambiar del pescado.",q:"Haxhi Sarande"},
  {cat:"cena",nm:"Limani (Sarandë)",m:["gastro", "romantico"],lux:true,d:"El más elegante del puerto, para una cena especial.",q:"Limani Sarande"}
];
DB.ohrid=[
  {cat:"sight",nm:"Iglesia de San Juan Kaneo",m:["foto", "romantico", "cultural"],kind:"iglesia",d:"La pequeña iglesia del siglo XIII en el acantilado sobre el lago, la imagen de Ohrid. Confirma el horario.",q:"Church of St John at Kaneo"},
  {cat:"sight",nm:"Fortaleza de Samuel",m:["foto", "cultural"],kind:"mirador",d:"La fortaleza medieval en lo alto de la ciudad, con vistas del lago y las montañas. Fuera de temporada, horario corto: confírmalo.",q:"Samuel's Fortress Ohrid"},
  {cat:"sight",nm:"Iglesia de Santa Sofía (Ohrid)",m:["cultural"],kind:"iglesia",d:"La antigua catedral del siglo XI, con frescos bizantinos.",q:"Saint Sophia Church Ohrid"},
  {cat:"sight",nm:"Plaošnik",m:["cultural"],kind:"ruinas",d:"El lugar de la universidad de San Clemente, con la iglesia reconstruida y mosaicos paleocristianos.",q:"Plaosnik Ohrid"},
  {cat:"sight",nm:"Teatro antiguo de Ohrid",m:["cultural", "foto"],kind:"ruinas",d:"El teatro helenístico entre las casas de la ciudad vieja.",q:"Ancient Theatre Ohrid"},
  {cat:"sight",nm:"Ciudad vieja de Ohrid",m:["foto", "compras"],kind:"barrio",d:"Las calles empedradas de casas otomanas con miradores que bajan al lago.",q:"Ohrid Old Town"},
  {cat:"sight",nm:"Excursión al monasterio de San Naum",m:["cultural", "relax", "foto"],d:"El monasterio junto a las fuentes del lago, con pavos reales y barcas por los manantiales, a 30 km. En verano, barco desde el puerto hacia las 10; si no, en bus o coche.",q:"Saint Naum Monastery Ohrid"},
  {cat:"comida",nm:"Kaneo (restaurante)",m:["gastro", "romantico"],d:"Terraza sobre el lago justo debajo de la iglesia de San Juan de Kaneo: de las mejores vistas para comer pescado.",q:"Kaneo restaurant Ohrid"},
  {cat:"cena",nm:"Belvedere (Ohrid)",m:["gastro"],d:"Parrilla y pescado entre el casco antiguo y la ciudad nueva, a 50 metros del puerto.",q:"Belvedere Ohrid"},
  {cat:"cena",nm:"Via Sacra (Ohrid)",m:["gastro", "romantico"],d:"Cocina cuidada en una casa de piedra restaurada junto al bazar viejo.",q:"Via Sacra Ohrid"}
];
Object.assign(COORDS,{"Castillo de Berat":[40.70807,19.94553],"Barrio de Mangalem":[40.70539,19.94994],"Barrio de Gorica y su puente":[40.70321,19.94463],"Mezquita de Plomo (Berat)":[40.70457,19.95543],"Museo Etnográfico de Berat":[40.70767,19.95039],"Homemade Food Lili":[40.70493,19.94886],"Mangalemi (restaurante)":[40.706,19.95094],"Antigoni":[40.70337,19.94926],"Excursión a Butrint":[39.74587,20.021],"Excursión al Ojo Azul":[39.92377,20.1925],"Excursión a Ksamil":[39.77014,20.00379],"Castillo de Lëkurësi":[39.86583,20.02576],"Marini (Sarandë)":[39.87378,20.01103],"Haxhi":[39.87359,20.0123],"Limani (Sarandë)":[39.87316,20.00746],"Iglesia de San Juan Kaneo":[41.11112,20.78877],"Fortaleza de Samuel":[41.11454,20.79122],"Iglesia de Santa Sofía (Ohrid)":[41.11205,20.79419],"Plaošnik":[41.11275,20.79064],"Teatro antiguo de Ohrid":[41.11465,20.79371],"Ciudad vieja de Ohrid":[41.11482,20.79966],"Excursión al monasterio de San Naum":[40.91346,20.741],"Kaneo (restaurante)":[41.11104,20.79013],"Belvedere (Ohrid)":[41.11231,20.80118],"Via Sacra (Ohrid)":[41.11244,20.79401]});
Object.assign(LOCALES,{MK:{...LOCALES.HR,n:"Macedonia del Norte"}});
Object.assign(KEYCC,{berat:"AL",sarande:"AL",ohrid:"MK"});
Object.assign(FARES,{berat:"el centro se hace andando",sarande:"bus a Butrint y Ksamil",ohrid:"el centro se hace andando"});
Object.assign(CURR,{berat:{sym:"lek",rate:100,step:100,mult:.5},sarande:{sym:"lek",rate:100,step:100,mult:.55},ohrid:{sym:"den",rate:61.5,step:50,mult:.5}});
Object.assign(ALIAS,{berat:"berat","berat albania":"berat",sarande:"sarande",saranda:"sarande",ohrid:"ohrid","lago ohrid":"ohrid","lago de ohrid":"ohrid"});
Object.assign(AUXQ,{berat:"Berat",sarande:"Sarandë",ohrid:"Ohrid"});
if(!DESTINOS.some(d=>d.n==="Berat"))DESTINOS.push({n:"Berat",c:"Albania",fl:"🇦🇱",key:"berat"});
if(!DESTINOS.some(d=>d.n==="Sarandë"))DESTINOS.push({n:"Sarandë",c:"Albania",fl:"🇦🇱",key:"sarande"});
if(!DESTINOS.some(d=>d.n==="Ohrid"))DESTINOS.push({n:"Ohrid",c:"Macedonia del Norte",fl:"🇲🇰",key:"ohrid"});
Object.assign(TRANSIT,{
  berat:"Todo se hace andando, con subida empinada al castillo.",
  sarande:"El paseo se hace andando; a Butrint y Ksamil, bus desde el centro; al Ojo Azul y Lëkurësi, coche o taxi.",
  ohrid:"La ciudad vieja se hace andando por la orilla y las cuestas; a San Naum, barco en verano o bus.",
});
HOURS.unshift([/^excursi[oó]n a butrint$/i,"08:30","20:00","17:30"]);
DURX.push([/excursi[oó]n a butrint/i,300],[/excursi[oó]n al ojo azul/i,240],[/excursi[oó]n a ksamil/i,360],[/excursi[oó]n al monasterio de san naum/i,420]);
Object.assign(INFO_MAS.country,{"Macedonia del Norte":["Macedonio (alfabeto cirílico)","Tipo C y F · 230V"]});
Object.assign(INFO_MAS.best,{berat:["May – Jun · Sep – Oct","22° – 30°"],sarande:["Jun – Sep","26° – 31°"],ohrid:["Jun – Sep","24° – 29°"]});
Object.assign(INFO_MAS.cur,{berat:"Lek albanés (lek)",sarande:"Lek albanés (lek)",ohrid:"Denar macedonio (den)"});
Object.assign(GUIDE_REV,{berat:"nov. 2026",sarande:"nov. 2026",ohrid:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Sarandë: sitios del centro — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.sarande.push(
  {cat:"sight",nm:"Paseo marítimo de Sarandë",m:["relax", "romantico", "fiesta"],kind:"barrio",d:"El paseo peatonal junto a la bahía, con palmeras, cafés y restaurantes; al atardecer se llena de gente dando la vuelta.",q:"Saranda promenade"},
  {cat:"sight",nm:"Sinagoga y basílica de Onchesmos",m:["cultural"],kind:"ruinas",d:"Las ruinas de una sinagoga del siglo V, después basílica, con restos de mosaicos, en pleno centro. Al aire libre.",q:"Saranda synagogue ruins"},
  {cat:"sight",nm:"Monasterio de los Cuarenta Santos",m:["cultural", "foto"],kind:"ruinas",d:"Las ruinas del monasterio bizantino que da nombre a la ciudad, en la colina sobre el centro, con vistas de la bahía.",q:"Monastery Forty Saints Saranda"}
);
Object.assign(COORDS,{"Paseo marítimo de Sarandë":[39.8739,20.00815],"Sinagoga y basílica de Onchesmos":[39.87475,20.00665],"Monasterio de los Cuarenta Santos":[39.8723,20.02174]});


/* ============ GUÍAS HECHAS A MANO: Skopie, Prizren y Pristina — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.skopie=[
  {cat:"sight",nm:"Viejo Bazar de Skopie",m:["foto", "gastro", "compras"],kind:"barrio",d:"La Čaršija otomana, de callejones con mezquitas, caravasares, joyeros y casas de kebab.",q:"Old Bazaar Skopje"},
  {cat:"sight",nm:"Fortaleza de Skopie (Kale)",m:["foto", "cultural"],kind:"mirador",d:"Las murallas sobre la colina del bazar, con vistas del río Vardar y la ciudad; entrada libre (el horario no está claro).",q:"Kale Fortress Skopje"},
  {cat:"sight",nm:"Puente de Piedra de Skopie",m:["foto"],kind:"puente",d:"El puente otomano sobre el Vardar, símbolo de la ciudad, entre la plaza y el bazar.",q:"Stone Bridge Skopje"},
  {cat:"sight",nm:"Plaza de Macedonia",m:["foto"],kind:"plaza",d:"La gran plaza de las estatuas gigantes y las fachadas neoclásicas del proyecto «Skopje 2014».",q:"Macedonia Square Skopje"},
  {cat:"sight",nm:"Iglesia de San Salvador (Skopie)",m:["cultural"],kind:"iglesia",d:"La pequeña iglesia semienterrada del bazar, con un iconostasio de nogal tallado del siglo XIX.",q:"Church of St Saviour Skopje"},
  {cat:"sight",nm:"Casa Memorial de la Madre Teresa",m:["cultural"],kind:"museo",d:"El museo en el lugar de la iglesia donde la bautizaron, en la calle peatonal. Confirma el horario.",q:"Memorial House of Mother Teresa Skopje"},
  {cat:"sight",nm:"Excursión al cañón de Matka",m:["aventura", "foto", "relax"],d:"El cañón del río Treska con monasterios y barcas o kayak por el embalse, a 30 minutos.",q:"Matka Canyon"},
  {cat:"comida",nm:"Destan",m:["gastro"],d:"Los kebapi (ćevapi) del bazar viejo desde 1913, a la brasa; el local de la Čaršija es el que tiene ambiente.",q:"Destan Skopje kebapi"},
  {cat:"comida",nm:"Kaj Serdarot",m:["gastro"],d:"Enfrente de Destan, kebapi igual de buenos con menos pulido y más gente de aquí.",q:"Kaj Serdarot Skopje"},
  {cat:"cena",nm:"Bushi (Skopie)",m:["gastro", "romantico"],d:"Vino y cena en lo alto del bazar viejo.",q:"Bushi Skopje"},
  {cat:"cena",nm:"Chardak",m:["gastro"],d:"Cocina macedonia tradicional.",q:"Chardak Skopje"},
  {cat:"copas",nm:"Gnezdo Kitchen Bar",m:["fiesta"],d:"Buen café, comida y rock en directo los viernes, en la calle Makedonija.",q:"Gnezdo Skopje"}
];
DB.prizren=[
  {cat:"sight",nm:"Mezquita de Sinan Pasha",m:["cultural", "foto"],kind:"iglesia",d:"La mezquita otomana de 1615 junto al río, con su cúpula y su minarete dominando el centro.",q:"Sinan Pasha Mosque Prizren"},
  {cat:"sight",nm:"Puente de piedra de Prizren",m:["foto", "romantico"],kind:"puente",d:"El puente otomano de un arco sobre el río Bistrica, en el corazón de la ciudad vieja.",q:"Stone Bridge Prizren"},
  {cat:"sight",nm:"Plaza Shadërvan",m:["gastro", "fiesta"],kind:"plaza",d:"La plaza empedrada de la fuente, rodeada de terrazas y cafés.",q:"Shadervan Prizren"},
  {cat:"sight",nm:"Ciudad vieja de Prizren",m:["foto", "compras"],kind:"barrio",d:"Las calles de casas otomanas, hammams y talleres de filigrana de plata a ambos lados del río.",q:"Prizren old town"},
  {cat:"atardecer",nm:"Fortaleza de Prizren",m:["romantico", "foto"],kind:"mirador",d:"La subida a la fortaleza sobre la ciudad, con los minaretes y campanarios a los pies al atardecer.",q:"Prizren Fortress view"},
  {cat:"comida",nm:"Te Syla (Prizren)",m:["gastro"],d:"De los restaurantes más famosos de Kosovo, en el paseo del río Bistrica: qebapa a la Prizren, queso frito y parrilla.",q:"Te Syla Prizren"},
  {cat:"cena",nm:"Beska (Prizren)",m:["gastro", "romantico"],d:"Restaurante en la ladera que sube a la fortaleza, junto a la plaza Shadërvan, con vistas del casco viejo: qebapa y tava.",q:"Beska Prizren"}
];
DB.pristina=[
  {cat:"sight",nm:"Monumento Newborn",m:["foto"],kind:"monumento",d:"Las letras gigantes de la independencia de 2008, que se repintan cada año con un mensaje nuevo.",q:"Newborn monument Pristina"},
  {cat:"sight",nm:"Biblioteca Nacional de Kosovo",m:["foto", "cultural"],kind:"monumento",d:"El edificio de cúpulas y celosía metálica de 1982, de los más discutidos del mundo.",q:"National Library of Kosovo"},
  {cat:"sight",nm:"Bulevar Madre Teresa",m:["compras", "fiesta"],kind:"barrio",d:"La gran avenida peatonal del centro, con cafés, tiendas y paseo de tarde.",q:"Mother Teresa Boulevard Pristina"},
  {cat:"sight",nm:"Catedral de la Madre Teresa (Pristina)",m:["cultural", "foto"],kind:"iglesia",d:"La catedral católica de ladrillo, con un campanario mirador sobre la ciudad.",q:"Mother Teresa Cathedral Pristina"},
  {cat:"sight",nm:"Excursión al monasterio de Gračanica",m:["cultural"],d:"El monasterio serbio del siglo XIV de frescos, Patrimonio de la Humanidad, a 15 minutos.",q:"Gračanica Monastery"},
  {cat:"cena",nm:"Pishat",m:["gastro"],d:"Cocina tradicional en el centro, con grandes terrazas en verano.",q:"Pishat Pristina"},
  {cat:"cena",nm:"Te Syla (Pristina)",m:["gastro"],d:"Parrilla tradicional, sobre todo qebapa.",q:"Te Syla Pristina"}
];
Object.assign(COORDS,{"Viejo Bazar de Skopie":[42.00135,21.43718],"Fortaleza de Skopie (Kale)":[42.00081,21.43303],"Puente de Piedra de Skopie":[41.99712,21.43325],"Plaza de Macedonia":[41.99569,21.43125],"Iglesia de San Salvador (Skopie)":[42.00082,21.43572],"Casa Memorial de la Madre Teresa":[41.99384,21.43086],"Excursión al cañón de Matka":[41.93917,21.30561],"Destan":[41.99475,21.43196],"Kaj Serdarot":[41.99966,21.43625],"Bushi (Skopie)":[42.00185,21.43632],"Chardak":[42.00259,21.43819],"Gnezdo Kitchen Bar":[41.99366,21.43092],"Mezquita de Sinan Pasha":[42.20903,20.74138],"Puente de piedra de Prizren":[42.20957,20.74061],"Plaza Shadërvan":[42.20807,20.73931],"Ciudad vieja de Prizren":[42.21302,20.73633],"Fortaleza de Prizren":[42.20947,20.74558],"Te Syla (Prizren)":[42.20934,20.73955],"Beska (Prizren)":[42.20871,20.74105],"Monumento Newborn":[42.66073,21.15841],"Biblioteca Nacional de Kosovo":[42.65752,21.16234],"Bulevar Madre Teresa":[42.66204,21.16273],"Catedral de la Madre Teresa (Pristina)":[42.65647,21.15944],"Excursión al monasterio de Gračanica":[42.59859,21.19349],"Pishat":[42.6613,21.16389],"Te Syla (Pristina)":[42.66731,21.16769]});
Object.assign(LOCALES,{XK:{...LOCALES.HR,n:"Kosovo"}});
Object.assign(KEYCC,{skopie:"MK",prizren:"XK",pristina:"XK"});
Object.assign(FARES,{skopie:"bus urbano",prizren:"el centro se hace andando",pristina:"el centro se hace andando; bus urbano"});
Object.assign(CURR,{skopie:{sym:"den",rate:61.5,step:50,mult:.5},prizren:{eur:1,mult:.5},pristina:{eur:1,mult:.5}});
Object.assign(ALIAS,{skopie:"skopie",skopje:"skopie",prizren:"prizren","prizren kosovo":"prizren",pristina:"pristina",prishtina:"pristina",prishtine:"pristina"});
Object.assign(AUXQ,{skopie:"Skopje",prizren:"Prizren",pristina:"Pristina"});
if(!DESTINOS.some(d=>d.n==="Skopie"))DESTINOS.push({n:"Skopie",c:"Macedonia del Norte",fl:"🇲🇰",key:"skopie"});
if(!DESTINOS.some(d=>d.n==="Prizren"))DESTINOS.push({n:"Prizren",c:"Kosovo",fl:"🇽🇰",key:"prizren"});
if(!DESTINOS.some(d=>d.n==="Pristina"))DESTINOS.push({n:"Pristina",c:"Kosovo",fl:"🇽🇰",key:"pristina"});
Object.assign(TRANSIT,{
  skopie:"El centro y el bazar se hacen andando, cruzando el Puente de Piedra. Al cañón de Matka, bus o taxi.",
  prizren:"La ciudad vieja se hace andando; a la fortaleza, subida a pie por el barrio alto.",
  pristina:"El centro se hace andando; a Gračanica, bus o taxi.",
});
DURX.push([/excursi[oó]n al ca[nñ][oó]n de matka/i,300],[/excursi[oó]n al monasterio de gra[cč]anica/i,180]);
Object.assign(INFO_MAS.country,{"Kosovo":["Albanés y serbio","Tipo C y F · 230V"]});
Object.assign(INFO_MAS.best,{skopie:["May – Jun · Sep","23° – 30°"],prizren:["May – Jun · Sep","22° – 29°"],pristina:["May – Jun · Sep","21° – 27°"]});
Object.assign(INFO_MAS.cur,{skopie:"Denar macedonio (den)",prizren:"Euro (€)",pristina:"Euro (€)"});
Object.assign(GUIDE_REV,{skopie:"nov. 2026",prizren:"nov. 2026",pristina:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Chisináu, Andorra la Vella y San Marino — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.chisinau=[
  {cat:"sight",nm:"Parque de la Catedral de Chisináu",m:["relax", "foto"],kind:"parque",d:"El parque del centro con la catedral de la Natividad y el Arco del Triunfo, frente al gobierno.",q:"Chisinau Cathedral Park Arc of Triumph"},
  {cat:"sight",nm:"Catedral de la Natividad (Chisináu)",m:["cultural"],kind:"iglesia",d:"La catedral ortodoxa neoclásica de 1836, con su campanario reconstruido.",q:"Nativity Cathedral Chisinau"},
  {cat:"sight",nm:"Bulevar Ștefan cel Mare",m:["compras", "foto"],kind:"barrio",d:"La avenida principal, con edificios de época zarista y soviética, el parque Ștefan cel Mare y su estatua.",q:"Stefan cel Mare Boulevard Chisinau"},
  {cat:"sight",nm:"Mercado Central de Chisináu",m:["gastro", "foto"],kind:"mercado",d:"El gran mercado de abastos al aire libre, con frutos secos, quesos, vino casero y flores.",q:"Piata Centrala Chisinau"},
  {cat:"sight",nm:"Parque Valea Morilor",m:["relax"],kind:"parque",d:"El parque del lago con la gran escalinata de piedra y paseos junto al agua.",q:"Valea Morilor Chisinau"},
  {cat:"sight",nm:"Excursión a las bodegas de Cricova",m:["gastro", "aventura"],d:"La ciudad subterránea del vino, con más de 100 km de galerías que se recorren en vehículo, con cata, a 20 minutos. Solo con visita reservada; lleva el pasaporte.",q:"Cricova winery cellars"},
  {cat:"sight",nm:"Excursión a Orheiul Vechi",m:["cultural", "foto"],d:"El monasterio excavado en el acantilado sobre el meandro del río Răut, a una hora.",q:"Orheiul Vechi cave monastery"},
  {cat:"comida",nm:"La Plăcinte",m:["gastro"],d:"Plăcinte (empanadas moldavas de queso, patata o col) y cocina casera, con música en directo.",q:"La Placinte Chisinau"},
  {cat:"cena",nm:"Taifas (Chisináu)",m:["gastro", "fiesta"],d:"Cocina moldava y hospitalidad de la casa en la calle București.",q:"Taifas Chisinau"},
  {cat:"comida",nm:"Fuior",m:["gastro"],d:"Cocina moldava con toques de fusión: pide las empanadillas negras.",q:"Fuior Chisinau"},
  {cat:"copas",nm:"Carpe Diem Wine Bar",m:["gastro", "romantico"],d:"Bar de vinos donde te guían por los vinos de Moldavia, uno de los grandes países del vino.",q:"Carpe Diem wine bar Chisinau"},
  {cat:"desayuno",nm:"Crème de la Crème (Chisináu)",m:["gastro"],d:"Pastelería para un dulce o algo ligero.",q:"Creme de la Creme Chisinau"}
];
DB.andorralavella=[
  {cat:"sight",nm:"Barri Antic de Andorra la Vella",m:["foto"],kind:"barrio",d:"Las calles de piedra del casco viejo, en la ladera sobre el río Valira.",q:"Barri Antic Andorra la Vella"},
  {cat:"sight",nm:"Casa de la Vall",m:["cultural"],kind:"monumento",d:"La casa solariega del siglo XVI que fue sede del parlamento andorrano durante siglos. Visitas guiadas: confirma el horario.",q:"Casa de la Vall Andorra"},
  {cat:"sight",nm:"Iglesia de Sant Esteve",m:["cultural"],kind:"iglesia",d:"La iglesia románica del centro, con su ábside del siglo XII.",q:"Sant Esteve Andorra la Vella"},
  {cat:"sight",nm:"Avinguda Meritxell",m:["compras"],kind:"barrio",d:"La gran calle de tiendas, la del comercio libre de impuestos, entre Andorra la Vella y Escaldes.",q:"Avinguda Meritxell Andorra"},
  {cat:"sight",nm:"Caldea",m:["relax", "romantico"],kind:"termas",d:"El balneario termal de la aguja de cristal en Escaldes-Engordany, con lagunas interiores y exteriores. El horario cambia según el día y la época: confírmalo.",q:"Caldea Andorra"},
  {cat:"sight",nm:"Excursión al lago de Engolasters",m:["relax", "foto", "aventura"],d:"El lago de montaña entre pinos sobre Escaldes, con un camino llano alrededor, a 20 minutos.",q:"Estany d'Engolasters"},
  {cat:"comida",nm:"Minim's",m:["gastro"],d:"Cocina andorrana casera en la calle Antic Carrer Major: trucha a la andorrana, caracoles a la llauna.",q:"Minims Andorra la Vella"},
  {cat:"comida",nm:"Can Manel",m:["gastro"],d:"Restaurante de toda la vida en la plaza Príncep Benlloch.",q:"Can Manel Andorra la Vella"},
  {cat:"cena",nm:"Celler d'en Toni",m:["gastro", "romantico"],d:"Un clásico desde 1964, en la Guía Michelin de Andorra.",q:"Celler d en Toni Andorra"},
  {cat:"cena",nm:"Borda Estevet",m:["gastro", "romantico"],d:"Borda de piedra y vigas de madera; confirma qué carta tienen ahora.",q:"Borda Estevet Andorra"}
];
DB.sanmarino=[
  {cat:"sight",nm:"Torre Guaita",m:["foto", "cultural"],kind:"mirador",d:"La primera y más antigua de las tres torres sobre el monte Titano, con vistas hasta el Adriático. El horario cambia según la época: confírmalo.",q:"Guaita Tower San Marino"},
  {cat:"sight",nm:"Torre Cesta",m:["foto", "cultural"],kind:"mirador",d:"La segunda torre, en la cima más alta del Titano, con el museo de armas antiguas.",q:"Cesta Tower San Marino"},
  {cat:"sight",nm:"Palazzo Pubblico de San Marino",m:["cultural", "foto"],kind:"monumento",d:"El ayuntamiento-parlamento neogótico de la plaza de la Libertad, con la guardia en la puerta. Puede cerrar por actos oficiales.",q:"Palazzo Pubblico San Marino"},
  {cat:"sight",nm:"Basílica de San Marino",m:["cultural"],kind:"iglesia",d:"La basílica neoclásica con las reliquias del santo fundador.",q:"Basilica di San Marino"},
  {cat:"sight",nm:"Centro histórico de San Marino",m:["compras", "foto"],kind:"barrio",d:"Las calles empedradas y murallas del monte Titano, Patrimonio de la Humanidad, llenas de tiendas.",q:"San Marino historic centre"},
  {cat:"atardecer",nm:"Paso de las Brujas",m:["romantico", "foto"],kind:"mirador",d:"El sendero entre la primera y la segunda torre, con la vista de las torres y del valle al atardecer.",q:"Passo delle Streghe San Marino"},
  {cat:"comida",nm:"Bar Piadineria La Capanna",m:["gastro", "relax"],d:"Piadina y patatas fritas en una terraza con vistas, entre el Hotel Cesare y el camino a las torres.",q:"La Capanna piadina San Marino"},
  {cat:"cena",nm:"La Terrazza (San Marino)",m:["gastro", "romantico"],d:"De los mejor valorados del centro histórico, en Contrada del Collegio, con vistas.",q:"La Terrazza San Marino"},
  {cat:"copas",nm:"Bar del Hotel Cesare",m:["romantico"],d:"El mejor aperitivo de la ciudad, según la guía, nada más entrar por las murallas.",q:"Hotel Cesare San Marino"}
];
Object.assign(COORDS,{"Parque de la Catedral de Chisináu":[47.02473,28.8326],"Catedral de la Natividad (Chisináu)":[47.02606,28.83453],"Bulevar Ștefan cel Mare":[47.03429,28.81794],"Mercado Central de Chisináu":[47.01952,28.84283],"Parque Valea Morilor":[47.01407,28.81071],"Excursión a las bodegas de Cricova":[47.13695,28.86181],"Excursión a Orheiul Vechi":[47.30571,28.97487],"La Plăcinte":[47.03701,28.8148],"Taifas (Chisináu)":[47.02036,28.82946],"Fuior":[47.0248,28.83617],"Carpe Diem Wine Bar":[47.03024,28.83088],"Crème de la Crème (Chisináu)":[47.02781,28.83674],"Barri Antic de Andorra la Vella":[42.50688,1.52106],"Casa de la Vall":[42.50661,1.52051],"Iglesia de Sant Esteve":[42.50718,1.52169],"Avinguda Meritxell":[42.50897,1.52898],"Caldea":[42.51152,1.53759],"Excursión al lago de Engolasters":[42.51979,1.56845],"Minim's":[42.50715,1.52012],"Can Manel":[42.50732,1.52209],"Celler d'en Toni":[42.50707,1.5318],"Borda Estevet":[42.50326,1.51935],"Torre Guaita":[43.93522,12.44924],"Torre Cesta":[43.93262,12.45136],"Palazzo Pubblico de San Marino":[43.93678,12.44627],"Basílica de San Marino":[43.93715,12.44669],"Centro histórico de San Marino":[43.93653,12.44686],"Paso de las Brujas":[43.93512,12.44905],"Bar Piadineria La Capanna":[43.93593,12.44828],"La Terrazza (San Marino)":[43.93579,12.44691],"Bar del Hotel Cesare":[43.93503,12.4484]});
Object.assign(LOCALES,{MD:{...LOCALES.GR,n:"Moldavia"},AD:{...LOCALES.ES,n:"Andorra"},SM:{...LOCALES.IT,n:"San Marino"}});
Object.assign(KEYCC,{chisinau:"MD",andorralavella:"AD",sanmarino:"SM"});
Object.assign(FARES,{chisinau:"trolebús y microbús",andorralavella:"bus nacional",sanmarino:"el centro se hace andando; bus desde Rímini"});
Object.assign(CURR,{chisinau:{sym:"lei",rate:19.5,step:10,mult:.5},andorralavella:{eur:1,mult:.95},sanmarino:{eur:1,mult:.95}});
Object.assign(ALIAS,{chisinau:"chisinau",kishinev:"chisinau","chisinau moldavia":"chisinau",andorralavella:"andorralavella","andorra la vella":"andorralavella",andorra:"andorralavella",sanmarino:"sanmarino","san marino":"sanmarino","republica de san marino":"sanmarino"});
Object.assign(AUXQ,{chisinau:"Chișinău",andorralavella:"Andorra la Vella",sanmarino:"San Marino"});
if(!DESTINOS.some(d=>d.n==="Chisináu"))DESTINOS.push({n:"Chisináu",c:"Moldavia",fl:"🇲🇩",key:"chisinau"});
if(!DESTINOS.some(d=>d.n==="Andorra la Vella"))DESTINOS.push({n:"Andorra la Vella",c:"Andorra",fl:"🇦🇩",key:"andorralavella"});
if(!DESTINOS.some(d=>d.n==="San Marino"))DESTINOS.push({n:"San Marino",c:"San Marino",fl:"🇸🇲",key:"sanmarino"});
Object.assign(TRANSIT,{
  chisinau:"El centro se hace andando; trolebús para lo demás. A Cricova y Orheiul Vechi, excursión organizada o coche.",
  andorralavella:"Andorra la Vella y Escaldes se hacen andando por la Avinguda Meritxell; bus nacional a las parroquias.",
  sanmarino:"El centro del monte Titano se hace andando, con cuestas; se llega en bus desde Rímini o en el teleférico desde Borgo Maggiore.",
});
BOOK.push([/excursi[oó]n a las bodegas de cricova/i,"unos días","Solo con visita reservada; lleva el pasaporte."]);
DURX.push([/excursi[oó]n a las bodegas de cricova/i,240],[/excursi[oó]n a orheiul vechi/i,360],[/excursi[oó]n al lago de engolasters/i,180],[/^caldea$/i,180]);
Object.assign(INFO_MAS.country,{"Moldavia":["Rumano (ruso muy extendido)","Tipo C y F · 230V"],"Andorra":["Catalán (español y francés muy extendidos)","Tipo C y F · 230V"],"San Marino":["Italiano","Tipo C, F y L · 230V"]});
Object.assign(INFO_MAS.best,{chisinau:["May – Jun · Sep","22° – 28°"],andorralavella:["Jun – Sep · Dic – Mar","18° – 25°"],sanmarino:["May – Jun · Sep","21° – 28°"]});
Object.assign(INFO_MAS.cur,{chisinau:"Leu moldavo (lei)",andorralavella:"Euro (€)",sanmarino:"Euro (€)"});
Object.assign(GUIDE_REV,{chisinau:"nov. 2026",andorralavella:"nov. 2026",sanmarino:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: Vaduz y Minsk — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.vaduz=[
  {cat:"sight",nm:"Kunstmuseum Liechtenstein",m:["cultural"],kind:"museo",d:"El cubo negro de arte moderno y contemporáneo, con la Hilti Art Foundation al lado. Cerrado los lunes; de martes a domingo, de 10 a 17.",q:"Kunstmuseum Liechtenstein"},
  {cat:"sight",nm:"Museo Nacional de Liechtenstein",m:["cultural"],kind:"museo",d:"La historia del principado, de la Edad de Piedra a hoy. Cerrado los lunes; de 10 a 17 (los miércoles, hasta las 20).",q:"Liechtensteinisches Landesmuseum"},
  {cat:"sight",nm:"Museo Postal de Liechtenstein",m:["cultural"],kind:"museo",d:"Los famosos sellos del principado, en una sala del centro. Todos los días de 10 a 17; gratis.",q:"Postmuseum Vaduz"},
  {cat:"sight",nm:"Städtle de Vaduz",m:["compras", "foto"],kind:"barrio",d:"La calle peatonal del centro, con el ayuntamiento, el parlamento y esculturas al aire libre.",q:"Städtle Vaduz"},
  {cat:"sight",nm:"Catedral de San Florín",m:["cultural"],kind:"iglesia",d:"La catedral neogótica de piedra del principado, junto al Städtle.",q:"Kathedrale St. Florin Vaduz"},
  {cat:"sight",nm:"Castillo de Vaduz",m:["foto"],kind:"mirador",d:"La residencia del príncipe en la ladera sobre la ciudad; no se visita por dentro, pero se sube andando a verlo y a la vista del valle del Rin.",q:"Vaduz Castle"},
  {cat:"desayuno",nm:"Café Amann",m:["gastro"],d:"Café y panadería familiar (Bäckerei Amann), institución local y de lo más barato para comer: menú del día a mediodía.",q:"Cafe Amann Vaduz"},
  {cat:"comida",nm:"Brasserie Burg",m:["gastro"],d:"Brasserie cómoda y de buena relación calidad-precio en el centro.",q:"Brasserie Burg Vaduz"},
  {cat:"cena",nm:"Gasthof Au",m:["gastro"],d:"De los restaurantes más antiguos de Vaduz, con cocina tradicional.",q:"Gasthof Au Vaduz"},
  {cat:"cena",nm:"Restaurant Torkel",m:["gastro", "romantico"],lux:true,d:"Estrella Michelin en la bodega del viñedo del príncipe (Herawingert). Reserva.",q:"Torkel Vaduz"}
];
DB.minsk=[
  {cat:"sight",nm:"Ciudad Alta de Minsk",m:["foto", "cultural"],kind:"barrio",d:"El pequeño casco antiguo reconstruido sobre el río Svisloch, con el ayuntamiento y la iglesia del Espíritu Santo.",q:"Upper Town Minsk"},
  {cat:"sight",nm:"Avenida de la Independencia",m:["foto"],kind:"barrio",d:"La gran avenida de arquitectura estalinista, de la plaza de la Independencia a la de la Victoria.",q:"Independence Avenue Minsk"},
  {cat:"sight",nm:"Catedral del Espíritu Santo (Minsk)",m:["cultural"],kind:"iglesia",d:"La catedral ortodoxa blanca de dos torres sobre la colina de la Ciudad Alta.",q:"Holy Spirit Cathedral Minsk"},
  {cat:"sight",nm:"Isla de las Lágrimas",m:["cultural", "foto"],kind:"monumento",d:"El memorial a los soldados muertos en Afganistán, en un islote del río junto al barrio de Trinidad.",q:"Island of Tears Minsk"},
  {cat:"sight",nm:"Biblioteca Nacional de Bielorrusia",m:["foto"],kind:"monumento",d:"El edificio en forma de rombo de cristal, iluminado de colores por la noche, con mirador arriba (confirma el horario).",q:"National Library of Belarus"},
  {cat:"sight",nm:"Museo de la Gran Guerra Patria",m:["cultural"],kind:"museo",d:"El gran museo de la Segunda Guerra Mundial en Bielorrusia, junto al parque de la Victoria. Confirma el horario.",q:"Belarusian Great Patriotic War Museum"},
  {cat:"sight",nm:"Excursión a los castillos de Mir y Nesvizh",m:["cultural", "foto"],d:"Los dos castillos Patrimonio de la Humanidad de los Radziwiłł, a hora y media y dos horas, en excursión organizada o coche.",q:"Mir Castle"},
  {cat:"comida",nm:"Vasilki (Minsk)",m:["gastro"],d:"Cadena de cocina bielorrusa buena y barata.",q:"Vasilki Minsk"},
  {cat:"cena",nm:"Kamyanitsa",m:["gastro"],d:"Cocina bielorrusa tradicional, de los que nombra la web oficial de turismo.",q:"Kamyanitsa Minsk"},
  {cat:"cena",nm:"Grunwald (Minsk)",m:["gastro"],d:"Restaurante de cocina bielorrusa, de los recomendados por el turismo oficial.",q:"Grunwald Minsk"},
  {cat:"copas",nm:"Calle Zybitskaya",m:["fiesta"],d:"La calle de bares y cafés de la noche de Minsk, junto a la Ciudad Alta.",q:"Zybitskaya street Minsk"}
];
Object.assign(COORDS,{"Kunstmuseum Liechtenstein":[47.1395,9.52211],"Museo Nacional de Liechtenstein":[47.13818,9.52274],"Museo Postal de Liechtenstein":[47.1389,9.52272],"Städtle de Vaduz":[47.13906,9.52204],"Catedral de San Florín":[47.13621,9.52286],"Castillo de Vaduz":[47.13957,9.52452],"Café Amann":[47.1387,9.52142],"Brasserie Burg":[47.14056,9.52279],"Gasthof Au":[47.13225,9.52204],"Restaurant Torkel":[47.14422,9.5195],"Ciudad Alta de Minsk":[53.90434,27.55638],"Avenida de la Independencia":[53.90988,27.57666],"Catedral del Espíritu Santo (Minsk)":[53.90504,27.55619],"Isla de las Lágrimas":[53.90964,27.55451],"Biblioteca Nacional de Bielorrusia":[53.93122,27.64617],"Museo de la Gran Guerra Patria":[53.91633,27.5379],"Excursión a los castillos de Mir y Nesvizh":[53.4512,26.47328],"Vasilki (Minsk)":[53.89849,27.55553],"Kamyanitsa":[53.90035,27.57471],"Grunwald (Minsk)":[53.89671,27.5546],"Calle Zybitskaya":[53.90583,27.55892]});
Object.assign(LOCALES,{LI:{...LOCALES.CH,n:"Liechtenstein"},BY:{...LOCALES.PL,n:"Bielorrusia",tz:3,dst:0}});
Object.assign(KEYCC,{vaduz:"LI",minsk:"BY"});
Object.assign(FARES,{vaduz:"bus LIEmobil",minsk:"metro y bus"});
Object.assign(CURR,{vaduz:{sym:"CHF",rate:.94,step:1,mult:1.6},minsk:{sym:"Br",rate:3.5,step:5,mult:.6}});
Object.assign(ALIAS,{vaduz:"vaduz",liechtenstein:"vaduz","vaduz liechtenstein":"vaduz",minsk:"minsk","minsk bielorrusia":"minsk"});
Object.assign(AUXQ,{vaduz:"Vaduz",minsk:"Minsk"});
if(!DESTINOS.some(d=>d.n==="Vaduz"))DESTINOS.push({n:"Vaduz",c:"Liechtenstein",fl:"🇱🇮",key:"vaduz"});
if(!DESTINOS.some(d=>d.n==="Minsk"))DESTINOS.push({n:"Minsk",c:"Bielorrusia",fl:"🇧🇾",key:"minsk"});
Object.assign(TRANSIT,{
  vaduz:"El centro se hace andando; se llega en bus desde las estaciones de Sargans o Buchs (Suiza) o Feldkirch (Austria).",
  minsk:"El centro se recorre andando y en metro. Exteriores pide viajar con precaución: infórmate antes de la situación y de los requisitos de entrada (para españoles, sin visado hasta 30 días, prorrogado hasta el 31-12-2026).",
});
CLOSED.push([/^kunstmuseum liechtenstein$/i,1,"los lunes"],[/^museo nacional de liechtenstein$/i,1,"los lunes"]);
HOURS.unshift([/^kunstmuseum liechtenstein$/i,"10:00","17:00","17:00"],[/^museo nacional de liechtenstein$/i,"10:00","17:00","17:00",{3:[null,"20:00"]}],[/^museo postal de liechtenstein$/i,"10:00","17:00","17:00"]);
DURX.push([/excursi[oó]n a los castillos de mir/i,600]);
Object.assign(INFO_MAS.country,{"Liechtenstein":["Alemán","Tipo C y J · 230V"],"Bielorrusia":["Bielorruso y ruso","Tipo C y F · 230V"]});
Object.assign(INFO_MAS.best,{vaduz:["May – Sep","19° – 24°"],minsk:["May – Sep","18° – 23°"]});
Object.assign(INFO_MAS.cur,{vaduz:"Franco suizo (CHF)",minsk:"Rublo bielorruso (Br)"});
Object.assign(GUIDE_REV,{vaduz:"nov. 2026",minsk:"nov. 2026"});

/* ============ GUÍAS HECHAS A MANO: mesa y noche en Catania, Bath, Cork y Dresde — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.catania.push(
  {cat:"desayuno",nm:"Comis Ice Cafè",m:["gastro"],d:"Granita (de pistacho o de naranja sanguina) con brioche col tuppo en la plaza Bellini; abre a las 7.",q:"Comis Ice Cafe Catania granita"},
  {cat:"desayuno",nm:"Bar Pasticceria Prestipino",m:["gastro"],d:"Granita y café de pie en la barra, en la plaza del Duomo, más barato que sentado.",q:"Prestipino Catania"},
  {cat:"comida",nm:"Pasticceria Savia",m:["gastro"],d:"Arancini de ragú de los mejores de Catania (aquí son en punta, como el Etna).",q:"Pasticceria Savia arancini"},
  {cat:"comida",nm:"Trattoria del Cavaliere",m:["gastro"],d:"Trattoria catanesa de raciones enormes y precios de estudiante: pasta al pistacho e involtini.",q:"Trattoria del Cavaliere Catania"},
  {cat:"cena",nm:"Trattoria da Achille",m:["gastro"],d:"Trattoria histórica en una antigua carnicería de la Via Plebiscito, llena de gente del barrio.",q:"Trattoria da Achille Catania"},
  {cat:"cena",nm:"Catania Ruffiana",m:["gastro"],d:"Cocina siciliana rústica y tradicional en la Via Aloi.",q:"Catania Ruffiana trattoria"},
  {cat:"copas",nm:"Vermut (Catania)",m:["fiesta", "gastro"],d:"El sitio del aperitivo: con la copa te llenan la mesa de arancini, pizzette y croquetas.",q:"Vermut Catania aperitivo"}
);
DB.bath.push(
  {cat:"desayuno",nm:"Kingsmead (Bath)",m:["gastro"],d:"El mejor desayuno de todo el día de Bath según The Good Food Guide; pide el Kingsmead Big Breakfast.",q:"Kingsmead Bath breakfast"},
  {cat:"desayuno",nm:"Boston Tea Party (Alfred Street)",m:["gastro"],d:"Café de brunch en Alfred Street, junto a las Assembly Rooms.",q:"Boston Tea Party Bath"},
  {cat:"comida",nm:"Hall & Woodhouse (Bath)",m:["gastro", "relax"],d:"Pub grande en un edificio georgiano de Old King Street, con terraza.",q:"Hall and Woodhouse Bath"},
  {cat:"cena",nm:"The Scallop Shell",m:["gastro"],d:"Fish and chips y pescado del día, de los mejor valorados de Bath.",q:"Scallop Shell Bath"},
  {cat:"cena",nm:"The Elder",m:["gastro", "romantico"],d:"Cocina británica de caza y producto local, recomendado por Time Out.",q:"The Elder Bath"},
  {cat:"copas",nm:"Sub 13",m:["fiesta"],d:"Bar de cócteles en las bodegas de una casa georgiana de tres plantas.",q:"Sub 13 Bath"},
  {cat:"copas",nm:"Green Park Brasserie",m:["fiesta", "gastro"],d:"Restaurante y bar de cócteles en la antigua estación de Green Park, con música en directo.",q:"Green Park Brasserie Bath"}
);
DB.cork.push(
  {cat:"desayuno",nm:"Farmgate Café",m:["gastro"],d:"En el piso de arriba del English Market: desayuno irlandés completo o sopa de pescado y estofado de cordero a mediodía.",q:"Farmgate Cafe English Market"},
  {cat:"desayuno",nm:"Café Gusto",m:["gastro"],d:"Desayunos completos y buen café en el centro.",q:"Cafe Gusto Cork"},
  {cat:"comida",nm:"Elbow Lane",m:["gastro"],d:"Cervecería con ahumadero en Oliver Plunkett Street: carnes ahumadas y cerveza de la casa, cocina irlandesa moderna.",q:"Elbow Lane Cork"},
  {cat:"cena",nm:"Market Lane",m:["gastro"],d:"Cocina con producto del English Market en Oliver Plunkett Street; de los más recomendados para cenar.",q:"Market Lane Cork"}
);
DB.dresde.push(
  {cat:"desayuno",nm:"Lloyd's Café & Bar",m:["gastro"],d:"El más reseñado para desayunar en la Neustadt: desayuno sajón o torrijas con salmón. Reserva, se llena.",q:"Lloyds Dresden"},
  {cat:"desayuno",nm:"PlanWirtschaft",m:["gastro"],d:"Bufé de desayuno en la Äußere Neustadt; el fin de semana, brunch con prosecco.",q:"PlanWirtschaft Dresden"},
  {cat:"comida",nm:"Sophienkeller",m:["gastro", "foto"],d:"Cocina sajona tradicional en una bodega abovedada de aire antiguo, junto al Zwinger.",q:"Sophienkeller Dresden"},
  {cat:"cena",nm:"Watzke Ball- & Brauhaus",m:["gastro", "fiesta"],d:"Fábrica de cerveza, salón de baile y restaurante de más de 100 años, de los que recomienda la gente de Dresde.",q:"Watzke Brauhaus Dresden"},
  {cat:"cena",nm:"Genuss Atelier",m:["gastro", "romantico"],lux:true,d:"Estrella Michelin desde 2025, en un sótano de la Neustadt. Reserva.",q:"Genuss Atelier Dresden"}
);
Object.assign(COORDS,{"Comis Ice Cafè":[37.50459,15.09079],"Bar Pasticceria Prestipino":[37.50209,15.08735],"Pasticceria Savia":[37.51083,15.08564],"Trattoria del Cavaliere":[37.5068,15.08738],"Trattoria da Achille":[37.50737,15.07975],"Catania Ruffiana":[37.51306,15.09102],"Vermut (Catania)":[37.50897,15.08673],"Kingsmead (Bath)":[51.38119,-2.36324],"Boston Tea Party (Alfred Street)":[51.38583,-2.36204],"Hall & Woodhouse (Bath)":[51.38371,-2.36248],"The Scallop Shell":[51.38292,-2.36578],"The Elder":[51.38016,-2.35671],"Sub 13":[51.38506,-2.36216],"Green Park Brasserie":[51.38155,-2.36635],"Farmgate Café":[51.8978,-8.47396],"Café Gusto":[51.89784,-8.47579],"Elbow Lane":[51.89845,-8.46801],"Market Lane":[51.89842,-8.46813],"Lloyd's Café & Bar":[51.06423,13.75558],"PlanWirtschaft":[51.067,13.75004],"Sophienkeller":[51.05191,13.73494],"Watzke Ball- & Brauhaus":[51.07777,13.71535],"Genuss Atelier":[51.0676,13.77607]});
BOOK.push([/^lloyd's caf[eé] & bar$/i,"un día antes","se llena por la mañana"],[/^genuss atelier$/i,"unos días antes",""]);

/* ============ GUÍAS HECHAS A MANO: mesa y noche en Innsbruck, Graz y Zermatt — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.innsbruck.push(
  {cat:"desayuno",nm:"Café Munding",m:["gastro"],d:"Café-pastelería en una casa de 1720 del casco antiguo, en una esquina tranquila.",q:"Cafe Munding Innsbruck"},
  {cat:"comida",nm:"Goldener Adler (Innsbruck)",m:["gastro"],d:"Posada histórica del casco antiguo con cocina tirolesa casera y contundente.",q:"Goldener Adler Innsbruck"},
  {cat:"comida",nm:"Stiftskeller (Innsbruck)",m:["gastro", "fiesta"],d:"Cervecería con jardín para probar la cocina tirolesa.",q:"Stiftskeller Innsbruck"},
  {cat:"cena",nm:"Die Wilderin",m:["gastro", "romantico"],d:"Cocina tirolesa con carne de ganaderos y cazadores que conoce el cocinero.",q:"Die Wilderin Innsbruck"},
  {cat:"cena",nm:"Weisses Rössl",m:["gastro"],d:"Posada tradicional del casco antiguo con cocina tirolesa, también vegetariana y vegana.",q:"Weisses Roessl Innsbruck"},
  {cat:"cena",nm:"Gasthaus Anich",m:["gastro"],d:"Justo fuera del casco antiguo, punto de encuentro de la gente de Innsbruck.",q:"Gasthaus Anich Innsbruck"},
  {cat:"copas",nm:"Piano Bar (Innsbruck)",m:["fiesta", "romantico"],d:"Bar acogedor en la plaza de los Franciscanos.",q:"Piano Bar Innsbruck"}
);
DB.graz.push(
  {cat:"desayuno",nm:"Café Schwalbennest",m:["gastro", "relax"],d:"Café barato con un patio en el piso de arriba sobre el río (solo tres mesas).",q:"Cafe Schwalbennest Graz"},
  {cat:"desayuno",nm:"Café de la Murinsel",m:["relax", "foto"],d:"El café de la isla de acero en medio del Mur, con mesas sobre el agua.",q:"Murinsel Graz cafe"},
  {cat:"comida",nm:"Die Herzl Weinstube",m:["gastro"],d:"Institución de Graz con aire de casa de campo: cocina estiria y ensaladas con aceite de pepitas de calabaza.",q:"Herzl Weinstube Graz"},
  {cat:"comida",nm:"Altsteirische Schmankerlstub'n",m:["gastro"],d:"Cocina estiria de verdad en un comedor acogedor de la Sackstraße.",q:"Altsteirische Schmankerlstubn Graz"},
  {cat:"cena",nm:"Der Steirer",m:["gastro"],d:"Cocina estiria en ambiente relajado, camareros jóvenes y grandes vinos: un clásico de Graz.",q:"Der Steirer Graz"},
  {cat:"cena",nm:"Restaurant Schlossberg",m:["gastro", "romantico"],d:"Restaurante en lo alto del Schlossberg con la ciudad a los pies.",q:"Schlossberg Restaurant Graz"},
  {cat:"copas",nm:"Miss Cho",m:["fiesta"],d:"Bar de cócteles de cocina panasiática, de los que destaca el turismo de Estiria.",q:"Miss Cho Graz"}
);
DB.zermatt.push(
  {cat:"comida",nm:"Café du Pont",m:["gastro"],d:"Casa sencilla del centro, sin reserva, para comer bien sin gastar mucho para lo que es Zermatt.",q:"Cafe du Pont Zermatt"},
  {cat:"cena",nm:"Whymper Stube",m:["gastro"],d:"Fondue y raclette en el sótano histórico del Hotel Monte Rosa; reserva.",q:"Whymper Stube Zermatt"},
  {cat:"cena",nm:"Walliserkanne",m:["gastro"],d:"Fondue, raclette y cocina del Valais en la calle principal; reserva.",q:"Walliserkanne Zermatt"},
  {cat:"comida",nm:"Brown Cow Pub",m:["gastro", "fiesta"],d:"Pub informal del centro, sin reserva.",q:"Brown Cow Pub Zermatt"},
  {cat:"copas",nm:"Papperla Pub",m:["fiesta"],d:"Pub irlandés lleno junto a la iglesia, el de la après-ski.",q:"Papperla Pub Zermatt"},
  {cat:"copas",nm:"Harry's Bar (Zermatt)",m:["fiesta"],d:"Un clásico de la après-ski en el pueblo.",q:"Harrys Bar Zermatt"}
);
Object.assign(COORDS,{"Café Munding":[47.2672,11.39263],"Goldener Adler (Innsbruck)":[47.26829,11.39248],"Stiftskeller (Innsbruck)":[47.26836,11.3948],"Die Wilderin":[47.2679,11.39277],"Weisses Rössl":[47.26757,11.39223],"Gasthaus Anich":[47.26454,11.39176],"Piano Bar (Innsbruck)":[47.26879,11.39255],"Café Schwalbennest":[47.07084,15.43589],"Café de la Murinsel":[47.07316,15.43458],"Die Herzl Weinstube":[47.0709,15.44035],"Altsteirische Schmankerlstub'n":[47.07232,15.43775],"Der Steirer":[47.06946,15.43437],"Restaurant Schlossberg":[47.07609,15.43675],"Miss Cho":[47.06927,15.43912],"Café du Pont":[46.01911,7.74574],"Whymper Stube":[46.02033,7.74623],"Walliserkanne":[46.02184,7.74703],"Brown Cow Pub":[46.02065,7.74647],"Papperla Pub":[46.01868,7.74872],"Harry's Bar (Zermatt)":[46.02072,7.74891]});
BOOK.push([/^whymper stube$/i,"un día antes en temporada",""],[/^walliserkanne$/i,"un día antes en temporada",""]);

/* ============ GUÍAS HECHAS A MANO: mesa y noche en Amberes, Luxemburgo y Mónaco — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.amberes.push(
  {cat:"desayuno",nm:"Felixpakhuis",m:["gastro", "foto"],d:"Desayunos y brunch en un enorme almacén portuario antiguo del Eilandje (el edificio del archivo municipal).",q:"Felixpakhuis Antwerp"},
  {cat:"desayuno",nm:"Mampoko",m:["gastro"],d:"Sitio de desayunos muy bien valorado en el barrio de Zuid.",q:"Mampoko Antwerp"},
  {cat:"comida",nm:"Café de Kat",m:["gastro"],d:"Café belga de los de siempre, recomendado por Olive Magazine.",q:"Cafe de Kat Antwerp"},
  {cat:"cena",nm:"'t Fornuis",m:["gastro", "romantico"],lux:true,d:"Para darse un capricho cerca del Eilandje; reserva imprescindible.",q:"t Fornuis Antwerp"},
  {cat:"comida",nm:"Het Bos",m:["gastro", "fiesta"],d:"Casa cultural del Eilandje: café con terraza al sol, brunch el domingo y baile por la noche.",q:"Het Bos Antwerp"}
);
DB.luxemburgo.push(
  {cat:"desayuno",nm:"Kaale Kaffi",m:["gastro", "relax"],d:"Café acogedor de decoración antigua.",q:"Kaale Kaffi Luxembourg"},
  {cat:"cena",nm:"Mosconi",m:["gastro", "romantico"],lux:true,d:"Restaurante italiano de la Rue Munster, en el Grund.",q:"Mosconi Luxembourg"},
  {cat:"cena",nm:"Um Plateau",m:["gastro", "romantico"],d:"Elegante y acogedor, con una de las terrazas más llenas de la ciudad, junto al Grund.",q:"Um Plateau Luxembourg"},
  {cat:"cena",nm:"El Barrio (Luxemburgo)",m:["gastro", "fiesta"],d:"Tapas creativas y marisco fresco, en Kirchberg (a 10 minutos en tranvía, gratis como todo el transporte público).",q:"El Barrio Luxembourg"},
  {cat:"copas",nm:"Café des Artistes (Luxemburgo)",m:["fiesta", "romantico"],d:"Bar en la cuesta del Grund (Montée du Grund).",q:"Cafe des Artistes Grund"},
  {cat:"copas",nm:"Konrad Café & Bar",m:["fiesta"],d:"Café de día y bar de cócteles de noche en el centro.",q:"Konrad Cafe Luxembourg"}
);
DB.monaco.push(
  {cat:"comida",nm:"Tip Top (Mónaco)",m:["gastro"],d:"Raciones grandes junto al Casino, de los pocos sitios de precio razonable cerca.",q:"Tip Top Monaco"},
  {cat:"cena",nm:"Polpetta",m:["gastro"],d:"Trattoria italiana de precio medio, recomendada en las guías de la ciudad.",q:"Polpetta Monaco"},
  {cat:"copas",nm:"Café de Paris (Monte Carlo)",m:["romantico", "foto"],lux:true,d:"El café de la plaza del Casino: caro, pero es el sitio para ver pasar los coches.",q:"Cafe de Paris Monte Carlo"}
);
Object.assign(COORDS,{"Felixpakhuis":[51.22764,4.40769],"Mampoko":[51.20907,4.40201],"Café de Kat":[51.22148,4.40365],"'t Fornuis":[51.21902,4.39942],"Het Bos":[51.22741,4.41035],"Kaale Kaffi":[49.61151,6.13317],"Mosconi":[49.60897,6.13581],"Um Plateau":[49.61252,6.14007],"El Barrio (Luxemburgo)":[49.622,6.15182],"Café des Artistes (Luxemburgo)":[49.60854,6.13481],"Konrad Café & Bar":[49.61213,6.13228],"Tip Top (Mónaco)":[43.74045,7.42791],"Polpetta":[43.74016,7.42153],"Café de Paris (Monte Carlo)":[43.73959,7.42786]});
BOOK.push([/^'t fornuis$/i,"unos días antes","reserva imprescindible"]);

/* ============ GUÍAS HECHAS A MANO: mesa y noche en Rodas, Corfú y Pafos — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.rodas.push(
  {cat:"cena",nm:"Ta Kioupia",m:["gastro", "romantico"],d:"Taberna de cocina tradicional en un patio privado de la ciudad vieja; con turistas, pero recomendable.",q:"Ta Kioupia Rhodes"},
  {cat:"desayuno",nm:"Yachting Club Cafe",m:["gastro", "relax"],d:"Café con vistas al puerto de Mandraki.",q:"Yachting Club Cafe Rhodes"},
  {cat:"comida",nm:"Dali Extraordinary Art Bistro",m:["gastro"],d:"Bistró lleno de arte, de los mejor valorados de la ciudad.",q:"Dali Art Bistro Rhodes"}
);
DB.corfu.push(
  {cat:"comida",nm:"Rex (Corfú)",m:["gastro"],d:"Junto a las arcadas del Liston desde 1932: la referencia para probar la pastitsada y los platos de la isla.",q:"Rex restaurant Corfu"},
  {cat:"desayuno",nm:"Liston Gastrotheque",m:["gastro"],d:"Brunch a buen precio bajo las arcadas del Liston; en verano, mesa mirando a la plaza.",q:"Liston Gastrotheque Corfu"},
  {cat:"desayuno",nm:"Aegli",m:["gastro"],d:"En el Liston, dice ser el restaurante más antiguo de la ciudad; buen café sin obligación de comer.",q:"Aegli Corfu"},
  {cat:"copas",nm:"The Venetian Well",m:["romantico", "gastro"],d:"Restaurante elegante en una placita con un pozo veneciano, con buenos postres.",q:"Venetian Well Corfu"}
);
DB.pafos.push(
  {cat:"comida",nm:"Laona (Pafos)",m:["gastro"],d:"Restaurante familiar de cocina chipriota tradicional en la ciudad vieja.",q:"Laona restaurant Paphos"},
  {cat:"cena",nm:"Moonlight Taverna",m:["gastro", "fiesta"],d:"Taberna con espectáculo en la calle Agamemnonos; reserva, se llena.",q:"Moonlight Taverna Paphos"},
  {cat:"cena",nm:"Mandra Tavern",m:["gastro"],d:"Cocina chipriota de calidad en la calle Dionysou, conocida por su meze de carne.",q:"Mandra Tavern Paphos"},
  {cat:"comida",nm:"Argo (Pafos)",m:["gastro"],d:"Cerca del puerto pero sin aire de trampa para turistas, muy bien valorado.",q:"Argo restaurant Paphos"}
);
Object.assign(COORDS,{"Ta Kioupia":[36.44337,28.2251],"Yachting Club Cafe":[36.44718,28.22717],"Dali Extraordinary Art Bistro":[36.451,28.21632],"Rex (Corfú)":[39.62444,19.92356],"Liston Gastrotheque":[39.62432,19.92392],"Aegli":[39.62455,19.92386],"The Venetian Well":[39.62634,19.9219],"Laona (Pafos)":[34.77801,32.42023],"Moonlight Taverna":[34.75895,32.41514],"Mandra Tavern":[34.75693,32.41638],"Argo (Pafos)":[34.75857,32.41486]});
BOOK.push([/^etrusco$/i,"unos días antes",""],[/^moonlight taverna$/i,"un día antes",""]);

/* ============ GUÍAS HECHAS A MANO: mesa y noche en Annecy, Aviñón y Biarritz — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.annecy.push(
  {cat:"cena",nm:"Le Fréti",m:["gastro"],d:"El mejor sitio de Annecy para la fondue, según las guías.",q:"Le Freti Annecy fondue"},
  {cat:"cena",nm:"Ô Savoyard",m:["gastro", "romantico"],d:"Cocina saboyana en un comedor acogedor asomado al canal del Thiou.",q:"O Savoyard Annecy"},
  {cat:"comida",nm:"Chez Mamie Lise",m:["gastro"],d:"Cocina saboyana en un interior de chalé, en el casco antiguo.",q:"Chez Mamie Lise Annecy"}
);
DB.avinon.push(
  {cat:"cena",nm:"Le Bistrot de La Mirande",m:["gastro", "romantico"],d:"El bistró del hotel La Mirande, junto al Palacio de los Papas (12/20 Gault&Millau; 34-42 € sin bebida).",q:"La Mirande Avignon"},
  {cat:"cena",nm:"Bibendum (Aviñón)",m:["gastro"],d:"Bistró con aire de los años 40 junto a la fuente de la plaza des Corps-Saints.",q:"Bibendum Avignon"},
  {cat:"comida",nm:"Le Vintage (Aviñón)",m:["gastro"],d:"Bistró francés de los más reseñados de la ciudad.",q:"Le Vintage Avignon"},
  {cat:"copas",nm:"Le Petit Comptoir",m:["gastro", "romantico"],d:"Bar de vinos con platos para picar.",q:"Le Petit Comptoir Avignon"},
  {cat:"cena",nm:"Italie là-bas",m:["gastro", "romantico"],lux:true,d:"Cocina italiana de autor en la rue de la Bancasse (13,5/20 Gault&Millau); de miércoles a domingo.",q:"Italie la bas Avignon"}
);
DB.biarritz.push(
  {cat:"desayuno",nm:"Le Bar Jean",m:["gastro", "fiesta"],d:"Institución de la calle de Les Halles, con terraza del desayuno a la cena; por la noche, ambiente de bar.",q:"Bar Jean Biarritz"},
  {cat:"cena",nm:"Chistera (Biarritz)",m:["gastro"],d:"Pintxos, pescado y carne al lado del Bar Jean; en la guía Gault&Millau 2026.",q:"Chistera Biarritz"},
  {cat:"cena",nm:"Chez Albert",m:["gastro", "romantico"],d:"Marisco en el Port des Pêcheurs.",q:"Chez Albert Biarritz"}
);
Object.assign(COORDS,{"Le Fréti":[45.89855,6.12493],"Ô Savoyard":[45.89832,6.1269],"Chez Mamie Lise":[45.89911,6.12729],"Le Bistrot de La Mirande":[43.95009,4.80771],"Bibendum (Aviñón)":[43.94546,4.8046],"Le Vintage (Aviñón)":[43.9479,4.80662],"Le Petit Comptoir":[43.94795,4.80845],"Italie là-bas":[43.94762,4.80643],"Le Bar Jean":[43.48128,-1.56254],"Chistera (Biarritz)":[43.48178,-1.56103],"Chez Albert":[43.4831,-1.5653]});
CLOSED.push([/^italie l[aà]-bas$/i,[1,2],"los lunes y martes"]);

/* ============ GUÍAS HECHAS A MANO: mesa y noche en Génova, Siena y Como — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.genova.push(
  {cat:"desayuno",nm:"Antico Forno della Casana",m:["gastro"],d:"Horno de focaccia genovesa, recién hecha por la mañana, como la toma la gente de aquí.",q:"Antico Forno della Casana Genova"},
  {cat:"comida",nm:"Sà Pesta",m:["gastro"],d:"Trattoria histórica del centro con recetas genovesas de siempre (farinata, torta de verduras).",q:"Sa Pesta Genova"},
  {cat:"comida",nm:"Trattoria Ugo",m:["gastro"],d:"Trattoria de las de antes en el casco histórico; la pasta al pesto es la favorita.",q:"Trattoria Ugo Genova"},
  {cat:"cena",nm:"Trattoria Rosmarino",m:["gastro"],d:"De las trattorias mejor valoradas de Génova, con pesto de los buenos.",q:"Trattoria Rosmarino Genova"},
  {cat:"cena",nm:"Trattoria dell'Acciughetta",m:["gastro"],d:"De los mejores sitios de pescado de la ciudad según Lonely Planet.",q:"Trattoria Acciughetta Genova"}
);
DB.siena.push(
  {cat:"desayuno",nm:"Nannini (Banchi di Sopra)",m:["gastro"],d:"El café-pastelería de siempre en la Via Banchi di Sopra, con panforte y ricciarelli; algo caro por la marca.",q:"Nannini Siena"},
  {cat:"comida",nm:"Antica Trattoria Papei",m:["gastro"],d:"Desde 1936 junto a la plaza del Mercado: platos sieneses tradicionales, de las más populares.",q:"Trattoria Papei Siena"},
  {cat:"comida",nm:"Osteria il Vinaio",m:["gastro"],d:"Osteria familiar con platos toscanos de temporada y mostrador de embutidos y quesos.",q:"Osteria il Vinaio Siena"},
  {cat:"cena",nm:"Osteria Le Logge",m:["gastro", "romantico"],d:"Cocina toscana ligera y creativa a un paso del Campo.",q:"Osteria Le Logge Siena"},
  {cat:"cena",nm:"Osteria degli Svitati",m:["gastro"],d:"La típica trattoria sienesa, con su querubín con sacacorchos pintado en la ventana.",q:"Osteria degli Svitati Siena"},
  {cat:"copas",nm:"Liberamente (Piazza del Campo)",m:["fiesta", "foto"],d:"El spritz al caer la tarde en el Campo, en el bar que las guías salvan de los caros de la plaza.",q:"Liberamente Siena"}
);
DB.como.push(
  {cat:"cena",nm:"Figli dei Fiori Bistrot",m:["gastro"],d:"Pescado en pleno centro de Como.",q:"Figli dei Fiori Como"}
);
Object.assign(COORDS,{"Antico Forno della Casana":[44.40908,8.93283],"Sà Pesta":[44.40722,8.92959],"Trattoria Ugo":[44.4064,8.93151],"Trattoria Rosmarino":[44.40763,8.93354],"Trattoria dell'Acciughetta":[44.41462,8.92481],"Nannini (Banchi di Sopra)":[43.31956,11.33141],"Antica Trattoria Papei":[43.31706,11.33244],"Osteria il Vinaio":[43.32628,11.32641],"Osteria Le Logge":[43.31847,11.33335],"Osteria degli Svitati":[43.31966,11.32928],"Liberamente (Piazza del Campo)":[43.31789,11.33145],"Figli dei Fiori Bistrot":[45.81093,9.07211]});


/* ============ GUÍAS HECHAS A MANO: mesa y noche en Bari, Lecce y Cagliari — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.bari.push(
  {cat:"desayuno",nm:"El Focacciaro",m:["gastro"],d:"Focaccia fina y crujiente con tomate, de las favoritas de la gente de Bari.",q:"El Focacciaro Bari"},
  {cat:"comida",nm:"Strada delle Orecchiette (Arco Basso)",m:["gastro", "foto", "cultural"],d:"La calle de Bari Vecchia donde las señoras hacen orecchiette a mano en la puerta de casa; se compran a peso o se comen allí mismo por pocos euros.",q:"Arco Basso orecchiette Bari"},
  {cat:"cena",nm:"Osteria Le Arpie",m:["gastro"],d:"Osteria familiar y acogedora en Bari Vecchia: orecchiette con cime di rapa y cocina pugliesa.",q:"Osteria Le Arpie Bari"},
  {cat:"comida",nm:"Mastrociccio",m:["gastro"],d:"Comida callejera pugliesa en el centro (panzerotti, bombette).",q:"Mastrociccio Bari"}
);
DB.lecce.push(
  {cat:"desayuno",nm:"Caffè Alvino",m:["gastro"],d:"En la plaza Sant'Oronzo: el pasticciotto (pastelito de crema) de referencia, caliente y de pie en la barra con un café, entre las 8 y las 10:30.",q:"Caffe Alvino Lecce"}
);
DB.cagliari.push(
  {cat:"cena",nm:"Trattoria Lillicu",m:["gastro"],d:"La trattoria más conocida de la Marina: el camarero te canta el pescado del día. Reserva, en verano con días de antelación.",q:"Trattoria Lillicu Cagliari"},
  {cat:"comida",nm:"Trattoria da Serafino",m:["gastro"],d:"Trattoria amable de la Marina: culurgiones y espaguetis con erizo de mar.",q:"Trattoria da Serafino Cagliari"},
  {cat:"cena",nm:"Sa Schironada",m:["gastro"],d:"Abre todos los días y hasta tarde, cuando las trattorias pequeñas ya han cerrado cocina.",q:"Sa Schironada Cagliari"},
  {cat:"cena",nm:"Antica Cagliari",m:["gastro", "romantico"],d:"De los mejores restaurantes de la Marina, en la Via Sardegna; reserva.",q:"Antica Cagliari"},
  {cat:"desayuno",nm:"Caffè Svizzero",m:["gastro"],d:"Café histórico de mesas de mármol y techos altos junto a la Marina, con buena bollería.",q:"Caffe Svizzero Cagliari"},
  {cat:"desayuno",nm:"Rafè",m:["gastro"],d:"En la Via Sardegna, de los favoritos de la gente de aquí del desayuno al aperitivo.",q:"Rafe Cagliari"},
  {cat:"copas",nm:"Libarium Nostrum",m:["romantico", "foto"],d:"Bar en lo alto de la muralla del Castello, para el aperitivo con vistas.",q:"Libarium Nostrum Cagliari"}
);
Object.assign(COORDS,{"El Focacciaro":[41.12327,16.87551],"Strada delle Orecchiette (Arco Basso)":[41.12751,16.86701],"Osteria Le Arpie":[41.1293,16.86962],"Mastrociccio":[41.12627,16.87111],"Caffè Alvino":[40.35283,18.17312],"Trattoria Lillicu":[39.21396,9.11378],"Trattoria da Serafino":[39.21351,9.11426],"Sa Schironada":[39.21505,9.11256],"Antica Cagliari":[39.21446,9.11281],"Caffè Svizzero":[39.21541,9.11112],"Rafè":[39.21444,9.11311],"Libarium Nostrum":[39.2187,9.11507]});
BOOK.push([/^trattoria lillicu$/i,"días antes en verano","imprescindible reservar"]);

/* ============ GUÍAS HECHAS A MANO: mesa y noche en Oxford, York y Glasgow — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.oxford.push(
  {cat:"desayuno",nm:"Georgina's",m:["gastro"],d:"Café diminuto en una buhardilla del Covered Market, el favorito de los estudiantes: huevos revueltos con salmón y café de filtro.",q:"Georginas Oxford Covered Market"},
  {cat:"desayuno",nm:"Brown's Café",m:["gastro"],d:"Café sin adornos del Covered Market para un desayuno inglés contundente.",q:"Browns Cafe Covered Market Oxford"},
  {cat:"comida",nm:"The Old Bookbinders",m:["gastro"],d:"Pub de Jericho con comida de pub clásica a buen precio.",q:"Old Bookbinders Oxford"},
  {cat:"cena",nm:"The Magdalen Arms",m:["gastro"],d:"De los mejores gastropubs de Oxford: platos contundentes con producto de la zona.",q:"Magdalen Arms Oxford"},
  {cat:"cena",nm:"Pierre Victoire Bistrot",m:["gastro", "romantico"],d:"Bistró francés que sale en todas las listas de Oxford.",q:"Pierre Victoire Oxford"},
  {cat:"copas",nm:"The Half Moon (Oxford)",m:["fiesta"],d:"Pub irlandés pequeño con folk en directo los miércoles y domingos hasta tarde.",q:"Half Moon pub Oxford"}
);
DB.york.push(
  {cat:"desayuno",nm:"Brew and Brownie",m:["gastro"],d:"En Museum Street, famoso por sus torres de tortitas para desayunar.",q:"Brew and Brownie York"},
  {cat:"desayuno",nm:"Partisan (York)",m:["gastro"],d:"Café de aire de bosque en Micklegate con desayunos todo el día; el mejor brunch para Olive Magazine.",q:"Partisan York"},
  {cat:"comida",nm:"Shambles Market",m:["gastro", "compras"],kind:"mercado",d:"El mercado junto a las Shambles: puestos de comida de todo el mundo y buen café en Dark Horse.",q:"Shambles Market York"},
  {cat:"cena",nm:"Skosh",m:["gastro", "romantico"],d:"Cocina muy cuidada y buen ambiente, de los restaurantes con más fama de York.",q:"Skosh York"},
  {cat:"cena",nm:"The Star Inn the City",m:["gastro", "romantico"],d:"Terraza sobre el río Ouse con las mejores vistas al agua.",q:"Star Inn the City York"},
  {cat:"copas",nm:"The Fat Badger",m:["fiesta"],d:"Pub histórico en High Petergate, junto a la catedral.",q:"Fat Badger York"}
);
DB.glasgow.push(
  {cat:"desayuno",nm:"Café Gandolfi",m:["gastro"],d:"En Albion Street (Merchant City): desayuno escocés completo y haggis con neeps and tatties.",q:"Cafe Gandolfi Glasgow"},
  {cat:"comida",nm:"Mother India's Cafe",m:["gastro"],d:"Raciones de cocina india en Finnieston, elegido por Fodor's.",q:"Mother Indias Cafe Glasgow"},
  {cat:"cena",nm:"Cail Bruich",m:["gastro", "romantico"],lux:true,d:"Pescado escocés con técnica, en Great Western Road; estrella Michelin. Reserva.",q:"Cail Bruich Glasgow"}
);
Object.assign(COORDS,{"Georgina's":[51.75273,-1.25672],"Brown's Café":[51.75303,-1.25665],"The Old Bookbinders":[51.75855,-1.26973],"The Magdalen Arms":[51.74127,-1.23674],"Pierre Victoire Bistrot":[51.75864,-1.26181],"The Half Moon (Oxford)":[51.75031,-1.2435],"Brew and Brownie":[53.96105,-1.08563],"Partisan (York)":[53.95667,-1.08997],"Shambles Market":[53.95931,-1.08061],"Skosh":[53.95685,-1.08958],"The Star Inn the City":[53.96052,-1.08727],"The Fat Badger":[53.9627,-1.08488],"Café Gandolfi":[55.85823,-4.24414],"Mother India's Cafe":[55.86731,-4.29113],"Cail Bruich":[55.87751,-4.28924]});
BOOK.push([/^cail bruich$/i,"semanas","estrella Michelin"]);

/* ============ GUÍAS HECHAS A MANO: mesa y noche en Belfast, Brighton y Heidelberg — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.belfast.push(
  {cat:"desayuno",nm:"Established Coffee",m:["gastro"],d:"El café de Hill Street que cambió el café de Belfast, en el Cathedral Quarter.",q:"Established Coffee Belfast"},
  {cat:"comida",nm:"The Great Room",m:["gastro", "romantico"],d:"Bistró de los más animados de Belfast en un antiguo banco, famoso por el brunch del fin de semana.",q:"The Great Room Merchant Hotel Belfast"},
  {cat:"cena",nm:"Coppi",m:["gastro"],d:"Cicchetti (raciones a la italiana) en St Anne's Square; se llena.",q:"Coppi Belfast"},
  {cat:"cena",nm:"The Muddlers Club",m:["gastro", "romantico"],d:"Restaurante escondido con nombre de la sociedad secreta que se reunía aquí hace más de 200 años.",q:"Muddlers Club Belfast"},
  {cat:"copas",nm:"The John Hewitt",m:["fiesta"],d:"La casa de la cervecera Boundary en el Cathedral Quarter, con 16 grifos.",q:"John Hewitt Belfast"}
);
DB.brighton.push(
  {cat:"comida",nm:"LOST in the Lanes",m:["gastro"],d:"Café, bar y restaurante de Nile Street con carta de desayuno, comida y cena.",q:"Lost in the Lanes Brighton"},
  {cat:"cena",nm:"Burnt Orange",m:["gastro", "romantico"],d:"Elegido por el público mejor restaurante de Brighton en 2025, en The Lanes.",q:"Burnt Orange Brighton"},
  {cat:"cena",nm:"The Coal Shed",m:["gastro"],d:"Producto local a la brasa: rape a la barbacoa y costilla ahumada ocho horas.",q:"Coal Shed Brighton"},
  {cat:"copas",nm:"The Cricketers (Brighton)",m:["fiesta"],d:"El pub al que la gente de Brighton manda a los visitantes: sin música, buena cerveza y conversación.",q:"Cricketers Brighton"},
  {cat:"copas",nm:"The Crazy Goose",m:["fiesta", "gastro"],d:"Pub con comedor más cuidado en Boyce's Street, junto a The Lanes.",q:"Crazy Goose Brighton"}
);
DB.heidelberg.push(
  {cat:"desayuno",nm:"Café Knösel",m:["gastro", "cultural"],d:"Café de la Haspelgasse abierto en 1863 como panadería y confitería, en el casco antiguo.",q:"Cafe Knoesel Heidelberg"},
  {cat:"desayuno",nm:"Coffee Nerd",m:["gastro"],d:"Café de especialidad con grano nórdico tostado en casa.",q:"Coffee Nerd Heidelberg"},
  {cat:"cena",nm:"Weinstube Schnitzelbank",m:["gastro"],d:"Taberna de vinos del casco antiguo, la mejor valorada de Heidelberg.",q:"Schnitzelbank Heidelberg"},
  {cat:"comida",nm:"Kulturbrauerei Heidelberg",m:["gastro", "fiesta"],d:"Cervecería familiar con jardín en el casco antiguo, con su propia cerveza.",q:"Kulturbrauerei Heidelberg"}
);
Object.assign(COORDS,{"Established Coffee":[54.60264,-5.92726],"The Great Room":[54.60094,-5.92548],"Coppi":[54.60347,-5.92695],"The Muddlers Club":[54.60148,-5.92682],"The John Hewitt":[54.60198,-5.92842],"LOST in the Lanes":[50.82135,-0.14058],"Burnt Orange":[50.82162,-0.14293],"The Coal Shed":[50.82291,-0.14078],"The Cricketers (Brighton)":[50.82127,-0.14123],"The Crazy Goose":[50.82209,-0.14343],"Café Knösel":[49.41236,8.70903],"Coffee Nerd":[49.41236,8.70925],"Weinstube Schnitzelbank":[49.41147,8.70232],"Kulturbrauerei Heidelberg":[49.41314,8.71337]});


/* ============ GUÍAS HECHAS A MANO: mesa y noche en Leipzig, Berna y Basilea — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.leipzig.push(
  {cat:"desayuno",nm:"Zum Arabischen Coffe Baum",m:["gastro", "cultural"],d:"La casa de café más antigua de Leipzig, de las más antiguas de Europa, reabierta en marzo de 2025.",q:"Zum Arabischen Coffe Baum Leipzig"},
  {cat:"comida",nm:"Auerbachs Keller",m:["gastro", "cultural"],d:"La bodega de Fausto, con más de 500 años de cocina sajona: en la parte de abajo, asados contundentes.",q:"Auerbachs Keller Leipzig"},
  {cat:"cena",nm:"Ratskeller Leipzig",m:["gastro"],d:"El restaurante del ayuntamiento nuevo, con cocina sajona de la casera a la de cazuela.",q:"Ratskeller Leipzig"},
  {cat:"cena",nm:"Schaarschmidts",m:["gastro", "romantico"],d:"Cocina sajona de corte en un comedor que parece una casa antigua, en el barrio de Gohlis (tranvía).",q:"Schaarschmidts Leipzig"},
  {cat:"copas",nm:"Barfußgässchen (Drallewatsch)",m:["fiesta"],d:"La callejuela de bares y terrazas del centro, el corazón del «Drallewatsch» (salir de copas en sajón). Pide una Gose, la cerveza de Leipzig.",q:"Barfussgaesschen Leipzig"}
);
DB.berna.push(
  {cat:"desayuno",nm:"Einstein Café & bel étage",m:["gastro"],d:"Una institución de Berna en la Spitalgasse, con buenos cruasanes para desayunar.",q:"Einstein Cafe Bern"},
  {cat:"cena",nm:"Harmonie (Berna)",m:["gastro"],d:"Fondue en el casco antiguo, con terraza.",q:"Harmonie Bern fondue"},
  {cat:"cena",nm:"Altes Tramdepot",m:["gastro", "fiesta"],d:"Gran cervecería con fábrica propia junto al foso de los osos, fuera del casco antiguo.",q:"Altes Tramdepot Bern"},
  {cat:"cena",nm:"Rosengarten (restaurante)",m:["gastro", "romantico"],d:"Restaurante del jardín de las rosas con la vista de todo el casco antiguo.",q:"Rosengarten restaurant Bern"}
);
DB.basilea.push(
  {cat:"desayuno",nm:"Unternehmen Mitte",m:["gastro"],d:"Café-bar enorme y lleno en la Gerbergasse; se pide en la barra.",q:"Unternehmen Mitte Basel"},
  {cat:"comida",nm:"Markthalle Basel",m:["gastro"],kind:"mercado",d:"El antiguo mercado cubierto con unos 30 puestos de comida; bueno si llueve.",q:"Markthalle Basel"},
  {cat:"cena",nm:"Krafft (Basilea)",m:["gastro", "romantico"],d:"Terraza en el paseo del Rin del lado de Kleinbasel; 89 puntos Falstaff 2025.",q:"Krafft Basel"},
  {cat:"cena",nm:"Chez Donati",m:["gastro", "romantico"],lux:true,d:"Cocina italiana de mantel blanco con vistas al Rin en St. Johanns-Vorstadt.",q:"Chez Donati Basel"},
  {cat:"cena",nm:"Löwenzorn",m:["gastro"],d:"Restaurante clásico del casco antiguo.",q:"Loewenzorn Basel"}
);
Object.assign(COORDS,{"Zum Arabischen Coffe Baum":[51.34113,12.37292],"Auerbachs Keller":[51.33958,12.3755],"Ratskeller Leipzig":[51.33656,12.37303],"Schaarschmidts":[51.36687,12.37707],"Barfußgässchen (Drallewatsch)":[51.34083,12.37366],"Einstein Café & bel étage":[46.94801,7.44173],"Harmonie (Berna)":[46.94759,7.44826],"Altes Tramdepot":[46.94751,7.45965],"Rosengarten (restaurante)":[46.95093,7.46056],"Unternehmen Mitte":[47.55653,7.58818],"Markthalle Basel":[47.54926,7.58713],"Krafft (Basilea)":[47.56019,7.59174],"Chez Donati":[47.56421,7.58411],"Löwenzorn":[47.55676,7.5862]});


/* ============ GUÍAS HECHAS A MANO: mesa y noche en Róterdam, Utrecht, La Haya y Gante — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.roterdam.push(
  {cat:"desayuno",nm:"Loos (gran café)",m:["gastro", "foto"],d:"Gran café de los de antes para ver la ciudad de otra época.",q:"Loos Rotterdam cafe"},
  {cat:"desayuno",nm:"Spirit (Róterdam)",m:["gastro"],d:"Desayunos vegetarianos muy bien valorados.",q:"Spirit Rotterdam"}
);
DB.utrecht.push(
  {cat:"comida",nm:"Winkel van Sinkel",m:["gastro", "foto"],d:"Gran café en un edificio de 1839 sobre el canal, con bodega de tapas en el antiguo muelle.",q:"Winkel van Sinkel Utrecht"},
  {cat:"cena",nm:"Mej. Janssen",m:["gastro", "romantico"],d:"Cocina francesa y holandesa en una bodega de muelle a la orilla del canal.",q:"Mej Janssen Utrecht"},
  {cat:"cena",nm:"De Bakkerswinkel (Utrecht)",m:["gastro"],d:"Bodega de muelle con vistas al canal, de las que cuesta dejar.",q:"De Bakkerswinkel Utrecht"},
  {cat:"copas",nm:"Bar Bet",m:["romantico", "gastro"],d:"Bar de vinos en el canal Weduwe, con terraza cubierta sobre el agua.",q:"Bar Bet Utrecht"}
);
DB.lahaya.push(
  {cat:"desayuno",nm:"Walter Benedict",m:["gastro"],d:"Bistró del Denneweg con desayuno todo el día: del petit déjeuner a la tostada de aguacate.",q:"Walter Benedict Den Haag"},
  {cat:"desayuno",nm:"Bartine",m:["gastro"],d:"Café de Herengracht, entre la estación central y el Plein.",q:"Bartine Den Haag"},
  {cat:"comida",nm:"Bar Bowie",m:["gastro"],d:"Bar de vinos con cocina franco-mediterránea, abierto del desayuno a la cena.",q:"Bar Bowie Den Haag"},
  {cat:"cena",nm:"Dekxels",m:["gastro"],d:"Restaurante de moda en el estrecho Denneweg, de aire bohemio e industrial.",q:"Dekxels Den Haag"}
);
DB.gante.push(
  {cat:"desayuno",nm:"Simon Says (Gante)",m:["gastro"],d:"Café con desayunos, comidas y buenas tartas.",q:"Simon Says Ghent"},
  {cat:"desayuno",nm:"Take Five Espresso Bar",m:["gastro", "relax"],d:"Café con sofás en el piso de arriba frente a ventanales de suelo a techo.",q:"Take Five Ghent"},
  {cat:"cena",nm:"Amadeus (Patershol)",m:["gastro", "fiesta"],d:"El sitio de las costillas a la barbacoa del Patershol desde los años 90.",q:"Amadeus Gent ribs"},
  {cat:"cena",nm:"La Malcontenta",m:["gastro"],d:"Bar de tapas acogedor en el Patershol.",q:"La Malcontenta Gent"},
  {cat:"copas",nm:"Dulle Griet",m:["fiesta", "gastro"],d:"Más de 250 cervezas belgas; la «Max» viene en una bota de cristal y dejas un zapato en fianza.",q:"Dulle Griet Ghent"},
  {cat:"copas",nm:"'t Dreupelkot",m:["fiesta"],d:"Bar diminuto de jenever (ginebra holandesa) en el centro.",q:"t Dreupelkot Ghent"}
);
Object.assign(COORDS,{"Loos (gran café)":[51.90897,4.4793],"Spirit (Róterdam)":[51.92393,4.48799],"Winkel van Sinkel":[52.09193,5.11867],"Mej. Janssen":[52.09156,5.11773],"De Bakkerswinkel (Utrecht)":[52.09527,5.12364],"Bar Bet":[52.08976,5.12139],"Walter Benedict":[52.0861,4.31184],"Bartine":[52.08057,4.31909],"Bar Bowie":[52.07943,4.28277],"Dekxels":[52.08589,4.31169],"Simon Says (Gante)":[51.05931,3.7248],"Take Five Espresso Bar":[51.0523,3.72421],"Amadeus (Patershol)":[51.05424,3.72409],"La Malcontenta":[51.05757,3.72172],"Dulle Griet":[51.0573,3.72412],"'t Dreupelkot":[51.05627,3.72234]});


/* ============ GUÍAS HECHAS A MANO: mesa y noche en Kiruna, Hallstatt, Lucerna, Bratislava y Gdansk — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.kiruna.push(

);
DB.hallstatt.push(
  {cat:"comida",nm:"Rudolfsturm",m:["gastro", "foto"],d:"Restaurante en una torre de vigilancia del siglo XIII sobre el pueblo, junto a la mina de sal, con el lago a los pies; mejor fuera.",q:"Rudolfsturm Hallstatt"}
);
DB.lucerna.push(
  {cat:"desayuno",nm:"Heini Conditorei",m:["gastro"],d:"Pastelería donde se juntan los de Lucerna para un brunch contundente.",q:"Heini Conditorei Luzern"},
  {cat:"desayuno",nm:"Café Taburettli",m:["gastro", "relax"],d:"De los cafés favoritos que recomienda el turismo de Lucerna.",q:"Taburettli Luzern"},
  {cat:"comida",nm:"Rathaus Brauerei",m:["gastro", "fiesta"],d:"Cervecería junto al ayuntamiento, sobre el río, con platos alpinos en ambiente de pub.",q:"Rathaus Brauerei Luzern"},
  {cat:"cena",nm:"Wirtshaus zur Taube",m:["gastro"],d:"Posada rústica con cocina de Lucerna y de Suiza.",q:"Wirtshaus Taube Luzern"},
  {cat:"cena",nm:"Zunfthausrestaurant Pfistern",m:["gastro", "romantico"],d:"La casa gremial de 1578 en pleno casco antiguo, con terraza sobre el río.",q:"Pfistern Luzern"},
  {cat:"copas",nm:"Mill'Feuille",m:["fiesta", "romantico"],d:"Restaurante y bar a la orilla del río, punto de encuentro.",q:"Mill Feuille Luzern"},
  {cat:"copas",nm:"Rokka Café und Bar",m:["fiesta"],d:"Café de día y bar de noche, en la lista del turismo de Lucerna.",q:"Rokka Luzern"}
);
DB.bratislava.push(
  {cat:"comida",nm:"Prašná Bašta",m:["gastro"],d:"Cocina eslovaca tradicional en la Torre de la Pólvora del siglo XVI, de lo mejor del casco antiguo.",q:"Prasna Basta Bratislava"},
  {cat:"comida",nm:"Zylinder",m:["gastro"],d:"Café-restaurante de cocina austrohúngara, bien situado.",q:"Zylinder Bratislava"},
  {cat:"cena",nm:"Slovak Pub",m:["gastro", "fiesta"],d:"Justo fuera del casco antiguo: cocina eslovaca más barata y con más gente de aquí (lento si está lleno).",q:"Slovak Pub Bratislava"},
  {cat:"cena",nm:"Houdini",m:["gastro", "romantico"],lux:true,d:"El restaurante del hotel Marrol's, para una cena especial; reserva.",q:"Houdini Marrols Bratislava"}
);
DB.gdansk.push(
  {cat:"desayuno",nm:"Drukarnia (Mariacka)",m:["gastro"],d:"Café acogedor en la calle Mariacka: tortitas, hamburguesas de desayuno y huevos.",q:"Drukarnia Gdansk Mariacka"},
  {cat:"desayuno",nm:"Restauracja Gvara",m:["gastro"],d:"Junto a la basílica de Santa María, con cuatro desayunos (inglés, francés, continental y real polaco).",q:"Gvara Gdansk"},
  {cat:"comida",nm:"Bar Mleczny Stągiewna",m:["gastro"],d:"Bar de leche (comedor barato de toda la vida) para comer a la polaca por poco.",q:"Bar Mleczny Stagiewna Gdansk"},
  {cat:"cena",nm:"Masło Maślane",m:["gastro", "romantico"],d:"Cocina polaca moderna junto a la calle Mariacka.",q:"Maslo Maslane Gdansk"}
);
Object.assign(COORDS,{"Rudolfsturm":[47.56109,13.64307],"Heini Conditorei":[47.05361,8.3066],"Café Taburettli":[47.04907,8.30591],"Rathaus Brauerei":[47.05187,8.3065],"Wirtshaus zur Taube":[47.05072,8.30311],"Zunfthausrestaurant Pfistern":[47.0518,8.30582],"Mill'Feuille":[47.05183,8.30322],"Rokka Café und Bar":[47.05232,8.30471],"Prašná Bašta":[48.14544,17.10777],"Zylinder":[48.14189,17.10777],"Slovak Pub":[48.14833,17.11241],"Houdini":[48.14133,17.11353],"Drukarnia (Mariacka)":[54.34963,18.65595],"Restauracja Gvara":[54.34935,18.65327],"Bar Mleczny Stągiewna":[54.34739,18.6603],"Masło Maślane":[54.35236,18.64728]});


/* ============ GUÍAS HECHAS A MANO: mesa y noche en Alicante, Toulouse, Sorrento y Mánchester — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.alicante.push(
  {cat:"comida",nm:"Dársena",m:["gastro", "romantico"],d:"Arroces en el puerto, uno de los restaurantes del sello «Alicante Ciudad del Arroz».",q:"Darsena Alicante paella"},
  {cat:"cena",nm:"La Taberna del Gourmet",m:["gastro"],d:"Tapas elaboradas, recomendada por la Guía Michelin.",q:"Taberna del Gourmet Alicante"},
  {cat:"cena",nm:"D'Tablas",m:["gastro", "fiesta"],d:"Tapas y caña rápidas, llenas de gente de aquí.",q:"DTablas Alicante"}
);
DB.toulouse.push(
  {cat:"comida",nm:"Marché Victor Hugo",m:["gastro", "compras"],kind:"mercado",d:"El mercado cubierto: salchicha de Toulouse cruda en los charcuteros y, arriba, restaurantes de mercado a mediodía.",q:"Marche Victor Hugo Toulouse"},
  {cat:"cena",nm:"Le Bibent",m:["gastro", "romantico"],d:"Gran café histórico de la plaza del Capitolio, de los que recomiendan para el cassoulet.",q:"Le Bibent Toulouse"}
);
DB.sorrento.push(
  {cat:"comida",nm:"Trattoria Da Emilia",m:["gastro", "romantico"],d:"Trattoria familiar abierta en los años 50 en Marina Grande, cuando aún era puerto de pescadores; siéntate fuera.",q:"Trattoria da Emilia Marina Grande"},
  {cat:"cena",nm:"L'Antica Trattoria (Sorrento)",m:["gastro", "romantico"],d:"En el casco histórico, con terraza bajo una parra; recomendada por la Guía Michelin.",q:"Antica Trattoria Sorrento"},
  {cat:"cena",nm:"'O Parrucchiano La Favorita",m:["gastro", "romantico"],d:"Restaurante histórico con un gran jardín-terraza de limoneros; buena langosta.",q:"O Parrucchiano Sorrento"},
  {cat:"cena",nm:"Trattoria dei Mori",m:["gastro", "fiesta"],d:"Donde se juntan la cocina de Sorrento y la música.",q:"Trattoria dei Mori Sorrento"}
);
DB.manchester.push(
  {cat:"desayuno",nm:"Koffee Pot",m:["gastro"],d:"Desayuno inglés de los de siempre en Oldham Street, junto a Stevenson Square.",q:"Koffee Pot Manchester"}
);
Object.assign(COORDS,{"Dársena":[38.33848,-0.48674],"La Taberna del Gourmet":[38.34436,-0.48162],"D'Tablas":[38.34432,-0.48264],"Marché Victor Hugo":[43.60651,1.44665],"Le Bibent":[43.60378,1.44345],"Trattoria Da Emilia":[40.6276,14.36689],"L'Antica Trattoria (Sorrento)":[40.62674,14.37308],"'O Parrucchiano La Favorita":[40.6251,14.37177],"Trattoria dei Mori":[40.62589,14.37053],"Koffee Pot":[53.48414,-2.23325]});
BOOK.push([/^monastrell$/i,"unos días antes",""],[/^il buco \(sorrento\)$/i,"unos días antes",""]);

/* ============ GUÍAS HECHAS A MANO: espectáculos de noche: ópera en la Arena de Verona — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.verona.push(
  {cat:"copas",nm:"Ópera en la Arena de Verona",m:["cultural", "romantico"],show:"21:00",d:"El festival de ópera dentro del anfiteatro romano, con miles de espectadores bajo las estrellas (Aida, La Traviata…). Las funciones empiezan sobre las 21:00 y acaban pasada la medianoche; no hay función todas las noches: mira el calendario en arena.it. Lleva cojín y algo de abrigo si vas a la gradería de piedra.",q:"Arena di Verona opera night"}
);
Object.assign(COORDS,{"Ópera en la Arena de Verona":[45.43902,10.99493]});
SEASON.push([/^[oó]pera en la arena de verona$/i,[6,7,8,9],"del 11 de junio al 11 de septiembre (2027)",[["06-11","09-11"]]]);
DURX.push([/^[oó]pera en la arena de verona$/i,210]);
BOOK.push([/^[oó]pera en la arena de verona$/i,"semanas","Las entradas se compran en arena.it; las de gradería son las baratas."]);

/* ============ GUÍAS HECHAS A MANO: mesa y noche en Liverpool, Galway, Fráncfort y Tesalónica — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.liverpool.push(
  {cat:"desayuno",nm:"Bold Street Coffee",m:["gastro"],d:"Buen café y desayunos en Bold Street (bollo de brioche con salchicha, huevo, queso y aguacate).",q:"Bold Street Coffee Liverpool"},
  {cat:"desayuno",nm:"Café Tabac",m:["gastro", "fiesta"],d:"Unos 50 años dando desayunos a los habituales de Bold Street; de noche, para una copa.",q:"Cafe Tabac Liverpool"},
  {cat:"comida",nm:"Bakchich",m:["gastro"],d:"Comida callejera libanesa de calidad en Bold Street.",q:"Bakchich Liverpool"},
  {cat:"cena",nm:"Maray",m:["gastro"],d:"Raciones para compartir (este local, en el Britannia Pavilion del Albert Dock).",q:"Maray Liverpool"},
  {cat:"copas",nm:"Ye Cracke",m:["fiesta", "cultural"],d:"Pub histórico del barrio georgiano, el bar de John Lennon cuando era estudiante.",q:"Ye Cracke Liverpool"}
);
DB.galway.push(
  {cat:"desayuno",nm:"Ard Bia at Nimmos",m:["gastro"],d:"Cocina irlandesa con toques de fuera junto al Spanish Arch; Bib Gourmand Michelin 2025.",q:"Ard Bia Nimmos Galway"},
  {cat:"desayuno",nm:"Urban Grind",m:["gastro"],d:"Café animado del West End, el de la gente de Galway, barato y con opciones veganas.",q:"Urban Grind Galway"},
  {cat:"comida",nm:"Hooked (Galway)",m:["gastro"],d:"Platos de pescado contundentes y reconfortantes.",q:"Hooked Galway"},
  {cat:"comida",nm:"Dough Bros",m:["gastro"],d:"La pizza con más fama de Irlanda.",q:"Dough Bros Galway"},
  {cat:"cena",nm:"Rúibín",m:["gastro"],d:"De los mejores sitios de pescado de Galway, en Dock Road.",q:"Ruibin Galway"},
  {cat:"cena",nm:"Brasserie on the Corner",m:["gastro"],d:"Pescado y carne en Eglinton Street, con premios.",q:"Brasserie on the Corner Galway"}
);
DB.francfort.push(
  {cat:"desayuno",nm:"Hoppenworth & Ploch",m:["gastro"],d:"Tostador de café de Fráncfort con grano de origen transparente (este café, en el Westend).",q:"Hoppenworth Ploch Frankfurt"},
  {cat:"cena",nm:"Apfelwein Wagner",m:["gastro", "fiesta"],d:"Taberna de sidra (Apfelwein) de Sachsenhausen con salchichas y quesos; cierra los lunes.",q:"Apfelwein Wagner Frankfurt"},
  {cat:"cena",nm:"Fichtekränzi",m:["gastro", "fiesta"],d:"De las tabernas de sidra más antiguas, con mesas largas compartidas en la Wallstraße.",q:"Fichtekraenzi Frankfurt"},
  {cat:"comida",nm:"Zum Sachs",m:["gastro"],d:"Sidra de bodegas de la región servida en jarra Bembel.",q:"Zum Sachs Frankfurt"},
  {cat:"cena",nm:"Atschel",m:["gastro"],d:"Escalopes, vino de la zona y anillos de manzana fritos con azúcar y canela.",q:"Atschel Frankfurt"}
);
DB.tesalonica.push(
  {cat:"desayuno",nm:"Bougatsa Bantis",m:["gastro"],d:"La bougatsa (hojaldre de crema o queso) de referencia de Tesalónica; abre a las 6:30.",q:"Bougatsa Bantis Thessaloniki"},
  {cat:"cena",nm:"Foul tou Meze",m:["gastro", "fiesta"],d:"Raciones pequeñas en Ladadika, el barrio de la noche junto al puerto.",q:"Foul tou Meze Thessaloniki"}
);
Object.assign(COORDS,{"Bold Street Coffee":[53.40247,-2.97681],"Café Tabac":[53.40195,-2.97617],"Bakchich":[53.40339,-2.9794],"Maray":[53.39943,-2.99176],"Ye Cracke":[53.40044,-2.97199],"Ard Bia at Nimmos":[53.26958,-9.05379],"Urban Grind":[53.27,-9.0597],"Hooked (Galway)":[53.27146,-9.06103],"Dough Bros":[53.27478,-9.04804],"Rúibín":[53.27009,-9.05192],"Brasserie on the Corner":[53.27467,-9.05284],"Hoppenworth & Ploch":[50.12927,8.66622],"Apfelwein Wagner":[50.10061,8.68225],"Fichtekränzi":[50.10462,8.68905],"Zum Sachs":[50.10034,8.68514],"Atschel":[50.10484,8.68893],"Bougatsa Bantis":[40.64692,22.93809],"Foul tou Meze":[40.6345,22.93702]});
CLOSED.push([/^apfelwein wagner$/i,1,"los lunes"]);

/* ============ GUÍAS HECHAS A MANO: mesa y noche en Ginebra, Riga, Vilna y Liubliana — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.ginebra.push(
  {cat:"comida",nm:"Les Armures",m:["gastro", "romantico"],d:"El café más antiguo de Ginebra, en una casa del siglo XVII del casco viejo: fondue de setas y beicon, de tomate o mitad y mitad.",q:"Les Armures Geneve"},
  {cat:"cena",nm:"Au Vieux Carouge",m:["gastro"],d:"Fondue en Carouge, el barrio de aire italiano; se llena a mediodía y por la noche, reserva.",q:"Au Vieux Carouge"},
  {cat:"cena",nm:"Café des Négociants",m:["gastro", "romantico"],d:"Cocina francesa clásica en Carouge.",q:"Cafe des Negociants Carouge"},
  {cat:"desayuno",nm:"Oh Martine!",m:["gastro", "relax"],d:"Café de brunch con terraza para los días de sol.",q:"Oh Martine Geneve"}
);
DB.riga.push(
  {cat:"desayuno",nm:"Little Lane Cafe",m:["gastro"],d:"Café del casco antiguo para un café tranquilo o un brunch.",q:"Little Lane Cafe Riga"},
  {cat:"desayuno",nm:"This Place Doesn't Need A Name",m:["gastro", "fiesta"],d:"Café de desayunos de día y bar de cócteles de noche.",q:"This Place Doesnt Need A Name Riga"},
  {cat:"comida",nm:"Ala Pagrabs",m:["gastro", "fiesta"],d:"Taberna en un sótano del casco antiguo con cervezas letonas, cocina local y música en directo.",q:"Ala Pagrabs Riga"},
  {cat:"cena",nm:"Neiburgs",m:["gastro", "romantico"],d:"Cocina de raíz letona puesta al día en el casco antiguo.",q:"Neiburgs restaurant Riga"},
  {cat:"copas",nm:"B Bārs",m:["fiesta"],d:"Junto a la catedral: catas de bálsamo negro (el licor de hierbas de Riga) y DJs el fin de semana.",q:"B Bars Riga"},
  {cat:"copas",nm:"Gimlet Nights",m:["fiesta", "romantico"],d:"Bar de cócteles donde pedir uno con bálsamo negro.",q:"Gimlet Nights Riga"}
);
DB.vilna.push(
  {cat:"cena",nm:"Užupio Kavinė",m:["gastro", "relax"],d:"Café-restaurante con terraza sobre el río en la república de Užupis.",q:"Uzupio kavine Vilnius"},
  {cat:"desayuno",nm:"Pinavija",m:["gastro"],d:"Café-panadería para probar el šakotis, el pastel de espetón lituano.",q:"Pinavija Vilnius"},
  {cat:"copas",nm:"Šnekutis",m:["fiesta", "gastro"],d:"Cervecería de cervezas lituanas de granja, con cocina de siempre.",q:"Snekutis Vilnius"}
);
DB.liubliana.push(
  {cat:"comida",nm:"Gostilna na Gradu",m:["gastro", "romantico"],d:"Cocina eslovena actual en el castillo (20-35 € por persona).",q:"Gostilna na Gradu Ljubljana"},
  {cat:"comida",nm:"Klobasarna",m:["gastro"],d:"Local pequeño y acogedor de salchicha de Carniola.",q:"Klobasarna Ljubljana"},
  {cat:"cena",nm:"Julija",m:["gastro", "romantico"],d:"Cocina eslovena y mediterránea en Stari trg.",q:"Julija Ljubljana"},
  {cat:"cena",nm:"Zlata Ladjica",m:["gastro"],d:"Cocina eslovena tradicional en el casco antiguo.",q:"Zlata Ladjica Ljubljana"},
  {cat:"desayuno",nm:"Manna (Liubliana)",m:["gastro"],d:"Cocina eslovena y mediterránea del desayuno a la cena, en la guía Gault&Millau.",q:"Manna Ljubljana"}
);
Object.assign(COORDS,{"Les Armures":[46.2013,6.14728],"Au Vieux Carouge":[46.1836,6.13964],"Café des Négociants":[46.18567,6.14028],"Oh Martine!":[46.19987,6.16272],"Little Lane Cafe":[56.95137,24.10592],"This Place Doesn't Need A Name":[56.95652,24.12758],"Ala Pagrabs":[56.94616,24.10782],"Neiburgs":[56.94851,24.10566],"B Bārs":[56.94926,24.10371],"Gimlet Nights":[56.95886,24.12289],"Užupio Kavinė":[54.68053,25.29291],"Pinavija":[54.68574,25.27934],"Šnekutis":[54.67794,25.28251],"Gostilna na Gradu":[46.04863,14.5086],"Klobasarna":[46.05041,14.50788],"Julija":[46.04795,14.50628],"Zlata Ladjica":[46.04826,14.50528],"Manna (Liubliana)":[46.04335,14.50511]});


/* ============ GUÍAS HECHAS A MANO: mesa y noche en Mykonos, Chania, Lagos y Segovia — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.mykonos.push(
  {cat:"comida",nm:"Pasta Fresca Barkia",m:["gastro"],d:"Italiano de tres plantas de 1978, junto al puerto viejo y Little Venice.",q:"Pasta Fresca Barkia Mykonos"},
  {cat:"copas",nm:"Veranda Bar (Little Venice)",m:["romantico", "fiesta"],d:"Cócteles sobre el agua en Little Venice para el atardecer; caro, pero por las vistas.",q:"Veranda bar Little Venice Mykonos"}
);
DB.chania.push(
  {cat:"desayuno",nm:"Iordanis (bougatsa)",m:["gastro"],d:"Bougatsa cretense (hojaldre estirado a mano con crema, canela y azúcar) desde 1924: el desayuno de Chania.",q:"Iordanis bougatsa Chania"},
  {cat:"comida",nm:"Chrisostomos",m:["gastro"],d:"Taberna premiada, a menudo nombrada la mejor de Creta; barata.",q:"Chrisostomos Chania"},
  {cat:"cena",nm:"Salis",m:["gastro", "romantico"],d:"En el paseo del puerto: el sitio del atardecer y del mejor pescado; reserva para las 19-21.",q:"Salis Chania"},
  {cat:"cena",nm:"Adespoto",m:["gastro", "fiesta"],d:"Taberna en el patio de una casa veneciana en ruinas junto al puerto, con buzuki.",q:"Adespoto Chania"}
);
DB.lagos.push(
  {cat:"desayuno",nm:"Black and White Coffee Shop",m:["gastro"],d:"El café más citado de Lagos, en la rua Marreiros Netto.",q:"Black and White Coffee Lagos"},
  {cat:"desayuno",nm:"The Studio Coffee Roaster",m:["gastro"],d:"Tostador con buen café, desayunos y comidas.",q:"The Studio coffee Lagos"},
  {cat:"comida",nm:"Abigail's Cafe",m:["gastro"],d:"Desayunos y comidas vegetarianas caseras y abundantes.",q:"Abigails Cafe Lagos"}
);
DB.segovia.push(
  {cat:"cena",nm:"El Bernardino",m:["gastro"],d:"Casa fundada en 1939, pionera de la escuela de hostelería de la ciudad.",q:"El Bernardino Segovia"},
  {cat:"cena",nm:"La Panera (Segovia)",m:["gastro"],d:"Junto a la catedral, con menú del día económico.",q:"La Panera Segovia"},
  {cat:"cena",nm:"Figón de los Comuneros",m:["gastro"],d:"Menú del día y cochinillo (unos 39 €) en el centro.",q:"Figon de los Comuneros Segovia"},
  {cat:"copas",nm:"Casa Seve",m:["fiesta", "gastro"],d:"Bar de tapas de los que recoge la gastroguía de Directo al Paladar.",q:"Casa Seve Segovia"}
);
Object.assign(COORDS,{"Pasta Fresca Barkia":[37.44674,25.32681],"Veranda Bar (Little Venice)":[37.44636,25.32624],"Iordanis (bougatsa)":[35.51291,24.01994],"Chrisostomos":[35.51867,24.0235],"Salis":[35.51836,24.02207],"Adespoto":[35.51637,24.0201],"Black and White Coffee Shop":[37.10152,-8.67366],"The Studio Coffee Roaster":[37.1007,-8.67197],"Abigail's Cafe":[37.09992,-8.67103],"El Bernardino":[40.94773,-4.12025],"La Panera (Segovia)":[40.95003,-4.12251],"Figón de los Comuneros":[40.94992,-4.12296],"Casa Seve":[40.95065,-4.12201]});
BOOK.push([/^salis$/i,"un día antes en verano","pide mesa para la puesta de sol"]);

/* ============ GUÍAS HECHAS A MANO: mesa y noche en Zaragoza, Estrasburgo, Turín e Ibiza — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.zaragoza.push(
  {cat:"comida",nm:"El Champi",m:["gastro"],d:"Una institución de El Tubo, famosa por su pincho de champiñón.",q:"El Champi Zaragoza"},
  {cat:"cena",nm:"Meli Melo (El Tubo)",m:["gastro", "fiesta"],d:"Pinchos en El Tubo, la zona de tapas entre la plaza del Pilar y la de España; más gente hacia las 21.",q:"Meli Melo Zaragoza"},
  {cat:"cena",nm:"Taberna El Lince",m:["gastro"],d:"En la plaza de Santa Marta, conocida por su pincho «El Guardia Civil».",q:"Taberna El Lince Zaragoza"}
);
DB.estrasburgo.push(
  {cat:"cena",nm:"Au Pont Corbeau",m:["gastro"],d:"Winstub del muelle Saint-Nicolas con Bib Gourmand Michelin 2025; reserva con dos semanas.",q:"Au Pont Corbeau Strasbourg"},
  {cat:"comida",nm:"Au Pont Saint-Martin",m:["gastro", "romantico"],d:"En la Petite France, junto al canal y entre casas de entramado: pide el coq au riesling.",q:"Au Pont Saint-Martin Strasbourg"},
  {cat:"cena",nm:"Winstub Zuem Strissel",m:["gastro"],d:"Winstub de las más conocidas, a unos pasos de la catedral (Gault&Millau 2026).",q:"Zuem Strissel Strasbourg"},
  {cat:"comida",nm:"La Corde à Linge",m:["gastro", "relax"],d:"Grande y moderna en la Petite France, con terraza de verano en la plaza Benjamin Zix.",q:"La Corde a Linge Strasbourg"}
);
DB.turin.push(
  {cat:"desayuno",nm:"Caffè al Bicerin",m:["gastro", "cultural"],d:"Abierto desde 1763, donde nació el bicerin (café, chocolate y nata en capas); con un cruasán, el desayuno de Turín.",q:"Caffe al Bicerin Torino"},
  {cat:"desayuno",nm:"Caffè Mulassano",m:["gastro"],d:"El café donde dicen que nació el tramezzino, con más de 30 rellenos.",q:"Caffe Mulassano Torino"},
  {cat:"comida",nm:"Scannabue",m:["gastro"],d:"Trattoria de barrio con Bib Gourmand de la Guía Michelin.",q:"Scannabue Torino"},
  {cat:"cena",nm:"Porto di Savona",m:["gastro"],d:"Clásicos del Piamonte (bagna cauda) en un comedor de los de antes.",q:"Porto di Savona Torino"},
  {cat:"cena",nm:"Trattoria Valenza",m:["gastro"],d:"Unas calles al norte del centro: bollito misto, vitello tonnato y callos.",q:"Trattoria Valenza Torino"},
  {cat:"copas",nm:"Pastis (Quadrilatero)",m:["fiesta", "gastro"],d:"Referencia del aperitivo en el Quadrilatero Romano; Turín dice haber inventado el aperitivo (de 18 a 21).",q:"Pastis Torino"}
);
DB.ibiza.push(
  {cat:"cena",nm:"La Torreta",m:["gastro", "romantico"],d:"Cocina mediterránea en la plaza de Vila, dentro de las murallas, de las más románticas.",q:"La Torreta Ibiza"},
  {cat:"comida",nm:"La Bodega (Ibiza)",m:["gastro", "fiesta"],d:"Tapas al pie de la rampa que sube a Dalt Vila.",q:"La Bodega Ibiza"}
);
Object.assign(COORDS,{"El Champi":[41.65354,-0.88008],"Meli Melo (El Tubo)":[41.65336,-0.88025],"Taberna El Lince":[41.65407,-0.87672],"Au Pont Corbeau":[48.57896,7.75029],"Au Pont Saint-Martin":[48.58002,7.74284],"Winstub Zuem Strissel":[48.58018,7.75077],"La Corde à Linge":[48.58123,7.74259],"Caffè al Bicerin":[45.07622,7.67903],"Caffè Mulassano":[45.06985,7.68681],"Scannabue":[45.05834,7.6791],"Porto di Savona":[45.0657,7.69336],"Trattoria Valenza":[45.08048,7.68391],"Pastis (Quadrilatero)":[45.07619,7.68111],"La Torreta":[38.90838,1.43541],"La Bodega (Ibiza)":[38.90833,1.43696]});
BOOK.push([/^au pont corbeau$/i,"dos semanas",""]);

/* ============ GUÍAS HECHAS A MANO: mesa y noche en Toledo, Verona, Zúrich y Helsinki — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.toledo.push(
  {cat:"cena",nm:"Taberna Skala",m:["gastro"],d:"Bar castizo de la Cuesta de la Sal con raciones contundentes (unos 20 €); reserva el fin de semana.",q:"Taberna Skala Toledo"},
  {cat:"desayuno",nm:"Masamadre (Toledo)",m:["gastro"],d:"Panadería-café para desayunar, recomendada por Directo al Paladar.",q:"Masamadre Toledo"}
);
DB.verona.push(
  {cat:"comida",nm:"Osteria del Bugiardo",m:["gastro", "fiesta"],d:"Aperitivo y cicchetti (raciones pequeñas) en una osteria del centro.",q:"Osteria del Bugiardo Verona"},
  {cat:"cena",nm:"Trattoria al Pompiere",m:["gastro"],d:"Abierta desde 1907: cocina veronesa de siempre (pearà, ragú de pato).",q:"Trattoria al Pompiere Verona"},
  {cat:"cena",nm:"Osteria al Duca",m:["gastro"],d:"Osteria rústica cerca de la Arena: tagliolini con salsa de calamar y carrilleras.",q:"Osteria al Duca Verona"},
  {cat:"copas",nm:"Osteria A La Carega",m:["fiesta", "gastro"],d:"Spritz con patatas, aceitunas y panini, el aperitivo veronés.",q:"Osteria a la Carega Verona"}
);
DB.zurich.push(
  {cat:"cena",nm:"Swiss Chuchi (Hotel Adler)",m:["gastro"],d:"Cocina suiza reconfortante (fondue, raclette) en el Niederdorf.",q:"Swiss Chuchi Zurich"},
  {cat:"cena",nm:"Zunfthaus zur Zimmerleuten",m:["gastro"],d:"Casa gremial con fondue sin límite.",q:"Zunfthaus zur Zimmerleuten"},
  {cat:"copas",nm:"Rheinfelder Bierhalle",m:["fiesta"],d:"Cervecería de toda la vida en la Niederdorfstrasse.",q:"Rheinfelder Bierhalle Zurich"}
);
DB.helsinki.push(
  {cat:"comida",nm:"Mercado Antiguo (Vanha kauppahalli)",m:["gastro", "compras"],kind:"mercado",d:"El mercado de ladrillo del siglo XIX en el puerto: puestos de sopa de salmón y bocadillos a buen precio.",q:"Old Market Hall Helsinki"},
  {cat:"comida",nm:"Mercado de Hietalahti",m:["gastro"],kind:"mercado",d:"El otro mercado cubierto, a un paseo de Kamppi.",q:"Hietalahti Market Hall"},
  {cat:"cena",nm:"Restaurant Story",m:["gastro"],d:"Junto a la plaza del Mercado, cocina con producto local.",q:"Story restaurant Helsinki"},
  {cat:"desayuno",nm:"Ipi Kulmakuppila",m:["gastro", "relax"],d:"Café de barrio con buena causa detrás (la recomienda Spotted by Locals).",q:"Ipi Kulmakuppila Helsinki"}
);
Object.assign(COORDS,{"Taberna Skala":[39.85835,-4.02385],"Masamadre (Toledo)":[39.86067,-4.02361],"Osteria del Bugiardo":[45.44296,10.99557],"Trattoria al Pompiere":[45.44195,10.99794],"Osteria al Duca":[45.44345,10.99939],"Osteria A La Carega":[45.44517,10.9945],"Swiss Chuchi (Hotel Adler)":[47.37313,8.54348],"Zunfthaus zur Zimmerleuten":[47.37064,8.54325],"Rheinfelder Bierhalle":[47.37591,8.54416],"Mercado Antiguo (Vanha kauppahalli)":[60.16616,24.95279],"Mercado de Hietalahti":[60.16302,24.92939],"Restaurant Story":[60.16604,24.95276],"Ipi Kulmakuppila":[60.18325,24.95383]});
BOOK.push([/^taberna skala$/i,"un día antes el fin de semana",""]);
HOURS.unshift([/^zeughauskeller$/i,"11:30","23:00","23:00"]);

/* ============ GUÍAS HECHAS A MANO: mesa y noche en Lyon, Marsella, Burdeos y Palermo — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.lyon.push(
  {cat:"comida",nm:"Bouchon Les Lyonnais",m:["gastro"],d:"Bouchon familiar al pie de Fourvière, en el Vieux Lyon: andouillette y quenelle de lucio.",q:"Bouchon Les Lyonnais"},
  {cat:"cena",nm:"La Meunière",m:["gastro"],d:"Bouchon de sala larga y estrecha abierto en 1921, casi sin cambios.",q:"La Meuniere Lyon"},
  {cat:"cena",nm:"Les Fines Gueules",m:["gastro"],d:"El bouchon de Joël Salzi, formado con Paul Bocuse, abierto en 2011.",q:"Les Fines Gueules Lyon"}
);
DB.marsella.push(
  {cat:"comida",nm:"Pain à l'ail",m:["gastro"],d:"Café detrás del Vieux Port con bullabesa en bocadillo de baguette con rouille.",q:"Pain a l ail Marseille"}
);
DB.burdeos.push(
  {cat:"desayuno",nm:"Baillardran",m:["gastro"],d:"Cannelés, el pastelito de Burdeos, en una de sus casas de siempre.",q:"Baillardran canele Bordeaux"},
  {cat:"comida",nm:"Marché des Capucins",m:["gastro", "compras"],kind:"mercado",d:"El gran mercado cubierto: ostras con vino blanco por la mañana.",q:"Marche des Capucins Bordeaux"},
  {cat:"cena",nm:"Soif",m:["gastro", "romantico"],d:"Bar de vinos con cocina de temporada, vino natural y buen ambiente (Time Out 2025).",q:"Soif Bordeaux"},
  {cat:"copas",nm:"Bar à Vin",m:["gastro", "romantico"],d:"El bar del Consejo del Vino de Burdeos, con copas desde unos 2 €.",q:"Bar a Vin Bordeaux CIVB"},
  {cat:"cena",nm:"L'Avant Comptoir du Palais",m:["gastro"],d:"Bar de vinos y raciones de los que recoge Starwinelist.",q:"Avant Comptoir du Palais Bordeaux"}
);
DB.palermo.push(
  {cat:"comida",nm:"Trattoria da Pino",m:["gastro"],d:"Trattoria barata en la Via dello Spezio; solo a mediodía, de lunes a sábado.",q:"Trattoria da Pino Palermo"},
  {cat:"cena",nm:"Trattoria Piccolo Napoli",m:["gastro"],d:"Pescado y fritos de los mejores de la ciudad, en la Piazzetta Mulino a Vento.",q:"Piccolo Napoli Palermo"},
  {cat:"comida",nm:"Antonello Street Food",m:["gastro"],d:"Arancine en la Via Porta di Castro.",q:"Antonello arancine Palermo"},
  {cat:"comida",nm:"Friggitoria Chiluzzo",m:["gastro"],d:"Puesto de fritos callejeros (panelle, crocchè) en la Kalsa.",q:"Friggitoria Chiluzzo Palermo"},
  {cat:"cena",nm:"Osteria Mercede",m:["gastro"],d:"Osteria de pescado y cocina siciliana.",q:"Osteria Mercede Palermo"},
  {cat:"desayuno",nm:"Cappadonia Gelati",m:["gastro"],d:"El mejor helado de Palermo para Culture Voyages (en Sicilia, también vale de desayuno con brioche).",q:"Cappadonia gelato Palermo"}
);
Object.assign(COORDS,{"Bouchon Les Lyonnais":[45.76187,4.82622],"La Meunière":[45.76531,4.83522],"Les Fines Gueules":[45.76497,4.82801],"Pain à l'ail":[43.29426,5.37603],"Baillardran":[44.84218,-0.57494],"Marché des Capucins":[44.83044,-0.56779],"Soif":[44.83989,-0.57249],"Bar à Vin":[44.84371,-0.57479],"L'Avant Comptoir du Palais":[44.8385,-0.56895],"Trattoria da Pino":[38.12688,13.3581],"Trattoria Piccolo Napoli":[38.12748,13.35848],"Antonello Street Food":[38.11191,13.35886],"Friggitoria Chiluzzo":[38.1163,13.37305],"Osteria Mercede":[38.12298,13.35118],"Cappadonia Gelati":[38.12282,13.36966]});
CLOSED.push([/^chez etienne$/i,0,"los domingos"]);
HOURS.unshift([/^trattoria da pino$/i,"12:00","15:30","15:30"]);
CLOSED.push([/^trattoria da pino$/i,0,"los domingos"]);

/* ============ GUÍAS HECHAS A MANO: mesa y noche en Funchal, Las Palmas, Santa Cruz de Tenerife y Bergen — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.funchal.push(
  {cat:"cena",nm:"Gavião Novo",m:["gastro"],d:"Pescado a la brasa en la Rua de Santa Maria; las mesas de la calle vuelan, reserva para cenar.",q:"Gaviao Novo Funchal"},
  {cat:"cena",nm:"Dona Joana Rabo-de-Peixe",m:["gastro"],d:"De los restaurantes de pescado más conocidos del casco viejo.",q:"Rabo de Peixe Funchal"}
);
DB.laspalmas.push(
  {cat:"comida",nm:"La Champiñonería",m:["gastro"],d:"Bar de Vegueta de los de siempre.",q:"La Champinoneria Vegueta"}
);
DB.santacruzdetenerife.push(
  {cat:"comida",nm:"Bodegón El Puntero",m:["gastro"],d:"Cocina canaria barata cerca del parque García Sanabria, lleno de gente de aquí.",q:"El Puntero Santa Cruz Tenerife"},
  {cat:"cena",nm:"Panzaburro Gastrotasca",m:["gastro"],d:"Junto al parque García Sanabria, en pleno casco viejo.",q:"Panzaburro Santa Cruz"},
  {cat:"comida",nm:"Taberna Ramón",m:["gastro", "fiesta"],d:"Tapas al lado de la plaza de toros.",q:"Taberna Ramon Santa Cruz"}
);
DB.bergen.push(
  {cat:"comida",nm:"Fjellskål",m:["gastro"],d:"En el mercado de pescado desde 1976, con más de 70 especies de pescado y marisco.",q:"Fjellskal Bergen"},
  {cat:"cena",nm:"Enhjørningen",m:["gastro", "romantico"],lux:true,d:"Pescado y marisco en una casa de madera de Bryggen.",q:"Enhjorningen Bergen"}
);
Object.assign(COORDS,{"Gavião Novo":[32.64801,-16.90142],"Dona Joana Rabo-de-Peixe":[32.64813,-16.90249],"La Champiñonería":[28.10165,-15.41292],"Bodegón El Puntero":[28.46817,-16.25387],"Panzaburro Gastrotasca":[28.46969,-16.2544],"Taberna Ramón":[28.46941,-16.25963],"Fjellskål":[60.39465,5.3236],"Enhjørningen":[60.39718,5.3234]});
HOURS.unshift([/^taberna ruel$/i,"12:30","22:30","22:30"],[/^bryggeloftet & stuene$/i,"12:00","23:00","23:00"]);

/* ============ GUÍAS HECHAS A MANO: Cáucaso: Tiflis, Ereván y Bakú — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.tiflis=[
  {cat:"sight",nm:"Ciudad vieja de Tiflis",m:["foto", "cultural", "compras"],kind:"barrio",d:"Las calles de casas con balcones de madera tallada entre el río Kurá y la fortaleza, con iglesias, sinagogas y la mezquita juntas.",q:"Old Tbilisi balconies"},
  {cat:"sight",nm:"Fortaleza de Narikala",m:["foto", "aventura"],kind:"mirador",d:"La fortaleza sobre la ciudad vieja, con la vista de todo Tiflis; se sube andando o en teleférico desde el parque Rike. Las fuentes no coinciden en el horario: confírmalo.",q:"Narikala Fortress Tbilisi"},
  {cat:"sight",nm:"Baños de azufre de Abanotubani",m:["relax", "cultural"],kind:"termas",d:"Los baños de cúpulas de ladrillo sobre las aguas sulfurosas que dieron nombre a la ciudad; cada casa tiene su horario y las salas privadas se reservan antes.",q:"Abanotubani sulfur baths"},
  {cat:"sight",nm:"Puente de la Paz",m:["foto", "romantico"],kind:"puente",d:"El puente peatonal de cristal y acero sobre el Kurá, iluminado por la noche.",q:"Bridge of Peace Tbilisi"},
  {cat:"sight",nm:"Catedral de la Santísima Trinidad (Sameba)",m:["cultural", "foto"],kind:"iglesia",d:"La gran catedral ortodoxa georgiana, en la colina de Elia.",q:"Sameba Cathedral Tbilisi"},
  {cat:"sight",nm:"Museo Nacional de Georgia",m:["cultural"],kind:"museo",d:"El museo de la avenida Rustaveli, con el oro de la Cólquida y los primeros homínidos de Dmanisi. Cerrado los lunes.",q:"Georgian National Museum"},
  {cat:"sight",nm:"Avenida Rustaveli",m:["foto", "compras"],kind:"barrio",d:"La gran avenida del siglo XIX con la ópera, el parlamento y los cafés.",q:"Rustaveli Avenue Tbilisi"},
  {cat:"sight",nm:"Mercado del Puente Seco",m:["compras", "foto"],kind:"mercado",d:"El rastro al aire libre junto al Puente Seco, con objetos soviéticos, cuernos de vino y cuadros.",q:"Dry Bridge Market Tbilisi"},
  {cat:"sight",nm:"Excursión a Mtskheta",m:["cultural", "foto"],d:"La antigua capital, Patrimonio de la Humanidad, con la catedral de Svetitskhoveli y el monasterio de Jvari sobre la confluencia de dos ríos, a media hora.",q:"Mtskheta Svetitskhoveli Jvari"},
  {cat:"atardecer",nm:"Parque Mtatsminda",m:["romantico", "foto"],kind:"mirador",d:"El parque en lo alto de la montaña de Tiflis, al que se sube en funicular, con la ciudad entera a los pies al caer la tarde.",q:"Mtatsminda Park Tbilisi"},
  {cat:"comida",nm:"Café Daphna",m:["gastro"],d:"El sitio de los khinkali (empanadillas de caldo): se viene a eso y solo a eso.",q:"Cafe Daphna Tbilisi khinkali"},
  {cat:"comida",nm:"Amo Rame Bani",m:["gastro"],d:"Khinkali, también sin carne, de los mismos que un bar de khinkali de Sololaki.",q:"Amo Rame Bani Tbilisi"},
  {cat:"cena",nm:"Poliphonia",m:["gastro", "romantico"],d:"Restaurante y bar de vinos relajado que celebra la cocina y el vino georgianos.",q:"Poliphonia Tbilisi"},
  {cat:"desayuno",nm:"Kikliko",m:["gastro"],d:"Para muchos, el mejor desayuno de Tiflis.",q:"Kikliko Tbilisi breakfast"},
  {cat:"desayuno",nm:"Lolita (Tiflis)",m:["gastro", "relax"],d:"Desayunos cuidados hasta primera hora de la tarde, en una casa con patio.",q:"Lolita Tbilisi"},
  {cat:"copas",nm:"Vino Underground",m:["gastro", "romantico"],d:"Bar de vino natural con una carta enorme de toda Georgia, la cuna del vino en ánforas (qvevri).",q:"Vino Underground Tbilisi"}
];
DB.erevan=[
  {cat:"sight",nm:"La Cascada (Ereván)",m:["foto", "cultural"],kind:"mirador",d:"La enorme escalinata de piedra blanca con jardines y esculturas, un museo al aire libre; arriba, Ereván y el Ararat.",q:"Cascade Complex Yerevan"},
  {cat:"sight",nm:"Plaza de la República (Ereván)",m:["foto"],kind:"plaza",d:"La plaza ovalada de toba rosa con las fuentes que bailan por la noche en verano.",q:"Republic Square Yerevan"},
  {cat:"sight",nm:"Matenadaran",m:["cultural"],kind:"museo",d:"El museo de manuscritos antiguos, con más de 23.000 manuscritos y fragmentos. Las fuentes no coinciden en el horario: confírmalo.",q:"Matenadaran Yerevan"},
  {cat:"sight",nm:"Memorial y Museo del Genocidio Armenio",m:["cultural"],kind:"museo",d:"El memorial de Tsitsernakaberd y su museo, sobre la colina. El museo cierra los lunes.",q:"Tsitsernakaberd Genocide Memorial"},
  {cat:"sight",nm:"Museo de Historia de Armenia",m:["cultural"],kind:"museo",d:"La historia del país en la plaza de la República.",q:"History Museum of Armenia"},
  {cat:"sight",nm:"Vernissage (Ereván)",m:["compras", "foto"],kind:"mercado",d:"El mercadillo de artesanía, alfombras y antigüedades junto a la plaza de la República.",q:"Vernissage market Yerevan"},
  {cat:"sight",nm:"Mezquita Azul (Ereván)",m:["cultural", "relax"],kind:"iglesia",d:"La mezquita persa del siglo XVIII con patio arbolado, la única de Ereván.",q:"Blue Mosque Yerevan"},
  {cat:"sight",nm:"Excursión a Garni y Geghard",m:["cultural", "foto", "aventura"],d:"El templo grecorromano de Garni sobre un desfiladero y el monasterio de Geghard excavado en la roca, a una hora.",q:"Garni temple Geghard"},
  {cat:"sight",nm:"Excursión a Khor Virap",m:["foto", "cultural"],d:"El monasterio al pie del monte Ararat, la vista más famosa de Armenia, a unos 45 minutos.",q:"Khor Virap Ararat"},
  {cat:"comida",nm:"Lavash (Ereván)",m:["gastro"],d:"Cocina armenia puesta al día, que recupera los antiguos desayunos enrollados en lavash.",q:"Lavash restaurant Yerevan"},
  {cat:"cena",nm:"Sherep",m:["gastro"],d:"Restaurante armenio de los más populares del centro.",q:"Sherep Yerevan"},
  {cat:"cena",nm:"Dolmama",m:["gastro", "romantico"],d:"Platos tradicionales armenios más refinados (las dolmas, claro).",q:"Dolmama Yerevan"},
  {cat:"cena",nm:"Yerevan Tavern",m:["gastro", "fiesta"],d:"Una noche de banquete armenio de los de aquí, ruidosa, con música en directo.",q:"Yerevan Tavern"},
  {cat:"desayuno",nm:"Ponchikanots",m:["gastro"],d:"El café soviético de donuts de siempre, recuperado y todavía barato.",q:"Ponchikanots Yerevan"},
  {cat:"desayuno",nm:"Meghedi Cafe",m:["gastro"],d:"Café de todo el día donde coinciden gente de aquí, armenios de la diáspora y turistas.",q:"Meghedi Cafe Yerevan"},
  {cat:"copas",nm:"In Vino",m:["gastro", "romantico"],d:"El bar de vinos más popular de Ereván, en la calle Saryan, la de la fiesta anual del vino.",q:"In Vino Yerevan Saryan"}
];
DB.baku=[
  {cat:"sight",nm:"Ciudad Vieja de Bakú (Icherisheher)",m:["foto", "cultural", "compras"],kind:"barrio",d:"La ciudad amurallada, Patrimonio de la Humanidad, con caravasares, mezquitas y callejones; sus calles están siempre abiertas.",q:"Icherisheher Baku old city"},
  {cat:"sight",nm:"Torre de la Doncella",m:["foto", "cultural"],kind:"monumento",d:"La torre de piedra del siglo XII, símbolo de Bakú, con vistas desde arriba. Las fuentes no coinciden en el horario: confírmalo; hay entrada conjunta con el palacio.",q:"Maiden Tower Baku"},
  {cat:"sight",nm:"Palacio de los Shirvanshah",m:["cultural"],kind:"palacio",d:"El conjunto de palacio, mezquita y mausoleos del siglo XV, el mayor sitio de la Ciudad Vieja (1-2 horas). Todos los días, de 10 a 18.",q:"Palace of the Shirvanshahs"},
  {cat:"sight",nm:"Centro Heydar Aliyev",m:["foto", "cultural"],kind:"museo",d:"El edificio blanco y ondulado de Zaha Hadid, con exposiciones dentro; confirma el horario en su web.",q:"Heydar Aliyev Center Baku"},
  {cat:"sight",nm:"Bulevar de Bakú",m:["relax", "romantico"],kind:"parque",d:"El paseo marítimo de kilómetros junto al Caspio, con parques y cafés.",q:"Baku Boulevard Caspian"},
  {cat:"sight",nm:"Museo de la Alfombra de Azerbaiyán",m:["cultural"],kind:"museo",d:"El museo en forma de alfombra enrollada junto al bulevar, con alfombras de todo el país.",q:"Azerbaijan Carpet Museum"},
  {cat:"sight",nm:"Excursión a Gobustán y los volcanes de lodo",m:["aventura", "cultural", "foto"],d:"Los petroglifos de la Edad de Piedra de Gobustán, Patrimonio de la Humanidad, y los volcanes de lodo cercanos, a una hora al sur.",q:"Gobustan petroglyphs"},
  {cat:"sight",nm:"Excursión al Ateshgah y Yanar Dag",m:["cultural", "foto"],d:"El templo del fuego de Surakhani y la ladera que arde sola desde hace siglos, en la península de Absherón.",q:"Ateshgah Surakhani fire temple"},
  {cat:"atardecer",nm:"Parque de las Tierras Altas",m:["romantico", "foto"],kind:"mirador",d:"El mirador sobre la bahía de Bakú, junto a las Torres de las Llamas, que se iluminan al anochecer.",q:"Highland Park Baku Flame Towers"},
  {cat:"cena",nm:"Art Club (Bakú)",m:["gastro", "romantico"],d:"Restaurante y galería en una casa del siglo XVIII rehabilitada, en una parte tranquila de la Ciudad Vieja.",q:"Art Club Baku"},
  {cat:"comida",nm:"Old Garden (Bakú)",m:["gastro", "relax"],d:"Mesas en un patio pequeño junto a la Torre de la Doncella.",q:"Old Garden Baku"},
  {cat:"desayuno",nm:"Qaynana",m:["gastro"],d:"Sitio rústico en plena Ciudad Vieja, para el primer desayuno.",q:"Qaynana Baku"},
  {cat:"desayuno",nm:"Entrée (Bakú)",m:["gastro"],d:"Panadería-café conocida por sus cruasanes, con varios locales.",q:"Entree Baku"}
];
Object.assign(COORDS,{"Ciudad vieja de Tiflis":[41.69223,44.80325],"Fortaleza de Narikala":[41.68773,44.80911],"Baños de azufre de Abanotubani":[41.68765,44.81148],"Puente de la Paz":[41.69299,44.80826],"Catedral de la Santísima Trinidad (Sameba)":[41.69755,44.81652],"Museo Nacional de Georgia":[41.69604,44.80022],"Avenida Rustaveli":[41.69916,44.79809],"Mercado del Puente Seco":[41.7005,44.80259],"Excursión a Mtskheta":[41.84629,44.71956],"Parque Mtatsminda":[41.69304,44.77948],"Café Daphna":[41.72896,44.77179],"Amo Rame Bani":[41.70741,44.7987],"Poliphonia":[41.69581,44.79219],"Kikliko":[41.70573,44.76957],"Lolita (Tiflis)":[41.70576,44.78703],"Vino Underground":[41.69086,44.80114],"La Cascada (Ereván)":[40.19142,44.51556],"Plaza de la República (Ereván)":[40.17803,44.51288],"Matenadaran":[40.19246,44.52221],"Memorial y Museo del Genocidio Armenio":[40.18572,44.48918],"Museo de Historia de Armenia":[40.17851,44.51386],"Vernissage (Ereván)":[40.17598,44.51818],"Mezquita Azul (Ereván)":[40.17788,44.50556],"Excursión a Garni y Geghard":[40.11234,44.73022],"Excursión a Khor Virap":[39.87839,44.57635],"Lavash (Ereván)":[40.18307,44.51625],"Sherep":[40.17839,44.51111],"Dolmama":[40.18054,44.51585],"Yerevan Tavern":[40.17904,44.51006],"Ponchikanots":[40.19023,44.51913],"Meghedi Cafe":[40.18538,44.51379],"In Vino":[40.18705,44.50894],"Ciudad Vieja de Bakú (Icherisheher)":[40.36596,49.83165],"Torre de la Doncella":[40.36615,49.83723],"Palacio de los Shirvanshah":[40.36619,49.83313],"Centro Heydar Aliyev":[40.39616,49.87022],"Bulevar de Bakú":[40.36619,49.83947],"Museo de la Alfombra de Azerbaiyán":[40.35985,49.83527],"Excursión a Gobustán y los volcanes de lodo":[40.08268,49.41208],"Excursión al Ateshgah y Yanar Dag":[40.41543,50.0086],"Parque de las Tierras Altas":[40.35748,49.82961],"Art Club (Bakú)":[40.36448,49.83371],"Old Garden (Bakú)":[40.36741,49.83702],"Qaynana":[40.36863,49.83598],"Entrée (Bakú)":[40.37195,49.83902]});
Object.assign(LOCALES,{GE:{...LOCALES.TR,n:"Georgia",tz:4,dst:0,tip:"Mira si la cuenta ya incluye el servicio.",meal:"Se come hacia las 14:00 y se cena a partir de las 20:00."},AM:{...LOCALES.TR,n:"Armenia",tz:4,dst:0,tip:"Mira si la cuenta ya incluye el servicio.",meal:"Se come hacia las 14:00 y se cena a partir de las 20:00."},AZ:{...LOCALES.TR,n:"Azerbaiyán",tz:4,dst:0,tip:"Mira si la cuenta ya incluye el servicio.",meal:"Se come hacia las 13:30 y se cena a partir de las 20:00."}});
Object.assign(KEYCC,{tiflis:"GE",erevan:"AM",baku:"AZ"});
Object.assign(FARES,{tiflis:"metro y bus (tarjeta Metromoney o sin contacto)",erevan:"metro y bus",baku:"metro y bus (tarjeta BakuKart)"});
Object.assign(CURR,{tiflis:{sym:"₾",rate:3,step:1,mult:.5},erevan:{sym:"֏",rate:430,step:100,mult:.5},baku:{sym:"₼",rate:1.9,step:1,mult:.6}});
Object.assign(ALIAS,{tiflis:"tiflis",tbilisi:"tiflis","tiflis georgia":"tiflis",georgia:"tiflis",erevan:"erevan",yerevan:"erevan","erevan armenia":"erevan",armenia:"erevan",baku:"baku","baku azerbaiyan":"baku",azerbaiyan:"baku"});
Object.assign(AUXQ,{tiflis:"Tbilisi",erevan:"Yerevan",baku:"Baku"});
if(!DESTINOS.some(d=>d.n==="Tiflis"))DESTINOS.push({n:"Tiflis",c:"Georgia",fl:"🇬🇪",key:"tiflis"});
if(!DESTINOS.some(d=>d.n==="Ereván"))DESTINOS.push({n:"Ereván",c:"Armenia",fl:"🇦🇲",key:"erevan"});
if(!DESTINOS.some(d=>d.n==="Bakú"))DESTINOS.push({n:"Bakú",c:"Azerbaiyán",fl:"🇦🇿",key:"baku"});
Object.assign(TRANSIT,{
  tiflis:"La ciudad vieja se hace andando; a Narikala, teleférico desde el parque Rike; a Mtatsminda, funicular. Más lejos, metro o taxi por aplicación. Antes de ir, mira las recomendaciones de viaje de Exteriores para Georgia.",
  erevan:"El centro se hace andando; al memorial del Genocidio, taxi. A Garni, Geghard y Khor Virap, excursión o taxi para el día. Antes de ir, mira las recomendaciones de viaje de Exteriores para Armenia.",
  baku:"La Ciudad Vieja y el bulevar se hacen andando; al Centro Heydar Aliyev, metro o taxi. A Gobustán y Absherón, excursión o taxi. Azerbaiyán pide visado electrónico: confírmalo, y mira las recomendaciones de viaje de Exteriores.",
});
CLOSED.push([/^museo nacional de georgia$/i,1,"los lunes"],[/^memorial y museo del genocidio armenio$/i,1,"los lunes (el museo)"]);
HOURS.unshift([/^palacio de los shirvanshah$/i,"10:00","18:00","18:00"],[/^museo nacional de georgia$/i,"10:00","18:00","18:00"]);
BOOK.push([/^ba[nñ]os de azufre de abanotubani$/i,"un día antes","las salas privadas se reservan; si llegas tarde puedes quedarte sin turno"]);
DURX.push([/excursi[oó]n a mtskheta/i,300],[/excursi[oó]n a garni y geghard/i,360],[/excursi[oó]n a khor virap/i,240],[/excursi[oó]n a gobust[aá]n/i,360],[/excursi[oó]n al ateshgah/i,240],[/^la cascada \(erev[aá]n\)$/i,120],[/^matenadaran$/i,120],[/^memorial y museo del genocidio armenio$/i,120],[/^palacio de los shirvanshah$/i,90]);
Object.assign(INFO_MAS.country,{"Georgia":["Georgiano","Tipo C y F · 220V"],"Armenia":["Armenio","Tipo C y F · 220V"],"Azerbaiyán":["Azerí","Tipo C y F · 220V"]});
Object.assign(INFO_MAS.best,{tiflis:["May – Jun · Sep – Oct","20° – 28°"],erevan:["May – Jun · Sep – Oct","20° – 29°"],baku:["May – Jun · Sep – Oct","20° – 28°"]});
Object.assign(INFO_MAS.cur,{tiflis:"Lari georgiano (₾)",erevan:"Dram armenio (֏)",baku:"Manat azerí (₼)"});
Object.assign(GUIDE_REV,{tiflis:"dic. 2026",erevan:"dic. 2026",baku:"dic. 2026"});

/* ============ GUÍAS HECHAS A MANO: mesa y noche en Núremberg — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.nuremberg.push(
  {cat:"comida",nm:"Bratwurst Röslein",m:["gastro"],d:"La salchichería más grande del mundo según el turismo de Núremberg, junto al ayuntamiento, con patio-cervecería: Rostbratwurst (de seis en seis o tres en panecillo) y Schäufele.",q:"Bratwurst Roeslein Nuernberg"},
  {cat:"comida",nm:"Zum Gulden Stern",m:["gastro", "cultural"],d:"Cocina histórica de salchichas desde 1419, a la parrilla y al momento.",q:"Zum Gulden Stern Nuernberg"},
  {cat:"cena",nm:"Bratwursthäusle",m:["gastro"],d:"Junto a San Sebaldo, con las salchichas a la brasa de leña de haya.",q:"Bratwursthaeusle Nuernberg"},
  {cat:"cena",nm:"Albrecht Dürer Stube",m:["gastro", "romantico"],d:"Cocina de Franconia junto a la Casa de Durero, con patio.",q:"Albrecht Duerer Stube Nuernberg"},
  {cat:"cena",nm:"Behringer's Bratwurstglöcklein",m:["gastro"],d:"Otra de las casas de Rostbratwurst del casco antiguo.",q:"Bratwurstgloecklein Nuernberg"}
);
Object.assign(COORDS,{"Bratwurst Röslein":[49.45458,11.07786],"Zum Gulden Stern":[49.4483,11.07088],"Bratwursthäusle":[49.45501,11.07665],"Albrecht Dürer Stube":[49.45622,11.07438],"Behringer's Bratwurstglöcklein":[49.44757,11.08131]});


/* ============ GUÍAS HECHAS A MANO: profundidad en Kiruna, Prizren, Pristina y Como — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.kiruna.push(
  {cat:"comida",nm:"Arctic Thai & Grill",m:["gastro"],d:"Tailandés y parrilla en el centro, de los más concurridos de Kiruna.",q:"Arctic Thai Grill Kiruna"},
  {cat:"cena",nm:"Restaurang Ripan",m:["gastro", "romantico"],lux:true,d:"El restaurante de Camp Ripan, con cocina inspirada en los sami y las ocho estaciones sami: reno, alce y pescado del norte. Reserva.",q:"Camp Ripan Kiruna restaurant"},
  {cat:"copas",nm:"The Bishops Arms (Kiruna)",m:["fiesta", "gastro"],d:"Pub de cervezas en Torggatan, con algo de comer.",q:"Bishops Arms Kiruna"},
  {cat:"sight",nm:"Hjalmar Lundbohmsgården",m:["cultural"],kind:"museo",d:"La casa del primer director de la mina, hoy museo de los comienzos de Kiruna y de LKAB, con café. Abre entre semana.",q:"Hjalmar Lundbohmsgarden Kiruna"},
  {cat:"atardecer",nm:"Luossavaara",m:["foto", "aventura"],kind:"mirador",d:"El monte de la antigua mina, a unos 2 km del centro: vistas de Kiruna, la mina y las montañas. Se sube andando o en bus.",q:"Luossavaara Kiruna"}
);
DB.prizren.push(
  {cat:"desayuno",nm:"Ambient (Prizren)",m:["gastro", "relax"],d:"Junto al río, un poco más abajo de la mezquita de Sinan Pasha: desayuno, comida o cena.",q:"Ambient Prizren"},
  {cat:"desayuno",nm:"Fellas (Prizren)",m:["gastro"],d:"Café-restaurante del centro que abre desde el desayuno hasta la cena.",q:"Fellas Prizren"},
  {cat:"comida",nm:"Gatsby Eat & Drink",m:["gastro"],d:"En la plaza Shadërvan, de los mejor valorados para comer.",q:"Gatsby Prizren"},
  {cat:"copas",nm:"BarAca (Prizren)",m:["fiesta"],d:"Uno de los dos bares pegados (con Qarshia) con los mejores cócteles de Prizren.",q:"BarAca Prizren"},
  {cat:"copas",nm:"Qarshia (Prizren)",m:["fiesta"],d:"Bar de cócteles junto a BarAca, en el casco viejo.",q:"Qarshia Prizren"},
  {cat:"sight",nm:"Iglesia de Nuestra Señora de Ljeviš",m:["cultural"],kind:"iglesia",d:"Iglesia serbia del siglo XIV con frescos, Patrimonio de la Humanidad. Dañada en 2004 y restaurada: por dentro solo con cita; por fuera se ve siempre.",q:"Our Lady of Ljevis Prizren"},
  {cat:"sight",nm:"Complejo de la Liga de Prizren",m:["cultural"],kind:"museo",d:"La casa otomana amurallada donde se reunió la Liga albanesa de 1878, hoy pequeño museo (un par de euros).",q:"League of Prizren complex"}
);
DB.pristina.push(
  {cat:"desayuno",nm:"Dit' e Nat'",m:["gastro", "cultural"],d:"Librería-café a unos pasos de Soma, con tartas veganas de las mejores de la ciudad.",q:"Dit e Nat Prishtina"},
  {cat:"desayuno",nm:"Lulu's Coffee & Wine",m:["gastro", "relax"],d:"Café con buen ambiente y de los mejores cafés de Pristina.",q:"Lulus Coffee Wine Prishtina"},
  {cat:"comida",nm:"Liburnia",m:["gastro", "cultural"],d:"Cocina tradicional en una casa antigua, de los restaurantes más bonitos de Pristina.",q:"Liburnia Prishtina"},
  {cat:"comida",nm:"Home Restaurant & Bar",m:["gastro"],d:"Restaurante de siempre con platos de todo el mundo.",q:"Home Restaurant Bar Prishtina"},
  {cat:"copas",nm:"Soma Book Station",m:["fiesta", "cultural"],d:"Librería, café y bar con música en directo, cine y charlas por la noche; de lo más recomendado de Pristina.",q:"Soma Book Station Prishtina"},
  {cat:"sight",nm:"Museo Etnológico Emin Gjiku",m:["cultural"],kind:"museo",d:"Una casa otomana del siglo XVIII con jardín amurallado: joyas, trajes y la vida de una familia de Pristina, con visita guiada en inglés.",q:"Emin Gjiku Ethnological Museum"},
  {cat:"sight",nm:"Museo de Kosovo",m:["cultural"],kind:"museo",d:"El museo nacional, con la arqueología de Kosovo y la «Diosa en el trono» de terracota.",q:"Kosovo Museum Prishtina"},
  {cat:"sight",nm:"Mezquita de Jashar Pasha",m:["cultural", "foto"],kind:"iglesia",d:"Mezquita otomana del casco viejo, restaurada en 2015.",q:"Jashar Pasha Mosque Prishtina"}
);
DB.como.push(
  {cat:"desayuno",nm:"Pasticceria Melillo",m:["gastro"],d:"Pastelería para desayunar a la italiana, cerca del centro de Como.",q:"Pasticceria Melillo Como"},
  {cat:"desayuno",nm:"Yogurt & Co (Como)",m:["gastro", "relax"],d:"En el centro, para un desayuno que no sea solo cruasán.",q:"Yogurt Co Como"},
  {cat:"comida",nm:"Crotto del Sergente",m:["gastro"],d:"Cocina del lago y de la Lombardía en un crotto (bodega) de las afueras de Como.",q:"Crotto del Sergente Como"},
  {cat:"copas",nm:"Fresco Cocktail Shop",m:["fiesta"],d:"Cócteles en el casco antiguo.",q:"Fresco Cocktail Shop Como"},
  {cat:"sight",nm:"Tempio Voltiano",m:["cultural"],kind:"museo",d:"El templo neoclásico de 1927 a la orilla del lago, museo de Alessandro Volta y sus pilas. Cierra los lunes.",q:"Tempio Voltiano Como"},
  {cat:"sight",nm:"Basílica de Sant'Abbondio",m:["cultural"],kind:"iglesia",d:"La gran iglesia románica del siglo XI, con dos campanarios y frescos góticos en el ábside.",q:"Basilica Sant Abbondio Como"},
  {cat:"sight",nm:"Casa del Fascio de Como",m:["cultural", "foto"],kind:"monumento",d:"El edificio racionalista de Giuseppe Terragni (1936), uno de los grandes de la arquitectura moderna italiana; se ve por fuera.",q:"Casa del Fascio Como Terragni"},
  {cat:"sight",nm:"Broletto de Como",m:["cultural", "foto"],kind:"monumento",d:"El antiguo ayuntamiento del siglo XIII, de piedra blanca, gris y roja, pegado a la catedral.",q:"Broletto Como"}
);
Object.assign(COORDS,{"Arctic Thai & Grill":[67.85978,20.22301],"Restaurang Ripan":[67.86052,20.24388],"The Bishops Arms (Kiruna)":[67.84929,20.30673],"Hjalmar Lundbohmsgården":[67.86938,20.20655],"Luossavaara":[67.86772,20.19999],"Ambient (Prizren)":[42.2099,20.74326],"Fellas (Prizren)":[42.20991,20.73839],"Gatsby Eat & Drink":[42.20918,20.74029],"BarAca (Prizren)":[42.20846,20.74111],"Qarshia (Prizren)":[42.20851,20.74118],"Iglesia de Nuestra Señora de Ljeviš":[42.2116,20.73589],"Complejo de la Liga de Prizren":[42.21148,20.74376],"Dit' e Nat'":[42.66388,21.16408],"Lulu's Coffee & Wine":[42.66148,21.1605],"Liburnia":[42.65008,21.15213],"Home Restaurant & Bar":[42.64491,21.16677],"Soma Book Station":[42.66403,21.16257],"Museo Etnológico Emin Gjiku":[42.66869,21.16819],"Museo de Kosovo":[42.66575,21.16627],"Mezquita de Jashar Pasha":[42.66604,21.16637],"Pasticceria Melillo":[45.80037,9.08997],"Yogurt & Co (Como)":[49.6515,-124.95804],"Crotto del Sergente":[45.80043,9.10997],"Fresco Cocktail Shop":[36.87005,-119.76341],"Tempio Voltiano":[45.81483,9.07525],"Basílica de Sant'Abbondio":[45.80243,9.08061],"Casa del Fascio de Como":[45.81229,9.08597],"Broletto de Como":[45.81189,9.08305]});
CLOSED.push([/^hjalmar lundbohmsg[aå]rden$/i,[0,6],"los fines de semana"],[/^tempio voltiano$/i,1,"los lunes"]);
HOURS.unshift([/^tempio voltiano$/i,"10:00","17:30","17:30"]);

/* ============ GUÍAS HECHAS A MANO: profundidad en Hallstatt, Kotor, Berat y Sarandë — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.hallstatt.push(
  {cat:"desayuno",nm:"Seecafé Hallstatt",m:["gastro", "relax"],d:"Café junto al lago con desayunos, tostadas y tartas; de los mejores sitios del pueblo para desayunar. Lleva efectivo.",q:"Seecafe Hallstatt"},
  {cat:"desayuno",nm:"Café Derbl",m:["gastro"],d:"Café con dulces austriacos y helados hechos en casa; también platos a mediodía.",q:"Cafe Derbl Hallstatt"},
  {cat:"comida",nm:"Bacht's Polreich",m:["gastro", "relax"],d:"Restaurante-café sencillo con vistas al lago.",q:"Bachts Polreich Hallstatt"},
  {cat:"comida",nm:"Bräugasthof Hallstatt",m:["gastro"],d:"Posada histórica junto al lago con cocina austriaca; solo efectivo.",q:"Braugasthof Hallstatt"},
  {cat:"cena",nm:"Gasthof Zauner",m:["gastro", "romantico"],d:"Pescado del lago (reinanke, trucha) y producto de la zona.",q:"Gasthof Zauner Hallstatt"},
  {cat:"cena",nm:"Das Kainz",m:["gastro"],d:"El primero de la lista de Culture Trip de los restaurantes de Hallstatt.",q:"Das Kainz Hallstatt"},
  {cat:"sight",nm:"Museo del Patrimonio Mundial de Hallstatt",m:["cultural"],kind:"museo",d:"7.000 años de la sal de Hallstatt, de la Edad del Hierro (la «cultura de Hallstatt») a hoy.",q:"Welterbemuseum Hallstatt"}
);
DB.kotor.push(
  {cat:"desayuno",nm:"CAVE Coffee Speciality",m:["gastro"],d:"Café de especialidad en el casco antiguo.",q:"CAVE coffee Kotor"},
  {cat:"desayuno",nm:"Mon Bistro Cafétéria",m:["gastro", "relax"],d:"Para un brunch en el casco antiguo.",q:"Mon Bistro Kotor"},
  {cat:"cena",nm:"La Catedral Pasta Bar",m:["gastro", "romantico"],d:"Pasta fresca junto a la catedral; de lo más recomendado para cenar dentro de las murallas.",q:"La Catedral Kotor pasta"},
  {cat:"copas",nm:"Old Winery Wine Bar",m:["gastro", "romantico"],d:"Bar de vinos junto a la puerta del Río, dentro y fuera.",q:"Old Winery Kotor"},
  {cat:"copas",nm:"Bocalibre",m:["fiesta", "cultural"],d:"Bar en una placita del casco antiguo.",q:"Bocalibre Kotor"},
  {cat:"sight",nm:"Museo Marítimo de Montenegro",m:["cultural"],kind:"museo",d:"En el palacio barroco Grgurina, en la plaza de la Marina de Boka: la historia marinera de la bahía de Kotor.",q:"Maritime Museum Montenegro Kotor"},
  {cat:"sight",nm:"Iglesia de San Nicolás (Kotor)",m:["cultural"],kind:"iglesia",d:"La iglesia ortodoxa más importante de Kotor, en la plaza de San Lucas.",q:"St Nicholas Church Kotor"},
  {cat:"sight",nm:"Iglesia de San Lucas (Kotor)",m:["cultural"],kind:"iglesia",d:"La pequeña iglesia de 1195 de la misma plaza, católica y después ortodoxa.",q:"St Luke Church Kotor"},
  {cat:"sight",nm:"Museo de los Gatos (Kotor)",m:["cultural", "foto"],kind:"museo",d:"Colección privada de postales, grabados y anuncios antiguos con gatos, la mascota de Kotor.",q:"Cats Museum Kotor"}
);
DB.berat.push(
  {cat:"comida",nm:"Temi (Berat)",m:["gastro"],d:"Cocina albanesa cerca del castillo.",q:"Temi restaurant Berat"},
  {cat:"comida",nm:"Heaven's Kitchen (Berat)",m:["gastro"],d:"Comida callejera albanesa junto a la mezquita de los Solteros.",q:"Heavens Kitchen Berat"},
  {cat:"sight",nm:"Museo Iconográfico Onufri",m:["cultural"],kind:"museo",d:"Los iconos de Onufri y su escuela, con su famoso rojo, en la catedral de la Dormición dentro del castillo. Cierra los lunes.",q:"Onufri Iconographic Museum Berat"}
);
DB.sarande.push(
  {cat:"comida",nm:"Mare Nostrum Cuisine",m:["gastro", "romantico"],d:"De los restaurantes que recomienda Fodor's en Sarandë.",q:"Mare Nostrum Saranda"},
  {cat:"copas",nm:"Wine Bar Kristiano",m:["romantico", "foto"],d:"Bar de vinos en la colina detrás de la ciudad, con la bahía a los pies al atardecer.",q:"Wine Bar Kristiano Saranda"}
);
Object.assign(COORDS,{"Seecafé Hallstatt":[47.55636,13.64813],"Café Derbl":[47.56254,13.64934],"Bacht's Polreich":[47.55831,13.64715],"Bräugasthof Hallstatt":[47.56087,13.64804],"Gasthof Zauner":[47.56229,13.64886],"Das Kainz":[47.56305,13.64912],"Museo del Patrimonio Mundial de Hallstatt":[47.56193,13.64897],"CAVE Coffee Speciality":[42.41919,18.77448],"Mon Bistro Cafétéria":[42.42404,18.77152],"La Catedral Pasta Bar":[42.42448,18.77168],"Old Winery Wine Bar":[42.42547,18.7719],"Bocalibre":[42.42566,18.77181],"Museo Marítimo de Montenegro":[42.42504,18.77139],"Iglesia de San Nicolás (Kotor)":[42.42578,18.77088],"Iglesia de San Lucas (Kotor)":[42.42549,18.7712],"Museo de los Gatos (Kotor)":[42.4251,18.77025],"Temi (Berat)":[40.70869,19.94593],"Heaven's Kitchen (Berat)":[40.70458,19.94988],"Museo Iconográfico Onufri":[40.70896,19.94525],"Mare Nostrum Cuisine":[39.87039,20.01476],"Wine Bar Kristiano":[39.87478,20.01744]});
CLOSED.push([/^museo iconogr[aá]fico onufri$/i,1,"los lunes"]);
HOURS.unshift([/^museo del patrimonio mundial de hallstatt$/i,"10:00","18:00","15:00"]);

/* ============ GUÍAS HECHAS A MANO: profundidad en Lecce, Rodas, Rovaniemi y Ponta Delgada — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.lecce.push(
  {cat:"comida",nm:"Osteria da Angiulino",m:["gastro"],d:"Casa de comidas salentina sencilla, siempre llena y muy barata; de las más recomendadas de Lecce.",q:"Osteria da Angiulino Lecce"},
  {cat:"comida",nm:"Trattoria Le Zie",m:["gastro"],d:"Cocina salentina casera de toda la vida (cucina casareccia).",q:"Trattoria Le Zie Lecce"},
  {cat:"cena",nm:"Osteria degli Spiriti",m:["gastro", "romantico"],d:"Los clásicos de Salento y algún plato distinto, en un local más elegante.",q:"Osteria degli Spiriti Lecce"},
  {cat:"cena",nm:"La Cucina di Mamma Elvira",m:["gastro"],d:"El restaurante de la enoteca Mamma Elvira, para una cena salentina más contundente.",q:"Cucina Mamma Elvira Lecce"},
  {cat:"copas",nm:"Enoteca Mamma Elvira",m:["gastro", "romantico"],d:"Vinoteca con vinos de Puglia por copas, de las favoritas de Lecce.",q:"Enoteca Mamma Elvira Lecce"},
  {cat:"sight",nm:"Castillo de Carlos V (Lecce)",m:["cultural"],kind:"palacio",d:"La fortaleza del siglo XVI en restauración: patio gratis y salas con visita guiada de unos 50 minutos. Cierra los lunes.",q:"Castello Carlo V Lecce"},
  {cat:"sight",nm:"Iglesia de Santa Chiara (Lecce)",m:["cultural"],kind:"iglesia",d:"Iglesia del siglo XV rehecha en barroco entre 1687 y 1691, con techos de papel maché del XVIII.",q:"Chiesa Santa Chiara Lecce"}
);
DB.rodas.push(
  {cat:"comida",nm:"To Marouli",m:["gastro"],d:"Taberna escondida detrás de la mezquita de Solimán, con platos del día y precios contenidos.",q:"To Marouli Rhodes"},
  {cat:"comida",nm:"Koukos (Rodas)",m:["gastro", "foto"],d:"Taberna con azotea sobre las murallas medievales.",q:"Koukos Rhodes"},
  {cat:"cena",nm:"Nireas (Rodas)",m:["gastro"],d:"Pescado fresco en la ciudad vieja, en Sofokleous.",q:"Nireas Rhodes fish"},
  {cat:"copas",nm:"Mozaik (Rodas)",m:["fiesta"],d:"Cócteles en la plaza Arionos, de los bares de referencia de la ciudad vieja.",q:"Mozaik Rhodes cocktail"},
  {cat:"copas",nm:"L'Eternel (Rodas)",m:["romantico", "gastro"],d:"Vinos y cócteles con aire francés, columpios y paredes encaladas.",q:"LEternel Rhodes bar"},
  {cat:"atardecer",nm:"Acrópolis de Rodas (monte Smith)",m:["foto", "cultural"],kind:"ruinas",d:"Las ruinas del templo de Apolo Pitio y el estadio en el monte Smith, al oeste de la ciudad vieja: 30 minutos de subida o el bus 5, y la puesta de sol sobre el mar.",q:"Acropolis of Rhodes Monte Smith"},
  {cat:"sight",nm:"Mezquita de Solimán (Rodas)",m:["cultural", "foto"],kind:"monumento",d:"La mezquita rosa de 1522 en lo alto de la calle Sokratous; cerrada a la visita, se ve por fuera.",q:"Suleiman Mosque Rhodes"},
  {cat:"sight",nm:"Foso de las murallas de Rodas",m:["foto", "relax"],kind:"monumento",d:"El paseo por el foso entre las murallas dobles de la ciudad vieja, entrando por la puerta d'Amboise.",q:"Rhodes moat walls walk"}
);
DB.rovaniemi.push(
  {cat:"copas",nm:"Uitto Pub",m:["fiesta", "gastro"],d:"Pub tranquilo con buenas cervezas, en el centro.",q:"Uitto Pub Rovaniemi"},
  {cat:"copas",nm:"Lapland Brewery",m:["gastro", "fiesta"],d:"La cervecería artesana de Rovaniemi, con su pub de cerveza recién hecha.",q:"Lapland Brewery Rovaniemi"},
  {cat:"sight",nm:"Korundi (Museo de Arte de Rovaniemi)",m:["cultural"],kind:"museo",d:"Antiguo almacén de correos de ladrillo rojo con el museo de arte y la sala de la Orquesta de Cámara de Laponia.",q:"Korundi Rovaniemi Art Museum"},
  {cat:"sight",nm:"Centro cultural de Alvar Aalto (Rovaniemi)",m:["cultural", "foto"],kind:"monumento",d:"El conjunto de ayuntamiento, biblioteca y teatro Lappia que diseñó Alvar Aalto tras la reconstrucción de la ciudad.",q:"Lappia Hall Rovaniemi Aalto"}
);
DB.pontadelgada.push(
  {cat:"comida",nm:"Xurrex",m:["gastro"],d:"Casa de siempre para el bistec a la azoriana con pimenta salgada, ajo y vino blanco.",q:"Xurrex Ponta Delgada"},
  {cat:"comida",nm:"Petiscaria O Calheta",m:["gastro"],d:"Cocina azoriana moderna en raciones.",q:"O Calheta Ponta Delgada"},
  {cat:"cena",nm:"Õtaka",m:["gastro", "romantico"],d:"Platos pequeños con una vuelta moderna a la cocina de las islas, buenos cócteles y postres caseros.",q:"Otaka Ponta Delgada"},
  {cat:"copas",nm:"Ta Gente",m:["fiesta", "gastro"],d:"De moda para tomar algo, tapear o los últimos cócteles; se llena.",q:"Ta Gente Ponta Delgada"},
  {cat:"atardecer",nm:"À Terra (azotea del hotel Azor)",m:["romantico", "foto"],d:"El bar de la azotea del hotel Azor, frente al puerto, para un cóctel al caer la tarde.",q:"Azor hotel rooftop Ponta Delgada"},
  {cat:"sight",nm:"Fuerte de São Brás",m:["cultural", "foto"],kind:"monumento",d:"La fortaleza de 1552 al oeste del puerto, todavía de la Marina, con el Museo Militar de las Azores y paseo por las murallas.",q:"Forte Sao Bras Ponta Delgada"},
  {cat:"sight",nm:"Museo Carlos Machado",m:["cultural"],kind:"museo",d:"El museo más antiguo de las Azores (1876), en el convento de San Andrés: historia natural, etnografía y arte sacro.",q:"Museu Carlos Machado"}
);
Object.assign(COORDS,{"Osteria da Angiulino":[40.35631,18.17065],"Trattoria Le Zie":[40.35738,18.17496],"Osteria degli Spiriti":[40.35449,18.17674],"La Cucina di Mamma Elvira":[40.35139,18.1737],"Enoteca Mamma Elvira":[40.35122,18.17366],"Castillo de Carlos V (Lecce)":[40.35238,18.17465],"Iglesia de Santa Chiara (Lecce)":[40.35179,18.17126],"To Marouli":[36.44319,28.22729],"Koukos (Rodas)":[36.45132,28.22023],"Nireas (Rodas)":[36.44228,28.22746],"Mozaik (Rodas)":[36.44288,28.2246],"L'Eternel (Rodas)":[36.44317,28.22779],"Acrópolis de Rodas (monte Smith)":[36.43931,28.21222],"Mezquita de Solimán (Rodas)":[36.44402,28.22421],"Foso de las murallas de Rodas":[36.44596,28.22276],"Uitto Pub":[66.50185,25.73188],"Lapland Brewery":[66.49181,25.67429],"Korundi (Museo de Arte de Rovaniemi)":[66.50101,25.71823],"Centro cultural de Alvar Aalto (Rovaniemi)":[66.49705,25.72052],"Xurrex":[37.73934,-25.66895],"Petiscaria O Calheta":[37.74202,-25.6571],"Õtaka":[37.74045,-25.66844],"Ta Gente":[37.7409,-25.66785],"À Terra (azotea del hotel Azor)":[37.73764,-25.67556],"Fuerte de São Brás":[37.73622,-25.67228],"Museo Carlos Machado":[37.7432,-25.66771]});
CLOSED.push([/^castillo de carlos v \(lecce\)$/i,1,"los lunes"]);
HOURS.unshift([/^castillo de carlos v \(lecce\)$/i,"10:00","20:00","20:00"]);

/* ============ GUÍAS HECHAS A MANO: profundidad en Mostar, San Marino, Pafos, Lárnaca y Pula — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.mostar.push(
  {cat:"desayuno",nm:"Caffe Bar La Dolce Vita (Mostar)",m:["gastro"],d:"Para el primer café del día en el casco viejo.",q:"La Dolce Vita Mostar"},
  {cat:"copas",nm:"Hemingway Bar (Mostar)",m:["fiesta"],d:"Cócteles en el centro; de lo más recomendado de Mostar para tomar algo.",q:"Hemingway Bar Mostar"}
);
DB.sanmarino.push(
  {cat:"desayuno",nm:"Caffè Titano",m:["gastro"],d:"Café del centro, junto al hotel Titano, con bollería y bocadillos de huevo y terraza para ver pasar la gente.",q:"Caffe Titano San Marino"},
  {cat:"comida",nm:"Ristorante Hotel Cesare",m:["gastro"],d:"La osteria más conocida de San Marino, donde comen también los de aquí.",q:"Hotel Cesare San Marino ristorante"},
  {cat:"cena",nm:"La Fratta (San Marino)",m:["gastro", "romantico"],d:"En el centro histórico, con vistas al interior y atardeceres sobre los Apeninos.",q:"La Fratta San Marino"}
);
DB.pafos.push(
  {cat:"desayuno",nm:"Omikron Brunch",m:["gastro", "relax"],d:"Desayunos y brunch, de los más populares de Pafos.",q:"Omikron Brunch Paphos"},
  {cat:"copas",nm:"Bariz (Pafos)",m:["fiesta", "relax"],d:"El café-bar más antiguo de Pafos, en la ciudad vieja: café de día y cócteles de noche.",q:"Bariz Paphos"},
  {cat:"copas",nm:"Rum and Jam",m:["fiesta", "gastro"],d:"Bar de cócteles con buena comida en la ciudad vieja renovada.",q:"Rum and Jam Paphos"}
);
DB.larnaca.push(
  {cat:"desayuno",nm:"Lazaris Bakery Bar",m:["gastro"],d:"Pequeña panadería junto a la iglesia de San Lázaro, para la bollería del desayuno.",q:"Lazaris Bakery Larnaca"},
  {cat:"desayuno",nm:"Fort Cafe Bar",m:["gastro", "relax"],d:"Detrás del fuerte, frente al mar: desayuno o brunch.",q:"Fort Cafe Bar Larnaca"},
  {cat:"comida",nm:"Militzis",m:["gastro"],d:"Taberna chipriota de siempre, en la ciudad desde 1984.",q:"Militzis Larnaca"},
  {cat:"comida",nm:"Psarolimano (Lárnaca)",m:["gastro"],d:"Pescado fresco al final del paseo marítimo.",q:"Psarolimano Larnaca"},
  {cat:"copas",nm:"Alchemies (Lárnaca)",m:["fiesta"],d:"Bar de cócteles en la calle Ermou.",q:"Alchemies Larnaca"}
);
DB.pula.push(
  {cat:"desayuno",nm:"Caffe Bar Uliks",m:["gastro", "cultural"],d:"Junto al arco de los Sergios, con la estatua de bronce de James Joyce, que vivió en Pula.",q:"Caffe Uliks Pula Joyce"},
  {cat:"desayuno",nm:"Cvajner",m:["gastro", "cultural"],d:"Café-galería en un antiguo banco del Foro, con terraza junto al ayuntamiento y el templo de Augusto.",q:"Cvajner Pula"},
  {cat:"copas",nm:"P14 (Pula)",m:["fiesta"],d:"Bar de barra en forma de serpiente, setas y un globo terráqueo iluminado.",q:"P14 bar Pula"},
  {cat:"sight",nm:"Zerostrasse",m:["cultural", "aventura"],kind:"museo",d:"Los túneles de la Primera Guerra Mundial bajo el centro, que servían de refugio; hoy con exposiciones.",q:"Zerostrasse Pula"}
);
Object.assign(COORDS,{"Caffe Bar La Dolce Vita (Mostar)":[43.33748,17.81098],"Hemingway Bar (Mostar)":[43.3441,17.80069],"Caffè Titano":[43.93607,12.44672],"Ristorante Hotel Cesare":[43.93488,12.44848],"La Fratta (San Marino)":[43.93518,12.44832],"Omikron Brunch":[34.77309,32.42514],"Bariz (Pafos)":[34.77464,32.42197],"Rum and Jam":[34.77818,32.41988],"Lazaris Bakery Bar":[34.91195,33.63451],"Fort Cafe Bar":[34.90999,33.63731],"Militzis":[34.90798,33.63765],"Psarolimano (Lárnaca)":[34.89893,33.63857],"Alchemies (Lárnaca)":[34.91417,33.63429],"Caffe Bar Uliks":[44.86832,13.8468],"Cvajner":[44.87008,13.84243],"P14 (Pula)":[44.87023,13.84553],"Zerostrasse":[44.87042,13.84633]});


/* ============ GUÍAS HECHAS A MANO: profundidad en Budva, Ohrid, Andorra la Vella, Vaduz y Annecy — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.budva.push(
  {cat:"desayuno",nm:"Noi Bakery & Coffee",m:["gastro"],d:"Panadería artesana de masa madre en Dositijeva.",q:"Noi Bakery Budva"},
  {cat:"comida",nm:"Astoria (Budva)",m:["gastro", "romantico"],d:"Dentro de las murallas, con terraza sobre la playa Richardova Glava.",q:"Astoria Budva restaurant"},
  {cat:"atardecer",nm:"Playa Richardova Glava",m:["relax", "foto"],kind:"playa",d:"La cala pegada a las murallas de la ciudad vieja, con el sol cayendo sobre el mar.",q:"Richardova Glava Budva"}
);
DB.ohrid.push(
  {cat:"desayuno",nm:"Kadmo Lounge Bar",m:["gastro", "relax"],d:"Café a la orilla del lago con embarcadero; rollos de canela y buen café por la mañana, cócteles de noche.",q:"Kadmo Ohrid"},
  {cat:"desayuno",nm:"Dolna Porta",m:["gastro", "romantico"],d:"Desayuno con vistas en el casco antiguo; de noche, cócteles. Algo caro.",q:"Dolna Porta Ohrid"},
  {cat:"comida",nm:"Restaurante Kajche",m:["gastro"],d:"Trucha del lago de Ohrid a la parrilla, junto al agua.",q:"Kajche Ohrid"},
  {cat:"copas",nm:"Liquid Cafe (Ohrid)",m:["fiesta", "relax"],d:"El bar más elegante de la orilla del lago: tranquilo de día y animado por la noche.",q:"Liquid Cafe Ohrid"},
  {cat:"atardecer",nm:"Dalga (Ohrid)",m:["romantico", "foto"],d:"Terraza a la orilla del lago para ver caer el sol.",q:"Dalga Ohrid"}
);
DB.andorralavella.push(
  {cat:"copas",nm:"El Rana Bar Cocktail",m:["fiesta"],d:"Cócteles con mucho cuidado, con clientela fija de Andorra.",q:"El Rana Andorra la Vella"},
  {cat:"copas",nm:"Bacco Wine Bar",m:["gastro", "romantico"],d:"Bar de vinos del centro.",q:"Bacco Wine Bar Andorra"}
);
DB.vaduz.push(
  {cat:"copas",nm:"Esquire Bar & Bistro",m:["fiesta", "relax"],d:"En un patio pequeño detrás del Kunstmuseum; en verano, terraza de cócteles.",q:"Esquire Bar Vaduz"},
  {cat:"copas",nm:"Zwei Bar",m:["fiesta"],d:"Bar del centro de Vaduz con eventos todo el año.",q:"Zwei Bar Vaduz"},
  {cat:"sight",nm:"Bodega del Príncipe de Liechtenstein (Hofkellerei)",m:["gastro", "cultural"],kind:"monumento",d:"La bodega del príncipe en Vaduz, entre viñedos bajo el castillo: pinot noir y chardonnay. Visitas con cita.",q:"Hofkellerei Vaduz"}
);
DB.annecy.push(
  {cat:"desayuno",nm:"Les Baigneurs Café",m:["gastro", "relax"],d:"A dos pasos del casco antiguo pero sin el gentío: café que cambia cada mes y desayunos de 4,50 a 10 €.",q:"Les Baigneurs Annecy"},
  {cat:"desayuno",nm:"Boulangerie Aristide",m:["gastro"],d:"Panadería seleccionada por Gault&Millau.",q:"Boulangerie Aristide Annecy"},
  {cat:"comida",nm:"Café Brunet",m:["gastro", "cultural"],d:"Bistró histórico de más de un siglo.",q:"Cafe Brunet Annecy"},
  {cat:"copas",nm:"Le Vénitien",m:["fiesta", "relax"],d:"Bar con terraza a la sombra junto al canal del Thiou.",q:"Le Venitien Annecy"}
);
Object.assign(COORDS,{"Noi Bakery & Coffee":[42.28733,18.83618],"Astoria (Budva)":[42.27826,18.8367],"Playa Richardova Glava":[42.27785,18.83657],"Kadmo Lounge Bar":[41.11195,20.79677],"Dolna Porta":[41.11205,20.79765],"Restaurante Kajche":[41.11167,20.79461],"Liquid Cafe (Ohrid)":[41.11205,20.79651],"Dalga (Ohrid)":[41.11182,20.79703],"El Rana Bar Cocktail":[42.50663,1.5319],"Bacco Wine Bar":[42.50694,1.52125],"Esquire Bar & Bistro":[47.13912,9.52188],"Zwei Bar":[47.13923,9.52176],"Bodega del Príncipe de Liechtenstein (Hofkellerei)":[47.14502,9.51664],"Les Baigneurs Café":[45.89949,6.12343],"Boulangerie Aristide":[45.89886,6.12191],"Café Brunet":[45.91997,6.14233],"Le Vénitien":[45.89965,6.12438]});


/* ============ GUÍAS HECHAS A MANO: profundidad en Cork, Róterdam, Utrecht, Mónaco y Corfú — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.cork.push(
  {cat:"comida",nm:"Washington Street (Cork)",m:["gastro"],d:"Reconocido desde hace años como de los mejores restaurantes del centro de Cork.",q:"Washington Street restaurant Cork"},
  {cat:"cena",nm:"Perrotts Garden Bistro",m:["gastro", "romantico"],lux:true,d:"El bistró del hotel Hayfield Manor: algo caro, pero merece la pena.",q:"Perrotts Garden Bistro Cork"},
  {cat:"copas",nm:"Mutton Lane Inn",m:["fiesta", "cultural"],d:"De los pubs más antiguos de la ciudad, en un callejón junto a Patrick Street, a la luz de las velas.",q:"Mutton Lane Inn Cork"},
  {cat:"copas",nm:"Sober Lane",m:["fiesta", "gastro"],d:"Pub con comida y música en directo.",q:"Sober Lane Cork"}
);
DB.roterdam.push(
  {cat:"comida",nm:"Fenix Food Factory",m:["gastro"],kind:"mercado",d:"Un gran almacén portuario en Katendrecht con productores locales, comida callejera y la cervecería Kaapse.",q:"Fenix Food Factory Rotterdam"},
  {cat:"comida",nm:"Eetcafé 't Meisje",m:["gastro"],d:"Eetcafé acogedor y barato en Katendrecht, cerca de Fenix.",q:"Eetcafe t Meisje Rotterdam"},
  {cat:"cena",nm:"Bazar (Róterdam)",m:["gastro", "fiesta"],d:"Restaurante de cocina de Oriente Medio, colorido y animado, en Witte de Withstraat.",q:"Bazar Rotterdam"},
  {cat:"cena",nm:"Asian Glories",m:["gastro"],d:"El mejor cantonés de Róterdam según Fodor's.",q:"Asian Glories Rotterdam"},
  {cat:"atardecer",nm:"Katendrecht al atardecer",m:["foto", "relax"],kind:"barrio",d:"El antiguo barrio portuario frente a los rascacielos de Kop van Zuid, con terrazas al agua.",q:"Katendrecht Rotterdam"}
);
DB.utrecht.push(
  {cat:"desayuno",nm:"Café Elize",m:["gastro"],d:"Desayunos en Mariaplaats; la bandeja de desayuno, para quien llegue con hambre.",q:"Cafe Elize Utrecht"},
  {cat:"desayuno",nm:"Keek (Oudegracht)",m:["gastro"],d:"Panadería de masa madre y bollería ecológica junto al canal.",q:"Keek bakery Utrecht"},
  {cat:"comida",nm:"Nonna Rosa (Utrecht)",m:["gastro"],d:"Schiacciata toscana (focaccia de masa madre) recién hecha cada día, junto al canal.",q:"Nonna Rosa Utrecht"},
  {cat:"comida",nm:"Jozef (Utrecht)",m:["gastro"],d:"Abierto desde temprano hasta tarde: desayuno, comida, cena y algo de picar.",q:"Jozef Utrecht"}
);
DB.monaco.push(
  {cat:"comida",nm:"Mercado de la Condamine",m:["gastro"],kind:"mercado",d:"El mercado de la plaza de Armas y, bajo sus arcos, el patio de comidas a buen precio: pasta fresca en Maison des Pâtes y socca en Chez Roger.",q:"Marche de la Condamine Monaco"}
);
DB.corfu.push(
  {cat:"comida",nm:"Elia (Corfú)",m:["gastro"],d:"Taberna familiar sencilla donde comen corfiotas y visitantes.",q:"Elia taverna Corfu"},
  {cat:"cena",nm:"Salto (Corfú)",m:["gastro", "romantico"],d:"En la zona de Spilia, con vistas al puerto deportivo, cocina griega y vino local.",q:"Salto Corfu"}
);
Object.assign(COORDS,{"Washington Street (Cork)":[51.89767,-8.4778],"Perrotts Garden Bistro":[51.89098,-8.49011],"Mutton Lane Inn":[51.89803,-8.47395],"Sober Lane":[51.8953,-8.47522],"Fenix Food Factory":[51.9014,4.4893],"Eetcafé 't Meisje":[51.90029,4.48482],"Bazar (Róterdam)":[51.91593,4.47885],"Asian Glories":[51.92204,4.48256],"Katendrecht al atardecer":[51.90078,4.48122],"Café Elize":[52.08911,5.11804],"Keek (Oudegracht)":[52.08459,5.12316],"Nonna Rosa (Utrecht)":[52.08895,5.12153],"Jozef (Utrecht)":[52.0895,5.11822],"Mercado de la Condamine":[43.73263,7.41953],"Elia (Corfú)":[39.62377,19.92042],"Salto (Corfú)":[39.62655,19.92064]});


/* ============ GUÍAS HECHAS A MANO: profundidad en Bled, Malmö, Coímbra, Évora y Chisináu — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.bled.push(
  {cat:"comida",nm:"Restaurante del castillo de Bled",m:["gastro", "romantico"],lux:true,d:"Comer en el castillo incluye la entrada; platos principales de 20 a 30 € con el lago a los pies.",q:"Bled Castle restaurant"},
  {cat:"cena",nm:"Restavracija Berc",m:["gastro", "romantico"],lux:true,d:"De los restaurantes más asentados y respetados de Bled.",q:"Restavracija Berc Bled"},
  {cat:"cena",nm:"Gostilna Murka",m:["gastro"],d:"Gostilna de siempre con cocina tradicional eslovena.",q:"Gostilna Murka Bled"},
  {cat:"copas",nm:"Art Cafe Bar (Bled)",m:["fiesta", "relax"],d:"Café-bar de los favoritos de Bled.",q:"Art Cafe Bled"},
  {cat:"copas",nm:"Pub Bled Troha",m:["fiesta"],d:"El pub de Bled para una cerveza.",q:"Pub Troha Bled"}
);
DB.malmo.push(
  {cat:"comida",nm:"Saltimporten Canteen",m:["gastro"],d:"Comida nórdica en el muelle, en un antiguo almacén de sal (Bib Gourmand).",q:"Saltimporten Canteen Malmo"},
  {cat:"comida",nm:"Malmö Saluhall",m:["gastro"],kind:"mercado",d:"El mercado gastronómico para comer tarde o cenar pronto (cierra temprano), con la pasta fresca de Papi.",q:"Malmo Saluhall"},
  {cat:"comida",nm:"Ruths (Malmö)",m:["gastro"],d:"Bistró con Bib Gourmand: desayuno, comida y cena de cocina europea moderna.",q:"Ruths Malmo"},
  {cat:"copas",nm:"Julie (Malmö)",m:["gastro", "romantico"],d:"De los bares de vinos con más éxito de Malmö.",q:"Julie wine bar Malmo"}
);
DB.coimbra.push(
  {cat:"desayuno",nm:"Pastelaria Universidade",m:["gastro"],d:"Junto a la entrada de la universidad: bollería y menú de mediodía a buen precio.",q:"Pastelaria Universidade Coimbra"},
  {cat:"desayuno",nm:"Café Santa Cruz",m:["gastro", "cultural"],d:"Café histórico en una antigua iglesia junto al monasterio de Santa Cruz; por la noche, fado de Coímbra.",q:"Cafe Santa Cruz Coimbra"},
  {cat:"comida",nm:"Museo Machado de Castro (cafetería)",m:["gastro", "cultural"],d:"Bufé de mediodía con vistas a la Sé Velha; cierra los lunes.",q:"Museu Machado de Castro Coimbra"}
);
DB.evora.push(
  {cat:"desayuno",nm:"Pastelaria Conventual Pão de Rala",m:["gastro"],d:"Dulces de convento hechos con las recetas antiguas de las monjas, en una de las calles más estrechas.",q:"Pao de Rala Evora"},
  {cat:"desayuno",nm:"Pastelaria Violeta",m:["gastro"],d:"Otra casa de dulces conventuales de Évora.",q:"Pastelaria Violeta Evora"}
);
DB.chisinau.push(
  {cat:"desayuno",nm:"Crosta",m:["gastro"],d:"Panadería artesana para desayunar con pan recién hecho.",q:"Crosta Chisinau"},
  {cat:"desayuno",nm:"Keks (Chisináu)",m:["gastro"],d:"Gofres y dulces para un desayuno en familia.",q:"Keks Chisinau"},
  {cat:"cena",nm:"Madam Wong",m:["gastro"],d:"La mejor cocina asiática de Chisináu, según la gente de aquí.",q:"Madam Wong Chisinau"}
);
Object.assign(COORDS,{"Restaurante del castillo de Bled":[46.3697,14.10052],"Restavracija Berc":[46.36451,14.10899],"Gostilna Murka":[46.37168,14.10476],"Art Cafe Bar (Bled)":[46.37026,14.10686],"Pub Bled Troha":[46.36639,14.1083],"Saltimporten Canteen":[55.61642,12.99599],"Malmö Saluhall":[55.60786,12.99097],"Ruths (Malmö)":[55.60616,12.99769],"Julie (Malmö)":[55.60456,12.99637],"Pastelaria Universidade":[40.208,-8.42159],"Café Santa Cruz":[40.2108,-8.4288],"Museo Machado de Castro (cafetería)":[40.20924,-8.42508],"Pastelaria Conventual Pão de Rala":[38.56849,-7.90522],"Pastelaria Violeta":[38.57343,-7.91186],"Crosta":[47.05059,28.86419],"Keks (Chisináu)":[47.01628,28.84726],"Madam Wong":[47.02678,28.83865]});
CLOSED.push([/^museo machado de castro \(cafeter[ií]a\)$/i,1,"los lunes"]);

/* ============ GUÍAS HECHAS A MANO: profundidad en Minsk, Mykonos, Biarritz, Heidelberg y Zermatt — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.minsk.push(
  {cat:"comida",nm:"Lido (Minsk)",m:["gastro"],d:"Bufé de cocina bielorrusa, mucha variedad y barato.",q:"Lido Minsk"},
  {cat:"comida",nm:"Kuhmistr",m:["gastro", "cultural"],d:"Buen sitio para conocer la cocina bielorrusa.",q:"Kuhmistr Minsk"},
  {cat:"copas",nm:"Gambrinus (Minsk)",m:["fiesta", "gastro"],d:"Cervezas artesanas bielorrusas en una calle peatonal de bares del centro.",q:"Gambrinus Minsk"}
);
DB.mykonos.push(
  {cat:"desayuno",nm:"Cosmo Café (Mykonos)",m:["gastro", "relax"],d:"Café familiar de la Chora para desayunar o picar algo a mediodía.",q:"Cosmo Cafe Mykonos"},
  {cat:"desayuno",nm:"Vegera (Mykonos)",m:["gastro"],d:"Café-restaurante de desayunos y brunch en el pueblo.",q:"Vegera Mykonos"},
  {cat:"cena",nm:"Katerina's (Little Venice)",m:["gastro", "romantico"],d:"Restaurante y bar de cócteles en las casas de Little Venice; reserva para el atardecer.",q:"Katerinas Mykonos Little Venice"}
);
DB.biarritz.push(
  {cat:"comida",nm:"La Belloteka",m:["gastro"],d:"Pequeño y acogedor, en plena zona de Les Halles.",q:"La Belloteka Biarritz"},
  {cat:"comida",nm:"Café du Commerce (Biarritz)",m:["gastro"],d:"En la calle de Les Halles: desayunos por la mañana y cocina francesa e internacional; de 8 a 1.",q:"Cafe du Commerce Biarritz"},
  {cat:"desayuno",nm:"Miremont",m:["gastro", "romantico"],d:"Salón de té de 1872 con vistas al mar, para desayunar o merendar.",q:"Miremont Biarritz"}
);
DB.heidelberg.push(
  {cat:"comida",nm:"Zum Roten Ochsen",m:["gastro", "cultural"],d:"La taberna de estudiantes desde 1703, de la misma familia seis generaciones; cocina suaba y del Palatinado.",q:"Zum Roten Ochsen Heidelberg"},
  {cat:"comida",nm:"Vetter's Alt Heidelberger Brauhaus",m:["gastro", "fiesta"],d:"Cervecería con cerveza propia y cocina alemana contundente en Steingasse.",q:"Vetter Brauhaus Heidelberg"},
  {cat:"cena",nm:"Wirtshaus zum Spreisel",m:["gastro"],d:"Taberna del casco antiguo que da de comer desde hace siglos.",q:"Wirtshaus zum Spreisel Heidelberg"},
  {cat:"copas",nm:"Zum Seppl",m:["fiesta", "cultural"],d:"De los bares de estudiantes más antiguos, con gente de aquí.",q:"Zum Seppl Heidelberg"}
);
DB.zermatt.push(
  {cat:"desayuno",nm:"L'Atelier Grandsire",m:["gastro"],d:"Pastelería francesa: cruasanes y desayunos.",q:"Atelier Grandsire Zermatt"},
  {cat:"desayuno",nm:"Bäckerei Fuchs",m:["gastro"],d:"Panadería con bistró en Getwingstrasse: platos sencillos y tartas.",q:"Baeckerei Fuchs Zermatt"},
  {cat:"comida",nm:"Brasserie Uno",m:["gastro"],d:"Gourmet informal con cocina abierta.",q:"Brasserie Uno Zermatt"},
  {cat:"cena",nm:"Ferdinand by Cervo",m:["gastro", "romantico"],d:"La fondue clásica, junto al funicular del Sunnegga.",q:"Ferdinand Cervo Zermatt"},
  {cat:"atardecer",nm:"Hennu Stall",m:["fiesta", "foto"],d:"Bar de après-ski en la pista, con cerveza y vistas.",q:"Hennu Stall Zermatt"}
);
Object.assign(COORDS,{"Lido (Minsk)":[53.90196,27.54962],"Kuhmistr":[53.90145,27.56552],"Gambrinus (Minsk)":[53.90385,27.5557],"Cosmo Café (Mykonos)":[37.44293,25.32788],"Vegera (Mykonos)":[37.44738,25.32709],"Katerina's (Little Venice)":[37.44674,25.32578],"La Belloteka":[43.48063,-1.56248],"Café du Commerce (Biarritz)":[43.4814,-1.56295],"Miremont":[43.48256,-1.56156],"Zum Roten Ochsen":[49.41281,8.71339],"Vetter's Alt Heidelberger Brauhaus":[49.41272,8.70967],"Wirtshaus zum Spreisel":[49.41309,8.70914],"Zum Seppl":[49.41276,8.71318],"L'Atelier Grandsire":[46.02253,7.75077],"Bäckerei Fuchs":[46.02244,7.7507],"Brasserie Uno":[46.01915,7.7475],"Ferdinand by Cervo":[46.02194,7.7543],"Hennu Stall":[46.00867,7.73746]});


/* ============ GUÍAS HECHAS A MANO: profundidad en La Haya, Tesalónica, Český Krumlov, Karlovy Vary y Gotemburgo — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.lahaya.push(
  {cat:"comida",nm:"Bodega de Posthoorn",m:["gastro"],d:"Clásico del centro, en el Lange Voorhout.",q:"Bodega de Posthoorn Den Haag"},
  {cat:"desayuno",nm:"Pompernikkel",m:["gastro"],d:"Panadería artesana en el Regentessekwartier: café y bollería para la mañana.",q:"Pompernikkel Den Haag"},
  {cat:"desayuno",nm:"Papan (La Haya)",m:["gastro", "relax"],d:"En el puerto de Scheveningen: buen café, sándwiches de queso a la plancha y hamburguesas de desayuno; amplio y tranquilo.",q:"Papan Den Haag"}
);
DB.tesalonica.push(
  {cat:"comida",nm:"ERGON Agora",m:["gastro"],d:"Mercado y restaurante de producto griego, también para un desayuno moderno.",q:"Ergon Agora Thessaloniki"}
);
DB.ceskykrumlov.push(
  {cat:"desayuno",nm:"Café Kolektiv",m:["gastro"],d:"Desayunos de 8 a 12.",q:"Cafe Kolektiv Cesky Krumlov"},
  {cat:"desayuno",nm:"Kavárna Linecká",m:["gastro"],d:"Platos de desayuno y café de especialidad, de 9 a 12.",q:"Kavarna Linecka Cesky Krumlov"},
  {cat:"comida",nm:"Krčma U Dwau Maryí",m:["gastro", "cultural"],d:"Taberna a la orilla del Moldava con cocina de aire medieval.",q:"Krcma U Dwau Maryi"},
  {cat:"cena",nm:"Cikánská jizba",m:["gastro", "fiesta"],d:"Taberna pequeña de cocina checa y gitana.",q:"Cikanska jizba Cesky Krumlov"},
  {cat:"cena",nm:"Krčma Barbakán",m:["gastro", "romantico"],d:"Taberna en la torre de la antigua muralla, con terraza sobre el río.",q:"Krcma Barbakan Cesky Krumlov"}
);
DB.karlovyvary.push(
  {cat:"comida",nm:"Tusculum (Karlovy Vary)",m:["gastro"],d:"La mejor opción para comer o cenar según Lonely Planet, con producto local.",q:"Tusculum Karlovy Vary"},
  {cat:"cena",nm:"Restaurace Promenáda",m:["gastro", "romantico"],lux:true,d:"El restaurante del hotel Promenáda, en listas de lo mejor de Chequia.",q:"Restaurace Promenada Karlovy Vary"},
  {cat:"cena",nm:"Le Marché (Karlovy Vary)",m:["gastro"],d:"De los favoritos de la ciudad para cenar.",q:"Le Marche Karlovy Vary"}
);
DB.gotemburgo.push(
  {cat:"comida",nm:"Feskekôrka",m:["gastro", "cultural"],kind:"mercado",d:"La «iglesia del pescado», reabierta en 2024: puestos, tres restaurantes, bar y barra de ostras.",q:"Feskekorka Goteborg"},
  {cat:"desayuno",nm:"Heurlins",m:["gastro"],d:"Café y pastelería para la fika.",q:"Heurlins Goteborg"}
);
Object.assign(COORDS,{"Bodega de Posthoorn":[52.08218,4.31328],"Pompernikkel":[52.07763,4.27787],"Papan (La Haya)":[52.10147,4.26915],"ERGON Agora":[40.63188,22.94739],"Café Kolektiv":[48.8119,14.31658],"Kavárna Linecká":[48.80886,14.31663],"Krčma U Dwau Maryí":[48.81143,14.31574],"Cikánská jizba":[48.81156,14.31457],"Krčma Barbakán":[48.81033,14.31848],"Tusculum (Karlovy Vary)":[50.22532,12.87718],"Restaurace Promenáda":[50.223,12.88254],"Le Marché (Karlovy Vary)":[50.21818,12.88362],"Feskekôrka":[57.701,11.9578],"Heurlins":[57.70181,11.95398]});


/* ============ GUÍAS HECHAS A MANO: huecos de mesa en París, Londres y Viena — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.paris.push(
  {cat:"desayuno",nm:"Le Petit Cler",m:["gastro"],d:"Café de la calle peatonal del mercado de rue Cler, cerca de la Torre Eiffel: tostas, ensaladas y quesos; de 8 a 1.",q:"Le Petit Cler Paris"},
  {cat:"desayuno",nm:"Café Constant",m:["gastro"],d:"Bistró sin reservas de Christian Constant en la rue Saint-Dominique; abre a las 8.",q:"Cafe Constant Paris"},
  {cat:"comida",nm:"Le Sens Unique",m:["gastro"],d:"Bistró casero y sin pretensiones junto a los Campos Elíseos; mejor con reserva.",q:"Le Sens Unique Paris"},
  {cat:"cena",nm:"Polidor",m:["gastro", "cultural"],d:"Bistró de 1845 conservado tal cual: sopa de cebolla, caracoles y parmentier de pato, a buen precio.",q:"Polidor Paris"},
  {cat:"cena",nm:"Bouillon Racine",m:["gastro", "romantico"],d:"Cocina francesa tradicional en un comedor modernista de 1906; de 19,50 a 39 €.",q:"Bouillon Racine Paris"},
  {cat:"comida",nm:"Le Comptoir du Relais",m:["gastro"],d:"Bistró de Odéon: a mediodía, carta de brasserie; entre semana por la noche, menú cerrado.",q:"Le Comptoir du Relais Paris"}
);
DB.londres.push(
  {cat:"comida",nm:"Master Wei",m:["gastro"],d:"Fideos estirados a mano y dumplings, rápido y bueno, a dos pasos del British Museum.",q:"Master Wei London"},
  {cat:"comida",nm:"The Fryer's Delight",m:["gastro"],d:"De los fish and chips más celebrados del centro de Londres, en Holborn.",q:"Fryers Delight London"},
  {cat:"desayuno",nm:"Lantana (Fitzrovia)",m:["gastro"],d:"Café australiano de Charlotte Place: muy buena comida y buen café.",q:"Lantana Cafe Fitzrovia"},
  {cat:"desayuno",nm:"Iris & June",m:["gastro"],d:"Café con buena comida cerca de Westminster, lejos de las trampas para turistas.",q:"Iris and June Victoria"}
);
DB.viena.push(
  {cat:"desayuno",nm:"Schlosscafé (Parkhotel Schönbrunn)",m:["gastro"],d:"El desayuno austriaco del Parkhotel, frente al palacio.",q:"Parkhotel Schonbrunn"},
  {cat:"comida",nm:"Café Gloriette",m:["gastro", "romantico", "foto"],d:"En lo alto del jardín, dentro de la Gloriette, con todo Schönbrunn a los pies; horario según la temporada.",q:"Cafe Gloriette Schonbrunn"}
);
Object.assign(COORDS,{"Le Petit Cler":[48.85743,2.30617],"Café Constant":[48.85813,2.32266],"Le Sens Unique":[48.87151,2.30643],"Polidor":[48.84982,2.34013],"Bouillon Racine":[48.85016,2.34202],"Le Comptoir du Relais":[48.85196,2.33883],"Master Wei":[51.52119,-0.1226],"The Fryer's Delight":[51.52037,-0.11732],"Lantana (Fitzrovia)":[51.51895,-0.136],"Iris & June":[51.49678,-0.13602],"Schlosscafé (Parkhotel Schönbrunn)":[48.18666,16.30226],"Café Gloriette":[48.17827,16.30858]});
CLOSED.push([/^regency caf[eé]$/i,0,"los domingos"]);

/* ============ GUÍAS HECHAS A MANO: huecos de mesa en Roma, Madrid, Berlín, Praga y Lisboa — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.roma.push(
  {cat:"desayuno",nm:"Bar La Licata",m:["gastro"],d:"Bar de barrio en Monti, con gente de aquí y el Coliseo a la vista; tiene cruasanes veganos.",q:"Bar La Licata Roma"},
  {cat:"desayuno",nm:"Pergamino Caffè",m:["gastro"],d:"El mejor café del barrio de los Museos Vaticanos, en Piazza del Risorgimento.",q:"Pergamino Caffe Roma"},
  {cat:"desayuno",nm:"Sciascia Caffè 1919",m:["gastro", "cultural"],d:"Café histórico de Prati, con uno de los mejores espressos de Roma y cornetto de crema; mejor temprano.",q:"Sciascia Caffe 1919 Roma"}
);
DB.madrid.push(
  {cat:"comida",nm:"Petit Lunch by Arzábal",m:["gastro", "cultural"],d:"La cafetería del propio Reina Sofía: platos informales y precio bajo.",q:"Arzabal Reina Sofia"},
  {cat:"comida",nm:"Chez Madrid",m:["gastro"],d:"Bistró a espaldas del Reina Sofía, para comer o cenar.",q:"Chez Madrid Atocha"},
  {cat:"desayuno",nm:"Económico Lavapiés",m:["gastro"],d:"Cafetería de barrio de las de siempre, con terraza; abre a las 8.",q:"Economico Lavapies Madrid"},
  {cat:"desayuno",nm:"Nomade Café (Lavapiés)",m:["gastro", "relax"],d:"Desayunos y brunch: huevos rotos y tostadas, buen ambiente.",q:"Nomade Cafe Lavapies"}
);
DB.berlin.push(
  {cat:"comida",nm:"Café del Bode-Museum",m:["gastro", "cultural"],d:"En la misma Isla de los Museos; se puede entrar sin visitar el museo. De martes a domingo, de 10 a 18.",q:"Bode Museum cafe Berlin"},
  {cat:"desayuno",nm:"19 Grams (Chausseestraße)",m:["gastro"],d:"Café de tres plantas cerca del Museo de Historia Natural y de Friedrichstraße.",q:"19 Grams Chausseestrasse Berlin"}
);
DB.praga.push(
  {cat:"desayuno",nm:"Bystro Café (Vyšehrad)",m:["gastro", "relax"],d:"Dentro del recinto de Vyšehrad: desayuno, sopa, comida ligera o tarta casera; todos los días de 10 a 21:30.",q:"Bystro cafe Vysehrad"},
  {cat:"comida",nm:"U Kroka",m:["gastro"],d:"Taberna familiar bajo las murallas de Vyšehrad: cocina checa contundente y cerveza recién tirada; de 11 a 23.",q:"U Kroka Praha"},
  {cat:"comida",nm:"Hospůdka Na Hradbách",m:["gastro", "relax"],d:"Taberna metida en las propias murallas de Vyšehrad.",q:"Hospudka Na Hradbach Vysehrad"}
);
DB.lisboa.push(
  {cat:"comida",nm:"Cantina LX",m:["gastro"],d:"Años asando pollos en la LX Factory; de las opciones más recomendadas para comer allí.",q:"Cantina LX Lisboa"},
  {cat:"comida",nm:"A Praça (LX Factory)",m:["gastro"],d:"Restaurante portugués de petiscos clásicos y originales.",q:"A Praca LX Factory"}
);
Object.assign(COORDS,{"Bar La Licata":[41.89464,12.49088],"Pergamino Caffè":[41.90608,12.45776],"Sciascia Caffè 1919":[41.9098,12.46198],"Petit Lunch by Arzábal":[40.40805,-3.69442],"Chez Madrid":[40.41005,-3.69612],"Económico Lavapiés":[40.40836,-3.69955],"Nomade Café (Lavapiés)":[40.4107,-3.69937],"Café del Bode-Museum":[52.52165,13.395],"19 Grams (Chausseestraße)":[52.53313,13.38019],"Bystro Café (Vyšehrad)":[50.06411,14.42109],"U Kroka":[50.06658,14.41785],"Hospůdka Na Hradbách":[50.06365,14.42261],"Cantina LX":[38.70325,-9.17881],"A Praça (LX Factory)":[38.70302,-9.17885]});
CLOSED.push([/^caf[eé] del bode-museum$/i,1,"los lunes"]);

/* ============ GUÍAS HECHAS A MANO: huecos de mesa en Dresde, Como, Mánchester, Glasgow y Las Palmas — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.dresde.push(
  {cat:"cena",nm:"Pulverturm",m:["gastro", "cultural"],d:"Cocina sajona en la antigua torre de la pólvora, en la plaza de la Frauenkirche.",q:"Pulverturm Dresden"},
  {cat:"desayuno",nm:"Coselpalais",m:["gastro", "romantico"],d:"Gran café en un palacio barroco junto a la Frauenkirche: buen café y tartas.",q:"Coselpalais Dresden"},
  {cat:"comida",nm:"Dresden 1900",m:["gastro", "cultural"],d:"Restaurante-museo con cocina sajona de antes y alemana de ahora.",q:"Dresden 1900 restaurant"},
  {cat:"copas",nm:"Platzhirsch am Schlosseck",m:["fiesta"],d:"En la Münzgasse, la calle de bares entre la Frauenkirche y la Terraza de Brühl.",q:"Platzhirsch Dresden Munzgasse"},
  {cat:"copas",nm:"Ontario (Dresde)",m:["fiesta"],d:"Vinos australianos, cócteles y música en directo cada día en la milla de bares.",q:"Ontario Dresden"}
);
DB.como.push(
  {cat:"comida",nm:"Da Pietro (Como)",m:["gastro"],d:"En la plaza del Duomo: pasta o pizza a mediodía, con amabilidad y la catedral delante (se paga la vista).",q:"Da Pietro Como"},
  {cat:"cena",nm:"Lo Storico",m:["gastro", "romantico"],d:"Restaurante de siempre en un edificio medieval, a cinco minutos del Duomo.",q:"Lo Storico Como"},
  {cat:"cena",nm:"La Tana dei Pescatori",m:["gastro", "romantico"],d:"Pescado en el paseo del lago, cerca del Duomo.",q:"La Tana dei Pescatori Como"}
);
DB.manchester.push(
  {cat:"cena",nm:"Erst",m:["gastro", "romantico"],d:"Restaurante del Northern Quarter, de los favoritos para una cita.",q:"Erst Manchester"},
  {cat:"comida",nm:"Bundobust (Mánchester)",m:["gastro"],d:"Comida callejera india vegetariana y cerveza artesana, barato.",q:"Bundobust Manchester"},
  {cat:"desayuno",nm:"Dishoom (Mánchester)",m:["gastro"],d:"El café de Bombay para desayunar el bacon naan.",q:"Dishoom Manchester"}
);
DB.glasgow.push(
  {cat:"cena",nm:"Hazel (Glasgow)",m:["gastro", "romantico"],d:"Junto a George Square: producto de temporada y sostenible.",q:"Hazel Glasgow"},
  {cat:"cena",nm:"Ralph & Finn's",m:["gastro"],d:"Junto a George Square: cocina contundente con producto escocés.",q:"Ralph and Finns Glasgow"},
  {cat:"comida",nm:"Babbity Bowster",m:["gastro", "cultural"],d:"Antigua casa de comerciante en Merchant City: cocina escocesa y un bar animado.",q:"Babbity Bowster Glasgow"},
  {cat:"desayuno",nm:"Singl-end",m:["gastro"],d:"El favorito de Glasgow para desayunar o hacer un brunch, con tartas.",q:"Singl-end Glasgow"},
  {cat:"copas",nm:"Sebb's",m:["fiesta", "gastro"],d:"Bajo Green Gates: cócteles excelentes y platos pequeños.",q:"Sebbs Glasgow"}
);
DB.laspalmas.push(
  {cat:"desayuno",nm:"Guirlache",m:["gastro"],d:"Tartas, helados y chocolates en la calle Triana.",q:"Guirlache Triana Las Palmas"},
  {cat:"cena",nm:"Summum",m:["gastro", "romantico"],d:"Cocina canaria puesta al día.",q:"Summum Las Palmas"}
);
Object.assign(COORDS,{"Pulverturm":[51.05217,13.74251],"Coselpalais":[51.05216,13.74259],"Dresden 1900":[51.05123,13.74133],"Platzhirsch am Schlosseck":[51.05151,13.73758],"Ontario (Dresde)":[51.05201,13.74093],"Da Pietro (Como)":[45.81147,9.0828],"Lo Storico":[45.80843,9.08619],"La Tana dei Pescatori":[45.81,9.0796],"Erst":[53.48436,-2.22745],"Bundobust (Mánchester)":[53.47543,-2.2416],"Dishoom (Mánchester)":[53.48109,-2.25019],"Hazel (Glasgow)":[55.86143,-4.24755],"Ralph & Finn's":[55.86086,-4.25315],"Babbity Bowster":[55.85858,-4.24279],"Singl-end":[55.86009,-4.24791],"Sebb's":[55.85917,-4.25076],"Guirlache":[28.10588,-15.41615],"Summum":[28.14247,-15.4331]});


/* ============ GUÍAS HECHAS A MANO: huecos de mesa en Tesalónica, Sarajevo, Gotemburgo, Santorini y Kiruna — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.tesalonica.push(
  {cat:"desayuno",nm:"Efimerida",m:["gastro", "relax"],d:"Café de estudiantes en una callejuela animada, a dos pasos de la Torre Blanca.",q:"Efimerida cafe Thessaloniki"},
  {cat:"desayuno",nm:"Serraikon",m:["gastro"],d:"Bougatsa excelente desde 1952, junto al mercado Modiano.",q:"Serraikon bougatsa Thessaloniki"},
  {cat:"cena",nm:"Tarantoula",m:["gastro"],d:"Cocina vegetariana y vegana junto a la Rotonda.",q:"Tarantoula Thessaloniki"}
);
DB.sarajevo.push(
  {cat:"comida",nm:"Ćevabdžinica Petica Ferhatović",m:["gastro"],d:"La que te señala la gente de aquí si preguntas por ćevapi.",q:"Petica Ferhatovic Sarajevo"},
  {cat:"cena",nm:"Dveri",m:["gastro", "romantico"],d:"Cocina bosnia en un rincón de Baščaršija como no hay otro; mejor con reserva.",q:"Dveri Sarajevo"},
  {cat:"cena",nm:"Inat Kuća",m:["gastro", "cultural"],d:"La «casa del despecho», junto al río: cocina bosnia de siempre, de los ćevapi a las sopas.",q:"Inat Kuca Sarajevo"}
);
DB.gotemburgo.push(
  {cat:"desayuno",nm:"Le Petit Café (Haga)",m:["gastro"],d:"Café clásico al principio de Haga Nygata, en el lado de Järntorget.",q:"Le Petit Cafe Haga Goteborg"},
  {cat:"desayuno",nm:"Vagas (Haga)",m:["gastro", "relax"],d:"Más tranquilo que el Husaren: bollos suecos en una casa de madera de Haga.",q:"Vagas Haga Goteborg"},
  {cat:"comida",nm:"Restaurang Solrosen",m:["gastro"],d:"El restaurante vegetariano más antiguo de Gotemburgo: plato del día y opciones veganas.",q:"Restaurang Solrosen Goteborg"},
  {cat:"cena",nm:"Bord 27",m:["gastro", "romantico"],d:"Cocina nórdica en 27 plazas en Haga Kyrkogata; abre a las 17:00.",q:"Bord 27 Goteborg"}
);
DB.santorini.push(
  {cat:"cena",nm:"Ellis (Fira)",m:["gastro", "romantico"],d:"Restaurante sobre la caldera en Fira.",q:"Ellis restaurant Fira Santorini"},
  {cat:"cena",nm:"Salt & Pepper (Fira)",m:["gastro"],d:"De los mejor valorados de Fira.",q:"Salt and Pepper Fira Santorini"},
  {cat:"cena",nm:"Anogi",m:["gastro", "romantico"],d:"En Imerovigli: musaka, pescado y carne.",q:"Anogi Imerovigli"}
);
DB.kiruna.push(
  {cat:"cena",nm:"Camp Ripan (restaurante)",m:["gastro", "romantico"],d:"Cocina del Ártico con producto de la zona, en la White Guide sueca.",q:"Camp Ripan restaurant Kiruna"}
);
Object.assign(COORDS,{"Efimerida":[40.62773,22.94945],"Serraikon":[40.63452,22.94198],"Tarantoula":[40.63528,22.95227],"Ćevabdžinica Petica Ferhatović":[43.85903,18.43218],"Dveri":[43.85952,18.43042],"Inat Kuća":[43.85856,18.43425],"Le Petit Café (Haga)":[57.69897,11.95327],"Vagas (Haga)":[57.69866,11.96208],"Restaurang Solrosen":[57.69904,11.95673],"Bord 27":[57.69712,11.96283],"Ellis (Fira)":[36.41831,25.42761],"Salt & Pepper (Fira)":[36.42105,25.43192],"Anogi":[36.43347,25.42319],"Camp Ripan (restaurante)":[67.86076,20.24064]});


/* ============ GUÍAS HECHAS A MANO: huecos de mesa en Tiflis, Toulouse, Berna, Zadar y Hvar — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.tiflis.push(
  {cat:"cena",nm:"Shavi Lomi",m:["gastro", "cultural"],d:"Cocina georgiana puesta al día, de las primeras de Tiflis.",q:"Shavi Lomi Tbilisi"},
  {cat:"cena",nm:"Organique Josper Bar",m:["gastro"],d:"En la ciudad vieja: carne a la brasa y trucha de Svanetia.",q:"Organique Josper Bar Tbilisi"},
  {cat:"desayuno",nm:"Caravanserai Bakery",m:["gastro", "cultural"],d:"Jachapuri recién hecho en un sótano abovedado bajo la ciudad vieja.",q:"Caravanserai Bakery Tbilisi"}
);
DB.toulouse.push(
  {cat:"desayuno",nm:"Café-boutique del museo de los Agustinos",m:["gastro", "cultural"],d:"En la antigua oficina de correos, con grandes ventanales a la plaza Esquirol.",q:"Cafe musee des Augustins Toulouse"},
  {cat:"desayuno",nm:"Grand Café Le Florida",m:["gastro", "cultural"],d:"Brasserie histórica de la plaza del Capitolio, desde 1874; abre de 7:30 a 2:00.",q:"Le Florida Capitole Toulouse"},
  {cat:"desayuno",nm:"Café Den (Toulouse)",m:["gastro"],d:"Café del centro, de lunes a sábado de 8 a 19.",q:"Cafe Den Toulouse"}
);
DB.berna.push(
  {cat:"cena",nm:"Moment (Berna)",m:["gastro", "romantico"],d:"De lo más elegante del casco antiguo, a dos pasos de la catedral.",q:"Moment restaurant Bern"},
  {cat:"cena",nm:"Klötzlikeller",m:["gastro", "cultural"],d:"Bodega con cocina suiza de siempre: estofado bernés, hígado de ternera y rösti.",q:"Klotzlikeller Bern"}
);
DB.zadar.push(
  {cat:"comida",nm:"Bruschetta (Zadar)",m:["gastro"],d:"Italiano muy concurrido del casco antiguo.",q:"Bruschetta Zadar"}
);
DB.hvar.push(
  {cat:"desayuno",nm:"Kavana Pjaca",m:["gastro", "relax"],d:"En la plaza de San Esteban: huevos, tostadas y sándwiches, caro pero con la plaza y el puerto delante.",q:"Kavana Pjaca Hvar"},
  {cat:"cena",nm:"KOGO",m:["gastro"],d:"Pizza y pasta bien hechas en la plaza mayor.",q:"Kogo Hvar"},
  {cat:"cena",nm:"Passarola",m:["gastro", "romantico"],d:"En un patio junto a la plaza mayor, con producto local.",q:"Passarola Hvar"}
);
Object.assign(COORDS,{"Shavi Lomi":[41.70854,44.80612],"Organique Josper Bar":[41.69073,44.80803],"Caravanserai Bakery":[41.69098,44.80724],"Café-boutique del museo de los Agustinos":[43.60094,1.44634],"Grand Café Le Florida":[43.60431,1.44274],"Café Den (Toulouse)":[43.60329,1.45077],"Moment (Berna)":[46.94829,7.45371],"Klötzlikeller":[46.94831,7.45337],"Bruschetta (Zadar)":[44.11381,15.22498],"Kavana Pjaca":[43.17255,16.44164],"KOGO":[43.17214,16.44237],"Passarola":[43.17282,16.44331]});


/* ============ GUÍAS HECHAS A MANO: huecos de mesa en Nueva York, Múnich, Viena, Copenhague, Estambul y Cracovia — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.nuevayork.push(
  {cat:"desayuno",nm:"Pershing Square Café",m:["gastro"],d:"Desayuno clásico frente a Grand Central: tortitas y huevos Benedict; mejor con reserva.",q:"Pershing Square Cafe New York"},
  {cat:"desayuno",nm:"Le Pain Quotidien (Grand Central)",m:["gastro"],d:"Panadería-café ecológica a dos pasos de la estación.",q:"Le Pain Quotidien Grand Central"}
);
DB.munich.push(
  {cat:"desayuno",nm:"Café Reitschule",m:["gastro", "relax"],d:"En el borde del Jardín Inglés, con vistas a la antigua escuela de equitación y tartas de su pastelería.",q:"Cafe Reitschule Munchen"},
  {cat:"desayuno",nm:"Tante Emma (Schwabing)",m:["gastro"],d:"Desayunos en un local de aire retro, saliendo del Jardín Inglés.",q:"Tante Emma Schwabing"},
  {cat:"comida",nm:"Bavarie (BMW Welt)",m:["gastro"],d:"Cocina bávaro-francesa en BMW Welt, con menú de mediodía y terraza al Parque Olímpico.",q:"Bavarie BMW Welt"},
  {cat:"comida",nm:"M1 (Museo BMW)",m:["gastro"],d:"Informal, frente al Museo BMW; de martes a domingo de 10 a 18.",q:"M1 BMW Museum restaurant"}
);
DB.viena.push(
  {cat:"cena",nm:"Griechenbeisl",m:["gastro", "cultural"],d:"De las posadas más antiguas de Viena: cocina vienesa en un ambiente histórico; mejor reservar.",q:"Griechenbeisl Wien"},
  {cat:"cena",nm:"Hopferl",m:["gastro"],d:"En la tranquila Naglergasse, entre el Hofburg y San Esteban: cocina vienesa de siempre, de 11 a 22.",q:"Hopferl Wien Naglergasse"}
);
DB.copenhague.push(
  {cat:"desayuno",nm:"Ø12",m:["gastro", "relax"],d:"Café acogedor de Østerbro, abierto todos los días del año y sin reserva.",q:"O12 cafe Copenhagen"},
  {cat:"desayuno",nm:"Café Bopa",m:["gastro"],d:"Café muy animado de Østerbro.",q:"Cafe Bopa Copenhagen"},
  {cat:"desayuno",nm:"Wulff & Konstali (Østerbro)",m:["gastro"],d:"Desayuno y un bollo danés para el paseo por Østerbro.",q:"Wulff Konstali Blegdamsvej"}
);
DB.estambul.push(
  {cat:"desayuno",nm:"Velvet Cafe (Balat)",m:["gastro", "relax"],d:"Café vintage con jardín y desayuno casero; poco sitio.",q:"Velvet Cafe Balat Istanbul"},
  {cat:"comida",nm:"Forno Balat",m:["gastro"],d:"Desayuno abierto por la mañana; luego pizza, lahmacun y pide.",q:"Forno Balat Istanbul"},
  {cat:"desayuno",nm:"Balatkapı",m:["gastro"],d:"Desayuno turco completo: huevos, quesos, miel en panal, mermeladas y aceitunas.",q:"Balatkapi Restaurant Cafe"}
);
DB.cracovia.push(
  {cat:"desayuno",nm:"Knitted Coffee (Zabłocie)",m:["gastro"],d:"Junto a la fábrica de Schindler: abre temprano y sirve desayunos hasta las 16:00.",q:"Knitted Coffee Zablocie Krakow"},
  {cat:"comida",nm:"Zabłocie 13",m:["gastro"],d:"Restaurante de barrio en Podgórze con menú de mediodía entre semana.",q:"Zablocie 13 Krakow"}
);
Object.assign(COORDS,{"Pershing Square Café":[40.75151,-73.97756],"Le Pain Quotidien (Grand Central)":[40.75457,-73.97966],"Café Reitschule":[48.15539,11.58896],"Tante Emma (Schwabing)":[48.14817,11.56247],"Bavarie (BMW Welt)":[48.17722,11.55638],"M1 (Museo BMW)":[48.1769,11.55907],"Griechenbeisl":[48.21075,16.37726],"Hopferl":[48.21029,16.36735],"Ø12":[55.69016,12.57536],"Café Bopa":[55.70524,12.58141],"Wulff & Konstali (Østerbro)":[55.69558,12.5704],"Velvet Cafe (Balat)":[41.0311,28.9487],"Forno Balat":[41.02968,28.95047],"Balatkapı":[41.032,28.94829],"Knitted Coffee (Zabłocie)":[50.04925,19.95929],"Zabłocie 13":[50.04983,19.95674]});


/* ============ GUÍAS HECHAS A MANO: huecos de mesa en Londres, Edimburgo, Bruselas, Berlín y París — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.londres.push(
  {cat:"desayuno",nm:"WatchHouse Tower Bridge",m:["gastro"],d:"A dos minutos del Tower Bridge, en Shad Thames; de 7:00 (7:30 el fin de semana) a 18:00. No acepta efectivo.",q:"WatchHouse Tower Bridge"},
  {cat:"desayuno",nm:"Crol & Co",m:["gastro"],d:"Todo el día en Bermondsey Street: desayunos y brunch el fin de semana.",q:"Crol and Co Bermondsey"}
);
DB.edimburgo.push(
  {cat:"desayuno",nm:"Dean Village Coffee House",m:["gastro", "relax"],d:"Desayuno, comida y tartas junto a Dean Village.",q:"Dean Village Coffee House"},
  {cat:"comida",nm:"Cafe Modern One",m:["gastro", "cultural"],d:"La cafetería de la Galería Nacional de Arte Moderno, con terraza en el jardín.",q:"Cafe Modern One Edinburgh"},
  {cat:"desayuno",nm:"Artisan Roast (Stockbridge)",m:["gastro"],d:"Tostador de café en Stockbridge.",q:"Artisan Roast Stockbridge"},
  {cat:"comida",nm:"The Pantry (Stockbridge)",m:["gastro"],d:"Café moderno de Stockbridge: desayuno, brunch y comida sencillos.",q:"The Pantry Stockbridge Edinburgh"}
);
DB.bruselas.push(
  {cat:"comida",nm:"Restaurante panorámico del Atomium",m:["gastro", "foto"],d:"Arriba del Atomium, cocina belga de temporada; desayuno de 10:00 a 11:30.",q:"Atomium restaurant"},
  {cat:"comida",nm:"Le Frascati (Laeken)",m:["gastro"],d:"Pizza, pasta y un gran bufé a mediodía en Laeken.",q:"Le Frascati Laeken"}
);
DB.berlin.push(
  {cat:"desayuno",nm:"Café Einstein Unter den Linden",m:["gastro", "cultural"],d:"Café vienés en Unter den Linden, donde se ve desayunar a políticos y periodistas.",q:"Cafe Einstein Unter den Linden"},
  {cat:"desayuno",nm:"Adlon To Go",m:["gastro"],d:"Café y bollería del hotel Adlon con la Puerta de Brandeburgo delante.",q:"Adlon To Go Berlin"}
);
DB.paris.push(
  {cat:"desayuno",nm:"Le Saint-Régis",m:["gastro", "romantico"],d:"Café de la isla de San Luis, junto al puente que viene de Notre-Dame; abre temprano y cierra tarde.",q:"Le Saint Regis Ile Saint Louis"},
  {cat:"desayuno",nm:"Café Flore en l'Île",m:["gastro", "romantico"],d:"Terraza en el quai d'Orléans con la cabecera de Notre-Dame delante; se paga la vista.",q:"Cafe Flore en l'Ile Paris"}
);
Object.assign(COORDS,{"WatchHouse Tower Bridge":[51.50365,-0.07442],"Crol & Co":[51.50046,-0.08082],"Dean Village Coffee House":[55.95124,-3.21923],"Cafe Modern One":[55.9509,-3.22791],"Artisan Roast (Stockbridge)":[55.95929,-3.21383],"The Pantry (Stockbridge)":[55.95722,-3.20563],"Restaurante panorámico del Atomium":[50.89492,4.34138],"Le Frascati (Laeken)":[50.87766,4.35488],"Café Einstein Unter den Linden":[52.5171,13.38595],"Adlon To Go":[52.51558,13.38007],"Le Saint-Régis":[48.8516,2.35676],"Café Flore en l'Île":[48.85267,2.35346]});


/* ============ GUÍAS HECHAS A MANO: huecos de mesa en Tokio, Cluj, Tirana, Bakú y Segovia — coordenadas de OpenStreetMap; cierres y temporadas revisados ============ */
DB.tokio.push(
  {cat:"desayuno",nm:"Eggs 'n Things Harajuku",m:["gastro"],d:"Las tortitas hawaianas que empezaron la fiebre de las tortitas en Japón, junto al cruce de Jingumae; abre a las 8.",q:"Eggs n Things Harajuku"},
  {cat:"desayuno",nm:"bills (Omotesando)",m:["gastro"],d:"El desayuno de Bill Granger, en pleno Harajuku.",q:"bills Omotesando Tokyo"}
);
DB.cluj.push(
  {cat:"desayuno",nm:"eggcetera",m:["gastro"],d:"Desayunos a dos pasos de la plaza de la Unión.",q:"eggcetera Cluj"},
  {cat:"desayuno",nm:"/Form Cafe",m:["gastro", "relax"],d:"Café acogedor en la plaza de la Unión.",q:"Form Cafe Cluj"},
  {cat:"desayuno",nm:"Panemar",m:["gastro"],d:"Panadería artesana en Strada Horea.",q:"Panemar Cluj"},
  {cat:"comida",nm:"Bujolé",m:["gastro"],d:"Cocina francesa en la plaza de la Unión.",q:"Bujole Cluj"},
  {cat:"cena",nm:"ZAMA",m:["gastro"],d:"Cocina rumana asequible a dos minutos de la plaza; mejor reservar.",q:"Zama Cluj"}
);
DB.tirana.push(
  {cat:"desayuno",nm:"Çoko Bistro Bar",m:["gastro"],d:"En pleno Blloku, con muchos desayunos.",q:"Coko Bistro Bar Tirana"},
  {cat:"cena",nm:"SALT (Tirana)",m:["gastro", "romantico"],d:"Cocina de aire italiano en Blloku, para cenar o tomar algo.",q:"SALT Tirana"},
  {cat:"comida",nm:"Shije Fshati",m:["gastro"],d:"Cocina albanesa a un paso de la plaza Skanderbeg.",q:"Shije Fshati Tirana"},
  {cat:"copas",nm:"Radio Bar (Tirana)",m:["fiesta"],d:"Bar de Blloku, en una calle tranquila.",q:"Radio Bar Tirana"}
);
DB.baku.push(
  {cat:"cena",nm:"Terrace 145",m:["gastro", "romantico"],d:"Terraza acristalada en un tercer piso con la Torre de la Doncella enfrente: cocina azerí y europea.",q:"Terrace 145 Baku"},
  {cat:"cena",nm:"Sahil (Ciudad Vieja)",m:["gastro", "cultural"],d:"En un caravasar restaurado del siglo XII, bajo bóvedas de piedra, a dos minutos de la torre.",q:"Sahil restaurant Old City Baku"},
  {cat:"comida",nm:"Çay Bağı 145",m:["gastro", "relax"],d:"Casa de té con el cuarto piso mirando a la Torre de la Doncella.",q:"Cay Bagi 145 Baku"}
);
DB.segovia.push(
  {cat:"desayuno",nm:"Limón y Menta",m:["gastro"],d:"Cafetería con uno de los mejores ponches segovianos.",q:"Limon y Menta Segovia"},
  {cat:"comida",nm:"Real Ingenio Chico",m:["gastro", "foto"],d:"Junto al Acueducto, con una de las terrazas con más vistas: cocina segoviana y cochinillo en horno de leña.",q:"Real Ingenio Chico Segovia"},
  {cat:"cena",nm:"El Fogón Sefardí",m:["gastro", "cultural"],d:"Cocina sefardí en un palacio mudéjar de la judería; abre todos los días hasta las 24:00.",q:"El Fogon Sefardi Segovia"},
  {cat:"comida",nm:"Bar Socorro",m:["gastro", "relax"],d:"Terraza en plena judería, junto al Alcázar y cerca de la Plaza Mayor.",q:"Bar Socorro Segovia"},
  {cat:"cena",nm:"José María (Segovia)",m:["gastro"],d:"De los clásicos del cochinillo, a pocos metros de la Plaza Mayor.",q:"Restaurante Jose Maria Segovia"}
);
Object.assign(COORDS,{"Eggs 'n Things Harajuku":[35.66859,139.70624],"bills (Omotesando)":[35.66831,139.70469],"eggcetera":[46.76744,23.58673],"/Form Cafe":[46.77103,23.58918],"Panemar":[46.77768,23.58749],"Bujolé":[46.76953,23.58883],"ZAMA":[46.76773,23.58727],"Çoko Bistro Bar":[41.32152,19.81637],"SALT (Tirana)":[41.32167,19.81718],"Shije Fshati":[41.33118,19.82098],"Radio Bar (Tirana)":[41.32014,19.81501],"Terrace 145":[40.36893,49.83713],"Sahil (Ciudad Vieja)":[40.36596,49.83165],"Çay Bağı 145":[40.36641,49.83649],"Limón y Menta":[40.94994,-4.12406],"Real Ingenio Chico":[40.95476,-4.12795],"El Fogón Sefardí":[40.94956,-4.12429],"Bar Socorro":[40.95021,-4.12723],"José María (Segovia)":[40.9505,-4.12273]});

