# Mesa y noche 08 (dic. 2026): Oxford, York y Glasgow.
# Fuentes: The Good Food Guide «A chef's guide to Oxford», Culture Trip, Daily Info, Great British Chefs, Brandt,
# Country & Town House (Oxford); The Good Food Guide «Where to eat in York», Olive Magazine, Time Out York (2025),
# Square Meal (ago. 2025), Michelin (York); The Scotsman «West End», Fodor's, Hardens, Design My Night (oct. 2025),
# Michelin (Glasgow).
C = {}
C["oxford"] = [
 ("desayuno","Georgina's",["gastro"],"Café diminuto en una buhardilla del Covered Market, el favorito de los estudiantes: huevos revueltos con salmón y café de filtro.","Georginas Oxford Covered Market","Covered Market, Oxford",{}),
 ("desayuno","Brown's Café",["gastro"],"Café sin adornos del Covered Market para un desayuno inglés contundente.","Browns Cafe Covered Market Oxford","Brown's Café, Oxford",{}),
 ("comida","The Old Bookbinders",["gastro"],"Pub de Jericho con comida de pub clásica a buen precio.","Old Bookbinders Oxford","Old Bookbinders, Oxford",{}),
 ("cena","The Magdalen Arms",["gastro"],"De los mejores gastropubs de Oxford: platos contundentes con producto de la zona.","Magdalen Arms Oxford","Magdalen Arms, Oxford",{}),
 ("cena","Pierre Victoire Bistrot",["gastro","romantico"],"Bistró francés que sale en todas las listas de Oxford.","Pierre Victoire Oxford","Pierre Victoire, Oxford",{}),
 ("copas","The Half Moon (Oxford)",["fiesta"],"Pub irlandés pequeño con folk en directo los miércoles y domingos hasta tarde.","Half Moon pub Oxford","Half Moon, Oxford",{}),
]
C["york"] = [
 ("desayuno","Brew and Brownie",["gastro"],"En Museum Street, famoso por sus torres de tortitas para desayunar.","Brew and Brownie York","Brew & Brownie, York",{}),
 ("desayuno","Partisan (York)",["gastro"],"Café de aire de bosque en Micklegate con desayunos todo el día; el mejor brunch para Olive Magazine.","Partisan York","Partisan, Micklegate, York",{}),
 ("comida","Shambles Market",["gastro","compras"],"El mercado junto a las Shambles: puestos de comida de todo el mundo y buen café en Dark Horse.","Shambles Market York","Shambles Market, York",{"kind":"mercado"}),
 ("comida","Shambles Sausage and Pie Company",["gastro"],"Las mejores pork pies de York; ve temprano para pillarlas calientes.","Shambles pie company York","Sausage & Pie Company, York",{}),
 ("cena","Skosh",["gastro","romantico"],"Cocina muy cuidada y buen ambiente, de los restaurantes con más fama de York.","Skosh York","Skosh, York",{}),
 ("cena","The Star Inn the City",["gastro","romantico"],"Terraza sobre el río Ouse con las mejores vistas al agua.","Star Inn the City York","Star Inn the City, York",{}),
 ("copas","The Fat Badger",["fiesta"],"Pub histórico en High Petergate, junto a la catedral.","Fat Badger York","The Fat Badger, York",{}),
 ("copas","Spark (Piccadilly)",["fiesta"],"Pub diminuto de madera de la época eduardiana, con chimenea y cervezas de barril.","Spark pub York","Spark, Piccadilly, York",{}),
]
C["glasgow"] = [
 ("desayuno","Café Gandolfi",["gastro"],"En Albion Street (Merchant City): desayuno escocés completo y haggis con neeps and tatties.","Cafe Gandolfi Glasgow","Café Gandolfi, Glasgow",{}),
 ("desayuno","Nardini's (Byres Road)",["gastro"],"Café del West End para un café en la terraza o un desayuno grande.","Nardinis Byres Road Glasgow","Nardini's, Byres Road, Glasgow",{}),
 ("comida","Mother India's Cafe",["gastro"],"Raciones de cocina india en Finnieston, elegido por Fodor's.","Mother Indias Cafe Glasgow","Mother India's Cafe, Glasgow",{}),
 ("cena","Crabshakk",["gastro","romantico"],"Marisquería pequeña y animada de Finnieston, en Argyle Street.","Crabshakk Glasgow","Crabshakk, Glasgow",{}),
 ("cena","Cail Bruich",["gastro","romantico"],"Pescado escocés con técnica, en Great Western Road; estrella Michelin. Reserva.","Cail Bruich Glasgow","Cail Bruich, Glasgow",{"lux":True}),
 ("copas","Saramago Café Bar",["fiesta","cultural"],"El café-bar del CCA (centro de arte contemporáneo) en Sauchiehall Street.","Saramago CCA Glasgow","Saramago, Glasgow",{}),
]
ADD = ["oxford", "york", "glasgow"]
CENTER = {"oxford": (51.7520, -1.2577), "york": (53.9590, -1.0815), "glasgow": (55.8609, -4.2514)}
TITLE = "mesa y noche en Oxford, York y Glasgow"
PATCHES = []
EXTRA_JS = r'''BOOK.push([/^cail bruich$/i,"semanas","estrella Michelin"]);'''
