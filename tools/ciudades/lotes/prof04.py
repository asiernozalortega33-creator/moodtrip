# Profundidad 04 (dic. 2026): Mostar, San Marino, Pafos, Lárnaca y Pula hacia su mínimo (hoja de ruta, etapa 2).
# Fuentes: In Your Pocket «Best bars in Mostar» y Culture Trip (Hemingway Bar, Wine & More, Café La Dolce Vita).
# castellidisanmarino.com, Wanderlog y MileHacker (San Marino: Caffè Titano, Ristorante Hotel Cesare, La Fratta con
# vistas al atardecer, Righi con estrella Michelin).
# Cyprus Mail (Bariz, «el café-bar más antiguo de Pafos»; Rum and Jam, nov. 2025), dom.com.cy (St Paul's Coffee
# Corner, Omikron Brunch).
# dom.com.cy «5 places for breakfast in Larnaca» (Lazaris Bakery Bar, Fort Cafe Bar), Culture Trip, TravelInsighter
# (Militzis desde 1984, Psarolimano), Foursquare (Alchemies en Ermou).
# Hostelworld, Visit Croatia y Time Out Croatia (Pula: Uliks con la estatua de Joyce, Cvajner en el Foro, P14,
# Zerostrasse: túneles de la Primera Guerra Mundial).
C = {}
C["mostar"] = [
 ("desayuno","Caffe Bar La Dolce Vita (Mostar)",["gastro"],"Para el primer café del día en el casco viejo.","La Dolce Vita Mostar","La Dolce Vita, Mostar",{}),
 ("copas","Hemingway Bar (Mostar)",["fiesta"],"Cócteles en el centro; de lo más recomendado de Mostar para tomar algo.","Hemingway Bar Mostar","Hemingway, Mostar",{}),
 ("copas","Wine & More (Mostar)",["gastro","romantico"],"Vinos de Herzegovina en una casa tradicional restaurada del casco viejo.","Wine and More Mostar","Wine & More, Mostar",{}),
]
C["sanmarino"] = [
 ("desayuno","Caffè Titano",["gastro"],"Café del centro, junto al hotel Titano, con bollería y bocadillos de huevo y terraza para ver pasar la gente.","Caffe Titano San Marino","Caffè Titano, San Marino",{}),
 ("comida","Ristorante Hotel Cesare",["gastro"],"La osteria más conocida de San Marino, donde comen también los de aquí.","Hotel Cesare San Marino ristorante","Hotel Cesare, Via Androne dei Bastioni, San Marino",{}),
 ("cena","La Fratta (San Marino)",["gastro","romantico"],"En el centro histórico, con vistas al interior y atardeceres sobre los Apeninos.","La Fratta San Marino","Salita alla Rocca 14, San Marino",{}),
 ("cena","Ristorante Righi",["gastro","romantico"],"El restaurante con estrella Michelin de la ciudad, en la plaza de la Libertad.","Ristorante Righi San Marino","Righi, San Marino",{"lux":True}),
]
C["pafos"] = [
 ("desayuno","St Paul's Coffee Corner",["gastro"],"Café de desayunos en la calle Nikodimou Milona, en la ciudad vieja.","St Pauls Coffee Corner Paphos","Nikodimou Milona, Paphos",{}),
 ("desayuno","Omikron Brunch",["gastro","relax"],"Desayunos y brunch, de los más populares de Pafos.","Omikron Brunch Paphos","Omikron, Paphos",{}),
 ("copas","Bariz (Pafos)",["fiesta","relax"],"El café-bar más antiguo de Pafos, en la ciudad vieja: café de día y cócteles de noche.","Bariz Paphos","Bariz, Paphos",{}),
 ("copas","Rum and Jam",["fiesta","gastro"],"Bar de cócteles con buena comida en la ciudad vieja renovada.","Rum and Jam Paphos","Rum and Jam, Paphos",{}),
]
C["larnaca"] = [
 ("desayuno","Lazaris Bakery Bar",["gastro"],"Pequeña panadería junto a la iglesia de San Lázaro, para la bollería del desayuno.","Lazaris Bakery Larnaca","Lazaris, Larnaca",{}),
 ("desayuno","Fort Cafe Bar",["gastro","relax"],"Detrás del fuerte, frente al mar: desayuno o brunch.","Fort Cafe Bar Larnaca","Fort Cafe, Larnaca",{}),
 ("comida","Militzis",["gastro"],"Taberna chipriota de siempre, en la ciudad desde 1984.","Militzis Larnaca","Militzis, Larnaca",{}),
 ("comida","Psarolimano (Lárnaca)",["gastro"],"Pescado fresco al final del paseo marítimo.","Psarolimano Larnaca","Psarolimano, Larnaca",{}),
 ("copas","Alchemies (Lárnaca)",["fiesta"],"Bar de cócteles en la calle Ermou.","Alchemies Larnaca","Alchemies, Ermou, Larnaca",{}),
]
C["pula"] = [
 ("desayuno","Caffe Bar Uliks",["gastro","cultural"],"Junto al arco de los Sergios, con la estatua de bronce de James Joyce, que vivió en Pula.","Caffe Uliks Pula Joyce","Uliks, Pula",{}),
 ("desayuno","Cvajner",["gastro","cultural"],"Café-galería en un antiguo banco del Foro, con terraza junto al ayuntamiento y el templo de Augusto.","Cvajner Pula","Cvajner, Pula",{}),
 ("copas","P14 (Pula)",["fiesta"],"Bar de barra en forma de serpiente, setas y un globo terráqueo iluminado.","P14 bar Pula","P14, Pula",{}),
 ("sight","Zerostrasse",["cultural","aventura"],"Los túneles de la Primera Guerra Mundial bajo el centro, que servían de refugio; hoy con exposiciones.","Zerostrasse Pula","Zerostrasse, Pula",{"kind":"museo"}),
]
ADD = ["mostar", "sanmarino", "pafos", "larnaca", "pula"]
CENTER = {"mostar": (43.3373, 17.8149), "sanmarino": (43.9366, 12.4463), "pafos": (34.7754, 32.4245), "larnaca": (34.9161, 33.6363), "pula": (44.8701, 13.8456)}
TITLE = "profundidad en Mostar, San Marino, Pafos, Lárnaca y Pula"
PATCHES = []
EXTRA_JS = r''''''
