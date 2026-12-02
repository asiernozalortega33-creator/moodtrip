# Notas del agente que hace las guías a mano

Una línea por ciudad: sitios quitados y por qué, datos que no se pudieron confirmar y dudas.
El proceso está en [`tools/ciudades/README.md`](../tools/ciudades/README.md); la lista, en [`CIUDADES-EUROPA.md`](CIUDADES-EUROPA.md).

**Altitudes (desde el lote 08):** Open-Meteo devolvió «Daily API request limit exceeded» (el cupo diario lo gastan
también las pruebas, que piden el tiempo de muchas ciudades). Las altitudes de estos lotes se han sacado de
OpenTopoData (EU-DEM 25 m; si no hay dato, mapzen), gratis y sin clave, y el bloque ELEV-DATA se ha regenerado con el
mismo código que `elev.js`. Solo cuenta la diferencia con la mediana de cada ciudad, así que el modelo de terreno
distinto no cambia nada para las demás. Si se quiere rehacer con Open-Meteo: `node tools/ciudades/elev.js loteNN`.

## Lote 08 (Oslo y Varsovia)

- **Oslo** («oslo», 31 sitios): fuera el Museo de los Barcos Vikingos (cerrado hasta 2027) y Vippa (no se pudo
  confirmar que siga abierto). Cierres «parciales» metidos como cierre fijo para no mandar a nadie a un sitio cerrado:
  Astrup Fearnley (lunes; en julio-agosto abre), Museo del Pueblo Noruego (lunes solo de octubre a abril), Centro Nobel
  (lunes solo de septiembre a diciembre), Mathallen (lunes; en verano a veces abre). Sin confirmar: horario del castillo
  de Akershus en invierno (fuentes de 2024: solo fines de semana) → «confirma en su web». Kon-Tiki: horario solo de
  fuentes secundarias. Coordenadas corregidas a mano (Nominatim): Fuglen, Museo Nacional, Mathallen, Maaemo, Himkok,
  Engebret, Blå, Tim Wendelboe, KOK y MUNCH (Photon daba un punto genérico o una heladería al lado).
- **Varsovia** («varsovia», 27 sitios): fuera el Museo Chopin (cerrado por obras todo 2026; reabre en 2027) y Woda
  Ognista (no está en OpenStreetMap y una fuente la da por cerrada). Los conciertos de Chopin en Łazienki no van como
  sitio: en 2026 la temporada empezó en julio y no en mayo, por obras en el monumento. Sin confirmar: qué lunes cierra el
  Centro Copérnico («algunos lunes»: confirma en su web). Wilanów cierra del 21-12-2026 al 31-01-2027: va en la
  descripción, no en `SEASON` (no es un mes entero). Pijalnia Wedel: Photon daba otra tienda; corregida a Szpitalna 8.

## Lote 09 (Zagreb y Hvar)

- **Zagreb** («zagreb», 26 sitios): fuera el Museo Mimara (la oficina de turismo lo da como cerrado por obras), la
  galería Klovićevi dvori (estado dudoso), el mirador Zagreb 360 (sin horario de 2026 ni punto en OpenStreetMap) y el
  club Johann Franck (no está en OpenStreetMap). El Museo de Arte Naíf va sin día de cierre: las fuentes no coinciden
  («confírmalo en su web»). KSET: fiestas sobre todo los sábados (dos fuentes), el resto de noches conciertos. El
  Adviento va en `SEASON` solo en diciembre (empieza el 28-11 y acaba el 7-01: mejor quedarse corto).
- **Hvar** («hvar», 16 sitios; la clave `hvar` apuntaba a Split y ahora tiene guía propia): guía corta a propósito,
  porque fuera de temporada casi todo cierra (Total Croatia News) y no hay fuentes fiables de cada local. Fuera: el
  Arsenal y el monasterio franciscano (la oficina de turismo los da «cerrados a las visitas»), Fig y Mizarola (dos locales
  con el mismo nombre en OSM; temporada sin confirmar). Temporadas aproximadas: Pakleni y Cueva Azul (mayo-octubre,
  según guías; sin calendario oficial). Gariful y Giaxa: sin temporada confirmada → «en invierno, confirma». Carpe Diem
  Beach va como «copas» (after-beach de 16:00 a 24:00 en 2026), no como discoteca.

## Lote 10 (Córdoba y Toledo)

- **Córdoba** («cordoba», 23 sitios): fuera los baños Hammam Al Ándalus (no se pudo localizar en OpenStreetMap) y El
  Choco (sin confirmar su estrella de 2026). Sin horario diario oficial de la Mezquita para 2026 (la web solo da el del
  día): solo va lo comprobado (gratis de 8:30 a 9:30 de lunes a sábado; domingo por la mañana, de 8:30 a 11:30). El
  Alcázar reabrió en junio de 2026 con obras: «solo se ve la parte abierta». Bodega Guzmán: las fuentes no coinciden en
  el día de cierre (jueves o lunes) → sin `CLOSED`. Palacio de Viana: cierra los lunes «salvo aperturas especiales».
- **Toledo** («toledo», 20 sitios): sin discoteca ni copas (no se encontró ninguna con fuente fiable). Catedral: los
  domingos por la mañana no hay visita turística (dos fuentes; el horario oficial de 2026 no aparece).
- **Limitación del motor (no se ha tocado):** `HOURS` no distingue días de la semana. Sinagoga del Tránsito, Museo del
  Greco y Universidad de Salamanca cierran antes los domingos (15:00 / 14:00), y el plan puede poner una visita un
  domingo por la tarde (pasa en Toledo, 14-03-2027: Tránsito a las 15:20). Lo dice la descripción, pero el motor no lo
  evita. Igual con la Catedral Primada el domingo por la mañana.

## Lote 11 (Santiago de Compostela, Salamanca y Cádiz)

- **Santiago de Compostela** («santiagodecompostela», 21 sitios; la clave larga para no confundirla con Santiago de
  Chile): sin las cubiertas de la catedral (una fuente dice que estaban suspendidas por obras, sin fecha). Mercado de
  Abastos cerrado los domingos: lo dan dos guías de 2026, no la web oficial. Pórtico de la Gloria con las coordenadas
  de la catedral (OSM no lo tiene aparte).
- **Salamanca** («salamanca», 19 sitios): fuera Camelot y Cum Laude (una opinión dice que Cum Laude es ahora un
  restaurante; sin horarios de 2026). Horarios de 2025 (folleto municipal de octubre de 2025: Universidad, Casa Lis,
  Scala Coeli); el folleto oficial no se pudo descargar (DNS). El «Mercado Central de Salamanca» hereda la regla general
  de `CLOSED` /mercado central/ (domingo): no comprobado para Salamanca.
- **Cádiz** («cadiz», 21 sitios): fuera Código de Barra (no se pudo situar: Nominatim devuelve su antiguo local,
  Contraseña) y sin discoteca. Museo de Cádiz cerrado los lunes: deducido del horario de una guía (martes a domingo),
  como los demás museos de la Junta. Teatro Romano: la Junta lo da abierto de lunes a sábado (una noticia antigua habla
  de cerrar el primer lunes del mes: no se ha puesto).
- **Limitación del motor:** `SEASON` va por meses. La Fiesta de los Patios (4-17 de mayo) o el Carnaval de Cádiz (4-14
  de febrero de 2027) pueden salir en un viaje de finales de mes, cuando ya han acabado; la descripción lleva las fechas.
  Por eso la Fiesta de las Luces de Lyon (4 días) no va como sitio.

## Lote 12 (Brujas y Salzburgo)

- **Brujas** («brujas», 23 sitios): fuera 't Brugs Beertje (una guía lo daba cerrado) y sin discoteca. Museo Groeninge
  sin día de cierre: la web de los museos lo da abierto algunos lunes («confirma el día de cierre»). Barcas por los
  canales: en invierno hay menos salidas (fuente secundaria), va en la descripción y no como temporada. El molino
  Sint-Janshuis, de abril a principios de noviembre (web de Musea Brugge).
- **Salzburgo** («salzburgo», 21 sitios): sin discoteca ni Stein Terrasse (sin datos de 2026). DomQuartier cerrado los
  martes como cierre fijo (en julio, agosto y del 1-12 al 6-01 abre: va en el texto). Juegos de agua de Hellbrunn, de
  abril a principios de noviembre (en 2026, del 28-03 según una reventa; la web oficial no da fechas). Mercado de
  Navidad solo en diciembre (empieza el 19-11). Mozart Geburtshaus «todos los días» sin fuente oficial directa (no se
  encontró), solo en guías.

## Lote 13 (Lyon, Marsella y Burdeos)

- **Lyon** («lyon», 19 sitios): la Fiesta de las Luces (5-8 de diciembre de 2026) no va como sitio (dura 4 días y
  `SEASON` va por meses): se cita en el transporte y la mejor época. Lugdunum (museo) fuera: el día de cierre no está
  claro. Halles Paul Bocuse: las fuentes no coinciden con el lunes (cerrado, abierto o solo ostras) → cierre fijo el
  lunes por prudencia. Museo de las Confluencias: cierra los lunes salvo en vacaciones escolares → cierre fijo el lunes.
- **Marsella** («marsella», 19 sitios): sin discoteca. Le Petit Nice sin número de estrellas (no se confirmó el de la
  guía 2026). Barcos a las calanques: sin temporada confirmada, no van como sitio (sí Sugiton a pie y Cassis). Sugiton:
  reserva en verano (del 27-06 al 30-08 de 2026, más algunos fines de semana) y cierre de macizos por incendio: en el
  texto y en `BOOK`.
- **Burdeos** («burdeos», 18 sitios): sin discoteca (I.Boat sin datos). Museo de Aquitania cerrado los lunes: deducido
  del horario de una guía (martes a domingo). Miroir d'eau: sin horario ni temporada de invierno confirmados.

## Lote 14 (Bolonia, Verona y Palermo)

- **Bolonia** («bolonia», 19 sitios): la torre Asinelli cerrada a la subida desde octubre de 2023 (se habla de 2028): va
  como monumento «desde fuera», y como mirador la torre del Reloj. La terraza de San Petronio, cerrada para siempre
  (web de la basílica). Fuera Tamburini (no aparece en OSM) y Osteria del Sole (cierra hacia las 21:00 y no sirve
  comida: el motor la pondría de noche). Archiginnasio: las fuentes no coinciden con los horarios (9-19 o 10-18).
- **Verona** («verona», 14 sitios): la ópera de la Arena iba como sitio aparte con temporada, pero el motor la ponía
  por la mañana (las funciones son de noche): se ha quitado y va en la descripción de la Arena. Sin copas ni discoteca.
- **Palermo** («palermo», 18 sitios): Catacumbas de los Capuchinos: el Ministerio de Cultura las da «cerradas» todos
  los días (agosto de 2026) y el Ayuntamiento, abiertas de 9:00 a 12:30 y de 15:00 a 17:30 → «confírmalo antes de ir».
  Capilla Palatina el domingo: solo mañana y con hueco por la misa (las fuentes no coinciden en las horas).
- **Limitación del motor:** no hay forma de decir «esto es de noche» para un sitio (una ópera, un concierto): los
  `sight` van de día.

## Lote 15 (La Valeta)

- **La Valeta** («lavaleta», 24 sitios; «Malta» también lleva aquí): Malta entra en `LOCALES` (euro, enchufe
  británico). Fuera Under Grain (OSM lo da como bar; su estrella Michelin de 2026 no se confirmó). Horarios de Heritage
  Malta (Palacio del Gran Maestre, San Telmo, Hipogeo) sin confirmar: la web remite a una página que no se pudo leer;
  solo va el horario de la Concatedral (web oficial: de lunes a sábado de 9:00 a 16:45; domingos y festivos cerrada).
  Cañón de la Batería de Saludo: a las 12:00 y 16:00 (Guide Me Malta); si dispara también en domingo, las fuentes no
  coinciden. Comino: barcos sobre todo de mayo a octubre y pase gratuito con hora obligatorio desde 2025. Baja Barrakka:
  OSM no tiene el jardín por nombre; la coordenada es la del quiosco que hay dentro. «Murallas de Marsamxett» cambiado
  por el Jardín de Hastings (no se encontró el bastión de San Miguel en OSM).

## Lote 16 (Zúrich, Ginebra y Lucerna)

- **Zúrich** («zurich», 17 sitios): Kunsthaus cerrado los lunes (zuerich.com; una ficha de ADAC lo da abierto). Hive:
  las fuentes dan jueves, viernes y domingo (o de jueves a domingo) → jueves a domingo «según la agenda». Fraumünster:
  sin horario confirmado. Sin Kaufleuten ni la Barfussbar (sin datos).
- **Ginebra** («ginebra», 15 sitios; sin desayuno ni discoteca): Jet d'Eau se apaga con bise, heladas o mantenimiento
  (sin horario de invierno confirmado). Patek Philippe: lunes cerrado en todas las fuentes; el domingo, según la fuente.
  Palacio de las Naciones: 22 CHF y fechas que salen el día 20 del mes anterior (web de la ONU). «Suiza» en
  `INFO_MAS.country` pasa a decir «alemán, francés o italiano según la zona» (antes decía «alemán en Interlaken»).
- **Lucerna** («lucerna», 13 sitios): murallas de Musegg del 1 de abril al 1 de noviembre (Luzern Tourismus); Pilatus:
  cremallera del 11-05 al 29-11 de 2026 y teleférico de Kriens con parada por mantenimiento del 19-10 al 27-11 (va en el
  texto). Galliker: sin días de descanso confirmados.

## Lote 17 (Hamburgo y Colonia)

- **Hamburgo** («hamburgo», 20 sitios): mercado del pescado solo los domingos (de 5:00 a 9:30; en invierno desde las
  7:00): va como cierre de lunes a sábado. Miniatur Wunderland abre a una hora distinta cada día (7:00-9:00): sin
  `HOURS`. Fuera la Oberhafenkantine y el Golden Pudel (no aparecen en OSM). Uebel & Gefährlich sin noches confirmadas
  (el motor usa su regla por defecto, jueves a sábado, y la ficha dice «mira la agenda»).
- **Colonia** («colonia», 17 sitios): Wallraf-Richartz y Museo del Chocolate sin día de cierre confirmado («confirma»).
  Römisch-Germanisches Museum fuera (está en una sede provisional). Mercados de Navidad solo en diciembre (del 16-11
  al 23-12 en 2026). Bootshaus viernes y sábados (una guía; la web de turismo dice «según el programa»).

## Lote 18 (Tallin, Riga y Vilna)

- Estonia, Letonia y Lituania entran en `LOCALES` (UTC+2 con horario de verano; euro).
- **Tallin** («tallin», 16 sitios): KUMU y Kadriorg cerrados los lunes según una guía sin fecha; el puerto de los
  Hidroaviones, los lunes de octubre a abril (cierre fijo por prudencia). Torre de San Olaf del 1-04 al 31-10 (Visit
  Estonia); una reseña de mayo de 2026 habla de obras dentro de la iglesia.
- **Riga** («riga», 15 sitios): Museo Nacional de Arte sin día de cierre confirmado (solo la sede de la Bolsa dice lunes).
  Mercado Central, todos los días de 7:00 a 18:00 (web oficial; el primer lunes del mes los pabellones cierran a las
  15:00). Sin copas ni discoteca (Black Balsam bar no aparece en OSM).
- **Vilna** («vilna», 14 sitios): la torre de Gediminas y su funicular tuvieron paradas largas (el funicular se averió
  en 2025): «sube a pie y confirma». Museo de las Ocupaciones: lunes y martes cerrado (lithuania.travel). Trakai: el
  horario de invierno es ambiguo → «confírmalo». Etno Dvaras tiene varios locales: el elegido es el de Aušros Vartų 9.

## Lote 19 (Helsinki y Bergen)

- Finlandia entra en `LOCALES` (UTC+2 con horario de verano).
- **Helsinki** («helsinki», 17 sitios): Ateneum cerrado los lunes; Kiasma y la Iglesia de la Roca sin horario fijo
  confirmado («confírmalo»). Ferry de Suomenlinna con billete HSL todo el año (sin horario comprobado). Löyly: turnos
  con reserva, sin horario fijo (las hojas de la ciudad no coinciden). Sin copas ni discoteca.
- **Bergen** («bergen», 15 sitios): horarios de las hojas de Visit Bergen de 2026 (Fløibanen de 7:30 —fines de semana
  8:00— a 24:00; mercado de pescado de 9:00 a 21:30; KODE cerrado los lunes, con algún edificio cerrado temporalmente).
  Fantoft sin horario confirmado. El funicular y el mirador van con las coordenadas de arriba (estación y mirador de
  Fløyen), no de la estación baja.

## Lote 20 (Liubliana, Bratislava y Gdansk)

- Eslovenia y Eslovaquia entran en `LOCALES`.
- **Liubliana** («liubliana», 14 sitios): horario del funicular del castillo distinto según la fuente → «cambia según la
  estación». Mercado Central cerrado los domingos (varias guías). Galería Nacional sin día de cierre confirmado. Fuera
  Odprta kuhna (el mercado de comida de los viernes es de temporada y no se confirmó). Metelkova: OSM no la encuentra
  como «Metelkova mesto»; la coordenada es la del centro cultural «Metelkova».
- **Bratislava** («bratislava», 10 sitios): el museo del castillo cierra los martes según el Museo Nacional Eslovaco y
  los lunes según otra fuente → cierre fijo lunes y martes por prudencia. UFO sin horario confirmado. El castillo no
  aparece por nombre en OSM: la coordenada es la del Museo de Historia, que está dentro. Sin cena ni copas con fuente.
- **Gdansk** («gdansk», 11 sitios): Centro Europeo de la Solidaridad, martes cerrado de octubre a abril (web oficial;
  cierre fijo los martes). Torre de Santa María sin temporada confirmada («confirma si está abierta»).

## Lote 21 (Mykonos y Chania)

- **Mykonos** («mykonos», 12 sitios): guía corta a propósito: de noviembre a abril cierran muchos bares, restaurantes y
  hoteles (va en el transporte y la mejor época). Delos de abril a noviembre (web oficial; el cierre de los lunes solo lo
  dice una fuente: no se ha puesto). Cavo Paradiso de junio a septiembre (aprox., dos guías). Kiki's Tavern sin
  temporada confirmada → «en invierno, confirma». Fuera Scorpios (fechas contradictorias).
- **Chania** («chania», 11 sitios): fuera el Mercado Municipal (OSM lo da «en obras»). Museo Arqueológico cerrado los
  martes (dos guías; una ficha lo da abierto). Samaria de mayo a octubre (en 2026 abrió el 19-05 y cierra el 1-11);
  Balos de principios de mayo a finales de octubre (una guía); Elafonisi sin temporada (la playa se visita todo el año;
  el bus de KTEL es «de temporada» según una fuente).

## Lote 22 (Funchal y Lagos)

- **Funchal** («funchal», 17 sitios; «Madeira» también lleva aquí): Mercado dos Lavradores cerrado domingos y festivos
  (una guía; horario de lunes a viernes 7-20 y sábado 7-14). Carreiros do Monte: el domingo, una fuente dice cerrado y
  otra «de 9 a 13» → cierre fijo el domingo. Monte Palace sin horario confirmado. Teleférico, todos los días de 9:00 a
  17:45 (visit.funchal.pt); su coordenada es la de la estación de abajo (taquilla), no la del cable. Levadas oficiales:
  reserva obligatoria con hora desde el 1-01-2026 (SIMplifica); la tasa de 25 Fontes (4,50 €) es de una sola fuente y
  no se ha puesto.
- **Lagos** («lagos», 11 sitios): Iglesia de Santo António y museo, de martes a sábado (dos fuentes, una de 2020).
  Benagil: normas de agosto de 2024 (prohibido desembarcar y llegar nadando). Barcas a Ponta da Piedade sin temporada
  confirmada («con mar en calma»).

## Lote 23 (Santa Cruz de Tenerife, Las Palmas de Gran Canaria e Ibiza)

- Canarias entra en `LOCALES` como «IC» (copia de ES con `tz:0`: va una hora por detrás de la Península). Límite del motor
  anotado: `motor.js` usa `cc==="ES"` para la hora de atardecer por defecto (19:30) si no hay dato de sol; con «IC» cae
  en 19:00. También se añaden a `INFO_MAS.country` «España (Canarias)», «España (Baleares)» y, de paso, «Portugal
  (Madeira)» y «Portugal (Algarve)» (el panel buscaba el país con el paréntesis y caía en «Inglés en zonas turísticas»).
- **Santa Cruz de Tenerife** («santacruzdetenerife», 18 sitios; «Tenerife» también lleva aquí): MUNA abre todos los días
  (webtenerife; dos horarios distintos en la misma ficha: sin HOURS). TEA cerrado los lunes salvo festivos (web oficial).
  Mercado de África todos los días hasta las 14:00 (dos fuentes, ninguna oficial). Palmetum, todos los días 10-18 (agencias).
  Teide: permiso del pico aparte del teleférico; reservas cada lunes a las 7:00 para 56 días (web del Parque Nacional);
  el precio de 2026 del permiso es de una sola fuente: no se ha puesto. Charcutería La Garriga, de una sola guía.
- **Las Palmas** («laspalmas», 19 sitios; «Gran Canaria» también): Casa de Colón L-S 10-18, D 10-15; Museo Canario L-V
  10-20 y fin de semana 10-14 (boletín del museo). Catedral: domingo por la mañana solo torre (una guía) → «confírmalo».
  Roque Nublo: reserva de 9 a 17 h y sin aparcamiento en la Degollada de la Goleta (RTVC, eldiario.es). CAAM y Castillo
  de la Luz sin horario confirmado. Fuera Taberna El Tres (OSM la ponía lejos de su dirección). La prueba de
  `nombres-duplicados.js` que esperaba que «Las Palmas de Gran Canaria» no resolviera a nada ahora espera «laspalmas».
- **Ibiza** («ibiza», 18 sitios; «Eivissa» también): MACE cerrado los lunes (agenda municipal 2024); Puig des Molins lunes y
  festivos (folleto del MAEF). Clubs con `CLUBN` por meses: Pacha y Hï de abril a octubre (aperturas del 24-26 de abril de
  2026; cierres «a mediados de octubre», sin fecha oficial), Amnesia de mayo a octubre (abrió el 9 de mayo). En invierno
  Pacha solo abre la sala Pachacha y el restaurante los fines de semana (Ibiza Spotlight, oct. 2026) → no se ha metido.
  Fuera el Portal de ses Taules (no está en Nominatim ni Photon) y el mercadillo de Punta Arabí: **límite del motor**, un
  sitio que solo abre un día a la semana (CLOSED de seis días) se coloca igual en un día cerrado y la prueba lo marca.
  Mercat Vell con la coordenada de la plaça de la Constitució, donde está.

## Lote 24 (Segovia, Zaragoza y Alicante)

- **Segovia** («segovia», 14 sitios): horarios de la hoja oficial de Turismo de Segovia de junio de 2026: Alcázar todos
  los días (10:00-19:30 de abril a octubre, 10:00-18:00 de noviembre a marzo); Real Casa de Moneda cerrada lunes y
  martes; Esteban Vicente cerrado los lunes; Vera Cruz cerrada los lunes (en invierno también los martes según una hoja
  más antigua: cierre fijo lunes y martes por prudencia, porque el plan la ponía en martes de marzo). Palacio de La Granja: «cierra los lunes» de una sola guía → «confírmalo»; fuentes
  monumentales de abril a agosto en días sueltos (Time Out, miradormadrid). Sin copas ni desayuno con fuente.
- **Zaragoza** («zaragoza», 14 sitios): Teatro y Foro de Caesaraugusta y Museo Goya cerrados los lunes (fichas de
  zaragoza.es; el Goya reabrió el 9-10-2026). La Seo abre toda la semana (horario de invierno tras el Pilar).
  Mercado Central L-V 9-14 y 17-20 (ficha municipal; el fin de semana, «confirma»). Puente de Piedra aplanado (el modelo
  de terreno lo daba 28 m por debajo, por el río). Sin excursión: Belchite y el Monasterio de Piedra no se comprobaron.
- **Alicante** («alicante», 13 sitios): MARQ cerrado los lunes (anuncio de septiembre de 2026). Mercado Central cerrado
  los domingos: el Ayuntamiento anuncia cada apertura de domingo como extraordinaria. Tabarca: barcos desde Alicante y
  Santa Pola con horarios de temporada (sin temporada fija). Fuera «El Barrio» como zona de copas (OSM no da una
  coordenada buena para la calle Mayor de Alicante).

## Lote 25 (Estrasburgo, Toulouse y Annecy)

- **Estrasburgo** («estrasburgo», 15 sitios): MAMCS y Museo Histórico cerrados los lunes; Artes Decorativas y Arqueología
  (Palais Rohan) los martes (fichas de strasbourg.eu; la web de los museos rechazaba las conexiones). Museo de la Obra
  de Nuestra Señora sin día de cierre confirmado («confirma»). Fuera el Museo Alsaciano (cerrado por obras hasta el
  1-06-2028). Mercado de Navidad 2026: del 27-11 al 24-12 (varias fuentes; temporada por meses nov-dic). Va con
  `kind:"plaza"`: con `"mercado"` el motor le ponía el horario por defecto de los mercados (8:00-14:30) y lo cerraba a
  mediodía (límite del motor: un mercadillo de feria no es un mercado de abastos). Batorama y la
  plataforma de la catedral sin horario confirmado: no se ha puesto.
- **Toulouse** («toulouse», 13 sitios): Jacobinos de martes a domingo 10-18 y los jueves solo grupos con reserva (taquilla
  oficial y ficha de accesibilidad de la mairie) → cierre fijo lunes y jueves. Mercado Victor Hugo cerrado los lunes
  (Toulouse Tourisme; 7:00-13:30 o 14:00 según la ficha). Agustinos reabierto en diciembre de 2025, sin horario fijo
  confirmado. Cité de l'espace sin calendario confirmado. Sin cena ni copas con fuente (el cassoulet no salió).
- **Annecy** («annecy», 9 sitios): Palais de l'Isle cerrado los martes todo el año (Haute-Savoie Mont Blanc y
  lac-annecy.com). Barcos de la Compagnie des Bateaux todo el año (dos fichas de turismo), sin horario. Guía corta.

## Lote 26 (Aviñón, Biarritz y Turín)

- **Aviñón** («avinon», 10 sitios): los museos municipales (Petit Palais, Calvet) cierran los lunes (acuerdo municipal de
  2026); Les Halles, de martes a domingo de 6:00 a 14:00. Palacio de los Papas y puente: todos los días, horario según
  la época (fuentes que no coinciden: sin HOURS). Plaza del Reloj con coordenada de Nominatim (geo.py la daba a 8 km).
- **Biarritz** («biarritz», 10 sitios): faro abierto sobre todo fines de semana y vacaciones por la tarde (Tourisme 64)
  → «confírmalo», sin cierre fijo. Acuario y Les Halles sin horario confirmado. Sin restaurantes con fuente.
- **Turín** («turin», 12 sitios): Museo del Cine/Mole cerrado los martes, 9-19 (web oficial); Egipcio lunes 9-14 y
  martes-domingo 9-18:30 (varias fuentes); Musei Reali cerrado los lunes (cultura.gov.it, una ficha discrepa →
  «confírmalo»); Venaria cerrada los lunes salvo festivos (web oficial); Porta Palazzo cerrado los domingos.

## Lote 27 (Génova y Cinque Terre, Siena y Como)

- **Génova** («genova», 11 sitios; «Cinque Terre» también lleva aquí, como excursión): Palazzo Bianco y los museos de
  Strada Nuova cerrados los lunes (cultura.gov.it y Google Arts); Acuario todos los días (web oficial). Cinque Terre:
  Sentiero Azzurro con Cinque Terre Card y tramos que cierran (Corniglia-Manarola cerrado en nov. 2026); Via dell'Amore
  con entrada aparte y hora → va en el texto. Fuera la focaccería (sin fuente).
- **Siena** («siena», 10 sitios): Duomo y Opa Si Pass 10:30-17:30 en invierno (web oficial de la Opera); Torre del
  Mangia sin horario confirmado (cierra con tormenta). Palio el 2-07 y el 16-08 solo en VENUEX (sin fuente nueva).
  «Santa Maria della Scala» va como «Antiguo hospital de Santa María (Siena)»: **límite del motor**, la regla `HOURS` `/scala/i` de
  la Scala de Milán (en `motor.js`) le ponía su horario a cualquier sitio con «scala» en el nombre (también «Escala»).
- **Como** («como», 8 sitios; «lago de Como» también): Villa Carlotta del 20-03 al 8-11-2026, 10-19 (varias fuentes);
  Balbianello cerrado lunes y miércoles salvo festivos, temporada de marzo a otoño (FAI) → temporada mar-nov por meses.
  El caso de junio de `temporadas.js` usa moods «cultural, relax»: con «relax, romántico» el plan elige Bellagio.

## Lote 28 (Catania, Bari y Lecce)

- **Catania** («catania», 11 sitios): Pescheria de lunes a sábado 8-14:30 (siviaggia). Etna: los cráteres de la cima
  cierran por ordenanza de la Prefectura cuando hay actividad (en agosto de 2026, cerrados) → va en el texto, sin
  temporada. Teatro Bellini con visitas guiadas sin horario confirmado. Via Etnea con la coordenada de la piazza
  Stesicoro (geo.py la daba a 2,5 km, en otro punto de la calle).
- **Bari** («bari», 11 sitios): Castillo Suabo cerrado los martes, 9-19 (cultura.gov.it); San Nicola, entrada libre;
  Panificio Fiore cerrado los domingos (una guía).
- **Lecce** («lecce», 9 sitios): anfiteatro reabierto el 25-10-2025; las iglesias barrocas con billete conjunto
  (finestresullarte, sin fecha: no se ha puesto el precio). Sin comidas ni copas con fuente, salvo Pasticceria Natale.

## Lote 29 (Sorrento y costa Amalfitana)

- **Sorrento** («sorrento», 15 sitios; «costa Amalfitana», «Amalfi», «Positano» y «Ravello» también llevan aquí):
  Museo Correale cerrado los lunes, 9:30-14:30, y cerrado del 10-01 al 16-03-2027 (web oficial) → temporada de abril
  a diciembre. Barco Sorrento-Positano-Amalfi solo de abril a octubre (Travelmar y positano.com; el inicio exacto no
  coincide). Villa Rufolo y Villa Cimbrone van dentro de la excursión a Amalfi y Ravello (a 20 km: como sitios
  sueltos el plan las mezclaba con el centro). Fuera: discotecas (Fauno Notte Club sin noches confirmadas),
  Herculano (el día de cierre no coincide entre fuentes) y la pastelería Pansa (está en Amalfi). El barco va con la
  coordenada del puerto de Marina Piccola (geo.py lo ponía arriba, en la estación).

## Lote 30 (Cagliari, Mánchester y Liverpool)

- **Cagliari** («cagliari», 14 sitios): Bastione de Saint Remy siempre abierto y gratis; Museo Arqueológico 8:30-19:30
  (cultura.gov.it, 2025-26) sin día de cierre confirmado → «confírmalo». Mercado de San Benedetto en la carpa
  provisional de piazza Nazzari, cerrado los domingos (dos fuentes; la hora de cierre no coincide: 13 o 15).
  Torre dell'Elefante reabierta (Unione Sarda, sin fecha) con horarios que no coinciden → sin horario. Fuera: Torre
  de San Pancrazio (cerrada por obras) y el anfiteatro (estado sin confirmar). Su Nuraxi solo con visita guiada.
  La playa va como «Poetto» a secas: con «Playa del Poetto» el sitio «Poetto» de Wikidata salía repetido.
- **Mánchester** («manchester», 16 sitios): John Rylands de miércoles a sábado 10-17 (web oficial; el «currently
  closed» de la página era por ser domingo); Manchester Museum cerrado los lunes (oficial); People's History Museum
  cerrado los martes (oficial); Whitworth cerrado los lunes; Manchester Art Gallery sin días confirmados →
  «confírmalo». Warehouse Project del 18-09 al 31-12-2026 (septiembre-diciembre en CLUBN). «Albert Square y el
  Ayuntamiento»: el ayuntamiento está en obras hasta la primavera de 2027 y Wikidata lo metía como visita; con este
  sitio a menos de 150 m deja de salir. Fuera: el Free Bus (no se ha confirmado que siga).
- **Liverpool** («liverpool», 15 sitios): Beatles Story todos los días, invierno (5-10-2026 a 1-03-2027) 9-17:30
  (oficial); Cavern Club todos los días desde las 11 (oficial); ferry River Explorer cada hora de 10 a 16 (dos
  fuentes). Walker, Museum of Liverpool y Maritime sin días confirmados → «confírmalo». Fuera: Tate Liverpool (cerrada
  hasta 2027). Pier Head con la coordenada del Cunard Building, para que el «Port of Liverpool Building» de Wikidata
  no salga como visita aparte.

## Lote 31 (Bath, Oxford y York)

- **Bath** («bath», 10 sitios): Roman Baths 9:30-17:00 en invierno, hasta las 18:00 de junio a octubre (visitbath)
  → HOURS 9:30-17:00 todo el año, por prudencia. Abadía de lunes a sábado; el domingo solo 13:00-15:30 (visitbath,
  «provisional»): va en el texto, HOURS no distingue días. No. 1 Royal Crescent cerrado los lunes (Art Fund y otra
  fuente; la web oficial solo tenía horario hasta enero de 2026). Mercado de Navidad del 26-11 al 13-12-2026
  (ayuntamiento) → temporada nov-dic. Thermae Bath Spa: la edad mínima no se ha confirmado (no se pone).
- **Oxford** («oxford», 11 sitios): Ashmolean todos los días 10-17 y Pitt Rivers 10-17 (lunes desde las 12) (webs
  oficiales). Christ Church con entradas que salen los viernes; el comedor cierra a las horas de comida en término.
  Punting: temporada de mayo a septiembre (las fuentes dicen «mediados de marzo a mediados de octubre» y «mayo a
  septiembre»: se pone lo que coincide). Wikidata añade colleges (Balliol, Trinity, Merton…): bien.
- **York** («york», 10 sitios): Jorvik solo con reserva, última entrada 16:30 (15:30 en invierno) → en el texto,
  sin HOURS. National Railway Museum: días que no coinciden (Art Fund: miércoles a domingo; otras: todos los días)
  → «confírmalo». Minster: el domingo, horario corto con reserva.

## Lote 32 (Glasgow, Belfast y Brighton)

- **Glasgow** («glasgow», 12 sitios): Kelvingrove y Burrell 10-17 (viernes y domingo desde las 11; Glasgow Life y
  folleto de Glasgow Museums); Riverside con horarios que no coinciden (todo el año 10-17 o 10-16 en invierno) →
  «confírmalo». Sub Club viernes y sábados 23-04 (RA y guías). Catedral sin horario (no se encontró el de HES).
  Universidad con la coordenada del Gilbert Scott Building (geo.py la mandaba a otro continente).
- **Belfast** («belfast», 9 sitios): St George's Market solo viernes (8-14), sábado (9-15) y domingo (10-15)
  (ayuntamiento) → HOURS 9-14, lo que vale los tres días. Ulster Museum cerrado los lunes, 10-17 (FAQ oficial).
  Titanic Belfast: los horarios publicados eran de 2024-25 → sin HOURS. Fuera: Crumlin Road Gaol (sin datos).
- **Brighton** («brighton», 8 sitios): Royal Pavilion todos los días, 9:30-17:45 de abril a septiembre y 10-17:15
  de octubre a marzo (oficial) → HOURS abre a las 10 (no distingue la apertura por temporada). Bus 12 hasta Seven
  Sisters Country Park (South Downs y operador). Fuera: i360 (segunda insolvencia en 2026, estado desconocido).
  Playa con la coordenada de Brighton Beach junto al muelle (geo.py la mandaba lejos).

## Lote 33 (Galway, Cork y Fráncfort)

- **Galway** («galway», 11 sitios): City Museum de martes a sábado 10-17 y los domingos solo de Semana Santa a
  mediados de septiembre (web oficial; otra fuente dice que cierra los domingos) → cerrado domingo y lunes, por
  prudencia. Acantilados de Moher: horario por meses de la web oficial (en el texto); la excursión se llama «… desde
  Galway» porque Dublín ya tiene la suya. Ferry a Inis Mór todo el año desde Rossaveal (Aran Island Ferries).
- **Cork** («cork», 9 sitios): English Market de lunes a sábado 8-18 (ayuntamiento). Fuera: Crawford Art Gallery
  (cerrada hasta 2028). La «Iglesia de Shandon» va con la coordenada de la torre Shandon Bells: geo.py la ponía en la
  catedral católica de Santa María y Santa Ana, y Wikidata metía aparte «Church of St Anne».
- **Fráncfort** («francfort», 11 sitios): Städel cerrado los lunes, 10-18 y jueves hasta las 21 (oficial);
  Kleinmarkthalle lunes a viernes 8-18, sábados 8-16, cerrada los domingos (oficial); Main Tower todos los días desde
  las 10, hasta las 19 en invierno y las 21 en verano (visitfrankfurt; sin meses exactos → HOURS 10-19). Fuera:
  Robert Johnson y demás clubs (sin noches fijas confirmadas).

## Lote 34 (Dresde, Heidelberg y Núremberg)

- **Dresde** («dresde», 10 sitios): Alte Meister cerrada los lunes 10-17 (dresden.de y una guía); Bóveda Verde cerrada
  los martes (oficial para la nueva, guía para la histórica, que va con hora); cúpula de la Frauenkirche 10-18 de
  marzo a octubre y hasta las 16 en invierno, domingos desde las 13 (dresden.de). Striezelmarkt del 25-11 al
  24-12-2026, 10-21 (ayuntamiento) → temporada nov-dic y caso en temporadas.js. La regla genérica `/frauenkirche/i`
  (8-20, de Múnich) también casa, pero la nueva va antes (unshift).
- **Heidelberg** («heidelberg», 8 sitios): castillo todos los días 9-18, entrada con funicular (SSG). Cárcel de
  estudiantes con días que no coinciden (oficial: lunes a sábado; otras: martes a domingo) → «confírmalo». HILLHOW
  para el castillo y el Königstuhl.
- **Núremberg** («nuremberg», 9 sitios): Kaiserburg 9-18 de abril a septiembre y 10-16 de octubre a marzo
  (Schlösserverwaltung); Casa de Durero de martes a domingo (lunes solo de julio a septiembre y en el mercado de
  Navidad) → cerrada los lunes; Germanisches Nationalmuseum cerrado los lunes (el cierre del miércoles no coincide:
  sin HOURS); Centro de Documentación reabierto entero el 4-11-2026. Christkindlesmarkt del 27-11 al 24-12-2026,
  10-21 (ayuntamiento), con caso en temporadas.js.

## Lote 35 (Leipzig, Innsbruck y Hallstatt)

- **Leipzig** («leipzig», 10 sitios): Monumento a la Batalla de las Naciones todos los días, 10-18 de abril a octubre y
  10-16 de noviembre a marzo (dos fuentes). Motetes de los Thomaner los sábados (la hora cambia: «confírmalo»).
  Museo de Bellas Artes sin horario encontrado. Fuera: el mercado de Navidad (fechas en una sola fuente) y los clubs.
- **Innsbruck** («innsbruck», 8 sitios): Hofburg todos los días 9-17, cerrada del 11-01 al 7-02-2027 (oficial, en el
  texto); Ambras 10-17, cerrado en noviembre y con franja horaria desde junio de 2026 (KHM) → temporada sin
  noviembre. **Límite del motor:** la regla genérica `/palacio imperial/i` (cerrado lunes y viernes, de otra ciudad)
  pisaba «Palacio imperial de Innsbruck»; por eso el sitio se llama «Hofburg de Innsbruck».
- **Hallstatt** («hallstatt», 7 sitios): osario de mayo a septiembre, 10-18 (turismo regional); mina de sal y
  Skywalk reabiertos el 29-08-2026 con funicular nuevo, abiertos hasta el 24-10-2026 (oficial): no hay fechas de
  2027 → temporada solo septiembre-octubre, con «confirma la temporada». El mirador de la postal va con la
  coordenada de Gosaumühlstraße (no hay punto propio en OSM). Caso nuevo en temporadas.js.

## Lote 36 (Graz, Berna y Zermatt)

- **Graz** («graz», 9 sitios): Landeszeughaus de noviembre a diciembre solo con visita guiada y cerrado del 7-01 al
  31-03-2027 por obras (Joanneum) → temporada abril-diciembre, cerrado los lunes; salas de gala de Eggenberg del
  28-03 al 31-10-2026, martes a domingo 10-18, solo con guía (Joanneum). Schlossbergbahn con horarios que no
  coinciden (no se pone). Kunsthaus sin horario encontrado.
- **Berna** («berna», 9 sitios): Zentrum Paul Klee cerrado los lunes, 10-17 (oficial); visitas al Bundeshaus gratis de
  martes a sábado fuera de las sesiones, con reserva desde tres días antes y sin visitas del 27-01 al 2-02-2027
  (parlament.ch). Zytglogge y Bärenpark sin horarios.
- **Zermatt** («zermatt», 6 sitios): Gornergrat cada 24 minutos casi todo el año, sin trenes del 2 al 14-11-2026 por
  obras (oficial, en el texto); Matterhorn Glacier Paradise cerrado del 1-11-2026 al 2-05-2027 (horario de invierno
  de la empresa) → temporada mayo-octubre, con caso en temporadas.js. Las cumbres hacen que la mediana de altitud sea
  2.266 m y el pueblo salga «cuesta abajo»: se añade HILLHOW para los tres remontes (límite del modelo de cuestas).

## Lote 37 (Basilea, Róterdam y Utrecht)

- **Basilea** («basilea», 8 sitios): Kunstmuseum cerrado los lunes, 10-18 (Staatskalender, abril de 2026; la tarde
  larga de miércoles y viernes de otra fuente no se ha confirmado); Fondation Beyeler todos los días 10-18, miércoles
  hasta las 20 (dos fuentes). Fuera: el Kunstmuseum Gegenwart (cerrado según el cantón) y los transbordadores del Rin
  (sin horarios).
- **Róterdam** («roterdam», 10 sitios): Markthal de lunes a sábado desde las 10 y domingos 12-18 (oficial y turismo)
  → HOURS 12-18, lo que vale todos los días; Kijk-Kubus con horarios que no coinciden → HOURS 11-17; Depot Boijmans
  cerrado los lunes, 11-17 (oficial; otra página dice 18); Euromast reabierto en abril de 2026 tras la reforma.
- **Utrecht** («utrecht», 7 sitios): Domtoren solo con visita guiada, todos los días 10-17 (NS y otra); Centraal
  Museum y casa Rietveld cerrados los lunes (oficial); casa Rietveld 11-16 con entrada online a hora fija.

## Lote 38 (La Haya, Gante y Amberes)

- **La Haya** («lahaya», 8 sitios): Mauritshuis abre los lunes a las 13 y cerró por mantenimiento del 24-08 al 20-09
  (oficial); desde 2026, entrada reducida de 16 a 18. Binnenhof en obras durante años: solo por fuera. Kunstmuseum
  sin horario encontrado. Fuera: Escher in Het Paleis (sin datos). La excursión es a Leiden, porque Róterdam ya tiene
  la de Delft.
- **Gante** («gante», 8 sitios): Gravensteen 10-18 según una sola fuente («revisada con fuentes oficiales»): sin HOURS,
  «confírmalo». Cordero Místico con entrada reservada recomendada (visit.gent.be).
- **Amberes** («amberes», 9 sitios): Casa de Rubens con la vivienda en obras hasta 2030 (oficial); Plantin-Moretus
  cerrado del 3-08 al 5-12-2026 (en el texto); MAS sin días confirmados (una fuente: cerrado los lunes).

## Lote 39 (Luxemburgo, Mónaco y Tesalónica)

- **Luxemburgo** («luxemburgo», 8 sitios; país nuevo LU, con el LOCALES de Bélgica): casamatas del Bock con horarios
  que cambian mucho según la fecha (visitluxembourg) → «confírmalo». Transporte público gratis en todo el país.
- **Mónaco** («monaco», 8 sitios; país nuevo MC, con el LOCALES de Francia): salas del palacio del 30-03 al 15-10-2026
  y cerradas el fin de semana del Gran Premio (Monaco Tribune y Visit Monaco) → temporada abril-octubre, con caso en
  temporadas.js; Museo Oceanográfico todos los días, 10-19 en primavera y septiembre, 9:30-20 en julio y agosto y 10-18
  de octubre a marzo (turismo oficial). Fuera: el Jardín Exótico (estado sin confirmar) y el cambio de guardia (hora
  en una sola fuente).
- **Tesalónica** («tesalonica», 10 sitios): Torre Blanca de noviembre a marzo 8:30-15:30 y cerrada los martes (web
  del Museo de Cultura Bizantina); el cierre del martes se aplica todo el año, por prudencia. Museo Arqueológico y
  Rotonda con horarios que no coinciden → «confírmalo». Ano Poli con la coordenada del monasterio de Vlatadon.

## Lote 40 (Rodas, Corfú y Pafos)

- **Rodas** («rodas», 7 sitios): Palacio del Gran Maestre de noviembre a marzo 8:30-15:30 y cerrado los martes
  (Ministerio de Cultura y rhodes.gr); hay un proyecto de restauración anunciado en 2026 (confirmar si afecta a la
  visita). Acrópolis de Lindos en invierno de martes a domingo 8-15 (GTP). Puerto de Mandraki con la coordenada del
  puerto (geo.py la mandaba a otra isla).
- **Corfú** («corfu», 7 sitios): Fortaleza Vieja de abril a octubre 8-20 (hh.gr); en invierno, 8-15 según una fuente
  y 9-16 según otra → HOURS cierra a las 15 en invierno, con «confírmalo». Fuera: el Achilleion (interior cerrado desde
  2021, sin fecha de reapertura).
- **Pafos** («pafos», 7 sitios; país nuevo CY, con el LOCALES de Grecia y su enchufe británico): Kato Pafos y Tumbas
  de los Reyes 8:30-17 en invierno y hasta las 19:30 en verano (varias fuentes; las fechas del cambio no coinciden →
  HOURS hasta las 17 todo el año).

## Lote 41 (Lárnaca, Zadar y Rovinj) + 41b (mesa y noche)

- Desde aquí cada ciudad lleva **también dónde comer, desayunar y tomar algo** (antes solo monumentos: ver «Mesa y
  noche» abajo). Regla: el sitio sale en una guía de 2025-2026 (Time Out, Fodor's, Lonely Planet, Wanderlog, Michelin,
  Falstaff…) y está en OpenStreetMap; si no se localiza o hay aviso de cierre, fuera.
- **Lárnaca** («larnaca»): fuera Stou Rousha (OSM la sitúa en Nicosia) y sin copas propias. Iglesia de San Lázaro con
  horario según la época (en el texto).
- **Zadar** («zadar»): Foša y Kaštel (Hotel Bastion), recomendados por Michelin; fuera el bar de las murallas (la guía no
  da el nombre).
- **Rovinj** («rovinj»): fuera Valentino (Wanderlog lo da «temporalmente cerrado» en oct. 2025). Casa de la Batana con
  cita en enero y febrero (en el texto).

## Mesa y noche (dic. 2026)

`build.py` acepta `ADD = ["clave", ...]` en un lote: en vez de crear la guía, **añade** sitios con `DB.clave.push(...)`.
Así se rellenan las guías que solo tenían monumentos. Objetivo por ciudad: 2 desayunos, 3 comidas, 3 cenas, 2 copas y
un atardecer si faltaba (lo justo para que un viaje de 3 días no caiga en «Come por la zona de…»).

Hecho (lotes `mesa01`…`mesa13`, dic. 2026): Catania, Bath, Cork, Dresde, Innsbruck, Graz, Zermatt, Amberes, Luxemburgo,
Mónaco, Rodas, Corfú, Pafos, Annecy, Aviñón, Biarritz, Génova, Siena, Como, Bari, Lecce, Cagliari, Oxford, York,
Glasgow, Belfast, Brighton, Heidelberg, Leipzig, Berna, Basilea, Róterdam, Utrecht, La Haya, Gante, Hallstatt,
Lucerna, Bratislava, Gdansk, Alicante, Toulouse, Sorrento, Mánchester (`mesa01`-`mesa13`); Liverpool, Galway,
Fráncfort, Tesalónica, Ginebra, Riga, Vilna, Liubliana, Mykonos, Chania, Lagos, Segovia, Zaragoza, Estrasburgo,
Turín, Ibiza, Toledo, Verona, Zúrich, Helsinki, Lyon, Marsella, Burdeos, Palermo, Funchal, Las Palmas, Santa Cruz
de Tenerife, Bergen y Núremberg (`mesa14`-`mesa21`). Las fuentes de cada lote van en su cabecera y
en el commit. Lo que no se pudo situar en OpenStreetMap está en `mesaNN.drop.json`.

Cómo ver qué falta: un script que recorre `DB` y cuenta, por ciudad, desayunos/comidas/cenas (sin `lux`)/copas/atardecer
contra ese objetivo (en dic. 2026 se pasó a mano con el arnés de pruebas). Ojo: el motor solo usa los sitios cercanos a
la zona del día; un restaurante a 3-4 km del centro casi nunca sale (Dresde: los de la Neustadt).
Herramientas nuevas: `busca.py` (varias consultas a Nominatim), `claves_tests.py` (añade claves a la prueba de
duplicados) y `marca.py` (marca la ciudad en la lista).

## Cáucaso (lote 56)

- **Tiflis** («tiflis»), **Ereván** («erevan») y **Bakú** («baku»), 45 sitios. Países nuevos en `LOCALES`: GE, AM y AZ
  (UTC+4, sin horario de verano). Cierres: Museo Nacional de Georgia y museo del Genocidio Armenio, los lunes; Palacio
  de los Shirvanshah, todos los días de 10 a 18. Narikala, Matenadaran y Torre de la Doncella, «confírmalo» (las
  fuentes no coinciden). La «Mezquita Azul» de Ereván chocaba con la de Estambul: se llama «Mezquita Azul (Ereván)».
  En Bakú se avisa de que piden visado electrónico; en los tres, que se miren las recomendaciones de Exteriores.

## Motor (dic. 2026)

- `tests/reglas-cruzadas.js`: falla si una regla de `HOURS`, `CLOSED`, `SEASON`, `BOOK` o `CLUBN` casa con sitios de
  dos ciudades (había 23; p. ej. `/louvre/` daba el horario del museo al Café Louvre de Praga).
- `SEASON` admite tramos de fechas (`[["11-25","12-24"]]`); `HOURS`, excepciones por día de la semana
  (`{0:["13:00",null]}`).
- Lo que abre uno o dos días a la semana va primero a su día (`tests/un-dia-a-la-semana.js`).
- Espectáculos de noche con `show:"21:00"` (ópera de la Arena de Verona): ocupan una noche y adelantan la cena.
- `ELEV0` (altitud de referencia) sin las excursiones; `elev.js --solo-bloque`.

## Dónde se queda

La lista de Europa (131) y el Cáucaso (3) están hechos. Ucrania y Rusia, fuera a propósito (Exteriores). La fase 2
(ciudades grandes, cascos UNESCO, costa y montaña) no se ha empezado. Mesa y noche: todas las guías tienen ya sitios
propios para comer; donde menos, Hallstatt y Kiruna (pueblos con poca oferta en las guías).

Trucos que ahorran vueltas:
- Mira SIEMPRE la salida de `chk.py` antes de `build.py`: un «CHOCA» es un nombre que ya existe en otra guía y pisa
  sus coordenadas (pasó con «Mezquita Azul»). En lotes `ADD`, los que chocan suelen ser sitios que ya estaban: al
  `.drop.json`.
- Altitudes: si Open-Meteo da «Daily API request limit exceeded», `node tools/ciudades/elev_otd.js . loteNN`.
- La suite completa tarda unos 12-15 minutos: lánzala en segundo plano.
