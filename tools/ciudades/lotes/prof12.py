# Profundidad 12 (dic. 2026): huecos de mesa en Dresde, Como, Mánchester, Glasgow y Las Palmas (hoja de ruta, etapa 2).
# Eran las guías con más paradas «come por la zona de…» en tests/huecos.js (Dresde 86 %, Como 73 %, Mánchester y
# Glasgow 68 %, Las Palmas 65 %).
# Fuentes: guía de restaurantes de dresden.de, Hotels.com y OpenTable (Pulverturm en An der Frauenkirche 12; Coselpalais,
# gran café barroco junto a la iglesia; Dresden 1900 en An der Frauenkirche 20; los bares de la Münzgasse, con
# Platzhirsch am Schlosseck y Ontario).
# Frommer's, Lonely Planet y The Tour Guy (Como: Da Pietro en la plaza del Duomo; Lo Storico; Antica Trattoria del
# Risorgimento; La Tana dei Pescatori; I Tigli in Theoria en Via Cesare Cantù).
# SquareMeal, The Good Food Guide y Culture Trip (Mánchester: Mackie Mayor, antiguo mercado de carne; Erst; Bundobust;
# Dishoom; Schofield's).
# The Scotsman, The List, Hardens (2025) (Glasgow: Hazel y Ralph and Finn's junto a George Square; Babbity Bowster;
# Café Gandolfi; Singl-end; Sebb's).
# Barceló, Fodor's, Foursquare y la Guía Michelin (ene. 2024) (Las Palmas: Mercado de Vegueta; La Champiñonería en
# Mendizábal; Guirlache en la calle Triana 68; Summum en Alfredo L. Jones 40).
C = {}
C["dresde"] = [
 ("cena","Pulverturm",["gastro","cultural"],"Cocina sajona en la antigua torre de la pólvora, en la plaza de la Frauenkirche.","Pulverturm Dresden","An der Frauenkirche 12, Dresden",{}),
 ("desayuno","Coselpalais",["gastro","romantico"],"Gran café en un palacio barroco junto a la Frauenkirche: buen café y tartas.","Coselpalais Dresden","Coselpalais, Dresden",{}),
 ("comida","Dresden 1900",["gastro","cultural"],"Restaurante-museo con cocina sajona de antes y alemana de ahora.","Dresden 1900 restaurant","An der Frauenkirche 20, Dresden",{}),
 ("copas","Platzhirsch am Schlosseck",["fiesta"],"En la Münzgasse, la calle de bares entre la Frauenkirche y la Terraza de Brühl.","Platzhirsch Dresden Munzgasse","Platzhirsch, Münzgasse, Dresden",{}),
 ("copas","Ontario (Dresde)",["fiesta"],"Vinos australianos, cócteles y música en directo cada día en la milla de bares.","Ontario Dresden","Ontario, An der Frauenkirche, Dresden",{}),
]
C["como"] = [
 ("comida","Da Pietro (Como)",["gastro"],"En la plaza del Duomo: pasta o pizza a mediodía, con amabilidad y la catedral delante (se paga la vista).","Da Pietro Como","Da Pietro, Piazza Duomo, Como",{}),
 ("cena","Lo Storico",["gastro","romantico"],"Restaurante de siempre en un edificio medieval, a cinco minutos del Duomo.","Lo Storico Como","Lo Storico, Como",{}),
 ("comida","Antica Trattoria del Risorgimento",["gastro"],"En una calle de diario detrás del Duomo: carne de la zona y producto del lago.","Antica Trattoria Risorgimento Como","Trattoria del Risorgimento, Como",{}),
 ("cena","La Tana dei Pescatori",["gastro","romantico"],"Pescado en el paseo del lago, cerca del Duomo.","La Tana dei Pescatori Como","La Tana dei Pescatori, Como",{}),
 ("desayuno","I Tigli in Theoria",["gastro"],"Pastelería de Via Cesare Cantù con fama por sus dulces y su chocolate caliente.","I Tigli in Theoria Como","I Tigli in Theoria, Como",{}),
]
C["manchester"] = [
 ("comida","Mackie Mayor",["gastro","cultural"],"Mercado gastronómico en el antiguo mercado de carne (edificio protegido) del Northern Quarter.","Mackie Mayor Manchester","Mackie Mayor, Manchester",{"kind":"mercado"}),
 ("cena","Erst",["gastro","romantico"],"Restaurante del Northern Quarter, de los favoritos para una cita.","Erst Manchester","Erst, Manchester",{}),
 ("comida","Bundobust (Mánchester)",["gastro"],"Comida callejera india vegetariana y cerveza artesana, barato.","Bundobust Manchester","Bundobust, Manchester",{}),
 ("desayuno","Dishoom (Mánchester)",["gastro"],"El café de Bombay para desayunar el bacon naan.","Dishoom Manchester","Dishoom, Manchester",{}),
 ("copas","Schofield's Bar",["fiesta"],"Bar de cócteles clásico de los hermanos Schofield, de lo mejor del Reino Unido.","Schofields Bar Manchester","Schofield's Bar, Manchester",{}),
]
C["glasgow"] = [
 ("cena","Hazel (Glasgow)",["gastro","romantico"],"Junto a George Square: producto de temporada y sostenible.","Hazel Glasgow","Hazel, Glasgow",{}),
 ("cena","Ralph & Finn's",["gastro"],"Junto a George Square: cocina contundente con producto escocés.","Ralph and Finns Glasgow","Ralph & Finn's, Glasgow",{}),
 ("comida","Babbity Bowster",["gastro","cultural"],"Antigua casa de comerciante en Merchant City: cocina escocesa y un bar animado.","Babbity Bowster Glasgow","Babbity Bowster, Glasgow",{}),
 ("desayuno","Café Gandolfi",["gastro","cultural"],"Brasserie nostálgica de Merchant City, la primera de Glasgow con máquina de capuchinos.","Cafe Gandolfi Glasgow","Café Gandolfi, Glasgow",{}),
 ("desayuno","Singl-end",["gastro"],"El favorito de Glasgow para desayunar o hacer un brunch, con tartas.","Singl-end Glasgow","Singl-end, Glasgow",{}),
 ("copas","Sebb's",["fiesta","gastro"],"Bajo Green Gates: cócteles excelentes y platos pequeños.","Sebbs Glasgow","Sebb's, Glasgow",{}),
]
C["laspalmas"] = [
 ("comida","Mercado de Vegueta",["gastro","cultural"],"El mercado del barrio antiguo; a su alrededor, los bares de tapas que compran en él.","Mercado de Vegueta Las Palmas","Mercado de Vegueta, Las Palmas de Gran Canaria",{"kind":"mercado"}),
 ("cena","La Champiñonería",["gastro"],"En la calle Mendizábal de Vegueta, la de las terrazas.","La Champinoneria Las Palmas","La Champiñonería, Calle Mendizábal, Las Palmas de Gran Canaria",{}),
 ("desayuno","Guirlache",["gastro"],"Tartas, helados y chocolates en la calle Triana.","Guirlache Triana Las Palmas","Calle Triana 68, Las Palmas de Gran Canaria",{}),
 ("cena","Summum",["gastro","romantico"],"Cocina canaria puesta al día.","Summum Las Palmas","Calle Alfredo L. Jones 40, Las Palmas de Gran Canaria",{}),
]
ADD = ["dresde", "como", "manchester", "glasgow", "laspalmas"]
CENTER = {"dresde": (51.0504, 13.7373), "como": (45.8081, 9.0852), "manchester": (53.4808, -2.2426), "glasgow": (55.8642, -4.2518), "laspalmas": (28.1235, -15.4363)}
TITLE = "huecos de mesa en Dresde, Como, Mánchester, Glasgow y Las Palmas"
PATCHES = []
EXTRA_JS = r''''''
