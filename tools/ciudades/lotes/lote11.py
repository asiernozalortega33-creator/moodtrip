# Lote 11: Santiago de Compostela, Salamanca y Cádiz (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["santiagodecompostela"] = [
 ("desayuno","Café Casino",["gastro","cultural"],"Café clásico de techos altos y maderas talladas en la Rúa do Vilar: café con tarta de Santiago.","Tarta de Santiago","Café Casino, Rúa do Vilar 35, Santiago de Compostela",{}),
 ("sight","Catedral de Santiago",["cultural","foto","romantico"],"El final del Camino: la fachada del Obradoiro, el abrazo al apóstol y la cripta con sus restos. La entrada al templo es gratis; el museo y el Pórtico, de pago.","Santiago de Compostela Cathedral","Catedral de Santiago de Compostela",{"kind":"iglesia"}),
 ("sight","Pórtico de la Gloria",["cultural","foto"],"El pórtico románico del maestro Mateo, restaurado con sus colores originales. Se entra con hora reservada y en grupos de 25 como máximo: reserva en la web de la catedral.","Portico de la Gloria","Pórtico da Gloria, Santiago de Compostela",{"kind":"monumento"}),
 ("sight","Praza do Obradoiro",["foto","cultural","romantico"],"La gran plaza de la catedral, el Hostal dos Reis Católicos, el Pazo de Raxoi y San Xerome. Siéntate en el suelo a ver llegar a los peregrinos.","Praza do Obradoiro","Praza do Obradoiro, Santiago de Compostela",{"kind":"plaza"}),
 ("sight","Praza da Quintana",["foto","romantico"],"La plaza escalonada detrás de la catedral, con la Porta Santa (solo se abre en Año Santo). De noche, busca la sombra del «peregrino» en la pared.","Praza da Quintana","Praza da Quintana, Santiago de Compostela",{"kind":"plaza"}),
 ("sight","Mercado de Abastos de Santiago",["gastro","foto","cultural"],"El mercado de piedra de la ciudad vieja: marisco, quesos de tetilla y grelos. Abre por la mañana de lunes a sábado; compras el marisco y te lo cocinan en algunos puestos.","Mercado de Abastos Santiago","Mercado de Abastos, Santiago de Compostela",{"kind":"mercado"}),
 ("sight","Museo do Pobo Galego",["cultural"],"La Galicia de siempre (oficios, aperos, trajes) en el convento de San Domingos de Bonaval, con su escalera de tres espirales. Cierra los lunes; los domingos es gratis.","Museo do Pobo Galego triple staircase","Museo do Pobo Galego, Santiago de Compostela",{"kind":"museo"}),
 ("sight","Parque de Bonaval",["relax","foto"],"El antiguo cementerio del convento convertido en parque en terrazas, con vistas a las torres de la catedral.","Bonaval park","Parque de Bonaval, Santiago de Compostela",{"kind":"parque"}),
 ("sight","Monasterio de San Martiño Pinario",["cultural"],"El enorme monasterio benedictino frente a la Azabachería, con un retablo barroco desbordante.","San Martino Pinario","Mosteiro de San Martiño Pinario, Santiago de Compostela",{"kind":"iglesia"}),
 ("sight","Rúa do Franco",["gastro","fiesta","foto"],"La calle de los vinos y las tapas que baja del Obradoiro: pulpo, pimientos de Padrón y albariño.","Rua do Franco","Rúa do Franco, Santiago de Compostela",{"kind":"barrio"}),
 ("sight","Cidade da Cultura",["cultural","foto"],"Los edificios de piedra de Peter Eisenman en el monte Gaiás, con exposiciones y vistas a la ciudad. Bus desde el centro; el horario cambia según el edificio: confírmalo en su web.","Cidade da Cultura Galicia","Cidade da Cultura de Galicia, Santiago de Compostela",{"kind":"museo"}),
 ("sight","Excursión a A Coruña",["foto","relax","cultural"],"A media hora en tren: la Torre de Hércules (el faro romano en uso más antiguo del mundo), las galerías acristaladas de la Marina y el paseo marítimo.","Tower of Hercules","Torre de Hércules, A Coruña",{}),
 ("sight","Excursión a Fisterra",["aventura","foto","romantico"],"El «fin del mundo» de los romanos: el faro sobre el Atlántico y la Costa da Morte, a unas dos horas en bus o con excursión organizada.","Cape Finisterre","Faro de Fisterra",{}),
 ("comida","O Dezaseis",["gastro","cultural"],"Casa de comidas en un bajo de piedra de la Rúa de San Pedro: empanada, lacón con grelos y cocina gallega casera.","Galician food","Casa de Xantar O Dezaseis, Rúa de San Pedro 16, Santiago de Compostela",{}),
 ("comida","Abastos 2.0",["gastro"],"Barras pegadas al Mercado de Abastos, con lo que se compra ese día en el mercado: pescado, marisco y verdura gallega.","Galician seafood tapas","Abastos 2.0, Rúa das Ameas, Santiago de Compostela",{}),
 ("cena","Casa Marcelo",["gastro","romantico"],"Estrella Michelin junto al Obradoiro: cocina gallega con guiños japoneses y peruanos, en mesa compartida y cocina abierta. Reserva.","Galician fusion fine dining","Casa Marcelo, Rúa das Hortas 1, Santiago de Compostela",{"lux":True}),
 ("cena","A Tafona",["gastro","romantico"],"Estrella Michelin en la Rúa da Virxe da Cerca: producto gallego de temporada en menú degustación. Reserva.","Galician fine dining","Restaurante A Tafona, Rúa da Virxe da Cerca 7, Santiago de Compostela",{"lux":True}),
 ("atardecer","Parque da Alameda",["romantico","foto","relax"],"El Paseo da Ferradura rodea el parque y da la vista clásica de la catedral sobre los tejados; al caer el sol, la piedra se vuelve dorada.","Alameda park Santiago cathedral view","Parque da Alameda, Santiago de Compostela",{"kind":"parque"}),
 ("atardecer","Monte Pedroso",["aventura","foto","romantico"],"La colina al oeste de la ciudad, con un vía crucis y la mejor panorámica de Santiago: unos 40 minutos de subida a pie.","Monte Pedroso view","Monte Pedroso, Santiago de Compostela",{"kind":"mirador"}),
 ("copas","Casa das Crechas",["fiesta","cultural"],"El pub de música gallega y celta de la Vía Sacra: foliadas en el sótano, que fue una cuadra. Mira la agenda de conciertos.","Celtic music pub","Casa das Crechas, Vía Sacra 3, Santiago de Compostela",{}),
 ("copas","Modus Vivendi",["fiesta","romantico"],"Pub en una antigua cuadra de piedra de la Praza de Feixóo, junto a la Rúa da Conga.","stone pub","Modus Vivendi, Rúa da Conga 1, Santiago de Compostela",{}),
]
C["salamanca"] = [
 ("desayuno","Café Novelty",["gastro","cultural"],"El café más antiguo de Salamanca (1905), en la Plaza Mayor, con la estatua de Torrente Ballester sentada a una mesa.","Cafe Novelty Salamanca","Café Novelty, Plaza Mayor, Salamanca",{}),
 ("sight","Plaza Mayor de Salamanca",["foto","cultural","romantico"],"Una de las plazas mayores más bonitas de España, barroca y cerrada. Vuelve de noche, con la piedra iluminada.","Plaza Mayor Salamanca","Plaza Mayor, Salamanca",{"kind":"plaza"}),
 ("sight","Catedrales de Salamanca",["cultural","foto"],"Dos catedrales pegadas: la Nueva, gótica tardía, y la Vieja, románica, con su retablo de 53 tablas. Busca al astronauta en la puerta de Ramos.","Salamanca Cathedral","Catedral Nueva de Salamanca",{"kind":"iglesia"}),
 ("sight","Ieronimus (torres de la catedral)",["foto","aventura"],"Subida por las torres y galerías de las catedrales hasta las cubiertas: Salamanca a tus pies.","Ieronimus Salamanca towers","Ieronimus, Salamanca",{"kind":"mirador"}),
 ("sight","Universidad de Salamanca (Escuelas Mayores)",["cultural","foto"],"La fachada plateresca (busca la rana sobre la calavera), el aula de fray Luis de León y la biblioteca antigua. De lunes a sábado de 10:00 a 19:00; los domingos, de 10:00 a 14:00.","University of Salamanca facade","Escuelas Mayores, Universidad de Salamanca",{"kind":"museo"}),
 ("sight","Cielo de Salamanca",["cultural"],"La bóveda pintada con las constelaciones y el zodiaco del siglo XV, en las Escuelas Menores, frente a la Universidad.","Cielo de Salamanca","Escuelas Menores, Salamanca",{"kind":"museo"}),
 ("sight","Casa de las Conchas",["cultural","foto"],"El palacio gótico con la fachada cubierta de más de 300 conchas; hoy biblioteca pública, con patio que se puede ver.","Casa de las Conchas","Casa de las Conchas, Salamanca",{"kind":"palacio"}),
 ("sight","Scala Coeli (torres de la Clerecía)",["foto","aventura"],"Las torres de la iglesia de la Clerecía, frente a la Casa de las Conchas: la vista de las catedrales desde enfrente. Abre todos los días.","Clerecia towers Salamanca","Clerecía, Salamanca",{"kind":"mirador"}),
 ("sight","Convento de San Esteban",["cultural","foto"],"Los dominicos de Colón: una fachada plateresca como un retablo de piedra, el claustro y el retablo de Churriguera.","Convento de San Esteban Salamanca","Convento de San Esteban, Salamanca",{"kind":"iglesia"}),
 ("sight","Museo Casa Lis",["cultural","foto"],"Art Nouveau y Art Déco en un palacete de hierro y vidrieras de colores, colgado sobre la muralla y el río. Abre todos los días.","Casa Lis stained glass","Museo de Art Déco y Art Nouveau Casa Lis, Salamanca",{"kind":"museo"}),
 ("sight","Huerto de Calixto y Melibea",["romantico","relax"],"El pequeño jardín sobre la muralla donde se sitúa «La Celestina», con el pozo y las vistas al río. Gratis.","Huerto de Calixto y Melibea","Huerto de Calixto y Melibea, Salamanca",{"kind":"parque"}),
 ("sight","Convento de las Dueñas",["cultural","foto"],"Un claustro renacentista de capiteles con figuras fantásticas, junto a San Esteban.","Convento de las Duenas cloister","Convento de las Dueñas, Salamanca",{"kind":"iglesia"}),
 ("sight","Excursión a Ciudad Rodrigo",["cultural","foto"],"Ciudad amurallada con catedral y plaza mayor, a una hora en bus o coche, camino de Portugal.","Ciudad Rodrigo","Plaza Mayor, Ciudad Rodrigo",{}),
 ("comida","Mesón Cervantes",["gastro","foto"],"En el primer piso de la Plaza Mayor: pide mesa en el balcón. Raciones, embutidos de Guijuelo y menú del día.","Iberian ham","Mesón Cervantes, Plaza Mayor, Salamanca",{}),
 ("comida","Mercado Central de Salamanca",["gastro"],"El mercado de hierro junto a la Plaza Mayor: jamón y embutido ibérico de Guijuelo, quesos y barras para tomar algo.","Salamanca market","Mercado Central de Abastos, Salamanca",{"kind":"mercado"}),
 ("cena","En la Parra",["gastro","romantico"],"Estrella Michelin: Rocío Parra cocina el producto salmantino en dos menús, Pizarra y Granito, frente a San Esteban. Reserva.","fine dining Salamanca","Restaurante En la Parra, Calle San Pablo 80, Salamanca",{"lux":True}),
 ("cena","Víctor Gutiérrez",["gastro","romantico"],"Estrella Michelin: cocina con raíces peruanas y producto de Salamanca, en un comedor tranquilo cerca del río. Reserva.","Peruvian Spanish fine dining","Restaurante Víctor Gutiérrez, Salamanca",{"lux":True}),
 ("atardecer","Puente Romano de Salamanca",["romantico","foto"],"El puente del Tormes, con el toro de piedra del Lazarillo a la entrada: las catedrales se tiñen de dorado al atardecer.","Salamanca Roman bridge sunset","Puente Romano, Salamanca",{"kind":"puente"}),
 ("copas","Tío Vivo",["fiesta","cultural"],"Bar de copas decorado con caballitos de un tiovivo antiguo, con música en directo y monólogos algunas noches.","quirky bar","Tío Vivo, Calle Clavel 3, Salamanca",{}),
]
C["cadiz"] = [
 ("desayuno","Café Royalty",["gastro","cultural"],"El café histórico de la plaza de la Candelaria, abierto en 1912 para el centenario de la Constitución de 1812, con techos pintados.","historic cafe Cadiz","Café Royalty, Plaza Candelaria, Cádiz",{}),
 ("sight","Catedral de Cádiz",["cultural","foto"],"La catedral de la cúpula dorada sobre el Campo del Sur. Sube a la Torre del Reloj para ver la ciudad rodeada de mar.","Cadiz Cathedral","Catedral de Cádiz",{"kind":"iglesia"}),
 ("sight","Torre Tavira",["foto","cultural"],"La torre vigía más alta del casco antiguo, con una cámara oscura que proyecta la ciudad en directo. Solo con reserva previa; de 10:00 a 18:00 (en verano, hasta las 20:00).","Torre Tavira","Torre Tavira, Cádiz",{"kind":"mirador"}),
 ("sight","Mercado Central de Abastos de Cádiz",["gastro","foto"],"El mercado de columnas del siglo XIX: pescado de la Bahía por la mañana y puestos de comida alrededor. Cierra los domingos.","Cadiz market","Mercado Central de Abastos, Cádiz",{"kind":"mercado"}),
 ("sight","Barrio de la Viña",["gastro","fiesta","foto"],"El barrio de los pescadores y del Carnaval, entre el mercado y la Caleta: tabancos, freidurías y la calle de la Palma.","La Vina Cadiz","Calle de la Palma, Cádiz",{"kind":"barrio"}),
 ("sight","Playa de la Caleta",["relax","romantico","foto"],"La playa entre los dos castillos, con el balneario blanco de La Palma: la de la película de Bond.","La Caleta Cadiz","Playa de La Caleta, Cádiz",{"kind":"playa"}),
 ("sight","Castillo de Santa Catalina",["cultural","foto"],"Fortaleza del siglo XVI en forma de estrella sobre la Caleta, hoy espacio cultural. Gratis.","Castillo de Santa Catalina Cadiz","Castillo de Santa Catalina, Cádiz",{"kind":"palacio"}),
 ("sight","Castillo de San Sebastián",["foto","aventura"],"El castillo al final del espigón de la Caleta, con su faro. Abierto en parte (aún en obras): mira el horario en la web de turismo de Cádiz.","Castillo de San Sebastian Cadiz","Castillo de San Sebastián, Cádiz",{"kind":"palacio"}),
 ("sight","Teatro Romano de Cádiz",["cultural"],"Uno de los teatros romanos más antiguos de Hispania, descubierto bajo el barrio del Pópulo. Entrada gratis.","Roman theatre Cadiz","Teatro Romano, Cádiz",{"kind":"ruinas"}),
 ("sight","Museo de Cádiz",["cultural"],"Los sarcófagos fenicios de un hombre y una mujer, pinturas de Zurbarán y la historia de una de las ciudades más antiguas de Occidente. Cierra los lunes.","Phoenician sarcophagus","Museo de Cádiz, Plaza de Mina",{"kind":"museo"}),
 ("sight","Oratorio de San Felipe Neri",["cultural"],"La iglesia ovalada donde se reunieron las Cortes que aprobaron la Constitución de 1812 («la Pepa»).","Oratorio San Felipe Neri Cadiz","Oratorio de San Felipe Neri, Cádiz",{"kind":"iglesia"}),
 ("sight","Parque Genovés",["relax","foto"],"Jardín junto al mar con árboles recortados en formas, una cascada y árboles de todo el mundo.","Parque Genoves","Parque Genovés, Cádiz",{"kind":"parque"}),
 ("sight","Playa de la Victoria",["relax","aventura"],"Kilómetros de arena fina en la parte nueva, con paseo marítimo y chiringuitos. A 15 minutos en bus del casco.","Playa de la Victoria Cadiz","Playa de la Victoria, Cádiz",{"kind":"playa"}),
 ("sight","Carnaval de Cádiz",["fiesta","cultural"],"Chirigotas y comparsas cantando por las calles y el concurso del Teatro Falla. En 2027, del 4 al 14 de febrero.","Cadiz carnival","Gran Teatro Falla, Cádiz",{"kind":"barrio"}),
 ("sight","Excursión a Jerez de la Frontera",["gastro","cultural"],"A unos 40 minutos en tren: bodegas de vino de Jerez con visita y cata, el alcázar y la escuela de arte ecuestre.","Jerez sherry bodega","Alcázar de Jerez de la Frontera",{}),
 ("sight","Excursión a Vejer de la Frontera",["foto","romantico"],"Uno de los pueblos blancos más bonitos de Andalucía, en lo alto de una colina, a unos 50 minutos en coche.","Vejer de la Frontera","Plaza de España, Vejer de la Frontera",{}),
 ("comida","Freiduría Las Flores",["gastro"],"El pescaíto frito de Cádiz en cartucho de papel: cazón en adobo, puntillitas y tortillitas de camarones, en la plaza de Topete.","fried fish Cadiz","Freiduría Las Flores, Plaza de Topete, Cádiz",{}),
 ("comida","Casa Manteca",["gastro","fiesta","cultural"],"La taberna de la Viña desde 1953, con carteles de toros y flamenco: chicharrones en papel de estraza y manzanilla.","chicharrones Cadiz","Casa Manteca, Corralón de los Carros 66, Cádiz",{}),
 ("cena","El Faro de Cádiz",["gastro","romantico"],"El restaurante de pescado y marisco de los gaditanos, en la Viña: urta, atún de almadraba y arroces. Barra de tapas al lado.","Andalusian seafood","El Faro, Calle San Félix 15, Cádiz",{}),
 ("cena","Código de Barra",["gastro","romantico"],"Menú degustación de producto gaditano; tiene estrella Michelin desde 2022 (confirma la de este año en la guía). Reserva.","tasting menu Cadiz","Código de Barra, Cádiz",{"lux":True}),
 ("atardecer","Balneario de La Palma (La Caleta)",["romantico","foto","relax"],"El sol se pone en el mar entre los castillos de Santa Catalina y San Sebastián: siéntate en la arena o en el paseo del balneario.","Caleta sunset","Balneario de Nuestra Señora de la Palma y del Real, Cádiz",{}),
 ("atardecer","Campo del Sur",["romantico","foto"],"El malecón frente al Atlántico con la catedral y las casas de colores: la foto «de La Habana» de Cádiz.","Campo del Sur Cadiz","Campo del Sur, Cádiz",{"kind":"barrio"}),
]

CENTER = {"santiagodecompostela": (42.8806, -8.5446), "salamanca": (40.9650, -5.6640), "cadiz": (36.5298, -6.2925)}
TITLE = "Santiago de Compostela, Salamanca y Cádiz"
PATCHES = []
EXTRA_JS = r'''Object.assign(KEYCC,{santiagodecompostela:"ES",salamanca:"ES",cadiz:"ES"});
Object.assign(FARES,{santiagodecompostela:"billete de bus urbano, al conductor",salamanca:"billete de bus urbano, al conductor",cadiz:"billete de bus urbano, al conductor"});
Object.assign(CURR,{santiagodecompostela:{eur:1,mult:.85},salamanca:{eur:1,mult:.8},cadiz:{eur:1,mult:.85}});
Object.assign(ALIAS,{"santiago de compostela":"santiagodecompostela",compostela:"santiagodecompostela","santiago de compostela espana":"santiagodecompostela",salamanca:"salamanca",cadiz:"cadiz","cadiz espana":"cadiz"});
Object.assign(AUXQ,{santiagodecompostela:"Santiago de Compostela",salamanca:"Salamanca",cadiz:"Cádiz"});
if(!DESTINOS.some(d=>d.n==="Santiago de Compostela"))DESTINOS.push({n:"Santiago de Compostela",c:"España",fl:"🇪🇸",key:"santiagodecompostela"});
if(!DESTINOS.some(d=>d.n==="Salamanca"))DESTINOS.push({n:"Salamanca",c:"España",fl:"🇪🇸",key:"salamanca"});
if(!DESTINOS.some(d=>d.n==="Cádiz"))DESTINOS.push({n:"Cádiz",c:"España",fl:"🇪🇸",key:"cadiz"});
Object.assign(TRANSIT,{
  santiagodecompostela:"La zona vieja es peatonal y se recorre andando en 15 minutos (lleva paraguas: llueve a menudo). Bus urbano a la Cidade da Cultura y la estación; tren a A Coruña en media hora.",
  salamanca:"Todo lo que hay que ver está en el casco antiguo, a menos de 15 minutos andando de la Plaza Mayor. Bus urbano solo para la estación de tren o de autobuses.",
  cadiz:"El casco antiguo, rodeado de mar, se hace andando. Para la playa de la Victoria y la parte nueva, bus urbano o tren de cercanías. Catamarán a El Puerto de Santa María y Rota desde el muelle.",
});
SEASON.push([/carnaval de c[aá]diz/i,[2],"en febrero (en 2027, del 4 al 14)"]);
CLOSED.push([/museo do pobo galego/i,1,"los lunes"],[/mercado de abastos de santiago/i,0,"los domingos"],[/^museo de c[aá]diz$/i,1,"los lunes"]);
HOURS.unshift([/mercado de abastos de santiago/i,"07:00","14:00"],[/museo do pobo galego/i,"11:00","18:00"],[/universidad de salamanca/i,"10:00","19:00"],[/museo casa lis/i,"11:00","19:00"],[/scala coeli/i,"10:00","20:00"],
  [/torre tavira/i,"10:00","20:00","18:00"],[/teatro romano de c[aá]diz/i,"11:00","17:00","16:30"]);
BOOK.push([/p[oó]rtico de la gloria/i,"unos días","Entrada con hora y grupos de 25 como máximo: resérvala en la web de la catedral."],[/^casa marcelo$/i,"1-2 semanas",""],[/^a tafona$/i,"1-2 semanas",""],
  [/^en la parra$/i,"1-2 semanas",""],[/^v[ií]ctor guti[eé]rrez$/i,"1-2 semanas",""],[/torre tavira/i,"unos días","Solo con reserva previa en su web."]);
DURX.push([/catedral de santiago/i,90],[/p[oó]rtico de la gloria/i,45],[/museo do pobo galego/i,90],[/catedrales de salamanca/i,105],[/ieronimus/i,60],[/universidad de salamanca/i,75],[/museo casa lis/i,75],[/scala coeli/i,45],
  [/torre tavira/i,45],[/museo de c[aá]diz/i,90],[/carnaval de c[aá]diz/i,180]);
HILLHOW.push([/monte pedroso/i,"A pie desde el barrio de San Lourenzo o la Rúa do Pedroso: unos 40 minutos de subida por el vía crucis."]);
Object.assign(VENUEX,{
  "Catedral de Santiago":{busy:"Temprano o a última hora; a mediodía llegan los grupos de peregrinos para la misa.",bring:"Si quieres ver el botafumeiro, confirma antes los días en que se usa: no es diario.",price:"Gratis (el museo y el Pórtico, de pago)",tip:"El abrazo al apóstol y la cripta tienen cola: ve a primera hora."},
  "Universidad de Salamanca (Escuelas Mayores)":{busy:"A primera hora; los fines de semana se llena.",bring:"Paciencia para buscar la rana en la fachada: está sobre una calavera, a la derecha.",price:"Entrada de pago",tip:"Cruza al patio de Escuelas Menores para ver el Cielo de Salamanca (gratis)."},
  "Torre Tavira":{busy:"Reserva hora: las sesiones de la cámara oscura son por grupos.",bring:"Un día despejado: con nubes, la proyección se ve peor.",price:"8 € (reducida, 6 €)",tip:"Después, baja al mercado, a cinco minutos."},
});
Object.assign(INFO_MAS.best,{santiagodecompostela:["May – Sep","15° – 25°"],salamanca:["Abr – Jun · Sep – Oct","14° – 26°"],cadiz:["May – Jun · Sep – Oct","20° – 27°"]});
Object.assign(GUIDE_REV,{santiagodecompostela:"nov. 2026",salamanca:"nov. 2026",cadiz:"nov. 2026"});
'''
