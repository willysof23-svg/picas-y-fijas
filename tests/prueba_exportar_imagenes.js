/**
 * Prueba de Exportar/Importar con imágenes: un dispositivo sube una imagen y exporta; otro dispositivo
 * (navegador vacío) importa ese texto, guarda, recarga y debe ver la imagen. Requisitos: ver tests/README.md.
 */
const path=require('path');
const BASE=process.env.BASE||'http://localhost:8088/index.html';
const RED=path.join(__dirname,'rojo.png');
const {chromium}=require('playwright');
const ok=(c,m)=>console.log(c?'OK  ':'FAIL',m);
(async()=>{
const b=await chromium.launch({args:['--no-sandbox']});
const mk=async n=>{const c=await b.newContext({viewport:{width:390,height:900}});const p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(n+':'+e.message));return p};
const adm=async p=>{await p.goto(BASE);await p.waitForTimeout(300);for(let i=0;i<5;i++)await p.click('h1');await p.waitForTimeout(200);await p.click('[data-act=admin]')};
// Dispositivo 1: sube imagen, cambia el título y exporta
const A=await mk('A');await adm(A);
await A.click('[data-act=admtab][data-v=players]');await A.setInputFiles('[data-fileimg="players.avatars"]',RED);await A.waitForTimeout(600);
await A.click('[data-act=admtab][data-v=brand]');await A.fill('[data-p="brand.title"]','Reto Pez');
await A.click('[data-act=admtab][data-v=export]');
const txt=await A.inputValue('#expbox');
const j=JSON.parse(txt);
ok(j._imagenes&&Object.keys(j._imagenes).length===1,'la exportación lleva 1 imagen');
ok(j.brand&&j.brand.title==='Reto Pez','la exportación lleva el cambio de título');
// Dispositivo 2: navegador vacío, importa
const B=await mk('B');await adm(B);
await B.click('[data-act=admtab][data-v=export]');await B.fill('#impbox',txt);await B.click('[data-act=admimport]');await B.waitForTimeout(300);
ok((await B.locator('#admmsg').textContent()).includes('1 imagen'),'el aviso dice que cargó 1 imagen');
await B.click('[data-act=admtab][data-v=players]');
ok(await B.locator('.thumbs .im').count()===1,'miniatura visible en el otro dispositivo');
await B.click('[data-act=admsave]');await B.waitForTimeout(300);
await B.reload();await B.waitForTimeout(400);
ok((await B.locator('h1').textContent()).includes('Reto Pez'),'tras recargar, el título importado sigue');
await B.click('[data-v=group]');await B.click('[data-act=go]');await B.waitForTimeout(300);
ok(await B.locator('.avs .avb .im').count()===1,'tras recargar, la imagen importada es un avatar');
// Importar un texto sin imágenes sigue funcionando; basura se rechaza
const C=await mk('C');await adm(C);await C.click('[data-act=admtab][data-v=export]');
await C.fill('#impbox','{"brand":{"title":"Solo texto"}}');await C.click('[data-act=admimport]');await C.waitForTimeout(200);
ok((await C.locator('#admmsg').textContent()).includes('Configuración cargada'),'importar sin imágenes sigue funcionando');
await C.fill('#impbox','{"_imagenes":{"abc":"javascript:alert(1)","'+'0'.repeat(32)+'":"data:text/html;base64,AAAA"}}');await C.click('[data-act=admimport]');await C.waitForTimeout(200);
ok(!(await C.locator('#admmsg').textContent()).includes('imagen'),'imágenes inválidas se descartan');
await C.fill('#impbox','esto no es json');await C.click('[data-act=admimport]');await C.waitForTimeout(200);
ok((await C.locator('#admmsg').textContent()).includes('no es una configuración válida'),'texto basura se rechaza con aviso');
console.log([...A.errs,...B.errs,...C.errs]);await b.close()})()
