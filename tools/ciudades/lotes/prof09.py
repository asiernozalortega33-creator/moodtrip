# Profundidad 09 (dic. 2026): La Haya, Tesalónica, Český Krumlov, Karlovy Vary y Gotemburgo (hoja de ruta, etapa 2).
# Fuentes: Spotted by Locals (2025) y Culture Trip (La Haya: Huppeldepub, café marrón del centro; Pompernikkel; Papan),
# Fodor's (Bodega de Posthoorn, en el centro).
# Protothema/Cantina (ene. 2025: To Neon en Ano Ladadika desde 1970; Giannis junto a la Torre Blanca, abierto hasta
# tarde), Culture Trip (ERGON Agora), National Geographic Traveller (abr. 2025).
# ckrumlov.info (Café Kolektiv de 8 a 12; Kavárna Linecká), In Your Pocket (Krčma U Dwau Maryí, Cikánská jizba,
# Krčma Barbakán).
# Lonely Planet (Karlovy Vary: Tusculum, «la mejor opción para comer o cenar», producto local; el restaurante del hotel
# Promenáda, en listas de lo mejor de Chequia), Wanderlog (Le Marché).
# Time Out y goteborg.com (Feskekôrka reabierta en 2024: tres restaurantes, bar y barra de ostras), Thatsup (Heurlins,
# Konditori Kampanilen).
C = {}
C["lahaya"] = [
 ("copas","Huppeldepub",["fiesta","cultural"],"Café marrón de los de siempre en el centro, con clientela mezclada y charlatana.","Huppeldepub Den Haag","Huppeldepub, Den Haag",{}),
 ("comida","Bodega de Posthoorn",["gastro"],"Clásico del centro, en el Lange Voorhout.","Bodega de Posthoorn Den Haag","De Posthoorn, Den Haag",{}),
 ("desayuno","Pompernikkel",["gastro"],"Panadería artesana en el Regentessekwartier: café y bollería para la mañana.","Pompernikkel Den Haag","Pompernikkel, Den Haag",{}),
 ("desayuno","Papan (La Haya)",["gastro","relax"],"En el puerto de Scheveningen: buen café, sándwiches de queso a la plancha y hamburguesas de desayuno; amplio y tranquilo.","Papan Den Haag","Papan, Den Haag",{}),
]
C["tesalonica"] = [
 ("desayuno","To Neon (Ano Ladadika)",["gastro"],"Bougatsa de las mejores de la ciudad, de la familia Koufoutakis desde 1970.","To Neon bougatsa Thessaloniki","Το Νέον, Θεσσαλονίκη",{}),
 ("desayuno","Bougatsa Giannis",["gastro"],"Junto a la Torre Blanca y abierta hasta tarde; hay quien dice que es la mejor.","Bougatsa Giannis Thessaloniki","Μπουγάτσα Γιάννης, Θεσσαλονίκη",{}),
 ("comida","ERGON Agora",["gastro"],"Mercado y restaurante de producto griego, también para un desayuno moderno.","Ergon Agora Thessaloniki","Ergon Agora, Thessaloniki",{}),
]
C["ceskykrumlov"] = [
 ("desayuno","Café Kolektiv",["gastro"],"Desayunos de 8 a 12.","Cafe Kolektiv Cesky Krumlov","Kolektiv, Český Krumlov",{}),
 ("desayuno","Kavárna Linecká",["gastro"],"Platos de desayuno y café de especialidad, de 9 a 12.","Kavarna Linecka Cesky Krumlov","Linecká, Český Krumlov",{}),
 ("comida","Krčma U Dwau Maryí",["gastro","cultural"],"Taberna a la orilla del Moldava con cocina de aire medieval.","Krcma U Dwau Maryi","U Dwau Maryí, Český Krumlov",{}),
 ("cena","Cikánská jizba",["gastro","fiesta"],"Taberna pequeña de cocina checa y gitana.","Cikanska jizba Cesky Krumlov","Cikánská jizba, Český Krumlov",{}),
 ("cena","Krčma Barbakán",["gastro","romantico"],"Taberna en la torre de la antigua muralla, con terraza sobre el río.","Krcma Barbakan Cesky Krumlov","Barbakán, Český Krumlov",{}),
]
C["karlovyvary"] = [
 ("comida","Tusculum (Karlovy Vary)",["gastro"],"La mejor opción para comer o cenar según Lonely Planet, con producto local.","Tusculum Karlovy Vary","Tusculum, Karlovy Vary",{}),
 ("cena","Restaurace Promenáda",["gastro","romantico"],"El restaurante del hotel Promenáda, en listas de lo mejor de Chequia.","Restaurace Promenada Karlovy Vary","Promenáda, Karlovy Vary",{"lux":True}),
 ("cena","Le Marché (Karlovy Vary)",["gastro"],"De los favoritos de la ciudad para cenar.","Le Marche Karlovy Vary","Le Marché, Karlovy Vary",{}),
]
C["gotemburgo"] = [
 ("comida","Feskekôrka",["gastro","cultural"],"La «iglesia del pescado», reabierta en 2024: puestos, tres restaurantes, bar y barra de ostras.","Feskekorka Goteborg","Feskekôrka, Göteborg",{"kind":"mercado"}),
 ("desayuno","Heurlins",["gastro"],"Café y pastelería para la fika.","Heurlins Goteborg","Heurlins, Göteborg",{}),
 ("desayuno","Konditori Kampanilen",["gastro"],"Pastelería clásica de Gotemburgo.","Kampanilen Goteborg","Kampanilen, Göteborg",{}),
]
ADD = ["lahaya", "tesalonica", "ceskykrumlov", "karlovyvary", "gotemburgo"]
CENTER = {"lahaya": (52.0799, 4.3113), "tesalonica": (40.6325, 22.9409), "ceskykrumlov": (48.8109, 14.3152), "karlovyvary": (50.2266, 12.8818), "gotemburgo": (57.7056, 11.9670)}
TITLE = "profundidad en La Haya, Tesalónica, Český Krumlov, Karlovy Vary y Gotemburgo"
PATCHES = []
EXTRA_JS = r''''''
