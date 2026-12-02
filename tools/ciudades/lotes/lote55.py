# Lote 55: Vaduz y Minsk (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["vaduz"] = [
 ("sight","Kunstmuseum Liechtenstein",["cultural"],"El cubo negro de arte moderno y contemporáneo, con la Hilti Art Foundation al lado. Cerrado los lunes; de martes a domingo, de 10 a 17.","Kunstmuseum Liechtenstein","Kunstmuseum Liechtenstein, Vaduz",{"kind":"museo"}),
 ("sight","Museo Nacional de Liechtenstein",["cultural"],"La historia del principado, de la Edad de Piedra a hoy. Cerrado los lunes; de 10 a 17 (los miércoles, hasta las 20).","Liechtensteinisches Landesmuseum","Liechtensteinisches Landesmuseum, Vaduz",{"kind":"museo"}),
 ("sight","Museo Postal de Liechtenstein",["cultural"],"Los famosos sellos del principado, en una sala del centro. Todos los días de 10 a 17; gratis.","Postmuseum Vaduz","Postmuseum, Vaduz",{"kind":"museo"}),
 ("sight","Städtle de Vaduz",["compras","foto"],"La calle peatonal del centro, con el ayuntamiento, el parlamento y esculturas al aire libre.","Städtle Vaduz","Städtle, Vaduz",{"kind":"barrio"}),
 ("sight","Catedral de San Florín",["cultural"],"La catedral neogótica de piedra del principado, junto al Städtle.","Kathedrale St. Florin Vaduz","Kathedrale St. Florin, Vaduz",{"kind":"iglesia"}),
 ("sight","Castillo de Vaduz",["foto"],"La residencia del príncipe en la ladera sobre la ciudad; no se visita por dentro, pero se sube andando a verlo y a la vista del valle del Rin.","Vaduz Castle","Schloss Vaduz",{"kind":"mirador"}),
]
C["minsk"] = [
 ("sight","Ciudad Alta de Minsk",["foto","cultural"],"El pequeño casco antiguo reconstruido sobre el río Svisloch, con el ayuntamiento y la iglesia del Espíritu Santo.","Upper Town Minsk","Upper Town, Minsk",{"kind":"barrio"}),
 ("sight","Avenida de la Independencia",["foto"],"La gran avenida de arquitectura estalinista, de la plaza de la Independencia a la de la Victoria.","Independence Avenue Minsk","Independence Avenue, Minsk",{"kind":"barrio"}),
 ("sight","Catedral del Espíritu Santo (Minsk)",["cultural"],"La catedral ortodoxa blanca de dos torres sobre la colina de la Ciudad Alta.","Holy Spirit Cathedral Minsk","Holy Spirit Cathedral, Minsk",{"kind":"iglesia"}),
 ("sight","Isla de las Lágrimas",["cultural","foto"],"El memorial a los soldados muertos en Afganistán, en un islote del río junto al barrio de Trinidad.","Island of Tears Minsk","Island of Tears, Minsk",{"kind":"monumento"}),
 ("sight","Biblioteca Nacional de Bielorrusia",["foto"],"El edificio en forma de rombo de cristal, iluminado de colores por la noche, con mirador arriba (confirma el horario).","National Library of Belarus","National Library of Belarus, Minsk",{"kind":"monumento"}),
 ("sight","Museo de la Gran Guerra Patria",["cultural"],"El gran museo de la Segunda Guerra Mundial en Bielorrusia, junto al parque de la Victoria. Confirma el horario.","Belarusian Great Patriotic War Museum","Belarusian State Museum of the History of the Great Patriotic War",{"kind":"museo"}),
 ("sight","Excursión a los castillos de Mir y Nesvizh",["cultural","foto"],"Los dos castillos Patrimonio de la Humanidad de los Radziwiłł, a hora y media y dos horas, en excursión organizada o coche.","Mir Castle","Mir Castle",{}),
]

# Mesa y noche (dic. 2026). Fuentes: Trafalgar «Vaduz restaurants for lunch» (act. mar. 2025), tourismus.li,
# Fodor's, Lonely Planet, Wanderlog (Vaduz); belarus.by «Culinary tourism», Lonely Planet, Nasha Niva (2025),
# Tripbase (Minsk).
C["vaduz"] += [
 ("desayuno","Café Amann",["gastro"],"Café y panadería familiar (Bäckerei Amann), institución local y de lo más barato para comer: menú del día a mediodía.","Cafe Amann Vaduz","Café Amann, Vaduz",{}),
 ("comida","44 Café im Hof",["gastro","relax"],"Café en el centro, enfrente del Museo Nacional.","44 Cafe im Hof Vaduz","Café im Hof, Vaduz",{}),
 ("comida","Brasserie Burg",["gastro"],"Brasserie cómoda y de buena relación calidad-precio en el centro.","Brasserie Burg Vaduz","Brasserie Burg, Vaduz",{}),
 ("cena","Gasthof Au",["gastro"],"De los restaurantes más antiguos de Vaduz, con cocina tradicional.","Gasthof Au Vaduz","Gasthof Au, Vaduz",{}),
 ("cena","Restaurant Torkel",["gastro","romantico"],"Estrella Michelin en la bodega del viñedo del príncipe (Herawingert). Reserva.","Torkel Vaduz","Torkel, Vaduz",{"lux":True}),
]
C["minsk"] += [
 ("comida","Bulbashy",["gastro"],"Draniki (tortitas de patata) de los que tienen fama en Minsk, con cerveza ahumada de su propia fábrica.","Bulbashy Minsk","Bulbashy, Minsk",{}),
 ("comida","Vasilki (Minsk)",["gastro"],"Cadena de cocina bielorrusa buena y barata.","Vasilki Minsk","Vasilki, Minsk",{}),
 ("cena","Kamyanitsa",["gastro"],"Cocina bielorrusa tradicional, de los que nombra la web oficial de turismo.","Kamyanitsa Minsk","Kamyanitsa, Minsk",{}),
 ("cena","Grunwald (Minsk)",["gastro"],"Restaurante de cocina bielorrusa, de los recomendados por el turismo oficial.","Grunwald Minsk","Grunwald, Minsk",{}),
 ("copas","Calle Zybitskaya",["fiesta"],"La calle de bares y cafés de la noche de Minsk, junto a la Ciudad Alta.","Zybitskaya street Minsk","Zybitskaya Street, Minsk",{}),
]

CENTER = {"vaduz": (47.1410, 9.5215), "minsk": (53.9006, 27.5590)}
TITLE = "Vaduz y Minsk"
PATCHES = []
EXTRA_JS = r'''Object.assign(LOCALES,{LI:{...LOCALES.CH,n:"Liechtenstein"},BY:{...LOCALES.PL,n:"Bielorrusia",tz:3,dst:0}});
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
HOURS.unshift([/^kunstmuseum liechtenstein$/i,"10:00","17:00","17:00"],[/^museo nacional de liechtenstein$/i,"10:00","17:00","17:00"],[/^museo postal de liechtenstein$/i,"10:00","17:00","17:00"]);
DURX.push([/excursi[oó]n a los castillos de mir/i,600]);
Object.assign(INFO_MAS.country,{"Liechtenstein":["Alemán","Tipo C y J · 230V"],"Bielorrusia":["Bielorruso y ruso","Tipo C y F · 230V"]});
Object.assign(INFO_MAS.best,{vaduz:["May – Sep","19° – 24°"],minsk:["May – Sep","18° – 23°"]});
Object.assign(INFO_MAS.cur,{vaduz:"Franco suizo (CHF)",minsk:"Rublo bielorruso (Br)"});
Object.assign(GUIDE_REV,{vaduz:"nov. 2026",minsk:"nov. 2026"});
'''
