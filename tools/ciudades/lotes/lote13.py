# Lote 13: Lyon, Marsella y Burdeos (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["lyon"] = [
 ("desayuno","Pralus (Rue Tupin)",["gastro"],"La «praluline»: brioche con pralinés rosas, la especialidad dulce de Lyon, para desayunar o llevar.","praline brioche","Pralus Chocolats, Rue Tupin, Lyon",{}),
 ("sight","Basílica de Notre-Dame de Fourvière",["cultural","foto","romantico"],"La basílica blanca sobre la colina, con mosaicos dorados por dentro y la explanada con toda Lyon a tus pies. Sube en el funicular desde Vieux Lyon.","Fourviere basilica","Basilique Notre-Dame de Fourvière, Lyon",{"kind":"iglesia"}),
 ("sight","Teatros romanos de Fourvière",["cultural","foto"],"El gran teatro y el odeón de Lugdunum, la capital romana de las Galias, en la ladera junto a la basílica.","Roman theatre Lyon","Théâtres romains de Fourvière, Lyon",{"kind":"ruinas"}),
 ("sight","Vieux Lyon y sus traboules",["cultural","foto"],"El barrio renacentista junto al Saona: busca las «traboules», pasajes que cruzan las casas de una calle a otra (empuja las puertas de la Rue Saint-Jean y la Rue du Bœuf).","Vieux Lyon traboule","Rue Saint-Jean, Lyon",{"kind":"barrio"}),
 ("sight","Catedral de San Juan de Lyon",["cultural"],"La catedral gótica de Vieux Lyon, con un reloj astronómico del siglo XIV que se mueve varias veces al día.","Lyon Cathedral astronomical clock","Cathédrale Saint-Jean-Baptiste, Lyon",{"kind":"iglesia"}),
 ("sight","Museo de Bellas Artes de Lyon",["cultural"],"Uno de los grandes museos de Francia, en una antigua abadía con un claustro-jardín: de Egipto a Picasso. Cierra los martes.","Musee des Beaux-Arts Lyon","Musée des Beaux-Arts, Place des Terreaux, Lyon",{"kind":"museo"}),
 ("sight","Museo de las Confluencias",["cultural","foto"],"Ciencia y antropología en un edificio de vidrio y acero donde se juntan el Ródano y el Saona. Cierra los lunes (salvo en algunas vacaciones escolares).","Musee des Confluences","Musée des Confluences, Lyon",{"kind":"museo"}),
 ("sight","Place Bellecour",["foto"],"Una de las plazas más grandes de Europa, con la estatua de Luis XIV y la noria en invierno. Centro de la Presqu'île.","Place Bellecour","Place Bellecour, Lyon",{"kind":"plaza"}),
 ("sight","Croix-Rousse",["cultural","foto","compras"],"La colina de los tejedores de seda: escaleras, traboules y el enorme «Mur des Canuts» pintado. Por la mañana, mercado en el bulevar.","Mur des Canuts","Mur des Canuts, Lyon",{"kind":"barrio"}),
 ("sight","Parque de la Tête d'Or",["relax","romantico"],"El gran parque de Lyon, con lago, barcas, rosaleda, invernaderos y un zoo gratis.","Parc de la Tete d'Or","Parc de la Tête d'Or, Lyon",{"kind":"parque"}),
 ("sight","Halles de Lyon Paul Bocuse",["gastro","compras"],"El mercado cubierto de los gourmets: quesos de la Mère Richard, embutidos, ostras con vino blanco a media mañana. El lunes casi todo está cerrado.","Halles Paul Bocuse","Halles de Lyon Paul Bocuse, Lyon",{"kind":"mercado"}),
 ("sight","Excursión a Pérouges",["foto","cultural","gastro"],"Pueblo medieval amurallado a unos 35 km: calles empedradas y la «galette» de azúcar de Pérouges.","Perouges","Pérouges",{}),
 ("comida","Café Comptoir Abel",["gastro","cultural"],"Uno de los «bouchons» más antiguos de Lyon, de madera oscura: quenelle de lucio en salsa Nantua y andouillette.","Lyon bouchon quenelle","Café Comptoir Abel, Rue Guynemer, Lyon",{}),
 ("comida","Daniel et Denise (Saint-Jean)",["gastro"],"Bouchon de Joseph Viola, Mejor Obrero de Francia: paté en croûte premiado y cocina lionesa de siempre.","pate en croute","Daniel et Denise, Rue Tramassac, Lyon",{}),
 ("cena","Le Bouchon des Filles",["gastro","fiesta"],"Bouchon de ambiente joven con menú cerrado: ensaladas lionesas, cervelle de canut y platos de abuela.","Lyonnaise food","Le Bouchon des Filles, Rue Sergent Blandan, Lyon",{}),
 ("cena","La Mère Brazier",["gastro","romantico"],"La casa de Eugénie Brazier (la primera chef con seis estrellas Michelin en 1933), hoy de Mathieu Viannay: pollo de Bresse «demi-deuil». Reserva.","fine dining Lyon","La Mère Brazier, Rue Royale, Lyon",{"lux":True}),
 ("atardecer","Explanada de Fourvière",["romantico","foto"],"El mirador junto a la basílica: los tejados rojos, los dos ríos y, en días claros, el Mont Blanc. Al caer la tarde la ciudad se enciende.","Lyon view Fourviere","Esplanade de Fourvière, Lyon",{"kind":"mirador"}),
 ("atardecer","Orillas del Ródano",["relax","fiesta","romantico"],"Los muelles peatonales del Ródano, con jardines y barcazas-bar amarradas: el paseo de la tarde de los lioneses.","Berges du Rhone Lyon","Berges du Rhône, Lyon",{"kind":"barrio"}),
 ("disco","Le Sucre",["fiesta"],"El club en la azotea de un antiguo almacén de azúcar en Confluence: electrónica con vistas al Saona. Viernes y sábados por la noche, y fiestas de tarde los domingos.","rooftop club","Le Sucre, Quai Rambaud, Lyon",{}),
]
C["marsella"] = [
 ("desayuno","Four des Navettes",["gastro","cultural"],"La panadería más antigua de Marsella (1781), junto a la abadía de San Víctor: las «navettes», galletas con forma de barca y azahar.","navettes Marseille","Four des Navettes, Marseille",{}),
 ("sight","Notre-Dame de la Garde",["cultural","foto","romantico"],"La «Bonne Mère», la basílica en lo alto de la ciudad, con exvotos de barcos colgados del techo y vista de 360º sobre Marsella y las islas. Bus 60 desde el Puerto Viejo.","Notre-Dame de la Garde","Basilique Notre-Dame de la Garde, Marseille",{"kind":"iglesia"}),
 ("sight","MuCEM",["cultural","foto"],"El museo de las civilizaciones del Mediterráneo, con su piel de hormigón calado, unido por una pasarela al fuerte de San Juan. Cierra los martes.","MuCEM","MuCEM, Marseille",{"kind":"museo"}),
 ("sight","Fuerte de San Juan",["foto","relax"],"El fuerte a la entrada del Puerto Viejo, con jardines y pasarelas sobre el mar, por donde se llega al MuCEM.","Fort Saint-Jean Marseille","Fort Saint-Jean, Marseille",{"kind":"palacio"}),
 ("sight","Puerto Viejo de Marsella",["foto","gastro"],"El corazón de la ciudad: por la mañana, el mercado de pescado del Quai des Belges; el techo de espejo de Norman Foster; barcos a las calanques y al castillo de If.","Vieux-Port Marseille","Quai des Belges, Marseille",{"kind":"barrio"}),
 ("sight","Le Panier",["cultural","foto","compras"],"El barrio más antiguo, en la colina sobre el puerto: callejuelas, ropa tendida, arte urbano y la Vieille Charité.","Le Panier Marseille","Le Panier, Marseille",{"kind":"barrio"}),
 ("sight","Vallon des Auffes",["foto","romantico","gastro"],"Un puertecito de pescadores escondido bajo el puente de la Corniche, con barcas y casitas.","Vallon des Auffes","Vallon des Auffes, Marseille",{"kind":"barrio"}),
 ("sight","Castillo de If",["cultural","aventura","foto"],"La fortaleza-prisión de «El conde de Montecristo», en un islote frente al puerto: barco desde el Puerto Viejo (unos 20 minutos). De octubre a marzo cierra los lunes, y no abre con mal tiempo.","Chateau d'If","Château d'If, Marseille",{"kind":"palacio"}),
 ("sight","Calanque de Sugiton",["aventura","relax","foto"],"Senda de una hora desde Luminy hasta una cala de agua turquesa entre acantilados blancos. En verano (de finales de junio a finales de agosto) hay que reservar gratis en la web del Parque Nacional, y con riesgo de incendio cierran los macizos.","Calanque de Sugiton","Calanque de Sugiton, Marseille",{"kind":"playa"}),
 ("sight","Cité Radieuse",["cultural","foto"],"La «unidad de habitación» de Le Corbusier (1952), Patrimonio de la Humanidad: sube a la azotea y recorre la calle comercial interior.","Cite Radieuse Le Corbusier","Cité radieuse, Boulevard Michelet, Marseille",{"kind":"monumento"}),
 ("sight","Palacio Longchamp",["foto","relax"],"Una fuente monumental con columnatas y cascadas que celebra la llegada del agua del Durance a la ciudad, con jardín detrás.","Palais Longchamp","Palais Longchamp, Marseille",{"kind":"monumento"}),
 ("sight","Catedral de la Major",["cultural","foto"],"La enorme catedral rayada de piedra verde y blanca frente al puerto de la Joliette.","Marseille Cathedral La Major","Cathédrale de la Major, Marseille",{"kind":"iglesia"}),
 ("sight","Excursión a Cassis",["relax","foto","gastro"],"El puerto de casas de colores bajo el cabo Canaille, a unos 40 minutos: barcos a las calanques de Port-Miou, Port-Pin y En-Vau, y vino blanco de Cassis.","Cassis harbour","Cassis",{}),
 ("comida","Chez Etienne",["gastro"],"Pizzería de toda la vida en Le Panier: pizza al horno de leña y calamares fritos.","pizza Marseille","Chez Etienne, Rue de Lorette, Marseille",{}),
 ("comida","Chez Fonfon",["gastro","romantico"],"La bouillabaisse de cuatro generaciones, servida en dos tiempos (sopa y pescados), sobre el puertecito del Vallon des Auffes. Abre todos los días.","bouillabaisse","Chez Fonfon, Rue du Vallon des Auffes, Marseille",{}),
 ("cena","Le Petit Nice Passédat",["gastro","romantico"],"El restaurante de Gérald Passédat sobre las rocas de la Corniche, con estrellas Michelin: el pescado del Mediterráneo en menú degustación. Reserva con tiempo.","Mediterranean fine dining","Le Petit Nice Passédat, Rue des Braves, Marseille",{"lux":True}),
 ("cena","La Caravelle",["fiesta","romantico"],"Bar-restaurante en el primer piso del Quai du Port, con un balcón estrecho sobre el Puerto Viejo y Notre-Dame de la Garde enfrente.","Vieux-Port balcony bar","La Caravelle, 34 Quai du Port, Marseille",{}),
 ("atardecer","Jardín del Faro",["romantico","foto","relax"],"El parque del palacio del Faro, a la entrada del puerto: el sol se pone sobre el mar y el fuerte de San Juan.","Jardin du Pharo sunset","Jardin du Pharo, Marseille",{"kind":"parque"}),
 ("atardecer","Corniche Kennedy",["romantico","foto"],"El paseo sobre el mar con el banco más largo del mundo (dicen), mirando a las islas del Frioul y al castillo de If.","Corniche Kennedy Marseille","Corniche Président John Fitzgerald Kennedy, Marseille",{"kind":"barrio"}),
]
C["burdeos"] = [
 ("desayuno","Baillardran (Cours de l'Intendance)",["gastro"],"Canelés recién hechos: el pastelito de Burdeos, caramelizado por fuera y blando por dentro, con ron y vainilla.","canele","Baillardran, Cours de l'Intendance, Bordeaux",{}),
 ("sight","Place de la Bourse y Miroir d'eau",["foto","romantico"],"La plaza del siglo XVIII frente al Garona, reflejada en el «espejo de agua» de 3.450 m², que a ratos se cubre de niebla.","Miroir d'eau Bordeaux","Miroir d'eau, Bordeaux",{"kind":"plaza"}),
 ("sight","La Cité du Vin",["cultural","gastro","foto"],"El museo del vino del mundo en un edificio curvo junto al río: recorrido interactivo y copa con vistas en el mirador de la planta 8.","Cite du Vin Bordeaux","La Cité du Vin, Bordeaux",{"kind":"museo"}),
 ("sight","Catedral de Saint-André y torre Pey-Berland",["cultural","foto"],"La catedral gótica donde se casó Leonor de Aquitania y su campanario exento, al que se sube para ver la ciudad.","Bordeaux Cathedral Pey-Berland","Cathédrale Saint-André, Bordeaux",{"kind":"iglesia"}),
 ("sight","Gran Campana (Grosse Cloche)",["cultural","foto"],"La puerta medieval con campanario y reloj, una de las imágenes de Burdeos, en la calle Saint-James.","Grosse Cloche Bordeaux","Grosse Cloche, Bordeaux",{"kind":"monumento"}),
 ("sight","Museo de Aquitania",["cultural"],"La historia de Burdeos y la región, de la Venus de Laussel a la trata atlántica y el comercio del vino. Abre de martes a domingo: los lunes, cerrado.","Musee d'Aquitaine","Musée d'Aquitaine, Bordeaux",{"kind":"museo"}),
 ("sight","Barrio de Saint-Pierre",["cultural","gastro","foto"],"Calles medievales entre la Bourse y la Porte Cailhau, llenas de terrazas en la place du Parlement.","Saint-Pierre Bordeaux","Place du Parlement, Bordeaux",{"kind":"barrio"}),
 ("sight","Puerta Cailhau",["foto","cultural"],"La puerta-castillo del siglo XV junto al Garona, con torrecillas de cuento.","Porte Cailhau","Porte Cailhau, Bordeaux",{"kind":"monumento"}),
 ("sight","Chartrons",["compras","gastro","relax"],"El antiguo barrio de los comerciantes de vino: anticuarios en la Rue Notre-Dame, mercado del domingo en el muelle y bares de barrio.","Chartrons Bordeaux","Rue Notre-Dame, Bordeaux",{"kind":"barrio"}),
 ("sight","Bassins des Lumières",["cultural","foto"],"Exposiciones de arte digital proyectadas sobre el agua de los enormes depósitos de la antigua base de submarinos alemana.","Bassins des Lumieres","Bassins de Lumières, Bordeaux",{"kind":"museo"}),
 ("sight","Jardin Public de Burdeos",["relax","romantico"],"El jardín a la inglesa del siglo XVIII, con estanque, puentes y el jardín botánico.","Jardin Public Bordeaux","Jardin Public, Bordeaux",{"kind":"parque"}),
 ("sight","Excursión a Saint-Émilion",["gastro","cultural","foto"],"El pueblo medieval de los viñedos (Patrimonio de la Humanidad), con su iglesia monolítica excavada en la roca: unos 35 minutos en tren.","Saint-Emilion","Saint-Émilion",{}),
 ("sight","Excursión a la duna de Pilat",["aventura","foto","relax"],"La duna de arena más alta de Europa, sobre la bahía de Arcachon, a una hora de Burdeos: sube por la escalera y mira el atardecer sobre el Atlántico.","Dune du Pilat","Dune du Pilat",{}),
 ("comida","La Tupina",["gastro","cultural"],"Cocina del suroeste junto a la chimenea donde se asan las carnes: patatas fritas en grasa de pato, confit y cassoulet.","duck confit","La Tupiña, Rue Porte de la Monnaie, Bordeaux",{}),
 ("comida","Le Petit Commerce",["gastro"],"Bistró de pescado y marisco del Atlántico en Saint-Pierre: ostras de Arcachon, chipirones y pescado del día.","oysters Arcachon","Le Petit Commerce, Rue du Parlement Saint-Pierre, Bordeaux",{}),
 ("cena","Le Pressoir d'Argent",["gastro","romantico"],"Dos estrellas Michelin (guía 2026): el restaurante de Gordon Ramsay en el Grand Hôtel, frente a la Ópera. Reserva.","fine dining Bordeaux","Le Pressoir d'Argent, Place de la Comédie, Bordeaux",{"lux":True}),
 ("atardecer","Puente de Piedra de Burdeos",["romantico","foto"],"El puente de ladrillo y piedra de Napoleón sobre el Garona: los muelles y la Bourse se iluminan al caer el sol.","Pont de Pierre Bordeaux","Pont de Pierre, Bordeaux",{"kind":"puente"}),
 ("copas","Bar à Vin (Maison du Vin)",["gastro","romantico"],"El bar del consejo de vinos de Burdeos: copas de todas las denominaciones a buen precio, servidas por sumilleres.","Bordeaux wine bar","Bar à Vin, 3 Cours du XXX Juillet, Bordeaux",{}),
]

CENTER = {"lyon": (45.7600, 4.8350), "marsella": (43.2965, 5.3698), "burdeos": (44.8378, -0.5792)}
TITLE = "Lyon, Marsella y Burdeos"
PATCHES = []
EXTRA_JS = r'''Object.assign(KEYCC,{lyon:"FR",marsella:"FR",burdeos:"FR"});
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
'''
