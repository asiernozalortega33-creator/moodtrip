# Profundidad 07 (dic. 2026): Bled, Malmö, Coímbra, Évora y Chisináu hacia su mínimo (hoja de ruta, etapa 2).
# Fuentes: Holiday Hypermarket y Fodor's (Bled: restaurante del castillo con la entrada incluida; Berc; Starkl, antes
# Pension Mlino; Gostilna Murka), Wanderlog (Art Cafe Bar, Pub Bled Troha).
# Time Out, Visit Sweden, Anders Husa y Culture Trip (Malmö: Ruths, Bib Gourmand; Saltimporten Canteen en el antiguo
# almacén de sal del muelle; Malmö Saluhall con Papi; Dubbel Dubbel; Julie, bar de vinos).
# Rough Guides, Wanderlog (oct. 2025) (Coímbra: Pastelaria Universidade, Café Santa Cruz con fado de Coímbra,
# bufé del Museo Machado de Castro, cerrado los lunes).
# National Geographic (oct. 2025), Lonely Planet y Devour Tours (Évora: Pão de Rala y Pastelaria Violeta con dulces de
# convento, Oficina, Vinarium frente al mercado).
# Spotted by Locals (2025) y Wanderlog (Chisináu: Crosta, Keks, Madam Wong, Craft Baza).
C = {}
C["bled"] = [
 ("comida","Restaurante del castillo de Bled",["gastro","romantico"],"Comer en el castillo incluye la entrada; platos principales de 20 a 30 € con el lago a los pies.","Bled Castle restaurant","Bled Castle restaurant, Bled",{"lux":True}),
 ("cena","Restavracija Berc",["gastro","romantico"],"De los restaurantes más asentados y respetados de Bled.","Restavracija Berc Bled","Berc, Bled",{"lux":True}),
 ("cena","Gostilna Murka",["gastro"],"Gostilna de siempre con cocina tradicional eslovena.","Gostilna Murka Bled","Gostilna Murka, Bled",{}),
 ("copas","Art Cafe Bar (Bled)",["fiesta","relax"],"Café-bar de los favoritos de Bled.","Art Cafe Bled","Art Cafe, Bled",{}),
 ("copas","Pub Bled Troha",["fiesta"],"El pub de Bled para una cerveza.","Pub Troha Bled","Troha, Bled",{}),
]
C["malmo"] = [
 ("comida","Saltimporten Canteen",["gastro"],"Comida nórdica en el muelle, en un antiguo almacén de sal (Bib Gourmand).","Saltimporten Canteen Malmo","Saltimporten, Malmö",{}),
 ("comida","Malmö Saluhall",["gastro"],"El mercado gastronómico para comer tarde o cenar pronto (cierra temprano), con la pasta fresca de Papi.","Malmo Saluhall","Malmö Saluhall, Malmö",{"kind":"mercado"}),
 ("comida","Ruths (Malmö)",["gastro"],"Bistró con Bib Gourmand: desayuno, comida y cena de cocina europea moderna.","Ruths Malmo","Ruths, Malmö",{}),
 ("copas","Dubbel Dubbel",["fiesta"],"Buena carta de cervezas y cócteles.","Dubbel Dubbel Malmo","Dubbel Dubbel, Malmö",{}),
 ("copas","Julie (Malmö)",["gastro","romantico"],"De los bares de vinos con más éxito de Malmö.","Julie wine bar Malmo","Julie, Malmö",{}),
]
C["coimbra"] = [
 ("desayuno","Pastelaria Universidade",["gastro"],"Junto a la entrada de la universidad: bollería y menú de mediodía a buen precio.","Pastelaria Universidade Coimbra","Pastelaria Universidade, Coimbra",{}),
 ("desayuno","Café Santa Cruz",["gastro","cultural"],"Café histórico en una antigua iglesia junto al monasterio de Santa Cruz; por la noche, fado de Coímbra.","Cafe Santa Cruz Coimbra","Café Santa Cruz, Coimbra",{}),
 ("comida","Museo Machado de Castro (cafetería)",["gastro","cultural"],"Bufé de mediodía con vistas a la Sé Velha; cierra los lunes.","Museu Machado de Castro Coimbra","Museu Nacional de Machado de Castro, Coimbra",{}),
]
C["evora"] = [
 ("desayuno","Pastelaria Conventual Pão de Rala",["gastro"],"Dulces de convento hechos con las recetas antiguas de las monjas, en una de las calles más estrechas.","Pao de Rala Evora","Pão de Rala, Évora",{}),
 ("desayuno","Pastelaria Violeta",["gastro"],"Otra casa de dulces conventuales de Évora.","Pastelaria Violeta Evora","Pastelaria Violeta, Évora",{}),
 ("copas","Oficina (Évora)",["fiesta","romantico"],"Bar escondido y oscuro, con ginebras locales y cócteles.","Oficina bar Evora","Oficina, Évora",{}),
 ("copas","Vinarium",["gastro","romantico"],"Vinos del Alentejo frente al mercado municipal.","Vinarium Evora","Vinarium, Évora",{}),
]
C["chisinau"] = [
 ("desayuno","Crosta",["gastro"],"Panadería artesana para desayunar con pan recién hecho.","Crosta Chisinau","Crosta, Chișinău",{}),
 ("desayuno","Keks (Chisináu)",["gastro"],"Gofres y dulces para un desayuno en familia.","Keks Chisinau","Keks, Chișinău",{}),
 ("cena","Madam Wong",["gastro"],"La mejor cocina asiática de Chisináu, según la gente de aquí.","Madam Wong Chisinau","Madam Wong, Chișinău",{}),
 ("copas","Craft Baza",["fiesta","gastro"],"Bar de cerveza artesana.","Craft Baza Chisinau","Craft Baza, Chișinău",{}),
]
ADD = ["bled", "malmo", "coimbra", "evora", "chisinau"]
CENTER = {"bled": (46.3683, 14.1146), "malmo": (55.6050, 13.0038), "coimbra": (40.2033, -8.4103), "evora": (38.5714, -7.9087), "chisinau": (47.0105, 28.8638)}
TITLE = "profundidad en Bled, Malmö, Coímbra, Évora y Chisináu"
PATCHES = []
EXTRA_JS = r'''CLOSED.push([/^museo machado de castro \(cafeter[ií]a\)$/i,1,"los lunes"]);'''
