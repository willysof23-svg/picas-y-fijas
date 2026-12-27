/**
 * Servidor local de «presentación» de PeerJS, SOLO para pruebas automáticas.
 * Sustituye al servidor público para que las pruebas no dependan de internet.
 * Uso:  node servidor_peer.js     (queda escuchando en 127.0.0.1:9000)
 */
const {PeerServer}=require('peer');
PeerServer({host:'127.0.0.1',port:9000,path:'/',allow_discovery:false},()=>console.log('Servidor PeerJS de pruebas en el puerto 9000'));
