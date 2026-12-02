# Mesa y noche 20 (dic. 2026): Funchal, Las Palmas, Santa Cruz de Tenerife y Bergen.
# Fuentes: visit.funchal.pt (Taberna Ruel), Fodor's, JetSettingFools, Falstaff (Funchal); Barceló, Guía Michelin
# (ene. 2024), Teneriffa News, Foursquare (Las Palmas); Directo al Paladar, Capture the Atlas, Mochileando por el
# mundo, Diario de Avisos (nov. 2025) en Santa Cruz; visitbergen.com (2025), Fodor's, Culture Trip, The Hidden North,
# Olive Magazine (Bergen). Fuera La Noria (Santa Cruz): una ficha la da por cerrada.
C = {}
C["funchal"] = [
 ("comida","Taberna Ruel",["gastro"],"Parrilla de la Rua de Santa Maria, en el casco viejo; todos los días de 12:30 a 22:30.","Taberna Ruel Funchal","Rua de Santa Maria 119, Funchal",{}),
 ("cena","Gavião Novo",["gastro"],"Pescado a la brasa en la Rua de Santa Maria; las mesas de la calle vuelan, reserva para cenar.","Gaviao Novo Funchal","Gavião Novo, Funchal",{}),
 ("cena","Dona Joana Rabo-de-Peixe",["gastro"],"De los restaurantes de pescado más conocidos del casco viejo.","Rabo de Peixe Funchal","Rua de Santa Maria 77, Funchal",{}),
 ("cena","Casa Portuguesa (Funchal)",["gastro","romantico"],"Cocina portuguesa tradicional con fado si reservas.","Casa Portuguesa Funchal","Casa Portuguesa, Funchal",{}),
]
C["laspalmas"] = [
 ("comida","La Champiñonería",["gastro"],"Bar de Vegueta de los de siempre.","La Champinoneria Vegueta","La Champiñonería, Las Palmas de Gran Canaria",{}),
 ("cena","La Niña de Vegueta",["gastro"],"Muy bien valorado en Vegueta; reserva para no esperar.","La Nina de Vegueta","La Niña de Vegueta, Las Palmas de Gran Canaria",{}),
 ("cena","Dos Balcones",["gastro","romantico"],"Restaurante muy valorado del casco histórico.","Dos Balcones Las Palmas","Dos Balcones, Las Palmas de Gran Canaria",{}),
 ("comida","Rincón de Triana",["gastro"],"En el barrio de Triana, muy bien valorado.","Rincon de Triana Las Palmas","Rincón de Triana, Las Palmas de Gran Canaria",{}),
]
C["santacruzdetenerife"] = [
 ("desayuno","Charcutería La Garriga",["gastro"],"Institución del desayuno rápido en el centro desde hace décadas: el bocadillo de revuelto.","La Garriga Santa Cruz Tenerife","La Garriga, Santa Cruz de Tenerife",{}),
 ("comida","Bodegón El Puntero",["gastro"],"Cocina canaria barata cerca del parque García Sanabria, lleno de gente de aquí.","El Puntero Santa Cruz Tenerife","El Puntero, Santa Cruz de Tenerife",{}),
 ("cena","La Hierbita",["gastro"],"De los restaurantes históricos de la ciudad, abierto en 1893.","La Hierbita Santa Cruz","La Hierbita, Santa Cruz de Tenerife",{}),
 ("cena","Panzaburro Gastrotasca",["gastro"],"Junto al parque García Sanabria, en pleno casco viejo.","Panzaburro Santa Cruz","Panzaburro, Santa Cruz de Tenerife",{}),
 ("comida","Taberna Ramón",["gastro","fiesta"],"Tapas al lado de la plaza de toros.","Taberna Ramon Santa Cruz","Taberna Ramón, Santa Cruz de Tenerife",{}),
]
C["bergen"] = [
 ("comida","Fjellskål",["gastro"],"En el mercado de pescado desde 1976, con más de 70 especies de pescado y marisco.","Fjellskal Bergen","Fjellskål, Bergen",{}),
 ("cena","Bryggeloftet & Stuene",["gastro"],"Cocina noruega en Bryggen; famosa su sopa de pescado de Bergen. Todos los días de 12 a 23.","Bryggeloftet Bergen","Bryggeloftet & Stuene, Bergen",{}),
 ("cena","Restaurant 1877",["gastro","romantico"],"En el antiguo mercado de carne junto a Bryggen, con menú de temporada y producto local.","Restaurant 1877 Bergen","1877, Bergen",{"lux":True}),
 ("cena","Enhjørningen",["gastro","romantico"],"Pescado y marisco en una casa de madera de Bryggen.","Enhjorningen Bergen","Enhjørningen, Bergen",{"lux":True}),
 ("copas","Bryggeriet",["fiesta","gastro"],"Microcervecería con vistas al fiordo junto al mercado de pescado, llena de gente de Bergen.","Bryggeriet Bergen","Bryggeriet, Bergen",{}),
]
ADD = ["funchal", "laspalmas", "santacruzdetenerife", "bergen"]
CENTER = {"funchal": (32.6496, -16.9086), "laspalmas": (28.1235, -15.4363), "santacruzdetenerife": (28.4636, -16.2518), "bergen": (60.3913, 5.3221)}
TITLE = "mesa y noche en Funchal, Las Palmas, Santa Cruz de Tenerife y Bergen"
PATCHES = []
EXTRA_JS = r'''HOURS.unshift([/^taberna ruel$/i,"12:30","22:30","22:30"],[/^bryggeloftet & stuene$/i,"12:00","23:00","23:00"]);'''
