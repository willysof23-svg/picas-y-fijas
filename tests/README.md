# Pruebas automáticas

Comprueban la **sala en línea con conexión directa (WebRTC real)** y la personalización del administrador, usando navegadores
automáticos (Playwright/Chromium) y un servidor PeerJS **local** (sin internet).

## Preparación (una sola vez)
```bash
cd tests
npm init -y
npm install playwright peer
npx playwright install chromium     # si el navegador aún no está instalado
```

## Ejecución
Abre **tres** terminales dentro de `tests/`:

```bash
# 1) servidor de presentación de PeerJS (puerto 9000)
node servidor_peer.js

# 2) servidor web que sirve el juego (puerto 8088), desde la carpeta raíz del proyecto
cd .. && python3 -m http.server 8088

# 3) las pruebas
cd tests
node prueba_sala_en_linea.js
node prueba_fotos_config_admin.js
node prueba_historial.js
node prueba_exportar_imagenes.js     # no necesita el servidor PeerJS
node prueba_intro.js                 # no necesita el servidor PeerJS
node prueba_compartir_juego.js       # no necesita el servidor PeerJS
node prueba_3d.js                    # no necesita el servidor PeerJS
node prueba_duelo_maquina.js           # no necesita el servidor PeerJS
node prueba_duelo_maquina_gana.js      # no necesita el servidor PeerJS
```

Para probar la página ya publicada: `BASE=https://willysof23-svg.github.io/picas-y-fijas/ node prueba_sala_en_linea.js`
(las pruebas fuerzan el servidor local de PeerJS mediante la configuración `pf_cfg`).

## Cómo leer los resultados
* Cada línea `OK` es una comprobación pasada; `FAIL`, una fallida.
* La última línea, `[]`, es la lista de errores de JavaScript de la página: debe estar vacía.

## Qué cubren
| Archivo | Qué comprueba |
|---|---|
| `prueba_sala_en_linea.js` | Crear sala, QR, entrar por `#CÓDIGO`, 3 jugadores, turnos que pasan entre navegadores, historial idéntico, reacción de un invitado |
| `prueba_fotos_config_admin.js` | Foto de invitado visible para el anfitrión; la configuración del anfitrión llega al invitado; cierre de sala; activar administrador con 5 toques; imagen del administrador guardada y persistente |
| `prueba_historial.js` | Historial separado: cada jugador ve solo sus intentos con numeración propia; «Los demás» aparte; modo local sigue al jugador en turno |
| `prueba_exportar_imagenes.js` | Exportar con imágenes en un dispositivo e importar en otro vacío: título e imagen se ven igual; imágenes inválidas y texto basura se rechazan |
| `prueba_intro.js` | Intro (2D y 3D con WebGL, con respaldo 2D): no estorba a navegadores automáticos, `?intro=1`, toque inicial, saltar, fin automático, frecuencia, invitación, sin sonido, pestaña y vista previa del administrador |
| `prueba_compartir_juego.js` | Botón «Compartir este juego»: abre WhatsApp con el enlace del juego sin código de sala; se apaga en Funciones |
| `prueba_3d.js` | Efecto 3D y dados: activo por defecto, inclinación con el puntero, se apaga con `depth3d`/`tilt`/`dice3d`, dado de 6 caras con texto intacto, juego normal |
| `prueba_duelo_maquina.js` | Duelo contra la máquina (3 niveles): avisa del papel, no pide teclear el número, la máquina adivina con respuestas honestas y evita dígitos descartados |
| `prueba_duelo_maquina_gana.js` | Si el jugador acierta primero, la máquina tiene su última oportunidad (aviso claro): si falla gana el jugador, si acierta es empate |

## Qué NO cubren (revisar a mano)
* Celulares reales ni redes móviles distintas (hace falta una prueba manual con 2 personas).
* El servidor público de PeerJS (aquí se usa uno local).
