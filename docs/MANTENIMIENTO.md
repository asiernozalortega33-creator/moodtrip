# MoodTrip · mantenimiento

Cómo se mantiene MoodTrip correcto con el tiempo: qué se revisa, cada cuánto y con qué herramienta, cómo se publica,
y qué hacer si se cae algo. Sale de la hoja de ruta del 2-12-2026 (apartados 3 y 7).

## Publicar

```sh
sh deploy.sh                       # construye dist/ (cada guía en su archivo, se comprueba sola) y la publica en Vercel
git push                           # repo privado
sh publish-public.sh "mensaje"     # repo público (GitHub Actions pasa las pruebas sobre dist/)
node tools/web/precalienta.js      # caché de Wikidata de todas las guías (si cambia la versión ?v= o hay ciudades nuevas)
```

Publicar siempre con permiso del dueño. MoodTrip debe seguir siendo **no comercial** mientras use Transitous.

## Pruebas

```sh
cd tests && npm install
node run.js                # todas, sobre dist/ (lo que se publica); construye dist/ antes
FUENTE=1 node run.js       # todas, sobre el código fuente
node run.js huecos.js      # medidor de mesa y noche (etapa 2): guías con comidas, cenas o copas que no son suyas
npm run tipos              # TypeScript sobre el motor y los datos
```

GitHub Actions las pasa en cada cambio **y cada lunes**, aunque no haya cambios: así `caducidades.js` avisa cuando un
dato con fecha se queda viejo.

## Revisión periódica

| Dato | Cada cuánto | Cómo |
|---|---|---|
| Fechas de mercados, festivales y temporadas | Cada año, antes de la temporada | `tests/caducidades.js` falla cuando una fecha ha pasado y dice cuál |
| Cierres de restaurantes, bares y monumentos | Cada mes | `node tools/revision/cierres.js` → `docs/revisiones/cierres-AAAA-MM-DD.md` (OpenStreetMap, Wikidata y fuentes que ya no responden) |
| Exactitud (auditoría por muestreo) | Cada mes | `node tools/revision/muestra.js` → 20 sitios al azar en `docs/revisiones/muestra-AAAA-MM.md`; se rellenan a mano y `--resumen` da el % de error (meta: menos del 2 %; si pasa, se para de añadir ciudades) |
| Avisos de la gente («Algo está mal») | Cada semana | Tabla `avisos` en Supabase (Table Editor): comprobar con la web oficial, corregir la guía y marcar `estado` |
| Horarios y días de cierre | Cada 12 meses | Por lotes de ciudades, empezando por las más usadas |
| Precios de entradas | Cada 12 meses | Web oficial; si no hay, se queda en rango |
| Restaurantes y bares | Cada 12 meses (y el cruce mensual con OSM) | Son lo que más cierra |
| Discotecas | Cada 6 meses | Cambian de noches y de nombre a menudo |

Regla de siempre: **no inventar**. Si las fuentes no coinciden, «confírmalo»; si no hay datos fiables, el sitio sale.
Cada corrección de una guía, con sus fuentes en el mensaje del commit (`tools/ciudades/fuentes.py` las enseña en la ficha).

## Fuente y fecha de cada sitio

`python tools/ciudades/fuentes.py` regenera `js/fuentes.js` a partir de los lotes de `tools/ciudades/lotes/` y del
mensaje del commit que los añadió (apartado «Fuentes:»). Hay que pasarlo después de cada lote nuevo. La ficha de cada
parada enseña «comprobado el …» y sus fuentes; las 46 guías anteriores a `tools/ciudades` dicen el mes de revisión.

## Medir (las seis medidas de la hoja de ruta)

| Medida | Dónde se ve |
|---|---|
| Cobertura | Número de guías (`node tools/web/construir.js` lo dice) |
| Profundidad | `node run.js huecos.js` |
| Exactitud | `node tools/revision/muestra.js --resumen` |
| Frescura | `tests/caducidades.js` y las fechas de `js/fuentes.js` |
| Plan | `tests/validacion.js` (problemas del validador por viaje) |
| Utilidad | Vista `utilidad_mes` en Supabase (paradas conservadas, viajes guardados), a partir de la tabla `uso` |

## Supabase

`supabase.sql` tiene todo lo que hay que crear (SQL Editor de Supabase): `user_data` (viajes y favoritos de cada
cuenta), `avisos` («Algo está mal») y `uso` (eventos anónimos). Las dos últimas solo admiten inserción desde la web;
se leen desde el panel. **Mientras no se ejecute ese SQL, el botón «Algo está mal» dice que no se ha podido enviar y
los eventos de uso se pierden** (la web funciona igual).

### Copias

- Supabase (plan gratis) no guarda copias descargables: una vez al mes, `Table Editor → user_data → Export to CSV`
  (y `avisos`), o con la cadena de conexión de *Project Settings → Database*:
  `pg_dump "postgresql://…" --table=public.user_data --table=public.avisos --table=public.uso > copia-AAAA-MM.sql`.
  Guardar las copias fuera del repo: tienen datos de personas.
- El código y las guías están en los dos repos de GitHub; la web se reconstruye con `sh deploy.sh`.

## Si se cae un servicio externo

| Servicio | Para qué | Si se cae |
|---|---|---|
| Vercel | Web y funciones `api/` | No hay web. Esperar o desplegar `dist/` en otro sitio estático (las funciones `api/` necesitan Node) |
| Wikidata (`/api/places`) | Guía automática y sitios extra de las guías | Las guías a mano siguen; las ciudades sin guía no se pueden planear. La caché de la CDN (30 días) y la del navegador (14) aguantan |
| Supabase | Cuentas, viajes guardados, avisos, uso | Se entra en modo local (los viajes quedan en el navegador); avisos y uso no se envían |
| Transitous (`/api/route`) | Líneas y paradas reales | El trayecto sigue con el cálculo propio (calles y cuestas) y el enlace a Google Maps |
| Open-Meteo | Previsión, altitudes | Sin chip del tiempo ni «Adaptar a la lluvia»; las altitudes ya están guardadas en `js/motor.js` |
| AeroDataBox | Vuelos por número | Se escriben las horas a mano |
| OpenFreeMap / MapLibre | Mapas | Sin mapa; el plan y las fichas siguen |
| Nominatim | Hotel y sitios propios | No se puede añadir un sitio propio ni situar el hotel |

Límites a vigilar: Transitous pide hablar con ellos a partir de unas 720 rutas al día; Nominatim, una petición por
segundo; Open-Meteo tiene cupo por hora y por día.

## Errores en producción

Los errores de JavaScript de quien usa la web van a `/api/error` (como mucho 3 por visita, sin datos personales) y se
ven en Vercel → proyecto → **Logs** (buscar `[error-cliente]`). En el plan gratis los registros duran poco: mirarlos
después de cada publicación.
