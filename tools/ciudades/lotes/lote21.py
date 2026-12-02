# Lote 21: Mykonos y Chania (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["mykonos"] = [
 ("sight","Chora (el pueblo de Mykonos)",["foto","compras","romantico"],"El laberinto de callejuelas encaladas con puertas azules y buganvillas, pensado para despistar a los piratas. La calle Matoyianni es la de las tiendas.","Mykonos Chora streets","Ματογιάννη, Μύκονος",{"kind":"barrio"}),
 ("sight","Iglesia de Paraportiani",["cultural","foto"],"Cinco capillas encaladas fundidas en una sola, a la entrada de la Pequeña Venecia: la iglesia más fotografiada de las Cícladas.","Paraportiani church","Panagia Paraportiani, Mykonos",{"kind":"iglesia"}),
 ("sight","Molinos de Kato Mili",["foto","romantico"],"La hilera de molinos blancos sobre la colina al sur de la Pequeña Venecia, el símbolo de la isla.","Mykonos windmills","Κάτω Μύλοι, Μύκονος",{"kind":"mirador"}),
 ("sight","Museo Arqueológico de Mykonos",["cultural"],"Cerámica y esculturas de Delos y de la necrópolis de Rheneia, junto al puerto viejo.","Archaeological Museum of Mykonos","Archaeological Museum Of Mykonos, Mykonos",{"kind":"museo"}),
 ("sight","Excursión a Delos",["cultural","foto","aventura"],"La isla sagrada de Apolo, toda ella un yacimiento (Patrimonio de la Humanidad): la terraza de los leones y las casas con mosaicos. Barco desde el puerto viejo, unos 30-45 minutos. Abre de abril a noviembre; de diciembre a marzo, cerrada.","Delos lions","Delos, Greece",{}),
 ("sight","Playa de Paradise",["fiesta","relax"],"La playa de las fiestas, al sur de la isla, con beach bars. Bus o barco-taxi desde el pueblo.","Paradise Beach Mykonos","Paradise Beach, Mykonos",{"kind":"playa"}),
 ("sight","Monasterio de Tourliani",["cultural"],"El monasterio del pueblo de Ano Mera, con un iconostasio de madera tallada y un campanario de mármol.","Tourliani Monastery","Tourliani Monastery, Ano Mera, Mykonos",{"kind":"iglesia"}),
 ("comida","Kiki's Tavern",["gastro","relax"],"Taberna sin electricidad sobre la cala de Agios Sostis: parrilla de carne y pescado y ensaladas, a la sombra. No hay reservas: se espera con una copa de vino. En invierno, confirma que esté abierta.","Greek grill taverna","kiki’s tavern, Agios Sostis, Mykonos",{}),
 ("cena","Niko's Taverna",["gastro","cultural"],"Taberna clásica del pueblo, detrás del puerto: pescado, moussaka y mesas en la calle.","Greek taverna Mykonos","Niko's Taverna, Mykonos",{}),
 ("atardecer","Pequeña Venecia",["romantico","foto","fiesta"],"Las casas de los capitanes con balcones sobre el mar: el atardecer clásico de Mykonos, con los molinos al lado. Llega pronto para coger sitio en un bar.","Little Venice Mykonos sunset","Μικρή Βενετία, Μύκονος",{"kind":"mirador"}),
 ("atardecer","Faro de Armenistis",["romantico","foto","relax"],"El faro en el cabo noroeste, con la puesta de sol sobre Tinos. Hay que ir en coche o moto.","Armenistis lighthouse","Φάρος Αρμενιστής, Μύκονος",{"kind":"mirador"}),
 ("disco","Cavo Paradiso",["fiesta"],"El club al aire libre sobre el acantilado de Paradise, con DJs internacionales hasta el amanecer. Solo en verano (aprox. de junio a septiembre).","Cavo Paradiso","Cavo Paradiso, Mykonos",{}),
]
C["chania"] = [
 ("desayuno","Bougatsa Iordanis",["gastro","cultural"],"La «bougatsa» de Chania desde hace un siglo: hojaldre relleno de queso fresco (mizithra) con azúcar, y nada más en la carta.","bougatsa","Μπουγάτσα Ιορδάνης, Αποκορώνου 24, Χανιά",{}),
 ("sight","Puerto veneciano de Chania",["foto","romantico","gastro"],"El puerto en media luna con casas venecianas de colores, la mezquita de los Jenízaros y el arsenal: el paseo de la tarde.","Chania Venetian harbour","Ακτή Κουντουριώτη, Χανιά",{"kind":"barrio"}),
 ("sight","Museo Arqueológico de Chania",["cultural"],"El museo nuevo en Chalepa: hallazgos minoicos, mosaicos romanos y tablillas en lineal A. Cierra los martes; de abril a octubre de 8:00 a 20:00 y en invierno de 8:30 a 15:30.","Archaeological Museum of Chania","Αρχαιολογικό Μουσείο Χανίων, Χανιά",{"kind":"museo"}),
 ("sight","Museo Marítimo de Creta",["cultural"],"Barcos, maquetas y la historia naval de Creta en el bastión Firkas, a la entrada del puerto.","Maritime Museum Crete","Ναυτικό Μουσείο Κρήτης, Ακτή Κουντουριώτη, Χανιά",{"kind":"museo"}),
 ("sight","Barrio judío y sinagoga Etz Hayyim",["cultural","foto"],"Las callejas de Evraiki y la única sinagoga que queda en Creta, restaurada tras la guerra.","Etz Hayyim synagogue","Etz Hayyim Synagogue, Chania",{"kind":"barrio"}),
 ("sight","Splantzia",["relax","gastro","foto"],"El barrio turco del casco viejo, con su plaza bajo un plátano enorme, cafés y la iglesia de San Nicolás, con campanario y minarete.","Splantzia Chania","Σπλάντζια, Χανιά",{"kind":"barrio"}),
 ("sight","Excursión a Balos y Gramvousa",["relax","foto","aventura"],"La laguna de agua turquesa y la fortaleza veneciana de Gramvousa: barco diario desde el puerto de Kissamos, a una hora de Chania, de principios de mayo a finales de octubre si el tiempo lo permite.","Balos lagoon","Μπάλος, Κίσσαμος",{}),
 ("sight","Excursión a la garganta de Samaria",["aventura","foto"],"Dieciséis kilómetros de bajada por uno de los cañones más largos de Europa hasta el mar de Libia, con barco de vuelta. Solo de mayo a octubre (en 2026 abrió el 19 de mayo); con calor o lluvia fuerte la cierran.","Samaria Gorge","Φαράγγι της Σαμαριάς",{}),
 ("sight","Excursión a Elafonisi",["relax","foto"],"La playa de arena rosada y agua poco profunda en el suroeste, a unas dos horas en coche o en el bus de KTEL (un viaje al día).","Elafonisi pink sand","Ελαφονήσι",{}),
 ("comida","Tamam",["gastro"],"Cocina cretense y de Oriente Próximo en un antiguo baño turco del barrio judío.","Cretan food","Ταμάμ, Ζαμπελίου 49, Χανιά",{}),
 ("atardecer","Faro de Chania",["romantico","foto"],"El faro egipcio-veneciano al final del rompeolas: se llega andando por el espigón y se ve el sol caer tras el puerto.","Chania lighthouse sunset","Φάρος, Ακτή Κουντουριώτη, Χανιά",{"kind":"mirador"}),
]

CENTER = {"mykonos": (37.4467, 25.3289), "chania": (35.5138, 24.0180)}
TITLE = "Mykonos y Chania"
PATCHES = []
EXTRA_JS = r'''Object.assign(KEYCC,{mykonos:"GR",chania:"GR"});
Object.assign(FARES,{mykonos:"bus KTEL de la isla (al conductor o en la parada); barco-taxi a algunas playas",chania:"bus urbano y KTEL (al conductor o en la estación)"});
Object.assign(CURR,{mykonos:{eur:1,mult:1.5},chania:{eur:1,mult:.8}});
Object.assign(ALIAS,{mykonos:"mykonos",miconos:"mykonos",chania:"chania",xania:"chania",hania:"chania",canea:"chania","la canea":"chania"});
Object.assign(AUXQ,{mykonos:"Mykonos",chania:"Chania"});
if(!DESTINOS.some(d=>d.n==="Mykonos"))DESTINOS.push({n:"Mykonos",c:"Grecia",fl:"🇬🇷",key:"mykonos"});
if(!DESTINOS.some(d=>d.n==="Chania"))DESTINOS.push({n:"Chania",c:"Grecia (Creta)",fl:"🇬🇷",key:"chania"});
Object.assign(TRANSIT,{
  mykonos:"El pueblo (Chora) se recorre andando. Buses KTEL desde las estaciones de Fabrika y del puerto viejo a las playas; barco-taxi a Paradise y otras playas del sur en temporada. De noviembre a abril cierran muchos bares, restaurantes y hoteles, y hay pocos barcos.",
  chania:"El casco viejo y el puerto se hacen andando. Bus KTEL desde la estación central a Kissamos (Balos), Omalos (Samaria) y Elafonisi; para moverte por el oeste de Creta, lo más cómodo es alquilar coche.",
});
SEASON.push([/excursi[oó]n a delos/i,[4,5,6,7,8,9,10,11],"de abril a noviembre (de diciembre a marzo, cerrada)"],
  [/balos y gramvousa/i,[5,6,7,8,9,10],"de mayo a octubre (con buen tiempo)"],[/garganta de samaria/i,[5,6,7,8,9,10],"de mayo a octubre"]);
CLOSED.push([/museo arqueol[oó]gico de chania/i,2,"los martes"]);
HOURS.unshift([/museo arqueol[oó]gico de chania/i,"08:00","20:00","15:30"]);
CLUBN.push([/^cavo paradiso$/i,[0,1,2,3,4,5,6],"en temporada, casi todas las noches (mira la agenda)",[6,7,8,9]]);
DURX.push([/excursi[oó]n a delos/i,300],[/museo arqueol[oó]gico de chania/i,90],[/garganta de samaria/i,600],[/balos y gramvousa/i,480]);
Object.assign(VENUEX,{
  "Excursión a Delos":{busy:"El primer barco de la mañana: a mediodía el sol aprieta y no hay sombra.",bring:"Agua, gorra y calzado cómodo: en la isla no hay casi nada.",price:"Entrada de pago al yacimiento (más el barco)",tip:"Sube al monte Cinto, detrás del yacimiento: la vista de las Cícladas es enorme."},
});
Object.assign(INFO_MAS.best,{mykonos:["Jun – Sep (de noviembre a abril casi todo cierra)","23° – 29°"],chania:["May – Jun · Sep – Oct","20° – 28°"]});
Object.assign(INFO_MAS.cur,{mykonos:"Euro (€)",chania:"Euro (€)"});
Object.assign(GUIDE_REV,{mykonos:"nov. 2026",chania:"nov. 2026"});
'''
