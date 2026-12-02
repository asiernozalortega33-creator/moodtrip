# Mesa y noche 19 (dic. 2026): Lyon, Marsella, Burdeos y Palermo.
# Fuentes: National Geographic «Lyon's bouchons», Guía Michelin «Bouchon lyonnais», visiterlyon.com, Time Out, Ryo
# (2026) en Lyon; Guía Michelin (jun. 2025), Gault&Millau (dic. 2025), marseille-tourisme.com, Fodor's, Time Out
# (Marsella); Time Out «Best restaurants in Bordeaux 2025», Starwinelist (2026), france.fr «Best cannelés», Insight
# Guides (Burdeos); Italy Segreta, Volo Scontato, Culture Voyages, The Urban List, Lonely Planet (Palermo).
C = {}
C["lyon"] = [
 ("comida","Bouchon Les Lyonnais",["gastro"],"Bouchon familiar al pie de Fourvière, en el Vieux Lyon: andouillette y quenelle de lucio.","Bouchon Les Lyonnais","Les Lyonnais, Lyon",{}),
 ("cena","Café Comptoir Abel",["gastro"],"De los bouchons más antiguos que siguen abiertos (1928); Bib Gourmand.","Cafe Comptoir Abel Lyon","Café Comptoir Abel, Lyon",{}),
 ("cena","La Meunière",["gastro"],"Bouchon de sala larga y estrecha abierto en 1921, casi sin cambios.","La Meuniere Lyon","La Meunière, Lyon",{}),
 ("comida","La Sommelière",["gastro","romantico"],"Bistronómico en el refectorio de un hospital medieval del Vieux Lyon; buen menú del mediodía.","La Sommeliere Lyon","La Sommelière, Lyon",{}),
 ("cena","Les Fines Gueules",["gastro"],"El bouchon de Joël Salzi, formado con Paul Bocuse, abierto en 2011.","Les Fines Gueules Lyon","Les Fines Gueules, Lyon",{}),
]
C["marsella"] = [
 ("cena","Le Miramar",["gastro"],"La institución del Vieux Port para la bullabesa (una de verdad cuesta 45 € o más).","Le Miramar Marseille","Le Miramar, Marseille",{"lux":True}),
 ("comida","Chez Etienne",["gastro"],"Pizzería conocida de Le Panier; reserva, cierra el domingo y no da cenas.","Chez Etienne Marseille","Chez Etienne, Marseille",{}),
 ("comida","Pain à l'ail",["gastro"],"Café detrás del Vieux Port con bullabesa en bocadillo de baguette con rouille.","Pain a l ail Marseille","Pain à l'Ail, Marseille",{}),
]
C["burdeos"] = [
 ("desayuno","Baillardran",["gastro"],"Cannelés, el pastelito de Burdeos, en una de sus casas de siempre.","Baillardran canele Bordeaux","Baillardran, Bordeaux",{}),
 ("comida","Marché des Capucins",["gastro","compras"],"El gran mercado cubierto: ostras con vino blanco por la mañana.","Marche des Capucins Bordeaux","Marché des Capucins, Bordeaux",{"kind":"mercado"}),
 ("cena","Soif",["gastro","romantico"],"Bar de vinos con cocina de temporada, vino natural y buen ambiente (Time Out 2025).","Soif Bordeaux","Soif, Bordeaux",{}),
 ("copas","Bar à Vin",["gastro","romantico"],"El bar del Consejo del Vino de Burdeos, con copas desde unos 2 €.","Bar a Vin Bordeaux CIVB","Bar à Vin, Bordeaux",{}),
 ("cena","L'Avant Comptoir du Palais",["gastro"],"Bar de vinos y raciones de los que recoge Starwinelist.","Avant Comptoir du Palais Bordeaux","L'Avant Comptoir du Palais, Bordeaux",{}),
]
C["palermo"] = [
 ("comida","Trattoria da Pino",["gastro"],"Trattoria barata en la Via dello Spezio; solo a mediodía, de lunes a sábado.","Trattoria da Pino Palermo","Trattoria da Pino, Palermo",{}),
 ("cena","Trattoria Piccolo Napoli",["gastro"],"Pescado y fritos de los mejores de la ciudad, en la Piazzetta Mulino a Vento.","Piccolo Napoli Palermo","Piccolo Napoli, Palermo",{}),
 ("comida","Antonello Street Food",["gastro"],"Arancine en la Via Porta di Castro.","Antonello arancine Palermo","Via Porta di Castro 62, Palermo",{}),
 ("comida","Friggitoria Chiluzzo",["gastro"],"Puesto de fritos callejeros (panelle, crocchè) en la Kalsa.","Friggitoria Chiluzzo Palermo","Chiluzzo, Palermo",{}),
 ("cena","Osteria Mercede",["gastro"],"Osteria de pescado y cocina siciliana.","Osteria Mercede Palermo","Osteria Mercede, Palermo",{}),
 ("desayuno","Cappadonia Gelati",["gastro"],"El mejor helado de Palermo para Culture Voyages (en Sicilia, también vale de desayuno con brioche).","Cappadonia gelato Palermo","Cappadonia, Palermo",{}),
]
ADD = ["lyon", "marsella", "burdeos", "palermo"]
CENTER = {"lyon": (45.7640, 4.8357), "marsella": (43.2965, 5.3698), "burdeos": (44.8378, -0.5792), "palermo": (38.1157, 13.3615)}
TITLE = "mesa y noche en Lyon, Marsella, Burdeos y Palermo"
PATCHES = []
EXTRA_JS = r'''CLOSED.push([/^chez etienne$/i,0,"los domingos"]);
HOURS.unshift([/^trattoria da pino$/i,"12:00","15:30","15:30"]);
CLOSED.push([/^trattoria da pino$/i,0,"los domingos"]);'''
