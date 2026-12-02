# Lote 17: Hamburgo y Colonia (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["hamburgo"] = [
 ("desayuno","Café Paris",["gastro","romantico"],"Brasserie francesa junto al Ayuntamiento, en una antigua carnicería con techo de azulejos: desayuno y café con croissant.","Hamburg cafe tiles","Cafe Paris, Rathausstraße 4, Hamburg",{}),
 ("sight","Plaza de la Elbphilharmonie",["foto","cultural"],"El mirador a 37 metros que rodea el edificio entre el ladrillo y el cristal: el puerto, las grúas y el río. Gratis, abre todos los días (en la entrada dan un ticket con hora).","Elbphilharmonie Plaza","Elbphilharmonie, Hamburg",{"kind":"mirador"}),
 ("sight","Speicherstadt y barrio de Kontorhäuser",["foto","cultural"],"Los almacenes de ladrillo sobre canales y, enfrente, el Chilehaus con forma de proa: Patrimonio de la Humanidad. Al anochecer se iluminan.","Speicherstadt Hamburg","Chilehaus, Fischertwiete 1, Hamburg",{"kind":"barrio"}),
 ("sight","Miniatur Wunderland",["aventura","cultural"],"La mayor maqueta de trenes del mundo, con aeropuerto que funciona, en la Speicherstadt. Abre todos los días; compra la entrada con hora en su web.","Miniatur Wunderland","Miniatur Wunderland, Hamburg",{"kind":"museo"}),
 ("sight","Hamburger Kunsthalle",["cultural"],"De los maestros antiguos a Caspar David Friedrich (el «Caminante sobre el mar de nubes») y arte contemporáneo. Cierra los lunes.","Hamburger Kunsthalle","Hamburger Kunsthalle, Hamburg",{"kind":"museo"}),
 ("sight","Mercado del pescado de Hamburgo",["gastro","fiesta","foto"],"Solo los domingos, al amanecer: vendedores a voz en grito, bocadillos de pescado y banda en vivo en la vieja lonja. De 5:00 a 9:30 (de mediados de noviembre a mediados de marzo, desde las 7:00).","Hamburg Fischmarkt","Fischauktionshalle, Hamburg",{"kind":"mercado"}),
 ("sight","Ferry 62 por el puerto",["foto","relax"],"El ferry de línea HADAG 62 desde Landungsbrücken hasta Finkenwerder: un crucero por el puerto con el billete normal de transporte.","Hamburg harbour ferry","Landungsbrücken, Hamburg",{"kind":"crucero"}),
 ("sight","Túnel viejo del Elba",["aventura","cultural"],"El túnel de 1911 bajo el río, con ascensores para coches y paredes de azulejos; al otro lado, la mejor vista de Landungsbrücken.","St Pauli Elbtunnel","St. Pauli-Elbtunnel, Hamburg",{"kind":"monumento"}),
 ("sight","Iglesia de San Miguel (Michel)",["cultural","foto"],"La iglesia barroca blanca de Hamburgo: sube a la torre (también en ascensor) para ver el puerto.","St Michaelis Hamburg","Hauptkirche St. Michaelis, Hamburg",{"kind":"iglesia"}),
 ("sight","Ayuntamiento de Hamburgo",["cultural","foto"],"El ayuntamiento neorrenacentista de 647 salas, con visitas guiadas, y la plaza junto a las arcadas del Alster.","Hamburg Rathaus","Hamburger Rathaus, Hamburg",{"kind":"palacio"}),
 ("sight","Lago Alster",["relax","romantico"],"El lago en pleno centro: paseo por el Jungfernstieg, barcos de vela y la vuelta al Außenalster en bici o a pie.","Alster lake Hamburg","Jungfernstieg, Hamburg",{"kind":"parque"}),
 ("sight","Planten un Blomen",["relax"],"El gran parque del centro, con jardín japonés y, en verano, fuentes de agua y luz por la noche.","Planten un Blomen","Planten un Blomen, Hamburg",{"kind":"parque"}),
 ("sight","St. Pauli y la Reeperbahn",["fiesta","cultural"],"El barrio del puerto, de los Beatles (Beatles-Platz) y la noche, con bares, clubs y teatros musicales.","Reeperbahn Hamburg","Beatles-Platz, Hamburg",{"kind":"barrio"}),
 ("sight","Excursión a Lübeck",["cultural","foto"],"La reina de la Hansa, a 45 minutos en tren: la puerta de Holsten, iglesias de ladrillo y el mazapán de Niederegger. Patrimonio de la Humanidad.","Lubeck Holstentor","Holstentor, Lübeck",{}),
 ("comida","Brücke 10",["gastro"],"El puesto de bocadillos de pescado (Fischbrötchen) del muelle de Landungsbrücken: arenque, gambas o salmón, mirando al puerto.","Fischbrotchen","Brücke 10, Landungsbrücken, Hamburg",{}),
 ("cena","Old Commercial Room",["gastro","cultural"],"Casa de cocina del norte junto al Michel: el plato es el Labskaus, el guiso de los marineros, con huevo frito y arenque.","Labskaus","Old Commercial Room, Englische Planke 10, Hamburg",{}),
 ("cena","Bullerei",["gastro","fiesta"],"El restaurante de Tim Mälzer en un antiguo matadero del barrio de Schanze: carne, pasta y ambiente.","Hamburg restaurant Schanze","Bullerei, Lagerstraße 34b, Hamburg",{}),
 ("atardecer","Mirador de Dockland",["foto","romantico"],"El edificio de oficinas en forma de proa sobre el Elba: se suben sus escaleras exteriores, gratis, para ver el sol ponerse sobre el puerto.","Dockland Hamburg sunset","Dockland, Hamburg",{"kind":"mirador"}),
 ("copas","Clouds – Heaven's Bar",["fiesta","romantico"],"Bar en lo alto de las Tanzende Türme, al principio de la Reeperbahn, con vista del puerto y la ciudad.","rooftop bar Hamburg","clouds – Heaven’s Bar & Kitchen, Reeperbahn 1, Hamburg",{}),
 ("disco","Uebel & Gefährlich",["fiesta"],"Club en un búnker antiaéreo de la Segunda Guerra Mundial, en el piso 4: electrónica y conciertos. Mira la agenda.","bunker club Hamburg","Uebel und Gefährlich, Feldstraße 66, Hamburg",{}),
]
C["colonia"] = [
 ("desayuno","Café Reichard",["gastro","romantico"],"El café clásico frente a la catedral, con terraza y tartas: desayuno con el Dom delante.","Cologne cafe cathedral","Café Reichard, Unter Fettenhennen 11, Köln",{}),
 ("sight","Catedral de Colonia",["cultural","foto"],"La catedral gótica más grande del norte de Europa, Patrimonio de la Humanidad, con el relicario de los Reyes Magos. Se puede subir a la torre sur: más de 500 escalones.","Cologne Cathedral","Kölner Dom, Köln",{"kind":"iglesia"}),
 ("sight","Museo Ludwig",["cultural"],"Arte del siglo XX junto a la catedral: Picasso, pop art (Warhol, Lichtenstein) y vanguardia rusa. Cierra los lunes.","Museum Ludwig","Museum Ludwig, Köln",{"kind":"museo"}),
 ("sight","Museo Wallraf-Richartz",["cultural"],"Pintura de la Edad Media al impresionismo, con la escuela de Colonia y Rembrandt. Confirma el día de cierre en su web.","Wallraf-Richartz Museum","Wallraf-Richartz-Museum, Köln",{"kind":"museo"}),
 ("sight","Museo del Chocolate de Colonia",["gastro","aventura"],"En un barco-edificio sobre el Rin: la historia del cacao, una pequeña fábrica y la fuente de chocolate.","Chocolate Museum Cologne","Schokoladenmuseum, Köln",{"kind":"museo"}),
 ("sight","Puente Hohenzollern",["foto","romantico"],"El puente del tren con miles de candados de enamorados, con la catedral al fondo.","Hohenzollern Bridge locks","Hohenzollernbrücke, Köln",{"kind":"puente"}),
 ("sight","Casco antiguo y orilla del Rin",["foto","gastro","relax"],"Las casas de colores del Fischmarkt, la iglesia románica de Groß St. Martin y el paseo junto al río.","Cologne old town Rhine","Groß Sankt Martin, Köln",{"kind":"barrio"}),
 ("sight","Mercados de Navidad de Colonia",["romantico","gastro","compras"],"Varios mercados: el del Dom, el de los ángeles en Neumarkt y el de la Altstadt. En 2026, del 16 de noviembre al 23 de diciembre (el de la Altstadt sigue hasta enero).","Cologne Christmas market","Roncalliplatz, Köln",{"kind":"plaza"}),
 ("sight","Rheinpark",["relax"],"El gran parque de la orilla derecha, con vistas a la catedral y el teleférico que cruza el Rin.","Rheinpark Cologne","Rheinpark, Köln",{"kind":"parque"}),
 ("sight","Excursión a Aquisgrán",["cultural"],"La catedral de Carlomagno (la primera de Alemania en la lista de Patrimonio de la Humanidad) y su trono, a una hora en tren.","Aachen Cathedral","Aachener Dom",{}),
 ("sight","Excursión a Bonn",["cultural","relax"],"La antigua capital, a media hora en tren: la casa natal de Beethoven y el paseo por el Rin.","Beethoven House Bonn","Beethoven-Haus, Bonn",{}),
 ("comida","Früh am Dom",["gastro","cultural"],"La cervecería clásica junto al Dom: los camareros (Köbes) te cambian el vaso de Kölsch sin preguntar hasta que pones el posavasos encima. Salchichas y codillo.","Kolsch beer","Brauhaus Früh am Dom, Am Hof 12, Köln",{}),
 ("comida","Brauerei zur Malzmühle",["gastro"],"Pequeña cervecería del Heumarkt con su propia Kölsch (Mühlen) y cocina renana: pide «Himmel un Ääd» (puré con manzana y morcilla).","German brewery food","Brauerei Zur Malzmühle, Heumarkt 6, Köln",{}),
 ("cena","Brauerei Päffgen",["gastro","fiesta"],"Cervecería de la Friesenstraße que todavía hace su Kölsch en la casa: mesas largas y patio en verano.","Cologne brewhouse","Brauerei Päffgen, Friesenstraße 64, Köln",{}),
 ("atardecer","Mirador del KölnTriangle",["foto","romantico"],"La plataforma del piso 29 de la torre de Deutz, al otro lado del Rin: la catedral y el puente Hohenzollern frente a ti al caer el sol. De pago.","Cologne skyline view","KölnTriangle, Köln",{"kind":"mirador"}),
 ("copas","Barrio Belga",["fiesta","compras"],"El barrio de calles con nombres de ciudades belgas, lleno de bares, tiendas pequeñas y terrazas en la Brüsseler Platz.","Belgisches Viertel Cologne","Brüsseler Platz, Köln",{"kind":"barrio"}),
 ("disco","Bootshaus",["fiesta"],"Uno de los grandes clubs de electrónica de Europa, en el puerto de Mülheim. Viernes y sábados por la noche; mayores de 18.","EDM club","Bootshaus, Auenweg 173, Köln",{}),
]

CENTER = {"hamburgo": (53.5511, 9.9937), "colonia": (50.9375, 6.9603)}
TITLE = "Hamburgo y Colonia"
PATCHES = []
EXTRA_JS = r'''Object.assign(KEYCC,{hamburgo:"DE",colonia:"DE"});
Object.assign(FARES,{hamburgo:"billete HVV (metro, tren, bus y ferris del puerto), en máquina o app",colonia:"billete KVB (tranvía y bus), en máquina o app"});
Object.assign(CURR,{hamburgo:{eur:1,mult:1.05},colonia:{eur:1,mult:1}});
Object.assign(ALIAS,{hamburgo:"hamburgo",hamburg:"hamburgo",colonia:"colonia",koln:"colonia",koeln:"colonia",cologne:"colonia"});
Object.assign(AUXQ,{hamburgo:"Hamburg",colonia:"Cologne"});
if(!DESTINOS.some(d=>d.n==="Hamburgo"))DESTINOS.push({n:"Hamburgo",c:"Alemania",fl:"🇩🇪",key:"hamburgo"});
if(!DESTINOS.some(d=>d.n==="Colonia"))DESTINOS.push({n:"Colonia",c:"Alemania",fl:"🇩🇪",key:"colonia"});
Object.assign(TRANSIT,{
  hamburgo:"Metro (U-Bahn), tren de cercanías (S-Bahn), bus y ferris del puerto van con el mismo billete HVV. El centro, la Speicherstadt y la HafenCity se hacen andando; a St. Pauli y Landungsbrücken, U3 o S-Bahn.",
  colonia:"El centro (catedral, Altstadt, museos) se hace andando desde la estación central, que está al lado del Dom. Tranvía y bus KVB para lo demás; a Deutz y el KölnTriangle, cruzando el puente Hohenzollern a pie (10 minutos).",
});
SEASON.push([/mercados de navidad de colonia/i,[12],"en diciembre (en 2026, del 16 de noviembre al 23 de diciembre)"]);
CLOSED.push([/hamburger kunsthalle/i,1,"los lunes"],[/mercado del pescado de hamburgo/i,[1,2,3,4,5,6],"de lunes a sábado (solo abre los domingos)"],[/^museo ludwig$/i,1,"los lunes"]);
HOURS.unshift([/mercado del pescado de hamburgo/i,"05:00","09:30","09:30"],[/hamburger kunsthalle/i,"10:00","18:00"],[/^museo ludwig$/i,"10:00","18:00"]);
BOOK.push([/miniatur wunderland/i,"unos días","Entrada con hora en su web: sin ella, cola o no entras."],[/plaza de la elbphilharmonie/i,"opcional","El ticket es gratis en la entrada; online se reserva con hora por un pequeño cargo."]);
DURX.push([/miniatur wunderland/i,180],[/plaza de la elbphilharmonie/i,45],[/hamburger kunsthalle/i,120],[/mercado del pescado de hamburgo/i,90],[/ferry 62/i,90],[/^catedral de colonia$/i,90],[/^museo ludwig$/i,120],[/mercados de navidad de colonia/i,90]);
HILLHOW.push([/^catedral de colonia$/i,"La torre sur se sube a pie: más de 500 escalones de caracol, sin ascensor."]);
CLUBN.push([/^bootshaus$/i,[5,6],"viernes y sábados (según el programa)"]);
Object.assign(VENUEX,{
  "Miniatur Wunderland":{busy:"A primera hora o a última; los fines de semana y en vacaciones, con entrada comprada.",bring:"La entrada con hora en el móvil.",price:"Entrada de pago",tip:"Cada 15 minutos se hace de noche en la maqueta: espera a ver cómo se encienden las luces."},
  "Catedral de Colonia":{busy:"Temprano: a mediodía se llena de grupos. Durante las misas se restringe la visita.",bring:"Piernas para la torre.",price:"Gratis (la torre y el tesoro, de pago)",tip:"Busca detrás del altar el relicario dorado de los Reyes Magos."},
});
Object.assign(INFO_MAS.best,{hamburgo:["May – Sep","15° – 23°"],colonia:["May – Sep · Adviento","15° – 25°"]});
Object.assign(GUIDE_REV,{hamburgo:"nov. 2026",colonia:"nov. 2026"});
'''
