# Lote 31: Bath, Oxford y York (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["bath"] = [
 ("sight","Termas romanas de Bath",["cultural","foto"],"Los baños romanos de aguas calientes, con la gran piscina verde, el templo de Sulis Minerva y el museo. En invierno, de 9:30 a 17:00; en verano, hasta las 18:00. Mejor con entrada reservada.","Roman Baths Bath","Roman Baths, Bath",{"kind":"museo"}),
 ("sight","Abadía de Bath",["cultural","foto"],"La abadía gótica con la fachada de los ángeles subiendo por escaleras y bóvedas de abanico. De lunes a sábado; el domingo solo de 13:00 a 15:30, entre servicios. Subida a la torre con visita guiada.","Bath Abbey","Bath Abbey",{"kind":"iglesia"}),
 ("sight","Pulteney Bridge",["foto","romantico"],"El puente georgiano con tiendas a los dos lados, sobre la presa en herradura del Avon.","Pulteney Bridge Bath","Pulteney Bridge, Bath",{"kind":"puente"}),
 ("sight","Royal Crescent",["foto","romantico"],"La media luna de 30 casas georgianas frente al césped de Royal Victoria Park, el gran símbolo de la ciudad.","Royal Crescent Bath","Royal Crescent, Bath",{"kind":"monumento"}),
 ("sight","No. 1 Royal Crescent",["cultural"],"Una de las casas de la media luna, amueblada como en el siglo XVIII, de la cocina al salón. Cerrada los lunes.","No 1 Royal Crescent","No. 1 Royal Crescent, Bath",{"kind":"museo"}),
 ("sight","The Circus (Bath)",["foto"],"La plaza circular de casas georgianas de John Wood, a un paso del Royal Crescent.","The Circus Bath","The Circus, Bath",{"kind":"plaza"}),
 ("sight","Thermae Bath Spa",["relax","romantico"],"El balneario moderno con las aguas termales de la ciudad y una piscina en la azotea con vistas a la abadía. Todos los días de 9:00 a 21:30; reserva, sobre todo el fin de semana.","Thermae Bath Spa rooftop pool","Thermae Bath Spa, Bath",{"kind":"termas"}),
 ("sight","Holburne Museum",["cultural"],"La colección de arte (Gainsborough, Stubbs, porcelanas) en una mansión al final de Great Pulteney Street. Todos los días; el domingo desde las 11.","Holburne Museum Bath","Holburne Museum, Bath",{"kind":"museo"}),
 ("sight","Mercado de Navidad de Bath",["compras","romantico"],"Las casetas de madera entre la abadía y las termas; en 2026, del 26 de noviembre al 13 de diciembre. Entrada libre.","Bath Christmas Market","Abbey Churchyard, Bath",{}),
 ("sight","Excursión a Stonehenge",["cultural","aventura","foto"],"El círculo de piedras de hace 4.500 años, a una hora en bus turístico o coche. Compra la entrada en la web de English Heritage (más barata que en taquilla).","Stonehenge","Stonehenge Visitor Centre",{}),
]
C["oxford"] = [
 ("sight","Biblioteca Bodleiana",["cultural","foto"],"La biblioteca de la universidad, con el patio de las Escuelas y la Divinity School; la antigua biblioteca de Duke Humfrey solo con visita guiada (reserva en su web).","Bodleian Library","Bodleian Library, Oxford",{"kind":"monumento"}),
 ("sight","Radcliffe Camera",["foto"],"La rotonda de cúpula de la biblioteca, en el centro de Radcliffe Square; por dentro solo para lectores o con visita guiada.","Radcliffe Camera","Radcliffe Camera, Oxford",{"kind":"monumento"}),
 ("sight","Christ Church (Oxford)",["cultural","foto"],"El college más grande, con el comedor que inspiró el de Harry Potter, la catedral y Tom Quad. Entrada con hora: las entradas salen los viernes para la semana siguiente; el comedor cierra a la hora de comer de los estudiantes.","Christ Church Oxford Great Hall","Christ Church, Oxford",{"kind":"monumento"}),
 ("sight","Museo Ashmolean",["cultural"],"El museo de arte y arqueología de la universidad, el más antiguo del país abierto al público. Gratis, todos los días de 10 a 17.","Ashmolean Museum","Ashmolean Museum, Oxford",{"kind":"museo"}),
 ("sight","Pitt Rivers Museum",["cultural","foto"],"Un almacén victoriano de vitrinas con medio millón de objetos de todo el mundo, detrás del museo de historia natural. Gratis; de 10 a 17 (los lunes, desde las 12).","Pitt Rivers Museum","Pitt Rivers Museum, Oxford",{"kind":"museo"}),
 ("sight","Puente de los Suspiros de Oxford",["foto","romantico"],"El puente cubierto de Hertford College sobre New College Lane.","Bridge of Sighs Oxford","Bridge of Sighs, Oxford",{"kind":"puente"}),
 ("sight","Torre de la iglesia de St Mary (Oxford)",["foto"],"La torre de la iglesia de la universidad, con la mejor vista de Radcliffe Square y las agujas de los colleges. Subida de pago por escalera estrecha.","University Church St Mary Oxford tower view","University Church of St Mary the Virgin, Oxford",{"kind":"mirador"}),
 ("sight","Covered Market de Oxford",["gastro","compras"],"El mercado cubierto del siglo XVIII, con carnicerías, pastelerías y cafés.","Covered Market Oxford","Covered Market, Oxford",{}),
 ("sight","Paseo en batea por el Cherwell",["romantico","relax"],"Alquilar un punt (batea de pértiga) en Magdalen Bridge y bajar por el río entre prados. Solo en temporada (de mayo a septiembre, según el tiempo).","punting Oxford Magdalen Bridge","Magdalen Bridge Boathouse, Oxford",{"kind":"crucero"}),
 ("sight","Excursión a Blenheim Palace",["cultural","foto"],"El palacio barroco donde nació Churchill, con sus jardines, a media hora en bus. Confirma fechas y entrada en su web.","Blenheim Palace","Blenheim Palace, Woodstock",{}),
 ("copas","Turf Tavern",["fiesta","gastro"],"El pub escondido entre callejones bajo las murallas, con patios y siglos de historia.","Turf Tavern Oxford","Turf Tavern, Oxford",{}),
]
C["york"] = [
 ("sight","Catedral de York",["cultural","foto"],"York Minster, la gran catedral gótica, con la vidriera del Este y la torre central (desde 8 años). El domingo, horario corto y entrada con reserva.","York Minster","York Minster",{"kind":"iglesia"}),
 ("sight","The Shambles",["foto","compras"],"La calle medieval de casas de entramado que casi se tocan por arriba.","The Shambles York","The Shambles, York",{"kind":"barrio"}),
 ("sight","Murallas de York",["foto","aventura"],"El paseo por lo alto de las murallas medievales, unos 3 km de puerta a puerta (bar).","York city walls","Bootham Bar, York",{"kind":"monumento"}),
 ("sight","Jorvik Viking Centre",["cultural","aventura"],"La York vikinga reconstruida en el sitio de la excavación, con un recorrido en vagoneta. Entrada solo con reserva; última entrada a las 16:30 (en invierno, a las 15:30).","Jorvik Viking Centre","Jorvik Viking Centre, York",{"kind":"museo"}),
 ("sight","National Railway Museum",["cultural","aventura"],"El museo del ferrocarril, con locomotoras de vapor, trenes reales y un Shinkansen. Gratis; confirma los días de apertura en su web.","National Railway Museum York","National Railway Museum, York",{"kind":"museo"}),
 ("sight","Clifford's Tower",["foto","cultural"],"La torre del castillo normando sobre su montículo, con vistas de la ciudad desde arriba.","Clifford's Tower York","Clifford's Tower, York",{"kind":"monumento"}),
 ("sight","York Castle Museum",["cultural"],"El museo de la vida cotidiana, con una calle victoriana entera reconstruida y la antigua cárcel.","York Castle Museum Kirkgate","York Castle Museum",{"kind":"museo"}),
 ("sight","Museum Gardens y abadía de St Mary",["relax","foto"],"Los jardines junto al río con las ruinas de la abadía benedictina de St Mary.","St Mary's Abbey York","St Mary's Abbey, York",{"kind":"parque"}),
 ("sight","Excursión a Whitby",["foto","aventura"],"El puerto pesquero con las ruinas de la abadía sobre el acantilado que inspiraron Drácula, a unas dos horas en bus.","Whitby Abbey","Whitby Abbey",{}),
 ("desayuno","Bettys (York)",["gastro","romantico"],"El salón de té de 1936 en St Helen's Square: desayuno inglés, té y pasteles. Suele haber cola.","Bettys York tea room","Bettys, St Helen's Square, York",{}),
]

CENTER = {"bath": (51.3811, -2.3590), "oxford": (51.7520, -1.2577), "york": (53.9590, -1.0815)}
TITLE = "Bath, Oxford y York"
PATCHES = []
EXTRA_JS = r'''Object.assign(KEYCC,{bath:"GB",oxford:"GB",york:"GB"});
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
HOURS.unshift([/^termas romanas de bath$/i,"09:30","17:00","17:00"],[/^abad[ií]a de bath$/i,"10:00","17:30","17:30"],[/^thermae bath spa$/i,"09:00","21:30","21:30"],[/^holburne museum$/i,"10:00","17:00","17:00"],[/^no\. 1 royal crescent$/i,"10:00","17:30","17:30"],[/^museo ashmolean$/i,"10:00","17:00","17:00"],[/^pitt rivers museum$/i,"10:00","17:00","17:00"]);
SEASON.push([/^mercado de navidad de bath$/i,[11,12],"de finales de noviembre a mediados de diciembre"],[/^paseo en batea por el cherwell$/i,[5,6,7,8,9],"de mayo a septiembre"]);
BOOK.push([/^termas romanas de bath$/i,"unos días","Con entrada reservada entras a tu hora y evitas la cola."],[/^thermae bath spa$/i,"unos días","Los fines de semana se llena."],[/excursi[oó]n a stonehenge/i,"unos días","Online es más barata; en verano, reserva sí o sí."],[/^christ church \(oxford\)$/i,"la semana antes","Las entradas salen los viernes para la semana siguiente."],[/^biblioteca bodleiana$/i,"unos días","Las visitas guiadas por dentro tienen plazas limitadas."],[/^jorvik viking centre$/i,"unos días","Solo con entrada reservada."]);
DURX.push([/excursi[oó]n a stonehenge/i,300],[/excursi[oó]n a blenheim/i,360],[/excursi[oó]n a whitby/i,540],[/^thermae bath spa$/i,150],[/^paseo en batea por el cherwell$/i,90],[/^murallas de york$/i,120]);
Object.assign(INFO_MAS.best,{bath:["May – Sep","16° – 22°"],oxford:["May – Sep","16° – 22°"],york:["May – Sep","15° – 21°"]});
Object.assign(INFO_MAS.cur,{bath:"Libra esterlina (£)",oxford:"Libra esterlina (£)",york:"Libra esterlina (£)"});
Object.assign(GUIDE_REV,{bath:"nov. 2026",oxford:"nov. 2026",york:"nov. 2026"});
'''
