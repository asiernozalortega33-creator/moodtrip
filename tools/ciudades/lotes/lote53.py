# Lote 53: Skopie, Prizren y Pristina (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["skopie"] = [
 ("sight","Viejo Bazar de Skopie",["foto","gastro","compras"],"La Čaršija otomana, de callejones con mezquitas, caravasares, joyeros y casas de kebab.","Old Bazaar Skopje","Old Bazaar, Skopje",{"kind":"barrio"}),
 ("sight","Fortaleza de Skopie (Kale)",["foto","cultural"],"Las murallas sobre la colina del bazar, con vistas del río Vardar y la ciudad; entrada libre (el horario no está claro).","Kale Fortress Skopje","Skopje Fortress",{"kind":"mirador"}),
 ("sight","Puente de Piedra de Skopie",["foto"],"El puente otomano sobre el Vardar, símbolo de la ciudad, entre la plaza y el bazar.","Stone Bridge Skopje","Stone Bridge, Skopje",{"kind":"puente"}),
 ("sight","Plaza de Macedonia",["foto"],"La gran plaza de las estatuas gigantes y las fachadas neoclásicas del proyecto «Skopje 2014».","Macedonia Square Skopje","Macedonia Square, Skopje",{"kind":"plaza"}),
 ("sight","Iglesia de San Salvador (Skopie)",["cultural"],"La pequeña iglesia semienterrada del bazar, con un iconostasio de nogal tallado del siglo XIX.","Church of St Saviour Skopje","Church of St. Saviour, Skopje",{"kind":"iglesia"}),
 ("sight","Casa Memorial de la Madre Teresa",["cultural"],"El museo en el lugar de la iglesia donde la bautizaron, en la calle peatonal. Confirma el horario.","Memorial House of Mother Teresa Skopje","Memorial House of Mother Teresa, Skopje",{"kind":"museo"}),
 ("sight","Excursión al cañón de Matka",["aventura","foto","relax"],"El cañón del río Treska con monasterios y barcas o kayak por el embalse, a 30 minutos.","Matka Canyon","Matka Canyon",{}),
]
C["prizren"] = [
 ("sight","Mezquita de Sinan Pasha",["cultural","foto"],"La mezquita otomana de 1615 junto al río, con su cúpula y su minarete dominando el centro.","Sinan Pasha Mosque Prizren","Sinan Pasha Mosque, Prizren",{"kind":"iglesia"}),
 ("sight","Puente de piedra de Prizren",["foto","romantico"],"El puente otomano de un arco sobre el río Bistrica, en el corazón de la ciudad vieja.","Stone Bridge Prizren","Ura e Gurit, Prizren",{"kind":"puente"}),
 ("sight","Plaza Shadërvan",["gastro","fiesta"],"La plaza empedrada de la fuente, rodeada de terrazas y cafés.","Shadervan Prizren","Shadërvan, Prizren",{"kind":"plaza"}),
 ("sight","Ciudad vieja de Prizren",["foto","compras"],"Las calles de casas otomanas, hammams y talleres de filigrana de plata a ambos lados del río.","Prizren old town","Prizren",{"kind":"barrio"}),
 ("atardecer","Fortaleza de Prizren",["romantico","foto"],"La subida a la fortaleza sobre la ciudad, con los minaretes y campanarios a los pies al atardecer.","Prizren Fortress view","Kalaja e Prizrenit",{"kind":"mirador"}),
]
C["pristina"] = [
 ("sight","Monumento Newborn",["foto"],"Las letras gigantes de la independencia de 2008, que se repintan cada año con un mensaje nuevo.","Newborn monument Pristina","Newborn Monument, Prishtinë",{"kind":"monumento"}),
 ("sight","Biblioteca Nacional de Kosovo",["foto","cultural"],"El edificio de cúpulas y celosía metálica de 1982, de los más discutidos del mundo.","National Library of Kosovo","Biblioteka Kombëtare e Kosovës",{"kind":"monumento"}),
 ("sight","Bulevar Madre Teresa",["compras","fiesta"],"La gran avenida peatonal del centro, con cafés, tiendas y paseo de tarde.","Mother Teresa Boulevard Pristina","Bulevardi Nënë Tereza, Prishtinë",{"kind":"barrio"}),
 ("sight","Catedral de la Madre Teresa (Pristina)",["cultural","foto"],"La catedral católica de ladrillo, con un campanario mirador sobre la ciudad.","Mother Teresa Cathedral Pristina","Katedralja Nënë Tereza, Prishtinë",{"kind":"iglesia"}),
 ("sight","Excursión al monasterio de Gračanica",["cultural"],"El monasterio serbio del siglo XIV de frescos, Patrimonio de la Humanidad, a 15 minutos.","Gračanica Monastery","Gračanica Monastery",{}),
]

# Mesa y noche (dic. 2026). Fuentes: In Your Pocket (Destan, Teteks), Lonely Planet, Spotted by Locals, Wanderlog
# (Skopie); Wander-lush, Wanderlog (sep. 2025), Lonely Planet, MileHacker (Prizren); Arrival Guides (Liburnia,
# Country House), Culture Trip, Spotted by Locals, Wanderlog (oct. 2025) en Pristina.
C["skopie"] += [
 ("comida","Destan",["gastro"],"Los kebapi (ćevapi) del bazar viejo desde 1913, a la brasa; el local de la Čaršija es el que tiene ambiente.","Destan Skopje kebapi","Destan, Skopje",{}),
 ("comida","Kaj Serdarot",["gastro"],"Enfrente de Destan, kebapi igual de buenos con menos pulido y más gente de aquí.","Kaj Serdarot Skopje","Kaj Serdarot, Skopje",{}),
 ("cena","Bushi (Skopie)",["gastro","romantico"],"Vino y cena en lo alto del bazar viejo.","Bushi Skopje","Bushi, Skopje",{}),
 ("cena","Chardak",["gastro"],"Cocina macedonia tradicional.","Chardak Skopje","Čardak, Skopje",{}),
 ("copas","Gnezdo Kitchen Bar",["fiesta"],"Buen café, comida y rock en directo los viernes, en la calle Makedonija.","Gnezdo Skopje","Gnezdo, Skopje",{}),
]
C["prizren"] += [
 ("comida","Te Syla (Prizren)",["gastro"],"De los restaurantes más famosos de Kosovo, en el paseo del río Bistrica: qebapa a la Prizren, queso frito y parrilla.","Te Syla Prizren","Te Syla, Prizren",{}),
 ("cena","Beska (Prizren)",["gastro","romantico"],"Restaurante en la ladera que sube a la fortaleza, junto a la plaza Shadërvan, con vistas del casco viejo: qebapa y tava.","Beska Prizren","Beska, Prizren",{}),
 ("cena","Napoletana Nostra",["gastro"],"Pizza napolitana de verdad en una esquina del casco viejo.","Napoletana Nostra Prizren","Napoletana Nostra, Prizren",{}),
]
C["pristina"] += [
 ("comida","Liburnia",["gastro"],"Cocina hecha al momento en una casa antigua: flija (tarta de capas de crepe) y tava. Lunes a sábado de 8 a 23; domingo desde las 12.","Liburnia Pristina","Liburnia, Prishtinë",{}),
 ("cena","Pishat",["gastro"],"Cocina tradicional en el centro, con grandes terrazas en verano.","Pishat Pristina","Pishat, Prishtinë",{}),
 ("cena","Babaghanoush (Pristina)",["gastro"],"De los mejores de los Balcanes según Culture Trip: menú vegetariano de temporada y tavë kosi.","Babaghanoush Pristina","Babaghanoush, Prishtinë",{}),
 ("cena","Te Syla (Pristina)",["gastro"],"Parrilla tradicional, sobre todo qebapa.","Te Syla Pristina","Te Syla, Prishtinë",{}),
]

CENTER = {"skopie": (41.9965, 21.4314), "prizren": (42.2139, 20.7397), "pristina": (42.6629, 21.1655)}
TITLE = "Skopie, Prizren y Pristina"
PATCHES = []
EXTRA_JS = r'''Object.assign(LOCALES,{XK:{...LOCALES.HR,n:"Kosovo"}});
Object.assign(KEYCC,{skopie:"MK",prizren:"XK",pristina:"XK"});
Object.assign(FARES,{skopie:"bus urbano",prizren:"el centro se hace andando",pristina:"el centro se hace andando; bus urbano"});
Object.assign(CURR,{skopie:{sym:"den",rate:61.5,step:50,mult:.5},prizren:{eur:1,mult:.5},pristina:{eur:1,mult:.5}});
Object.assign(ALIAS,{skopie:"skopie",skopje:"skopie",prizren:"prizren","prizren kosovo":"prizren",pristina:"pristina",prishtina:"pristina",prishtine:"pristina"});
Object.assign(AUXQ,{skopie:"Skopje",prizren:"Prizren",pristina:"Pristina"});
if(!DESTINOS.some(d=>d.n==="Skopie"))DESTINOS.push({n:"Skopie",c:"Macedonia del Norte",fl:"🇲🇰",key:"skopie"});
if(!DESTINOS.some(d=>d.n==="Prizren"))DESTINOS.push({n:"Prizren",c:"Kosovo",fl:"🇽🇰",key:"prizren"});
if(!DESTINOS.some(d=>d.n==="Pristina"))DESTINOS.push({n:"Pristina",c:"Kosovo",fl:"🇽🇰",key:"pristina"});
Object.assign(TRANSIT,{
  skopie:"El centro y el bazar se hacen andando, cruzando el Puente de Piedra. Al cañón de Matka, bus o taxi.",
  prizren:"La ciudad vieja se hace andando; a la fortaleza, subida a pie por el barrio alto.",
  pristina:"El centro se hace andando; a Gračanica, bus o taxi.",
});
DURX.push([/excursi[oó]n al ca[nñ][oó]n de matka/i,300],[/excursi[oó]n al monasterio de gra[cč]anica/i,180]);
Object.assign(INFO_MAS.country,{"Kosovo":["Albanés y serbio","Tipo C y F · 230V"]});
Object.assign(INFO_MAS.best,{skopie:["May – Jun · Sep","23° – 30°"],prizren:["May – Jun · Sep","22° – 29°"],pristina:["May – Jun · Sep","21° – 27°"]});
Object.assign(INFO_MAS.cur,{skopie:"Denar macedonio (den)",prizren:"Euro (€)",pristina:"Euro (€)"});
Object.assign(GUIDE_REV,{skopie:"nov. 2026",prizren:"nov. 2026",pristina:"nov. 2026"});
'''
