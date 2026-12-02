# Lote 52: Berat, Sarandë y Ohrid (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["berat"] = [
 ("sight","Castillo de Berat",["cultural","foto"],"La ciudadela en lo alto de la colina, todavía habitada, con iglesias bizantinas y el museo de iconos de Onufri dentro. Confirma el horario del museo.","Berat Castle","Kalaja e Beratit",{"kind":"monumento"}),
 ("sight","Barrio de Mangalem",["foto","romantico"],"La «ciudad de las mil ventanas»: casas otomanas blancas escalonadas en la ladera sobre el río Osum, Patrimonio de la Humanidad.","Mangalem Berat windows","Mangalem, Berat",{"kind":"barrio"}),
 ("sight","Barrio de Gorica y su puente",["foto"],"El barrio cristiano frente a Mangalem, al otro lado del puente de piedra, con la mejor vista de las ventanas.","Gorica bridge Berat","Ura e Goricës, Berat",{"kind":"barrio"}),
 ("sight","Mezquita de Plomo (Berat)",["cultural"],"La mezquita otomana del siglo XVI, llamada así por el plomo de su cúpula, en la plaza del centro.","Lead Mosque Berat","Xhamia e Plumbit, Berat",{"kind":"iglesia"}),
 ("sight","Museo Etnográfico de Berat",["cultural"],"Una casa otomana tradicional con sus salas de madera, telares y objetos de uso diario. Confirma el horario.","Ethnographic Museum Berat","Muzeu Etnografik, Berat",{"kind":"museo"}),
]
C["sarande"] = [
 ("sight","Paseo marítimo de Sarandë",["relax","fiesta"],"El paseo de palmeras de la bahía, con Corfú enfrente, lleno de terrazas por la tarde.","Saranda promenade","Shëtitorja, Sarandë",{"kind":"playa"}),
 ("sight","Excursión a Butrint",["cultural","foto"],"La ciudad griega, romana y veneciana en un bosque junto a la laguna, Patrimonio de la Humanidad, a 30 minutos. De abril a octubre, de 8:30 a 20; en invierno, de 9 a 17:30 (la taquilla cierra antes).","Butrint ruins theatre","Butrint",{}),
 ("sight","Excursión al Ojo Azul",["foto","relax"],"El manantial de agua azul intenso que brota de un pozo de más de 50 metros, entre robles, a 40 minutos.","Blue Eye Syri i Kaltër","Syri i Kaltër",{}),
 ("sight","Excursión a Ksamil",["relax","foto"],"Las calas de agua turquesa e islotes frente a Corfú, a 25 minutos.","Ksamil beach islands","Ksamil",{}),
 ("atardecer","Castillo de Lëkurësi",["romantico","foto"],"La fortaleza otomana en la colina sobre la ciudad, con la bahía, Butrint y Corfú al atardecer.","Lekuresi Castle Saranda sunset","Kalaja e Lëkurësit",{"kind":"mirador"}),
]
C["ohrid"] = [
 ("sight","Iglesia de San Juan Kaneo",["foto","romantico","cultural"],"La pequeña iglesia del siglo XIII en el acantilado sobre el lago, la imagen de Ohrid. Confirma el horario.","Church of St John at Kaneo","Church of St. John at Kaneo, Ohrid",{"kind":"iglesia"}),
 ("sight","Fortaleza de Samuel",["foto","cultural"],"La fortaleza medieval en lo alto de la ciudad, con vistas del lago y las montañas. Fuera de temporada, horario corto: confírmalo.","Samuel's Fortress Ohrid","Samuel's Fortress, Ohrid",{"kind":"mirador"}),
 ("sight","Iglesia de Santa Sofía (Ohrid)",["cultural"],"La antigua catedral del siglo XI, con frescos bizantinos.","Saint Sophia Church Ohrid","Saint Sophia Church, Ohrid",{"kind":"iglesia"}),
 ("sight","Plaošnik",["cultural"],"El lugar de la universidad de San Clemente, con la iglesia reconstruida y mosaicos paleocristianos.","Plaosnik Ohrid","Plaošnik, Ohrid",{"kind":"ruinas"}),
 ("sight","Teatro antiguo de Ohrid",["cultural","foto"],"El teatro helenístico entre las casas de la ciudad vieja.","Ancient Theatre Ohrid","Ancient Theatre of Ohrid",{"kind":"ruinas"}),
 ("sight","Ciudad vieja de Ohrid",["foto","compras"],"Las calles empedradas de casas otomanas con miradores que bajan al lago.","Ohrid Old Town","Old Town, Ohrid",{"kind":"barrio"}),
 ("sight","Excursión al monasterio de San Naum",["cultural","relax","foto"],"El monasterio junto a las fuentes del lago, con pavos reales y barcas por los manantiales, a 30 km. En verano, barco desde el puerto hacia las 10; si no, en bus o coche.","Saint Naum Monastery Ohrid","Monastery of Saint Naum",{}),
]

# Mesa y noche (dic. 2026). Fuentes: Adventure Albania, Lonely Planet, In Your Pocket, himara.net (oct. 2026),
# Albania Spirit (Berat); Afar (Gerthela), himara.net, Albania Spirit, Fodor's (Sarandë); Chasing the Donkey,
# In Your Pocket «Ohrid trout», Wanderlog, Time Out (Ohrid). Ojo en Ohrid: la «trucha de Ohrid» barata es de piscifactoría.
C["berat"] += [
 ("comida","Homemade Food Lili",["gastro"],"Comida casera en el patio de la casa de Lili, en Mangalem, bajo el castillo: fërgesë, burek de calabaza en temporada y pollo al yogur.","Homemade Food Lili Berat","Homemade Food Lili, Berat",{}),
 ("comida","Rustemi Traditional Food",["gastro"],"Cocina albanesa tradicional de las más reseñadas de Berat, en el borde de la ciudad nueva.","Rustemi Berat","Rustemi, Berat",{}),
 ("cena","Mangalemi (restaurante)",["gastro","romantico"],"Quizá la mejor comida albanesa de Berat, en el hotel Mangalemi, con terraza; reserva.","Mangalemi restaurant Berat","Hotel Mangalemi, Berat",{}),
 ("cena","Antigoni",["gastro","romantico"],"Terraza con vista al barrio de Mangalem: pide mesa fuera al atardecer (el servicio va despacio).","Antigoni Berat","Antigoni, Berat",{}),
]
C["sarande"] += [
 ("cena","Gerthela",["gastro"],"De los restaurantes de pescado más auténticos de Sarandë: pescado a la brasa, calamar y pulpo.","Gerthela Sarande","Gerthela, Sarandë",{}),
 ("cena","Marini (Sarandë)",["gastro"],"Pescado y marisco muy bien valorado; cena a las 18:30 o después de las 21 para evitar el paseo lleno.","Marini Sarande","Marini, Sarandë",{}),
 ("comida","Haxhi",["gastro"],"Cocina albanesa tradicional, para cambiar del pescado.","Haxhi Sarande","Haxhi, Sarandë",{}),
 ("cena","Limani (Sarandë)",["gastro","romantico"],"El más elegante del puerto, para una cena especial.","Limani Sarande","Limani, Sarandë",{"lux":True}),
]
C["ohrid"] += [
 ("comida","Kaneo (restaurante)",["gastro","romantico"],"Terraza sobre el lago justo debajo de la iglesia de San Juan de Kaneo: de las mejores vistas para comer pescado.","Kaneo restaurant Ohrid","Restaurant Kaneo, Ohrid",{}),
 ("cena","Belvedere (Ohrid)",["gastro"],"Parrilla y pescado entre el casco antiguo y la ciudad nueva, a 50 metros del puerto.","Belvedere Ohrid","Belvedere, Ohrid",{}),
 ("cena","Via Sacra (Ohrid)",["gastro","romantico"],"Cocina cuidada en una casa de piedra restaurada junto al bazar viejo.","Via Sacra Ohrid","Via Sacra, Ohrid",{}),
 ("comida","Stari Zanaet",["gastro"],"Cocina macedonia con vistas al lago desde el centro.","Stari Zanaet Ohrid","Stari Zanaet, Ohrid",{}),
]

CENTER = {"berat": (40.7058, 19.9522), "sarande": (39.8756, 20.0053), "ohrid": (41.1172, 20.8016)}
TITLE = "Berat, Sarandë y Ohrid"
PATCHES = []
EXTRA_JS = r'''Object.assign(LOCALES,{MK:{...LOCALES.HR,n:"Macedonia del Norte"}});
Object.assign(KEYCC,{berat:"AL",sarande:"AL",ohrid:"MK"});
Object.assign(FARES,{berat:"el centro se hace andando",sarande:"bus a Butrint y Ksamil",ohrid:"el centro se hace andando"});
Object.assign(CURR,{berat:{sym:"lek",rate:100,step:100,mult:.5},sarande:{sym:"lek",rate:100,step:100,mult:.55},ohrid:{sym:"den",rate:61.5,step:50,mult:.5}});
Object.assign(ALIAS,{berat:"berat","berat albania":"berat",sarande:"sarande",saranda:"sarande",ohrid:"ohrid","lago ohrid":"ohrid","lago de ohrid":"ohrid"});
Object.assign(AUXQ,{berat:"Berat",sarande:"Sarandë",ohrid:"Ohrid"});
if(!DESTINOS.some(d=>d.n==="Berat"))DESTINOS.push({n:"Berat",c:"Albania",fl:"🇦🇱",key:"berat"});
if(!DESTINOS.some(d=>d.n==="Sarandë"))DESTINOS.push({n:"Sarandë",c:"Albania",fl:"🇦🇱",key:"sarande"});
if(!DESTINOS.some(d=>d.n==="Ohrid"))DESTINOS.push({n:"Ohrid",c:"Macedonia del Norte",fl:"🇲🇰",key:"ohrid"});
Object.assign(TRANSIT,{
  berat:"Todo se hace andando, con subida empinada al castillo.",
  sarande:"El paseo se hace andando; a Butrint y Ksamil, bus desde el centro; al Ojo Azul y Lëkurësi, coche o taxi.",
  ohrid:"La ciudad vieja se hace andando por la orilla y las cuestas; a San Naum, barco en verano o bus.",
});
HOURS.unshift([/^excursi[oó]n a butrint$/i,"08:30","20:00","17:30"]);
DURX.push([/excursi[oó]n a butrint/i,300],[/excursi[oó]n al ojo azul/i,240],[/excursi[oó]n a ksamil/i,360],[/excursi[oó]n al monasterio de san naum/i,420]);
Object.assign(INFO_MAS.country,{"Macedonia del Norte":["Macedonio (alfabeto cirílico)","Tipo C y F · 230V"]});
Object.assign(INFO_MAS.best,{berat:["May – Jun · Sep – Oct","22° – 30°"],sarande:["Jun – Sep","26° – 31°"],ohrid:["Jun – Sep","24° – 29°"]});
Object.assign(INFO_MAS.cur,{berat:"Lek albanés (lek)",sarande:"Lek albanés (lek)",ohrid:"Denar macedonio (den)"});
Object.assign(GUIDE_REV,{berat:"nov. 2026",sarande:"nov. 2026",ohrid:"nov. 2026"});
'''
