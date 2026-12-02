# Lote 40: Rodas, Corfú y Pafos (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["rodas"] = [
 ("sight","Palacio del Gran Maestre de Rodas",["cultural","foto"],"El castillo de los caballeros de San Juan, reconstruido por los italianos, con mosaicos romanos en las salas. En invierno (noviembre a marzo), de 8:30 a 15:30 y cerrado los martes.","Palace of the Grand Master Rhodes","Palace of the Grand Master of the Knights of Rhodes",{"kind":"palacio"}),
 ("sight","Calle de los Caballeros",["foto","cultural"],"La calle empedrada medieval con las posadas de cada «lengua» de la orden, en la ciudad vieja amurallada.","Street of the Knights Rhodes","Ippoton, Rhodes",{"kind":"barrio"}),
 ("sight","Ciudad vieja de Rodas",["foto","compras"],"Una de las ciudades medievales amuralladas mejor conservadas de Europa, Patrimonio de la Humanidad, con mezquitas, plazas y callejones.","Rhodes Old Town","Old Town, Rhodes",{"kind":"barrio"}),
 ("sight","Puerto de Mandraki",["foto","relax"],"El puerto de los ciervos de bronce, donde según la leyenda estaba el Coloso, con los molinos en el espigón.","Mandraki harbour Rhodes deer","Mandraki, Rhodes",{"kind":"barrio"}),
 ("sight","Museo Arqueológico de Rodas",["cultural"],"El antiguo hospital de los caballeros, con la Afrodita de Rodas y un jardín de esculturas. Confirma el horario.","Archaeological Museum Rhodes","Archaeological Museum of Rhodes",{"kind":"museo"}),
 ("sight","Excursión a Lindos",["foto","cultural","relax"],"El pueblo blanco bajo la acrópolis sobre el mar, a una hora en bus. La acrópolis, en invierno, de martes a domingo de 8 a 15.","Lindos Acropolis","Acropolis of Lindos",{}),
 ("sight","Excursión a la bahía de Anthony Quinn",["relax","aventura"],"La cala de agua turquesa entre rocas y pinos de la costa este, a media hora.","Anthony Quinn Bay Rhodes","Anthony Quinn Bay",{}),
]
C["corfu"] = [
 ("sight","Fortaleza Vieja de Corfú",["cultural","foto"],"La fortaleza veneciana sobre el promontorio separado por un foso, con vistas de la ciudad y de Albania. De abril a octubre, de 8 a 20; en invierno, horario corto (confírmalo).","Old Fortress Corfu","Old Fortress, Corfu",{"kind":"monumento"}),
 ("sight","Spianada y Liston",["foto","relax"],"La gran explanada con el campo de críquet y los soportales de cafés del Liston, de estilo francés.","Liston Corfu","Liston, Corfu",{"kind":"plaza"}),
 ("sight","Ciudad vieja de Corfú",["foto","compras"],"Las callejuelas venecianas (los «kantounia») de casas altas y ropa tendida, Patrimonio de la Humanidad.","Corfu Old Town","Corfu Old Town",{"kind":"barrio"}),
 ("sight","Iglesia de San Espiridón",["cultural"],"La iglesia del patrón de la isla, con el campanario rojo más alto de la ciudad y el cuerpo del santo.","Saint Spyridon Church Corfu","Saint Spyridon Church, Corfu",{"kind":"iglesia"}),
 ("sight","Fortaleza Nueva de Corfú",["foto"],"La fortaleza veneciana del otro lado del puerto viejo, con vistas de los tejados.","New Fortress Corfu","New Fortress, Corfu",{"kind":"monumento"}),
 ("sight","Kanoni y Pontikonisi",["foto","romantico"],"El mirador sobre el monasterio de Vlacherna en su islote y la isla del Ratón, al sur de la ciudad.","Vlacherna Pontikonisi Kanoni","Kanoni, Corfu",{"kind":"mirador"}),
 ("sight","Excursión a Paleokastritsa",["relax","foto"],"Las calas de agua turquesa de la costa oeste bajo el monasterio en el cabo, a 40 minutos.","Paleokastritsa","Paleokastritsa",{}),
]
C["pafos"] = [
 ("sight","Parque Arqueológico de Kato Pafos",["cultural","foto"],"Los mosaicos romanos de las casas de Dioniso y Teseo, el odeón y el faro, Patrimonio de la Humanidad. De 8:30 a 17:00 en invierno; en verano, hasta las 19:30.","Kato Paphos mosaics House of Dionysus","Kato Paphos Archaeological Park",{"kind":"ruinas"}),
 ("sight","Tumbas de los Reyes",["cultural","aventura"],"La necrópolis excavada en la roca junto al mar, con patios de columnas dóricas. De 8:30 a 17:00 en invierno; en verano, hasta las 19:30.","Tombs of the Kings Paphos","Tombs of the Kings, Paphos",{"kind":"ruinas"}),
 ("sight","Puerto y castillo de Pafos",["foto","relax"],"El puerto pesquero con el pequeño castillo medieval al final del muelle.","Paphos Castle harbour","Paphos Castle",{"kind":"monumento"}),
 ("sight","Agia Kyriaki y columna de San Pablo",["cultural"],"La iglesia bizantina entre ruinas de una basílica paleocristiana, con la columna donde, según la tradición, azotaron a San Pablo.","Agia Kyriaki Chrysopolitissa","Agia Kyriaki Chrysopolitissa, Paphos",{"kind":"iglesia"}),
 ("sight","Excursión a la roca de Afrodita",["foto","romantico"],"Petra tou Romiou, la roca en el mar donde, según el mito, nació Afrodita, a 25 kilómetros por la costa.","Petra tou Romiou","Petra tou Romiou",{}),
 ("sight","Excursión a Akamas y los baños de Afrodita",["aventura","relax","foto"],"La península salvaje del noroeste, con senderos sobre el mar desde los Baños de Afrodita y la Laguna Azul, a 45 minutos.","Akamas peninsula Blue Lagoon","Baths of Aphrodite",{}),
 ("atardecer","Paseo marítimo de Kato Pafos",["romantico","relax"],"El paseo junto al mar del puerto hacia el norte, mirando al oeste.","Paphos promenade sunset","Paphos Harbour",{"kind":"mirador"}),
]

CENTER = {"rodas": (36.4441, 28.2276), "corfu": (39.6243, 19.9217), "pafos": (34.7571, 32.4122)}
TITLE = "Rodas, Corfú y Pafos"
PATCHES = []
EXTRA_JS = r'''Object.assign(LOCALES,{CY:{...LOCALES.GR,n:"Chipre"}});
Object.assign(KEYCC,{rodas:"GR",corfu:"GR",pafos:"CY"});
Object.assign(FARES,{rodas:"bus KTEL y RODA",corfu:"bus azul urbano y verde KTEL",pafos:"bus OSYPA"});
Object.assign(CURR,{rodas:{eur:1,mult:.85},corfu:{eur:1,mult:.85},pafos:{eur:1,mult:.85}});
Object.assign(ALIAS,{rodas:"rodas",rhodes:"rodas",rodos:"rodas","isla de rodas":"rodas",corfu:"corfu",kerkyra:"corfu","isla de corfu":"corfu",pafos:"pafos",paphos:"pafos","pafos chipre":"pafos"});
Object.assign(AUXQ,{rodas:"Rhodes",corfu:"Corfu",pafos:"Paphos"});
if(!DESTINOS.some(d=>d.n==="Rodas"))DESTINOS.push({n:"Rodas",c:"Grecia",fl:"🇬🇷",key:"rodas"});
if(!DESTINOS.some(d=>d.n==="Corfú"))DESTINOS.push({n:"Corfú",c:"Grecia",fl:"🇬🇷",key:"corfu"});
if(!DESTINOS.some(d=>d.n==="Pafos"))DESTINOS.push({n:"Pafos",c:"Chipre",fl:"🇨🇾",key:"pafos"});
Object.assign(TRANSIT,{
  rodas:"La ciudad vieja se hace andando. A Lindos y a las playas, bus KTEL desde la ciudad o coche de alquiler.",
  corfu:"La ciudad vieja se hace andando; a Kanoni, bus urbano. Para el resto de la isla, bus KTEL o coche.",
  pafos:"Kato Pafos se hace andando; a las Tumbas de los Reyes, bus o paseo. A la roca de Afrodita y Akamas, coche o bus.",
});
CLOSED.push([/^palacio del gran maestre de rodas$/i,2,"los martes (en invierno)"]);
HOURS.unshift([/^palacio del gran maestre de rodas$/i,"08:30","15:30","15:30"],[/^fortaleza vieja de corf[uú]$/i,"08:00","20:00","15:00"],[/^parque arqueol[oó]gico de kato pafos$/i,"08:30","17:00","17:00"],[/^tumbas de los reyes$/i,"08:30","17:00","17:00"]);
DURX.push([/excursi[oó]n a lindos/i,420],[/excursi[oó]n a la bah[ií]a de anthony quinn/i,300],[/excursi[oó]n a paleokastritsa/i,360],[/excursi[oó]n a la roca de afrodita/i,180],[/excursi[oó]n a akamas/i,360]);
Object.assign(INFO_MAS.country,{"Chipre":["Griego y turco (inglés muy extendido)","Tipo G (británico) · 240V: lleva adaptador"]});
Object.assign(INFO_MAS.best,{rodas:["May – Jun · Sep – Oct","24° – 30°"],corfu:["May – Jun · Sep","23° – 30°"],pafos:["Abr – Jun · Sep – Nov","22° – 31°"]});
Object.assign(INFO_MAS.cur,{rodas:"Euro (€)",corfu:"Euro (€)",pafos:"Euro (€)"});
Object.assign(GUIDE_REV,{rodas:"nov. 2026",corfu:"nov. 2026",pafos:"nov. 2026"});
'''
