# Mesa y noche 01 (dic. 2026): Catania, Bath, Cork y Dresde tenían solo monumentos.
# Fuentes: Fodor's, Italy Segreta, Gambero Rosso, italia.it (Catania Ruffiana), Lonely Planet (Catania);
# Time Out Bath, The Good Food Guide «Bath on a plate», Wanderlog (Bath); The Irish Road Trip, Lonely Planet,
# Afar (Farmgate), Culture Trip, purecork.ie (Cork); Wanderlog, Culture Trip, AO Hostels (may. 2025), Merian,
# Michelin 2025 (Genuss Atelier) en Dresde.
C = {}
C["catania"] = [
 ("desayuno","Comis Ice Cafè",["gastro"],"Granita (de pistacho o de naranja sanguina) con brioche col tuppo en la plaza Bellini; abre a las 7.","Comis Ice Cafe Catania granita","Piazza Vincenzo Bellini 8, Catania",{}),
 ("desayuno","Bar Pasticceria Prestipino",["gastro"],"Granita y café de pie en la barra, en la plaza del Duomo, más barato que sentado.","Prestipino Catania","Prestipino, Piazza Duomo, Catania",{}),
 ("comida","Pasticceria Savia",["gastro"],"Arancini de ragú de los mejores de Catania (aquí son en punta, como el Etna).","Pasticceria Savia arancini","Savia, Via Etnea, Catania",{}),
 ("comida","Trattoria del Cavaliere",["gastro"],"Trattoria catanesa de raciones enormes y precios de estudiante: pasta al pistacho e involtini.","Trattoria del Cavaliere Catania","Trattoria del Cavaliere, Catania",{}),
 ("cena","Trattoria da Achille",["gastro"],"Trattoria histórica en una antigua carnicería de la Via Plebiscito, llena de gente del barrio.","Trattoria da Achille Catania","Trattoria da Achille, Catania",{}),
 ("cena","Catania Ruffiana",["gastro"],"Cocina siciliana rústica y tradicional en la Via Aloi.","Catania Ruffiana trattoria","Via Aloi, Catania",{}),
 ("copas","Vermut (Catania)",["fiesta","gastro"],"El sitio del aperitivo: con la copa te llenan la mesa de arancini, pizzette y croquetas.","Vermut Catania aperitivo","Vermut, Catania",{}),
]
C["bath"] = [
 ("desayuno","Kingsmead (Bath)",["gastro"],"El mejor desayuno de todo el día de Bath según The Good Food Guide; pide el Kingsmead Big Breakfast.","Kingsmead Bath breakfast","Kingsmead Square, Bath",{}),
 ("desayuno","Boston Tea Party (Alfred Street)",["gastro"],"Café de brunch en Alfred Street, junto a las Assembly Rooms.","Boston Tea Party Bath","Boston Tea Party, Alfred Street, Bath",{}),
 ("comida","Hall & Woodhouse (Bath)",["gastro","relax"],"Pub grande en un edificio georgiano de Old King Street, con terraza.","Hall and Woodhouse Bath","Hall & Woodhouse, Bath",{}),
 ("cena","The Scallop Shell",["gastro"],"Fish and chips y pescado del día, de los mejor valorados de Bath.","Scallop Shell Bath","The Scallop Shell, Bath",{}),
 ("cena","The Elder",["gastro","romantico"],"Cocina británica de caza y producto local, recomendado por Time Out.","The Elder Bath","The Elder, Bath",{}),
 ("copas","Sub 13",["fiesta"],"Bar de cócteles en las bodegas de una casa georgiana de tres plantas.","Sub 13 Bath","Sub 13, Bath",{}),
 ("copas","Green Park Brasserie",["fiesta","gastro"],"Restaurante y bar de cócteles en la antigua estación de Green Park, con música en directo.","Green Park Brasserie Bath","Green Park Brasserie, Bath",{}),
]
C["cork"] = [
 ("desayuno","Farmgate Café",["gastro"],"En el piso de arriba del English Market: desayuno irlandés completo o sopa de pescado y estofado de cordero a mediodía.","Farmgate Cafe English Market","Farmgate Café, Cork",{}),
 ("desayuno","Café Gusto",["gastro"],"Desayunos completos y buen café en el centro.","Cafe Gusto Cork","Café Gusto, Cork",{}),
 ("comida","Elbow Lane",["gastro"],"Cervecería con ahumadero en Oliver Plunkett Street: carnes ahumadas y cerveza de la casa, cocina irlandesa moderna.","Elbow Lane Cork","Elbow Lane, Cork",{}),
 ("cena","Market Lane",["gastro"],"Cocina con producto del English Market en Oliver Plunkett Street; de los más recomendados para cenar.","Market Lane Cork","Market Lane, Cork",{}),
 ("copas","Blair's Inn",["fiesta"],"Pub con comida de pub y música irlandesa.","Blairs Inn Cork","Blair's Inn, Cork",{}),
]
C["dresde"] = [
 ("desayuno","Lloyd's Café & Bar",["gastro"],"El más reseñado para desayunar en la Neustadt: desayuno sajón o torrijas con salmón. Reserva, se llena.","Lloyds Dresden","Lloyd's, Dresden",{}),
 ("desayuno","PlanWirtschaft",["gastro"],"Bufé de desayuno en la Äußere Neustadt; el fin de semana, brunch con prosecco.","PlanWirtschaft Dresden","PlanWirtschaft, Dresden",{}),
 ("comida","Sophienkeller",["gastro","foto"],"Cocina sajona tradicional en una bodega abovedada de aire antiguo, junto al Zwinger.","Sophienkeller Dresden","Sophienkeller, Dresden",{}),
 ("cena","Watzke Ball- & Brauhaus",["gastro","fiesta"],"Fábrica de cerveza, salón de baile y restaurante de más de 100 años, de los que recomienda la gente de Dresde.","Watzke Brauhaus Dresden","Watzke, Dresden",{}),
 ("cena","Stresa (Dresde)",["gastro","romantico"],"Cocina sajona cuidada y bonita en el plato.","Stresa Dresden","Stresa, Dresden",{}),
 ("cena","Genuss Atelier",["gastro","romantico"],"Estrella Michelin desde 2025, en un sótano de la Neustadt. Reserva.","Genuss Atelier Dresden","Genuss-Atelier, Dresden",{"lux":True}),
]
ADD = ["catania", "bath", "cork", "dresde"]
CENTER = {"catania": (37.5027, 15.0873), "bath": (51.3811, -2.3590), "cork": (51.8985, -8.4756), "dresde": (51.0504, 13.7373)}
TITLE = "mesa y noche en Catania, Bath, Cork y Dresde"
PATCHES = []
EXTRA_JS = r'''BOOK.push([/^lloyd's caf[eé] & bar$/i,"un día antes","se llena por la mañana"],[/^genuss atelier$/i,"unos días antes",""]);'''
