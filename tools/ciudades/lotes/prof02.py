# Profundidad 02 (dic. 2026): Hallstatt, Kotor, Berat y Sarandë hacia su mínimo (hoja de ruta, etapa 2).
# Fuentes: Culture Trip («los 10 mejores restaurantes de Hallstatt»: Das Kainz, Gasthof Zauner, Bräugasthof), Girl on a
# Zebra (Seecafé), Wanderlog (Café Derbl, Bacht's Polreich), TripBase (en Hallstatt casi todo se paga en efectivo),
# dachstein.salzkammergut.at y salzkammergut.at (Welterbemuseum: de mayo a septiembre 10-18; abril y octubre 10-16;
# en invierno, horario corto y de noviembre a diciembre de miércoles a domingo).
# Thoroughly Travel (Kotor: CAVE Coffee Speciality, Mon Bistro, La Catedral), Tara O'Reilly, Wanderlog (Old Winery,
# Bocalibre), Lonely Planet y PlanetWare (Museo Marítimo en el palacio Grgurina; San Nicolás; Museo de los Gatos).
# Lonely Planet, Culture Trip y himara.net (Berat: Temi, Heaven's Kitchen, Bazar Bar, Prime Beer & Cocktail Bar),
# bashkiaberat.gov.al (Museo Onufri: cierra los lunes, 200 lek).
# himara.net (Sarandë: LuLu Cafe, ZUM, Oda e Babës), Fodor's (Mare Nostrum, Harmony), Wanderlog (Wine Bar Kristiano).
C = {}
C["hallstatt"] = [
 ("desayuno","Seecafé Hallstatt",["gastro","relax"],"Café junto al lago con desayunos, tostadas y tartas; de los mejores sitios del pueblo para desayunar. Lleva efectivo.","Seecafe Hallstatt","Seecafé, Hallstatt",{}),
 ("desayuno","Café Derbl",["gastro"],"Café con dulces austriacos y helados hechos en casa; también platos a mediodía.","Cafe Derbl Hallstatt","Café Derbl, Hallstatt",{}),
 ("comida","Bacht's Polreich",["gastro","relax"],"Restaurante-café sencillo con vistas al lago.","Bachts Polreich Hallstatt","Bacht's Polreich, Hallstatt",{}),
 ("comida","Bräugasthof Hallstatt",["gastro"],"Posada histórica junto al lago con cocina austriaca; solo efectivo.","Braugasthof Hallstatt","Bräugasthof, Hallstatt",{}),
 ("cena","Gasthof Zauner",["gastro","romantico"],"Pescado del lago (reinanke, trucha) y producto de la zona.","Gasthof Zauner Hallstatt","Gasthof Zauner, Hallstatt",{}),
 ("cena","Das Kainz",["gastro"],"El primero de la lista de Culture Trip de los restaurantes de Hallstatt.","Das Kainz Hallstatt","Das Kainz, Hallstatt",{}),
 ("sight","Museo del Patrimonio Mundial de Hallstatt",["cultural"],"7.000 años de la sal de Hallstatt, de la Edad del Hierro (la «cultura de Hallstatt») a hoy.","Welterbemuseum Hallstatt","Welterbemuseum Hallstatt, Seestraße 56, Hallstatt",{"kind":"museo"}),
]
C["kotor"] = [
 ("desayuno","CAVE Coffee Speciality",["gastro"],"Café de especialidad en el casco antiguo.","CAVE coffee Kotor","CAVE, Kotor",{}),
 ("desayuno","Mon Bistro Cafétéria",["gastro","relax"],"Para un brunch en el casco antiguo.","Mon Bistro Kotor","Mon Bistro, Kotor",{}),
 ("cena","La Catedral Pasta Bar",["gastro","romantico"],"Pasta fresca junto a la catedral; de lo más recomendado para cenar dentro de las murallas.","La Catedral Kotor pasta","La Catedral, Kotor",{}),
 ("copas","Old Winery Wine Bar",["gastro","romantico"],"Bar de vinos junto a la puerta del Río, dentro y fuera.","Old Winery Kotor","Old Winery, Kotor",{}),
 ("copas","Bocalibre",["fiesta","cultural"],"Bar en una placita del casco antiguo.","Bocalibre Kotor","Bocalibre, Kotor",{}),
 ("sight","Museo Marítimo de Montenegro",["cultural"],"En el palacio barroco Grgurina, en la plaza de la Marina de Boka: la historia marinera de la bahía de Kotor.","Maritime Museum Montenegro Kotor","Pomorski muzej Crne Gore, Kotor",{"kind":"museo"}),
 ("sight","Iglesia de San Nicolás (Kotor)",["cultural"],"La iglesia ortodoxa más importante de Kotor, en la plaza de San Lucas.","St Nicholas Church Kotor","Crkva Svetog Nikole, Kotor",{"kind":"iglesia"}),
 ("sight","Iglesia de San Lucas (Kotor)",["cultural"],"La pequeña iglesia de 1195 de la misma plaza, católica y después ortodoxa.","St Luke Church Kotor","Crkva Svetog Luke, Kotor",{"kind":"iglesia"}),
 ("sight","Museo de los Gatos (Kotor)",["cultural","foto"],"Colección privada de postales, grabados y anuncios antiguos con gatos, la mascota de Kotor.","Cats Museum Kotor","Cats Museum, Kotor",{"kind":"museo"}),
]
C["berat"] = [
 ("comida","Temi (Berat)",["gastro"],"Cocina albanesa cerca del castillo.","Temi restaurant Berat","Temi, Berat",{}),
 ("comida","Heaven's Kitchen (Berat)",["gastro"],"Comida callejera albanesa junto a la mezquita de los Solteros.","Heavens Kitchen Berat","Heaven's Kitchen, Berat",{}),
 ("copas","Bazar Bar Berat",["fiesta"],"El bar de cócteles del bulevar en el que acaba casi todo el mundo.","Bazar Bar Berat","Bazar Bar, Berat",{}),
 ("copas","Prime Beer & Cocktail Bar",["fiesta"],"Cervezas y cócteles en el bulevar, a 100 m del Bazar.","Prime Beer Cocktail Bar Berat","Prime Beer & Cocktail Bar, Berat",{}),
 ("sight","Museo Iconográfico Onufri",["cultural"],"Los iconos de Onufri y su escuela, con su famoso rojo, en la catedral de la Dormición dentro del castillo. Cierra los lunes.","Onufri Iconographic Museum Berat","Muzeu Kombëtar Ikonografik Onufri, Berat",{"kind":"museo"}),
]
C["sarande"] = [
 ("desayuno","LuLu Cafe (Sarandë)",["gastro"],"De los mejor valorados de Sarandë para desayunar y tomar café.","LuLu Cafe Saranda","LuLu Cafe, Sarandë",{}),
 ("desayuno","ZUM cafe (Sarandë)",["gastro"],"Café para desayunar; para el byrek, mejor una panadería.","ZUM cafe Saranda","ZUM, Sarandë",{}),
 ("comida","Oda e Babës",["gastro"],"Cocina albanesa tradicional.","Oda e Babes Saranda","Oda e Babës, Sarandë",{}),
 ("comida","Mare Nostrum Cuisine",["gastro","romantico"],"De los restaurantes que recomienda Fodor's en Sarandë.","Mare Nostrum Saranda","Mare Nostrum, Sarandë",{}),
 ("cena","Restaurant Harmony (Sarandë)",["gastro"],"Otra de las recomendaciones de Fodor's para cenar.","Harmony restaurant Saranda","Harmony, Sarandë",{}),
 ("copas","Wine Bar Kristiano",["romantico","foto"],"Bar de vinos en la colina detrás de la ciudad, con la bahía a los pies al atardecer.","Wine Bar Kristiano Saranda","Kristiano, Sarandë",{}),
]
ADD = ["hallstatt", "kotor", "berat", "sarande"]
CENTER = {"hallstatt": (47.5622, 13.6493), "kotor": (42.4247, 18.7712), "berat": (40.7058, 19.9522), "sarande": (39.8756, 20.0053)}
TITLE = "profundidad en Hallstatt, Kotor, Berat y Sarandë"
PATCHES = []
EXTRA_JS = r'''CLOSED.push([/^museo iconogr[aá]fico onufri$/i,1,"los lunes"]);
HOURS.unshift([/^museo del patrimonio mundial de hallstatt$/i,"10:00","18:00","15:00"]);'''
