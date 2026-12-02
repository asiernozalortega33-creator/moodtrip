# Lote 25: Estrasburgo, Toulouse y Annecy (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["estrasburgo"] = [
 ("sight","Catedral de Estrasburgo",["cultural","foto"],"La catedral gótica de arenisca rosa, con su única torre, el reloj astronómico y la plataforma a 66 metros a la que se sube por escaleras.","Strasbourg Cathedral","Cathédrale Notre-Dame de Strasbourg, Strasbourg",{"kind":"iglesia"}),
 ("sight","La Petite France",["foto","romantico"],"El barrio de los curtidores y molineros: casas de entramado sobre los canales del Ill y puentes giratorios.","Petite France Strasbourg","Petite France, Strasbourg",{"kind":"barrio"}),
 ("sight","Ponts Couverts y presa Vauban",["foto"],"Las tres torres medievales sobre el Ill y, enfrente, la terraza de la presa Vauban con la vista de la Petite France.","Ponts Couverts Strasbourg","Barrage Vauban, Strasbourg",{"kind":"puente"}),
 ("sight","Palais Rohan",["cultural"],"El palacio de los obispos junto a la catedral, con tres museos: artes decorativas, bellas artes y arqueología. Las artes decorativas y la arqueología cierran los martes.","Palais Rohan Strasbourg","Palais Rohan, Strasbourg",{"kind":"palacio"}),
 ("sight","Museo de la Obra de Nuestra Señora",["cultural"],"Las esculturas originales y vidrieras de la catedral, en una casa medieval a sus pies. Confirma el día de cierre en la web de los museos.","Musee de l'Oeuvre Notre-Dame","Musée de l'Œuvre Notre-Dame, Strasbourg",{"kind":"museo"}),
 ("sight","MAMCS, Museo de Arte Moderno y Contemporáneo de Estrasburgo",["cultural"],"Arte de 1870 a hoy junto al río, con obra de Arp, Kandinsky y Gustave Doré. Cerrado los lunes.","MAMCS Strasbourg","Musée d'Art Moderne et Contemporain, Strasbourg",{"kind":"museo"}),
 ("sight","Museo Histórico de Estrasburgo",["cultural"],"La historia de la ciudad en la antigua carnicería, con una gran maqueta en relieve de 1727. Cerrado los lunes.","Musee Historique Strasbourg","Musée Historique, Strasbourg",{"kind":"museo"}),
 ("sight","Neustadt y plaza de la República",["foto","relax"],"El barrio alemán de finales del siglo XIX, Patrimonio de la Humanidad: avenidas, el palacio del Rin y la universidad.","Place de la Republique Strasbourg","Place de la République, Strasbourg",{"kind":"barrio"}),
 ("sight","Parlamento Europeo de Estrasburgo",["cultural"],"La sede del Parlamento Europeo junto al Ill; el centro de visitantes (Parlamentarium Simone Veil) explica cómo funciona.","European Parliament Strasbourg","Parlement européen, Strasbourg",{"kind":"monumento"}),
 ("sight","Parque de la Orangerie",["relax","romantico"],"El parque más antiguo de la ciudad, con lago, barcas y nidos de cigüeñas, frente a las instituciones europeas.","Parc de l'Orangerie","Parc de l'Orangerie, Strasbourg",{"kind":"parque"}),
 ("sight","Mercado de Navidad de Estrasburgo",["romantico","gastro","compras"],"El Christkindelsmärik, uno de los mercados navideños más antiguos de Europa, repartido por las plazas del centro. En 2026, del 27 de noviembre al 24 de diciembre.","Strasbourg Christmas market","Place Broglie, Strasbourg",{"kind":"plaza"}),
 ("sight","Excursión a Colmar",["foto","romantico","gastro"],"La ciudad alsaciana de casas de colores y la Petite Venise, a 30 minutos en tren.","Colmar Petite Venise","Colmar",{}),
 ("comida","Chez Yvonne",["gastro"],"Winstub clásica junto a la catedral: chucrut, baeckeoffe y tarte flambée. Reserva.","choucroute garnie","Chez Yvonne, 10 Rue du Sanglier, Strasbourg",{}),
 ("cena","Maison Kammerzell",["gastro","romantico"],"La casa de entramado tallado más famosa de la plaza de la catedral, con cocina alsaciana.","Maison Kammerzell","Maison Kammerzell, Place de la Cathédrale, Strasbourg",{}),
 ("atardecer","Terraza de la presa Vauban",["romantico","foto"],"Desde lo alto de la presa, la Petite France y las torres de los Ponts Couverts con la última luz.","Barrage Vauban sunset","Barrage Vauban, Strasbourg",{"kind":"mirador"}),
]
C["toulouse"] = [
 ("sight","Plaza del Capitolio",["foto","cultural"],"La gran plaza de la «ciudad rosa», con el ayuntamiento de ladrillo y la cruz occitana en el suelo. Dentro del Capitole se ve gratis la Salle des Illustres.","Place du Capitole Toulouse","Place du Capitole, Toulouse",{"kind":"plaza"}),
 ("sight","Basílica de Saint-Sernin",["cultural","foto"],"La gran iglesia románica de ladrillo del Camino de Santiago, Patrimonio de la Humanidad, con su campanario octogonal. Se visita sin billete.","Basilique Saint-Sernin","Basilique Saint-Sernin, Toulouse",{"kind":"iglesia"}),
 ("sight","Convento de los Jacobinos",["cultural","foto"],"La iglesia gótica con la «palmera», una columna de la que salen veintidós nervios, y un claustro tranquilo. De 10:00 a 18:00; cerrado los lunes y los jueves solo entran grupos con reserva.","Couvent des Jacobins Toulouse","Couvent des Jacobins, Toulouse",{"kind":"iglesia"}),
 ("sight","Museo de los Agustinos",["cultural"],"El museo de bellas artes en un convento gótico, reabierto en diciembre de 2025 tras años de obras, con su claustro y las gárgolas.","Musee des Augustins Toulouse","Musée des Augustins, Toulouse",{"kind":"museo"}),
 ("sight","Fundación Bemberg",["cultural"],"Pintura de Bonnard, Monet o Cranach en el Hôtel d'Assézat, un palacete renacentista de un comerciante de pastel, reabierto en 2024.","Hotel d'Assezat Toulouse","Hôtel d'Assézat, Toulouse",{"kind":"museo"}),
 ("sight","Pont Neuf de Toulouse",["foto","romantico"],"El puente de ladrillo sobre el Garona, con sus «ojos» sobre los pilares.","Pont Neuf Toulouse","Pont Neuf, Toulouse",{"kind":"puente"}),
 ("sight","Mercado Victor Hugo",["gastro","compras"],"El mercado cubierto de la ciudad: quesos, foie y salchicha de Toulouse, con restaurantes en el piso de arriba para comer lo de abajo. De martes a domingo por la mañana; cerrado los lunes.","Marche Victor Hugo Toulouse","Marché Victor Hugo, Toulouse",{"kind":"mercado"}),
 ("sight","Cité de l'espace",["aventura","cultural"],"El parque del espacio, con una Ariane 5 de tamaño real, la estación Mir y un planetario, a las afueras. Mira el calendario de apertura en su web.","Cite de l'espace Toulouse","Cité de l'espace, Toulouse",{"kind":"museo"}),
 ("sight","Canal du Midi",["relax","romantico"],"El canal del siglo XVII, Patrimonio de la Humanidad, con caminos bajo los plátanos para pasear o ir en bici.","Canal du Midi Toulouse","Port Saint-Sauveur, Toulouse",{"kind":"parque"}),
 ("sight","Excursión a Carcasona",["cultural","foto"],"La ciudadela amurallada medieval, a una hora en tren.","Carcassonne Cite","Cité de Carcassonne",{}),
 ("comida","Restaurante del Mercado Victor Hugo",["gastro"],"Los restaurantes del primer piso del mercado: menú del día con producto del mercado, como la salchicha de Toulouse.","saucisse de Toulouse","Marché Victor Hugo, Toulouse",{}),
 ("atardecer","Quai de la Daurade",["romantico","relax","fiesta"],"Los muelles de ladrillo junto al Garona, donde se sienta media ciudad al atardecer mirando el Pont Neuf.","Quai de la Daurade sunset","Quai de la Daurade, Toulouse",{"kind":"barrio"}),
 ("atardecer","Prairie des Filtres",["relax","romantico"],"El parque de la otra orilla, con el sol cayendo sobre el Garona y la cúpula de La Grave.","Prairie des Filtres","Prairie des Filtres, Toulouse",{"kind":"parque"}),
]
C["annecy"] = [
 ("sight","Palais de l'Isle",["foto","cultural"],"La antigua prisión en forma de barco en medio del canal del Thiou, símbolo de la ciudad, con un pequeño museo. Cerrado los martes.","Palais de l'Isle Annecy","Palais de l'Isle, Annecy",{"kind":"museo"}),
 ("sight","Casco antiguo de Annecy",["foto","romantico","compras"],"Calles con soportales y canales con flores, entre el Thiou y el castillo.","Annecy old town","Vieille Ville, Annecy",{"kind":"barrio"}),
 ("sight","Castillo de Annecy",["cultural","foto"],"El castillo de los condes de Ginebra sobre el casco antiguo, con museo y vista sobre los tejados. Comparte entrada con el Palais de l'Isle.","Chateau d'Annecy","Château d'Annecy, Annecy",{"kind":"museo"}),
 ("sight","Jardines de Europa y Puente de los Amores",["romantico","relax"],"El parque junto al lago y el pequeño puente sobre el canal del Vassé, con el lago y las montañas al fondo.","Pont des Amours Annecy","Pont des Amours, Annecy",{"kind":"parque"}),
 ("sight","Paseo en barco por el lago de Annecy",["relax","romantico","foto"],"Cruceros de una hora o del lago entero desde el muelle del centro, con las montañas reflejadas en el agua.","Lake Annecy boat","Compagnie des Bateaux du Lac d'Annecy, Annecy",{"kind":"crucero"}),
 ("sight","Playa de Annecy (Plage d'Albigny)",["relax"],"La playa de césped de la ciudad, en la orilla de Annecy-le-Vieux, para bañarse en el lago en verano.","Plage d'Albigny","Plage d'Albigny, Annecy",{"kind":"playa"}),
 ("sight","Excursión al Semnoz",["aventura","foto"],"La montaña de Annecy, a 30 minutos en coche: desde el Crêt de Châtillon se ven el lago y el Mont Blanc.","Semnoz","Crêt de Châtillon, Semnoz",{}),
 ("sight","Excursión a Talloires",["romantico","relax"],"El pueblo de la orilla este del lago, frente al castillo de Duingt, con embarcadero.","Talloires","Talloires",{}),
 ("atardecer","Pâquier de Annecy",["romantico","relax"],"El gran césped junto al lago, con el sol bajando sobre las montañas.","Annecy lake sunset","Le Pâquier, Annecy",{"kind":"parque"}),
]

CENTER = {"estrasburgo": (48.5819, 7.7507), "toulouse": (43.6045, 1.4440), "annecy": (45.8992, 6.1289)}
TITLE = "Estrasburgo, Toulouse y Annecy"
PATCHES = []
EXTRA_JS = r'''Object.assign(KEYCC,{estrasburgo:"FR",toulouse:"FR",annecy:"FR"});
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
SEASON.push([/^mercado de navidad de estrasburgo$/i,[11,12],"del 27 de noviembre al 24 de diciembre (2026)"]);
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
'''
