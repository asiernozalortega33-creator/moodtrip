# Lote 16: Zúrich, Ginebra y Lucerna (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["zurich"] = [
 ("desayuno","Confiserie Sprüngli (Paradeplatz)",["gastro","romantico"],"El salón de té de la Paradeplatz, de 1859: los Luxemburgerli (macarons diminutos) y desayuno en el primer piso.","Luxemburgerli Spruengli","Confiserie Sprüngli, Paradeplatz, Zürich",{}),
 ("sight","Altstadt y Niederdorf",["foto","compras","gastro"],"El casco antiguo a los dos lados del río Limmat: callejuelas, casas gremiales y la animada Niederdorfstrasse.","Zurich old town","Niederdorfstrasse, Zürich",{"kind":"barrio"}),
 ("sight","Grossmünster",["cultural","foto"],"La iglesia de las dos torres, donde predicó Zwinglio y empezó la Reforma suiza. Se puede subir a una de las torres.","Grossmunster Zurich","Grossmünster, Zürich",{"kind":"iglesia"}),
 ("sight","Fraumünster",["cultural","romantico"],"La iglesia del campanario verde con las cinco vidrieras de colores de Marc Chagall en el coro. Entrada de pago.","Fraumunster Chagall windows","Fraumünster, Zürich",{"kind":"iglesia"}),
 ("sight","Lindenhof",["relax","foto","romantico"],"Una plaza con tilos en lo alto de una colina del casco antiguo, sobre el antiguo fuerte romano: vista del Limmat y de las torres.","Lindenhof Zurich","Lindenhof, Zürich",{"kind":"mirador"}),
 ("sight","Kunsthaus Zürich",["cultural"],"Uno de los grandes museos de arte de Suiza: Giacometti, Munch, los impresionistas y la colección Bührle. Cierra los lunes.","Kunsthaus Zurich","Kunsthaus Zürich",{"kind":"museo"}),
 ("sight","Museo Nacional Suizo",["cultural"],"La historia de Suiza en un castillo de cuento junto a la estación central. Cierra los lunes.","Swiss National Museum Zurich","Landesmuseum Zürich",{"kind":"museo"}),
 ("sight","Bahnhofstrasse",["compras"],"La calle de las joyerías, los relojes y los bancos, de la estación al lago.","Bahnhofstrasse Zurich","Bahnhofstrasse, Zürich",{"kind":"barrio"}),
 ("sight","Lago de Zúrich y Bürkliplatz",["relax","romantico","foto"],"El paseo junto al lago desde la Bürkliplatz, de donde salen los barcos de línea que lo recorren. En días claros se ven los Alpes.","Lake Zurich","Bürkliplatz, Zürich",{"kind":"crucero"}),
 ("sight","Uetliberg",["aventura","foto","relax"],"La montaña de Zúrich, a 20 minutos en el tren S10 desde la estación central: torre-mirador sobre la ciudad, el lago y los Alpes.","Uetliberg view","Uto Kulm, Uetliberg",{"kind":"mirador"}),
 ("sight","Zürich West e Im Viadukt",["compras","fiesta","gastro"],"El antiguo barrio industrial: tiendas y un mercado cubierto bajo los arcos de un viaducto del tren, y la torre de contenedores de Freitag.","Im Viadukt Zurich","Im Viadukt, Zürich",{"kind":"barrio"}),
 ("sight","Excursión a las cataratas del Rin",["aventura","foto"],"La cascada más caudalosa de Europa, en Neuhausen, a unos 45 minutos en tren: barcas hasta la roca del centro.","Rhine Falls","Rheinfall, Neuhausen am Rheinfall",{}),
 ("comida","Zeughauskeller",["gastro","cultural"],"Cervecería en un arsenal del siglo XV junto a la Paradeplatz: salchichas, Zürcher Geschnetzeltes (ternera en salsa con rösti) y cerveza. Abre todos los días.","Zurcher Geschnetzeltes rosti","Zeughauskeller, Bahnhofstrasse 28a, Zürich",{}),
 ("comida","Haus Hiltl",["gastro"],"El restaurante vegetariano más antiguo del mundo (1898): bufé enorme que se paga al peso y carta.","vegetarian buffet","Haus Hiltl, Sihlstrasse 28, Zürich",{}),
 ("cena","Kronenhalle",["gastro","romantico","cultural"],"El restaurante clásico de Zúrich, con cuadros de Chagall, Miró y Picasso en las paredes. Reserva.","Kronenhalle restaurant","Kronenhalle, Rämistrasse 4, Zürich",{"lux":True}),
 ("atardecer","Paseo del lago (Utoquai)",["romantico","relax"],"La orilla este del lago al atardecer, con los cisnes y la luz sobre la otra orilla.","Lake Zurich sunset","Utoquai, Zürich",{"kind":"mirador"}),
 ("disco","Hive",["fiesta"],"Club de electrónica en Zürich West, uno de los más veteranos de la ciudad, con terraza. Abre de jueves a domingo según la agenda.","Zurich techno club","Hive, Geroldstrasse 5, Zürich",{}),
]
C["ginebra"] = [
 ("sight","Jet d'Eau",["foto","romantico"],"El chorro de agua de 140 metros sobre el lago. Se apaga con viento fuerte (bise), con heladas y por mantenimiento.","Jet d'Eau Geneva","Jet d'eau, Genève",{"kind":"monumento"}),
 ("sight","Catedral de San Pedro de Ginebra",["cultural","foto"],"La catedral donde predicaba Calvino, con las torres a las que se sube para ver el lago y la ciudad vieja; debajo, el yacimiento arqueológico.","St Pierre Cathedral Geneva","Cathédrale Saint-Pierre, Genève",{"kind":"iglesia"}),
 ("sight","Ciudad Vieja de Ginebra",["cultural","foto","compras"],"Las calles empedradas en lo alto de la colina: la Place du Bourg-de-Four, el Ayuntamiento con su rampa y anticuarios.","Geneva old town","Place du Bourg-de-Four, Genève",{"kind":"barrio"}),
 ("sight","Muro de la Reforma",["cultural","foto"],"El gran monumento a Calvino y los reformadores en el Parque de los Bastiones, junto a la universidad.","Reformation Wall Geneva","Mur des Réformateurs, Genève",{"kind":"monumento"}),
 ("sight","Jardín Inglés y Reloj de Flores",["relax","foto"],"El reloj hecho de flores junto al lago, símbolo de la relojería ginebrina, con vista al Jet d'Eau.","Flower clock Geneva","L'horloge fleurie, Genève",{"kind":"parque"}),
 ("sight","Palacio de las Naciones",["cultural"],"La sede europea de la ONU: visita guiada de una hora (salas de Asambleas y de los Derechos Humanos, con la cúpula de Barceló). Reserva online; las fechas salen el día 20 del mes anterior y vuelan. Pasaporte o DNI obligatorio.","Palais des Nations","Palais des Nations, Genève",{"kind":"palacio"}),
 ("sight","Museo de la Cruz Roja",["cultural"],"La historia de la ayuda humanitaria contada en tres salas impactantes, frente a la ONU. Cierra los lunes; en 2026 se renueva la exposición por partes.","Red Cross Museum","Musée international de la Croix-Rouge et du Croissant-Rouge, Genève",{"kind":"museo"}),
 ("sight","Museo Patek Philippe",["cultural","compras"],"Cinco siglos de relojes, autómatas y esmaltes de Ginebra en un edificio de Plainpalais. Cierra los lunes.","Patek Philippe Museum","Patek Philippe Museum, Genève",{"kind":"museo"}),
 ("sight","CERN Science Gateway",["cultural","aventura"],"El centro de visitantes del CERN, el laboratorio del acelerador de partículas: exposiciones y talleres gratis. Cierra los lunes; tranvía 18 desde el centro.","CERN Science Gateway","CERN Science Gateway, Meyrin",{"kind":"museo"}),
 ("sight","Bains des Pâquis",["relax","gastro"],"Los baños públicos en un espigón del lago: baño en verano y sauna y hammam en invierno, con su buvette famosa por la fondue en temporada fría.","Bains des Paquis","Bains des Pâquis, Genève",{"kind":"termas"}),
 ("sight","Carouge",["compras","relax","gastro"],"La «Niza de Ginebra»: un pueblo de estilo sardo del siglo XVIII con plazas, artesanos y cafés, a 10 minutos en tranvía.","Carouge Geneva","Place du Marché, Carouge",{"kind":"barrio"}),
 ("sight","Excursión a Lausana y Montreux",["foto","relax","romantico"],"En tren por la orilla del lago Lemán: la catedral de Lausana y el castillo de Chillon, sobre el agua, junto a Montreux.","Chillon Castle","Château de Chillon, Veytaux",{}),
 ("comida","Café du Soleil",["gastro"],"El bistró del pueblo de Petit-Saconnex, conocido por su fondue de queso.","cheese fondue","Café du Soleil, Place du Petit-Saconnex 6, Genève",{}),
 ("cena","Brasserie des Halles de l'Île",["gastro","romantico"],"En el antiguo mercado sobre una isla del Ródano, con terraza encima del agua.","Geneva brasserie Rhone","Halles de l'Île, Genève",{}),
 ("atardecer","Bains des Pâquis al atardecer",["romantico","relax"],"El final del espigón de los Bains, frente al Jet d'Eau y la ciudad vieja: la gente se sienta en las rocas a ver caer el sol.","Geneva lake sunset","Phare des Pâquis, Genève",{"kind":"mirador"}),
]
C["lucerna"] = [
 ("sight","Puente de la Capilla (Kapellbrücke)",["foto","romantico","cultural"],"El puente cubierto de madera del siglo XIV sobre el río Reuss, con pinturas en el techo y la torre del Agua. Se cruza a cualquier hora.","Kapellbrucke Lucerne","Kapellbrücke, Luzern",{"kind":"puente"}),
 ("sight","Monumento al León",["cultural","foto"],"El león moribundo esculpido en la roca, en memoria de los guardias suizos caídos en París en 1792. Gratis.","Lion Monument Lucerne","Löwendenkmal, Luzern",{"kind":"monumento"}),
 ("sight","Murallas de Musegg",["foto","aventura"],"Las murallas medievales con nueve torres sobre la ciudad: se recorren gratis y se sube a varias torres. Del 1 de abril al 1 de noviembre, de 8:00 a 19:00; en invierno, cerradas.","Musegg Wall","Museggmauer, Luzern",{"kind":"mirador"}),
 ("sight","Casco antiguo de Lucerna",["foto","compras"],"Plazas con fachadas pintadas (Weinmarkt, Hirschenplatz) y el puente de Spreuer, con su danza de la muerte pintada.","Lucerne old town Weinmarkt","Weinmarkt, Luzern",{"kind":"barrio"}),
 ("sight","Museo Suizo del Transporte",["aventura","cultural"],"Trenes, barcos, aviones y un planetario a orillas del lago. Ideal con niños.","Swiss Museum of Transport","Verkehrshaus der Schweiz, Luzern",{"kind":"museo"}),
 ("sight","Colección Rosengart",["cultural"],"Picasso y Paul Klee en una colección privada junto a la estación.","Rosengart Collection","Sammlung Rosengart, Luzern",{"kind":"museo"}),
 ("sight","Iglesia de los Jesuitas de Lucerna",["cultural","foto"],"La primera gran iglesia barroca de Suiza, blanca y rosa, sobre el río.","Jesuit Church Lucerne","Jesuitenkirche, Luzern",{"kind":"iglesia"}),
 ("sight","Barco por el lago de los Cuatro Cantones",["relax","romantico","foto"],"Los barcos de línea (algunos de vapor) recorren el lago entre montañas desde el muelle de la estación.","Lake Lucerne steamer","Bahnhofquai, Luzern",{"kind":"crucero"}),
 ("sight","Excursión al monte Pilatus",["aventura","foto"],"La montaña de Lucerna: el tren cremallera más empinado del mundo desde Alpnachstad (en 2026, del 11 de mayo al 29 de noviembre) y, el resto del año, teleférico desde Kriens (salvo semanas de mantenimiento en otoño).","Mount Pilatus","Pilatus Kulm",{}),
 ("sight","Excursión al Rigi",["aventura","foto","relax"],"La «reina de las montañas»: barco hasta Vitznau y tren cremallera hasta Rigi Kulm, con vistas al lago y los Alpes.","Rigi Kulm","Rigi Kulm",{}),
 ("comida","Wirtshaus Galliker",["gastro","cultural"],"Taberna lucernesa de toda la vida: la Luzerner Chügelipastete (volován de ternera en salsa) y rösti.","Swiss pastry vol au vent","Wirtshaus Galliker, Schützenstrasse 1, Luzern",{}),
 ("cena","Old Swiss House",["gastro","romantico"],"Casa con entramado de madera junto al Monumento al León: el escalope vienés se prepara en la mesa.","Wiener Schnitzel","Old Swiss House, Löwenplatz 4, Luzern",{"lux":True}),
 ("atardecer","Paseo del lago de Lucerna (Nationalquai)",["romantico","relax"],"El paseo con castaños junto al lago, con el Pilatus recortado al fondo al caer el sol.","Lucerne promenade sunset","Nationalquai, Luzern",{"kind":"mirador"}),
]

CENTER = {"zurich": (47.3717, 8.5423), "ginebra": (46.2044, 6.1432), "lucerna": (47.0502, 8.3093)}
TITLE = "Zúrich, Ginebra y Lucerna"
PATCHES = []
EXTRA_JS = r'''Object.assign(KEYCC,{zurich:"CH",ginebra:"CH",lucerna:"CH"});
Object.assign(FARES,{zurich:"billete ZVV (tranvía, bus, tren y barcos del lago), en máquina o app",ginebra:"billete TPG (tranvía, bus y Mouettes del lago); muchos hoteles dan la Geneva Transport Card gratis",lucerna:"billete Passepartout de bus, en máquina o app"});
Object.assign(CURR,{zurich:{sym:"CHF",rate:.94,step:1,mult:1.7},ginebra:{sym:"CHF",rate:.94,step:1,mult:1.7},lucerna:{sym:"CHF",rate:.94,step:1,mult:1.6}});
Object.assign(ALIAS,{zurich:"zurich",zuerich:"zurich",ginebra:"ginebra",geneve:"ginebra",geneva:"ginebra",genf:"ginebra",lucerna:"lucerna",luzern:"lucerna",lucerne:"lucerna"});
Object.assign(AUXQ,{zurich:"Zürich",ginebra:"Geneva",lucerna:"Lucerne"});
if(!DESTINOS.some(d=>d.n==="Zúrich"))DESTINOS.push({n:"Zúrich",c:"Suiza",fl:"🇨🇭",key:"zurich"});
if(!DESTINOS.some(d=>d.n==="Ginebra"))DESTINOS.push({n:"Ginebra",c:"Suiza",fl:"🇨🇭",key:"ginebra"});
if(!DESTINOS.some(d=>d.n==="Lucerna"))DESTINOS.push({n:"Lucerna",c:"Suiza",fl:"🇨🇭",key:"lucerna"});
Object.assign(TRANSIT,{
  zurich:"El casco antiguo y el lago se hacen andando; para lo demás, tranvía. El mismo billete ZVV vale para tranvía, bus, tren de cercanías (al Uetliberg, S10) y los barcos del lago.",
  ginebra:"El centro, la ciudad vieja y el lago se recorren andando. Tranvía y bus TPG; las «Mouettes» amarillas cruzan el lago con el mismo billete. Al CERN, tranvía 18. Si duermes en hotel, pide la Geneva Transport Card: transporte gratis.",
  lucerna:"Todo el centro se hace andando en 15 minutos. Los barcos del lago salen frente a la estación. Al Pilatus: barco o tren a Alpnachstad y cremallera (de mayo a noviembre), o bus a Kriens y teleférico.",
});
SEASON.push([/murallas de musegg/i,[4,5,6,7,8,9,10],"del 1 de abril al 1 de noviembre (en invierno, cerradas)"]);
CLOSED.push([/^kunsthaus z[uü]rich$/i,1,"los lunes"],[/museo nacional suizo/i,1,"los lunes"],[/museo de la cruz roja/i,1,"los lunes"],[/museo patek philippe/i,1,"los lunes"],[/cern science gateway/i,1,"los lunes"]);
HOURS.unshift([/murallas de musegg/i,"08:00","19:00"],[/cern science gateway/i,"09:00","17:00"],[/museo de la cruz roja/i,"10:00","17:00"],[/museo patek philippe/i,"14:00","18:00"],[/zeughauskeller/i,"11:30","23:00"]);
BOOK.push([/palacio de las naciones/i,"en cuanto salgan las fechas (el día 20 del mes anterior)","Visitas guiadas con cupo; lleva pasaporte o DNI y llega 30 minutos antes por el control."],[/cern science gateway/i,"unos días","Gratis, pero con registro previo."],[/^kronenhalle$/i,"unos días",""],[/old swiss house/i,"unos días",""]);
DURX.push([/^kunsthaus z[uü]rich$/i,150],[/museo nacional suizo/i,120],[/^uetliberg$/i,180],[/palacio de las naciones/i,120],[/cern science gateway/i,150],[/bains des p[aâ]quis$/i,120],[/museo suizo del transporte/i,240],[/murallas de musegg/i,60],[/barco por el lago de los cuatro/i,90]);
HILLHOW.push([/^uetliberg$/i,"Tren S10 desde la estación central hasta Uetliberg (20 minutos) y 10 minutos de cuesta hasta la torre."],[/^lindenhof$/i,"Cuesta corta desde la Rennweg o la orilla del Limmat."],
  [/murallas de musegg/i,"Cuesta corta desde el casco antiguo (por la Museggstrasse); a las torres se sube por escaleras de madera."]);
CLUBN.push([/^hive$/i,[4,5,6,0],"de jueves a domingo según la agenda"]);
Object.assign(VENUEX,{
  "Palacio de las Naciones":{busy:"Reserva en cuanto salgan las fechas (el día 20 del mes anterior): los grupos se llenan en horas.",bring:"Pasaporte o DNI y equipaje pequeño (hay control de seguridad).",price:"22 CHF",tip:"Fuera, en la Place des Nations, está la «Silla rota», el monumento contra las minas."},
  "Puente de la Capilla (Kapellbrücke)":{busy:"A primera hora de la mañana o de noche, iluminado: de día pasan grupos sin parar.",bring:"Nada: es gratis y está siempre abierto.",price:"Gratis",tip:"Muchas pinturas del techo se perdieron en el incendio de 1993: fíjate en las que están quemadas."},
});
Object.assign(INFO_MAS.best,{zurich:["May – Sep","16° – 25°"],ginebra:["May – Sep","17° – 27°"],lucerna:["May – Oct","15° – 24°"]});
Object.assign(INFO_MAS.country,{"Suiza":["Alemán, francés o italiano según la zona (inglés muy extendido)","Tipo J (vale el C) · 230V: lleva adaptador"]});
Object.assign(INFO_MAS.cur,{zurich:"Franco suizo (CHF)",ginebra:"Franco suizo (CHF)",lucerna:"Franco suizo (CHF)"});
Object.assign(GUIDE_REV,{zurich:"nov. 2026",ginebra:"nov. 2026",lucerna:"nov. 2026"});
'''
