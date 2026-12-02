# Mesa y noche 02 (dic. 2026): Innsbruck, Graz y Zermatt. (Hallstatt, sin fuente: sigue sin restaurantes propios.)
# Fuentes: tyrol.com «My top 10 restaurants in Innsbruck», innsbruck.info, Falstaff (Weisses Rössl), The Scotsman,
# Frommer's (Innsbruck); Fodor's, Graz Tourismus, Falstaff 2025, 2foodtrippers, steiermark.com, Wanderlog (nov. 2025)
# en Graz; The Travel Folk, Travel Tourister 2026, Leo Trippi (Zermatt).
C = {}
C["innsbruck"] = [
 ("desayuno","Café Munding",["gastro"],"Café-pastelería en una casa de 1720 del casco antiguo, en una esquina tranquila.","Cafe Munding Innsbruck","Café Munding, Innsbruck",{}),
 ("comida","Goldener Adler (Innsbruck)",["gastro"],"Posada histórica del casco antiguo con cocina tirolesa casera y contundente.","Goldener Adler Innsbruck","Goldener Adler, Innsbruck",{}),
 ("comida","Stiftskeller (Innsbruck)",["gastro","fiesta"],"Cervecería con jardín para probar la cocina tirolesa.","Stiftskeller Innsbruck","Stiftskeller, Innsbruck",{}),
 ("cena","Die Wilderin",["gastro","romantico"],"Cocina tirolesa con carne de ganaderos y cazadores que conoce el cocinero.","Die Wilderin Innsbruck","Die Wilderin, Innsbruck",{}),
 ("cena","Weisses Rössl",["gastro"],"Posada tradicional del casco antiguo con cocina tirolesa, también vegetariana y vegana.","Weisses Roessl Innsbruck","Weisses Rössl, Innsbruck",{}),
 ("cena","Gasthaus Anich",["gastro"],"Justo fuera del casco antiguo, punto de encuentro de la gente de Innsbruck.","Gasthaus Anich Innsbruck","Gasthaus Anich, Innsbruck",{}),
 ("copas","Piano Bar (Innsbruck)",["fiesta","romantico"],"Bar acogedor en la plaza de los Franciscanos.","Piano Bar Innsbruck","Piano Bar, Franziskanerplatz, Innsbruck",{}),
]
C["graz"] = [
 ("desayuno","Café Schwalbennest",["gastro","relax"],"Café barato con un patio en el piso de arriba sobre el río (solo tres mesas).","Cafe Schwalbennest Graz","Schwalbennest, Graz",{}),
 ("desayuno","Café de la Murinsel",["relax","foto"],"El café de la isla de acero en medio del Mur, con mesas sobre el agua.","Murinsel Graz cafe","Murinsel, Graz",{}),
 ("comida","Die Herzl Weinstube",["gastro"],"Institución de Graz con aire de casa de campo: cocina estiria y ensaladas con aceite de pepitas de calabaza.","Herzl Weinstube Graz","Herzl Weinstube, Graz",{}),
 ("comida","Altsteirische Schmankerlstub'n",["gastro"],"Cocina estiria de verdad en un comedor acogedor de la Sackstraße.","Altsteirische Schmankerlstubn Graz","Sackstraße 10, Graz",{}),
 ("cena","Der Steirer",["gastro"],"Cocina estiria en ambiente relajado, camareros jóvenes y grandes vinos: un clásico de Graz.","Der Steirer Graz","Der Steirer, Graz",{}),
 ("cena","Restaurant Schlossberg",["gastro","romantico"],"Restaurante en lo alto del Schlossberg con la ciudad a los pies.","Schlossberg Restaurant Graz","Schlossbergrestaurant, Graz",{}),
 ("copas","Miss Cho",["fiesta"],"Bar de cócteles de cocina panasiática, de los que destaca el turismo de Estiria.","Miss Cho Graz","Miss Cho, Graz",{}),
]
C["zermatt"] = [
 ("comida","Café du Pont",["gastro"],"Casa sencilla del centro, sin reserva, para comer bien sin gastar mucho para lo que es Zermatt.","Cafe du Pont Zermatt","Café du Pont, Zermatt",{}),
 ("cena","Whymper Stube",["gastro"],"Fondue y raclette en el sótano histórico del Hotel Monte Rosa; reserva.","Whymper Stube Zermatt","Whymper-Stube, Zermatt",{}),
 ("cena","Walliserkanne",["gastro"],"Fondue, raclette y cocina del Valais en la calle principal; reserva.","Walliserkanne Zermatt","Walliserkanne, Zermatt",{}),
 ("comida","Brown Cow Pub",["gastro","fiesta"],"Pub informal del centro, sin reserva.","Brown Cow Pub Zermatt","Brown Cow, Zermatt",{}),
 ("copas","Papperla Pub",["fiesta"],"Pub irlandés lleno junto a la iglesia, el de la après-ski.","Papperla Pub Zermatt","Papperla Pub, Zermatt",{}),
 ("copas","Harry's Bar (Zermatt)",["fiesta"],"Un clásico de la après-ski en el pueblo.","Harrys Bar Zermatt","Harry's Bar, Zermatt",{}),
]
ADD = ["innsbruck", "graz", "zermatt"]
CENTER = {"innsbruck": (47.2692, 11.4041), "graz": (47.0707, 15.4395), "zermatt": (46.0207, 7.7491)}
TITLE = "mesa y noche en Innsbruck, Graz y Zermatt"
PATCHES = []
EXTRA_JS = r'''BOOK.push([/^whymper stube$/i,"un día antes en temporada",""],[/^walliserkanne$/i,"un día antes en temporada",""]);'''
