# Profundidad 16 (dic. 2026): huecos de mesa en Londres, Edimburgo, Bruselas, Berlín y París (hoja de ruta, etapa 2).
# Zonas que señaló tests/huecos.js: Tower Bridge (desayuno); Dean Village; el Atomium; la Puerta de Brandeburgo;
# Notre-Dame (desayuno).
# Fuentes: watchhouse.com (WatchHouse Tower Bridge en 37 Shad Thames, de 7:00 a 18:00 entre semana y desde las 7:30
# el fin de semana; no acepta efectivo), OpenTable (Crol & Co en Bermondsey Street).
# edinburgh.org y Everything Edinburgh (Dean Village Coffee House; Cafe Modern One con terraza; Artisan Roast y
# The Pantry en Stockbridge).
# atomium.be (restaurante panorámico, desayuno de 10:00 a 11:30), Culture Trip (Le Frascati en Laeken).
# visitberlin.de y kempinski.com (Café Einstein Unter den Linden; Adlon To Go, con vista a la Puerta de Brandeburgo).
# France Hotel Guide y Afar (Le Saint-Régis, esquina de la rue Jean du Bellay en la isla de San Luis, abre temprano;
# Café Flore en l'Île, 42 quai d'Orléans).
C = {}
C["londres"] = [
 ("desayuno","WatchHouse Tower Bridge",["gastro"],"A dos minutos del Tower Bridge, en Shad Thames; de 7:00 (7:30 el fin de semana) a 18:00. No acepta efectivo.","WatchHouse Tower Bridge","37 Shad Thames, London",{}),
 ("desayuno","Crol & Co",["gastro"],"Todo el día en Bermondsey Street: desayunos y brunch el fin de semana.","Crol and Co Bermondsey","Crol & Co, Bermondsey Street, London",{}),
]
C["edimburgo"] = [
 ("desayuno","Dean Village Coffee House",["gastro","relax"],"Desayuno, comida y tartas junto a Dean Village.","Dean Village Coffee House","Dean Village Coffee House, Edinburgh",{}),
 ("comida","Cafe Modern One",["gastro","cultural"],"La cafetería de la Galería Nacional de Arte Moderno, con terraza en el jardín.","Cafe Modern One Edinburgh","Cafe Modern One, Edinburgh",{}),
 ("desayuno","Artisan Roast (Stockbridge)",["gastro"],"Tostador de café en Stockbridge.","Artisan Roast Stockbridge","Artisan Roast, Stockbridge, Edinburgh",{}),
 ("comida","The Pantry (Stockbridge)",["gastro"],"Café moderno de Stockbridge: desayuno, brunch y comida sencillos.","The Pantry Stockbridge Edinburgh","The Pantry, Stockbridge, Edinburgh",{}),
]
C["bruselas"] = [
 ("comida","Restaurante panorámico del Atomium",["gastro","foto"],"Arriba del Atomium, cocina belga de temporada; desayuno de 10:00 a 11:30.","Atomium restaurant","Atomium, Bruxelles",{}),
 ("comida","Le Frascati (Laeken)",["gastro"],"Pizza, pasta y un gran bufé a mediodía en Laeken.","Le Frascati Laeken","Le Frascati, Laeken, Bruxelles",{}),
]
C["berlin"] = [
 ("desayuno","Café Einstein Unter den Linden",["gastro","cultural"],"Café vienés en Unter den Linden, donde se ve desayunar a políticos y periodistas.","Cafe Einstein Unter den Linden","Café Einstein, Unter den Linden, Berlin",{}),
 ("desayuno","Adlon To Go",["gastro"],"Café y bollería del hotel Adlon con la Puerta de Brandeburgo delante.","Adlon To Go Berlin","Hotel Adlon, Unter den Linden 77, Berlin",{}),
]
C["paris"] = [
 ("desayuno","Le Saint-Régis",["gastro","romantico"],"Café de la isla de San Luis, junto al puente que viene de Notre-Dame; abre temprano y cierra tarde.","Le Saint Regis Ile Saint Louis","Le Saint-Régis, Île Saint-Louis, Paris",{}),
 ("desayuno","Café Flore en l'Île",["gastro","romantico"],"Terraza en el quai d'Orléans con la cabecera de Notre-Dame delante; se paga la vista.","Cafe Flore en l'Ile Paris","42 Quai d'Orléans, Paris",{}),
]
ADD = ["londres", "edimburgo", "bruselas", "berlin", "paris"]
CENTER = {"londres": (51.5074, -0.1278), "edimburgo": (55.9533, -3.1883), "bruselas": (50.8467, 4.3525), "berlin": (52.5200, 13.4050), "paris": (48.8566, 2.3522)}
TITLE = "huecos de mesa en Londres, Edimburgo, Bruselas, Berlín y París"
PATCHES = []
EXTRA_JS = r''''''
