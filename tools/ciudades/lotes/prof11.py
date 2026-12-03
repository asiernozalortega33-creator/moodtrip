# Profundidad 11 (dic. 2026): huecos de mesa en Roma, Madrid, Berlín, Praga y Lisboa (hoja de ruta, etapa 2).
# Zonas que señaló tests/huecos.js: Roma (desayuno junto al Coliseo y los Museos Vaticanos), Madrid (Reina Sofía),
# Berlín (Isla de los Museos), Praga (Vyšehrad), Lisboa (LX Factory).
# Fuentes: Devour Tours, An American in Rome y Romeing (Bar La Licata en Monti, con el Coliseo a la vista; Pergamino
# Caffè en Piazza del Risorgimento 7; Sciascia Caffè 1919; Panificio Bonci, sin café).
# Time Out Madrid (Petit Lunch by Arzábal, dentro del museo; Chez Madrid en Marqués de Toca 7), Guía Repsol (jun. 2023:
# Cafetería del Teatro Pavón, Económico Lavapiés, que abre a las 8), esMadrid (feb. 2023: Nomade Café en Tres Peces 22).
# visitBerlin (café del Bode-Museum, de martes a domingo de 10 a 18; 19 Grams en Chausseestraße).
# prague.eu y Fodor's (Bystro Café en Vyšehrad, de 10 a 21:30; U Kroka, de 11 a 23; Hospůdka Na Hradbách; Čekárna).
# Time Out Lisboa (Cantina LX y A Praça en la LX Factory; Kitschen en la Rua Rodrigues de Faria; Último Porto, solo a
# mediodía).
C = {}
C["roma"] = [
 ("desayuno","Bar La Licata",["gastro"],"Bar de barrio en Monti, con gente de aquí y el Coliseo a la vista; tiene cruasanes veganos.","Bar La Licata Roma","Bar La Licata, Roma",{}),
 ("desayuno","Pergamino Caffè",["gastro"],"El mejor café del barrio de los Museos Vaticanos, en Piazza del Risorgimento.","Pergamino Caffe Roma","Piazza del Risorgimento 7, Roma",{}),
 ("desayuno","Sciascia Caffè 1919",["gastro","cultural"],"Café histórico de Prati, con uno de los mejores espressos de Roma y cornetto de crema; mejor temprano.","Sciascia Caffe 1919 Roma","Sciascia Caffè, Roma",{}),
]
C["madrid"] = [
 ("comida","Petit Lunch by Arzábal",["gastro","cultural"],"La cafetería del propio Reina Sofía: platos informales y precio bajo.","Arzabal Reina Sofia","Museo Nacional Centro de Arte Reina Sofía, Madrid",{}),
 ("comida","Chez Madrid",["gastro"],"Bistró a espaldas del Reina Sofía, para comer o cenar.","Chez Madrid Atocha","Calle del Marqués de Toca 7, Madrid",{}),
 ("desayuno","Económico Lavapiés",["gastro"],"Cafetería de barrio de las de siempre, con terraza; abre a las 8.","Economico Lavapies Madrid","Económico, Lavapiés, Madrid",{}),
 ("desayuno","Nomade Café (Lavapiés)",["gastro","relax"],"Desayunos y brunch: huevos rotos y tostadas, buen ambiente.","Nomade Cafe Lavapies","Calle de los Tres Peces 22, Madrid",{}),
]
C["berlin"] = [
 ("comida","Café del Bode-Museum",["gastro","cultural"],"En la misma Isla de los Museos; se puede entrar sin visitar el museo. De martes a domingo, de 10 a 18.","Bode Museum cafe Berlin","Bode-Museum, Am Kupfergraben, Berlin",{}),
 ("desayuno","19 Grams (Chausseestraße)",["gastro"],"Café de tres plantas cerca del Museo de Historia Natural y de Friedrichstraße.","19 Grams Chausseestrasse Berlin","19grams, Chausseestraße, Berlin",{}),
]
C["praga"] = [
 ("desayuno","Bystro Café (Vyšehrad)",["gastro","relax"],"Dentro del recinto de Vyšehrad: desayuno, sopa, comida ligera o tarta casera; todos los días de 10 a 21:30.","Bystro cafe Vysehrad","Bystro, Vyšehrad, Praha",{}),
 ("comida","U Kroka",["gastro"],"Taberna familiar bajo las murallas de Vyšehrad: cocina checa contundente y cerveza recién tirada; de 11 a 23.","U Kroka Praha","U Kroka, Praha",{}),
 ("comida","Hospůdka Na Hradbách",["gastro","relax"],"Taberna metida en las propias murallas de Vyšehrad.","Hospudka Na Hradbach Vysehrad","Na Hradbách, Vyšehrad, Praha",{}),
]
C["lisboa"] = [
 ("comida","Cantina LX",["gastro"],"Años asando pollos en la LX Factory; de las opciones más recomendadas para comer allí.","Cantina LX Lisboa","Cantina LX, LX Factory, Lisboa",{}),
 ("comida","A Praça (LX Factory)",["gastro"],"Restaurante portugués de petiscos clásicos y originales.","A Praca LX Factory","A Praça, Lisboa",{}),
 ("desayuno","Kitschen",["gastro"],"Cafetería vintage y kitsch de la Rua Rodrigues de Faria: desayuno, comida y merienda.","Kitschen Lisboa","Kitschen, Rua Rodrigues de Faria, Lisboa",{}),
]
ADD = ["roma", "madrid", "berlin", "praga", "lisboa"]
CENTER = {"roma": (41.8986, 12.4769), "madrid": (40.4168, -3.7038), "berlin": (52.5200, 13.4050), "praga": (50.0875, 14.4213), "lisboa": (38.7223, -9.1393)}
TITLE = "huecos de mesa en Roma, Madrid, Berlín, Praga y Lisboa"
PATCHES = []
EXTRA_JS = r'''CLOSED.push([/^caf[eé] del bode-museum$/i,1,"los lunes"]);'''
