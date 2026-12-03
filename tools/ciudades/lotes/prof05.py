# Profundidad 05 (dic. 2026): Budva, Ohrid, Andorra la Vella, Vaduz y Annecy hacia su mínimo (hoja de ruta, etapa 2).
# Fuentes: Journey With Ann y My Guide Montenegro (Budva: Café Kasper de primavera a diciembre, Noi Bakery en
# Dositijeva, Astoria dentro de las murallas), montenegro.org (panaderías).
# Lonely Planet, In Your Pocket y Wanderlog (Ohrid: Kadmo, Dolna Porta, Liquid Cafe, Dalga, Kajche).
# visitandorra.com, In Your Pocket y Kupi (Andorra la Vella: El Rana en Carrer de na Maria Pla, Bacco Wine Bar).
# tourismus.li (Vaduz: Esquire Bar & Bistro detrás del Kunstmuseum, Zwei Bar, New Castle), Fodor's y Trafalgar
# (mar. 2025; Hofkellerei del Príncipe en Feldstrasse 4, visitas con cita).
# Le Fooding (Les Baigneurs Café), annecy-ville.fr «Les meilleurs bars d'Annecy» (La Buvette du Marché, La Guinguette
# du Château, Le Vénitien), Gault&Millau 2026 (Boulangerie Aristide), Hotels.com (Le Petit Chalet, Café Brunet).
C = {}
C["budva"] = [
 ("desayuno","Café Kasper (Budva)",["gastro","relax"],"El café del casco antiguo con el mejor café de Budva y cruasanes con fama; abre de primavera a diciembre.","Cafe Kasper Budva","Kasper, Budva",{}),
 ("desayuno","Noi Bakery & Coffee",["gastro"],"Panadería artesana de masa madre en Dositijeva.","Noi Bakery Budva","Dositijeva 71, Budva",{}),
 ("comida","Astoria (Budva)",["gastro","romantico"],"Dentro de las murallas, con terraza sobre la playa Richardova Glava.","Astoria Budva restaurant","Astoria, Budva",{}),
 ("atardecer","Playa Richardova Glava",["relax","foto"],"La cala pegada a las murallas de la ciudad vieja, con el sol cayendo sobre el mar.","Richardova Glava Budva","Ričardova glava, Budva",{"kind":"playa"}),
]
C["ohrid"] = [
 ("desayuno","Kadmo Lounge Bar",["gastro","relax"],"Café a la orilla del lago con embarcadero; rollos de canela y buen café por la mañana, cócteles de noche.","Kadmo Ohrid","Kadmo, Ohrid",{}),
 ("desayuno","Dolna Porta",["gastro","romantico"],"Desayuno con vistas en el casco antiguo; de noche, cócteles. Algo caro.","Dolna Porta Ohrid","Dolna Porta, Ohrid",{}),
 ("comida","Restaurante Kajche",["gastro"],"Trucha del lago de Ohrid a la parrilla, junto al agua.","Kajche Ohrid","Kajče, Ohrid",{}),
 ("copas","Liquid Cafe (Ohrid)",["fiesta","relax"],"El bar más elegante de la orilla del lago: tranquilo de día y animado por la noche.","Liquid Cafe Ohrid","Liquid, Ohrid",{}),
 ("atardecer","Dalga (Ohrid)",["romantico","foto"],"Terraza a la orilla del lago para ver caer el sol.","Dalga Ohrid","Dalga, Ohrid",{}),
]
C["andorralavella"] = [
 ("copas","El Rana Bar Cocktail",["fiesta"],"Cócteles con mucho cuidado, con clientela fija de Andorra.","El Rana Andorra la Vella","Carrer de na Maria Pla 28, Andorra la Vella",{}),
 ("copas","Bacco Wine Bar",["gastro","romantico"],"Bar de vinos del centro.","Bacco Wine Bar Andorra","Bacco, Andorra la Vella",{}),
]
C["vaduz"] = [
 ("copas","Esquire Bar & Bistro",["fiesta","relax"],"En un patio pequeño detrás del Kunstmuseum; en verano, terraza de cócteles.","Esquire Bar Vaduz","Esquire, Vaduz",{}),
 ("copas","Zwei Bar",["fiesta"],"Bar del centro de Vaduz con eventos todo el año.","Zwei Bar Vaduz","Zwei, Vaduz",{}),
 ("sight","Bodega del Príncipe de Liechtenstein (Hofkellerei)",["gastro","cultural"],"La bodega del príncipe en Vaduz, entre viñedos bajo el castillo: pinot noir y chardonnay. Visitas con cita.","Hofkellerei Vaduz","Hofkellerei, Feldstrasse 4, Vaduz",{"kind":"monumento"}),
]
C["annecy"] = [
 ("desayuno","Les Baigneurs Café",["gastro","relax"],"A dos pasos del casco antiguo pero sin el gentío: café que cambia cada mes y desayunos de 4,50 a 10 €.","Les Baigneurs Annecy","Les Baigneurs, Annecy",{}),
 ("desayuno","Boulangerie Aristide",["gastro"],"Panadería seleccionada por Gault&Millau.","Boulangerie Aristide Annecy","Aristide, Annecy",{}),
 ("comida","Le Petit Chalet (Annecy)",["gastro"],"En el centro histórico, para parar a mediodía.","Le Petit Chalet Annecy","Le Petit Chalet, Annecy",{}),
 ("comida","Café Brunet",["gastro","cultural"],"Bistró histórico de más de un siglo.","Cafe Brunet Annecy","Café Brunet, Annecy",{}),
 ("copas","La Guinguette du Château",["romantico","gastro"],"Pequeño bar de vinos al pie del castillo, en el casco antiguo.","Guinguette du Chateau Annecy","La Guinguette du Château, Annecy",{}),
 ("copas","Le Vénitien",["fiesta","relax"],"Bar con terraza a la sombra junto al canal del Thiou.","Le Venitien Annecy","Le Vénitien, Annecy",{}),
]
ADD = ["budva", "ohrid", "andorralavella", "vaduz", "annecy"]
CENTER = {"budva": (42.2783, 18.8378), "ohrid": (41.1131, 20.8016), "andorralavella": (42.5063, 1.5218), "vaduz": (47.1410, 9.5215), "annecy": (45.8992, 6.1294)}
TITLE = "profundidad en Budva, Ohrid, Andorra la Vella, Vaduz y Annecy"
PATCHES = []
EXTRA_JS = r''''''
