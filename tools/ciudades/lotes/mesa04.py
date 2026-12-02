# Mesa y noche 04 (dic. 2026): Rodas, Corfú y Pafos.
# Fuentes: Nomado «Where to eat in Rhodes», Frommer's, Wanderlog (Rodas; Marco Polo fuera: temporalmente cerrado);
# Fodor's, Lonely Planet, Frommer's, easyJet Traveller, King Like Concierge (2025), Holiday Hypermarket (Corfú);
# Culture Trip, Wanderlog, Tripadvisor (Argo), Cyprus Mail (Pafos).
C = {}
C["rodas"] = [
 ("cena","Ta Kioupia",["gastro","romantico"],"Taberna de cocina tradicional en un patio privado de la ciudad vieja; con turistas, pero recomendable.","Ta Kioupia Rhodes","Ta Kioupia, Rhodes",{}),
 ("desayuno","Yachting Club Cafe",["gastro","relax"],"Café con vistas al puerto de Mandraki.","Yachting Club Cafe Rhodes","Yachting Club, Rhodes",{}),
 ("comida","Dali Extraordinary Art Bistro",["gastro"],"Bistró lleno de arte, de los mejor valorados de la ciudad.","Dali Art Bistro Rhodes","Dali, Rhodes",{}),
]
C["corfu"] = [
 ("comida","Rex (Corfú)",["gastro"],"Junto a las arcadas del Liston desde 1932: la referencia para probar la pastitsada y los platos de la isla.","Rex restaurant Corfu","Rex, Kerkyra",{}),
 ("comida","Marina's Taverna",["gastro"],"Taberna donde la dueña cocina todo desde cero: comida griega casera de verdad.","Marinas Taverna Corfu","Marina's Taverna, Kerkyra",{}),
 ("cena","Taverna Limeri",["gastro"],"Mezedes (raciones pequeñas) hechos ese mismo día.","Taverna Limeri Corfu","Limeri, Kerkyra",{}),
 ("cena","Elia (Corfú)",["gastro"],"Taberna familiar e informal donde cena gente de aquí y de fuera.","Elia taverna Corfu","Elia, Kerkyra",{}),
 ("cena","Etrusco",["gastro","romantico"],"Menú degustación con producto de Corfú, en la Guía Michelin; a las afueras. Reserva.","Etrusco Corfu","Etrusco, Kato Korakiana",{"lux":True}),
 ("desayuno","Liston Gastrotheque",["gastro"],"Brunch a buen precio bajo las arcadas del Liston; en verano, mesa mirando a la plaza.","Liston Gastrotheque Corfu","Liston, Kerkyra",{}),
 ("desayuno","Aegli",["gastro"],"En el Liston, dice ser el restaurante más antiguo de la ciudad; buen café sin obligación de comer.","Aegli Corfu","Aegli, Kerkyra",{}),
 ("copas","The Venetian Well",["romantico","gastro"],"Restaurante elegante en una placita con un pozo veneciano, con buenos postres.","Venetian Well Corfu","Venetian Well, Kerkyra",{}),
]
C["pafos"] = [
 ("cena","17 St. George's Tavern",["gastro"],"Bar de meze familiar en la ciudad vieja, con cocina chipriota tradicional.","St Georges Tavern Paphos","St. George's, Paphos",{}),
 ("comida","Laona (Pafos)",["gastro"],"Restaurante familiar de cocina chipriota tradicional en la ciudad vieja.","Laona restaurant Paphos","Laona, Paphos",{}),
 ("cena","Moonlight Taverna",["gastro","fiesta"],"Taberna con espectáculo en la calle Agamemnonos; reserva, se llena.","Moonlight Taverna Paphos","Moonlight, Paphos",{}),
 ("cena","Mandra Tavern",["gastro"],"Cocina chipriota de calidad en la calle Dionysou, conocida por su meze de carne.","Mandra Tavern Paphos","Mandra, Paphos",{}),
 ("comida","Argo (Pafos)",["gastro"],"Cerca del puerto pero sin aire de trampa para turistas, muy bien valorado.","Argo restaurant Paphos","Argo, Paphos",{}),
]
ADD = ["rodas", "corfu", "pafos"]
CENTER = {"rodas": (36.4441, 28.2253), "corfu": (39.6243, 19.9217), "pafos": (34.7754, 32.4245)}
TITLE = "mesa y noche en Rodas, Corfú y Pafos"
PATCHES = []
EXTRA_JS = r'''BOOK.push([/^etrusco$/i,"unos días antes",""],[/^moonlight taverna$/i,"un día antes",""]);'''
