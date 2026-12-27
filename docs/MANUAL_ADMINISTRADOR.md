# Picas y Fijas — Manual del administrador

Este manual explica, **paso a paso y sin programar**, cómo personalizar el juego: cambiar textos, colores, reglas,
frases, sonidos, confeti, imágenes, crear modos nuevos y más.

> Documentos hermanos: [Especificaciones funcionales](ESPECIFICACIONES_FUNCIONALES.md) · [Guía del desarrollador](GUIA_DESARROLLADOR.md)

---

## 1. Antes de empezar: dónde se guardan tus cambios

| Versión del juego | Cómo entras al administrador | Dónde se guardan los cambios | A quién le aplican |
|---|---|---|---|
| **Página pública** (https://willysof23-svg.github.io/picas-y-fijas/) | **Toca 5 veces seguidas el título «Picas y Fijas»** en la pantalla de inicio. Aparece un aviso «Modo administrador activado ⚙️» y el botón **⚙️ Administrar**. | **En el navegador de ese dispositivo** | A las **salas que tú crees** (tus invitados ven tu configuración mientras estén en tu sala) y a tus partidas locales |
| **Dentro de la plataforma de Claude** | Entras con una cuenta con rol **Editor o Propietario**; el botón **⚙️ Administrar** aparece solo. | En la base de datos de la página | A **todos** los jugadores de esa versión |

Cosas importantes que debes saber:

1. **Tus cambios no viajan solos a otro celular o computador** en la página pública. Si quieres usar la misma configuración en otro
   dispositivo, usa **Exportar / Importar** (ver §5).
2. **Los invitados de tu sala ven tu configuración**: textos, frases, colores y reglas que tú tengas al crear la sala. Cuando salen
   de la sala, vuelven a la suya.
3. Si borras los datos del navegador (historial, «borrar datos del sitio»), **se pierde** la configuración guardada en él.
   Por eso conviene **exportar una copia de seguridad** de vez en cuando (§5).
4. **Solo se guardan las diferencias** con los valores de fábrica. Así, cuando el desarrollador agrega mejoras al juego, tú las recibes
   sin perder tus cambios.
5. Siempre puedes volver atrás con **«↩️ Valores de fábrica»**.

### Atajo opcional
Si abres el juego con `#admin` al final de la dirección (`…/picas-y-fijas/#admin`), el modo administrador se activa sin los 5 toques.

---

## 2. Recorrido por el panel

Al pulsar **⚙️ Administrar** ves, de arriba abajo:

1. **← Volver al juego.**
2. **Pestañas** de categorías (abajo se explica cada una).
3. **La tarjeta de edición** de la pestaña elegida.
4. **Tres botones fijos** al pie de la pantalla:

| Botón | Qué hace |
|---|---|
| **💾 Guardar y aplicar** | Guarda lo que cambiaste y lo aplica. Hasta que lo pulses, **nada es definitivo**. |
| **👁️ Probar solo aquí** | Aplica los cambios en este dispositivo **sin guardarlos**, para que los veas antes. Al recargar la página se pierden. |
| **↩️ Valores de fábrica** | Carga la configuración original en el panel. Para que quede de verdad, pulsa luego **Guardar**. |

> Flujo recomendado: cambia → **Probar solo aquí** → vuelve al juego y mira → regresa al panel → **Guardar**.

### 2.1 Cómo se editan las cosas

* **Casillas ✔** activan o apagan una opción.
* **Números** y **texto** se escriben directamente. Un **cuadro de color** abre un selector.
* **Listas de textos** (frases, avatares, expresiones…): **una por línea**. Debajo hay «📁 Importar desde archivo» para añadir
  las líneas de un `.txt`, `.csv` o `.json`.
* **Listas de elementos** (modos, situaciones, sonidos, confeti, reacciones, avisos, condiciones…): cada elemento es una
  **caja plegable**. En su cabecera hay botones:

| Botón | Acción |
|---|---|
| **↑ ↓** | Subir o bajar (el orden importa, sobre todo en las situaciones) |
| **⧉** | Duplicar |
| **▶** | Probar (sonidos y confeti) |
| **🗑** | Borrar |

  Debajo de la lista: **➕ Agregar** (elemento nuevo con valores de ejemplo) y **📥 Importar / 📤 Exportar este listado**.

---

## 3. Qué hace cada pestaña

| Pestaña | Para qué sirve | Ejemplos de cosas que puedes cambiar |
|---|---|---|
| **🏷️ Marca** | Nombre y presentación | Título de la pestaña del navegador, título grande, frase bajo el título, **línea de versión** del pie (déjala vacía para ocultarla) |
| **🔥 Intro** | Pantalla de entrada «guerreros ancestrales» | Encender/apagar, cada cuánto se muestra, sonido y vibración, velocidad, cantidad de guerreros, colores de cielo/fuego/luna, **todas las frases** y el título del golpe final (§4.12) |
| **🎨 Tema** | Apariencia y **efecto 3D** | **Efecto 3D** (botones y teclas con volumen, tarjetas con grosor, el número que gira como moneda) y **cuánta inclinación** tienen las tarjetas al tocarlas (0 = ninguna), todos los colores (fondo, tarjetas, acento, aciertos, errores…), redondeo de esquinas, tipo de letra, ancho de la pantalla, fondo animado |
| **📏 Reglas** | Reglas generales de todas las partidas | Cifras mínimas/máximas/iniciales, dígitos repetidos, cero inicial, última oportunidad del duelo, pistas por jugador, máximo de jugadores, intentos máximos, segundos por turno, **orden de turnos** (por llegada o al azar) |
| **🎮 Modos** | Lista de modos de juego | Activar/apagar modos, renombrarlos, cambiar su ícono y descripción, **crear modos nuevos** con sus propias reglas (ver §4.4) |
| **🌐 En línea** | Salas por internet | Permitir/no permitir en línea, opción pantalla TV, largo y letras del código de sala, tarjeta «Unirme con código», servidor de conexión (avanzado: déjalo vacío) |
| **🧑 Jugadores** | Perfiles | **Permitir fotos propias**, tamaño de la foto, lista de **avatares** (emoji o imágenes), largo máximo del nombre, nombre por defecto |
| **🧩 Funciones** | Interruptores | **Dados 3D** (el número secreto se muestra como dados que ruedan; necesita el efecto 3D de la pestaña Tema), **Compartir este juego** (botón del inicio que manda el enlace del juego por WhatsApp o el menú de compartir), **Historial separado** (cada jugador ve primero solo sus intentos y, con un botón, los de los demás; apágalo para ver todo mezclado), pistas, notas, reacciones, cuenta regresiva, escena del avatar, confeti, sonidos, vibración, marcador de victorias, récord solo, leyenda F/P, «¿Cómo se juega?», frases de situación |
| **😂 Reacciones** | Emojis de reacción | Agregar o quitar emojis; cada uno con su sonido y confeti |
| **⏱️ Tiempos** | Duraciones | Velocidad de la escena del avatar, de la cuenta regresiva, vida de las reacciones, duración de avisos |
| **🎊 Confeti** | Estilos de confeti | Colores, cantidad, fuerza, gravedad, tamaño y segunda ráfaga |
| **📳 Vibración** | Patrones | Secuencias de vibración del celular |
| **🔊 Sonidos** | Efectos de sonido | Volumen general; sonidos con notas, duración, tipo de onda |
| **🎬 Eventos** | Qué se dispara cuándo | Al tocar tecla, escribir dígito, cuenta regresiva, pista, **tu turno**, victoria, empate |
| **💬 Situaciones y frases** | La «inteligencia» de las burlas | Condiciones, frases, expresiones, animaciones y efectos (§4.1) |
| **📢 Avisos** | Tarjetas de anuncio | Reglas de la casa, patrocinadores, avisos, en la pantalla que elijas |
| **📝 Textos** | **Todos** los textos de la interfaz | Botones, mensajes, explicaciones, «¿Cómo se juega?», notas… |
| **💾 Exportar/Importar** | Copias de seguridad | Sacar o cargar toda la configuración (§5) |

> **Regla de oro de los textos:** las palabras entre llaves, como `{name}`, `{n}`, `{order}`, `{url}`, **no se tocan**: el juego las
> reemplaza por nombres, números, etc. Puedes mover la frase o cambiar las demás palabras.

---

## 4. Tutoriales paso a paso

### 4.1 Agregar una frase nueva a una situación existente
1. **⚙️ Administrar → 💬 Situaciones y frases.**
2. Pulsa sobre la situación (por ejemplo **«Casi gana»**) para abrirla.
3. En **Frases (una por línea)** escribe la frase nueva en una línea nueva. Ejemplo: `¡Ya casi lo tienes, no te rindas! 💪`
4. En **Expresiones / emojis (uno por línea)** puedes agregar emojis nuevos.
5. **Guardar.**

### 4.2 Crear una situación nueva (ejemplo: «Segundo intento»)
1. **💬 Situaciones y frases → ➕ Agregar.** Se abre una situación nueva con datos de ejemplo.
2. **Nombre:** `Segundo intento`.
3. **Frases:** `¡Va el segundo, a ver qué tal! 🎯`
4. **Expresiones / emojis:** `😏`
5. Baja a **Condiciones** y pulsa **➕ Agregar**. Elige:
   * **Dato:** «Nº de intento de la partida»
   * **Comparación:** `=`
   * **Valor:** `2`
6. **Probabilidad (0 a 1):** `1` (siempre). Con `0.5` saldría la mitad de las veces.
7. **Animación / sonido / vibración / confeti:** deja **«(heredar de la jugada)»** para que use el efecto que le toque.
8. **Muy importante — el orden:** usa **↑** para **subirla por encima** de las situaciones generales (por ejemplo «Ni una pista»).
   Gana la **primera** de arriba hacia abajo que cumpla sus condiciones.
9. **Guardar** y pruébalo jugando.

Notas:
* **«Se cumple cuando se cumplan: Todas / Alguna»** decide si hacen falta todas las condiciones o basta una.
* Una situación **sin condiciones** se cumple siempre (la de «Ni una pista» está al final por eso: es la «red de seguridad»).
* **«Es jugada de resultado base»** marca las situaciones que definen el resultado básico, de las que las demás heredan efectos. Para una situación extra, déjalo apagado.

**Datos que puedes usar en condiciones:** fijas · picas · fijas+picas · cifras del número · fijas que faltan para ganar ·
cifras sin pista · nº de intento de este jugador · nº de intento de la partida · jugadas previas seguidas sin fijas ·
mejoró su mejor jugada (1/0) · es la mejor jugada hasta ahora (1/0) · modo grupo (1/0) · cantidad de jugadores.
**Comparaciones:** `=  ≠  >  ≥  <  ≤` y «es múltiplo de» (por ejemplo, «Nº de intento de la partida es múltiplo de 5»).

### 4.3 Cambiar colores y nombre del juego
1. **🏷️ Marca:** cambia **Título** y **Parte resaltada**; en **Línea de versión** escribe lo que quieras (o déjala vacía).
2. **🎨 Tema:** pulsa cada cuadro de color y elige. **Acento** es el color amarillo de botones y títulos.
3. **👁️ Probar solo aquí** para ver el resultado, y luego **Guardar**.

### 4.4 Crear un modo de juego nuevo (ejemplo: «Reto rápido»)
1. **🎮 Modos → ➕ Agregar.** (O **⧉ Duplicar** un modo parecido y cámbialo.)
2. Abre el modo y completa:
   * **Título:** `Reto rápido` · **Ícono:** `⚡` · **Descripción:** `Poco tiempo, muchas ganas`
   * **Tipo de juego base:** elige uno: **Solo**, **Duelo** o **Grupo**. Define *cómo* se juega.
3. Reglas propias (un **0** o **«Heredar»** significa «usar lo de la pestaña Reglas»):
   * **Cifras mínimas/máximas/iniciales:** por ejemplo 4 y 4 y 4 para fijar 4 cifras.
   * **Segundos por turno:** `15`.
   * **Intentos máximos:** `8`.
   * **Pistas por jugador:** `0` (en este campo `-1` significa heredar).
   * **Orden de turnos:** «Al azar».
   * **Funciones por modo** (pistas, notas, reacciones, cuenta regresiva, escena, confeti): «Heredar», «Sí» o «No».
4. Marca **Activo.**
5. **Guardar.** Aparece una tarjeta nueva en el inicio.

Recuerda: **el tipo de juego base no se puede cambiar a algo que no existe**. Los tres motores son los únicos «tipos de partida». Con ellos puedes
crear todas las variantes de reglas que quieras.

### 4.5 Subir imágenes (avatares y expresiones)
1. **🧑 Jugadores**, en la lista de **Avatares** (o en una situación, en **Expresiones**).
2. Debajo de la lista pulsa **«🖼️ Subir imágenes»** y elige una o varias (png, jpg, gif, webp o svg).
3. Verás una **miniatura** de cada una con una ✕ para quitarla. Las imágenes se **reducen** automáticamente para ocupar poco espacio.
4. **Guardar.**

Detalles:
* En la lista de texto aparecerán líneas como `img:3f9a…`. Son las imágenes: **no las borres a mano ni las edites**; para quitar una usa la ✕.
* Los **jugadores** pueden subir **su propia foto** al inscribirse (si la opción «Permitir que cada jugador suba su foto» de la pestaña Jugadores está activa).
* Las frases mencionan a un jugador con el ícono 🖼️ en lugar de su foto (por limitación de texto).

### 4.6 Crear un sonido nuevo
1. **🔊 Sonidos → ➕ Agregar.**
2. Dale un **Identificador** corto sin espacios (ej.: `ding`) y un **Nombre**.
3. **Notas (Hz, separadas por coma):** frecuencias. Ejemplo `660, 880` suena como dos notas, la segunda más aguda.
   (Referencia: 440 = La; 523 = Do; 659 = Mi; 784 = Sol; 1046 = Do agudo.)
4. **Pausa entre notas (s):** ej. `0.09` · **Duración (s):** `0.25` · **Volumen (0-1):** `0.14` · **Onda:** seno (sine, suave), cuadrada (square, retro), sierra (sawtooth, áspera) o triángulo (triangle).
5. Pulsa **▶** para escucharlo.
6. Para usarlo: ve a **🎬 Eventos** (o a una **situación** o **reacción**) y elige este sonido en la lista.

### 4.7 Crear un estilo de confeti
1. **🎊 Confeti → ➕ Agregar.** Ponle **Identificador** (ej. `lluvia`).
2. **Colores (#rrggbb, uno por línea):** códigos como `#ffd24a`.
3. **Piezas** (cantidad), **Piezas de la 2.ª ráfaga** (0 = sin segunda) y su **retraso**, **Fuerza de lanzamiento**, **Gravedad**, **Tamaño**.
4. **▶** para verlo.
5. Úsalo en **🎬 Eventos** (victoria, empate), en una **situación** o en una **reacción**.

### 4.8 Agregar reacciones
* **😂 Reacciones → ➕ Agregar**, o **📥 Importar** y pega varios emojis juntos: `🎉 💥 🍕` (cada uno queda como una reacción).
* Cada reacción puede tener un **sonido** y un **confeti** propios.

### 4.9 Crear un aviso (reglas de la casa, patrocinador…)
1. **📢 Avisos → ➕ Agregar.**
2. **Pantalla:** Inicio, Sala de espera, Durante el juego o Fin de partida.
3. **Ícono, Título y Texto** (cada línea del texto es un párrafo).
4. Marca **Activo** y **Guardar.**

### 4.10 Que se juegue solo en un mismo celular, o solo en línea
* **Solo en un mismo celular:** **🌐 En línea →** desmarca **«Permitir modo en línea»**.
* **Limitar jugadores:** **📏 Reglas → Máximo de jugadores** (para todos) o por modo en **🎮 Modos → Máx. jugadores**.
* **Segundos por turno** (para que no se pare el juego si alguien se distrae): **📏 Reglas** (o por modo).

### 4.12 El intro de guerreros (entrada con impacto)
Al abrir el juego aparece una escena: una luna roja, guerreros ancestrales que emergen con lanzas y escudos, antorchas, tambores que aceleran
y un golpe final con el título. Todo se dibuja y suena por código (no usa archivos de imagen ni de sonido).

1. **⚙️ Administrar → 🔥 Intro.**
2. Pulsa **«▶ Ver el intro ahora»**: lo ves con lo que tengas en pantalla, **sin haber guardado**.
3. Cambia lo que quieras:
   * **Mostrar el intro** (apagarlo del todo) y **Cada cuánto se muestra**: *una vez por visita* (recomendado), *siempre* o *solo la primera vez en el dispositivo*.
   * **También a quien llega con un enlace de invitación:** apágalo si prefieres que tus amigos entren directo a la sala.
   * **Intro en 3D real:** los guerreros son figuras 3D con luces, cámara que avanza y antorchas. Si el celular no soporta 3D (WebGL) o se pone lento, pasa solo a la versión dibujada en 2D. Puedes apagarlo si prefieres la versión liviana.
   * **Con sonido:** los tambores y la trompeta necesitan un **toque inicial** («Toca para despertar a los guerreros»), porque los navegadores no dejan sonar nada sin que la persona toque. Si lo apagas, el intro arranca solo y en silencio.
   * **Velocidad**, **Volumen del intro**, **Cantidad de guerreros** (3 a 9) y los **tres colores**.
   * **Frases:** texto de «toca», frase 1, frase 2, **título**, **frase final** y texto de «Saltar».
4. **Guardar.**

Notas:
* Siempre hay un botón **«Saltar ⏭»** arriba a la derecha.
* Para verlo cuando quieras, agrega **`?intro=1`** al final del enlace: `https://willysof23-svg.github.io/picas-y-fijas/?intro=1`.
* Con la opción de «reducir movimiento» del celular activada, se quitan los temblores de pantalla.

### 4.11 Cambiar textos de la interfaz
* **📝 Textos** contiene todos los mensajes: botones, avisos, explicaciones, el «¿Cómo se juega?»…
* Para el texto de «cómo se juega» y de «cómo uso las notas», cada **línea** es un párrafo.
* Mensaje de invitación por WhatsApp: texto **`shareMsg`** (usa `{url}` y `{code}`).

---

## 5. Importar y exportar (copias de seguridad y llevar tu configuración a otro dispositivo)

### 5.1 Copia de seguridad de **toda** la configuración
1. **💾 Exportar/Importar.**
2. En **«Exportar todo»** aparece un texto. **Cópialo** (selecciona todo, Ctrl + C) y guárdalo en un archivo de texto (por ejemplo, `picas-config.txt`) o envíatelo por correo.

> **Las imágenes viajan incluidas.** Si subiste imágenes (avatares, expresiones), el texto exportado las lleva dentro
> (por eso puede ser largo). Al importarlo en otro dispositivo, el aviso dice «Configuración cargada con N imágenes»
> y se ven igual. Cópialo completo, sin recortar.

### 5.2 Restaurar o llevarla a otro dispositivo
1. En el otro dispositivo, activa el administrador (5 toques) → **💾 Exportar/Importar.**
2. En **«Importar todo»**, pega el texto, **o** usa **📁 Archivo .json** para cargar el archivo.
3. Pulsa **Cargar**, revisa el resultado y pulsa **💾 Guardar.**

### 5.3 Importar solo un listado (frases, modos, sonidos…)
En cada lista, abre **«📥 Importar / 📤 Exportar este listado»**:

* **Texto suelto:** una línea = un elemento nuevo. Ejemplo para frases o avatares: pega las líneas y pulsa **Agregar al listado**.
* **JSON:** una lista de elementos. Los campos que falten se completan solos. Ejemplo de una situación mínima:
  ```json
  [{"name":"Racha de 3","phrases":["¡Tres seguidas!"],"badges":["🔥"],
    "when":[{"field":"noFStreak","op":"≥","value":3}]}]
  ```
* **Archivo:** «📁 Archivo» carga un `.txt`, `.csv` o `.json`.
* **Exportar listado:** el botón **«Mostrar listado actual como texto»** vuelca la lista en el cuadro para copiarla.

Reglas al importar: no se duplican líneas de las listas de texto; los identificadores repetidos se renombran solos; si algo no es válido, se corrige o se ignora sin romper el juego.

---

## 6. Preguntas frecuentes

**Cambié algo y no se ve.** ¿Pulsaste **Guardar**? «Probar solo aquí» no es permanente. Si ya guardaste y estás en una sala creada por otra persona, verás **la configuración del anfitrión**, no la tuya.

**Mis invitados no ven mis cambios.** Los ven **si los guardaste antes de crear la sala** (o aplicaste «Probar solo aquí»). La configuración se envía cuando alguien entra a la sala.

**Me equivoqué y el juego quedó raro.** **↩️ Valores de fábrica → Guardar.** Siempre vuelves al original.

**Pulsé Guardar y salió un error de «valor no válido».** Nunca debería romper el juego: los números fuera de rango se corrigen solos.

**¿Dónde está guardado lo que hice?** En el navegador del dispositivo (página pública). Haz una copia con **Exportar**.

**Cambié de celular/computador y no está mi configuración.** Importa tu copia (§5.2).

**¿Cómo quito el modo administrador?** Borra los datos del sitio en el navegador, o usa otro dispositivo; el botón solo aparece en los dispositivos donde lo activaste.

**¿Puedo agregar una función que no existe** (un tipo de partida totalmente distinto, por ejemplo)? Con el panel se combinan las piezas existentes. Una función con **lógica nueva** requiere editar el código (ver la [Guía del desarrollador](GUIA_DESARROLLADOR.md)).

**¿Quién puede entrar a mi administrador?** Quien toque 5 veces el título o use `#admin` en **su propio dispositivo**. Como lo que guarda solo afecta a ese dispositivo (y a las salas que cree), **no puede cambiar tu juego ni el de otros**.

---

## 7. Lista rápida de buenas prácticas

1. **Probar antes de guardar** («👁️ Probar solo aquí»).
2. **Exportar una copia** después de cambios importantes.
3. Cambiar **una cosa a la vez** cuando algo no funcione como esperas.
4. Para situaciones nuevas, cuidar el **orden** (lo más específico arriba, lo general al final).
5. Mantener **las llaves `{ }`** de los textos tal cual.
6. Antes de una reunión grande, hacer una **partida de prueba en línea con 1 o 2 personas**.

## Modo «Duelo contra la máquina»

En **Modos de juego** ya viene creado (id `vsbot`). Puedes: cambiarle título, ícono y descripción; elegir el **Nivel de la máquina** (fácil / normal / difícil); cambiar cifras y reglas como en cualquier modo; apagarlo o crear más copias (tipo «Máquina como rival»). En **Textos** puedes editar el aviso de «Anota tu número en un papel» (`botSetupLines`, `botPrep`) y el resto de frases `bot…`; en **Jugadores** cambias el avatar de la máquina (`botAvatar`) y en Textos su nombre (`botName`). La regla **«Duelo: última oportunidad»** (pestaña Reglas) también aplica aquí: si está activa, quien acierta primero da a la otra parte una última jugada (empate posible); si no, gana al instante. El aviso se edita en el texto `botLastBig`.
