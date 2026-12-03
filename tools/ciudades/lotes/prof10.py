# Profundidad 10 (dic. 2026): huecos de mesa en París, Londres y Viena (hoja de ruta, etapa 2: «0 comidas genéricas»).
# El medidor tests/huecos.js decía dónde faltaba: París (desayuno junto a la Torre Eiffel, comida junto al Arco del
# Triunfo, cena junto a Orsay), Londres (comida junto al British Museum y Westminster), Viena (Schönbrunn).
# Fuentes: Frommer's y Afar (Le Petit Cler, 29 rue Cler, de 8 a 1), Paris by Mouth (Café Constant, sin reserva, abre
# a las 8), Gault&Millau (Polidor; Bouillon Racine, de 19,50 a 39 €), Michelin y Time Out (Le Comptoir du Relais),
# The Tour Guy (Le Sens Unique, 47 rue de Ponthieu).
# Evening Standard / Yahoo, The Infatuation y Hot Dinners (Londres: Master Wei, The Fryer's Delight, Lantana en
# Charlotte Place; Regency Café, cerrado los domingos; Iris & June).
# schoenbrunn.at, The Better Vacation y Parkhotel Schönbrunn (Schlosscafé del Parkhotel, Landtmann's Jausen Station,
# Café Gloriette).
C = {}
C["paris"] = [
 ("desayuno","Le Petit Cler",["gastro"],"Café de la calle peatonal del mercado de rue Cler, cerca de la Torre Eiffel: tostas, ensaladas y quesos; de 8 a 1.","Le Petit Cler Paris","29 Rue Cler, Paris",{}),
 ("desayuno","Café Constant",["gastro"],"Bistró sin reservas de Christian Constant en la rue Saint-Dominique; abre a las 8.","Cafe Constant Paris","Café Constant, Rue Saint-Dominique, Paris",{}),
 ("comida","Le Sens Unique",["gastro"],"Bistró casero y sin pretensiones junto a los Campos Elíseos; mejor con reserva.","Le Sens Unique Paris","47 Rue de Ponthieu, Paris",{}),
 ("cena","Polidor",["gastro","cultural"],"Bistró de 1845 conservado tal cual: sopa de cebolla, caracoles y parmentier de pato, a buen precio.","Polidor Paris","Polidor, Rue Monsieur-le-Prince, Paris",{}),
 ("cena","Bouillon Racine",["gastro","romantico"],"Cocina francesa tradicional en un comedor modernista de 1906; de 19,50 a 39 €.","Bouillon Racine Paris","Bouillon Racine, Paris",{}),
 ("comida","Le Comptoir du Relais",["gastro"],"Bistró de Odéon: a mediodía, carta de brasserie; entre semana por la noche, menú cerrado.","Le Comptoir du Relais Paris","Le Comptoir du Relais, Paris",{}),
]
C["londres"] = [
 ("comida","Master Wei",["gastro"],"Fideos estirados a mano y dumplings, rápido y bueno, a dos pasos del British Museum.","Master Wei London","Master Wei, London",{}),
 ("comida","The Fryer's Delight",["gastro"],"De los fish and chips más celebrados del centro de Londres, en Holborn.","Fryers Delight London","The Fryer's Delight, London",{}),
 ("desayuno","Lantana (Fitzrovia)",["gastro"],"Café australiano de Charlotte Place: muy buena comida y buen café.","Lantana Cafe Fitzrovia","Lantana, Charlotte Place, London",{}),
 ("comida","Regency Café",["gastro","cultural"],"Seguramente el mejor café obrero (greasy spoon) de Londres, a nueve minutos del Big Ben; cierra los domingos.","Regency Cafe London","Regency Café, Regency Street, London",{}),
 ("desayuno","Iris & June",["gastro"],"Café con buena comida cerca de Westminster, lejos de las trampas para turistas.","Iris and June Victoria","Iris & June, London",{}),
]
C["viena"] = [
 ("desayuno","Schlosscafé (Parkhotel Schönbrunn)",["gastro"],"El desayuno austriaco del Parkhotel, frente al palacio.","Parkhotel Schonbrunn","Parkhotel Schönbrunn, Wien",{}),
 ("comida","Landtmann's Jausen Station",["gastro","relax"],"En los jardines de Schönbrunn: desayuno, comida y cena.","Landtmanns Jausen Station","Landtmann's Jausen Station, Wien",{}),
 ("comida","Café Gloriette",["gastro","romantico","foto"],"En lo alto del jardín, dentro de la Gloriette, con todo Schönbrunn a los pies; horario según la temporada.","Cafe Gloriette Schonbrunn","Café Gloriette, Wien",{}),
]
ADD = ["paris", "londres", "viena"]
CENTER = {"paris": (48.8566, 2.3522), "londres": (51.5074, -0.1278), "viena": (48.2082, 16.3738)}
TITLE = "huecos de mesa en París, Londres y Viena"
PATCHES = []
EXTRA_JS = r'''CLOSED.push([/^regency caf[eé]$/i,0,"los domingos"]);'''
