# Lote 41b: mesa y noche para Lárnaca, Zadar y Rovinj (dic. 2026). Solo AÑADE sitios a guías que ya existen.
# Fuentes: Time Out Croatia (Zadar restaurant guide; Rovinj nightlife, bar and café guide), Fodor's, Lonely Planet,
# Wanderlog (listas actualizadas en 2025-2026), Mercure local guide (Lárnaca), Afar (Stou Rousha), Cyprus Mail (Zenon).
# Regla: sale en una guía reciente y está en OpenStreetMap (geo.py); Valentino (Rovinj) fuera: Wanderlog lo da
# «temporalmente cerrado» en oct. 2025.
C = {}
C["larnaca"] = [
 ("comida","Stou Rousha",["gastro"],"Taberna chipriota en una calle arbolada detrás del ayuntamiento: meze casero, souvlaki y halloumi a la parrilla.","Stou Rousha Larnaca","Stou Rousha, Larnaca",{}),
 ("cena","Zenon Tavern",["gastro"],"Taberna de siempre a un paseo del centro, de las que hacen meze completo de carne o de pescado; ve con hambre.","Zenon Tavern Larnaca","Zenon Tavern, Larnaca",{}),
 ("cena","To Arxontikon (Finikoudes)",["gastro","romantico"],"Cocina griega en una casa antigua frente al paseo de las palmeras; buena para cenar con el mar delante.","Arxontikon Larnaca","Arxontikon, Larnaca",{}),
 ("comida","Sawa (Lárnaca)",["gastro"],"Meze libanés y egipcio: hummus, falafel y parrilla, para cambiar de la taberna chipriota.","Sawa Larnaca Lebanese","Sawa, Larnaca",{}),
]
C["zadar"] = [
 ("comida","Konoba Dalmatina (Zadar)",["gastro"],"Taberna dálmata pequeña en la calle Kovačka; suele haber cola: ve pronto o pide mesa fuera.","Konoba Dalmatina Zadar","Kovačka 10, Zadar",{}),
 ("comida","Pet Bunara",["gastro"],"Cocina dálmata de «slow food» junto a la plaza de los Cinco Pozos, con más de 40 años en la ciudad.","Pet Bunara Zadar","Pet Bunara, Zadar",{}),
 ("cena","Foša",["gastro","romantico"],"Pescado y marisco en una terraza junto a la puerta del puerto pequeño (Foša), recomendado por la Guía Michelin.","Fosa restaurant Zadar","Foša, Zadar",{"lux":True}),
 ("cena","Kaštel (Hotel Bastion)",["gastro","romantico"],"Pescado dálmata y menú degustación en los baluartes medievales del Hotel Bastion; recomendado por la Guía Michelin. Reserva.","Hotel Bastion Zadar","Hotel Bastion, Zadar",{"lux":True}),
 ("cena","Konoba Martinac",["gastro"],"Taberna sencilla de la ciudad vieja con pescado a la parrilla y vino de la zona en mesas compartidas.","Konoba Martinac Zadar","Konoba Martinac, Zadar",{}),
 ("copas","Bar de las murallas de Zadar",["fiesta","romantico"],"Cócteles arriba de las murallas de la ciudad vieja, mirando al canal del puerto.","Zadar old town walls bar","The Garden Lounge, Zadar",{}),
]
C["rovinj"] = [
 ("comida","Veli Jože",["gastro"],"Konoba istriana de toda la vida en el puerto, llena de trastos antiguos: pasta istriana, trufa y pescado.","Veli Joze Rovinj","Veli Jože, Rovinj",{}),
 ("cena","Puntulina",["gastro","romantico"],"Pescado y carne en terrazas sobre las rocas de la ciudad vieja, con carta larga de vinos de Istria. Reserva para la puesta de sol.","Puntulina Rovinj","Puntulina, Rovinj",{"lux":True}),
 ("cena","Giannino (Rovinj)",["gastro"],"Restaurante de pescado de los de siempre en una callejuela de la ciudad vieja.","Giannino Rovinj","Giannino, Rovinj",{}),
 ("copas","Mediterraneo Cocktail Bar",["fiesta","romantico"],"Cojines sobre las rocas de la ciudad vieja, al borde del agua: el sitio para la copa del atardecer.","Mediterraneo bar Rovinj","Mediterraneo, Rovinj",{}),
 ("desayuno","Augusto Coffee Shop",["gastro"],"Café de especialidad para empezar el día en la ciudad vieja.","Augusto coffee Rovinj","Augusto, Rovinj",{}),
 ("atardecer","Rocas de la calle Svetog Križa",["romantico","foto"],"La orilla rocosa del lado oeste de la ciudad vieja, bajo Santa Eufemia: aquí se ve el sol caer en el mar.","Rovinj sunset old town rocks","Ulica Svetog Križa, Rovinj",{"kind":"mirador"}),
]
ADD = ["larnaca", "zadar", "rovinj"]
CENTER = {"larnaca": (34.9167, 33.6333), "zadar": (44.1157, 15.2244), "rovinj": (45.0812, 13.6387)}
TITLE = "mesa y noche en Lárnaca, Zadar y Rovinj"
PATCHES = []
EXTRA_JS = r'''BOOK.push([/^kaštel \(hotel bastion\)$/i,"unos días antes","menú degustación"],[/^puntulina$/i,"un día antes en verano","pide mesa en la terraza para el atardecer"]);'''
