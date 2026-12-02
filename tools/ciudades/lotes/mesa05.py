# Mesa y noche 05 (dic. 2026): Annecy, Aviñón y Biarritz.
# Fuentes: lac-annecy.com (guía de restaurantes 2024), Lonely Planet, Hotels.com (Annecy); Yonder (jun. 2026),
# Gault&Millau, avignon-tourisme.com, Fodor's (Aviñón); Gault&Millau 2026 (Chistera), Olive Magazine, SNCF Connect,
# Tasting Table (Biarritz).
C = {}
C["annecy"] = [
 ("cena","Le Fréti",["gastro"],"El mejor sitio de Annecy para la fondue, según las guías.","Le Freti Annecy fondue","Le Fréti, Annecy",{}),
 ("cena","Ô Savoyard",["gastro","romantico"],"Cocina saboyana en un comedor acogedor asomado al canal del Thiou.","O Savoyard Annecy","Ô Savoyard, Annecy",{}),
 ("comida","Le Bilboquet",["gastro"],"Comedor rústico del casco antiguo, algo apartado de las calles más turísticas.","Le Bilboquet Annecy","Le Bilboquet, Annecy",{}),
 ("comida","Chez Mamie Lise",["gastro"],"Cocina saboyana en un interior de chalé, en el casco antiguo.","Chez Mamie Lise Annecy","Chez Mamie Lise, Annecy",{}),
 ("cena","Brasserie Fish (Annecy)",["gastro"],"Brasserie de siempre junto a la oficina de turismo y el teatro: cocina francesa y saboyana.","Brasserie Fish Annecy","Brasserie Fish, Annecy",{}),
]
C["avinon"] = [
 ("cena","Le Bistrot de La Mirande",["gastro","romantico"],"El bistró del hotel La Mirande, junto al Palacio de los Papas (12/20 Gault&Millau; 34-42 € sin bebida).","La Mirande Avignon","La Mirande, Avignon",{}),
 ("cena","Bibendum (Aviñón)",["gastro"],"Bistró con aire de los años 40 junto a la fuente de la plaza des Corps-Saints.","Bibendum Avignon","Bibendum, Avignon",{}),
 ("comida","Le Vintage (Aviñón)",["gastro"],"Bistró francés de los más reseñados de la ciudad.","Le Vintage Avignon","Le Vintage, Avignon",{}),
 ("copas","Le Petit Comptoir",["gastro","romantico"],"Bar de vinos con platos para picar.","Le Petit Comptoir Avignon","Le Petit Comptoir, Avignon",{}),
 ("cena","Italie là-bas",["gastro","romantico"],"Cocina italiana de autor en la rue de la Bancasse (13,5/20 Gault&Millau); de miércoles a domingo.","Italie la bas Avignon","Italie là-bas, Avignon",{"lux":True}),
]
C["biarritz"] = [
 ("desayuno","Le Bar Jean",["gastro","fiesta"],"Institución de la calle de Les Halles, con terraza del desayuno a la cena; por la noche, ambiente de bar.","Bar Jean Biarritz","Bar Jean, Biarritz",{}),
 ("cena","Chistera (Biarritz)",["gastro"],"Pintxos, pescado y carne al lado del Bar Jean; en la guía Gault&Millau 2026.","Chistera Biarritz","Chistera, Biarritz",{}),
 ("cena","Chez Albert",["gastro","romantico"],"Marisco en el Port des Pêcheurs.","Chez Albert Biarritz","Chez Albert, Biarritz",{}),
 ("copas","Le Passage (Biarritz)",["fiesta"],"Bar de cócteles de la rue du Centre, con tablas de embutido.","Le Passage Biarritz","Le Passage, Biarritz",{}),
]
ADD = ["annecy", "avinon", "biarritz"]
CENTER = {"annecy": (45.8992, 6.1294), "avinon": (43.9493, 4.8055), "biarritz": (43.4832, -1.5586)}
TITLE = "mesa y noche en Annecy, Aviñón y Biarritz"
PATCHES = []
EXTRA_JS = r'''CLOSED.push([/^italie l[aà]-bas$/i,[1,2],"los lunes y martes"]);'''
