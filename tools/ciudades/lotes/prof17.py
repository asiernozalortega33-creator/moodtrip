# Profundidad 17 (dic. 2026): huecos de mesa en Tokio, Cluj, Tirana, Bakú y Segovia (hoja de ruta, etapa 2).
# Zonas que señaló tests/huecos.js: el santuario Meiji (Tokio); la plaza de la Unión (Cluj); la plaza Skanderbeg y
# Blloku (Tirana); la Torre de la Doncella (Bakú); el Acueducto y la Judería (Segovia).
# Fuentes: Time Out Tokyo y gltjp.com (Eggs 'n Things Harajuku, desde 2010 junto al cruce de Jingumae, abre a las 8;
# bills de Tokyu Plaza Omotesando Harajuku).
# Foursquare, In Your Pocket y Wanderlog (Cluj: eggcetera en Strada Napoca 13; /Form Cafe en Piața Unirii 25; Panemar
# en Strada Horea 34; Bujolé en Piața Unirii 15; ZAMA en Strada Napoca 16, mejor reservar).
# Culture Trip y Spotted by Locals (abr. 2025) (Tirana: Delano Lounge frente a la plaza Skanderbeg; Çoko Bistro Bar en
# Blloku; SALT en Blloku; Shije Fshati junto a la plaza; Radio Bar).
# Lonely Planet y Culture Trip (Bakú: Terrace 145 con vistas a la Torre de la Doncella; Sahil en un caravasar del
# siglo XII a dos minutos de la torre; Çay Bağı 145).
# Directo al Paladar, Viajeros Callejeros y La Maleta Inquieta (Segovia: Limón y Menta, ponche segoviano; Real Ingenio
# Chico junto al Acueducto; El Fogón Sefardí, abre todos los días hasta las 24:00; Bar Socorro en la judería;
# José María junto a la Plaza Mayor). Ojo: La Maleta Inquieta (2026) avisa de restaurantes de Segovia que siguen
# recomendados y están cerrados; la revisión de cierres (tools/revision/cierres.js) los vigila.
C = {}
C["tokio"] = [
 ("desayuno","Eggs 'n Things Harajuku",["gastro"],"Las tortitas hawaianas que empezaron la fiebre de las tortitas en Japón, junto al cruce de Jingumae; abre a las 8.","Eggs n Things Harajuku","Eggs 'n Things, 4-30-2 Jingumae, Shibuya, Tokyo",{}),
 ("desayuno","bills (Omotesando)",["gastro"],"El desayuno de Bill Granger, en pleno Harajuku.","bills Omotesando Tokyo","bills, Tokyu Plaza Omotesando Harajuku, Tokyo",{}),
]
C["cluj"] = [
 ("desayuno","eggcetera",["gastro"],"Desayunos a dos pasos de la plaza de la Unión.","eggcetera Cluj","Strada Napoca 13, Cluj-Napoca",{}),
 ("desayuno","/Form Cafe",["gastro","relax"],"Café acogedor en la plaza de la Unión.","Form Cafe Cluj","Piața Unirii 25, Cluj-Napoca",{}),
 ("desayuno","Panemar",["gastro"],"Panadería artesana en Strada Horea.","Panemar Cluj","Strada Horea 34, Cluj-Napoca",{}),
 ("comida","Bujolé",["gastro"],"Cocina francesa en la plaza de la Unión.","Bujole Cluj","Piața Unirii 15, Cluj-Napoca",{}),
 ("cena","ZAMA",["gastro"],"Cocina rumana asequible a dos minutos de la plaza; mejor reservar.","Zama Cluj","Strada Napoca 16, Cluj-Napoca",{}),
]
C["tirana"] = [
 ("desayuno","Delano Lounge",["gastro"],"Frente a la plaza Skanderbeg: moderno, para desayunar o hacer un brunch.","Delano Lounge Tirana","Delano, Tirana",{}),
 ("desayuno","Çoko Bistro Bar",["gastro"],"En pleno Blloku, con muchos desayunos.","Coko Bistro Bar Tirana","Çoko, Tirana",{}),
 ("cena","SALT (Tirana)",["gastro","romantico"],"Cocina de aire italiano en Blloku, para cenar o tomar algo.","SALT Tirana","SALT, Tirana",{}),
 ("comida","Shije Fshati",["gastro"],"Cocina albanesa a un paso de la plaza Skanderbeg.","Shije Fshati Tirana","Shije Fshati, Tirana",{}),
 ("copas","Radio Bar (Tirana)",["fiesta"],"Bar de Blloku, en una calle tranquila.","Radio Bar Tirana","Radio Bar, Tirana",{}),
]
C["baku"] = [
 ("cena","Terrace 145",["gastro","romantico"],"Terraza acristalada en un tercer piso con la Torre de la Doncella enfrente: cocina azerí y europea.","Terrace 145 Baku","Terrace 145, Baku",{}),
 ("cena","Sahil (Ciudad Vieja)",["gastro","cultural"],"En un caravasar restaurado del siglo XII, bajo bóvedas de piedra, a dos minutos de la torre.","Sahil restaurant Old City Baku","Sahil, İçərişəhər, Bakı",{}),
 ("comida","Çay Bağı 145",["gastro","relax"],"Casa de té con el cuarto piso mirando a la Torre de la Doncella.","Cay Bagi 145 Baku","Çay Bağı 145, Bakı",{}),
]
C["segovia"] = [
 ("desayuno","Limón y Menta",["gastro"],"Cafetería con uno de los mejores ponches segovianos.","Limon y Menta Segovia","Limón y Menta, Segovia",{}),
 ("comida","Real Ingenio Chico",["gastro","foto"],"Junto al Acueducto, con una de las terrazas con más vistas: cocina segoviana y cochinillo en horno de leña.","Real Ingenio Chico Segovia","Real Ingenio Chico, Segovia",{}),
 ("cena","El Fogón Sefardí",["gastro","cultural"],"Cocina sefardí en un palacio mudéjar de la judería; abre todos los días hasta las 24:00.","El Fogon Sefardi Segovia","El Fogón Sefardí, Segovia",{}),
 ("comida","Bar Socorro",["gastro","relax"],"Terraza en plena judería, junto al Alcázar y cerca de la Plaza Mayor.","Bar Socorro Segovia","Bar Socorro, Segovia",{}),
 ("cena","José María (Segovia)",["gastro"],"De los clásicos del cochinillo, a pocos metros de la Plaza Mayor.","Restaurante Jose Maria Segovia","Restaurante José María, Segovia",{}),
]
ADD = ["tokio", "cluj", "tirana", "baku", "segovia"]
CENTER = {"tokio": (35.6812, 139.7671), "cluj": (46.7712, 23.6236), "tirana": (41.3275, 19.8187), "baku": (40.3661, 49.8372), "segovia": (40.9481, -4.1184)}
TITLE = "huecos de mesa en Tokio, Cluj, Tirana, Bakú y Segovia"
PATCHES = []
EXTRA_JS = r''''''
