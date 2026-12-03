# Profundidad 03 (dic. 2026): Lecce, Rodas, Rovaniemi y Ponta Delgada hacia su mínimo (hoja de ruta, etapa 2).
# Fuentes: Never Ending Voyage, Roam and Thrive, Culture Trip, Falstaff (Lecce: Osteria da Angiulino, Trattoria Le Zie,
# Osteria degli Spiriti, Primo, La Cucina y Enoteca de Mamma Elvira), cultura.gov.it (Castillo de Carlos V: de martes a
# sábado 10-20, cierra los lunes; patio gratis; visita guiada de unos 50 min), Nomads Travel Guide (Santa Chiara).
# Fodor's, Culture Trip y Holiday Hypermarket (Rodas: Marco Polo Mansion, To Marouli, Koukos, Nireas, Mozaik,
# L'Eternel), Lonely Planet, Discover Greece y Greek City Times (Acrópolis de Rodas en el monte Smith al atardecer, el
# foso de las murallas, la mezquita de Solimán, cerrada a la visita).
# visitrovaniemi.fi (Uitto Pub, Lapland Brewery), Frommer's y Lonely Planet (Korundi y Museo de Arte de Rovaniemi;
# centro de Alvar Aalto), Culture Trip.
# Amsterdam Foodie (2025), Sunhats & Chardonnay, Decanter, Fodor's (Ponta Delgada: Õtaka, Xurrex, O Calheta, Ta Gente,
# À Terra en el hotel Azor), PlanetWare y GPSmyCity (Forte de São Brás y Museo Militar; Museo Carlos Machado).
C = {}
C["lecce"] = [
 ("comida","Osteria da Angiulino",["gastro"],"Casa de comidas salentina sencilla, siempre llena y muy barata; de las más recomendadas de Lecce.","Osteria da Angiulino Lecce","Osteria da Angiulino, Lecce",{}),
 ("comida","Trattoria Le Zie",["gastro"],"Cocina salentina casera de toda la vida (cucina casareccia).","Trattoria Le Zie Lecce","Le Zie, Lecce",{}),
 ("cena","Osteria degli Spiriti",["gastro","romantico"],"Los clásicos de Salento y algún plato distinto, en un local más elegante.","Osteria degli Spiriti Lecce","Osteria degli Spiriti, Lecce",{}),
 ("cena","Primo (Lecce)",["gastro","romantico"],"El restaurante con estrella Michelin de Lecce.","Primo restaurant Lecce","Primo, Lecce",{"lux":True}),
 ("cena","La Cucina di Mamma Elvira",["gastro"],"El restaurante de la enoteca Mamma Elvira, para una cena salentina más contundente.","Cucina Mamma Elvira Lecce","La Cucina di Mamma Elvira, Lecce",{}),
 ("copas","Enoteca Mamma Elvira",["gastro","romantico"],"Vinoteca con vinos de Puglia por copas, de las favoritas de Lecce.","Enoteca Mamma Elvira Lecce","Mamma Elvira, Lecce",{}),
 ("sight","Castillo de Carlos V (Lecce)",["cultural"],"La fortaleza del siglo XVI en restauración: patio gratis y salas con visita guiada de unos 50 minutos. Cierra los lunes.","Castello Carlo V Lecce","Castello Carlo V, Lecce",{"kind":"palacio"}),
 ("sight","Iglesia de Santa Chiara (Lecce)",["cultural"],"Iglesia del siglo XV rehecha en barroco entre 1687 y 1691, con techos de papel maché del XVIII.","Chiesa Santa Chiara Lecce","Chiesa di Santa Chiara, Lecce",{"kind":"iglesia"}),
]
C["rodas"] = [
 ("comida","To Marouli",["gastro"],"Taberna escondida detrás de la mezquita de Solimán, con platos del día y precios contenidos.","To Marouli Rhodes","To Marouli, Rhodes",{}),
 ("comida","Koukos (Rodas)",["gastro","foto"],"Taberna con azotea sobre las murallas medievales.","Koukos Rhodes","Koukos, Rhodes",{}),
 ("cena","Marco Polo Mansion",["gastro","romantico"],"Cocina griega creativa en una mansión otomana del casco viejo; reserva mesa en la terraza.","Marco Polo Mansion Rhodes","Marco Polo Mansion, Rhodes",{"lux":True}),
 ("cena","Nireas (Rodas)",["gastro"],"Pescado fresco en la ciudad vieja, en Sofokleous.","Nireas Rhodes fish","Nireas, Sofokleous, Rhodes",{}),
 ("copas","Mozaik (Rodas)",["fiesta"],"Cócteles en la plaza Arionos, de los bares de referencia de la ciudad vieja.","Mozaik Rhodes cocktail","Mozaik, Rhodes",{}),
 ("copas","L'Eternel (Rodas)",["romantico","gastro"],"Vinos y cócteles con aire francés, columpios y paredes encaladas.","LEternel Rhodes bar","L'Eternel, Rhodes",{}),
 ("atardecer","Acrópolis de Rodas (monte Smith)",["foto","cultural"],"Las ruinas del templo de Apolo Pitio y el estadio en el monte Smith, al oeste de la ciudad vieja: 30 minutos de subida o el bus 5, y la puesta de sol sobre el mar.","Acropolis of Rhodes Monte Smith","Acropolis of Rhodes, Rhodes",{"kind":"ruinas"}),
 ("sight","Mezquita de Solimán (Rodas)",["cultural","foto"],"La mezquita rosa de 1522 en lo alto de la calle Sokratous; cerrada a la visita, se ve por fuera.","Suleiman Mosque Rhodes","Suleymaniye Mosque, Rhodes",{"kind":"monumento"}),
 ("sight","Foso de las murallas de Rodas",["foto","relax"],"El paseo por el foso entre las murallas dobles de la ciudad vieja, entrando por la puerta d'Amboise.","Rhodes moat walls walk","D'Amboise Gate, Rhodes",{"kind":"monumento"}),
]
C["rovaniemi"] = [
 ("copas","Uitto Pub",["fiesta","gastro"],"Pub tranquilo con buenas cervezas, en el centro.","Uitto Pub Rovaniemi","Uitto Pub, Rovaniemi",{}),
 ("copas","Lapland Brewery",["gastro","fiesta"],"La cervecería artesana de Rovaniemi, con su pub de cerveza recién hecha.","Lapland Brewery Rovaniemi","Lapland Brewery, Rovaniemi",{}),
 ("sight","Korundi (Museo de Arte de Rovaniemi)",["cultural"],"Antiguo almacén de correos de ladrillo rojo con el museo de arte y la sala de la Orquesta de Cámara de Laponia.","Korundi Rovaniemi Art Museum","Korundi, Rovaniemi",{"kind":"museo"}),
 ("sight","Centro cultural de Alvar Aalto (Rovaniemi)",["cultural","foto"],"El conjunto de ayuntamiento, biblioteca y teatro Lappia que diseñó Alvar Aalto tras la reconstrucción de la ciudad.","Lappia Hall Rovaniemi Aalto","Lappia-talo, Rovaniemi",{"kind":"monumento"}),
]
C["pontadelgada"] = [
 ("comida","Xurrex",["gastro"],"Casa de siempre para el bistec a la azoriana con pimenta salgada, ajo y vino blanco.","Xurrex Ponta Delgada","Xurrex, Ponta Delgada",{}),
 ("comida","Petiscaria O Calheta",["gastro"],"Cocina azoriana moderna en raciones.","O Calheta Ponta Delgada","Calheta, Ponta Delgada",{}),
 ("cena","Õtaka",["gastro","romantico"],"Platos pequeños con una vuelta moderna a la cocina de las islas, buenos cócteles y postres caseros.","Otaka Ponta Delgada","Õtaka, Ponta Delgada",{}),
 ("copas","Ta Gente",["fiesta","gastro"],"De moda para tomar algo, tapear o los últimos cócteles; se llena.","Ta Gente Ponta Delgada","Ta Gente, Ponta Delgada",{}),
 ("atardecer","À Terra (azotea del hotel Azor)",["romantico","foto"],"El bar de la azotea del hotel Azor, frente al puerto, para un cóctel al caer la tarde.","Azor hotel rooftop Ponta Delgada","Azor Hotel, Ponta Delgada",{}),
 ("sight","Fuerte de São Brás",["cultural","foto"],"La fortaleza de 1552 al oeste del puerto, todavía de la Marina, con el Museo Militar de las Azores y paseo por las murallas.","Forte Sao Bras Ponta Delgada","Forte de São Brás, Ponta Delgada",{"kind":"monumento"}),
 ("sight","Museo Carlos Machado",["cultural"],"El museo más antiguo de las Azores (1876), en el convento de San Andrés: historia natural, etnografía y arte sacro.","Museu Carlos Machado","Museu Carlos Machado, Ponta Delgada",{"kind":"museo"}),
]
ADD = ["lecce", "rodas", "rovaniemi", "pontadelgada"]
CENTER = {"lecce": (40.3529, 18.1743), "rodas": (36.4441, 28.2253), "rovaniemi": (66.5039, 25.7294), "pontadelgada": (37.7412, -25.6684)}
TITLE = "profundidad en Lecce, Rodas, Rovaniemi y Ponta Delgada"
PATCHES = []
EXTRA_JS = r'''CLOSED.push([/^castillo de carlos v \(lecce\)$/i,1,"los lunes"]);
HOURS.unshift([/^castillo de carlos v \(lecce\)$/i,"10:00","20:00","20:00"]);'''
