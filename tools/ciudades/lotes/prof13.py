# Profundidad 13 (dic. 2026): huecos de mesa en Tesalónica, Sarajevo, Gotemburgo, Santorini y Kiruna (hoja de ruta, etapa 2).
# Zonas que señaló tests/huecos.js: Torre Blanca, Rotonda y Modiano (Tesalónica); Baščaršija y el Puente Latino
# (Sarajevo); Haga y Skansen Kronan (Gotemburgo); Fira e Imerovigli (Santorini); el centro de Kiruna.
# Fuentes: Culture Trip y Lonely Planet (Tesalónica: Efimerida junto a la Torre Blanca; Serraikon, bougatsa desde 1952
# junto al Modiano; Bajayazi en el mercado griego; Tarantoula en Olympou 127, junto a la Rotonda).
# Lonely Planet, Rough Guides, Culture Trip y Wanderlog (Sarajevo: Željo, dos locales en diagonal; Petica Ferhatović;
# Dveri, mejor con reserva; Inat Kuća).
# goteborg.com y TableJourney (Gotemburgo: Le Petit Café al final de Haga Nygata; Vagas en una casa de madera de Haga;
# Restaurang Solrosen, el vegetariano más antiguo de la ciudad; Bord 27 en Haga Kyrkogata, desde las 17:00).
# Wanderlog y Culture Trip (Santorini: Ellis y Salt & Pepper en Fira; Anogi y Avocado en Imerovigli; Galini Cafe).
# White Guide, Routes North, Lonely Planet y Foursquare (Kiruna: Camp Ripan en Campingvägen 5; SPiS, el más elegante;
# Café Safari; Landströms Kök & Bar; Mommas Bar & Kök).
C = {}
C["tesalonica"] = [
 ("desayuno","Efimerida",["gastro","relax"],"Café de estudiantes en una callejuela animada, a dos pasos de la Torre Blanca.","Efimerida cafe Thessaloniki","Εφημερίδα, Θεσσαλονίκη",{}),
 ("desayuno","Serraikon",["gastro"],"Bougatsa excelente desde 1952, junto al mercado Modiano.","Serraikon bougatsa Thessaloniki","Σερραϊκόν, Θεσσαλονίκη",{}),
 ("comida","Bajayazi",["gastro"],"Taberna de pescado escondida en el mercado cubierto.","Bajayazi Thessaloniki","Bajayazi, Thessaloniki",{}),
 ("cena","Tarantoula",["gastro"],"Cocina vegetariana y vegana junto a la Rotonda.","Tarantoula Thessaloniki","Olympou 127, Thessaloniki",{}),
]
C["sarajevo"] = [
 ("comida","Ćevabdžinica Željo",["gastro"],"Seguramente los mejores ćevapi de Sarajevo; dos locales en diagonal y cola.","Zeljo cevapi Sarajevo","Željo, Baščaršija, Sarajevo",{}),
 ("comida","Ćevabdžinica Petica Ferhatović",["gastro"],"La que te señala la gente de aquí si preguntas por ćevapi.","Petica Ferhatovic Sarajevo","Petica, Baščaršija, Sarajevo",{}),
 ("cena","Dveri",["gastro","romantico"],"Cocina bosnia en un rincón de Baščaršija como no hay otro; mejor con reserva.","Dveri Sarajevo","Dveri, Sarajevo",{}),
 ("cena","Inat Kuća",["gastro","cultural"],"La «casa del despecho», junto al río: cocina bosnia de siempre, de los ćevapi a las sopas.","Inat Kuca Sarajevo","Inat kuća, Sarajevo",{}),
]
C["gotemburgo"] = [
 ("desayuno","Le Petit Café (Haga)",["gastro"],"Café clásico al principio de Haga Nygata, en el lado de Järntorget.","Le Petit Cafe Haga Goteborg","Le Petit Café, Haga Nygata, Göteborg",{}),
 ("desayuno","Vagas (Haga)",["gastro","relax"],"Más tranquilo que el Husaren: bollos suecos en una casa de madera de Haga.","Vagas Haga Goteborg","Vagas, Haga, Göteborg",{}),
 ("comida","Restaurang Solrosen",["gastro"],"El restaurante vegetariano más antiguo de Gotemburgo: plato del día y opciones veganas.","Restaurang Solrosen Goteborg","Solrosen, Haga, Göteborg",{}),
 ("cena","Bord 27",["gastro","romantico"],"Cocina nórdica en 27 plazas en Haga Kyrkogata; abre a las 17:00.","Bord 27 Goteborg","Bord 27, Haga Kyrkogata, Göteborg",{}),
]
C["santorini"] = [
 ("cena","Ellis (Fira)",["gastro","romantico"],"Restaurante sobre la caldera en Fira.","Ellis restaurant Fira Santorini","Ellis, Fira, Santorini",{}),
 ("cena","Salt & Pepper (Fira)",["gastro"],"De los mejor valorados de Fira.","Salt and Pepper Fira Santorini","Salt & Pepper, Fira",{}),
 ("cena","Anogi",["gastro","romantico"],"En Imerovigli: musaka, pescado y carne.","Anogi Imerovigli","Anogi, Imerovigli",{}),
 ("comida","Avocado (Imerovigli)",["gastro"],"Cocina mediterránea con producto ecológico de la isla.","Avocado restaurant Imerovigli","Avocado, Imerovigli",{}),
 ("desayuno","Galini Cafe",["gastro","relax"],"Café de Imerovigli.","Galini Cafe Imerovigli","Galini, Imerovigli",{}),
]
C["kiruna"] = [
 ("cena","Camp Ripan (restaurante)",["gastro","romantico"],"Cocina del Ártico con producto de la zona, en la White Guide sueca.","Camp Ripan restaurant Kiruna","Campingvägen 5, Kiruna",{}),
 ("cena","SPiS Mat & Dryck",["gastro","romantico"],"El restaurante más elegante de Kiruna, para una ocasión especial.","Spis Kiruna","Spis, Kiruna",{}),
 ("desayuno","Café Safari (Kiruna)",["gastro"],"Café del centro.","Cafe Safari Kiruna","Café Safari, Kiruna",{}),
 ("comida","Landströms Kök & Bar",["gastro","fiesta"],"Cocina y bar en el centro.","Landstroms Kiruna","Landströms, Kiruna",{}),
 ("comida","Mommas Bar & Kök",["gastro"],"En el hotel Scandic: platos con producto local.","Mommas Kiruna Scandic","Scandic Ferrum, Kiruna",{}),
]
ADD = ["tesalonica", "sarajevo", "gotemburgo", "santorini", "kiruna"]
CENTER = {"tesalonica": (40.6325, 22.9409), "sarajevo": (43.8590, 18.4310), "gotemburgo": (57.7056, 11.9670), "santorini": (36.4168, 25.4321), "kiruna": (67.8558, 20.2253)}
TITLE = "huecos de mesa en Tesalónica, Sarajevo, Gotemburgo, Santorini y Kiruna"
PATCHES = []
EXTRA_JS = r''''''
