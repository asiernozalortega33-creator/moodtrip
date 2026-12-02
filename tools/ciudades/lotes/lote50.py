# Lote 50: Novi Sad, Sarajevo y Mostar (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["novisad"] = [
 ("sight","Fortaleza de Petrovaradin",["foto","cultural","romantico"],"La gran fortaleza austríaca sobre el Danubio, con la torre del «reloj borracho», de agujas al revés (la grande marca las horas) para que se viera desde el río. Se llega cruzando a pie el puente.","Petrovaradin Fortress clock tower","Petrovaradin Fortress",{"kind":"mirador"}),
 ("sight","Plaza de la Libertad (Novi Sad)",["foto"],"La plaza central con el ayuntamiento neorrenacentista y la iglesia católica del Nombre de María.","Trg slobode Novi Sad","Trg slobode, Novi Sad",{"kind":"plaza"}),
 ("sight","Calle Zmaj Jovina",["compras","gastro"],"La calle peatonal de casas de colores del XIX entre la plaza y la calle Dunavska.","Zmaj Jovina Novi Sad","Zmaj Jovina, Novi Sad",{"kind":"barrio"}),
 ("sight","Sinagoga de Novi Sad",["cultural","foto"],"La gran sinagoga modernista de 1909, hoy también sala de conciertos.","Novi Sad Synagogue","Sinagoga, Novi Sad",{"kind":"monumento"}),
 ("sight","Parque del Danubio",["relax"],"El parque romántico del centro, con lago, puentecillos y sauces.","Dunavski park Novi Sad","Dunavski park, Novi Sad",{"kind":"parque"}),
 ("sight","Excursión a Sremski Karlovci",["cultural","gastro","foto"],"El pueblo barroco de las bodegas del vino Bermet, con la catedral ortodoxa y el patriarcado, a 20 minutos en bus.","Sremski Karlovci","Sremski Karlovci",{}),
 ("copas","Laze Telečkog",["fiesta"],"La calle de los bares y terrazas del centro, animada por la noche.","Laze Telečkog Novi Sad","Laze Telečkog, Novi Sad",{}),
]
C["sarajevo"] = [
 ("sight","Baščaršija",["foto","gastro","compras"],"El viejo bazar otomano, con la fuente de madera Sebilj, talleres de cobre y casas de ćevapi y café bosnio.","Baščaršija Sebilj Sarajevo","Sebilj, Sarajevo",{"kind":"barrio"}),
 ("sight","Mezquita de Gazi Husrev-beg",["cultural"],"La gran mezquita otomana del siglo XVI con su patio y fuente de abluciones; se visita fuera de las horas de oración.","Gazi Husrev-beg Mosque","Gazi Husrev-begova džamija, Sarajevo",{"kind":"iglesia"}),
 ("sight","Puente Latino",["cultural","foto"],"El puente otomano junto al que mataron al archiduque Francisco Fernando en 1914.","Latin Bridge Sarajevo","Latinska ćuprija, Sarajevo",{"kind":"puente"}),
 ("sight","Ayuntamiento de Sarajevo (Vijećnica)",["cultural","foto"],"El edificio neomorisco de la antigua biblioteca nacional, quemada en 1992 y reconstruida.","Vijećnica Sarajevo","Vijećnica, Sarajevo",{"kind":"monumento"}),
 ("sight","Catedral del Sagrado Corazón (Sarajevo)",["cultural"],"La catedral católica neogótica de la calle Ferhadija.","Sacred Heart Cathedral Sarajevo","Katedrala Srca Isusova, Sarajevo",{"kind":"iglesia"}),
 ("sight","Túnel de la Esperanza",["cultural"],"El tramo conservado del túnel bajo el aeropuerto por el que entraba todo en la ciudad sitiada, con su museo, junto a Butmir. Todos los días; confirma el horario.","Tunnel of Hope Sarajevo","Tunel spasa, Sarajevo",{"kind":"museo"}),
 ("sight","Teleférico del Trebević",["foto","aventura"],"El teleférico reabierto a la montaña olímpica, con la pista de bobsleigh abandonada y llena de grafitis. Confirma el horario.","Trebević cable car Sarajevo","Trebević Cable Car, Sarajevo",{"kind":"mirador"}),
 ("atardecer","Fortaleza Amarilla (Žuta tabija)",["romantico","foto"],"El bastión sobre el valle, con la ciudad iluminándose abajo y la llamada a la oración desde los minaretes.","Žuta tabija Sarajevo sunset","Žuta tabija, Sarajevo",{"kind":"mirador"}),
]
C["mostar"] = [
 ("sight","Puente Viejo de Mostar",["foto","romantico","cultural"],"El puente otomano de 1566 sobre el Neretva, destruido en 1993 y reconstruido en 2004; en verano, los saltadores se tiran desde lo alto.","Stari Most Mostar","Stari Most, Mostar",{"kind":"puente"}),
 ("sight","Kujundžiluk",["compras","foto"],"La calle empedrada del bazar junto al puente, con tiendas de cobre y alfombras.","Kujundžiluk Mostar","Kujundžiluk, Mostar",{"kind":"barrio"}),
 ("sight","Mezquita de Koski Mehmed Pasha",["foto","cultural"],"La mezquita del siglo XVII junto al río, con la vista clásica del puente desde su patio y su minarete. Confirma el horario.","Koski Mehmed Pasha Mosque Mostar","Koski Mehmed-pašina džamija, Mostar",{"kind":"iglesia"}),
 ("sight","Excursión a Blagaj",["cultural","foto","relax"],"El monasterio derviche de 1520 al pie del acantilado, junto al manantial del Buna, a 20 minutos. Abre todos los días desde las 8:30; ropa que tape hombros y piernas.","Blagaj Tekke","Blagaj Tekke",{}),
 ("sight","Excursión a las cascadas de Kravica",["relax","foto","aventura"],"Las cascadas en anfiteatro de toba sobre una laguna, a 40 minutos; bañarse, solo de junio a septiembre.","Kravica waterfall","Kravica",{}),
 ("sight","Excursión a Počitelj",["foto","cultural"],"El pueblo-fortaleza otomano escalonado sobre el Neretva, a 30 minutos.","Počitelj","Počitelj",{}),
]

# Mesa y noche (dic. 2026). Fuentes: Wanderlog (nov. 2025), Culture Trip, The Independent, Distrikt (Novi Sad);
# Lonely Planet «Guide to Sarajevo» (sep. 2025), National Geographic, JetSettingFools, Tripbase (Sarajevo);
# Chasing the Donkey «Best restaurants in Mostar», Culture Trip, In Your Pocket, Tripadvisor (Mostar).
C["novisad"] += [
 ("desayuno","Wake Up Juice Bar",["gastro"],"Desayunos (tostadas, huevos, dulces) en el patio de Katolička porta, con terraza al casco antiguo.","Wake Up Novi Sad","Katolička porta, Novi Sad",{}),
 ("desayuno","Kafeterija (Kralja Aleksandra)",["gastro"],"Café de especialidad con desayunos todo el día en la calle peatonal.","Kafeterija Novi Sad","Kafeterija, Kralja Aleksandra, Novi Sad",{}),
 ("comida","Veliki (Novi Sad)",["gastro"],"Café-restaurante en una casa antigua del casco histórico, bueno para comer a mediodía.","Veliki Novi Sad","Veliki, Nikole Pašića, Novi Sad",{}),
 ("cena","Sokače",["gastro"],"Carne a la serbia de las de antes en un patio pequeño, a unos minutos de la sinagoga.","Sokace Novi Sad","Sokače, Novi Sad",{}),
 ("copas","Radio Café (Novi Sad)",["fiesta"],"Café-bar lleno de radios antiguas.","Radio Cafe Novi Sad","Radio Cafe, Novi Sad",{}),
]
C["sarajevo"] += [
 ("comida","Ćevabdžinica Željo",["gastro"],"Los ćevapi más famosos de Sarajevo, con somun, cebolla y kajmak; se comen con la mano.","Zeljo cevapi Sarajevo","Željo, Baščaršija, Sarajevo",{}),
 ("comida","Buregdžinica Bosna",["gastro"],"Burek de carne enrollado en espiral y otras pitas, recién salidos del horno.","Buregdzinica Bosna Sarajevo","Buregdžinica Bosna, Sarajevo",{}),
 ("cena","Nanina Kuhinja",["gastro"],"Cocina casera bosnia sentado: pimientos y verduras rellenos (dolma) y guisos.","Nanina Kuhinja Sarajevo","Nanina kuhinja, Sarajevo",{}),
 ("copas","Caffe Tito",["fiesta","cultural"],"El bar dedicado a Tito, con jeeps y recuerdos yugoslavos en el patio, junto al museo de historia.","Caffe Tito Sarajevo","Caffe Tito, Sarajevo",{}),
]
C["mostar"] += [
 ("desayuno","Café de Alma",["gastro","cultural"],"Café pequeño del casco viejo que tuesta su café y te enseña a tomar el café bosnio.","Cafe de Alma Mostar","Café de Alma, Mostar",{}),
 ("comida","Food House Mostar",["gastro"],"En un callejón tranquilo junto al puente: falafel y comida rápida bien hecha.","Food House Mostar","Food House, Mostar",{}),
 ("cena","Hindin Han",["gastro","romantico"],"Parrilla bosnia frente al puente Torcido, de los mejor valorados y a buen precio.","Hindin Han Mostar","Hindin Han, Mostar",{}),
 ("cena","Konoba Taurus",["gastro","romantico"],"Casa de piedra con dos terrazas sobre el Neretva, con vistas al bazar y al puente.","Konoba Taurus Mostar","Taurus, Mostar",{}),
 ("comida","Tima-Irma",["gastro"],"Restaurante familiar de más de 30 años con vistas al puente.","Tima Irma Mostar","Tima-Irma, Mostar",{}),
 ("copas","Cafe Karma (Mostar)",["relax","romantico"],"Café bosnio o turco al otro lado del puente, mirándolo de frente.","Cafe Karma Mostar","Karma, Mostar",{}),
]

CENTER = {"novisad": (45.2551, 19.8451), "sarajevo": (43.8590, 18.4310), "mostar": (43.3373, 17.8150)}
TITLE = "Novi Sad, Sarajevo y Mostar"
PATCHES = []
EXTRA_JS = r'''Object.assign(LOCALES,{BA:{...LOCALES.HR,n:"Bosnia y Herzegovina"}});
Object.assign(KEYCC,{novisad:"RS",sarajevo:"BA",mostar:"BA"});
Object.assign(FARES,{novisad:"bus urbano",sarajevo:"tranvía y bus GRAS",mostar:"el centro se hace andando"});
Object.assign(CURR,{novisad:{sym:"din",rate:117,step:100,mult:.55},sarajevo:{sym:"KM",rate:1.96,step:1,mult:.55},mostar:{sym:"KM",rate:1.96,step:1,mult:.55}});
Object.assign(ALIAS,{novisad:"novisad","novi sad":"novisad",sarajevo:"sarajevo",mostar:"mostar","mostar bosnia":"mostar"});
Object.assign(AUXQ,{novisad:"Novi Sad",sarajevo:"Sarajevo",mostar:"Mostar"});
if(!DESTINOS.some(d=>d.n==="Novi Sad"))DESTINOS.push({n:"Novi Sad",c:"Serbia",fl:"🇷🇸",key:"novisad"});
if(!DESTINOS.some(d=>d.n==="Sarajevo"))DESTINOS.push({n:"Sarajevo",c:"Bosnia y Herzegovina",fl:"🇧🇦",key:"sarajevo"});
if(!DESTINOS.some(d=>d.n==="Mostar"))DESTINOS.push({n:"Mostar",c:"Bosnia y Herzegovina",fl:"🇧🇦",key:"mostar"});
Object.assign(TRANSIT,{
  novisad:"El centro se hace andando; a Petrovaradin, cruzando el puente a pie. A Sremski Karlovci, bus.",
  sarajevo:"La ciudad vieja se hace andando; el tranvía recorre el valle hasta el oeste. Al Túnel de la Esperanza, tranvía y taxi o excursión.",
  mostar:"El casco viejo se hace andando, con empedrado resbaladizo. A Blagaj, Počitelj y Kravica, coche o excursión.",
});
DURX.push([/excursi[oó]n a sremski karlovci/i,300],[/excursi[oó]n a blagaj/i,180],[/excursi[oó]n a las cascadas de kravica/i,300],[/excursi[oó]n a po[cč]itelj/i,180],[/^t[uú]nel de la esperanza$/i,150]);
Object.assign(INFO_MAS.country,{"Bosnia y Herzegovina":["Bosnio, croata y serbio","Tipo C y F · 230V"]});
Object.assign(INFO_MAS.best,{novisad:["May – Jun · Sep","22° – 28°"],sarajevo:["May – Jun · Sep","20° – 26°"],mostar:["May – Jun · Sep – Oct","24° – 32°"]});
Object.assign(INFO_MAS.cur,{novisad:"Dinar serbio (din)",sarajevo:"Marco convertible (KM)",mostar:"Marco convertible (KM)"});
Object.assign(GUIDE_REV,{novisad:"nov. 2026",sarajevo:"nov. 2026",mostar:"nov. 2026"});
'''
