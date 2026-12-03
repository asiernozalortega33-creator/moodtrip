# Profundidad 14 (dic. 2026): huecos de mesa en Tiflis, Toulouse, Berna, Zadar y Hvar (hoja de ruta, etapa 2).
# Zonas que señaló tests/huecos.js: Abanotubani y la ciudad vieja (Tiflis); los Agustinos y el Capitolio (Toulouse);
# la catedral (Berna); el Órgano del Mar y el casco antiguo (Zadar); la plaza de San Esteban (Hvar).
# Fuentes: Wander-Lush, Advantour y Lonely Planet (Tiflis: Shavi Lomi en un antiguo molino; Organique Josper Bar;
# Café Daphna; Caravanserai Bakery en un sótano abovedado).
# toulouse-tourisme.com y tourisme-occitanie.com (Toulouse: café-boutique del museo de los Agustinos en la antigua
# oficina de correos frente a la plaza Esquirol; Grand Café Le Florida, en la plaza del Capitolio desde 1874, de 7:30 a
# 2:00; Café Den en la rue du Rempart-Saint-Étienne, de 8 a 19 de lunes a sábado).
# Fodor's, Lonely Planet, Falstaff y bern.com (Berna: Moment en Gerechtigkeitsgasse 56; Altes Tramdepot, de 11 a 23
# todos los días; Klötzlikeller; Einstein Café).
# Visit Croatia y Will Fly for Food (Zadar: Pet Bunara junto a las murallas, cerrado los martes; Bruschetta).
# Gault&Millau 2026, Time Out, Fodor's e In Your Pocket (may. 2025) (Hvar: Kavana Pjaca; Café Splendid; KOGO en la
# Pjaca; Passarola; Konoba Menego, sin reserva).
C = {}
C["tiflis"] = [
 ("cena","Shavi Lomi",["gastro","cultural"],"Cocina georgiana puesta al día, de las primeras de Tiflis.","Shavi Lomi Tbilisi","Shavi Lomi, Tbilisi",{}),
 ("cena","Organique Josper Bar",["gastro"],"En la ciudad vieja: carne a la brasa y trucha de Svanetia.","Organique Josper Bar Tbilisi","Organique Josper Bar, Tbilisi",{}),
 ("comida","Café Daphna",["gastro"],"Para comer sin complicarse en el Tiflis viejo.","Cafe Daphna Tbilisi","Daphna, Tbilisi",{}),
 ("desayuno","Caravanserai Bakery",["gastro","cultural"],"Jachapuri recién hecho en un sótano abovedado bajo la ciudad vieja.","Caravanserai Bakery Tbilisi","Caravanserai, Tbilisi",{}),
]
C["toulouse"] = [
 ("desayuno","Café-boutique del museo de los Agustinos",["gastro","cultural"],"En la antigua oficina de correos, con grandes ventanales a la plaza Esquirol.","Cafe musee des Augustins Toulouse","Musée des Augustins, Toulouse",{}),
 ("desayuno","Grand Café Le Florida",["gastro","cultural"],"Brasserie histórica de la plaza del Capitolio, desde 1874; abre de 7:30 a 2:00.","Le Florida Capitole Toulouse","Le Florida, Place du Capitole, Toulouse",{}),
 ("desayuno","Café Den (Toulouse)",["gastro"],"Café del centro, de lunes a sábado de 8 a 19.","Cafe Den Toulouse","Café Den, Rue du Rempart-Saint-Étienne, Toulouse",{}),
]
C["berna"] = [
 ("cena","Moment (Berna)",["gastro","romantico"],"De lo más elegante del casco antiguo, a dos pasos de la catedral.","Moment restaurant Bern","Gerechtigkeitsgasse 56, Bern",{}),
 ("comida","Altes Tramdepot",["gastro","relax"],"Cervecería con jardín sobre el casco antiguo, junto al foso de los osos; cocina de 11 a 23 todo el año.","Altes Tramdepot Bern","Altes Tramdepot, Bern",{}),
 ("cena","Klötzlikeller",["gastro","cultural"],"Bodega con cocina suiza de siempre: estofado bernés, hígado de ternera y rösti.","Klotzlikeller Bern","Klötzlikeller, Bern",{}),
 ("desayuno","Einstein Café & bel étage",["gastro"],"Café de dos plantas para desayunar o tomar café y tarta.","Einstein Cafe Bern","Einstein Kaffee, Bern",{}),
]
C["zadar"] = [
 ("cena","Pet Bunara",["gastro"],"Cocina dálmata junto a las murallas, al sur del casco antiguo; cierra los martes.","Pet Bunara Zadar","Pet Bunara, Zadar",{}),
 ("comida","Bruschetta (Zadar)",["gastro"],"Italiano muy concurrido del casco antiguo.","Bruschetta Zadar","Bruschetta, Zadar",{}),
]
C["hvar"] = [
 ("desayuno","Kavana Pjaca",["gastro","relax"],"En la plaza de San Esteban: huevos, tostadas y sándwiches, caro pero con la plaza y el puerto delante.","Kavana Pjaca Hvar","Kavana Pjaca, Hvar",{}),
 ("desayuno","Café Splendid",["gastro","relax"],"Café en la plaza, para ver el ambiente del pueblo.","Cafe Splendid Hvar","Splendid, Hvar",{}),
 ("cena","KOGO",["gastro"],"Pizza y pasta bien hechas en la plaza mayor.","Kogo Hvar","Kogo, Hvar",{}),
 ("cena","Passarola",["gastro","romantico"],"En un patio junto a la plaza mayor, con producto local.","Passarola Hvar","Passarola, Hvar",{}),
 ("cena","Konoba Menego",["gastro","cultural"],"Konoba dálmata clásica en las callejuelas de piedra; sin reservas y con cola.","Konoba Menego Hvar","Menego, Hvar",{}),
]
ADD = ["tiflis", "toulouse", "berna", "zadar", "hvar"]
CENTER = {"tiflis": (41.6938, 44.8015), "toulouse": (43.6045, 1.4440), "berna": (46.9480, 7.4474), "zadar": (44.1150, 15.2250), "hvar": (43.1729, 16.4413)}
TITLE = "huecos de mesa en Tiflis, Toulouse, Berna, Zadar y Hvar"
PATCHES = []
EXTRA_JS = r''''''
