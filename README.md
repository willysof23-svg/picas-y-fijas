# Picas y Fijas

Juego de adivinar un número secreto (3 a 7 cifras). Se juega solo contra la máquina, en dos, o en grupo
por turnos, en un mismo celular o **cada uno desde su celular con solo un enlace** (sin cuentas).

## Cómo jugar en línea
1. El anfitrión abre el juego, elige «Grupo por turnos» → «En línea» y pulsa **Invitar amigos**.
2. Los demás abren el enlace (o escanean el QR) y entran directo a la sala.
3. El anfitrión pulsa «Empezar».

## Administrador
Toca 5 veces seguidas el título «Picas y Fijas» en el inicio: aparece el botón de administración
(reglas, modos, frases, sonidos, confeti, imágenes…). Se guarda en ese dispositivo; con
«Exportar/Importar» se lleva a otro. Los invitados ven la configuración del anfitrión de la sala.

## Archivos
- `index.html`: el juego completo (un solo archivo, es lo que se publica).
- `src/game.html`: el código del juego, documentado. `lib/`: PeerJS y qrcode-generator (MIT).
- `build.py`: `python3 build.py` regenera `index.html` a partir de `src/` y `lib/`.

## Notas
La conexión entre celulares es directa (WebRTC, PeerJS) y usa el servidor público gratuito de PeerJS
solo para presentarlos. En algunas redes móviles muy restrictivas puede no conectar.
