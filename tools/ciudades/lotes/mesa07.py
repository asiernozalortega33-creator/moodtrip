# Mesa y noche 07 (dic. 2026): Bari, Lecce y Cagliari.
# Fuentes: Lonely Planet «Guide to Bari», Decanter, Gambero Rosso International «Where to eat in Bari vecchia»,
# Do Eat Better (Bari); Do Eat Better «Pasticciotto leccese», Gambero Rosso, Wanderlog, TripBase (Lecce);
# Do Eat Better «Marina quarter», TableJourney, In Your Pocket, Culture Trip, Arrival Guides (Cagliari).
C = {}
C["bari"] = [
 ("desayuno","Panificio Fiore",["gastro"],"Horno de leña de 1912 cuya focaccia barese ganó el premio a la mejor de Italia en 2019.","Panificio Fiore Bari focaccia","Panificio Fiore, Bari",{}),
 ("desayuno","El Focacciaro",["gastro"],"Focaccia fina y crujiente con tomate, de las favoritas de la gente de Bari.","El Focacciaro Bari","El Focacciaro, Bari",{}),
 ("comida","Strada delle Orecchiette (Arco Basso)",["gastro","foto","cultural"],"La calle de Bari Vecchia donde las señoras hacen orecchiette a mano en la puerta de casa; se compran a peso o se comen allí mismo por pocos euros.","Arco Basso orecchiette Bari","Via dell'Arco Basso, Bari",{}),
 ("cena","Osteria Le Arpie",["gastro"],"Osteria familiar y acogedora en Bari Vecchia: orecchiette con cime di rapa y cocina pugliesa.","Osteria Le Arpie Bari","Le Arpie, Bari",{}),
 ("comida","Mastrociccio",["gastro"],"Comida callejera pugliesa en el centro (panzerotti, bombette).","Mastrociccio Bari","Mastrociccio, Bari",{}),
]
C["lecce"] = [
 ("desayuno","Caffè Alvino",["gastro"],"En la plaza Sant'Oronzo: el pasticciotto (pastelito de crema) de referencia, caliente y de pie en la barra con un café, entre las 8 y las 10:30.","Caffe Alvino Lecce","Caffè Alvino, Lecce",{}),
 ("desayuno","Pasticceria Natale",["gastro"],"Pasticciotti y helado de pistacho; ve antes de las 9 para evitar colas.","Pasticceria Natale Lecce","Pasticceria Natale, Lecce",{}),
]
C["cagliari"] = [
 ("cena","Trattoria Lillicu",["gastro"],"La trattoria más conocida de la Marina: el camarero te canta el pescado del día. Reserva, en verano con días de antelación.","Trattoria Lillicu Cagliari","Lillicu, Via Sardegna, Cagliari",{}),
 ("comida","Trattoria da Serafino",["gastro"],"Trattoria amable de la Marina: culurgiones y espaguetis con erizo de mar.","Trattoria da Serafino Cagliari","Da Serafino, Cagliari",{}),
 ("cena","Sa Schironada",["gastro"],"Abre todos los días y hasta tarde, cuando las trattorias pequeñas ya han cerrado cocina.","Sa Schironada Cagliari","Sa Schironada, Cagliari",{}),
 ("cena","Antica Cagliari",["gastro","romantico"],"De los mejores restaurantes de la Marina, en la Via Sardegna; reserva.","Antica Cagliari","Antica Cagliari, Via Sardegna, Cagliari",{}),
 ("desayuno","Caffè Svizzero",["gastro"],"Café histórico de mesas de mármol y techos altos junto a la Marina, con buena bollería.","Caffe Svizzero Cagliari","Caffè Svizzero, Cagliari",{}),
 ("desayuno","Rafè",["gastro"],"En la Via Sardegna, de los favoritos de la gente de aquí del desayuno al aperitivo.","Rafe Cagliari","Rafè, Cagliari",{}),
 ("copas","Locanda Caddeau",["fiesta","gastro"],"Aperitivo con spritz en tarro y mucho picoteo, junto a la Marina.","Locanda Caddeau Cagliari","Caddeau, Cagliari",{}),
 ("copas","Libarium Nostrum",["romantico","foto"],"Bar en lo alto de la muralla del Castello, para el aperitivo con vistas.","Libarium Nostrum Cagliari","Libarium Nostrum, Cagliari",{}),
]
ADD = ["bari", "lecce", "cagliari"]
CENTER = {"bari": (41.1171, 16.8719), "lecce": (40.3529, 18.1743), "cagliari": (39.2238, 9.1217)}
TITLE = "mesa y noche en Bari, Lecce y Cagliari"
PATCHES = []
EXTRA_JS = r'''BOOK.push([/^trattoria lillicu$/i,"días antes en verano","imprescindible reservar"]);'''
