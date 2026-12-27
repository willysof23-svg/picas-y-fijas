# Picas y Fijas — Manual de especificaciones funcionales

> Versión del documento: corresponde a la **versión 28 del juego** (27 dic 2026). Historial de versiones: 19-20 historial separado; 21 exportar/importar con imágenes; 22 intro de guerreros; 23 botón Compartir; 24 efecto 3D; 25 dados 3D; 26 intro 3D real; 27 Duelo contra la máquina; 28 aviso de «última oportunidad»..
> Documentos hermanos: [Manual del administrador](MANUAL_ADMINISTRADOR.md) · [Guía del desarrollador](GUIA_DESARROLLADOR.md)

---

## 1. ¿Qué es y para qué sirve?

**Picas y Fijas** es un juego para adivinar un número secreto (de 3 a 7 cifras, sin repetir dígitos por defecto).
Después de cada intento el juego responde con dos datos:

| Dato | Significado | Ejemplo con secreto `4271` e intento `4712` |
|---|---|---|
| **Fija (F)** | Un dígito correcto **en su posición** | el `4` está bien ubicado → **1 F** |
| **Pica (P)** | Un dígito correcto **en otra posición** | el `7`, el `1` y el `2` están, pero mal ubicados → **3 P** |

Se gana al lograr **todas las fijas** (por ejemplo `4 F` con 4 cifras).

El juego está pensado para ser **divertido y vistoso** (avatares que «cargan» el número y se burlan o celebran,
confeti, sonidos, vibración, frases según la situación) y **totalmente parametrizable** desde un panel de administración,
sin tocar el código.

### 1.1 Dónde vive el proyecto

| Lugar | Dirección / ruta | Para qué |
|---|---|---|
| **Página pública del juego** (la que se comparte) | https://willysof23-svg.github.io/picas-y-fijas/ | Jugar desde cualquier celular o computador, sin cuentas |
| **Repositorio en GitHub** (el código) | https://github.com/willysof23-svg/picas-y-fijas | Guardar y versionar el código; GitHub Pages publica desde aquí |
| **Versión dentro de la plataforma de Claude** | https://claude.ai/artifact/S9AY33gn3ELNX9eqE4eLXz | Segunda copia del mismo `index.html`; requiere cuenta de Claude |
| **Copia de trabajo (entorno en la nube de Claude)** | `/home/user/picas-y-fijas` | Donde se edita y prueba; **desaparece** cuando se cierra el entorno. Lo que vale es lo que está en GitHub |
| **En tu PC** | *No existe una copia automática.* | Para tenerla: en GitHub pulsa **Code → Download ZIP** y descomprime. Cualquier carpeta sirve; el juego se puede abrir haciendo doble clic en `index.html` |

---

## 2. Mapa de archivos del proyecto

```
picas-y-fijas/
├── index.html                       ← EL JUEGO (generado, un solo archivo). Es lo que se publica.
├── README.md                        ← Presentación breve del proyecto.
├── .nojekyll                        ← Marca para que GitHub Pages sirva los archivos tal cual.
├── build.py                         ← Script que genera index.html a partir de src/ y lib/.
├── src/
│   └── game.html                    ← CÓDIGO FUENTE del juego (HTML + CSS + JavaScript, documentado).
├── lib/
│   ├── peerjs.min.js                ← Librería de conexión directa entre celulares (WebRTC).
│   ├── qrcode.js                    ← Librería que dibuja el código QR.
│   ├── three.min.js                 ← three.js r149: dibuja el intro en 3D real (MIT).
│   └── three.LICENSE.txt            ← Licencia de three.js.
├── docs/
│   ├── ESPECIFICACIONES_FUNCIONALES.md   ← Este documento.
│   ├── MANUAL_ADMINISTRADOR.md           ← Cómo personalizar el juego sin programar.
│   └── GUIA_DESARROLLADOR.md             ← Cómo mantener y ampliar el código.
└── tests/
    ├── README.md                    ← Cómo correr las pruebas automáticas.
    ├── servidor_peer.js             ← Servidor local de conexión (solo para pruebas).
    ├── prueba_sala_en_linea.js      ← Prueba: anfitrión + 2 invitados por enlace, turnos, reacciones.
    ├── prueba_fotos_config_admin.js ← Prueba: fotos, configuración del anfitrión, administrador.
    ├── prueba_historial.js          ← Prueba: historial separado («Mis intentos» / «Los demás»).
    ├── prueba_exportar_imagenes.js  ← Prueba: Exportar/Importar con imágenes.
    ├── prueba_intro.js              ← Prueba: intro de guerreros (2D y 3D), frecuencia, salto.
    ├── prueba_compartir_juego.js    ← Prueba: botón «Compartir este juego».
    ├── prueba_3d.js                 ← Prueba: efecto 3D y dados.
    ├── prueba_duelo_maquina.js      ← Prueba: Duelo contra la máquina (3 niveles, respuestas de fijas y picas).
    ├── prueba_duelo_maquina_gana.js ← Prueba: última oportunidad de la máquina (gana / empate).
    └── rojo.png                     ← Imagen de ejemplo para las pruebas de fotos.
```

### 2.1 Qué hace cada archivo, para qué sirve y cómo se relaciona

| Archivo | Qué hace | Para qué sirve | Se relaciona con |
|---|---|---|---|
| `index.html` | Contiene **todo** el juego en un solo archivo: el código de `src/game.html` más las tres librerías de `lib/` pegadas al final. | Es el único archivo que necesita el navegador. GitHub Pages lo publica; también se puede abrir directo desde el computador. | **Se genera** con `build.py`. **No se edita a mano**: se perdería al regenerar. |
| `src/game.html` | El código fuente: estilos (CSS), configuración de fábrica (`DEFAULTS`), motor, red, efectos, pantallas, panel de administración y arranque. Está dividido en **9 secciones** numeradas y comentado función por función. | Aquí se hace todo el mantenimiento del juego. | Es la **entrada** de `build.py`. Usa `window.peerjs` y `qrcode` que aportan los archivos de `lib/`. |
| `lib/peerjs.min.js` | Librería PeerJS 2.x (licencia MIT), ya compilada. | Permite que los celulares se conecten **directamente entre sí** (WebRTC) en las salas en línea. Solo usa un servidor público para «presentarlos». | `build.py` la pega dentro de `index.html`. La usa la función `p2pJoin()`. |
| `lib/qrcode.js` | Librería qrcode-generator (licencia MIT). | Dibuja el código QR de invitación en la sala de espera. | `build.py` la pega dentro de `index.html`. La usa `qrUrl()`. |
| `build.py` | Script de Python 3 muy corto. Lee `src/game.html`, lee las dos librerías, quita su mapa de depuración y las inserta antes de `</body>`. | Producir el `index.html` final. Se ejecuta con `python3 build.py`. | Lee `src/` y `lib/`; escribe `index.html`. |
| `README.md` | Presentación corta, cómo jugar y cómo entrar al administrador. | Es lo primero que ve quien abre el repositorio en GitHub. | Enlaza a los manuales de `docs/`. |
| `.nojekyll` | Archivo vacío. | Evita que GitHub Pages procese el sitio con Jekyll (no hace falta para un HTML simple). | Solo lo lee GitHub Pages. |
| `docs/*.md` | Los tres manuales. | Documentación para usuarios, administradores y desarrolladores. | GitHub los muestra formateados. |
| `tests/*` | Pruebas automáticas de la sala en línea. | Comprobar que cambios futuros no rompen lo que ya funciona. | Abren `index.html` con un navegador automático (Playwright) y un servidor PeerJS local. |

### 2.2 Cómo se integran las piezas (flujo de trabajo y publicación)

```
   (1) Se edita            (2) Se genera              (3) Se sube               (4) Se publica
 ┌────────────────┐     ┌───────────────────┐     ┌───────────────────┐     ┌──────────────────────┐
 │ src/game.html  │──┐  │                   │     │  git push a la    │     │ GitHub Pages sirve   │
 └────────────────┘  ├─▶│ python3 build.py  │────▶│  rama «main» del  │────▶│ index.html en        │
 ┌────────────────┐  │  │  ⇒ index.html     │     │  repositorio      │     │ willysof23-svg.      │
 │ lib/*.js       │──┘  │                   │     │                   │     │ github.io/picas-y-…  │
 └────────────────┘     └───────────────────┘     └───────────────────┘     └──────────────────────┘
```

* Los **cambios de contenido** (frases, colores, reglas, modos, sonidos…) **no pasan por este flujo**: se hacen desde el
  panel de administración y se guardan en el navegador (ver §7).
* Solo los **cambios de código** (una función nueva, un tipo de modo nuevo…) requieren editar `src/game.html`, regenerar
  y subir.

---

## 3. Modos de juego

El juego trae **4 motores** de partida (`solo`, `duel`, `group` y `bot`). Sobre cada motor el administrador puede crear **modos** con sus propias reglas
(ver Manual del administrador). De fábrica hay 4 modos activos y 2 de ejemplo apagados.

| Modo (id) | Motor | Jugadores | Cómo se juega |
|---|---|---|---|
| **Contra la máquina** (`solo`) | `solo` | 1 | La máquina elige el secreto. El jugador intenta hasta acertar. Guarda su **récord** (menos intentos) por cantidad de cifras en el dispositivo. |
| **Dos jugadores** (`duel`) | `duel` | 2 exactos | Cada jugador escribe **su propio** secreto sin que el otro lo vea y luego se turnan para adivinar el del rival. Con **«última oportunidad»** activa, si el primero acierta, el segundo juega un último intento: si también acierta, hay **empate**. |
| **Grupo por turnos** (`group`) | `group` | 1 a 40 (ajustable) | La máquina elige **un** secreto. Los jugadores intentan por turnos; **gana el primero que acierta**. |
| **Duelo contra la máquina** (`vsbot`) | `bot` | 1 | La máquina es el segundo jugador: el jugador **anota su número en un papel** y le dice a la máquina las fijas y picas de cada intento; a la vez intenta adivinar el de la máquina. Quien acierta primero deja a la otra una última oportunidad (justicia por ronda): si falla gana el primero, si acierta es empate. Ver el anexo al final. |
| Modo relámpago (`relampago`, apagado) | `group` | — | Ejemplo: 3 cifras, 10 s por turno. |
| Modo experto (`experto`, apagado) | `solo` | — | Ejemplo: más cifras, pocos intentos. |

### 3.1 Dónde se juega (por modo)

* **En este dispositivo (local):** todos usan el mismo celular o pantalla, por turnos; cada jugador se agrega con nombre y avatar.
* **En línea:** cada persona usa su propio celular. Uno es el **anfitrión** y crea la sala; los demás entran con un
  enlace o código. Opcionalmente el anfitrión activa **pantalla «TV»**: ese dispositivo no juega y solo muestra el número
  oculto («?») y los intentos de todos.
* Los modos **solo** y **Duelo contra la máquina** siempre son locales (un jugador y un dispositivo).

### 3.2 Reglas parametrizables (pestaña «Reglas» y por modo)

| Regla | De fábrica | Significado |
|---|---|---|
| Cifras mínimas / máximas / iniciales | 3 / 7 / 4 | Rango que el jugador puede elegir (tope absoluto 10). |
| Permitir dígitos repetidos | No | Si se permiten, el cálculo de picas y fijas sigue siendo correcto. |
| El secreto puede empezar por 0 | Sí | |
| Duelo: última oportunidad | Sí | Ver «Dos jugadores». |
| Pistas por jugador | 1 | Una pista revela **un dígito que NO está** en el secreto; la ven todos. |
| Máximo de jugadores | 40 | Por sala. |
| Intentos máximos por jugador | 0 (ilimitados) | Si todos agotan sus intentos, la partida termina sin ganador. |
| Segundos por turno | 0 (sin límite) | Al vencer, el turno salta al siguiente y se avisa. |
| Orden de turnos (grupo) | Por llegada | O **al azar en cada partida** (con aviso «🎲 Orden sorteado: …»). |

Las reglas se **congelan al empezar cada partida**: cambiar la configuración no afecta una partida en curso.
Cada modo puede **sobrescribir** estas reglas (un `0`/`-1`/«Heredar» significa «usar la regla general»).

---

## 4. Pantallas y flujo del usuario

```
 Inicio ──▶ (elige modo) ──▶ Configuración de partida ──▶ Sala de espera ──▶ [Secretos (solo duelo)] ──▶ Juego ──▶ Fin
   │              └─ Solo: nombre+avatar → juega directo
   └─▶ «Unirme con código» ──▶ Pantalla de unirse ──▶ Sala de espera (invitado)
   └─▶ «⚙️ Administrar» (si eres administrador) ──▶ Panel de administración
```

| Pantalla | Función de código | Qué ofrece |
|---|---|---|
| **Inicio** | `vHome` | Tarjetas de modos activos, «Unirme con código», avisos, «¿Cómo se juega?», botón de administración, línea de versión al pie. |
| **Configuración de partida** | `vMode` | Elegir cifras (− / +), dónde se juega (local / en línea) y la opción TV. |
| **Unirse** | `vJoin` | Escribir el código de sala + perfil. Si se llegó por un enlace `#CÓDIGO`, el código ya viene escrito. |
| **Sala de espera** | `vLobby` | Código, QR, **Invitar amigos / WhatsApp / Copiar enlace**, lista de jugadores, «Empezar». En local, agregar jugadores. |
| **Secretos (duelo)** | `vSetup` | Cada jugador escribe su secreto (en local, «pasa el celular»). |
| **Juego** | `vPlay` | Teclado numérico, historial de intentos con F y P, turno, reloj, pistas, notas, reacciones, escena del avatar. |
| **Fin** | `vDone` | Ganador / empate / nadie, número secreto, récord (solo), marcador de victorias, «Jugar otra vez». |
| **Administración** | `vAdmin` | Ver el Manual del administrador. |

### 4.1 Elementos de la pantalla de juego

* **Historial:** cada intento con nombre/avatar, número y pastillas `F` / `P`.
* **Leyenda F/P** (opcional).
* **Pistas 💡:** botón que gasta una pista y revela un dígito que no está; la lista de pistas la ve todo el grupo.
* **Notas 📝:** bloc personal (no afecta la partida). Cada toque sobre un dígito cambia: sin marca → ❌ «no está» → ✅ «sí está» → sin marca. Incluye un desplegable «¿Cómo uso las notas?» con ejemplo.
* **Reacciones:** emojis que flotan en la pantalla de todos (y pueden disparar sonido/confeti).
* **Reloj de turno** y aviso de turno saltado, si hay límite de tiempo.
* **Escena del avatar:** al enviar un intento, el avatar de quien jugó aparece «cargando» el número casilla por casilla y luego reacciona (celebra, se burla, tiembla, gira…) con una frase y una expresión según la **situación** (§6).

---

## 5. Red: cómo juegan varios celulares

### 5.1 Dos transportes con la misma interfaz

El resto del juego solo conoce un objeto `net` con `emit(tema, datos)`, `on(tema, función)`, `onPeers(función)` y `leave()`.
Quien lo construye depende de dónde corre la página:

| | **Página libre** (GitHub Pages) — la principal | **Plataforma de Claude** |
|---|---|---|
| Detección | `STANDALONE = !(window.claude && window.claude.use)` | `window.claude` existe |
| Transporte | **PeerJS / WebRTC** (`p2pJoin`) | Capacidad `room` de la plataforma |
| Quién puede jugar | **Cualquiera con el enlace**, sin cuentas | Solo personas con cuenta de Claude y permiso de Colaborador |
| Administrador | 5 toques al título; se guarda en el dispositivo | Rol Editor/Propietario; se guarda en la base de datos compartida |
| Fotos / imágenes | Se guardan como texto `data:` en el dispositivo y viajan por la red | Se suben a la capacidad `assets` |

### 5.2 Topología y roles

* **Estrella:** los invitados solo hablan con el **anfitrión**. El anfitrión es la **autoridad**: guarda el secreto, valida
  cada jugada y publica el estado. Los invitados nunca ven el secreto antes de tiempo.
* **Código de sala:** 4 caracteres (configurable) sin letras confusas (`i, l, o, 0, 1`). El nombre interno es
  `picasyfijas-` + código. Si el código ya está ocupado en el servidor público, el juego prueba hasta 5 códigos distintos.
* **Invitación:** el enlace `…/picas-y-fijas/#CÓDIGO` abre directo la pantalla de unirse con el código escrito.
  El QR contiene ese mismo enlace. Botones: compartir del sistema (`navigator.share`), WhatsApp (`wa.me`) y copiar.

### 5.3 Mensajes entre celulares

| Tema | De → A | Contenido | Quién lo procesa |
|---|---|---|---|
| `join` | invitado → anfitrión | `{pid, n (nombre), a (avatar), ph (foto, opcional)}` | `hook()` → `addPlayer()`; se repite cada 2 s hasta aparecer en la lista |
| `secret` | invitado → anfitrión | `{pid, s}` (duelo) | `setSecret()` |
| `guess` | invitado → anfitrión | `{pid, g}` | `doGuess()` |
| `hint` | invitado → anfitrión | `{pid}` | `doHint()` |
| `react` | cualquiera → todos (el anfitrión retransmite) | `{e (emoji), a (avatar)}` | `floatReact()` + `reactFx()` |
| `state` | anfitrión → invitados | Estado **público** de la partida (`pub()`), sin el secreto | `onState(parse(...))`; se reenvía cada 3 s como «latido» y en cada cambio |
| `photos` | anfitrión → invitados | Mapa ficha → foto de los jugadores | Se guardan en `PH` |
| `cfg` | anfitrión → invitados (página libre) | La configuración vigente del anfitrión (+ imágenes usadas) | `applyOverrides()` (temporal; se revierte al salir) |

### 5.4 Seguridad y validación (lo que llega por red nunca se confía)

* `parse()` valida y recorta **todo** estado recibido; `avOk()`/`okData()` validan avatares e imágenes (formato, tamaño);
  los nombres se limpian (`clean()`); todo texto se escapa (`esc()`) antes de mostrarse como HTML.
* El anfitrión valida cada jugada: turno correcto, número válido, intentos disponibles.
* Reconexión: el invitado reintenta unirse cada 2 s y reconecta si se cae el canal; el anfitrión reabre su conexión con el servidor.
* Si el anfitrión sale, envía `state: closed` y los invitados vuelven al inicio con un aviso.

### 5.5 Límites conocidos de la conexión directa

* Usa el servidor público gratuito de PeerJS **solo** para presentar los celulares; no tiene garantía de disponibilidad.
* No incluye servidor TURN: en algunas redes móviles muy restrictivas (CGNAT estricto, firewalls) dos celulares pueden
  no lograr conectarse. Alternativa: usar wifi, o configurar un servidor propio (pestaña **En línea**: servidor, puerto, ruta).
* Si el anfitrión cierra la pestaña, la sala termina (no hay servidor que la conserve).

---

## 6. Motor de «situaciones» (frases, expresiones y efectos)

Tras cada intento, el juego recorre la lista de **situaciones** de arriba hacia abajo. Gana la **primera** que cumple sus
condiciones **y** pasa su probabilidad. La situación define: frases, expresiones (emojis o imágenes), animación del avatar,
sonido, vibración y confeti, además del tiempo que permanece la escena.

* **Condiciones** (`when`): lista de comparaciones `dato operador valor`, combinadas con «todas» o «alguna».
  Datos disponibles: fijas, picas, fijas+picas, cifras, fijas que faltan, cifras sin pista, nº de intento del jugador,
  nº de intento de la partida, racha sin fijas, mejoró su mejor jugada, es la mejor jugada hasta ahora, modo grupo, cantidad de jugadores.
  Operadores: `= ≠ > ≥ < ≤` y «es múltiplo de».
* **Situaciones «base»** (marcadas): definen el resultado básico (acierto total, revuelto, casi gana, buena, algo, nada). Las demás
  (primer intento, nuevo líder, racha mala, mejora, partida larga) son «extras» que, con valores `auto`, **heredan** el sonido,
  animación y confeti de la jugada base que corresponda.
* Si la función «Frases de situación» está apagada, solo se usan las situaciones base.
* Valores de fábrica: 11 situaciones con 4 a 11 frases y 3 a 7 expresiones cada una.

---

## 7. Datos que se guardan y dónde

### 7.1 En el navegador de cada persona (`localStorage`)

| Clave | Contenido | Quién la escribe |
|---|---|---|
| `pf_cfg` | Configuración personalizada (**solo las diferencias** frente a los valores de fábrica) | Panel de administración |
| `pf_admin` | `1` si el administrador está activado en este dispositivo | 5 toques al título / `#admin` |
| `pf_lib` | Imágenes subidas por el administrador (id → imagen `data:`) | Panel de administración |
| `pf_name`, `pf_av` | Último nombre y avatar usados | Formulario de perfil |
| `pf_ph` | Foto propia del jugador (`{ficha, imagen}`) | Botón «sube tu propia foto» |
| `pf_best<N>` | Récord personal en modo solo con `N` cifras | Fin de partida solo |

> Consecuencia importante: **la configuración del administrador vive en su navegador**. Para llevarla a otro dispositivo se usa
> «Exportar/Importar». En una sala en línea, **todos usan la configuración del anfitrión** mientras dura la sala.

### 7.2 En la plataforma de Claude (solo esa versión)

* Documento `config/main` de la base de datos (`{json, ts}`): configuración compartida; solo escribe un Editor/Propietario.
* Capacidades declaradas: `room`, `user`, `db`, `assets`.

---

## 8. Arquitectura interna de `src/game.html`

| Sección | Contenido | Funciones/objetos principales |
|---|---|---|
| **1. Estilos** | CSS con variables (`--bg`, `--ac`…) que rellena `applyTheme()`. Animaciones, tablero, teclado, escena, panel. | clases `.card`, `.big`, `.keys`, `.slots`, `.sav`, `.adm`… |
| **2. Configuración** | `DEFAULTS`: **todo** lo parametrizable con su valor de fábrica. | `brand, theme, rules, modes, online, players, features, reactions, timing, confetti, haptics, sounds, events, situations, notices, texts` |
| **3. Utilidades** | Apoyo: copias, validaciones, fusión y limpieza de configuración, estado global `A`, modos. | `clone, pick, esc, tx, mergeCfg, diffCfg, sane, buildCfg, applyTheme, modeDef, rulesOf, featOn` |
| **4. Motor** | Reglas puras del juego (corre en el anfitrión). | `newSecret, score, validNum, hostInit, startGame, setSecret, doGuess, doHint, advance, skipTurn, pub, parse` |
| **5. Red** | Sala en línea, ambos transportes. | `hook, bcast, sendJoin, sendPhotos, sendCfg, onState, leave, p2pJoin, fileToData` |
| **6. Efectos** | Sonido, vibración, confeti, escena del avatar, cuenta regresiva, reacciones. | `tone, playDef, sfx, hap, burst, fire, resolveFx, showStage, fxGuess, fxWin, countdown, floatReact` |
| **7. Vistas** | Cada función devuelve el HTML de una pantalla. | `vHome, vMode, vJoin, vLobby, vSetup, vPlay, vDone, render` |
| **8. Administración** | Panel generado **solo** a partir de `DEFAULTS`. | `vAdmin, admFields, admField, admCollection, admColOp, admImport*, admSave, bindAdmin` |
| **9. Acciones y arranque** | Un único oyente de clics despacha por `data-act`; arranque y detección de plataforma. | `act, create, joinRoom, submitGuess, boot, platform` |

### 8.1 Flujo de una jugada (de punta a punta)

1. El jugador toca los dígitos (`key`) y confirma → `submitGuess(g)`.
2. **Local o anfitrión:** `doGuess(pid,g)` valida, calcula `score()`, guarda en el historial y decide si hay ganador o `advance()` al siguiente turno.
   **Invitado:** `net.emit('guess')` → llega al anfitrión → mismo `doGuess`.
3. El anfitrión llama `sync()`: arma `pub()` (estado público compacto), lo parsea para su propia vista y lo **difunde** (`state`).
4. Cada dispositivo recibe el estado (`onState`) y `render()` repinta; si hay un intento nuevo, `fxGuess()` lanza la escena y los efectos elegidos por `resolveFx()`.

---

## 9. Requisitos y compatibilidad

* Navegadores modernos (Chrome, Edge, Safari, Firefox) en celular y computador. Diseñado primero para pantalla de celular; modo TV para pantalla grande.
* No requiere instalar nada ni cuentas. Sin servidor propio.
* Sonido con WebAudio, vibración con la API Vibration (si el dispositivo la tiene), fotos con `canvas`.
* Se puede abrir sin internet para los modos **locales**; la sala en línea necesita internet.
* Idioma: español (todos los textos se pueden cambiar desde el administrador).

## 10. Pruebas realizadas y lo que falta probar

* **Automatizadas** (carpeta `tests/`): sala de 3 navegadores conectados por WebRTC real con un servidor PeerJS local (entrar por enlace,
  turnos, historial idéntico, reacciones, fotos, configuración del anfitrión, cierre de sala), y pruebas del administrador.
* Modo «Duelo contra la máquina» y pruebas de regresión completas (`prueba_duelo_maquina.js`, `prueba_duelo_maquina_gana.js`, más las anteriores) en cada versión.
* **Pendiente de verificar en el mundo real:** conexión entre celulares reales por redes móviles distintas contra el servidor público de PeerJS.


---

## Anexo: Intro «guerreros ancestrales» (v22)

* **Qué es:** pantalla de entrada a pantalla completa (`#intro`) con luna, guerreros, antorchas, brasas, tambores y un golpe final con el título.
* **Dónde está:** `src/game.html`, sección **6b. INTRO** (`introWanted`, `introPlay`), estilos `#intro…`, parámetros en `DEFAULTS.intro` (pestaña «🔥 Intro»).
* **Cómo se integra:** `boot()` llama a `introPlay()` si `introWanted()`; el administrador tiene el botón «▶ Ver el intro ahora» (`introplay`).
* **Sin archivos externos:** se dibuja con canvas 2D y suena con WebAudio (tambores, trompeta, estruendo sintetizados).
* **Reglas de aparición:** `enabled`, `frequency` (sesión/siempre/dispositivo), `showOnInvite`; `?intro=1` lo fuerza; los navegadores automáticos (`navigator.webdriver`) no lo ven, para no estorbar a las pruebas.
* **Sonido:** requiere un toque inicial (política de los navegadores); sin sonido arranca solo.

## Anexo: Efecto 3D (v24)

* **Qué hace:** botones y teclas con volumen (se «hunden» al pulsarlos), tarjetas con grosor, casillas de números en relieve, dígitos que giran como monedas al revelarse, título en relieve, avatar ganador que gira, y las tarjetas grandes (modos de juego, pantalla de victoria) que **se inclinan** hacia el dedo o el puntero.
* **Cómo está hecho:** solo CSS 3D (`perspective`, `rotateX/Y`, sombras sólidas) y un pequeño oyente `tilt3d()`. No usa librerías ni archivos, así que no pesa.
* **Parámetros:** `theme.depth3d` (activar/apagar) y `theme.tilt` (grados, 0–20) en la pestaña «🎨 Tema».
* **Se respeta** la opción «reducir movimiento» del dispositivo (sin giros ni inclinación).

## Anexo: Dados 3D del número secreto (v25)

* **Qué hace:** cada cifra del número secreto es un **cubo de seis caras**. Mientras se juega se balancea suavemente mostrando sus costados con «?»; al terminar la partida **rueda y cae** mostrando la cifra.
* **Cómo está hecho:** CSS 3D (`transform-style: preserve-3d`). La función `secretBoxes()` genera `<i>` (cara frontal, con el texto) y cinco `<s>` (costados y fondo). No usa librerías.
* **Parámetros:** `features.dice3d` (Funciones) y `theme.depth3d` (Tema). Con cualquiera apagado vuelve la casilla plana.

## Anexo: Intro en 3D real (v26)

* **Qué es:** el intro de guerreros ahora es una **escena 3D (WebGL)** hecha con la librería **three.js**: luna con resplandor, estrellas, colinas, guerreros modelados con formas 3D (piernas, falda, torso, cabeza con ojos de fuego, penacho, lanza, escudo), antorchas con luz que parpadea, brasas, ondas de choque en el suelo y una cámara que avanza y se sacude con los tambores.
* **Archivo nuevo:** `lib/three.min.js` (three.js r149, licencia MIT; su licencia está en `lib/three.LICENSE.txt`). `build.py` lo incluye dentro de `index.html`, que por eso pasó a pesar ~0,9 MB (~0,25 MB al descargarlo comprimido).
* **Código:** función `intro3d()` en la sección 6b de `src/game.html`; `introPlay()` la usa si `intro.mode3d` está activo y hay WebGL.
* **Respaldo:** si no hay WebGL, si falla a mitad de camino o `mode3d` está apagado, se usa el intro 2D anterior. Si el equipo va lento (más de 45 ms por fotograma al inicio) baja la resolución una vez.
* **Misma línea de tiempo y sonido** que el 2D (tambores, trompeta, golpe final).

## Anexo — Modo «Duelo contra la máquina» (versión 27)

La máquina actúa como un segundo jugador. Reglas:

1. Antes de empezar, el juego **le pide al jugador que anote su número secreto en un papel** (o en las notas de su celular). El juego **nunca pide ni guarda** ese número: la máquina no puede verlo.
2. Se juega por turnos. En su turno el jugador intenta adivinar el número secreto de la máquina (como siempre).
3. En el turno de la máquina, esta propone un número y el jugador le dice cuántas **fijas** y **picas** tiene comparándolo con su papel (botones − / +, o «¡Lo adivinó!»).
4. Si la respuesta no cuadra con las anteriores (ningún número posible), el juego avisa «revisa tu papel» y pide corregir.
5. Final: gana quien acierte primero, pero **ambos tienen la misma oportunidad por ronda**: si el jugador acierta primero, un recuadro avisa «la máquina tiene una última oportunidad»; si ella falla gana el jugador (con fiesta), si acierta es **empate**. Se controla con la regla `duelLastChance`; apagada, gana quien acierta primero al instante.
6. Niveles (admin, campo `botLevel` del modo): **fácil** (35 % de las jugadas son al azar), **normal** (siempre propone un número compatible con lo respondido), **difícil** (elige entre los compatibles el que más información da).
7. Respeta cifras (3 a 7), dígitos repetidos y cero inicial. Un solo dispositivo; el historial «Los demás» muestra los intentos de la máquina.
