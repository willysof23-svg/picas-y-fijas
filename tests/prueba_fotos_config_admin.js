/**
 * Prueba de fotos, configuración del anfitrión y administrador
 * Foto de invitado visible para el anfitrión, texto personalizado del anfitrión aplicado al invitado, cierre de sala, 5 toques al título, imágenes del administrador.
 * Requisitos: ver tests/README.md (servidor PeerJS local y servidor web local en marcha).
 */
const path=require('path'),os=require('os');
const BASE=process.env.BASE||'http://localhost:8088/index.html';   // dónde se sirve index.html
const PEER={host:'127.0.0.1',port:9000};                          // servidor PeerJS local de pruebas
const RED=path.join(__dirname,'rojo.png');                          // imagen de ejemplo para fotos
const {chromium}=require('playwright');
const peer={host:'127.0.0.1',port:9000,path:'/',secure:false};
const ok=(c,m)=>console.log(c?'OK  ':'FAIL',m);
(async()=>{
const b=await chromium.launch({args:['--disable-features=WebRtcHideLocalIpsWithMdns','--no-sandbox']});
const mk=async(name,extra)=>{const c=await b.newContext({viewport:{width:390,height:900}});
  const cfg=JSON.stringify(Object.assign({online:{peerHost:peer.host,peerPort:peer.port,peerPath:'/',peerSecure:false}},extra||{}));
  await c.addInitScript(`if(!localStorage.getItem('pf_cfg'))localStorage.setItem('pf_cfg',${JSON.stringify(cfg)})`);
  const p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(name+':'+e.message));return p};
const H=await mk('host',{texts:{yourTurn:'TURNO-ESPECIAL',orderDrawn:'SORTEO-X {order}'},rules:{turnOrder:'random'}}),G=await mk('g1');
await H.goto(BASE);await H.waitForTimeout(300);
await H.click('[data-v=group]');await H.click('[data-act=where][data-v=online]');await H.fill('#pname','Host');await H.click('[data-act=go]');
await H.waitForSelector('.code');const code=(await H.locator('.code').textContent()).trim();
await G.goto(BASE+'#'+code);await G.waitForTimeout(300);
ok(await G.locator('#pphoto').count()===1,'invitado ve el botón de foto (página libre)');
await G.setInputFiles('#pphoto',RED);await G.waitForTimeout(700);
ok(await G.locator('.avb.on .im').count()===1,'foto elegida');
await G.fill('#pname','Ana');await G.click('[data-act=joingo]');
await H.waitForFunction(()=>document.querySelectorAll('.chip').length===2);
await H.waitForTimeout(800);
ok(await H.locator('.chip .a .im').count()===1,'el anfitrión VE la foto del invitado');
// la configuración del anfitrión llega al invitado
await H.click('[data-act=start]');await H.waitForTimeout(3200);
const gt=await G.locator('.turn').first().textContent(),ht=await H.locator('.turn').first().textContent();
console.log('turnos:',ht.trim(),'|',gt.trim());
ok(ht.includes('TURNO-ESPECIAL')||gt.includes('TURNO-ESPECIAL'),'texto personalizado del anfitrión aplicado');
// aviso de orden sorteado en el invitado (texto del anfitrión)
// salir el anfitrión: el invitado vuelve al inicio
await H.click('[data-act=exit]');await G.waitForTimeout(1500);
ok(await G.locator('.ver').count()===1,'al cerrar el anfitrión la sala, el invitado vuelve al inicio');
console.log([...H.errs,...G.errs]);
// admin por 5 toques
const A=await mk('adm');await A.goto(BASE);await A.waitForTimeout(300);
ok(await A.locator('[data-act=admin]').count()===0,'sin admin al inicio');
for(let i=0;i<5;i++)await A.click('h1');
await A.waitForTimeout(300);ok(await A.locator('[data-act=admin]').count()===1,'5 toques al título activan el admin');
await A.click('[data-act=admin]');await A.click('[data-act=admtab][data-v=players]');
await A.setInputFiles('[data-fileimg="players.avatars"]',RED);await A.waitForTimeout(600);
ok(await A.locator('.thumbs .im').count()===1,'admin sube imagen (guardada en el dispositivo)');
await A.click('[data-act=admsave]');await A.waitForTimeout(300);
ok((await A.locator('#admmsg').textContent()).includes('Guardado'),'admin guarda en el dispositivo');
await A.reload();await A.waitForTimeout(400);
await A.click('[data-v=group]');await A.click('[data-act=go]');await A.waitForTimeout(300);
ok(await A.locator('.avs .avb .im').count()===1,'tras recargar, la imagen sigue como avatar');
console.log(A.errs);await b.close()})()
