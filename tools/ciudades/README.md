# Cómo se hace una ciudad a mano

Una guía a mano son 25-35 sitios con nombre propio, coordenadas de OpenStreetMap revisadas una a una,
días de cierre, temporadas y noches de discoteca **comprobados en fuentes**, más los datos del país
(huso, horas de comer, moneda, transporte). Todo gratis: Nominatim/Photon, Open-Meteo y búsquedas web.
La lista de ciudades pendientes está en [`docs/CIUDADES-EUROPA.md`](../../docs/CIUDADES-EUROPA.md).

Las reglas que no se rompen:

- **No inventar.** Un cierre, una temporada, un precio o una noche de apertura solo entra si lo dice una fuente
  (web oficial primero; si no, dos fuentes que coincidan). Si las fuentes no coinciden, no se pone o se dice
  «confirma en su web». Un sitio que no se puede localizar o comprobar que sigue abierto, se quita.
- **Coordenadas, nunca de memoria:** de `geo.py`; si salen mal, búsqueda más precisa en Nominatim; si no, se quita.
- **Todo gratis**, sin claves de API.

## Pasos (un lote = 1-4 ciudades)

1. **Investigar** cada ciudad (búsqueda web): museos y monumentos principales y sus días de cierre, lo que es de
   temporada (barcos, islas, terrazas, clubs de verano), lo que pide reserva o entrada con hora, discotecas que sigan
   abiertas y qué noches abren, y la mejor época. Apunta las fuentes (URL): van en el commit.
2. **Escribir el lote** `tools/ciudades/lotes/<nombre>.py` copiando [`lotes/ejemplo_lote7.py`](lotes/ejemplo_lote7.py):
   `C`, `CENTER`, `TITLE`, `EXTRA_JS` (y `PATCHES = []`). Escribe el archivo con un editor, no con un heredoc de
   Python: un `\b` en un heredoc se convierte en un carácter de retroceso que rompe las expresiones regulares.
3. `python tools/ciudades/geo.py <nombre>` (1 consulta por segundo: unos 2 minutos por ciudad).
4. `python tools/ciudades/chk.py <nombre>`: revisa todo lo que salga LEJOS o NO ENCONTRADO. Para corregir, busca con
   una consulta más precisa (dirección, nombre en el idioma local) y pon el resultado en `lotes/<nombre>.fix.json`
   (`{"Nombre": [lat, lon]}`); lo que no aparezca, en `lotes/<nombre>.drop.json` (`["Nombre"]`). Si un nombre
   **choca** con otra guía, cámbialo («Puerto viejo de Reikiavik»): dos sitios con el mismo nombre se pisan.
   Repite hasta «0 problema(s)».
5. `python tools/ciudades/build.py <nombre>`: mete el bloque al final de `js/guias-mas.js`.
6. `node tools/ciudades/elev.js <nombre>`: altitudes y cuestas. Si una «cuesta» es un edificio (centros muy densos
   o con rascacielos), aplana: `--plano <clave>` (ciudad entera) o `--plano-sitio "Nombre"`.
7. **Pruebas**: añade las claves nuevas a las dos listas de `tests/nombres-duplicados.js` (sitios sin coordenadas y
   `resolveKey`, con el nombre en castellano y en el idioma local). Si hay algo de temporada, un caso en
   `tests/temporadas.js` (un mes en que no esté y otro en que sí). Luego `cd tests && node run.js` (todas en verde)
   y `npm run tipos`. Mira también un viaje de cada ciudad con fecha: horas de comer, atardecer, noches.
8. Marca la ciudad con `[x]` en `docs/CIUDADES-EUROPA.md` (con su clave) y haz **un commit por lote**, con las
   fuentes en el mensaje. Publicar (Vercel y el repo público) se hace aparte, con permiso.

## Formato de `C`

`(cat, nombre, moods, descripción, q_foto, texto_para_geocodificar, extras)`

- **cat**: `desayuno` (2-4), `sight` (15-20, con 1-3 excursiones de día cuyo nombre empieza por «Excursión a …»),
  `comida` (3-4), `cena` (3-4), `atardecer` (2: miradores, paseos, terrazas al oeste), `copas` (2-4), `disco` (0-2).
- **moods**: `cultural`, `gastro`, `relax`, `romantico`, `fiesta`, `aventura`, `foto`, `compras`.
- **espectáculos de noche**: `("copas", nombre, …, {"show": "21:00"})` (ópera, fado, conciertos fijos). El motor los pone una
  noche del viaje si va de cultura o de romántico, nunca la última, y adelanta la cena; no salen como copas normales.
  Ponles `SEASON` (con tramos si hay fechas) y `DURX` con lo que dura la función.
- **extras**: `{"kind": ...}` con `monumento`, `museo`, `palacio`, `iglesia`, `mercado`, `termas`, `zoo` (acuarios),
  `parque`, `mirador`, `playa`, `plaza`, `puente`, `barrio`, `crucero` (barcos), `ruinas`; y `{"lux": True}` en los
  restaurantes caros. Los museos, palacios, iglesias, mercados y termas cuentan como «a cubierto» si llueve.
- **descripción**: 1-2 frases en castellano, concretas y útiles (qué ver, cuándo ir, qué pedir). Si cierra un día,
  dilo también aquí. Nada de superlativos sin fuente.
- **clave** de la ciudad: minúsculas, sin tildes ni espacios (`santiagodecompostela`), que no exista ya. Mira `ALIAS`
  en `js/base.js`: si el nombre ya apunta a otra guía (p. ej. `hvar:"split"`), sobrescríbelo en `EXTRA_JS`.

## `EXTRA_JS` (JavaScript que va detrás del bloque)

Mira el ejemplo; lo que se usa:

| Tabla | Qué es |
|---|---|
| `LOCALES` | solo si el país es nuevo: `{n, bk, lunch, dinner, night, club, tz, dst, tip, meal}`. `dst:1` = horario de verano europeo, `0` = sin él. `night` nunca `"00:00"` (usa `"23:30"`); `club` sí puede ser `"00:00"`-`"02:00"`. Ya hay ES PT IT FR HU CZ AT DE NL BE GB IE DK SE GR TR PL HR KR JP US USNY MA CH MX AR IS |
| `KEYCC` | clave → código de país de `LOCALES` |
| `CURR` | `{eur:1, mult}` en la zona euro (mult = coste frente a Roma = 1; Madrid 0,9, Ámsterdam 1,15) o `{sym, rate, step, mult}` con moneda propia (rate = unidades por 1 €) |
| `ALIAS` | nombres (normalizados: minúsculas, sin tildes) → clave, en castellano, en el idioma local y en inglés |
| `AUXQ` | nombre de la ciudad para Wikidata (en inglés o local) |
| `DESTINOS` | si la ciudad ya está, ponle `key`; si no, `DESTINOS.push({n, c, fl, key})` para que salga en el buscador |
| `FARES`, `TRANSIT` | precio del billete y cómo moverse (texto) |
| `CLOSED` | `[/regex del nombre/i, díaSemana (0 = domingo) o [días], "los lunes"]` |
| `SEASON` | `[/regex/i, [meses 1-12], "de mayo a octubre", tramos?]`; tramos opcionales con fechas exactas `[["11-25","12-24"]]` (con fecha de viaje, entra si algún día cae dentro) |
| `HOURS` | `[/regex/i, "abre", "cierra abr-oct", "cierra nov-mar", días?]` (solo si es fiable); días opcional `{6:[null,"20:00"],0:["13:00",null]}` = el sábado cierra a las 20, el domingo abre a las 13 |
| `BOOK` | `[/regex/i, "con cuánto reservar", "nota"]` |
| `DURX` | `[/regex/i, minutos]` duración de la visita |
| `HILLHOW` | `[/regex/i, "cómo se sube"]` para miradores y cerros |
| `CLUBN` | `[/^nombre$/i, [noches que abre], "texto", [meses]?]` |
| `VENUEX` | ficha extra de los imprescindibles: `{busy, bring, price, tip}` |
| `INFO_MAS.best` / `.country` / `.cur` | mejor época, idioma y enchufe por país, moneda |
| `GUIDE_REV` | clave → mes de revisión (`"dic. 2026"`) |

La prueba `tests/reglas-cruzadas.js` falla si una regla casa con sitios de dos ciudades.
Los nombres en las regex deben ser específicos (`/^malba$/i`, `/museo nacional de kioto/i`) para no pegar a sitios
de otras ciudades. Una ciudad de la lista que ya tenga Wikidata (`AUXQ`) suma también sitios automáticos: si uno
de ellos es de temporada (p. ej. «Lokrum» a secas), la regex de `SEASON` tiene que pillarlo también.
