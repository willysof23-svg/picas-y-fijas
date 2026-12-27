# Picas y Fijas — Guía del desarrollador

Para quien deba **entender, mantener o ampliar** el código.
Léela junto con [Especificaciones funcionales](ESPECIFICACIONES_FUNCIONALES.md) (qué hace cada cosa) y
[Manual del administrador](MANUAL_ADMINISTRADOR.md) (qué se puede cambiar sin tocar código).

---

## 1. Resumen técnico

* **Sin framework y sin paso de compilación pesado:** HTML + CSS + JavaScript puro (ES2020) en **un solo archivo**.
* Código fuente: `src/game.html`. El archivo publicado, `index.html`, **se genera** con `python3 build.py` pegando al final
  dos librerías de `lib/` (PeerJS y qrcode-generator).
* Funciona de dos maneras con el **mismo código**: como **página libre** (GitHub Pages, conexión directa entre celulares) o dentro de
  la **plataforma de Claude** (`window.claude`: capacidades `room`, `user`, `db`, `assets`). La constante `STANDALONE` decide.
* Todo está en español: comentarios, textos y nombres de pantalla.

### Principios de diseño (respétalos al modificar)

1. **Nada debe romper lo que ya funciona.** Cada cambio se prueba con las pruebas de `tests/` y recorriendo el juego a mano.
2. **Todo es parametrizable**: un valor fijo en el código es casi siempre un error; va en `DEFAULTS`.
3. **El panel de administración se genera solo** desde `DEFAULTS`: no se programa pantalla por parámetro.
4. **El anfitrión es la autoridad**; los invitados nunca reciben el secreto antes de tiempo.
5. **Todo lo que llega por red es hostil** hasta que se valida (`parse`, `avOk`, `okData`, `clean`, `esc`).
6. **Las funciones de vista devuelven texto HTML** y **todo texto variable pasa por `esc()`**.

---

## 2. Poner a punto el entorno

Requisitos: Python 3 (solo para `build.py`) y Node 18+ (solo para las pruebas).

```bash
git clone https://github.com/willysof23-svg/picas-y-fijas.git
cd picas-y-fijas

# editar src/game.html y luego regenerar el archivo publicable:
python3 build.py            # escribe index.html

# abrir el juego (doble clic en index.html, o con un servidor local):
python3 -m http.server 8088 # y abrir http://localhost:8088/index.html
```

### Publicar
Basta con subir a la rama `main`: GitHub Pages (configurado en *Settings → Pages → Deploy from a branch → main / root*) publica solo en 1–2 minutos.

```bash
python3 build.py
git add -A && git commit -m "descripción del cambio" && git push origin main
```

Cada cambio de código debe actualizar la **línea de versión** (`DEFAULTS.brand.version`) para que se pueda comprobar de un vistazo que la
página publicada es la última.

### Pruebas
Ver [`tests/README.md`](../tests/README.md). En resumen: un servidor PeerJS local + Playwright abren 3 navegadores que juegan por WebRTC real.

---

## 3. Mapa del código (`src/game.html`)

El archivo tiene 9 secciones numeradas con cabeceras de bloque (`/* ===== N. … ===== */`). **Busca la cabecera** para ubicarte.

| # | Sección | Qué contiene | Claves |
|---|---|---|---|
| 1 | ESTILOS | CSS. Colores y medidas salen de variables `--xxx` que `applyTheme()` rellena. | `.card .big .keys .slots .sav .adm .qr .im …` |
| 2 | CONFIGURACIÓN | `DEFAULTS`: valores de fábrica de **todo**. Después: `TPL` (plantillas de elementos nuevos), `LABELS` (nombres legibles del panel), `HELP`. | `DEFAULTS`, `TPL`, `LABELS`, `TAB_LABELS`, `COND_FIELDS`, `ANIMS` |
| 3 | UTILIDADES | Helpers; fusión/validación de configuración; estado global `A`; modos. | `mergeCfg`, `diffCfg`, `sane`, `buildCfg`, `tx`, `modeDef`, `rulesOf`, `featOn` |
| 4 | MOTOR | Reglas del juego, **puras** respecto a la red; viven en el anfitrión. | `newSecret`, `score`, `hostInit`, `doGuess`, `advance`, `pub`, `parse` |
| 5 | RED | `hook()` conecta oyentes; `p2pJoin()` implementa la sala punto a punto. | `hook`, `bcast`, `onState`, `p2pJoin`, `leave` |
| 6 | EFECTOS | Sonido, vibración, confeti, escena del avatar. | `fire`, `resolveFx`, `showStage` |
| 6b | INTRO | Pantalla de entrada: `introWanted()` decide si se muestra, `introPlay(opt,preview)` crea `#intro` (canvas + textos), dibuja por fotogramas (`draw`) y sintetiza el audio (`drum/boom/horn/nz`). Línea de tiempo en «segundos de escena» (`beats`, `END`). | `CFG.intro`, `introRun` |
| 7 | VISTAS | HTML de cada pantalla. | `vHome … vDone`, `render` |
| 8 | ADMINISTRACIÓN | Panel autogenerado + importar/exportar. | `vAdmin`, `admFields`, `admCollection`, `admColOp` |
| 9 | ACCIONES Y ARRANQUE | Oyente de clics único (`act`), `boot()` y `platform()`. | `act`, `create`, `joinRoom` |

### 3.1 Variables de estado globales

| Variable | Qué es | Quién la modifica |
|---|---|---|
| `CFG` | Configuración **efectiva** = `DEFAULTS` + cambios guardados, ya validada | `buildCfg()` ← `applyOverrides()` |
| `DEFAULTS` | Valores de fábrica. **Solo lectura**; para copiar usa `clone()` | Solo el desarrollador |
| `A` | Estado de la aplicación (pantalla, modo elegido, rol, código de sala, perfil, teclado, notas, panel admin…) | Acciones y vistas |
| `A.H` | **Estado del motor** (solo existe en el anfitrión/local): jugadores, secreto(s), historial, turno, reglas congeladas `R`… | Funciones del motor |
| `S` | **Estado público** que pintan las vistas (parseado de `pub()`); en el anfitrión se genera de `A.H` | `sync()` / `onState()` |
| `net` | Sala en línea (`emit/on/onPeers/leave`) o `null` si es local | `create()`, `joinRoom()`, `leave()` |
| `PH`, `LIB` | Fotos de jugadores y biblioteca de imágenes (id → `data:`) | `uploadPhoto`, `localAssets`, mensajes `photos`/`cfg` |
| `isAdmin`, `db`, `assetsApi`, `room` | Capacidades/permisos detectados al arrancar | `boot()` / `platform()` |

### 3.2 Forma del estado público `S` (lo que viaja por la red)

`pub()` genera un objeto **compacto** (claves cortas para ahorrar tamaño). `parse()` lo valida y recorta al recibirlo.

| Clave | Significado | Clave | Significado |
|---|---|---|---|
| `m` | motor (`solo/duel/group`) | `st` | fase (`lobby/setup/play/done`) |
| `mi` | id del modo | `pl` | jugadores `[{id,n,a}]` |
| `n` | cifras | `t` | índice del jugador con el turno |
| `rp`,`lz` | repetidos / cero inicial | `h` | historial `"i:intento:f:p"` (últimos 100) |
| `hl`,`ma`,`ts` | pistas, intentos máx., seg. por turno | `hc` | total de jugadas |
| `tl` | segundos que quedan del turno | `w`,`dr` | ganador / empate |
| `od` | 1 si el orden fue sorteado | `ss` | quién ya fijó su secreto (duelo) |
| `sk`,`si` | saltos de turno / quién | `ac`,`wn` | intentos y victorias por jugador |
| `hn`,`hu` | pistas dadas / usadas | `rv` | secretos revelados (solo al terminar) |

**El secreto (`H.secret`) no está en `pub()` mientras se juega.** Solo aparece en `rv` al terminar la partida.

---

## 4. Cómo funcionan las piezas clave

### 4.1 Configuración: de `DEFAULTS` a `CFG`

```
 localStorage 'pf_cfg' / base de datos / mensaje 'cfg' del anfitrión
                    │  (solo las DIFERENCIAS)
                    ▼
        buildCfg(ov) = sane( mergeCfg( clone(DEFAULTS), ov ) )
                    │
                    ▼
                   CFG  ──▶ applyTheme() (variables CSS) · tx() (textos) · rulesOf() (reglas) · featOn() (funciones)
```

* `mergeCfg` **solo acepta claves que existan en `DEFAULTS` y con el mismo tipo**; descarta el resto. Eso hace imposible que un dato
  corrupto o malicioso agregue campos inesperados.
* `sane()` corrige rangos, normaliza listas (ids únicos, campos faltantes completados desde `TPL`) y garantiza mínimos (al menos un modo activo, ≥2 avatares…).
* `diffCfg(DEFAULTS, cur)` calcula lo que se guarda (solo diferencias).
* El orden de la configuración es siempre: **fábrica → cambios guardados → validación**.

### 4.2 Modos y reglas
* `CFG.modes` es una **lista**. Cada modo tiene un `engine` (`solo`, `duel`, `group`, `bot`) y puede sobrescribir reglas.
* `rulesOf(def)` mezcla las reglas generales con las del modo (`0`/`-1`/`'inherit'` = heredar).
* `featOn(clave)` indica si una función está activa **para el modo en curso**.
* `hostInit()` **congela** las reglas en `H.R` al crear la sala: cambiar la configuración no altera partidas en curso.

### 4.3 Motor (`doGuess`, `advance`, …)
`doGuess(pid, g)` verifica: partida en juego, turno del jugador, número válido, intentos disponibles. Luego `score()` (picas/fijas, también con
dígitos repetidos), guarda en `H.hist` y resuelve ganador / última oportunidad de duelo / siguiente turno (`advance()` salta a quien aún tenga intentos).
`skipTurn()` lo llama el reloj del anfitrión cuando vence `turnEnd`.

### 4.4 Situaciones (frases y efectos)
`resolveFx(e)` calcula `condVals(e)` (datos de la jugada), recorre `CFG.situations` en orden y elige la primera activa que cumpla sus condiciones y su probabilidad;
los campos `'auto'` heredan de la primera situación **base** que cumpla. `showStage(e)` pinta la escena y programa el resultado.

### 4.5 Red (dos transportes, una interfaz)
* `hook()` registra los oyentes (`join, secret, guess, hint, react, state, photos, cfg`) y **no sabe** qué transporte hay debajo.
* Página libre: `room = {join:(nombre, {host}) => p2pJoin(...)}`; la plataforma: `room` de `window.claude`.
* `p2pJoin(nombre, esAnfitrión)`:
  * Anfitrión: `new Peer(nombre)` (el nombre **es** el id en el servidor de presentación). Guarda un mapa de conexiones; retransmite `react`.
  * Invitado: `new Peer()` y `peer.connect(nombre)`. Reconecta si el canal se cierra.
  * `net.emit` del invitado solo envía al anfitrión; el del anfitrión difunde a todos.
* **Reglas de oro:** no añadir lógica que dependa del transporte fuera de `p2pJoin`/`platform()`; todo mensaje nuevo se valida al recibir.

### 4.6 Panel de administración
Se genera **recursivamente** de `DEFAULTS` (`admFields`): según el **tipo** del valor de fábrica elige el control (casilla, número, texto, color, lista, selector).
* Una **lista de objetos** se edita como colección **solo si** existe su plantilla en `TPL` (`admCollection`).
* Los selectores salen de `optsFor()` (por nombre de campo: `engine`, `anim`, `field`, `op`, `match`, `screen`, `type`, `turnOrder`, y bibliotecas de `sound/haptic/confetti`).
* Etiquetas en `LABELS` (por ruta completa o comodín `*.campo`).
* El panel trabaja sobre una **copia** (`A.adm.W`); nada cambia hasta `admSave()`.

---

## 5. Recetas de mantenimiento

### 5.1 Agregar un parámetro nuevo (el caso más común)
1. Añádelo en `DEFAULTS` con su valor de fábrica y un comentario.
2. Úsalo en el código como `CFG.seccion.parametro`.
3. (Opcional) Etiqueta legible en `LABELS` (`'seccion.parametro':'Nombre'`). Si no la pones se mostrará el nombre técnico.
4. (Si necesita límites) Normalízalo en `sane()`.
5. **No tocar el panel**: aparece solo.

### 5.2 Agregar o cambiar un texto de la interfaz
Añádelo en `DEFAULTS.texts` y úsalo con `tx('clave', {variable: valor})`. Las `{llaves}` se reemplazan. Todo texto debe estar en `texts`, no escrito en las vistas.

### 5.3 Agregar un dato nuevo para las condiciones de las situaciones
1. En `condVals(e)` agrega el valor calculado.
2. En `COND_FIELDS` agrega `['clave','Etiqueta legible']`.
3. Ya se puede usar desde el panel.

### 5.4 Agregar un evento nuevo (sonido/vibración/confeti)
1. Agrega la clave a `DEFAULTS.events` (`{sound:'', haptic:'', confetti:''}`) y su etiqueta.
2. Dispáralo en el punto del código con `fire('clave')`.

### 5.5 Agregar una animación del avatar
1. CSS: clase `.sav.a-nombre .ava{animation:…}` con su `@keyframes`.
2. Agrégala a `ANIMS` (`['a-nombre','Etiqueta']`).

### 5.6 Agregar un tipo de partida nuevo (motor)
Es el cambio **más profundo**: toca `hostInit`, `startGame`, `doGuess`, `pub`/`parse`, vistas y el selector `STATIC_OPTS.engine`. Antes de hacerlo, comprueba si **un modo nuevo con reglas distintas** (desde el panel) resuelve la necesidad.

### 5.7 Agregar un mensaje de red nuevo
1. Emite con `net.emit('tema', datos)`.
2. Registra el oyente en `hook()` y **valida** `m.data` (tipo, largo, rango).
3. Si lo manda un invitado, procésalo solo cuando `A.role==='host'`.

### 5.7b Exportar/Importar con imágenes
`expPayload(W)` agrega a la exportación la clave `_imagenes` (`{id: data:}`) con las imágenes de `LIB` que la configuración usa;
`impPayload(txt)` la separa al importar, valida cada una (`id` de 32 hex + `okData`, máx. 60) y las guarda en `pf_lib`.
`buildCfg` ignora `_imagenes` (no existe en `DEFAULTS`). En la plataforma las imágenes viven como assets, por eso allí solo quedan en memoria.

### 5.7c Modificar el intro
* Textos, colores, velocidad, frecuencia: **sin código**, en `DEFAULTS.intro` / pestaña «🔥 Intro».
* Cambiar la escena: editar `draw()` (capas en orden: cielo → luna → guerreros → cresta → antorchas → ondas → brasas → viñeta/destello) y `warrior()` (figura en «alturas», y negativa = arriba).
* Cambiar el ritmo/sonido: lista `beats` (`{t,p,boom}`) y funciones de audio; los tiempos de frases están en `lines` y en `frame()`.
* El intro **no se muestra a navegadores automáticos** (`navigator.webdriver`) salvo con `?intro=1`; así las pruebas no se bloquean. Se prueba con `tests/prueba_intro.js`.

### 5.7c-bis Intro 3D (three.js)
`intro3d(cv,I,n,beats,reduce,dpr,pulse,seg)` crea la escena (luna, estrellas, colinas, guerreros, antorchas, brasas, ondas) y devuelve `{resize,draw,dispose}`. Reglas importantes:
* Se usa un **lienzo propio** (`cv3`) distinto del 2D: un `canvas` no puede ser a la vez 2D y WebGL; así el respaldo 2D siempre está disponible.
* `draw` lanza excepción → `introPlay` descarta el 3D y sigue en 2D. `dispose` **debe** llamarse al salir (libera geometrías, texturas y el contexto WebGL; los navegadores limitan ~16 contextos).
* Las librerías se cargan **después** del script del juego, por eso `boot()` espera a `DOMContentLoaded` antes de arrancar el intro.
* three.js se incluye como `lib/three.min.js` (r149, la última con build UMD `three.min.js`). Para actualizarla habría que pasar a módulos ES.
* Los guerreros se colocan con `layout()` según la proporción de la pantalla (una fila en horizontal, varias en escalón en vertical).

### 5.7d Efecto 3D
Todo el 3D vive en un bloque de CSS «===== 3D =====» bajo `body.d3` (la clase la pone `applyTheme()` según `theme.depth3d`); al apagarlo vuelve el diseño plano original.
Las tarjetas inclinables (`.big`, `.win`) usan las variables `--rx/--ry` que fija `tilt3d()`. **No pongas animaciones infinitas de `transform` en elementos pulsables**: los hacen «inestables» para las pruebas automáticas y para el dedo. Prueba: `tests/prueba_3d.js`.

### 5.7e Dados 3D
`secretBoxes(rev)` genera por cada cifra un `<i>` (cara frontal; **su texto sigue siendo «?» o la cifra**, así no cambian las pruebas ni la lectura) y, si `body.dice`, cinco `<s>` con las demás caras (el texto sale de `content:attr(data-d)`). El CSS «Dados 3D» las coloca con `rotateX/Y` y `--d` (grosor); `transform-origin` con z negativo hace girar el cubo por su centro. Animaciones: `dierock` (balanceo) y `dieroll` (rodar al revelar).

### 5.8 Cambiar el servidor de conexión (si el público gratuito falla)
Sin tocar código: pestaña **En línea → Servidor de conexión / puerto / ruta / seguro** (un servidor PeerJS propio, por ejemplo `npx peerjs --port 9000`).
Con TURN para redes difíciles: pasar `config:{iceServers:[…]}` en `opt` dentro de `p2pJoin`.

### 5.9 Actualizar las librerías
Reemplaza `lib/peerjs.min.js` y/o `lib/qrcode.js` con la versión nueva, ejecuta `python3 build.py` y **repite todas las pruebas**.

---

## 6. Convenciones de código

* **Documentar todo:** cada función lleva arriba un comentario `/** … */` que dice **qué hace y por qué** (no cómo es obvio). Las secciones tienen cabecera de bloque.
* Nombres en inglés técnico corto o español claro según el contexto; textos y comentarios en **español**.
* Funciones de vista (`v…`) **no** modifican estado; las acciones (`act`) modifican y llaman `render()`.
* Un **solo oyente de clics** (`document.addEventListener('click', …)`) despacha por `data-act`; para agregar un botón: `<button data-act="nombre" data-v="valor">` y un `case 'nombre':` en `act()`.
* No usar `innerHTML` con datos sin `esc()`. Las imágenes solo entran por `av()` (valida el formato).
* Después de **cada** edición: `node -e "new Function(...)"` (comprobación de sintaxis) y las pruebas.
* Subir un cambio de código implica actualizar `DEFAULTS.brand.version`.

## 7. Problemas típicos y cómo diagnosticarlos

| Síntoma | Causa probable | Dónde mirar |
|---|---|---|
| «No se pudo crear / entrar a la sala» | Servidor de presentación no alcanzable, código mal escrito o anfitrión cerrado | `p2pJoin` (rechazos por `peer.on('error')`), consola del navegador |
| Dos celulares no se ven pero entran al lobby del otro | Red móvil restrictiva (sin TURN) | Probar con wifi; configurar TURN (§5.8) |
| El panel no muestra un campo nuevo | Falta su valor en `DEFAULTS`, o es una lista de objetos sin plantilla en `TPL` | `admFields`, `TPL` |
| Cambié `DEFAULTS` y el juego no lo usa | Hay un valor guardado (`pf_cfg`) que lo sobrescribe | Borrar `pf_cfg` o «Valores de fábrica» |
| Un texto aparece con `{llaves}` | Falta pasar la variable a `tx()` | Llamada a `tx` |
| Foto/imagen no se ve en otros | Excede 40 000 caracteres o formato no permitido (`okData`) | `fileToData`, `okData` |

## 8. Licencias de terceros
* **PeerJS** — MIT. https://peerjs.com
* **three.js** (r149) — MIT. https://threejs.org (licencia en `lib/three.LICENSE.txt`)
* **qrcode-generator** (Kazuhiko Arase) — MIT. https://github.com/kazuhikoarase/qrcode-generator

## Receta — Motor `bot` (Duelo contra la máquina, v27)

- Nuevo `engine:'bot'` en `DEFAULTS.modes` (campo extra `botLevel`). `hostInit/startGame` añaden al jugador `id:'bot'` (índice 1); el humano es siempre el índice 0 (`histOwner()` devuelve 0).
- Estados: `setup` (pantalla `vBotSetup`, sin teclado: el número vive solo en el papel del jugador) → `play`. En el turno 1 el host llama a `botPropose()` y deja el intento en `H.pending` (público como `pg`).
- El jugador responde con `botReply(f,p)`: valida con el conjunto de candidatos `H.cand` (`botAll`, hasta 700 000 posibles; `botFits` usa `score`). Si no queda ninguno, `H.bad=true` (público `bd`) y la respuesta se rechaza. Con más de 700 000 posibles se usa muestreo aleatorio.
- `botAfterHuman` maneja victoria / última oportunidad; `botBest` implementa el nivel difícil.
- Un dispositivo (`create()` lo trata como solo). Acciones: `botready`, `bfp` (±), `botreply`, `botall`.
- Última oportunidad: `botAfterHuman` respeta `duelLastChance` (si el jugador acierta, la máquina propone una vez más: gana el jugador o empate); `vPlay` muestra el recuadro `botLastBig`.
- Pruebas: `tests/prueba_duelo_maquina.js` y `tests/prueba_duelo_maquina_gana.js`. Al añadir un modo al principio de `DEFAULTS.modes` se desplazan los índices (`modes.N`) que usan las pruebas.
