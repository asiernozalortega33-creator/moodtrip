# Lote 42: Pula, Bled y Český Krumlov (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["pula"] = [
 ("sight","Anfiteatro de Pula",["cultural","foto"],"La Arena, uno de los anfiteatros romanos mejor conservados, con su anillo exterior completo y las galerías subterráneas. En invierno, de 9 a 17 (la taquilla cierra una hora antes); en verano, más tarde.","Pula Arena amphitheatre","Pula Arena",{"kind":"ruinas"}),
 ("sight","Foro y Templo de Augusto",["cultural","foto"],"La plaza del foro romano, todavía la plaza mayor, con el templo de Augusto casi entero y el ayuntamiento.","Temple of Augustus Pula","Temple of Augustus, Pula",{"kind":"plaza"}),
 ("sight","Arco de los Sergios",["foto"],"El arco triunfal romano del siglo I a. C. que da paso a la calle peatonal del centro.","Arch of the Sergii Pula","Arch of the Sergii, Pula",{"kind":"monumento"}),
 ("sight","Castillo de Pula (Kaštel)",["foto","cultural"],"La fortaleza veneciana en estrella sobre la colina del centro, con el museo de historia de Istria y vistas del puerto.","Kastel Pula fortress","Kaštel, Pula",{"kind":"mirador"}),
 ("sight","Excursión al cabo Kamenjak",["relax","aventura","foto"],"El parque natural de la punta sur de Istria, con calas de roca, acantilados y agua transparente, a 20 minutos.","Kamenjak cape","Rt Kamenjak",{}),
 ("sight","Excursión al parque nacional de Brijuni",["relax","foto","cultural"],"Las islas de la residencia de Tito, con ruinas romanas y safari, en barco desde Fažana. Confirma horarios en su web.","Brijuni islands","Fažana",{}),
]
C["bled"] = [
 ("sight","Castillo de Bled",["foto","cultural"],"El castillo sobre el acantilado del lago, con museo, imprenta y vistas a la isla y los Alpes Julianos. Todos los días: de noviembre a marzo, de 8 a 18; el resto del año, hasta las 20.","Bled Castle","Bled Castle",{"kind":"palacio"}),
 ("sight","Isla de Bled en pletna",["romantico","foto"],"La barca de madera de remo hasta la isla de la iglesia de la Asunción, con 99 escalones y la campana de los deseos. Todos los días; de noviembre a marzo, de 10 a 15.","Bled Island pletna","Bled Island",{"kind":"crucero"}),
 ("sight","Paseo alrededor del lago de Bled",["relax","romantico"],"El camino llano de unos 6 kilómetros alrededor del lago, con la isla siempre a la vista.","Lake Bled path","Lake Bled",{"kind":"parque"}),
 ("sight","Garganta de Vintgar",["aventura","foto"],"Pasarelas de madera sobre el río Radovna entre paredes de roca y rápidos, a 4 km. Solo de abril a octubre; compra el pase online (las plazas son limitadas).","Vintgar Gorge","Vintgar Gorge",{"kind":"parque"}),
 ("sight","Mirador de Ojstrica",["foto","aventura"],"La subida corta y empinada por el bosque al mirador de la postal del lago con la isla y el castillo.","Ojstrica viewpoint Bled","Ojstrica, Bled",{"kind":"mirador"}),
 ("sight","Excursión al lago Bohinj",["relax","foto","aventura"],"El lago grande y salvaje del parque nacional del Triglav, con la cascada Savica, a media hora.","Lake Bohinj","Lake Bohinj",{}),
]
C["ceskykrumlov"] = [
 ("sight","Castillo de Český Krumlov",["cultural","foto"],"El segundo castillo más grande de Chequia, con patios pintados, el foso de los osos y el teatro barroco. Las salas, solo con visita guiada de abril a octubre, cerradas los lunes.","Cesky Krumlov Castle","Zámek Český Krumlov",{"kind":"palacio"}),
 ("sight","Torre del castillo de Český Krumlov",["foto"],"La torre pintada del castillo, con la mejor vista de la ciudad en el meandro del Moldava. En invierno, de martes a domingo de 9 a 15:30; entrada aparte.","Cesky Krumlov castle tower view","Zámecká věž, Český Krumlov",{"kind":"mirador"}),
 ("sight","Puente de Capa",["foto"],"El puente cubierto de tres pisos que une el castillo con los jardines sobre el barranco.","Plášťový most Cesky Krumlov","Plášťový most, Český Krumlov",{"kind":"puente"}),
 ("sight","Plaza Svornosti",["foto"],"La plaza mayor del casco antiguo, Patrimonio de la Humanidad, con la columna de la peste.","Náměstí Svornosti Cesky Krumlov","Náměstí Svornosti, Český Krumlov",{"kind":"plaza"}),
 ("sight","Iglesia de San Vito (Český Krumlov)",["cultural"],"La iglesia gótica de torre afilada que domina el casco antiguo junto al castillo.","St Vitus Church Cesky Krumlov","Kostel svatého Víta, Český Krumlov",{"kind":"iglesia"}),
 ("sight","Egon Schiele Art Centrum",["cultural"],"El centro de arte dedicado al pintor, que vivió aquí, en una antigua fábrica de cerveza. Confirma el horario.","Egon Schiele Art Centrum","Egon Schiele Art Centrum, Český Krumlov",{"kind":"museo"}),
 ("atardecer","Jardín del Seminario",["romantico","foto"],"El jardín en la ladera frente al castillo, con la vista de los tejados rojos y la torre.","Seminární zahrada Cesky Krumlov view","Seminární zahrada, Český Krumlov",{"kind":"mirador"}),
]

# Mesa y noche (dic. 2026). Fuentes: Time Out Croatia (Konoba Istriana, Konoba Boccaporta), Culture Trip, Falstaff,
# Wanderlog (dic. 2025), Swiss Magazine «My Pula»; bled.si «Where to eat in Bled», Fodor's, En Primeur Club (Michelin
# 2026: 1906, Julijana, Old Cellar), In Your Pocket Bled; In Your Pocket y Wanderlog (jun. 2025) en Český Krumlov.
# Fuera: Café Belvedere (Bled), que Wanderlog da «temporalmente cerrado».
C["pula"] += [
 ("comida","Bistro Alighieri",["gastro"],"Bistró en el corazón de la ciudad vieja, a unos pasos del anfiteatro.","Bistro Alighieri Pula","Bistro Alighieri, Pula",{}),
 ("comida","Konoba Istriana (Pula)",["gastro"],"Taberna de cocina istriana: fuži con trufa, pescado a la parrilla y aceite de la zona.","Konoba Istriana Pula","Konoba Istriana, Pula",{}),
 ("cena","Farabuto",["gastro","romantico"],"Pescado y cocina de mercado lejos del centro, en el barrio de Veruda; la gente de Pula lo pone el primero. Reserva.","Farabuto Pula","Farabuto, Pula",{"lux":True}),
 ("cena","Konoba Boccaporta",["gastro"],"Konoba tradicional al sureste del centro, llena de gente de aquí; merece el taxi.","Konoba Boccaporta Pula","Boccaporta, Pula",{}),
 ("cena","Trattoria Vodnjanka",["gastro"],"Trattoria pequeña y sin pretensiones de cocina istriana casera.","Vodnjanka Pula","Vodnjanka, Pula",{}),
 ("copas","Old City Bar (Pula)",["fiesta"],"Bar del centro con mucha variedad de bebidas y fútbol sin sonido en la tele.","Old City Bar Pula","Old City Bar, Pula",{}),
]
C["bled"] += [
 ("desayuno","Kavarna Park (Bled)",["gastro","relax"],"El café del paseo del lago donde nació la kremšnita, la tarta de crema de Bled, en 1953.","Kavarna Park Bled kremsnita","Park, Cesta svobode, Bled",{}),
 ("comida","Market by the Lake",["gastro","relax"],"Bocadillos, ensaladas y tartas junto al lago, para comer sin complicarse.","Market by the Lake Bled","Market by the Lake, Bled",{}),
 ("comida","Old Cellar Bled",["gastro"],"Cocina eslovena en un sótano de piedra; recomendado por la Guía Michelin 2026.","Old Cellar Bled","Old Cellar, Bled",{}),
 ("cena","Restavracija 1906",["gastro","romantico"],"Menú degustación con producto de Gorenjska y vistas al lago; recomendado por la Guía Michelin 2026. Reserva.","Restavracija 1906 Bled","Restavracija 1906, Bled",{"lux":True}),
 ("cena","Julijana (Grand Hotel Toplice)",["gastro","romantico"],"El restaurante del Grand Hotel Toplice, de alta cocina eslovena; recomendado por la Guía Michelin 2026. Reserva.","Grand Hotel Toplice Bled","Grand Hotel Toplice, Bled",{"lux":True}),
]
C["ceskykrumlov"] += [
 ("comida","Hospoda Na Louži",["gastro"],"La taberna checa de siempre, con paredes de madera llenas de trastos: trucha y tortitas de patata. Llena a mediodía.","Hospoda Na Louzi Cesky Krumlov","Hospoda Na Louži, Český Krumlov",{}),
 ("cena","Papa's Living Restaurant",["gastro"],"Cocina internacional en la orilla del Moldava, de los mejor valorados del pueblo. Reserva para cenar.","Papas Living Restaurant Cesky Krumlov","Papa's Living Restaurant, Český Krumlov",{}),
 ("cena","Restaurace Švejk (Český Krumlov)",["gastro","fiesta"],"Cocina checa contundente (codillo, goulash) y cerveza de barril; tiene zona de pub.","Svejk restaurant Cesky Krumlov","Restaurace Švejk, Český Krumlov",{}),
 ("copas","Apotheka (Český Krumlov)",["fiesta","romantico"],"Bar de cócteles en una antigua botica del casco histórico, para la copa después de cenar.","Apotheka bar Cesky Krumlov","Apotheka, Český Krumlov",{}),
 ("desayuno","Ideál Coffee Roastery",["gastro"],"Tostador de café de especialidad en el casco antiguo, para el primer café.","Ideal coffee Cesky Krumlov","Ideál, Český Krumlov",{}),
]

CENTER = {"pula": (44.8666, 13.8496), "bled": (46.3683, 14.1146), "ceskykrumlov": (48.8109, 14.3152)}
TITLE = "Pula, Bled y Český Krumlov"
PATCHES = []
EXTRA_JS = r'''Object.assign(KEYCC,{pula:"HR",bled:"SI",ceskykrumlov:"CZ"});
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
'''
