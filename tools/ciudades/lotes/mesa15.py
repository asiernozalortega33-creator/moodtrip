# Mesa y noche 15 (dic. 2026): Ginebra, Riga, Vilna y Liubliana.
# Fuentes: geneve.com «Where to eat fondue», Time Out Switzerland, Fodor's, Culture Trip (Ginebra); Lonely Planet
# «Where to eat, drink and party in Rīga», airBaltic, liveriga.com (2025), Nomado (Riga); National Geographic, The Week,
# Falstaff, Spotted by Locals, Big World Small Pockets, Michelin (Nineteen18) en Vilna; the-slovenia.com (2026),
# Chasing Whereabouts (2026), Spotted by Locals, Culture Trip, World Travel Guide (Liubliana).
C = {}
C["ginebra"] = [
 ("comida","Les Armures",["gastro","romantico"],"El café más antiguo de Ginebra, en una casa del siglo XVII del casco viejo: fondue de setas y beicon, de tomate o mitad y mitad.","Les Armures Geneve","Les Armures, Genève",{}),
 ("cena","Café du Soleil",["gastro"],"Dice servir la mejor fondue de queso de la ciudad.","Cafe du Soleil Geneve","Café du Soleil, Genève",{}),
 ("cena","Au Vieux Carouge",["gastro"],"Fondue en Carouge, el barrio de aire italiano; se llena a mediodía y por la noche, reserva.","Au Vieux Carouge","Au Vieux Carouge, Carouge",{}),
 ("cena","Café des Négociants",["gastro","romantico"],"Cocina francesa clásica en Carouge.","Cafe des Negociants Carouge","Café des Négociants, Carouge",{}),
 ("desayuno","Oh Martine!",["gastro","relax"],"Café de brunch con terraza para los días de sol.","Oh Martine Geneve","Oh Martine, Genève",{}),
]
C["riga"] = [
 ("desayuno","Little Lane Cafe",["gastro"],"Café del casco antiguo para un café tranquilo o un brunch.","Little Lane Cafe Riga","Little Lane, Rīga",{}),
 ("desayuno","This Place Doesn't Need A Name",["gastro","fiesta"],"Café de desayunos de día y bar de cócteles de noche.","This Place Doesnt Need A Name Riga","This Place Doesn't Need A Name, Rīga",{}),
 ("comida","Ala Pagrabs",["gastro","fiesta"],"Taberna en un sótano del casco antiguo con cervezas letonas, cocina local y música en directo.","Ala Pagrabs Riga","Ala pagrabs, Rīga",{}),
 ("cena","Neiburgs",["gastro","romantico"],"Cocina de raíz letona puesta al día en el casco antiguo.","Neiburgs restaurant Riga","Neiburgs, Rīga",{}),
 ("cena","3 Pavāri",["gastro","romantico"],"«Los tres cocineros», con menú de seis pasos que se inventan al momento.","3 Pavari Riga","3 Pavāri, Rīga",{}),
 ("copas","B Bārs",["fiesta"],"Junto a la catedral: catas de bálsamo negro (el licor de hierbas de Riga) y DJs el fin de semana.","B Bars Riga","B bārs, Rīga",{}),
 ("copas","Gimlet Nights",["fiesta","romantico"],"Bar de cócteles donde pedir uno con bálsamo negro.","Gimlet Nights Riga","Gimlet Nights, Rīga",{}),
]
C["vilna"] = [
 ("comida","Etno Dvaras",["gastro"],"Toda la cocina lituana de siempre (cepelinai, sopa fría de remolacha) en la calle de la Puerta del Alba.","Etno Dvaras Vilnius","Etno Dvaras, Vilnius",{}),
 ("comida","Forto Dvaras",["gastro"],"Cepelinai y cocina lituana en la calle Pilies.","Forto Dvaras Vilnius","Forto Dvaras, Vilnius",{}),
 ("cena","Lokys",["gastro"],"Cocina lituana clásica en bodegas abovedadas; pide la sopa fría de remolacha y una stout.","Lokys Vilnius","Lokys, Vilnius",{}),
 ("cena","Užupio Kavinė",["gastro","relax"],"Café-restaurante con terraza sobre el río en la república de Užupis.","Uzupio kavine Vilnius","Užupio kavinė, Vilnius",{}),
 ("desayuno","Pinavija",["gastro"],"Café-panadería para probar el šakotis, el pastel de espetón lituano.","Pinavija Vilnius","Pinavija, Vilnius",{}),
 ("copas","Šnekutis",["fiesta","gastro"],"Cervecería de cervezas lituanas de granja, con cocina de siempre.","Snekutis Vilnius","Šnekutis, Vilnius",{}),
]
C["liubliana"] = [
 ("comida","Gostilna na Gradu",["gastro","romantico"],"Cocina eslovena actual en el castillo (20-35 € por persona).","Gostilna na Gradu Ljubljana","Gostilna na Gradu, Ljubljana",{}),
 ("comida","Klobasarna",["gastro"],"Local pequeño y acogedor de salchicha de Carniola.","Klobasarna Ljubljana","Klobasarna, Ljubljana",{}),
 ("cena","Julija",["gastro","romantico"],"Cocina eslovena y mediterránea en Stari trg.","Julija Ljubljana","Julija, Ljubljana",{}),
 ("cena","Zlata Ladjica",["gastro"],"Cocina eslovena tradicional en el casco antiguo.","Zlata Ladjica Ljubljana","Zlata ladjica, Ljubljana",{}),
 ("desayuno","Manna (Liubliana)",["gastro"],"Cocina eslovena y mediterránea del desayuno a la cena, en la guía Gault&Millau.","Manna Ljubljana","Manna, Ljubljana",{}),
]
ADD = ["ginebra", "riga", "vilna", "liubliana"]
CENTER = {"ginebra": (46.2044, 6.1432), "riga": (56.9496, 24.1052), "vilna": (54.6872, 25.2797), "liubliana": (46.0569, 14.5058)}
TITLE = "mesa y noche en Ginebra, Riga, Vilna y Liubliana"
PATCHES = []
EXTRA_JS = r''''''
