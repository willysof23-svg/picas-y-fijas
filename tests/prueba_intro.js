/**
 * Prueba del intro «guerreros ancestrales»: no estorba a los navegadores automáticos, se puede forzar con ?intro=1,
 * pide el toque inicial, se salta, termina solo, respeta «una vez por visita» / «siempre» y la vista previa del administrador.
 * Requisitos: ver tests/README.md (solo servidor web local).
 */
const BASE=process.env.BASE||'http://localhost:8088/index.html';
const {chromium}=require('playwright');
const ok=(c,m)=>console.log(c?'OK  ':'FAIL',m);
(async()=>{
const b=await chromium.launch({args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
const mk=async(webdriverFalse,cfg)=>{const c=await b.newContext({viewport:{width:390,height:800}});
  if(webdriverFalse)await c.addInitScript("Object.defineProperty(navigator,'webdriver',{get:()=>false})");
  if(cfg)await c.addInitScript(`if(!localStorage.getItem('pf_cfg'))localStorage.setItem('pf_cfg',${JSON.stringify(JSON.stringify(cfg))})`);
  const p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));return p};
// 1. navegador automático: sin intro (no estorba a las demás pruebas)
let p=await mk(false);await p.goto(BASE);await p.waitForTimeout(400);
ok(await p.locator('#intro').count()===0,'navegador automático: no aparece el intro');
// 2. forzado con ?intro=1: compuerta, toque, termina solo
await p.goto(BASE+'?intro=1');await p.waitForTimeout(400);
ok(await p.locator('#intro .i-gate').isVisible(),'?intro=1 fuerza el intro y muestra «toca para empezar»');
ok((await p.locator('#intro .i-gate').textContent()).includes('guerreros'),'texto de la compuerta configurable');
await p.click('#intro .i-gate');await p.waitForTimeout(1200);
ok(!(await p.locator('#intro .i-gate').isVisible())&&await p.locator('#intro canvas').count()>=1,'tras el toque corre la animación');
await p.waitForTimeout(9500);
ok(await p.locator('#intro').count()===0,'el intro termina solo y deja el juego');
ok(await p.locator('h1').isVisible(),'el inicio del juego queda visible');
// 3. saltar
await p.goto(BASE+'?intro=1');await p.waitForTimeout(300);await p.click('#intro .i-gate');await p.waitForTimeout(500);
await p.click('#intro .i-skip');await p.waitForTimeout(200);
ok(await p.locator('#intro').count()===0,'«Saltar» cierra el intro');
// 4. frecuencia: una vez por visita
p=await mk(true);await p.goto(BASE);await p.waitForTimeout(400);
ok(await p.locator('#intro').count()===1,'navegador normal: aparece al abrir');
await p.click('#intro .i-skip');await p.reload();await p.waitForTimeout(400);
ok(await p.locator('#intro').count()===0,'una vez por visita: al recargar no se repite');
// 5. siempre
p=await mk(true,{intro:{frequency:'always'}});await p.goto(BASE);await p.waitForTimeout(300);await p.click('#intro .i-skip');await p.reload();await p.waitForTimeout(400);
ok(await p.locator('#intro').count()===1,'frecuencia «siempre»: se repite al recargar');
// 6. apagado
p=await mk(true,{intro:{enabled:false}});await p.goto(BASE);await p.waitForTimeout(400);
ok(await p.locator('#intro').count()===0,'apagado en la configuración: no aparece');
// 7. sin sonido: no hay compuerta, arranca solo
p=await mk(true,{intro:{sound:false}});await p.goto(BASE);await p.waitForTimeout(500);
ok(await p.locator('#intro canvas').count()>=1&&!(await p.locator('#intro .i-gate').isVisible()),'sin sonido: arranca sin pedir toque');
// 8. enlace de invitación con showOnInvite apagado
p=await mk(true,{intro:{showOnInvite:false}});await p.goto(BASE+'#ABCD');await p.waitForTimeout(400);
ok(await p.locator('#intro').count()===0,'invitación con «showOnInvite» apagado: no aparece');
// 9. administrador: pestaña y vista previa
p=await mk(false,{intro:{enabled:false}});await p.goto(BASE);await p.waitForTimeout(300);
for(let i=0;i<5;i++)await p.click('h1');await p.waitForTimeout(200);await p.click('[data-act=admin]');
ok(await p.locator('[data-act=admtab][data-v=intro]').count()===1,'el administrador tiene la pestaña «Intro»');
await p.click('[data-act=admtab][data-v=intro]');
ok(await p.locator('[data-act=introplay]').count()===1&&await p.locator('[data-p="intro.title"]').count()===1,'hay botón de vista previa y campos editables');
await p.fill('[data-p="intro.title"]','REY DEL NUMERO');
await p.click('[data-act=introplay]');await p.waitForTimeout(600);
ok(await p.locator('#intro canvas').count()>=1&&!(await p.locator('#intro .i-gate').isVisible()),'vista previa corre sin pedir toque');
ok((await p.locator('#intro .i-title').textContent()).replace(/\s/g,'')==='REYDELNUMERO','la vista previa usa el título que aún no se guardó');
await p.click('#intro .i-skip');
// 10. valores fuera de rango se corrigen
await p.fill('[data-p="intro.speed"]','99');await p.fill('[data-p="intro.warriors"]','100');await p.click('[data-act=admsave]');await p.waitForTimeout(300);await p.reload();await p.waitForTimeout(300);
const cfg=await p.evaluate(()=>JSON.parse(localStorage.getItem('pf_cfg')).intro);
ok(cfg&&cfg.title==='REY DEL NUMERO','el cambio de título se guardó');
// 11. intro 3D (WebGL) y respaldo 2D
const b3=await chromium.launch({args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const mk3=async cfg=>{const c=await b3.newContext({viewport:{width:390,height:800}});if(cfg)await c.addInitScript(`localStorage.setItem('pf_cfg',${JSON.stringify(JSON.stringify(cfg))})`);const q=await c.newPage();q.errs=[];q.on('pageerror',e=>q.errs.push(e.message));await q.goto(BASE+'?intro=1');await q.waitForTimeout(1200);return q};
let q3=await mk3();
ok(await q3.evaluate(()=>typeof THREE==='object'),'three.js viene incluido en el archivo');
ok(await q3.evaluate(()=>[...document.querySelectorAll('#intro canvas')].some(c=>c.style.display!=='none'&&!!c.getContext('webgl2'))),'intro 3D: se dibuja con WebGL');
await q3.click('#intro .i-gate');await q3.waitForTimeout(1500);
ok(await q3.locator('#intro .i-flash').count()===1&&await q3.locator('#intro canvas').count()===2,'escena 3D en marcha');
await q3.click('#intro .i-skip');await q3.waitForTimeout(300);
ok(await q3.locator('#intro').count()===0,'saltar cierra el intro 3D');
q3=await mk3({intro:{mode3d:false}});
ok(await q3.locator('#intro canvas').count()===1,'mode3d=false: solo el intro 2D');
ok(q3.errs.length===0,'sin errores en la página');
await b3.close();
console.log([...p.errs]);await b.close()})()
