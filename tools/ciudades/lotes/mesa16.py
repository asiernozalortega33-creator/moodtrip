# Mesa y noche 16 (dic. 2026): Mykonos, Chania, Lagos y Segovia.
# Fuentes: Culture Trip, The Ace VIP «Where to eat in Little Venice» (2026), Hotels.com, Wanderlog (Mykonos);
# National Geographic «Guide to Chania», travel.gr «Chania best restaurants 2026», Crete Direct (2026), Fodor's (Chania);
# Lonely Planet, Culture Trip, Rough Guides, Wanderlog (Lagos); Directo al Paladar, Salir.com, La Maleta Inquieta,
# Take a Chef, Frommer's (Segovia).
C = {}
C["mykonos"] = [
 ("cena","Niko's Taverna",["gastro"],"Taberna de Little Venice abierta en 1976, de cocina griega tradicional y trato cercano.","Nikos Taverna Mykonos","Nikos Taverna, Mykonos",{}),
 ("cena","Mamalouka",["gastro","romantico"],"Cocina con producto de Mykonos en un patio en el centro de Chora.","Mamalouka Mykonos","Mamalouka, Mykonos",{}),
 ("desayuno","Cosmo Café (Mykonos)",["gastro"],"Desayunos familiares y baratos junto a la estación de autobuses, con más gente de aquí que turistas.","Cosmo Cafe Mykonos","Cosmo, Mykonos",{}),
 ("comida","Pasta Fresca Barkia",["gastro"],"Italiano de tres plantas de 1978, junto al puerto viejo y Little Venice.","Pasta Fresca Barkia Mykonos","Pasta Fresca Barkia, Mykonos",{}),
 ("copas","Veranda Bar (Little Venice)",["romantico","fiesta"],"Cócteles sobre el agua en Little Venice para el atardecer; caro, pero por las vistas.","Veranda bar Little Venice Mykonos","Veranda, Mykonos",{}),
]
C["chania"] = [
 ("desayuno","Iordanis (bougatsa)",["gastro"],"Bougatsa cretense (hojaldre estirado a mano con crema, canela y azúcar) desde 1924: el desayuno de Chania.","Iordanis bougatsa Chania","Bougatsa Iordanis, Chania",{}),
 ("comida","Chrisostomos",["gastro"],"Taberna premiada, a menudo nombrada la mejor de Creta; barata.","Chrisostomos Chania","Chrisostomos, Chania",{}),
 ("comida","To Maridaki",["gastro"],"Taberna de pescado favorita de la gente de aquí: pide la fava con pulpo.","To Maridaki Chania","Maridaki, Chania",{}),
 ("cena","Tamam",["gastro","romantico"],"Cocina cretense creativa en un antiguo baño otomano (25-40 € por persona).","Tamam Chania","Tamam, Chania",{}),
 ("cena","Salis",["gastro","romantico"],"En el paseo del puerto: el sitio del atardecer y del mejor pescado; reserva para las 19-21.","Salis Chania","Salis, Chania",{}),
 ("cena","Adespoto",["gastro","fiesta"],"Taberna en el patio de una casa veneciana en ruinas junto al puerto, con buzuki.","Adespoto Chania","Adespoto, Chania",{}),
]
C["lagos"] = [
 ("desayuno","Black and White Coffee Shop",["gastro"],"El café más citado de Lagos, en la rua Marreiros Netto.","Black and White Coffee Lagos","Black and White, Lagos",{}),
 ("desayuno","The Studio Coffee Roaster",["gastro"],"Tostador con buen café, desayunos y comidas.","The Studio coffee Lagos","The Studio, Lagos",{}),
 ("comida","Abigail's Cafe",["gastro"],"Desayunos y comidas vegetarianas caseras y abundantes.","Abigails Cafe Lagos","Abigail's, Lagos",{}),
 ("cena","Restaurante Vivendo",["gastro"],"Muy popular, cerca de la playa del casco antiguo: cocina portuguesa y mediterránea.","Vivendo Lagos","Vivendo, Lagos",{}),
]
C["segovia"] = [
 ("comida","Mesón de Cándido",["gastro","foto"],"El mesón más emblemático para el cochinillo, al pie del acueducto.","Meson de Candido Segovia","Mesón de Cándido, Segovia",{}),
 ("comida","Restaurante José María",["gastro"],"Clásico de arcos y vigas a pocos metros de la plaza Mayor, de los grandes del cochinillo.","Jose Maria Segovia","Restaurante José María, Segovia",{}),
 ("cena","El Bernardino",["gastro"],"Casa fundada en 1939, pionera de la escuela de hostelería de la ciudad.","El Bernardino Segovia","El Bernardino, Segovia",{}),
 ("cena","La Panera (Segovia)",["gastro"],"Junto a la catedral, con menú del día económico.","La Panera Segovia","La Panera, Segovia",{}),
 ("cena","Figón de los Comuneros",["gastro"],"Menú del día y cochinillo (unos 39 €) en el centro.","Figon de los Comuneros Segovia","Figón de los Comuneros, Segovia",{}),
 ("copas","Casa Seve",["fiesta","gastro"],"Bar de tapas de los que recoge la gastroguía de Directo al Paladar.","Casa Seve Segovia","Casa Seve, Segovia",{}),
]
ADD = ["mykonos", "chania", "lagos", "segovia"]
CENTER = {"mykonos": (37.4467, 25.3289), "chania": (35.5138, 24.0180), "lagos": (37.1028, -8.6730), "segovia": (40.9429, -4.1088)}
TITLE = "mesa y noche en Mykonos, Chania, Lagos y Segovia"
PATCHES = []
EXTRA_JS = r'''BOOK.push([/^salis$/i,"un día antes en verano","pide mesa para la puesta de sol"]);'''
