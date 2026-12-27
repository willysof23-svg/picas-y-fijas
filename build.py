#!/usr/bin/env python3
"""Genera index.html: junta src/game.html con las librerías de lib/ (PeerJS para la conexión
directa entre celulares, qrcode-generator para el código QR y three.js para el intro 3D), todo en UN solo archivo."""
import re
g=open('src/game.html',encoding='utf8').read()
libs=''
for f,name in (('lib/peerjs.min.js','PeerJS (MIT)'),('lib/qrcode.js','qrcode-generator (MIT)'),('lib/three.min.js','three.js r149 (MIT)')):
    t=open(f,encoding='utf8').read()
    t=re.sub(r'//# sourceMappingURL=\S+','',t).replace('</script','<\\/script')
    libs+=f'<script>/* librería: {name} */\n{t}\n</script>\n'
assert '</body>' in g
open('index.html','w',encoding='utf8').write(g.replace('</body>',libs+'</body>'))
print('index.html listo',len(g)+len(libs),'bytes')
