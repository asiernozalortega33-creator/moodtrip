# Mesa y noche 12 (dic. 2026): Kiruna, Hallstatt, Lucerna, Bratislava y Gdansk.
# Fuentes: Lonely Planet (SPiS), kirunalapland.se, Wanderlog (Kiruna; Landströms fuera: cerrado); Wanderlog (Hallstatt);
# luzern.com «Top 5 cafés», Culture Trip, Wanderlog (jun. 2025) en Lucerna; Culture Trip, Big World Small Pockets,
# World Travel Guide (Bratislava); In Your Pocket «Best restaurants in Gdańsk Old Town», Culture Trip, Where and
# Wander (2026), Free Walking Tour (Gdansk).
C = {}
C["kiruna"] = [
 ("cena","SPiS Mat & Dryck",["gastro"],"Para Lonely Planet, el mejor sitio para comer en Kiruna: deli, panadería, bufés y carta de cena.","SPiS Kiruna","SPiS, Kiruna",{}),
 ("desayuno","FiKA by SPiS",["gastro"],"La cafetería de SPiS, para el fika con bollo.","FiKA by SPiS Kiruna","FiKA, Kiruna",{}),
]
C["hallstatt"] = [
 ("comida","Rudolfsturm",["gastro","foto"],"Restaurante en una torre de vigilancia del siglo XIII sobre el pueblo, junto a la mina de sal, con el lago a los pies; mejor fuera.","Rudolfsturm Hallstatt","Rudolfsturm, Hallstatt",{}),
]
C["lucerna"] = [
 ("desayuno","Heini Conditorei",["gastro"],"Pastelería donde se juntan los de Lucerna para un brunch contundente.","Heini Conditorei Luzern","Heini, Luzern",{}),
 ("desayuno","Café Taburettli",["gastro","relax"],"De los cafés favoritos que recomienda el turismo de Lucerna.","Taburettli Luzern","Taburettli, Luzern",{}),
 ("comida","Rathaus Brauerei",["gastro","fiesta"],"Cervecería junto al ayuntamiento, sobre el río, con platos alpinos en ambiente de pub.","Rathaus Brauerei Luzern","Rathaus Brauerei, Luzern",{}),
 ("cena","Wirtshaus zur Taube",["gastro"],"Posada rústica con cocina de Lucerna y de Suiza.","Wirtshaus Taube Luzern","Wirtshaus Taube, Luzern",{}),
 ("cena","Zunfthausrestaurant Pfistern",["gastro","romantico"],"La casa gremial de 1578 en pleno casco antiguo, con terraza sobre el río.","Pfistern Luzern","Pfistern, Luzern",{}),
 ("copas","Mill'Feuille",["fiesta","romantico"],"Restaurante y bar a la orilla del río, punto de encuentro.","Mill Feuille Luzern","Mill'Feuille, Luzern",{}),
 ("copas","Rokka Café und Bar",["fiesta"],"Café de día y bar de noche, en la lista del turismo de Lucerna.","Rokka Luzern","Rokka, Luzern",{}),
]
C["bratislava"] = [
 ("comida","Prašná Bašta",["gastro"],"Cocina eslovaca tradicional en la Torre de la Pólvora del siglo XVI, de lo mejor del casco antiguo.","Prasna Basta Bratislava","Prašná bašta, Bratislava",{}),
 ("comida","Zylinder",["gastro"],"Café-restaurante de cocina austrohúngara, bien situado.","Zylinder Bratislava","Zylinder, Bratislava",{}),
 ("cena","Slovak Pub",["gastro","fiesta"],"Justo fuera del casco antiguo: cocina eslovaca más barata y con más gente de aquí (lento si está lleno).","Slovak Pub Bratislava","Slovak Pub, Bratislava",{}),
 ("cena","Houdini",["gastro","romantico"],"El restaurante del hotel Marrol's, para una cena especial; reserva.","Houdini Marrols Bratislava","Marrol's, Bratislava",{"lux":True}),
 ("copas","Sky Bar (Lemontree)",["fiesta","romantico","foto"],"El bar de la azotea del Lemontree, con vistas al casco antiguo.","Sky Bar Bratislava","Sky Bar, Bratislava",{}),
]
C["gdansk"] = [
 ("desayuno","Drukarnia (Mariacka)",["gastro"],"Café acogedor en la calle Mariacka: tortitas, hamburguesas de desayuno y huevos.","Drukarnia Gdansk Mariacka","Drukarnia, Mariacka, Gdańsk",{}),
 ("desayuno","Restauracja Gvara",["gastro"],"Junto a la basílica de Santa María, con cuatro desayunos (inglés, francés, continental y real polaco).","Gvara Gdansk","Gvara, Gdańsk",{}),
 ("comida","Pierogarnia Mandu",["gastro"],"El sitio de los pierogi en Gdansk, en la isla de los Graneros; tiene opciones veganas.","Pierogarnia Mandu Gdansk","Mandu, Gdańsk",{}),
 ("comida","Bar Mleczny Stągiewna",["gastro"],"Bar de leche (comedor barato de toda la vida) para comer a la polaca por poco.","Bar Mleczny Stagiewna Gdansk","Stągiewna, Gdańsk",{}),
 ("cena","Kresowa",["gastro"],"Platos de la abuela polaca (żurek, pierogi) en un ambiente cálido y sencillo.","Kresowa Gdansk","Kresowa, Gdańsk",{}),
 ("cena","Masło Maślane",["gastro","romantico"],"Cocina polaca moderna junto a la calle Mariacka.","Maslo Maslane Gdansk","Masło Maślane, Gdańsk",{}),
]
ADD = ["kiruna", "hallstatt", "lucerna", "bratislava", "gdansk"]
CENTER = {"kiruna": (67.8558, 20.2253), "hallstatt": (47.5622, 13.6493), "lucerna": (47.0502, 8.3093), "bratislava": (48.1439, 17.1097), "gdansk": (54.3520, 18.6466)}
TITLE = "mesa y noche en Kiruna, Hallstatt, Lucerna, Bratislava y Gdansk"
PATCHES = []
EXTRA_JS = r''''''
