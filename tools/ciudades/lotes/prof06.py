# Profundidad 06 (dic. 2026): Cork, Róterdam, Utrecht, Mónaco y Corfú hacia su mínimo (hoja de ruta, etapa 2).
# Fuentes: Maldron Hotels (Cork: Washington Street, Oliver Plunkett Street), Wanderlog (Mutton Lane Inn, «de los bares
# más antiguos de la ciudad»; Sober Lane), Culture Trip (Perrotts Garden Bistro en el Hayfield Manor).
# rotterdam.info, Lonely Planet, Olive Magazine y Your Little Black Book (Fenix Food Factory en Veerlaan 19D,
# Eetcafé 't Meisje en Katendrecht, Bazar, De Kade), Fodor's (Asian Glories en Meent 88).
# Your Little Black Book, Culture Trip y Bart's Boekje (ago. 2026) (Utrecht: Café Elize en Mariaplaats 44, Keek,
# Nonna Rosa, Jozef).
# Monaco Life (feb. 2025) y Lonely Planet (Mónaco: Casa del Caffè junto al WAM, 7-21 de lunes a sábado; el mercado de
# comidas bajo los arcos de la plaza de Armas, con Maison des Pâtes y Chez Roger), visitmonaco.com (Mercado de la
# Condamine). Fodor's, easyJet Traveller, Yahoo/Telegraph (Corfú: Marina's Taverna, Elia, Salto, Fish Taverna Roula).
C = {}
C["cork"] = [
 ("comida","Washington Street (Cork)",["gastro"],"Reconocido desde hace años como de los mejores restaurantes del centro de Cork.","Washington Street restaurant Cork","Washington Street, Cork",{}),
 ("cena","Perrotts Garden Bistro",["gastro","romantico"],"El bistró del hotel Hayfield Manor: algo caro, pero merece la pena.","Perrotts Garden Bistro Cork","Hayfield Manor, Cork",{"lux":True}),
 ("copas","Mutton Lane Inn",["fiesta","cultural"],"De los pubs más antiguos de la ciudad, en un callejón junto a Patrick Street, a la luz de las velas.","Mutton Lane Inn Cork","Mutton Lane Inn, Cork",{}),
 ("copas","Sober Lane",["fiesta","gastro"],"Pub con comida y música en directo.","Sober Lane Cork","Sober Lane, Cork",{}),
]
C["roterdam"] = [
 ("comida","Fenix Food Factory",["gastro"],"Un gran almacén portuario en Katendrecht con productores locales, comida callejera y la cervecería Kaapse.","Fenix Food Factory Rotterdam","Veerlaan 19D, Rotterdam",{"kind":"mercado"}),
 ("comida","Eetcafé 't Meisje",["gastro"],"Eetcafé acogedor y barato en Katendrecht, cerca de Fenix.","Eetcafe t Meisje Rotterdam","'t Meisje, Rotterdam",{}),
 ("cena","Bazar (Róterdam)",["gastro","fiesta"],"Restaurante de cocina de Oriente Medio, colorido y animado, en Witte de Withstraat.","Bazar Rotterdam","Bazar, Witte de Withstraat, Rotterdam",{}),
 ("cena","Asian Glories",["gastro"],"El mejor cantonés de Róterdam según Fodor's.","Asian Glories Rotterdam","Meent 88, Rotterdam",{}),
 ("atardecer","Katendrecht al atardecer",["foto","relax"],"El antiguo barrio portuario frente a los rascacielos de Kop van Zuid, con terrazas al agua.","Katendrecht Rotterdam","Katendrecht, Rotterdam",{"kind":"barrio"}),
]
C["utrecht"] = [
 ("desayuno","Café Elize",["gastro"],"Desayunos en Mariaplaats; la bandeja de desayuno, para quien llegue con hambre.","Cafe Elize Utrecht","Mariaplaats 44, Utrecht",{}),
 ("desayuno","Keek (Oudegracht)",["gastro"],"Panadería de masa madre y bollería ecológica junto al canal.","Keek bakery Utrecht","Oudegracht 362, Utrecht",{}),
 ("comida","Nonna Rosa (Utrecht)",["gastro"],"Schiacciata toscana (focaccia de masa madre) recién hecha cada día, junto al canal.","Nonna Rosa Utrecht","Nonna Rosa, Oudegracht, Utrecht",{}),
 ("comida","Jozef (Utrecht)",["gastro"],"Abierto desde temprano hasta tarde: desayuno, comida, cena y algo de picar.","Jozef Utrecht","Jozef, Utrecht",{}),
]
C["monaco"] = [
 ("desayuno","Casa del Caffè",["gastro"],"Un clásico barato de Mónaco junto al WAM: desayunos, comida italiana de 10 a 16 € y aperitivo; de lunes a sábado de 7 a 21.","Casa del Caffe Monaco","Casa del Caffè, Monaco",{}),
 ("comida","Mercado de la Condamine",["gastro"],"El mercado de la plaza de Armas y, bajo sus arcos, el patio de comidas a buen precio: pasta fresca en Maison des Pâtes y socca en Chez Roger.","Marche de la Condamine Monaco","Marché de la Condamine, Monaco",{"kind":"mercado"}),
]
C["corfu"] = [
 ("comida","Marina's Taverna",["gastro"],"Taberna familiar en un callejón junto al puerto viejo, con platos griegos caseros.","Marinas Taverna Corfu","Marina's Taverna, Corfu",{}),
 ("comida","Elia (Corfú)",["gastro"],"Taberna familiar sencilla donde comen corfiotas y visitantes.","Elia taverna Corfu","Elia, Corfu",{}),
 ("cena","Salto (Corfú)",["gastro","romantico"],"En la zona de Spilia, con vistas al puerto deportivo, cocina griega y vino local.","Salto Corfu","Salto, Corfu",{}),
 ("cena","Fish Taverna Roula",["gastro"],"Mucho pescado y marisco en un ambiente relajado.","Roula fish taverna Corfu","Roula, Corfu",{}),
]
ADD = ["cork", "roterdam", "utrecht", "monaco", "corfu"]
CENTER = {"cork": (51.8985, -8.4756), "roterdam": (51.9225, 4.4792), "utrecht": (52.0907, 5.1214), "monaco": (43.7384, 7.4246), "corfu": (39.6243, 19.9217)}
TITLE = "profundidad en Cork, Róterdam, Utrecht, Mónaco y Corfú"
PATCHES = []
EXTRA_JS = r''''''
