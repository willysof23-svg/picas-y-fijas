# Picas y Fijas

Juego de adivinar un número secreto (3 a 7 cifras). Se juega solo contra la máquina, **contra la máquina como rival (tú anotas tu número en un papel)**, en dos, o en grupo por turnos,
en un mismo celular o **cada uno desde su celular con solo un enlace (sin cuentas)**.

**Jugar:** https://willysof23-svg.github.io/picas-y-fijas/

## Cómo jugar en línea
1. El anfitrión abre el juego, elige «Grupo por turnos» → «En línea» y pulsa **Invitar amigos** (QR, WhatsApp o copiar enlace).
2. Los demás abren el enlace y entran directo a la sala (nombre + avatar o su propia foto).
3. El anfitrión pulsa «Empezar».

## Documentación
| Documento | Para quién | Contenido |
|---|---|---|
| [Especificaciones funcionales](docs/ESPECIFICACIONES_FUNCIONALES.md) | Todos | Qué es el proyecto, **todos los archivos** (dónde están, qué hacen, cómo se integran), modos, pantallas, red, datos |
| [Manual del administrador](docs/MANUAL_ADMINISTRADOR.md) | Quien personaliza el juego | Cómo cambiar reglas, textos, colores, frases, sonidos, confeti, imágenes y modos **sin programar** |
| [Guía del desarrollador](docs/GUIA_DESARROLLADOR.md) | Quien mantiene el código | Arquitectura, recetas de mantenimiento, publicación, diagnóstico |
| [Pruebas](tests/README.md) | Quien modifica el código | Cómo correr las pruebas automáticas |

## Administrador (resumen)
Toca 5 veces seguidas el título «Picas y Fijas» en el inicio: aparece **⚙️ Administrar**. Los cambios se guardan en ese dispositivo;
con «Exportar/Importar» se llevan a otro. Los invitados ven la configuración del anfitrión de la sala.

## Archivos
```
index.html         el juego completo (generado; es lo que se publica)
src/game.html      código fuente documentado
lib/               PeerJS (conexión directa), qrcode-generator y three.js (intro 3D)
build.py           genera index.html:  python3 build.py
docs/              manuales
tests/             pruebas automáticas
```

## Notas
La conexión entre celulares es directa (WebRTC, PeerJS) y usa el servidor público gratuito de PeerJS solo para presentarlos.
En algunas redes móviles muy restrictivas puede no conectar; probar con wifi.
Licencias de las librerías incluidas: PeerJS (MIT), qrcode-generator (MIT), three.js (MIT).
