# Profundidad 08 (dic. 2026): Minsk, Mykonos, Biarritz, Heidelberg y Zermatt hacia su mínimo (hoja de ruta, etapa 2).
# Fuentes: Culture Trip y Wanderlog (Minsk: Lido, bufé bielorruso barato; Kuhmistr; Gambrinus, cervezas artesanas),
# Spotted by Locals (2025).
# Go Backpacking (feb. 2026), Wanderlog (ago. 2025) y Arrival Guides (Mykonos: Cosmo Café, Scarpa y Katerina's en Little
# Venice).
# Arrival Guides, Petit Futé, Hotels.com y Gault&Millau (Biarritz: Les Halles de 1885, de 7:30 a 14:00; Café du Commerce;
# Miremont con vistas al mar; Le Passage; La Belloteka en Les Halles; Le Clos Basque, en la Guía Michelin).
# Fodor's, Frommer's y la guía de la Universidad de Heidelberg (Zum Roten Ochsen, taberna de estudiantes desde 1703;
# Zum Seppl; Vetter's Alt Heidelberger Brauhaus en Steingasse 9).
# Leo Trippi, zermatt.ch y Wanderlog (sep. 2025) (Zermatt: L'Atelier Grandsire, Bäckerei Fuchs, Brasserie Uno,
# Ferdinand by Cervo, Hennu Stall).
C = {}
C["minsk"] = [
 ("comida","Lido (Minsk)",["gastro"],"Bufé de cocina bielorrusa, mucha variedad y barato.","Lido Minsk","Лидо, Минск",{}),
 ("comida","Kuhmistr",["gastro","cultural"],"Buen sitio para conocer la cocina bielorrusa.","Kuhmistr Minsk","Кухмістр, Минск",{}),
 ("copas","Gambrinus (Minsk)",["fiesta","gastro"],"Cervezas artesanas bielorrusas en una calle peatonal de bares del centro.","Gambrinus Minsk","Гамбринус, Минск",{}),
]
C["mykonos"] = [
 ("desayuno","Cosmo Café (Mykonos)",["gastro","relax"],"Café familiar de la Chora para desayunar o picar algo a mediodía.","Cosmo Cafe Mykonos","Cosmo, Mykonos",{}),
 ("desayuno","Vegera (Mykonos)",["gastro"],"Café-restaurante de desayunos y brunch en el pueblo.","Vegera Mykonos","Vegera, Mykonos",{}),
 ("cena","Katerina's (Little Venice)",["gastro","romantico"],"Restaurante y bar de cócteles en las casas de Little Venice; reserva para el atardecer.","Katerinas Mykonos Little Venice","Katerina's, Mykonos",{}),
 ("copas","Scarpa (Mykonos)",["fiesta","romantico"],"Bar pequeño en pleno Little Venice; cócteles caros.","Scarpa bar Mykonos","Scarpa, Mykonos",{}),
]
C["biarritz"] = [
 ("comida","Les Halles de Biarritz",["gastro"],"El mercado cubierto de 1885: marisco, quesos y embutidos; de 7:30 a 14:00.","Halles de Biarritz","Les Halles, Biarritz",{"kind":"mercado"}),
 ("comida","La Belloteka",["gastro"],"Pequeño y acogedor, en plena zona de Les Halles.","La Belloteka Biarritz","La Belloteka, Biarritz",{}),
 ("comida","Café du Commerce (Biarritz)",["gastro"],"En la calle de Les Halles: desayunos por la mañana y cocina francesa e internacional; de 8 a 1.","Cafe du Commerce Biarritz","Café du Commerce, Biarritz",{}),
 ("cena","Le Clos Basque",["gastro","romantico"],"Cocina francesa con aire vasco, en la Guía Michelin.","Le Clos Basque Biarritz","Le Clos Basque, Biarritz",{}),
 ("copas","Le Passage (Biarritz)",["fiesta"],"Bar animado de la rue du Centre, con tablas de embutido.","Le Passage Biarritz","Le Passage, Biarritz",{}),
 ("desayuno","Miremont",["gastro","romantico"],"Salón de té de 1872 con vistas al mar, para desayunar o merendar.","Miremont Biarritz","Miremont, Biarritz",{}),
]
C["heidelberg"] = [
 ("comida","Zum Roten Ochsen",["gastro","cultural"],"La taberna de estudiantes desde 1703, de la misma familia seis generaciones; cocina suaba y del Palatinado.","Zum Roten Ochsen Heidelberg","Hauptstraße 217, Heidelberg",{}),
 ("comida","Vetter's Alt Heidelberger Brauhaus",["gastro","fiesta"],"Cervecería con cerveza propia y cocina alemana contundente en Steingasse.","Vetter Brauhaus Heidelberg","Steingasse 9, Heidelberg",{}),
 ("cena","Wirtshaus zum Spreisel",["gastro"],"Taberna del casco antiguo que da de comer desde hace siglos.","Wirtshaus zum Spreisel Heidelberg","Zum Spreisel, Heidelberg",{}),
 ("copas","Zum Seppl",["fiesta","cultural"],"De los bares de estudiantes más antiguos, con gente de aquí.","Zum Seppl Heidelberg","Zum Seppl, Heidelberg",{}),
]
C["zermatt"] = [
 ("desayuno","L'Atelier Grandsire",["gastro"],"Pastelería francesa: cruasanes y desayunos.","Atelier Grandsire Zermatt","L'Atelier Grandsire, Zermatt",{}),
 ("desayuno","Bäckerei Fuchs",["gastro"],"Panadería con bistró en Getwingstrasse: platos sencillos y tartas.","Baeckerei Fuchs Zermatt","Bäckerei Fuchs, Zermatt",{}),
 ("comida","Brasserie Uno",["gastro"],"Gourmet informal con cocina abierta.","Brasserie Uno Zermatt","Brasserie Uno, Zermatt",{}),
 ("cena","Ferdinand by Cervo",["gastro","romantico"],"La fondue clásica, junto al funicular del Sunnegga.","Ferdinand Cervo Zermatt","Cervo, Zermatt",{}),
 ("atardecer","Hennu Stall",["fiesta","foto"],"Bar de après-ski en la pista, con cerveza y vistas.","Hennu Stall Zermatt","Hennu Stall, Zermatt",{}),
]
ADD = ["minsk", "mykonos", "biarritz", "heidelberg", "zermatt"]
CENTER = {"minsk": (53.9025, 27.5617), "mykonos": (37.4467, 25.3289), "biarritz": (43.4832, -1.5586), "heidelberg": (49.4112, 8.7066), "zermatt": (46.0207, 7.7491)}
TITLE = "profundidad en Minsk, Mykonos, Biarritz, Heidelberg y Zermatt"
PATCHES = []
EXTRA_JS = r''''''
