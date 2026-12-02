# Lote 10: Córdoba y Toledo (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["cordoba"] = [
 ("desayuno","Bar Santos",["gastro"],"El bar diminuto frente a la Mezquita famoso por su tortilla de patatas gigante: un pincho y un café de pie.","Spanish tortilla","Bar Santos, Calle Magistral González Francés 3, Córdoba",{}),
 ("sight","Mezquita-Catedral de Córdoba",["cultural","foto","romantico"],"El bosque de columnas y arcos rojos y blancos, con la catedral renacentista dentro. De lunes a sábado se entra gratis de 8:30 a 9:30 (acceso hasta las 9:20); los domingos por la mañana solo abre de 8:30 a 11:30 por el culto.","Mezquita Cordoba arches","Mezquita-Catedral de Córdoba",{"kind":"iglesia"}),
 ("sight","Torre campanario de la Mezquita",["foto","aventura"],"Subida por turnos con hora, cada media hora más o menos, a la antigua torre del alminar: la Mezquita y los tejados de la Judería desde arriba.","Cordoba bell tower view","Torre campanario de la Mezquita, Córdoba",{"kind":"mirador"}),
 ("sight","Alcázar de los Reyes Cristianos",["cultural","foto","romantico"],"La fortaleza de los Reyes Católicos con jardines de estanques, cipreses y naranjos. Cierra los lunes. En 2026 sigue en obras: solo se ve la parte abierta.","Alcazar Cordoba gardens","Alcázar de los Reyes Cristianos, Córdoba",{"kind":"palacio"}),
 ("sight","Judería de Córdoba",["cultural","foto","romantico"],"Las callejas blancas junto a la Mezquita: la calleja de las Flores con la torre al fondo, patios con macetas y la estatua de Maimónides.","Calleja de las Flores","Calleja de las Flores, Córdoba",{"kind":"barrio"}),
 ("sight","Sinagoga de Córdoba",["cultural"],"Una de las pocas sinagogas medievales que quedan en España (1315), con yeserías mudéjares. Pequeña: se ve en un rato. Cierra los lunes.","Cordoba synagogue","Sinagoga, Calle Judíos, Córdoba",{"kind":"iglesia"}),
 ("sight","Palacio de Viana",["cultural","romantico","foto"],"Un palacio con doce patios llenos de flores, de los que se ven todo el año. Cierra los lunes (salvo algunas aperturas especiales).","Palacio de Viana patios","Palacio de Viana, Córdoba",{"kind":"palacio"}),
 ("sight","Fiesta de los Patios de Córdoba",["foto","romantico","cultural"],"En mayo, los vecinos abren sus patios cubiertos de macetas al público, gratis, por San Basilio, Santa Marina y San Lorenzo. En 2026 fue del 4 al 17 de mayo.","Cordoba patios festival","Barrio de San Basilio, Córdoba",{"kind":"barrio"}),
 ("sight","Torre de la Calahorra",["cultural","foto"],"La torre que guarda la otra punta del Puente Romano: dentro, un museo sobre la convivencia de las tres culturas; arriba, la mejor vista de la Mezquita sobre el río.","Calahorra tower Cordoba","Torre de la Calahorra, Córdoba",{"kind":"museo"}),
 ("sight","Templo romano de Córdoba",["cultural","foto"],"Columnas de un templo del siglo I levantadas junto al Ayuntamiento. Se ve desde la calle en un minuto.","Roman temple Cordoba","Templo romano, Calle Claudio Marcelo, Córdoba",{"kind":"ruinas"}),
 ("sight","Plaza de la Corredera",["foto","gastro"],"Plaza mayor porticada del siglo XVII, rodeada de terrazas. Por la mañana, mercado en los bajos.","Plaza de la Corredera","Plaza de la Corredera, Córdoba",{"kind":"plaza"}),
 ("sight","Plaza del Potro",["cultural","foto"],"La plaza de la fuente del potro, citada en el Quijote, con la Posada del Potro y el museo de Julio Romero de Torres.","Plaza del Potro","Plaza del Potro, Córdoba",{"kind":"plaza"}),
 ("sight","Iglesias fernandinas",["cultural"],"Las iglesias que mandó levantar Fernando III tras conquistar la ciudad (San Lorenzo, Santa Marina, San Pablo...), góticas con rosetones y torres mudéjares, por los barrios de los patios.","Iglesia San Lorenzo Cordoba","Iglesia de San Lorenzo, Córdoba",{"kind":"iglesia"}),
 ("sight","Baños árabes Hammam Al Ándalus",["relax","romantico"],"Baños de agua caliente, templada y fría bajo arcos, al estilo de los antiguos baños árabes, a dos pasos de la Mezquita. Con cita.","arab baths","Hammam Al Ándalus, Calle Corregidor Luis de la Cerda 51, Córdoba",{"kind":"termas"}),
 ("sight","Excursión a Medina Azahara",["cultural","foto"],"Las ruinas de la ciudad palacio del califa Abderramán III, a 8 km: Patrimonio de la Humanidad, con museo. Cierra los lunes. Bus turístico desde el centro o taxi.","Medina Azahara","Conjunto Arqueológico Madinat al-Zahra, Córdoba",{}),
 ("comida","Bodegas Campos",["gastro","cultural"],"Antigua bodega de 1908 con patios y barricas firmadas por famosos: cocina cordobesa (salmorejo, rabo de toro, flamenquín).","salmorejo","Bodegas Campos, Calle Lineros 32, Córdoba",{}),
 ("comida","Casa Pepe de la Judería",["gastro","romantico"],"Casa de la Judería con patio andaluz y azotea: salmorejo y rabo de toro, a dos calles de la Mezquita.","rabo de toro","Casa Pepe de la Judería, Calle Romero 1, Córdoba",{}),
 ("comida","Mercado Victoria",["gastro","fiesta"],"Mercado de hierro de finales del siglo XIX en los jardines de la Victoria, hoy con puestos de comida y barra.","food market","Mercado Victoria, Córdoba",{"kind":"mercado"}),
 ("cena","Taberna Salinas",["gastro"],"Taberna clásica de patio cubierto, sin reservas: berenjenas con miel, naranjas con bacalao y flamenquín.","Andalusian tavern","Taberna Salinas, Calle Tundidores 3, Córdoba",{}),
 ("cena","Noor",["gastro","romantico"],"Dos estrellas Michelin: Paco Morales cocina la Córdoba andalusí de los califas, con menú degustación. Reserva con tiempo.","fine dining Andalusian","Restaurante Noor, Calle Pablo Ruiz Picasso 8, Córdoba",{"lux":True}),
 ("cena","ReComiendo",["gastro","romantico"],"Estrella Michelin desde la guía de 2026: menú degustación de cocina cordobesa. Reserva.","tasting menu Spain","ReComiendo, Córdoba",{"lux":True}),
 ("atardecer","Puente Romano",["romantico","foto"],"Cruza el puente al caer el sol: la Mezquita y el río se tiñen de naranja, con la Calahorra a la espalda.","Roman bridge Cordoba sunset","Puente Romano, Córdoba",{"kind":"puente"}),
 ("atardecer","Molino de la Albolafia",["romantico","relax","foto"],"La noria árabe sobre el Guadalquivir, junto al puente, entre los sotos del río: buen sitio para ver anochecer.","Albolafia mill","Molino de la Albolafia, Córdoba",{"kind":"mirador"}),
 ("copas","Bodega Guzmán",["fiesta","cultural"],"Taberna de la Judería con vino de Montilla-Moriles servido de la barrica y paredes llenas de carteles de toros.","Montilla wine bar","Bodega Guzmán, Calle Judíos 7, Córdoba",{}),
]
C["toledo"] = [
 ("desayuno","Confitería Santo Tomé",["gastro","compras"],"Obrador histórico de mazapán de Toledo: prueba las figuritas y las «delicias» con un café.","marzipan Toledo","Santo Tomé, Calle Santo Tomé 3, Toledo",{}),
 ("sight","Catedral Primada de Toledo",["cultural","foto"],"La gran catedral gótica: el Transparente, la sillería del coro, la sacristía con cuadros del Greco y la custodia de Arfe. Los domingos por la mañana no hay visita turística (misas): ve por la tarde.","Toledo Cathedral","Catedral Primada, Toledo",{"kind":"iglesia"}),
 ("sight","Alcázar y Museo del Ejército",["cultural","foto"],"La fortaleza cuadrada en lo alto de Toledo, hoy museo del Ejército. Cierra los lunes; de 10:00 a 17:00.","Alcazar of Toledo","Alcázar de Toledo",{"kind":"museo"}),
 ("sight","Sinagoga del Tránsito",["cultural"],"La sinagoga de 1357 con yeserías mudéjares y techo de madera, hoy Museo Sefardí. Cierra los lunes; los domingos es gratis.","Synagogue of El Transito","Sinagoga del Tránsito, Toledo",{"kind":"museo"}),
 ("sight","Sinagoga de Santa María la Blanca",["cultural","foto"],"Arcos de herradura blancos y capiteles de piñas: una sinagoga del siglo XII que parece una mezquita.","Santa Maria la Blanca","Sinagoga de Santa María la Blanca, Toledo",{"kind":"iglesia"}),
 ("sight","Monasterio de San Juan de los Reyes",["cultural","foto","romantico"],"El monasterio gótico que mandaron hacer los Reyes Católicos, con un claustro precioso. En la fachada cuelgan las cadenas de los cautivos liberados en Granada.","San Juan de los Reyes cloister","Monasterio de San Juan de los Reyes, Toledo",{"kind":"iglesia"}),
 ("sight","Iglesia de Santo Tomé",["cultural"],"Una iglesia pequeña para un solo cuadro: «El entierro del señor de Orgaz», la obra maestra del Greco. Suele haber cola.","El Greco Burial Count Orgaz","Iglesia de Santo Tomé, Toledo",{"kind":"iglesia"}),
 ("sight","Museo del Greco",["cultural"],"Casa y jardín recreados en la judería, con el «Apostolado» y la vista de Toledo del Greco. Cierra los lunes; gratis el sábado desde las 14:00 y el domingo.","El Greco museum","Museo del Greco, Toledo",{"kind":"museo"}),
 ("sight","Mezquita del Cristo de la Luz",["cultural","foto"],"Una mezquita del año 999, pequeña y casi intacta, con nueve cúpulas distintas y un jardín junto a la Puerta del Sol.","Cristo de la Luz mosque","Mezquita del Cristo de la Luz, Toledo",{"kind":"iglesia"}),
 ("sight","Puerta de Bisagra",["cultural","foto"],"La puerta monumental de la muralla, con el escudo de Carlos V, por donde se entra desde la parte nueva.","Puerta de Bisagra","Puerta de Bisagra, Toledo",{"kind":"monumento"}),
 ("sight","Puente de San Martín",["foto","romantico"],"El puente medieval sobre el Tajo a los pies de San Juan de los Reyes. Hay tirolina sobre el río.","Puente de San Martin Toledo","Puente de San Martín, Toledo",{"kind":"puente"}),
 ("sight","Plaza de Zocodover",["foto","cultural"],"La plaza mayor de Toledo, con el arco de la Sangre. Sitio para quedar; para comer, mejor en otras calles.","Zocodover","Plaza de Zocodover, Toledo",{"kind":"plaza"}),
 ("sight","Museo de Santa Cruz",["cultural"],"Un hospital renacentista con un patio plateresco y cuadros del Greco y tapices.","Museo de Santa Cruz Toledo","Museo de Santa Cruz, Toledo",{"kind":"museo"}),
 ("sight","Judería de Toledo",["cultural","foto","compras"],"Las calles de las sinagogas y los talleres de damasquinado y espadas, entre Santo Tomé y San Juan de los Reyes. Fíjate en las baldosas con la estrella de David.","Toledo Jewish quarter","Calle de los Reyes Católicos, Toledo",{"kind":"barrio"}),
 ("sight","Excursión a Consuegra",["foto","cultural"],"Los molinos de viento del Quijote y el castillo sobre el cerro, a una hora en coche.","Consuegra windmills","Molinos de Consuegra",{}),
 ("comida","Bar Ludeña",["gastro"],"Taberna de toda la vida en la plaza de la Magdalena: pide carcamusas (guiso de magro con tomate y guisantes).","carcamusas","Bar Ludeña, Plaza de la Magdalena, Toledo",{}),
 ("comida","La Orza",["gastro","romantico"],"Cocina toledana en la judería: perdiz estofada y lomo de orza. Menú del día entre semana.","partridge stew","Restaurante La Orza, Calle Descalzos 5, Toledo",{}),
 ("cena","Iván Cerdeño",["gastro","romantico"],"Dos estrellas Michelin en el Cigarral del Ángel, con vistas al Tajo: cocina de caza y del campo castellano. Reserva.","Castilian fine dining","Iván Cerdeño, Cigarral del Ángel, Toledo",{"lux":True}),
 ("cena","Restaurante Adolfo",["gastro","romantico"],"Uno de los restaurantes clásicos de Toledo, en una casa junto a la catedral.","Spanish fine dining","Restaurante Adolfo, Calle Hombre de Palo 7, Toledo",{"lux":True}),
 ("atardecer","Mirador del Valle",["romantico","foto"],"La postal de Toledo entera sobre el Tajo, desde la carretera de circunvalación al otro lado del río. Al atardecer, la ciudad se vuelve dorada.","Toledo skyline sunset","Mirador del Valle, Toledo",{"kind":"mirador"}),
]

CENTER = {"cordoba": (37.8847, -4.7791), "toledo": (39.8628, -4.0273)}
TITLE = "Córdoba y Toledo"
PATCHES = []
EXTRA_JS = r'''Object.assign(KEYCC,{cordoba:"ES",toledo:"ES"});
Object.assign(FARES,{cordoba:"billete sencillo de bus urbano (Aucorsa), al conductor",toledo:"billete de bus urbano, al conductor; las escaleras mecánicas de Recaredo son gratis"});
Object.assign(CURR,{cordoba:{eur:1,mult:.8},toledo:{eur:1,mult:.85}});
Object.assign(ALIAS,{cordoba:"cordoba","cordoba espana":"cordoba","cordoba, espana":"cordoba",cordova:"cordoba",toledo:"toledo","toledo espana":"toledo"});
Object.assign(AUXQ,{cordoba:"Córdoba, Spain",toledo:"Toledo, Spain"});
if(!DESTINOS.some(d=>d.n==="Córdoba"))DESTINOS.push({n:"Córdoba",c:"España",fl:"🇪🇸",key:"cordoba"});
if(!DESTINOS.some(d=>d.n==="Toledo"))DESTINOS.push({n:"Toledo",c:"España",fl:"🇪🇸",key:"toledo"});
Object.assign(TRANSIT,{
  cordoba:"El casco histórico, la Judería y la ribera se hacen andando: calles estrechas y casi sin coches. Bus urbano (Aucorsa) para la estación de tren; a Medina Azahara, el bus turístico o taxi.",
  toledo:"Toledo es una colina: desde la estación o el aparcamiento, sube por las escaleras mecánicas de Recaredo o de Safont (gratis) o en bus urbano hasta Zocodover. Dentro del casco, todo andando, con cuestas. El AVE desde Madrid tarda unos 35 minutos.",
});
SEASON.push([/fiesta de los patios/i,[5],"en mayo (en 2026, del 4 al 17)"]);
CLOSED.push([/alc[aá]zar de los reyes cristianos/i,1,"los lunes"],[/^sinagoga de c[oó]rdoba$/i,1,"los lunes"],[/palacio de viana/i,1,"los lunes"],[/medina azahara/i,1,"los lunes"],
  [/alc[aá]zar y museo del ej[eé]rcito/i,1,"los lunes"],[/sinagoga del tr[aá]nsito/i,1,"los lunes"],[/museo del greco/i,1,"los lunes"]);
HOURS.unshift([/alc[aá]zar y museo del ej[eé]rcito/i,"10:00","17:00"],[/sinagoga del tr[aá]nsito/i,"09:30","19:30","18:00"],[/museo del greco/i,"09:30","19:30","18:00"]);
BOOK.push([/mezquita-catedral de c[oó]rdoba/i,"unos días","Compra la entrada en su web oficial (es el único canal oficial)."],[/torre campanario de la mezquita/i,"unos días","Subidas por turnos con hora y pocas plazas."],
  [/hammam al [aá]ndalus/i,"unos días","Con cita."],[/^noor$/i,"1-2 meses","Dos estrellas: mesas muy pedidas."],[/^recomiendo$/i,"1-2 semanas",""],[/iv[aá]n cerde[nñ]o/i,"2-4 semanas",""],
  [/catedral primada de toledo/i,"opcional","La entrada se compra en su web o en taquilla."]);
DURX.push([/mezquita-catedral de c[oó]rdoba/i,120],[/alc[aá]zar de los reyes cristianos/i,90],[/palacio de viana/i,75],[/hammam al [aá]ndalus/i,120],[/fiesta de los patios/i,150],[/torre campanario de la mezquita/i,30],
  [/catedral primada de toledo/i,120],[/alc[aá]zar y museo del ej[eé]rcito/i,120],[/iglesia de santo tom[eé]/i,30],[/sinagoga del tr[aá]nsito/i,60]);
HILLHOW.push([/alc[aá]zar y museo del ej[eé]rcito|plaza de zocodover|catedral primada de toledo/i,"Toledo está en lo alto de un cerro: desde abajo, escaleras mecánicas de Recaredo (junto a la Puerta de Bisagra) o bus urbano hasta Zocodover."],
  [/mirador del valle/i,"Al otro lado del Tajo: en coche, taxi o el tren turístico; andando desde el puente de Alcántara son unos 30-40 minutos de cuesta."]);
Object.assign(VENUEX,{
  "Mezquita-Catedral de Córdoba":{busy:"A primera hora (de lunes a sábado, de 8:30 a 9:30 la entrada es gratis) o a última hora de la tarde.",bring:"La entrada comprada en la web oficial; hombros y rodillas cubiertos.",price:"Entrada de pago (gratis en la primera hora, de lunes a sábado)",tip:"No te pierdas el mihrab, al fondo, con mosaicos bizantinos dorados."},
  "Catedral Primada de Toledo":{busy:"Entre semana a primera hora; el domingo por la mañana no hay visita turística.",bring:"Tiempo: la catedral sola son dos horas largas.",price:"Entrada de pago",tip:"Busca el Transparente detrás del altar mayor: la luz entra por un agujero abierto en la bóveda."},
});
Object.assign(INFO_MAS.best,{cordoba:["Abr – May · Oct – Nov","18° – 28°"],toledo:["Abr – Jun · Sep – Oct","15° – 27°"]});
Object.assign(GUIDE_REV,{cordoba:"nov. 2026",toledo:"nov. 2026"});
'''
