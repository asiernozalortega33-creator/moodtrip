# Mesa y noche 17 (dic. 2026): Zaragoza, Estrasburgo, Turín e Ibiza.
# Fuentes: zaragoza.es «De tapas», Directo al Paladar, spain.info (Zaragoza); visitstrasbourg.fr «Eating at a winstub»,
# Guía Michelin «Les meilleures winstubs», Gault&Millau 2026, Do Eat Better (Estrasburgo); Rough Guides, Olive
# Magazine, Italy Segreta, Traveller, TableJourney, Michelin (Scannabue, Bib Gourmand) en Turín; Ibiza Spotlight
# (2024), Diario de Ibiza (jun. 2025), Clubtickets (2026), Invisa (Ibiza).
C = {}
C["zaragoza"] = [
 ("comida","El Champi",["gastro"],"Una institución de El Tubo, famosa por su pincho de champiñón.","El Champi Zaragoza","El Champi, Zaragoza",{}),
 ("cena","Meli Melo (El Tubo)",["gastro","fiesta"],"Pinchos en El Tubo, la zona de tapas entre la plaza del Pilar y la de España; más gente hacia las 21.","Meli Melo Zaragoza","Meli del Tubo, Zaragoza",{}),
 ("cena","Taberna El Lince",["gastro"],"En la plaza de Santa Marta, conocida por su pincho «El Guardia Civil».","Taberna El Lince Zaragoza","El Lince, Zaragoza",{}),
]
C["estrasburgo"] = [
 ("cena","Au Pont Corbeau",["gastro"],"Winstub del muelle Saint-Nicolas con Bib Gourmand Michelin 2025; reserva con dos semanas.","Au Pont Corbeau Strasbourg","Au Pont Corbeau, Strasbourg",{}),
 ("comida","Au Pont Saint-Martin",["gastro","romantico"],"En la Petite France, junto al canal y entre casas de entramado: pide el coq au riesling.","Au Pont Saint-Martin Strasbourg","Au Pont Saint-Martin, Strasbourg",{}),
 ("cena","Winstub Zuem Strissel",["gastro"],"Winstub de las más conocidas, a unos pasos de la catedral (Gault&Millau 2026).","Zuem Strissel Strasbourg","Zuem Strissel, Strasbourg",{}),
 ("cena","Chez Yvonne",["gastro"],"Winstub emblemática con historia desde 1873.","Chez Yvonne Strasbourg","Chez Yvonne, Strasbourg",{}),
 ("comida","La Corde à Linge",["gastro","relax"],"Grande y moderna en la Petite France, con terraza de verano en la plaza Benjamin Zix.","La Corde a Linge Strasbourg","La Corde à Linge, Strasbourg",{}),
]
C["turin"] = [
 ("desayuno","Caffè al Bicerin",["gastro","cultural"],"Abierto desde 1763, donde nació el bicerin (café, chocolate y nata en capas); con un cruasán, el desayuno de Turín.","Caffe al Bicerin Torino","Al Bicerin, Torino",{}),
 ("desayuno","Caffè Mulassano",["gastro"],"El café donde dicen que nació el tramezzino, con más de 30 rellenos.","Caffe Mulassano Torino","Mulassano, Torino",{}),
 ("comida","Scannabue",["gastro"],"Trattoria de barrio con Bib Gourmand de la Guía Michelin.","Scannabue Torino","Scannabue, Torino",{}),
 ("cena","Porto di Savona",["gastro"],"Clásicos del Piamonte (bagna cauda) en un comedor de los de antes.","Porto di Savona Torino","Porto di Savona, Torino",{}),
 ("cena","Trattoria Valenza",["gastro"],"Unas calles al norte del centro: bollito misto, vitello tonnato y callos.","Trattoria Valenza Torino","Trattoria Valenza, Torino",{}),
 ("copas","Pastis (Quadrilatero)",["fiesta","gastro"],"Referencia del aperitivo en el Quadrilatero Romano; Turín dice haber inventado el aperitivo (de 18 a 21).","Pastis Torino","Pastis, Torino",{}),
]
C["ibiza"] = [
 ("cena","La Torreta",["gastro","romantico"],"Cocina mediterránea en la plaza de Vila, dentro de las murallas, de las más románticas.","La Torreta Ibiza","La Torreta, Eivissa",{}),
 ("cena","El Cigarral (Dalt Vila)",["gastro","romantico"],"En un palacio del siglo XVIII dentro de las murallas.","El Cigarral Ibiza","El Cigarral, Eivissa",{}),
 ("comida","La Bodega (Ibiza)",["gastro","fiesta"],"Tapas al pie de la rampa que sube a Dalt Vila.","La Bodega Ibiza","La Bodega, Eivissa",{}),
 ("comida","Es Cantonet",["gastro"],"Cocina local de la ciudad.","Es Cantonet Ibiza","Es Cantonet, Eivissa",{}),
 ("cena","El Náutico (Ibiza)",["gastro","romantico"],"Pescado con vistas a la marina.","El Nautico Ibiza","El Náutico, Eivissa",{}),
]
ADD = ["zaragoza", "estrasburgo", "turin", "ibiza"]
CENTER = {"zaragoza": (41.6561, -0.8773), "estrasburgo": (48.5817, 7.7509), "turin": (45.0703, 7.6869), "ibiza": (38.9089, 1.4329)}
TITLE = "mesa y noche en Zaragoza, Estrasburgo, Turín e Ibiza"
PATCHES = []
EXTRA_JS = r'''BOOK.push([/^au pont corbeau$/i,"dos semanas",""]);'''
