# Lote 26: Aviñón, Biarritz y Turín (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["avinon"] = [
 ("sight","Palacio de los Papas",["cultural","foto"],"El enorme palacio gótico que fue residencia de los papas en el siglo XIV, con sus salas vacías, frescos y la terraza de los jardines. Abre todos los días; la taquilla cierra una hora antes.","Palais des Papes Avignon","Palais des Papes, Avignon",{"kind":"palacio"}),
 ("sight","Puente de Aviñón",["foto","romantico"],"El Pont Saint-Bénezet de la canción, cortado a mitad del Ródano, con su capilla. Entrada con el Palacio de los Papas o aparte.","Pont Saint-Benezet","Pont Saint-Bénezet, Avignon",{"kind":"puente"}),
 ("sight","Museo del Petit Palais",["cultural"],"Pintura italiana medieval y del Renacimiento (Botticelli) en el antiguo palacio de los arzobispos. Cerrado los lunes.","Musee du Petit Palais Avignon","Musée du Petit Palais, Avignon",{"kind":"museo"}),
 ("sight","Museo Calvet",["cultural"],"Bellas artes, de los primitivos a la pintura moderna, en un palacete del siglo XVIII. Cerrado los lunes.","Musee Calvet Avignon","Musée Calvet, Avignon",{"kind":"museo"}),
 ("sight","Plaza del Reloj de Aviñón",["foto","gastro"],"La plaza mayor, con el ayuntamiento, la ópera y un tiovivo antiguo, rodeada de terrazas.","Place de l'Horloge Avignon","Place de l'Horloge, Avignon",{"kind":"plaza"}),
 ("sight","Rue des Teinturiers",["foto","relax"],"La calle de los tintoreros junto al canal de la Sorgue, con norias, plátanos y cafés.","Rue des Teinturiers Avignon","Rue des Teinturiers, Avignon",{"kind":"barrio"}),
 ("sight","Les Halles de Aviñón",["gastro","compras"],"El mercado cubierto con su fachada de plantas (muro vegetal): quesos, aceitunas y bares para comer. De martes a domingo de 6:00 a 14:00; los lunes, cerrado.","Les Halles Avignon","Les Halles, Place Pie, Avignon",{"kind":"mercado"}),
 ("sight","Excursión al Pont du Gard",["foto","aventura","relax"],"El acueducto romano de tres pisos sobre el río Gardon, a 30 minutos en coche, Patrimonio de la Humanidad.","Pont du Gard","Pont du Gard",{}),
 ("sight","Excursión a Châteauneuf-du-Pape",["gastro","foto"],"El pueblo del vino del Ródano, con las ruinas del castillo de los papas sobre las viñas y bodegas para catar, a 25 minutos.","Chateauneuf-du-Pape","Châteauneuf-du-Pape",{}),
 ("atardecer","Jardín del Rocher des Doms",["romantico","relax","foto"],"El parque en lo alto de la roca junto al palacio, con el Ródano, el puente y el monte Ventoux al fondo.","Rocher des Doms Avignon","Jardin des Doms, Avignon",{"kind":"mirador"}),
]
C["biarritz"] = [
 ("sight","Grande Plage de Biarritz",["relax","aventura"],"La playa principal frente al casino y el Hôtel du Palais, con olas para el surf.","Grande Plage Biarritz","Grande Plage, Biarritz",{"kind":"playa"}),
 ("sight","Roca de la Virgen",["foto","romantico"],"La roca con la Virgen sobre el mar, unida a tierra por una pasarela de hierro, donde rompen las olas.","Rocher de la Vierge Biarritz","Rocher de la Vierge, Biarritz",{"kind":"mirador"}),
 ("sight","Puerto de los Pescadores de Biarritz",["foto","gastro"],"El pequeño puerto de casetas de pescadores bajo el acantilado, con restaurantes de pescado.","Port des Pecheurs Biarritz","Port des Pêcheurs, Biarritz",{"kind":"barrio"}),
 ("sight","Faro de Biarritz",["foto"],"El faro de la punta de San Martín, con vista de la costa vasca hasta las Landas. Abre sobre todo los fines de semana y en vacaciones por la tarde: confírmalo.","Phare de Biarritz","Phare de Biarritz, Biarritz",{"kind":"mirador"}),
 ("sight","Acuario de Biarritz",["cultural","relax"],"El museo del mar en un edificio art déco sobre la Roca de la Virgen, con focas y tiburones.","Aquarium de Biarritz","Aquarium de Biarritz, Biarritz",{"kind":"zoo"}),
 ("sight","Côte des Basques",["relax","aventura","romantico"],"La playa de los surfistas, bajo el acantilado, con la costa de España enfrente.","Cote des Basques Biarritz","Plage de la Côte des Basques, Biarritz",{"kind":"playa"}),
 ("sight","Les Halles de Biarritz",["gastro","compras"],"El mercado cubierto, con bares alrededor para tomar pintxos y ostras por la mañana.","Les Halles Biarritz","Les Halles de Biarritz, Biarritz",{"kind":"mercado"}),
 ("sight","Excursión a San Juan de Luz",["foto","gastro","relax"],"El puerto pesquero y la bahía de San Juan de Luz, con la casa donde se alojó Luis XIV para su boda, a 20 minutos en tren.","Saint-Jean-de-Luz","Saint-Jean-de-Luz",{}),
 ("sight","Excursión a Bayona",["cultural","gastro"],"La capital del País Vasco francés, con casas de entramado sobre el Nive, la catedral y su jamón y chocolate, a 15 minutos.","Bayonne","Bayonne",{}),
 ("atardecer","Plateau de l'Atalaye",["romantico","foto"],"La explanada sobre el puerto de los pescadores y la Roca de la Virgen, con el sol cayendo en el Atlántico.","Biarritz sunset","Plateau de l'Atalaye, Biarritz",{"kind":"mirador"}),
]
C["turin"] = [
 ("sight","Museo Egipcio de Turín",["cultural"],"Una de las grandes colecciones egipcias del mundo, con estatuas, papiros y momias. Lunes de 9:00 a 14:00 y de martes a domingo hasta las 18:30; entrada con hora.","Museo Egizio Torino","Museo Egizio, Torino",{"kind":"museo"}),
 ("sight","Mole Antonelliana y Museo del Cine",["cultural","foto"],"La torre símbolo de Turín, con el Museo Nacional del Cine dentro y un ascensor de cristal hasta el mirador. Cerrado los martes.","Mole Antonelliana","Mole Antonelliana, Torino",{"kind":"museo"}),
 ("sight","Palacio Real de Turín",["cultural","foto"],"El palacio de los Saboya, con la Armería Real, la Galería Sabauda y la capilla de la Sábana Santa (Musei Reali). Cerrado los lunes (confírmalo).","Palazzo Reale Torino","Palazzo Reale, Torino",{"kind":"palacio"}),
 ("sight","Piazza Castello",["foto"],"La gran plaza del centro, con el Palazzo Madama y el Palacio Real.","Piazza Castello Torino","Piazza Castello, Torino",{"kind":"plaza"}),
 ("sight","Piazza San Carlo",["foto","gastro"],"La «sala de estar» de Turín, con soportales, iglesias gemelas y cafés históricos.","Piazza San Carlo Torino","Piazza San Carlo, Torino",{"kind":"plaza"}),
 ("sight","Mercado de Porta Palazzo",["gastro","compras"],"El gran mercado al aire libre de la ciudad, con puestos de fruta, quesos y pescado. De lunes a viernes por la mañana y el sábado todo el día; los domingos, cerrado.","Porta Palazzo market","Piazza della Repubblica, Torino",{"kind":"mercado"}),
 ("sight","Parque del Valentino",["relax","romantico"],"El parque a orillas del Po, con el castillo del Valentino y el burgo medieval de imitación.","Parco del Valentino","Parco del Valentino, Torino",{"kind":"parque"}),
 ("sight","Basílica de Superga",["foto","cultural"],"La basílica barroca en lo alto de la colina, con vistas a los Alpes, a la que se sube en el tranvía de cremallera de Sassi.","Basilica di Superga","Basilica di Superga, Torino",{"kind":"iglesia"}),
 ("sight","Excursión a la Reggia di Venaria",["cultural","relax","foto"],"El palacio de caza de los Saboya, con la Galería Grande y enormes jardines, a 30 minutos. Cerrado los lunes (salvo algunos festivos).","Reggia di Venaria","Reggia di Venaria Reale",{"kind":"palacio"}),
 ("desayuno","Caffè Al Bicerin",["gastro","romantico"],"El café diminuto de 1763 frente a la Consolata donde se inventó el bicerin, de café, chocolate y nata.","bicerin Torino","Al Bicerin, Piazza della Consolata 5, Torino",{}),
 ("atardecer","Monte dei Cappuccini",["romantico","foto"],"El mirador de la iglesia de los capuchinos, con el Po, la Mole y los Alpes detrás.","Monte dei Cappuccini Torino","Monte dei Cappuccini, Torino",{"kind":"mirador"}),
 ("copas","Quadrilatero Romano",["fiesta","gastro"],"El barrio viejo de callejuelas entre via Garibaldi y Porta Palazzo, lleno de bares para el aperitivo y la noche.","Quadrilatero Romano Torino","Quadrilatero Romano, Torino",{}),
]

CENTER = {"avinon": (43.9507, 4.8077), "biarritz": (43.4853, -1.5584), "turin": (45.0702, 7.6867)}
TITLE = "Aviñón, Biarritz y Turín"
PATCHES = []
EXTRA_JS = r'''Object.assign(KEYCC,{avinon:"FR",biarritz:"FR",turin:"IT"});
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
'''
