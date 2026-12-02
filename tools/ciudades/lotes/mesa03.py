# Mesa y noche 03 (dic. 2026): Amberes, Luxemburgo y Mónaco.
# Fuentes: Olive Magazine «Weekend guide to Antwerp», The Infatuation, Culture Trip, Fodor's, Spotted by Locals
# (Amberes); Spotted by Locals (may. 2025), Wanderlog, Fodor's (Luxemburgo); Monaco Life (feb. 2025), Monaco
# Tribune (sep. 2025), World Travel Guide, Wanderlog (Mónaco). Fuera Titulus y Bardeau (cerrados según Wanderlog).
C = {}
C["amberes"] = [
 ("desayuno","Felixpakhuis",["gastro","foto"],"Desayunos y brunch en un enorme almacén portuario antiguo del Eilandje (el edificio del archivo municipal).","Felixpakhuis Antwerp","Felixpakhuis, Antwerpen",{}),
 ("desayuno","Mampoko",["gastro"],"Sitio de desayunos muy bien valorado en el barrio de Zuid.","Mampoko Antwerp","Mampoko, Antwerpen",{}),
 ("comida","Café de Kat",["gastro"],"Café belga de los de siempre, recomendado por Olive Magazine.","Cafe de Kat Antwerp","De Kat, Antwerpen",{}),
 ("cena","'t Fornuis",["gastro","romantico"],"Para darse un capricho cerca del Eilandje; reserva imprescindible.","t Fornuis Antwerp","'t Fornuis, Antwerpen",{"lux":True}),
 ("comida","Het Bos",["gastro","fiesta"],"Casa cultural del Eilandje: café con terraza al sol, brunch el domingo y baile por la noche.","Het Bos Antwerp","Het Bos, Antwerpen",{}),
 ("copas","Bar Burbure",["fiesta"],"Bar de cócteles con carta propia en un local cuidado.","Bar Burbure Antwerp","Burbure, Antwerpen",{}),
]
C["luxemburgo"] = [
 ("desayuno","Gruppetto",["gastro"],"Café de ciclistas en la Rue Notre-Dame: el desayuno favorito de la gente del centro.","Gruppetto Luxembourg","Gruppetto, Luxembourg",{}),
 ("desayuno","Kaale Kaffi",["gastro","relax"],"Café acogedor de decoración antigua.","Kaale Kaffi Luxembourg","Kaale Kaffi, Luxembourg",{}),
 ("comida","Brasserie Bosso",["gastro"],"Cervecería con patio en el Grund, junto al río: cocina alemana y luxemburguesa.","Brasserie Bosso Grund","Bosso, Luxembourg",{}),
 ("cena","Mosconi",["gastro","romantico"],"Restaurante italiano de la Rue Munster, en el Grund.","Mosconi Luxembourg","Mosconi, Luxembourg",{"lux":True}),
 ("cena","Um Plateau",["gastro","romantico"],"Elegante y acogedor, con una de las terrazas más llenas de la ciudad, junto al Grund.","Um Plateau Luxembourg","Um Plateau, Luxembourg",{}),
 ("cena","El Barrio (Luxemburgo)",["gastro","fiesta"],"Tapas creativas y marisco fresco, en Kirchberg (a 10 minutos en tranvía, gratis como todo el transporte público).","El Barrio Luxembourg","El Barrio, Luxembourg",{}),
 ("copas","Café des Artistes (Luxemburgo)",["fiesta","romantico"],"Bar en la cuesta del Grund (Montée du Grund).","Cafe des Artistes Grund","Café des Artistes, Luxembourg",{}),
 ("copas","Konrad Café & Bar",["fiesta"],"Café de día y bar de cócteles de noche en el centro.","Konrad Cafe Luxembourg","Konrad, Luxembourg",{}),
]
C["monaco"] = [
 ("comida","Casa del Caffè",["gastro"],"Un clásico de Mónaco: cocina italiana buena y asequible.","Casa del Caffe Monaco","Casa del Caffè, Monaco",{}),
 ("comida","Tip Top (Mónaco)",["gastro"],"Raciones grandes junto al Casino, de los pocos sitios de precio razonable cerca.","Tip Top Monaco","Tip Top, Monaco",{}),
 ("cena","Polpetta",["gastro"],"Trattoria italiana de precio medio, recomendada en las guías de la ciudad.","Polpetta Monaco","Polpetta, Monaco",{}),
 ("cena","Il Terrazzino",["gastro","romantico"],"Cocina italiana de precio medio en una terraza escondida.","Il Terrazzino Monaco","Il Terrazzino, Monaco",{}),
 ("copas","Café de Paris (Monte Carlo)",["romantico","foto"],"El café de la plaza del Casino: caro, pero es el sitio para ver pasar los coches.","Cafe de Paris Monte Carlo","Café de Paris, Monaco",{"lux":True}),
]
ADD = ["amberes", "luxemburgo", "monaco"]
CENTER = {"amberes": (51.2194, 4.4025), "luxemburgo": (49.6116, 6.1319), "monaco": (43.7384, 7.4246)}
TITLE = "mesa y noche en Amberes, Luxemburgo y Mónaco"
PATCHES = []
EXTRA_JS = r'''BOOK.push([/^'t fornuis$/i,"unos días antes","reserva imprescindible"]);'''
