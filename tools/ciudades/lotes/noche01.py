# Noche 01 (dic. 2026): espectáculos de noche, con el campo `show` (hora de la función). El motor los pone una noche
# del viaje si va de cultura o de romántico y adelanta la cena.
# Fuentes: arena.it (103.º festival, 2026: del 12 de junio al 12 de septiembre, 50 noches; 2027: del 11 de junio al
# 11 de septiembre, según la guía de Verona), Bachtrack (funciones a las 21:00; alguna a las 21:15).
C = {}
C["verona"] = [
 ("copas","Ópera en la Arena de Verona",["cultural","romantico"],"El festival de ópera dentro del anfiteatro romano, con miles de espectadores bajo las estrellas (Aida, La Traviata…). Las funciones empiezan sobre las 21:00 y acaban pasada la medianoche; no hay función todas las noches: mira el calendario en arena.it. Lleva cojín y algo de abrigo si vas a la gradería de piedra.","Arena di Verona opera night","Arena di Verona",{"show":"21:00"}),
]
ADD = ["verona"]
CENTER = {"verona": (45.4384, 10.9916)}
TITLE = "espectáculos de noche: ópera en la Arena de Verona"
PATCHES = []
EXTRA_JS = r'''SEASON.push([/^[oó]pera en la arena de verona$/i,[6,7,8,9],"del 11 de junio al 11 de septiembre (2027)",[["06-11","09-11"]]]);
DURX.push([/^[oó]pera en la arena de verona$/i,210]);
BOOK.push([/^[oó]pera en la arena de verona$/i,"semanas","Las entradas se compran en arena.it; las de gradería son las baratas."]);'''
