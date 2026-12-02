# Lote 24: Segovia, Zaragoza y Alicante (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["segovia"] = [
 ("sight","Acueducto de Segovia",["foto","cultural"],"El acueducto romano de granito sin argamasa que cruza la plaza del Azoguejo. Gratis y siempre a la vista; sube las escaleras de su lado para verlo desde arriba.","Aqueduct of Segovia","Acueducto de Segovia, Segovia",{"kind":"monumento"}),
 ("sight","Alcázar de Segovia",["cultural","foto","romantico"],"El castillo sobre la roca donde se juntan el Eresma y el Clamores, con salones reales y la torre de Juan II para ver la sierra. Abre todos los días.","Alcazar of Segovia","Alcázar de Segovia, Segovia",{"kind":"palacio"}),
 ("sight","Catedral de Segovia",["cultural","foto"],"Catedral gótica del siglo XVI en lo alto de la Plaza Mayor. La subida a la torre es con visita guiada a horas fijas.","Segovia Cathedral","Catedral de Segovia, Segovia",{"kind":"iglesia"}),
 ("sight","Plaza Mayor de Segovia",["foto","gastro"],"El centro de la ciudad, con el ábside de la catedral, el teatro Juan Bravo y terrazas.","Plaza Mayor Segovia","Plaza Mayor, Segovia",{"kind":"plaza"}),
 ("sight","Real Casa de Moneda de Segovia",["cultural"],"La fábrica de moneda que mandó construir Felipe II, movida por el agua del Eresma, con su museo y el centro de interpretación del acueducto. Cerrada los lunes y martes.","Real Casa de Moneda Segovia","Real Casa de Moneda, Segovia",{"kind":"museo"}),
 ("sight","Iglesia de la Vera Cruz",["cultural","foto"],"Iglesia románica de doce lados del siglo XIII, fuera de las murallas, con vistas al Alcázar. Cerrada los lunes (en invierno, también los martes: confírmalo).","Iglesia de la Vera Cruz Segovia","Iglesia de la Vera Cruz, Segovia",{"kind":"iglesia"}),
 ("sight","Casa-Museo de Antonio Machado",["cultural"],"La pensión donde vivió el poeta cuando daba clases en Segovia, con su habitación tal cual. Visita guiada en castellano.","Casa Museo Antonio Machado Segovia","Casa-Museo de Antonio Machado, Segovia",{"kind":"museo"}),
 ("sight","Museo de Arte Contemporáneo Esteban Vicente",["cultural"],"La obra del pintor abstracto segoviano en un palacio de Enrique IV con capilla mudéjar. Cerrado los lunes.","Museo Esteban Vicente","Museo de Arte Contemporáneo Esteban Vicente, Segovia",{"kind":"museo"}),
 ("sight","Judería de Segovia",["cultural","foto"],"Las calles de la antigua aljama, con el centro didáctico de la Judería y la antigua sinagoga (hoy iglesia del Corpus Christi).","Juderia Segovia","Centro Didáctico de la Judería, Segovia",{"kind":"barrio"}),
 ("sight","Excursión a La Granja de San Ildefonso",["cultural","relax","foto"],"El palacio de verano de Felipe V, a 20 minutos, con jardines y fuentes monumentales que se encienden algunos días de primavera y verano (mira el calendario de Patrimonio Nacional). El palacio cierra los lunes: confírmalo.","La Granja de San Ildefonso","Palacio Real de La Granja de San Ildefonso",{"kind":"palacio"}),
 ("comida","Mesón de Cándido",["gastro"],"El mesón del cochinillo asado al pie del acueducto, que se trincha con el canto de un plato. Reserva.","cochinillo asado Segovia","Mesón de Cándido, Plaza Azoguejo 5, Segovia",{}),
 ("cena","Restaurante José María",["gastro"],"Asador clásico junto a la Plaza Mayor: cochinillo, cordero y judiones de La Granja.","judiones de La Granja","Restaurante José María, Calle Cronista Lecea 11, Segovia",{}),
 ("atardecer","Mirador de la Pradera de San Marcos",["romantico","foto"],"La pradera bajo la Vera Cruz desde donde el Alcázar parece la proa de un barco.","Alcazar Segovia from San Marcos","Mirador de la Pradera de San Marcos, Segovia",{"kind":"mirador"}),
 ("atardecer","Mirador de la Canaleja",["romantico","foto"],"Mirador de la muralla sur, con el barrio de San Millán y la sierra de Guadarrama al fondo.","Segovia viewpoint","Mirador de la Canaleja, Segovia",{"kind":"mirador"}),
]
C["zaragoza"] = [
 ("sight","Basílica del Pilar",["cultural","foto"],"La basílica barroca de cúpulas de tejas de colores junto al Ebro, con frescos de Goya. Entrada libre; la torre con ascensor, aparte.","Basilica del Pilar Zaragoza","Basílica de Nuestra Señora del Pilar, Zaragoza",{"kind":"iglesia"}),
 ("sight","Plaza del Pilar",["foto"],"La gran plaza peatonal entre el Pilar, La Seo y la Lonja, con la fuente de la Hispanidad.","Plaza del Pilar Zaragoza","Plaza de Nuestra Señora del Pilar, Zaragoza",{"kind":"plaza"}),
 ("sight","La Seo",["cultural","foto"],"La catedral del Salvador, con su muro mudéjar de ladrillo y azulejo (Patrimonio de la Humanidad) y el Museo de Tapices. Abre todos los días.","La Seo Zaragoza","Catedral del Salvador, Zaragoza",{"kind":"iglesia"}),
 ("sight","Palacio de la Aljafería",["cultural","foto"],"El palacio musulmán del siglo XI con patio de arcos entrelazados, luego palacio de los Reyes Católicos y hoy sede de las Cortes de Aragón.","Aljaferia Palace","Palacio de la Aljafería, Zaragoza",{"kind":"palacio"}),
 ("sight","Museo del Teatro de Caesaraugusta",["cultural"],"Las gradas del teatro romano, bajo una gran cubierta, y el museo que lo explica. Cerrado los lunes.","Teatro romano Caesaraugusta","Museo del Teatro de Caesaraugusta, Zaragoza",{"kind":"museo"}),
 ("sight","Museo del Foro de Caesaraugusta",["cultural"],"Los restos del foro romano bajo la plaza de La Seo, con las cloacas y el mercado. Cerrado los lunes.","Foro Caesaraugusta","Museo del Foro de Caesaraugusta, Zaragoza",{"kind":"museo"}),
 ("sight","Museo Goya",["cultural"],"Pinturas y la serie completa de grabados de Goya en un palacio renacentista, reabierto en octubre de 2026 tras su renovación. Cerrado los lunes.","Museo Goya Zaragoza","Museo Goya, Calle Espoz y Mina 23, Zaragoza",{"kind":"museo"}),
 ("sight","Puente de Piedra",["foto","romantico"],"El puente sobre el Ebro con los leones, desde donde se ve la mejor estampa del Pilar.","Puente de Piedra Zaragoza","Puente de Piedra, Zaragoza",{"kind":"puente"}),
 ("sight","El Tubo",["gastro","fiesta"],"El laberinto de callejones entre Estébanes y Libertad donde cada bar tiene su tapa.","El Tubo Zaragoza tapas","Calle Estébanes, Zaragoza",{"kind":"barrio"}),
 ("sight","Mercado Central de Zaragoza",["gastro","compras"],"El mercado modernista de hierro y cristal, renovado en 2020. De lunes a viernes de 9:00 a 14:00 y de 17:00 a 20:00 (el fin de semana, confirma).","Mercado Central Zaragoza","Mercado Central, Avenida César Augusto, Zaragoza",{"kind":"mercado"}),
 ("sight","Parque Grande José Antonio Labordeta",["relax"],"El gran parque de la ciudad, con la escalinata, el jardín botánico y paseos bajo los árboles.","Parque Grande Zaragoza","Parque Grande José Antonio Labordeta, Zaragoza",{"kind":"parque"}),
 ("comida","Casa Pascualillo",["gastro"],"Bar de tapas de la calle Libertad, en El Tubo, abierto desde 1939.","tapas Zaragoza","Casa Pascualillo, Calle Libertad, Zaragoza",{}),
 ("cena","Doña Casta",["gastro","fiesta"],"La taberna de las croquetas de El Tubo, grandes y de muchos sabores.","croquetas","Doña Casta, Calle Estébanes 6, Zaragoza",{}),
 ("copas","Bodegas Almau",["gastro","fiesta"],"Bodega antigua de El Tubo, famosa por sus anchoas y su carta de vinos.","anchoas","Bodegas Almau, Calle Estébanes 10, Zaragoza",{}),
]
C["alicante"] = [
 ("sight","Castillo de Santa Bárbara",["foto","cultural"],"La fortaleza en lo alto del monte Benacantil, con toda la bahía a los pies. Se sube en ascensor desde la playa del Postiguet o andando por el barrio de Santa Cruz.","Castillo de Santa Barbara Alicante","Castillo de Santa Bárbara, Alicante",{"kind":"mirador"}),
 ("sight","MARQ, Museo Arqueológico de Alicante",["cultural"],"Museo arqueológico moderno y muy visual, de los íberos a la Edad Media. Cerrado los lunes.","MARQ Alicante","MARQ Museo Arqueológico de Alicante, Alicante",{"kind":"museo"}),
 ("sight","Explanada de España",["relax","foto"],"El paseo de palmeras junto al puerto, con su suelo de mosaico ondulado.","Explanada de Espana Alicante","Explanada de España, Alicante",{"kind":"barrio"}),
 ("sight","Barrio de Santa Cruz de Alicante",["foto"],"Casitas blancas, macetas y escaleras en la ladera del castillo, sobre el casco antiguo.","Barrio Santa Cruz Alicante","Barrio de Santa Cruz, Alicante",{"kind":"barrio"}),
 ("sight","Basílica de Santa María de Alicante",["cultural"],"La iglesia más antigua de la ciudad, gótica con fachada barroca, levantada sobre la antigua mezquita.","Basilica Santa Maria Alicante","Basílica de Santa María, Alicante",{"kind":"iglesia"}),
 ("sight","Concatedral de San Nicolás",["cultural"],"La concatedral renacentista del casco antiguo, con su cúpula azul y un claustro tranquilo.","Concatedral San Nicolas Alicante","Concatedral de San Nicolás, Alicante",{"kind":"iglesia"}),
 ("sight","Playa del Postiguet",["relax"],"La playa del centro, a los pies del castillo y junto a la Explanada.","Playa del Postiguet","Playa del Postiguet, Alicante",{"kind":"playa"}),
 ("sight","Playa de San Juan",["relax","aventura"],"Siete kilómetros de arena fina al norte de la ciudad, a 20 minutos en tranvía.","Playa de San Juan Alicante","Playa de San Juan, Alicante",{"kind":"playa"}),
 ("sight","Mercado Central de Alicante",["gastro","compras"],"El mercado modernista de la avenida Alfonso X el Sabio: pescado, salazones y puestos para el aperitivo. Los domingos, cerrado (salvo aperturas especiales).","Mercado Central Alicante","Mercado Central, Avenida Alfonso X el Sabio, Alicante",{"kind":"mercado"}),
 ("sight","Excursión a la isla de Tabarca",["relax","aventura"],"La pequeña isla amurallada con reserva marina, buena para nadar y comer caldero. Barcos desde el puerto de Alicante y desde Santa Pola; los horarios cambian según la temporada.","Isla de Tabarca","Isla de Tabarca, Alicante",{"kind":"crucero"}),
 ("comida","Nou Manolín",["gastro"],"Un clásico de la ciudad desde 1971, con una barra famosa para tapear y arroces.","arroz alicantino","Nou Manolín, Calle Villegas 3, Alicante",{}),
 ("cena","Piripi",["gastro"],"Arrocería con pescado y marisco de las lonjas de la zona: gamba roja y arroces.","arroz a banda","Piripi, Avenida Oscar Esplá, Alicante",{"lux":True}),
 ("atardecer","Paseo del puerto de Alicante",["romantico","relax"],"El paseo por los muelles del puerto deportivo, con el castillo iluminado detrás al caer la tarde.","Alicante port sunset","Puerto de Alicante, Alicante",{"kind":"barrio"}),
 ("copas","El Barrio de Alicante",["fiesta"],"Las calles del casco antiguo entre San Nicolás y Santa María, llenas de bares de copas por la noche.","Alicante old town night","Calle Mayor, Alicante",{}),
]

CENTER = {"segovia": (40.9481, -4.1172), "zaragoza": (41.6568, -0.8785), "alicante": (38.3436, -0.4882)}
TITLE = "Segovia, Zaragoza y Alicante"
PATCHES = []
EXTRA_JS = r'''Object.assign(KEYCC,{segovia:"ES",zaragoza:"ES",alicante:"ES"});
Object.assign(FARES,{segovia:"bus urbano de Segovia; a La Granja, bus interurbano",zaragoza:"bus y tranvía de Zaragoza (tarjeta Bus o pago con tarjeta)",alicante:"TRAM d'Alacant y bus urbano"});
Object.assign(CURR,{segovia:{eur:1,mult:.85},zaragoza:{eur:1,mult:.8},alicante:{eur:1,mult:.85}});
Object.assign(ALIAS,{segovia:"segovia","segovia espana":"segovia",zaragoza:"zaragoza",saragossa:"zaragoza","zaragoza espana":"zaragoza",alicante:"alicante",alacant:"alicante","alicante espana":"alicante"});
Object.assign(AUXQ,{segovia:"Segovia",zaragoza:"Zaragoza",alicante:"Alicante"});
if(!DESTINOS.some(d=>d.n==="Segovia"))DESTINOS.push({n:"Segovia",c:"España",fl:"🇪🇸",key:"segovia"});
if(!DESTINOS.some(d=>d.n==="Zaragoza"))DESTINOS.push({n:"Zaragoza",c:"España",fl:"🇪🇸",key:"zaragoza"});
if(!DESTINOS.some(d=>d.n==="Alicante"))DESTINOS.push({n:"Alicante",c:"España",fl:"🇪🇸",key:"alicante"});
Object.assign(TRANSIT,{
  segovia:"El casco antiguo se hace andando, del acueducto al Alcázar (con cuestas). Bus a La Granja. Desde Madrid, AVE de media hora a la estación Segovia-Guiomar, lejos del centro: bus urbano al acueducto.",
  zaragoza:"El casco, El Tubo, el Pilar y La Seo se hacen andando. Tranvía por el eje norte-sur; bus a la Aljafería y al Parque Grande.",
  alicante:"El centro, la Explanada y el Postiguet se hacen andando; ascensor al castillo desde la playa. TRAM a la playa de San Juan. Barcos a Tabarca desde el puerto.",
});
CLOSED.push([/^real casa de moneda de segovia$/i,[1,2],"los lunes y martes"],[/^iglesia de la vera cruz$/i,[1,2],"los lunes y, de noviembre a marzo, también los martes"],[/museo de arte contempor[aá]neo esteban vicente/i,1,"los lunes"],[/museo del teatro de caesaraugusta/i,1,"los lunes"],[/museo del foro de caesaraugusta/i,1,"los lunes"],[/^museo goya$/i,1,"los lunes"],[/^marq, museo arqueol[oó]gico de alicante$/i,1,"los lunes"],[/^mercado central de alicante$/i,0,"los domingos"]);
HOURS.unshift([/^alc[aá]zar de segovia$/i,"10:00","19:30","18:00"],[/^mercado central de zaragoza$/i,"09:00","20:00"],[/museo del teatro de caesaraugusta/i,"10:00","19:00"],[/^marq, museo arqueol[oó]gico de alicante$/i,"10:00","19:00"]);
BOOK.push([/^mes[oó]n de c[aá]ndido$/i,"unos días",""]);
DURX.push([/^alc[aá]zar de segovia$/i,90],[/la granja de san ildefonso/i,240],[/^bas[ií]lica del pilar$/i,60],[/palacio de la aljafer[ií]a/i,90],[/isla de tabarca/i,360],[/^castillo de santa b[aá]rbara$/i,90]);
HILLHOW.push([/^castillo de santa b[aá]rbara$/i,"Ascensor desde la playa del Postiguet (avenida de Jovellanos) o a pie por el barrio de Santa Cruz."],[/mirador de la pradera de san marcos/i,"Bajando a pie desde el Alcázar por la cuesta de los Hoyos o el camino del río (unos 15 minutos)."]);
Object.assign(VENUEX,{
  "Alcázar de Segovia":{busy:"Los fines de semana y puentes, sobre todo a media mañana.",bring:"Calzado cómodo: la torre de Juan II se sube por una escalera estrecha.",price:"Entrada de pago (palacio, museo y torre por separado o juntos)",tip:"Ve a primera hora y baja luego a la pradera de San Marcos para verlo desde abajo."},
  "Basílica del Pilar":{busy:"Domingos y el 12 de octubre (Fiestas del Pilar).",bring:"Ropa respetuosa: es un templo en uso.",price:"Gratis (la torre, de pago)",tip:"Cruza luego el Puente de Piedra para la foto con las cúpulas reflejadas en el Ebro."},
});
Object.assign(INFO_MAS.best,{segovia:["Abr – Jun · Sep – Oct","12° – 25°"],zaragoza:["Abr – Jun · Sep – Oct (Fiestas del Pilar, en torno al 12 de octubre)","14° – 27°"],alicante:["Abr – Jun · Sep – Oct (Hogueras, del 20 al 24 de junio)","20° – 28°"]});
Object.assign(INFO_MAS.cur,{segovia:"Euro (€)",zaragoza:"Euro (€)",alicante:"Euro (€)"});
Object.assign(GUIDE_REV,{segovia:"nov. 2026",zaragoza:"nov. 2026",alicante:"nov. 2026"});
'''
