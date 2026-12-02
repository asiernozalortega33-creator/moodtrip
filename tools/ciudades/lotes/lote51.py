# Lote 51: Kotor, Budva y Tirana (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["kotor"] = [
 ("sight","Murallas y fortaleza de San Juan (Kotor)",["aventura","foto"],"La subida por las murallas zigzagueantes, unos 1.350 escalones, hasta la fortaleza sobre la bahía. Con entrada; de mayo a septiembre, de 7 a 20 (en marzo y abril, 8-18; en octubre y noviembre, 8-17). Sube temprano: no hay sombra.","Kotor fortress walls bay view","San Giovanni Fortress, Kotor",{"kind":"mirador"}),
 ("sight","Casco antiguo de Kotor",["foto","romantico"],"La ciudad amurallada veneciana entre la bahía y la montaña, Patrimonio de la Humanidad, de plazas y callejones llenos de gatos.","Kotor Old Town","Stari grad, Kotor",{"kind":"barrio"}),
 ("sight","Catedral de San Trifón",["cultural"],"La catedral románica de 1166, con dos torres y un tesoro de relicarios.","Cathedral of Saint Tryphon Kotor","Katedrala Svetog Tripuna, Kotor",{"kind":"iglesia"}),
 ("sight","Excursión a Perast y Nuestra Señora de las Rocas",["foto","romantico","cultural"],"El pueblo barroco de palacios de capitanes y, enfrente, el islote artificial con su iglesia, al que se va en barca desde el muelle, a 20 minutos de Kotor.","Our Lady of the Rocks Perast","Perast",{}),
]
C["budva"] = [
 ("sight","Ciudad vieja de Budva",["foto","fiesta"],"La pequeña ciudad amurallada sobre el mar, de calles de piedra, iglesias y terrazas.","Budva Old Town","Stari grad, Budva",{"kind":"barrio"}),
 ("sight","Ciudadela de Budva",["foto","cultural"],"La fortaleza en la punta de la ciudad vieja, con vistas a la isla de San Nicolás. Confirma el horario.","Citadela Budva","Citadela, Budva",{"kind":"monumento"}),
 ("sight","Playa de Mogren",["relax","foto"],"Dos calas de arena bajo el acantilado, a las que se llega por un camino junto a las rocas desde la ciudad vieja.","Mogren beach Budva","Plaža Mogren, Budva",{"kind":"playa"}),
 ("sight","Paseo marítimo de Budva",["fiesta","relax"],"El paseo de la playa larga de la ciudad, con bares y restaurantes.","Budva promenade Slovenska plaza","Slovenska plaža, Budva",{"kind":"playa"}),
 ("sight","Playa de Jaz",["relax"],"La gran playa al oeste de Budva, a 10 minutos, más tranquila que la de la ciudad.","Jaz beach Budva","Plaža Jaz",{"kind":"playa"}),
 ("sight","Excursión a Sveti Stefan",["foto","romantico"],"El islote-pueblo de piedra unido por un istmo, hoy hotel de lujo (reabierto en julio de 2026); su playa pública y la vista desde la carretera, a 20 minutos.","Sveti Stefan","Sveti Stefan",{}),
]
C["tirana"] = [
 ("sight","Plaza Skanderbeg",["foto"],"La gran plaza peatonal de la capital, con la estatua del héroe nacional, la ópera y el Museo Nacional.","Skanderbeg Square Tirana","Sheshi Skënderbej, Tiranë",{"kind":"plaza"}),
 ("sight","Mezquita Et'hem Bey",["cultural","foto"],"La pequeña mezquita del siglo XVIII con frescos de árboles y cascadas, junto a la torre del reloj.","Et'hem Bey Mosque","Xhamia e Et'hem Beut, Tiranë",{"kind":"iglesia"}),
 ("sight","Bunk'Art 2",["cultural"],"El búnker antinuclear del Ministerio del Interior convertido en museo de la policía secreta comunista, en el centro. De 9:30 a 18 (viernes y sábado, hasta las 20).","Bunk'Art 2 Tirana","Bunk'Art 2, Tiranë",{"kind":"museo"}),
 ("sight","Bunk'Art 1",["cultural","aventura"],"El enorme búnker de Enver Hoxha en la colina, cinco pisos bajo tierra con exposición y arte. De miércoles a domingo, de 9:30 a 16.","Bunk'Art 1 Tirana","Bunk'Art 1, Tiranë",{"kind":"museo"}),
 ("sight","Pirámide de Tirana",["foto"],"El antiguo mausoleo de Hoxha, renovado como centro tecnológico, con escaleras para subir a lo alto.","Pyramid of Tirana","Piramida, Tiranë",{"kind":"monumento"}),
 ("sight","Blloku",["fiesta","gastro","compras"],"El antiguo barrio prohibido de los dirigentes comunistas, hoy de bares, cafés y restaurantes.","Blloku Tirana","Blloku, Tiranë",{"kind":"barrio"}),
 ("sight","Teleférico Dajti Ekspres",["aventura","foto"],"El teleférico al monte Dajti, con toda la ciudad a los pies. Confirma el horario.","Dajti Ekspres cable car","Dajti Ekspres, Tiranë",{"kind":"mirador"}),
 ("sight","Excursión a Krujë",["cultural","foto"],"El castillo de Skanderbeg y el viejo bazar de madera en la montaña, a 45 minutos.","Krujë castle bazaar","Kalaja e Krujës",{}),
]

# Mesa y noche (dic. 2026). Fuentes: Fodor's (Konoba Scala Santa), Nomado «Where to eat in Kotor», Culture Trip,
# Wanderlog (ago. 2025); Wanderlog (dic. 2025), Culture Trip, Outlook Traveller (Budva); Chasing the Donkey,
# Zenith «Where locals actually eat in 2025», Culture Trip, My Global Viewpoint, Albania Spirit (Tirana).
C["kotor"] += [
 ("cena","Konoba Scala Santa",["gastro","romantico"],"De los restaurantes más antiguos de Kotor, en pleno casco viejo: langosta, mejillones y pescado del día. Reserva.","Konoba Scala Santa Kotor","Scala Santa, Kotor",{}),
 ("comida","BBQ Tanjga",["gastro"],"Parrilla familiar sin adornos justo fuera de las murallas: pljeskavica y ćevapi, una institución local.","BBQ Tanjga Kotor","Tanjga, Kotor",{}),
 ("comida","Konoba Roma (Kotor)",["gastro"],"Taberna del casco antiguo con cocina de la bahía.","Konoba Roma Kotor","Konoba Roma, Kotor",{}),
 ("cena","Galion (Kotor)",["gastro","romantico"],"Restaurante elegante sobre el agua, frente a las murallas, más caro que la media.","Galion Kotor","Galion, Kotor",{"lux":True}),
]
C["budva"] += [
 ("cena","Jadran kod Krsta",["gastro"],"Pescado y cocina de la costa en el paseo marítimo desde hace más de 40 años, con música en directo.","Jadran kod Krsta Budva","Jadran, Budva",{}),
 ("comida","Konoba Stari Grad (Budva)",["gastro"],"Restaurante tradicional montenegrino tras una fachada de piedra del casco antiguo.","Konoba Stari Grad Budva","Stari Grad, Budva",{}),
 ("comida","Sms (Budva)",["gastro"],"Bar de tapas y vinos del casco antiguo: wraps de falafel y hummus con una rakija o un café.","Smsom Budva","Sms, Budva",{}),
 ("copas","Casper Bar",["fiesta","relax"],"Bar de jazz del casco antiguo frente al museo arqueológico, con terraza bajo limoneros y pinos.","Casper Bar Budva","Casper, Budva",{}),
 ("cena","Mogren 2",["gastro","romantico"],"Restaurante junto al mar, a un paseo por el camino de la costa desde el casco antiguo.","Mogren Budva","Mogren 2, Budva",{}),
]
C["tirana"] += [
 ("comida","Piceri Era",["gastro"],"Cocina albanesa tradicional con producto local en el Blloku; de los favoritos de la gente de aquí.","Era restaurant Tirana","Era, Blloku, Tirana",{}),
 ("cena","Oda (Tirana)",["gastro","cultural"],"Restaurante-museo de cocina albanesa tradicional, decorado con objetos de las costumbres del país.","Oda restaurant Tirana","Oda, Tirana",{}),
 ("cena","Mullixhiu",["gastro","romantico"],"Cocina albanesa de la granja a la mesa con harina de su propio molino; para una cena especial. Reserva.","Mullixhiu Tirana","Mullixhiu, Tirana",{"lux":True}),
 ("cena","Artigiano (Tirana)",["gastro"],"Fusión italoalbanesa, premio Travellers' Choice de Tripadvisor 2025.","Artigiano Tirana","Artigiano, Tirana",{}),
 ("copas","West Bar (Tirana)",["fiesta"],"Cerveza barata en el centro, para empezar la noche.","West Bar Tirana","West Bar, Tirana",{}),
]

CENTER = {"kotor": (42.4247, 18.7712), "budva": (42.2780, 18.8380), "tirana": (41.3275, 19.8187)}
TITLE = "Kotor, Budva y Tirana"
PATCHES = []
EXTRA_JS = r'''Object.assign(LOCALES,{ME:{...LOCALES.HR,n:"Montenegro"},AL:{...LOCALES.HR,n:"Albania"}});
Object.assign(KEYCC,{kotor:"ME",budva:"ME",tirana:"AL"});
Object.assign(FARES,{kotor:"bus de la bahía; el casco se hace andando",budva:"bus y taxi; el centro se hace andando",tirana:"bus urbano"});
Object.assign(CURR,{kotor:{eur:1,mult:.8},budva:{eur:1,mult:.8},tirana:{sym:"lek",rate:100,step:100,mult:.55}});
Object.assign(ALIAS,{kotor:"kotor","bahia de kotor":"kotor",budva:"budva","budva montenegro":"budva",tirana:"tirana",tirane:"tirana","tirana albania":"tirana"});
Object.assign(AUXQ,{kotor:"Kotor",budva:"Budva",tirana:"Tirana"});
if(!DESTINOS.some(d=>d.n==="Kotor"))DESTINOS.push({n:"Kotor",c:"Montenegro",fl:"🇲🇪",key:"kotor"});
if(!DESTINOS.some(d=>d.n==="Budva"))DESTINOS.push({n:"Budva",c:"Montenegro",fl:"🇲🇪",key:"budva"});
if(!DESTINOS.some(d=>d.n==="Tirana"))DESTINOS.push({n:"Tirana",c:"Albania",fl:"🇦🇱",key:"tirana"});
Object.assign(TRANSIT,{
  kotor:"El casco antiguo es peatonal. A Perast, bus de la bahía o taxi; a Budva, bus (media hora).",
  budva:"La ciudad vieja y el paseo se hacen andando. A Sveti Stefan y Jaz, bus o taxi; a Kotor, bus.",
  tirana:"El centro y Blloku se hacen andando; a Bunk'Art 1 y al Dajti, bus o taxi. A Krujë, furgoneta o coche.",
});
CLOSED.push([/^bunk'?art 1$/i,[1,2],"los lunes y martes"]);
HOURS.unshift([/^murallas y fortaleza de san juan \(kotor\)$/i,"07:00","20:00","17:00"],[/^bunk'?art 2$/i,"09:30","18:00","18:00"],[/^bunk'?art 1$/i,"09:30","16:00","16:00"]);
DURX.push([/excursi[oó]n a perast/i,300],[/excursi[oó]n a sveti stefan/i,240],[/excursi[oó]n a kruj/i,300],[/^murallas y fortaleza de san juan \(kotor\)$/i,150]);
HILLHOW.push([/^murallas y fortaleza de san juan \(kotor\)$/i,"a pie por las escaleras de la muralla, desde dentro del casco antiguo"]);
Object.assign(INFO_MAS.country,{"Montenegro":["Montenegrino (serbio; inglés en la costa)","Tipo C y F · 230V"],"Albania":["Albanés (italiano e inglés entre los jóvenes)","Tipo C y F · 230V"]});
Object.assign(INFO_MAS.best,{kotor:["May – Jun · Sep – Oct","22° – 29°"],budva:["Jun – Sep","24° – 30°"],tirana:["Abr – Jun · Sep – Oct","22° – 30°"]});
Object.assign(INFO_MAS.cur,{kotor:"Euro (€)",budva:"Euro (€)",tirana:"Lek albanés (lek)"});
BOOK.push([/^konoba scala santa$/i,"un día antes en verano",""],[/^mullixhiu$/i,"unos días antes",""]);
Object.assign(GUIDE_REV,{kotor:"nov. 2026",budva:"nov. 2026",tirana:"nov. 2026"});
'''
