# Mesa y noche 10 (dic. 2026): Leipzig, Berna y Basilea.
# Fuentes: leipzig.travel «Delicious Leipzig – Traditional cuisine», Fodor's, Hotels.com, Travel Pulse (Leipzig);
# Fodor's, myswitzerland.com, 1000things, Wanderlog (oct. 2025), Falstaff 2026 (Berna); Fodor's, Falstaff 2025
# (Krafft), Wanderlog (jul. 2025) en Basilea.
C = {}
C["leipzig"] = [
 ("desayuno","Zum Arabischen Coffe Baum",["gastro","cultural"],"La casa de café más antigua de Leipzig, de las más antiguas de Europa, reabierta en marzo de 2025.","Zum Arabischen Coffe Baum Leipzig","Zum Arabischen Coffe Baum, Leipzig",{}),
 ("comida","Auerbachs Keller",["gastro","cultural"],"La bodega de Fausto, con más de 500 años de cocina sajona: en la parte de abajo, asados contundentes.","Auerbachs Keller Leipzig","Auerbachs Keller, Leipzig",{}),
 ("cena","Ratskeller Leipzig",["gastro"],"El restaurante del ayuntamiento nuevo, con cocina sajona de la casera a la de cazuela.","Ratskeller Leipzig","Ratskeller, Leipzig",{}),
 ("cena","Schaarschmidts",["gastro","romantico"],"Cocina sajona de corte en un comedor que parece una casa antigua, en el barrio de Gohlis (tranvía).","Schaarschmidts Leipzig","Schaarschmidt's, Leipzig",{}),
 ("copas","Barfußgässchen (Drallewatsch)",["fiesta"],"La callejuela de bares y terrazas del centro, el corazón del «Drallewatsch» (salir de copas en sajón). Pide una Gose, la cerveza de Leipzig.","Barfussgaesschen Leipzig","Barfußgäßchen, Leipzig",{}),
]
C["berna"] = [
 ("desayuno","Einstein Café & bel étage",["gastro"],"Una institución de Berna en la Spitalgasse, con buenos cruasanes para desayunar.","Einstein Cafe Bern","Einstein Kaffee, Bern",{}),
 ("desayuno","Adrianos Bar & Café",["gastro"],"Café en la plaza del Teatro, en pleno centro.","Adrianos Bern","Adrianos, Bern",{}),
 ("comida","Restaurant Tramway",["gastro"],"Cordon bleu, escalope y entrecot baratos y contundentes.","Restaurant Tramway Bern","Tramway, Bern",{}),
 ("cena","Harmonie (Berna)",["gastro"],"Fondue en el casco antiguo, con terraza.","Harmonie Bern fondue","Harmonie, Bern",{}),
 ("cena","Altes Tramdepot",["gastro","fiesta"],"Gran cervecería con fábrica propia junto al foso de los osos, fuera del casco antiguo.","Altes Tramdepot Bern","Altes Tramdepot, Bern",{}),
 ("cena","Rosengarten (restaurante)",["gastro","romantico"],"Restaurante del jardín de las rosas con la vista de todo el casco antiguo.","Rosengarten restaurant Bern","Restaurant Rosengarten, Bern",{}),
]
C["basilea"] = [
 ("desayuno","Unternehmen Mitte",["gastro"],"Café-bar enorme y lleno en la Gerbergasse; se pide en la barra.","Unternehmen Mitte Basel","Unternehmen Mitte, Basel",{}),
 ("comida","Markthalle Basel",["gastro"],"El antiguo mercado cubierto con unos 30 puestos de comida; bueno si llueve.","Markthalle Basel","Markthalle, Basel",{"kind":"mercado"}),
 ("cena","Krafft (Basilea)",["gastro","romantico"],"Terraza en el paseo del Rin del lado de Kleinbasel; 89 puntos Falstaff 2025.","Krafft Basel","Krafft, Basel",{}),
 ("cena","Chez Donati",["gastro","romantico"],"Cocina italiana de mantel blanco con vistas al Rin en St. Johanns-Vorstadt.","Chez Donati Basel","Chez Donati, Basel",{"lux":True}),
 ("cena","Löwenzorn",["gastro"],"Restaurante clásico del casco antiguo.","Loewenzorn Basel","Löwenzorn, Basel",{}),
]
ADD = ["leipzig", "berna", "basilea"]
CENTER = {"leipzig": (51.3397, 12.3731), "berna": (46.9480, 7.4474), "basilea": (47.5596, 7.5886)}
TITLE = "mesa y noche en Leipzig, Berna y Basilea"
PATCHES = []
EXTRA_JS = r''''''
