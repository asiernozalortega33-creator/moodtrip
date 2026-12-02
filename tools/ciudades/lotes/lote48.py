# Lote 48: Brașov, Sibiu y Cluj-Napoca (nov. 2026)
# (cat, nombre, moods, descripción, q_foto, texto para geocodificar, extras)
C = {}
C["brasov"] = [
 ("sight","Iglesia Negra",["cultural"],"La mayor iglesia gótica de Rumanía, ennegrecida por un incendio en 1689, con alfombras otomanas colgadas en las tribunas. Confirma el horario.","Black Church Brașov","Biserica Neagră, Brașov",{"kind":"iglesia"}),
 ("sight","Piața Sfatului",["foto","gastro"],"La plaza del Consejo, con el antiguo ayuntamiento y casas sajonas de colores, bajo el monte Tâmpa.","Piața Sfatului Brașov","Piața Sfatului, Brașov",{"kind":"plaza"}),
 ("sight","Strada Sforii",["foto"],"La «calle de la Cuerda», uno de los callejones más estrechos de Europa, de poco más de un metro.","Strada Sforii Brașov","Strada Sforii, Brașov",{"kind":"barrio"}),
 ("sight","Puerta de Catalina",["foto","cultural"],"La puerta medieval de cuatro torrecillas de la muralla sajona.","Catherine's Gate Brașov","Poarta Ecaterinei, Brașov",{"kind":"monumento"}),
 ("sight","Monte Tâmpa",["foto","aventura"],"La montaña boscosa sobre el casco viejo, con el letrero de Brașov y vistas de toda la ciudad; se sube a pie o en teleférico.","Tâmpa Brașov sign view","Tâmpa, Brașov",{"kind":"mirador"}),
 ("sight","Excursión al castillo de Bran",["cultural","foto"],"El castillo sobre la roca que se vende como «de Drácula», a 45 minutos en bus. Abre todo el año; los lunes, desde mediodía.","Bran Castle","Castelul Bran",{}),
 ("sight","Excursión a la fortaleza de Râșnov",["foto","aventura"],"La ciudadela campesina sobre la colina, con vistas de los Cárpatos, a media hora.","Râșnov Fortress","Cetatea Râșnov",{}),
]
C["sibiu"] = [
 ("sight","Plaza Grande de Sibiu",["foto"],"La gran plaza de la ciudad sajona, con casas cuyos tragaluces parecen ojos que te miran desde los tejados.","Piața Mare Sibiu","Piața Mare, Sibiu",{"kind":"plaza"}),
 ("sight","Plaza Pequeña y Puente de las Mentiras",["foto","romantico"],"La plaza de los gremios y el puente de hierro de 1859 del que, según la leyenda, se cae el que miente.","Bridge of Lies Sibiu","Podul Minciunilor, Sibiu",{"kind":"puente"}),
 ("sight","Museo Brukenthal",["cultural"],"El palacio barroco del gobernador con su colección de pintura europea, uno de los museos más antiguos del sureste de Europa. Cerrado los lunes; de 10 a 18.","Brukenthal Palace Sibiu","Muzeul Național Brukenthal, Sibiu",{"kind":"museo"}),
 ("sight","Torre del Consejo de Sibiu",["foto"],"La torre que separa las dos plazas, con mirador sobre los tejados. Confirma el horario.","Council Tower Sibiu","Turnul Sfatului, Sibiu",{"kind":"mirador"}),
 ("sight","Catedral evangélica de Sibiu",["cultural"],"La iglesia luterana gótica de la plaza Huet, con el gran órgano y la torre.","Evangelical Cathedral Sibiu","Catedrala Evanghelică, Sibiu",{"kind":"iglesia"}),
 ("sight","Ciudad baja de Sibiu",["foto","relax"],"Las calles de casas de colores y pasajes con escaleras bajo la muralla, más tranquilas que la ciudad alta.","Sibiu lower town","Piața Aurarilor, Sibiu",{"kind":"barrio"}),
 ("sight","Museo ASTRA",["cultural","relax"],"El gran museo al aire libre de la civilización popular, con molinos y casas de madera junto a un lago en el bosque, a 4 km. Confirma el horario.","ASTRA Museum Sibiu","Muzeul ASTRA, Sibiu",{"kind":"museo"}),
]
C["cluj"] = [
 ("sight","Plaza de la Unión e iglesia de San Miguel",["foto","cultural"],"La plaza central con la gran iglesia gótica de San Miguel y la estatua ecuestre de Matías Corvino.","St Michael's Church Cluj","Biserica Sfântul Mihail, Cluj-Napoca",{"kind":"plaza"}),
 ("sight","Catedral ortodoxa de Cluj",["cultural"],"La catedral de la Dormición, de cúpulas y frescos, frente al Teatro Nacional.","Orthodox Cathedral Cluj","Catedrala Mitropolitană, Cluj-Napoca",{"kind":"iglesia"}),
 ("sight","Teatro Nacional de Cluj",["cultural","foto"],"El edificio neobarroco de la ópera y el teatro, en la plaza Avram Iancu.","National Theatre Cluj","Teatrul Național Lucian Blaga, Cluj-Napoca",{"kind":"monumento"}),
 ("sight","Jardín Botánico de Cluj",["relax"],"El jardín de la universidad, con jardín japonés e invernaderos. Confirma el horario.","Cluj Botanical Garden","Grădina Botanică Alexandru Borza, Cluj-Napoca",{"kind":"parque"}),
 ("sight","Excursión a la salina de Turda",["aventura","foto"],"La antigua mina de sal convertida en parque bajo tierra, con noria y barcas en un lago subterráneo, a 40 minutos. Todos los días desde las 9 (la hora de cierre cambia: confírmala).","Salina Turda","Salina Turda",{}),
 ("atardecer","Cetățuia de Cluj",["romantico","foto"],"La colina de la antigua ciudadela austríaca, con la vista de todo el centro al otro lado del río Someș.","Cetățuia Cluj view","Cetățuia, Cluj-Napoca",{"kind":"mirador"}),
]

# Mesa y noche (dic. 2026). Fuentes: Wanderlog, In Your Pocket, JetSettingFools, Tripadvisor (dic. 2025) en Brașov;
# Wanderlog, In Your Pocket (La Taifas), JetSettingFools, sibiucityapp.ro, Culture Trip en Sibiu; European Coffee
# Trip, Wanderlog, In Your Pocket, guía local en Yahoo/The Guardian (Cluj).
C["brasov"] += [
 ("desayuno","La Ceaun",["gastro"],"Desayuno rumano contundente junto a la plaza del Consejo; se llena cuando no abren la terraza.","La Ceaun Brasov","La Ceaun, Brașov",{}),
 ("desayuno","Tipografia (Brașov)",["gastro"],"Café del casco antiguo con café de especialidad y vistas al monte Tâmpa.","Tipografia Brasov","Tipografia, Brașov",{}),
 ("comida","Sergiana",["gastro"],"Cocina de Transilvania en sótanos abovedados, con camareros vestidos de traje típico.","Sergiana Brasov","Sergiana, Brașov",{}),
 ("cena","Bistro de l'Arte",["gastro","romantico"],"Cocina rumana moderna en un bistró lleno de arte del casco antiguo.","Bistro de l Arte Brasov","Bistro de l'Arte, Brașov",{}),
 ("cena","Dei Frati",["gastro","romantico"],"Pasta casera italiana en un local pequeño del casco antiguo; reserva.","Dei Frati Brasov","Dei Frati, Brașov",{}),
 ("cena","Roata Norocului",["gastro"],"Cocina rumana de verdad, muy bien valorada (diciembre de 2025).","Roata Norocului Brasov","Roata Norocului, Brașov",{}),
]
C["sibiu"] += [
 ("desayuno","Café Wien (Sibiu)",["gastro","relax"],"Café vienés sobre la muralla con desayunos, de los huevos benedict al café solo.","Cafe Wien Sibiu","Cafe Wien, Sibiu",{}),
 ("desayuno","Arhiva de Cafea și Ceai",["gastro"],"Café de entrada pequeña a unos pasos de la plaza Mayor, de los mejores de Sibiu.","Arhiva de Cafea si Ceai Sibiu","Arhiva de Cafea și Ceai, Sibiu",{}),
 ("comida","La Taifas",["gastro"],"En la plaza Mayor: ciorbă, guisos y tortillas; mejor de lo que hace pensar el sitio.","La Taifas Sibiu","La Taifas, Sibiu",{}),
 ("comida","The Rabbit Hole (Sibiu)",["gastro","relax"],"De los más baratos de la plaza Mayor: sopas rumanas y pizza, mirando a la gente pasar.","Rabbit Hole Sibiu","The Rabbit Hole, Sibiu",{}),
 ("cena","Benjamin Steakhouse",["gastro"],"Carnes a dos minutos de la plaza Mayor, en una calle tranquila del casco antiguo.","Benjamin Steakhouse Sibiu","Benjamin Steakhouse, Sibiu",{}),
 ("cena","La Turn",["gastro"],"Restaurante en la plaza Mayor, número 1, junto a la torre del Consejo.","La Turn Sibiu","La Turn, Sibiu",{}),
 ("copas","Nod (Piața Mică)",["fiesta"],"Café de la plaza Pequeña que por la noche se convierte en bar.","Nod Piata Mica Sibiu","Nod, Sibiu",{}),
]
C["cluj"] += [
 ("desayuno","Olivo Coffee Culture",["gastro"],"Café de especialidad en una antigua sala con bóveda del centro.","Olivo Cluj","Olivo, Cluj-Napoca",{}),
 ("desayuno","Meron (Cluj)",["gastro"],"Café de especialidad, de los mejor valorados para desayunar.","Meron Cluj","Meron, Cluj-Napoca",{}),
 ("comida","Roots Urban Tastery",["gastro"],"Café y cocina de temporada, el primer nombre que sale cuando se habla de café en Cluj.","Roots Urban Tastery Cluj","Roots, Cluj-Napoca",{}),
 ("cena","Da Pino (Cluj)",["gastro"],"Italiano del centro, de los restaurantes mejor valorados de la ciudad.","Da Pino Cluj","Da Pino, Cluj-Napoca",{}),
 ("copas","Insomnia (Cluj)",["fiesta"],"Bar que empezó como galería de fotos; de los clásicos de la noche de Cluj.","Insomnia Cluj","Insomnia, Cluj-Napoca",{}),
 ("copas","Booha Bar",["fiesta"],"Bar recomendado por la gente de Cluj para salir.","Booha Bar Cluj","Booha, Cluj-Napoca",{}),
]

CENTER = {"brasov": (45.6427, 25.5887), "sibiu": (45.7983, 24.1517), "cluj": (46.7704, 23.5895)}
TITLE = "Brașov, Sibiu y Cluj-Napoca"
PATCHES = []
EXTRA_JS = r'''Object.assign(KEYCC,{brasov:"RO",sibiu:"RO",cluj:"RO"});
Object.assign(FARES,{brasov:"bus RATBV; a Bran, bus",sibiu:"el centro se hace andando; bus Tursib",cluj:"bus y trolebús CTP"});
Object.assign(CURR,{brasov:{sym:"lei",rate:5,step:5,mult:.6},sibiu:{sym:"lei",rate:5,step:5,mult:.6},cluj:{sym:"lei",rate:5,step:5,mult:.6}});
Object.assign(ALIAS,{brasov:"brasov","brasov rumania":"brasov",kronstadt:"brasov",sibiu:"sibiu",hermannstadt:"sibiu",cluj:"cluj","cluj napoca":"cluj",kolozsvar:"cluj"});
Object.assign(AUXQ,{brasov:"Brașov",sibiu:"Sibiu",cluj:"Cluj-Napoca"});
if(!DESTINOS.some(d=>d.n==="Brașov"))DESTINOS.push({n:"Brașov",c:"Rumanía",fl:"🇷🇴",key:"brasov"});
if(!DESTINOS.some(d=>d.n==="Sibiu"))DESTINOS.push({n:"Sibiu",c:"Rumanía",fl:"🇷🇴",key:"sibiu"});
if(!DESTINOS.some(d=>d.n==="Cluj-Napoca"))DESTINOS.push({n:"Cluj-Napoca",c:"Rumanía",fl:"🇷🇴",key:"cluj"});
Object.assign(TRANSIT,{
  brasov:"El casco viejo se hace andando; al Tâmpa, a pie o en teleférico. A Bran y Râșnov, bus o coche.",
  sibiu:"Las dos plazas y la ciudad baja se hacen andando. Al museo ASTRA, bus o taxi.",
  cluj:"El centro se hace andando; a la Cetățuia, subida a pie. A la salina de Turda, bus o coche.",
});
CLOSED.push([/^museo brukenthal$/i,1,"los lunes"]);
HOURS.unshift([/^museo brukenthal$/i,"10:00","18:00","18:00"]);
DURX.push([/excursi[oó]n al castillo de bran/i,360],[/excursi[oó]n a la fortaleza de r[aâ][sș]nov/i,240],[/excursi[oó]n a la salina de turda/i,300]);
Object.assign(INFO_MAS.best,{brasov:["May – Sep","20° – 25°"],sibiu:["May – Sep","20° – 26°"],cluj:["May – Sep","20° – 26°"]});
Object.assign(INFO_MAS.cur,{brasov:"Leu rumano (lei)",sibiu:"Leu rumano (lei)",cluj:"Leu rumano (lei)"});
Object.assign(GUIDE_REV,{brasov:"nov. 2026",sibiu:"nov. 2026",cluj:"nov. 2026"});
'''
