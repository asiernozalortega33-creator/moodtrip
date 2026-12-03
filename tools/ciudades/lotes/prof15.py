# Profundidad 15 (dic. 2026): huecos de mesa en Nueva York, Múnich, Viena, Copenhague, Estambul y Cracovia
# (hoja de ruta, etapa 2). Zonas que señaló tests/huecos.js: Grand Central; el Jardín Inglés y BMW Welt; la catedral
# de San Esteban; Østerbro y la Sirenita; Balat; Zabłocie y la fábrica de Schindler.
# Fuentes: MTA «Your complete guide to eating and drinking in Grand Central Terminal», Le Pain Quotidien, Foursquare
# (Pershing Square Café, frente a Grand Central).
# Mit Vergnügen München (2026: Café Reitschule junto al Jardín Inglés; Tante Emma) y la Guía Michelin y Falstaff
# (Bavarie en BMW Welt, Am Olympiapark 1, menú de mediodía; M1 en el Museo BMW, de martes a domingo de 10 a 18).
# wien.info y Falstaff (Griechenbeisl, de las posadas más antiguas; Hopferl en la Naglergasse, de 11 a 22).
# Visit Copenhagen, Suitcase y Pocket Wanderings (Ø12 en Øster Farimagsgade 12b, abierto todo el año; Café Bopa;
# Wulff & Konstali en Blegdamsvej 78).
# Spotted by Locals (feb. 2025) y Culture Trip (Balat: Velvet Cafe, con jardín; Forno Balat, desayuno abierto y
# lahmacun; Balatkapı).
# In Your Pocket (Cracovia: Knitted Coffee en Przemysłowa 4, desayunos hasta las 16:00; Zabłocie 13).
C = {}
C["nuevayork"] = [
 ("desayuno","Pershing Square Café",["gastro"],"Desayuno clásico frente a Grand Central: tortitas y huevos Benedict; mejor con reserva.","Pershing Square Cafe New York","Pershing Square, East 42nd Street, New York",{}),
 ("desayuno","Le Pain Quotidien (Grand Central)",["gastro"],"Panadería-café ecológica a dos pasos de la estación.","Le Pain Quotidien Grand Central","16 East 44th Street, New York",{}),
]
C["munich"] = [
 ("desayuno","Café Reitschule",["gastro","relax"],"En el borde del Jardín Inglés, con vistas a la antigua escuela de equitación y tartas de su pastelería.","Cafe Reitschule Munchen","Café Reitschule, München",{}),
 ("desayuno","Tante Emma (Schwabing)",["gastro"],"Desayunos en un local de aire retro, saliendo del Jardín Inglés.","Tante Emma Schwabing","Tante Emma, München",{}),
 ("comida","Bavarie (BMW Welt)",["gastro"],"Cocina bávaro-francesa en BMW Welt, con menú de mediodía y terraza al Parque Olímpico.","Bavarie BMW Welt","Bavarie, Am Olympiapark 1, München",{}),
 ("comida","M1 (Museo BMW)",["gastro"],"Informal, frente al Museo BMW; de martes a domingo de 10 a 18.","M1 BMW Museum restaurant","M1, BMW Museum, München",{}),
]
C["viena"] = [
 ("cena","Griechenbeisl",["gastro","cultural"],"De las posadas más antiguas de Viena: cocina vienesa en un ambiente histórico; mejor reservar.","Griechenbeisl Wien","Griechenbeisl, Wien",{}),
 ("cena","Hopferl",["gastro"],"En la tranquila Naglergasse, entre el Hofburg y San Esteban: cocina vienesa de siempre, de 11 a 22.","Hopferl Wien Naglergasse","Hopferl, Naglergasse, Wien",{}),
]
C["copenhague"] = [
 ("desayuno","Ø12",["gastro","relax"],"Café acogedor de Østerbro, abierto todos los días del año y sin reserva.","O12 cafe Copenhagen","Øster Farimagsgade 12B, København",{}),
 ("desayuno","Café Bopa",["gastro"],"Café muy animado de Østerbro.","Cafe Bopa Copenhagen","Café Bopa, København",{}),
 ("desayuno","Wulff & Konstali (Østerbro)",["gastro"],"Desayuno y un bollo danés para el paseo por Østerbro.","Wulff Konstali Blegdamsvej","Blegdamsvej 78, København",{}),
]
C["estambul"] = [
 ("desayuno","Velvet Cafe (Balat)",["gastro","relax"],"Café vintage con jardín y desayuno casero; poco sitio.","Velvet Cafe Balat Istanbul","Velvet Cafe, Balat, İstanbul",{}),
 ("comida","Forno Balat",["gastro"],"Desayuno abierto por la mañana; luego pizza, lahmacun y pide.","Forno Balat Istanbul","Forno, Balat, İstanbul",{}),
 ("desayuno","Balatkapı",["gastro"],"Desayuno turco completo: huevos, quesos, miel en panal, mermeladas y aceitunas.","Balatkapi Restaurant Cafe","Balatkapı, Balat, İstanbul",{}),
]
C["cracovia"] = [
 ("desayuno","Knitted Coffee (Zabłocie)",["gastro"],"Junto a la fábrica de Schindler: abre temprano y sirve desayunos hasta las 16:00.","Knitted Coffee Zablocie Krakow","Przemysłowa 4, Kraków",{}),
 ("comida","Zabłocie 13",["gastro"],"Restaurante de barrio en Podgórze con menú de mediodía entre semana.","Zablocie 13 Krakow","Zabłocie 13, Kraków",{}),
]
ADD = ["nuevayork", "munich", "viena", "copenhague", "estambul", "cracovia"]
CENTER = {"nuevayork": (40.7580, -73.9855), "munich": (48.1374, 11.5755), "viena": (48.2082, 16.3738), "copenhague": (55.6761, 12.5683), "estambul": (41.0082, 28.9784), "cracovia": (50.0614, 19.9366)}
TITLE = "huecos de mesa en Nueva York, Múnich, Viena, Copenhague, Estambul y Cracovia"
PATCHES = []
EXTRA_JS = r''''''
