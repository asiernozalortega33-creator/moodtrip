# Mesa y noche 18 (dic. 2026): Toledo, Verona, Zúrich y Helsinki.
# Fuentes: La Maleta Inquieta (2026), Directo al Paladar, Kayak, The Objective (feb. 2025) en Toledo; Worldcrunch
# «Verona local guide», Decanter, Arrival Guides, Reporter Gourmet, Culture Trip (Verona); Arrival Guides, Afar
# «Zurich's classic restaurants», myswitzerland.com, Fodor's (Zúrich); Time Out Helsinki, Spotted by Locals, Tallink,
# The Good Food Guide (Helsinki).
C = {}
C["toledo"] = [
 ("comida","Bar Ludeña",["gastro"],"En la plaza de la Magdalena, donde nacieron las carcamusas (guiso de magro con tomate).","Bar Ludena Toledo carcamusas","Bar Ludeña, Toledo",{}),
 ("comida","Cervecería El Trébol",["gastro","fiesta"],"De los bares más míticos para tapear: carcamusas y estofado de ciervo.","Cerveceria El Trebol Toledo","El Trébol, Toledo",{}),
 ("cena","Taberna Skala",["gastro"],"Bar castizo de la Cuesta de la Sal con raciones contundentes (unos 20 €); reserva el fin de semana.","Taberna Skala Toledo","Skala, Toledo",{}),
 ("cena","El Cobertizo (Toledo)",["gastro"],"Cocina toledana junto a la catedral, a buen precio.","El Cobertizo Toledo","El Cobertizo, Toledo",{}),
 ("desayuno","Masamadre (Toledo)",["gastro"],"Panadería-café para desayunar, recomendada por Directo al Paladar.","Masamadre Toledo","Masamadre, Toledo",{}),
]
C["verona"] = [
 ("desayuno","Pasticceria Flego",["gastro"],"El sitio para empezar el día, según la guía local de Worldcrunch.","Pasticceria Flego Verona","Flego, Verona",{}),
 ("comida","Osteria del Bugiardo",["gastro","fiesta"],"Aperitivo y cicchetti (raciones pequeñas) en una osteria del centro.","Osteria del Bugiardo Verona","Osteria del Bugiardo, Verona",{}),
 ("cena","Trattoria al Pompiere",["gastro"],"Abierta desde 1907: cocina veronesa de siempre (pearà, ragú de pato).","Trattoria al Pompiere Verona","Al Pompiere, Verona",{}),
 ("cena","Osteria al Duca",["gastro"],"Osteria rústica cerca de la Arena: tagliolini con salsa de calamar y carrilleras.","Osteria al Duca Verona","Osteria al Duca, Verona",{}),
 ("cena","Tosca Bistrot",["gastro"],"Junto a la plaza delle Erbe, con carro de bollito y asados; se llena, reserva.","Tosca Bistrot Verona","Tosca, Verona",{}),
 ("copas","Osteria A La Carega",["fiesta","gastro"],"Spritz con patatas, aceitunas y panini, el aperitivo veronés.","Osteria a la Carega Verona","A La Carega, Verona",{}),
 ("copas","Enoteca07 (Mandorla)",["romantico","gastro"],"Bar de vinos histórico junto a la Arena: el aperitivo de pie, fuera, con la gente de Verona.","Mandorla wine bar Verona","Mandorla, Verona",{}),
]
C["zurich"] = [
 ("comida","Zeughauskeller",["gastro"],"Cervecería en un antiguo arsenal del siglo XV en la Bahnhofstrasse; salchichas. Todos los días de 11:30 a 23:00.","Zeughauskeller Zurich","Zeughauskeller, Zürich",{}),
 ("cena","Swiss Chuchi (Hotel Adler)",["gastro"],"Cocina suiza reconfortante (fondue, raclette) en el Niederdorf.","Swiss Chuchi Zurich","Hotel Adler, Zürich",{}),
 ("comida","Haus Hiltl",["gastro"],"El restaurante vegetariano más antiguo del mundo, con bufé.","Hiltl Zurich","Hiltl, Zürich",{}),
 ("cena","Kronenhalle",["gastro","romantico","cultural"],"De los restaurantes más estimados de Zúrich, con cuadros de grandes pintores en las paredes.","Kronenhalle Zurich","Kronenhalle, Zürich",{"lux":True}),
 ("cena","Zunfthaus zur Zimmerleuten",["gastro"],"Casa gremial con fondue sin límite.","Zunfthaus zur Zimmerleuten","Zunfthaus zur Zimmerleuten, Zürich",{}),
 ("copas","Rheinfelder Bierhalle",["fiesta"],"Cervecería de toda la vida en la Niederdorfstrasse.","Rheinfelder Bierhalle Zurich","Rheinfelder Bierhalle, Zürich",{}),
]
C["helsinki"] = [
 ("comida","Mercado Antiguo (Vanha kauppahalli)",["gastro","compras"],"El mercado de ladrillo del siglo XIX en el puerto: puestos de sopa de salmón y bocadillos a buen precio.","Old Market Hall Helsinki","Vanha kauppahalli, Helsinki",{"kind":"mercado"}),
 ("comida","Mercado de Hietalahti",["gastro"],"El otro mercado cubierto, a un paseo de Kamppi.","Hietalahti Market Hall","Hietalahden kauppahalli, Helsinki",{"kind":"mercado"}),
 ("cena","Restaurant Story",["gastro"],"Junto a la plaza del Mercado, cocina con producto local.","Story restaurant Helsinki","Story, Helsinki",{}),
 ("desayuno","Ipi Kulmakuppila",["gastro","relax"],"Café de barrio con buena causa detrás (la recomienda Spotted by Locals).","Ipi Kulmakuppila Helsinki","Ipi kulmakuppila, Helsinki",{}),
]
ADD = ["toledo", "verona", "zurich", "helsinki"]
CENTER = {"toledo": (39.8628, -4.0273), "verona": (45.4384, 10.9916), "zurich": (47.3769, 8.5417), "helsinki": (60.1699, 24.9384)}
TITLE = "mesa y noche en Toledo, Verona, Zúrich y Helsinki"
PATCHES = []
EXTRA_JS = r'''BOOK.push([/^taberna skala$/i,"un día antes el fin de semana",""]);
HOURS.unshift([/^zeughauskeller$/i,"11:30","23:00","23:00"]);'''
