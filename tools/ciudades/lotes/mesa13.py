# Mesa y noche 13 (dic. 2026): Alicante, Toulouse, Sorrento y Mánchester.
# Fuentes: Guía Michelin «Alacant: dónde comer» (may. 2025), elDiario.es, Hola, Barceló, Directo al Paladar (Alicante);
# Gault&Millau «Où manger un bon cassoulet» (2025), L'Itinéraire, Lonely Planet (dic. 2025) en Toulouse; Culture Trip,
# The Tour Guy, Hotels.com, Michelin (Il Buco) en Sorrento; Time Out Manchester, Design My Night, Manchester's
# Finest, Mancunion (may. 2025) en Mánchester.
C = {}
C["alicante"] = [
 ("comida","Nou Manolín",["gastro"],"De los restaurantes más premiados de Alicante: barra de producto y arroces.","Nou Manolin Alicante","Nou Manolín, Alicante",{}),
 ("comida","Dársena",["gastro","romantico"],"Arroces en el puerto, uno de los restaurantes del sello «Alicante Ciudad del Arroz».","Darsena Alicante paella","Dársena, Alicante",{}),
 ("cena","La Taberna del Gourmet",["gastro"],"Tapas elaboradas, recomendada por la Guía Michelin.","Taberna del Gourmet Alicante","La Taberna del Gourmet, Alicante",{}),
 ("cena","D'Tablas",["gastro","fiesta"],"Tapas y caña rápidas, llenas de gente de aquí.","DTablas Alicante","D'Tablas, Alicante",{}),
 ("cena","Monastrell",["gastro","romantico"],"Estrella Michelin en el puerto. Reserva.","Monastrell Alicante","Monastrell, Alicante",{"lux":True}),
]
C["toulouse"] = [
 ("comida","Marché Victor Hugo",["gastro","compras"],"El mercado cubierto: salchicha de Toulouse cruda en los charcuteros y, arriba, restaurantes de mercado a mediodía.","Marche Victor Hugo Toulouse","Marché Victor Hugo, Toulouse",{"kind":"mercado"}),
 ("cena","Le Bibent",["gastro","romantico"],"Gran café histórico de la plaza del Capitolio, de los que recomiendan para el cassoulet.","Le Bibent Toulouse","Le Bibent, Toulouse",{}),
 ("cena","Chez Émile",["gastro"],"Cassoulet en la plaza Saint-Georges, de los que recomienda la gente de Toulouse.","Chez Emile Toulouse","Chez Émile, Toulouse",{}),
 ("cena","La Cave au Cassoulet",["gastro"],"Casa especializada en cassoulet.","Cave au Cassoulet Toulouse","La Cave au Cassoulet, Toulouse",{}),
]
C["sorrento"] = [
 ("comida","Trattoria Da Emilia",["gastro","romantico"],"Trattoria familiar abierta en los años 50 en Marina Grande, cuando aún era puerto de pescadores; siéntate fuera.","Trattoria da Emilia Marina Grande","Da Emilia, Marina Grande, Sorrento",{}),
 ("cena","L'Antica Trattoria (Sorrento)",["gastro","romantico"],"En el casco histórico, con terraza bajo una parra; recomendada por la Guía Michelin.","Antica Trattoria Sorrento","L'Antica Trattoria, Sorrento",{}),
 ("cena","'O Parrucchiano La Favorita",["gastro","romantico"],"Restaurante histórico con un gran jardín-terraza de limoneros; buena langosta.","O Parrucchiano Sorrento","'O Parrucchiano, Sorrento",{}),
 ("cena","Il Buco (Sorrento)",["gastro","romantico"],"Estrella Michelin en una antigua bodega de monasterio. Reserva.","Il Buco Sorrento","Il Buco, Sorrento",{"lux":True}),
 ("cena","Trattoria dei Mori",["gastro","fiesta"],"Donde se juntan la cocina de Sorrento y la música.","Trattoria dei Mori Sorrento","Trattoria dei Mori, Sorrento",{}),
]
C["manchester"] = [
 ("desayuno","Koffee Pot",["gastro"],"Desayuno inglés de los de siempre en Oldham Street, junto a Stevenson Square.","Koffee Pot Manchester","Koffee Pot, Manchester",{}),
 ("desayuno","Evelyn's Café Bar",["gastro"],"Brunch informal del Northern Quarter de día.","Evelyns Manchester","Evelyn's, Manchester",{}),
 ("comida","Mackie Mayor",["gastro","fiesta"],"Mercado de comida en un antiguo mercado de carne victoriano del Northern Quarter.","Mackie Mayor Manchester","Mackie Mayor, Manchester",{"kind":"mercado"}),
 ("cena","El Capo",["gastro","fiesta"],"El mejor mexicano del Northern Quarter según las guías.","El Capo Manchester","El Capo, Manchester",{}),
 ("cena","Cottonopolis",["gastro","romantico"],"El restaurante más cuidado del Northern Quarter, en un edificio protegido.","Cottonopolis Manchester","Cottonopolis, Manchester",{}),
 ("copas","Shack Bar & Grill",["fiesta"],"Restaurante y bar de cócteles en dos plantas, con brunch de cócteles sin límite.","Shack Bar Grill Manchester","Shack, Manchester",{}),
]
ADD = ["alicante", "toulouse", "sorrento", "manchester"]
CENTER = {"alicante": (38.3452, -0.4810), "toulouse": (43.6045, 1.4440), "sorrento": (40.6263, 14.3758), "manchester": (53.4808, -2.2426)}
TITLE = "mesa y noche en Alicante, Toulouse, Sorrento y Mánchester"
PATCHES = []
EXTRA_JS = r'''BOOK.push([/^monastrell$/i,"unos días antes",""],[/^il buco \(sorrento\)$/i,"unos días antes",""]);'''
