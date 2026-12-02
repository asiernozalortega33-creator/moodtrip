# Mesa y noche 14 (dic. 2026): Liverpool, Galway, Fráncfort y Tesalónica.
# Fuentes: Time Out Liverpool (2025), Creative Tourist, Skiddle, Culture Trip, The Good Food Guide (Liverpool);
# galwaytourism.ie, The Tour Guy, Traverse, Irish Times, Fodor's, Michelin 2025 (Ard Bia, Bib Gourmand) en Galway;
# Fodor's «Sachsenhausen», Spotted by Locals (2026), visitfrankfurt.travel (Fráncfort); Discover Greece, Lonely
# Planet, National Geographic, TableJourney (Tesalónica).
C = {}
C["liverpool"] = [
 ("desayuno","Bold Street Coffee",["gastro"],"Buen café y desayunos en Bold Street (bollo de brioche con salchicha, huevo, queso y aguacate).","Bold Street Coffee Liverpool","Bold Street Coffee, Liverpool",{}),
 ("desayuno","Café Tabac",["gastro","fiesta"],"Unos 50 años dando desayunos a los habituales de Bold Street; de noche, para una copa.","Cafe Tabac Liverpool","Café Tabac, Liverpool",{}),
 ("comida","Bakchich",["gastro"],"Comida callejera libanesa de calidad en Bold Street.","Bakchich Liverpool","Bakchich, Liverpool",{}),
 ("cena","Maray",["gastro"],"Raciones para compartir (este local, en el Britannia Pavilion del Albert Dock).","Maray Liverpool","Maray, Liverpool",{}),
 ("cena","Manifest",["gastro","romantico"],"Alta cocina relajada en el Baltic Triangle, abierta en 2022.","Manifest Liverpool","Manifest, Liverpool",{}),
 ("copas","Ye Cracke",["fiesta","cultural"],"Pub histórico del barrio georgiano, el bar de John Lennon cuando era estudiante.","Ye Cracke Liverpool","Ye Cracke, Liverpool",{}),
]
C["galway"] = [
 ("desayuno","Ard Bia at Nimmos",["gastro"],"Cocina irlandesa con toques de fuera junto al Spanish Arch; Bib Gourmand Michelin 2025.","Ard Bia Nimmos Galway","Ard Bia, Galway",{}),
 ("desayuno","Urban Grind",["gastro"],"Café animado del West End, el de la gente de Galway, barato y con opciones veganas.","Urban Grind Galway","Urban Grind, Galway",{}),
 ("comida","Hooked (Galway)",["gastro"],"Platos de pescado contundentes y reconfortantes.","Hooked Galway","Hooked, Galway",{}),
 ("comida","Dough Bros",["gastro"],"La pizza con más fama de Irlanda.","Dough Bros Galway","Dough Bros, Galway",{}),
 ("cena","Oscar's Seafood Bistro",["gastro","romantico"],"Marisquería premiada en Dominick Street, en el West End.","Oscars Seafood Bistro Galway","Oscar's, Galway",{}),
 ("cena","Rúibín",["gastro"],"De los mejores sitios de pescado de Galway, en Dock Road.","Ruibin Galway","Rúibín, Galway",{}),
 ("cena","Brasserie on the Corner",["gastro"],"Pescado y carne en Eglinton Street, con premios.","Brasserie on the Corner Galway","Brasserie on the Corner, Galway",{}),
]
C["francfort"] = [
 ("desayuno","Hoppenworth & Ploch",["gastro"],"Tostador de café de Fráncfort con grano de origen transparente (este café, en el Westend).","Hoppenworth Ploch Frankfurt","Hoppenworth & Ploch, Frankfurt",{}),
 ("cena","Apfelwein Wagner",["gastro","fiesta"],"Taberna de sidra (Apfelwein) de Sachsenhausen con salchichas y quesos; cierra los lunes.","Apfelwein Wagner Frankfurt","Apfelwein Wagner, Frankfurt",{}),
 ("cena","Fichtekränzi",["gastro","fiesta"],"De las tabernas de sidra más antiguas, con mesas largas compartidas en la Wallstraße.","Fichtekraenzi Frankfurt","Fichtekränzi, Frankfurt",{}),
 ("comida","Zum Sachs",["gastro"],"Sidra de bodegas de la región servida en jarra Bembel.","Zum Sachs Frankfurt","Zum Sachs, Frankfurt",{}),
 ("cena","Atschel",["gastro"],"Escalopes, vino de la zona y anillos de manzana fritos con azúcar y canela.","Atschel Frankfurt","Atschel, Frankfurt",{}),
 ("copas","Daheim in der Affentorschanke",["fiesta"],"Gran selección de sidras de manzana en el viejo Sachsenhausen.","Affentorschanke Frankfurt","Affentorschänke, Frankfurt",{}),
]
C["tesalonica"] = [
 ("desayuno","Bougatsa Bantis",["gastro"],"La bougatsa (hojaldre de crema o queso) de referencia de Tesalónica; abre a las 6:30.","Bougatsa Bantis Thessaloniki","Bantis, Thessaloniki",{}),
 ("desayuno","Bougatsa Nigrita",["gastro"],"La otra bougatsa famosa, con cola de gente de aquí.","Bougatsa Nigrita Thessaloniki","Nigrita, Thessaloniki",{}),
 ("comida","Mercado Modiano",["gastro","compras"],"El mercado cubierto con puestos de meze y ambiente de mercado.","Modiano Market Thessaloniki","Modiano, Thessaloniki",{"kind":"mercado"}),
 ("cena","Foul tou Meze",["gastro","fiesta"],"Raciones pequeñas en Ladadika, el barrio de la noche junto al puerto.","Foul tou Meze Thessaloniki","Φουλ του Μεζέ, Θεσσαλονίκη",{}),
 ("cena","Olympos Naoussa",["gastro"],"Restaurante clásico con premio FNL Best Restaurant 2025.","Olympos Naoussa Thessaloniki","Όλυμπος Νάουσα, Θεσσαλονίκη",{}),
]
ADD = ["liverpool", "galway", "francfort", "tesalonica"]
CENTER = {"liverpool": (53.4084, -2.9916), "galway": (53.2707, -9.0568), "francfort": (50.1109, 8.6821), "tesalonica": (40.6401, 22.9444)}
TITLE = "mesa y noche en Liverpool, Galway, Fráncfort y Tesalónica"
PATCHES = []
EXTRA_JS = r'''CLOSED.push([/^apfelwein wagner$/i,1,"los lunes"]);'''
