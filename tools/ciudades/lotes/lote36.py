# Lote 36: Graz, Berna y Zermatt (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["graz"] = [
 ("sight","Schlossberg y Torre del Reloj",["foto","romantico"],"La colina sobre el casco antiguo con la Torre del Reloj (Uhrturm), símbolo de la ciudad; se sube a pie por la escalera, en funicular o en ascensor.","Uhrturm Graz Schlossberg","Uhrturm, Graz",{"kind":"mirador"}),
 ("sight","Hauptplatz de Graz",["foto"],"La plaza mayor con el ayuntamiento y las casas pintadas, a los pies del Schlossberg.","Hauptplatz Graz","Hauptplatz, Graz",{"kind":"plaza"}),
 ("sight","Kunsthaus Graz",["cultural","foto"],"El museo de arte contemporáneo en forma de burbuja azul junto al Mur, el «amigable alienígena». Confirma los días de apertura en su web.","Kunsthaus Graz friendly alien","Kunsthaus Graz",{"kind":"museo"}),
 ("sight","Murinsel",["foto"],"La isla-puente de acero y cristal en mitad del río Mur, con café.","Murinsel Graz","Murinsel, Graz",{"kind":"puente"}),
 ("sight","Arsenal de Estiria (Landeszeughaus)",["cultural"],"La mayor armería histórica del mundo, con miles de armaduras y armas del siglo XVII. De noviembre a diciembre, solo con visita guiada; cerrada del 7 de enero al 31 de marzo de 2027 por obras, y los lunes.","Landeszeughaus Graz armour","Landeszeughaus, Graz",{"kind":"museo"}),
 ("sight","Palacio de Eggenberg",["cultural","romantico"],"El palacio barroco Patrimonio de la Humanidad, con pavos reales en el parque. Las salas de gala, solo con visita guiada, de finales de marzo a octubre (cerrado los lunes).","Schloss Eggenberg Graz","Schloss Eggenberg, Graz",{"kind":"palacio"}),
 ("sight","Catedral y Mausoleo de Graz",["cultural"],"La catedral gótica y, al lado, el mausoleo manierista del emperador Fernando II.","Mausoleum Graz","Mausoleum Kaiser Ferdinand II, Graz",{"kind":"iglesia"}),
 ("sight","Herrengasse",["compras","foto"],"La calle principal, con la Casa Pintada y el patio renacentista del Landhaus.","Herrengasse Graz Landhaus","Herrengasse, Graz",{"kind":"barrio"}),
 ("sight","Excursión a la ruta del vino de Estiria del Sur",["gastro","relax","foto"],"Colinas de viñedos junto a la frontera eslovena, con tabernas (Buschenschank) y vino blanco, a una hora en coche.","Südsteirische Weinstraße","Gamlitz",{}),
]
C["berna"] = [
 ("sight","Casco antiguo de Berna",["foto","compras"],"Seis kilómetros de soportales de piedra, fuentes de colores y sótanos con tiendas, Patrimonio de la Humanidad, en un meandro del Aare.","Bern old town arcades","Kramgasse, Bern",{"kind":"barrio"}),
 ("sight","Zytglogge",["foto","cultural"],"La torre del reloj medieval con su reloj astronómico y las figuras que se mueven unos minutos antes de cada hora.","Zytglogge Bern","Zytglogge, Bern",{"kind":"monumento"}),
 ("sight","Catedral de Berna",["cultural","foto"],"La catedral gótica con el Juicio Final tallado en la portada y la torre más alta de Suiza.","Berner Münster","Berner Münster",{"kind":"iglesia"}),
 ("sight","Palacio Federal (Bundeshaus)",["cultural"],"El parlamento suizo, con cúpula y terraza sobre el Aare. Visitas guiadas gratis de martes a sábado fuera de las sesiones, con reserva online (como mucho, tres días antes); del 27 de enero al 2 de febrero de 2027, sin visitas.","Bundeshaus Bern","Bundeshaus, Bern",{"kind":"monumento"}),
 ("sight","Parque de los Osos de Berna",["relax"],"El recinto de los osos, símbolo de la ciudad, en la ladera junto al puente de Nydegg.","BärenPark Bern","BärenPark, Bern",{"kind":"parque"}),
 ("sight","Zentrum Paul Klee",["cultural"],"El museo de Paul Klee en las tres olas de acero de Renzo Piano, a las afueras. Cerrado los lunes; de 10 a 17.","Zentrum Paul Klee","Zentrum Paul Klee, Bern",{"kind":"museo"}),
 ("sight","Orilla del Aare (Marzili)",["relax"],"El paseo por el río verde bajo el Bundeshaus, con los baños públicos de Marzili.","Aare Marzili Bern","Marzili, Bern",{"kind":"barrio"}),
 ("sight","Excursión a Thun",["foto","relax"],"El castillo y el lago de Thun, con las montañas del Oberland al fondo, a 20 minutos en tren.","Thun castle lake","Schloss Thun",{}),
 ("atardecer","Rosengarten de Berna",["romantico","foto"],"La rosaleda en la colina frente al casco antiguo, con la mejor vista de los tejados y el meandro.","Rosengarten Bern view","Rosengarten, Bern",{"kind":"mirador"}),
]
C["zermatt"] = [
 ("sight","Gornergrat",["foto","aventura"],"El tren cremallera a 3.089 metros, con el Cervino y 29 cumbres de más de 4.000 metros delante. Sale cada 24 minutos casi todo el año; del 2 al 14 de noviembre de 2026, sin trenes por obras.","Gornergrat Matterhorn view","Gornergrat",{"kind":"mirador"}),
 ("sight","Matterhorn Glacier Paradise",["aventura","foto"],"El teleférico más alto de Europa, a 3.883 metros, con el palacio de hielo y vistas a Italia. Cerrado del 1 de noviembre de 2026 al 2 de mayo de 2027.","Matterhorn Glacier Paradise","Matterhorn Glacier Paradise, Zermatt",{"kind":"mirador"}),
 ("sight","Bahnhofstrasse de Zermatt",["compras","foto"],"La calle principal del pueblo sin coches, de la estación a la iglesia, con chalés, tiendas y relojerías.","Zermatt Bahnhofstrasse","Bahnhofstrasse, Zermatt",{"kind":"barrio"}),
 ("sight","Hinterdorf",["foto","cultural"],"El barrio viejo de graneros de madera sobre losas de piedra (contra los ratones), junto a la iglesia.","Hinterdorf Zermatt","Hinterdorfstrasse, Zermatt",{"kind":"barrio"}),
 ("sight","Puente de la iglesia (Kirchbrücke)",["foto","romantico"],"El puente sobre el río Vispa con la vista clásica del Cervino; al amanecer, la cumbre se enciende de rosa.","Kirchbrücke Zermatt Matterhorn","Kirchbrücke, Zermatt",{"kind":"mirador"}),
 ("sight","Sunnegga",["aventura","foto","relax"],"El funicular subterráneo hasta los 2.288 metros, con el lago Leisee y el Cervino reflejado.","Sunnegga Leisee Matterhorn","Sunnegga, Zermatt",{"kind":"mirador"}),
]

CENTER = {"graz": (47.0707, 15.4395), "berna": (46.9480, 7.4474), "zermatt": (46.0207, 7.7491)}
TITLE = "Graz, Berna y Zermatt"
PATCHES = []
EXTRA_JS = r'''Object.assign(KEYCC,{graz:"AT",berna:"CH",zermatt:"CH"});
Object.assign(FARES,{graz:"tranvía Graz Linien",berna:"tranvía y bus Bernmobil",zermatt:"el pueblo se hace andando; buses eléctricos"});
Object.assign(CURR,{graz:{eur:1,mult:.95},berna:{sym:"CHF",rate:.94,step:1,mult:1.6},zermatt:{sym:"CHF",rate:.94,step:1,mult:1.9}});
Object.assign(ALIAS,{graz:"graz","graz austria":"graz",berna:"berna",bern:"berna",berne:"berna","berna suiza":"berna",zermatt:"zermatt","zermatt suiza":"zermatt",cervino:"zermatt",matterhorn:"zermatt"});
Object.assign(AUXQ,{graz:"Graz",berna:"Bern",zermatt:"Zermatt"});
if(!DESTINOS.some(d=>d.n==="Graz"))DESTINOS.push({n:"Graz",c:"Austria",fl:"🇦🇹",key:"graz"});
if(!DESTINOS.some(d=>d.n==="Berna"))DESTINOS.push({n:"Berna",c:"Suiza",fl:"🇨🇭",key:"berna"});
if(!DESTINOS.some(d=>d.n==="Zermatt"))DESTINOS.push({n:"Zermatt",c:"Suiza",fl:"🇨🇭",key:"zermatt"});
Object.assign(TRANSIT,{
  graz:"El casco antiguo se hace andando; al Schlossberg, funicular o ascensor. A Eggenberg, tranvía.",
  berna:"El casco antiguo se hace andando, con bajadas al río. Al Zentrum Paul Klee, bus; a Thun, tren.",
  zermatt:"Zermatt no tiene coches: se llega en tren desde Täsch o Visp. Todo se hace andando o en bus eléctrico; a las cumbres, el tren del Gornergrat y los teleféricos.",
});
CLOSED.push([/^arsenal de estiria/i,1,"los lunes"],[/^palacio de eggenberg$/i,1,"los lunes"],[/^zentrum paul klee$/i,1,"los lunes"],[/^palacio federal \(bundeshaus\)$/i,[0,1],"los domingos y los lunes"]);
HOURS.unshift([/^zentrum paul klee$/i,"10:00","17:00","17:00"],[/^palacio de eggenberg$/i,"10:00","18:00","18:00"]);
SEASON.push([/^arsenal de estiria/i,[4,5,6,7,8,9,10,11,12],"de abril a diciembre (del 7 de enero al 31 de marzo de 2027, cerrado)"],[/^palacio de eggenberg$/i,[4,5,6,7,8,9,10],"de finales de marzo a octubre"],[/^matterhorn glacier paradise$/i,[5,6,7,8,9,10],"de mayo a octubre (del 1-11-2026 al 2-05-2027, cerrado)"]);
BOOK.push([/^palacio federal \(bundeshaus\)$/i,"3 días","La reserva online se abre tres días antes; 30 plazas por visita."]);
DURX.push([/excursi[oó]n a la ruta del vino de estiria/i,420],[/excursi[oó]n a thun/i,300],[/^gornergrat$/i,240],[/^matterhorn glacier paradise$/i,240],[/^sunnegga$/i,180]);
HILLHOW.push([/^gornergrat$/i,"en el tren cremallera desde la estación de Zermatt"],[/^matterhorn glacier paradise$/i,"en los teleféricos desde la estación del sur del pueblo"],[/^sunnegga$/i,"en el funicular subterráneo desde el río, junto al centro"]);
Object.assign(INFO_MAS.best,{graz:["May – Sep","19° – 26°"],berna:["May – Sep","18° – 24°"],zermatt:["Jul – Sep · Dic – Abr","15° – 20°"]});
Object.assign(INFO_MAS.cur,{graz:"Euro (€)",berna:"Franco suizo (CHF)",zermatt:"Franco suizo (CHF)"});
Object.assign(GUIDE_REV,{graz:"nov. 2026",berna:"nov. 2026",zermatt:"nov. 2026"});
'''
