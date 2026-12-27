/**
 * Prueba del botón «Compartir este juego»: aparece en el inicio (página libre), abre el mensaje de WhatsApp con el
 * enlace del juego SIN código de sala ni parámetros, y se puede apagar desde el administrador (Funciones).
 */
const BASE=process.env.BASE||'http://localhost:8088/index.html';
const {chromium}=require('playwright');
const ok=(c,m)=>console.log(c?'OK  ':'FAIL',m);
(async()=>{
const b=await chromium.launch({args:['--no-sandbox']});
const mk=async cfg=>{const c=await b.newContext({viewport:{width:390,height:800}});
  if(cfg)await c.addInitScript(`if(!localStorage.getItem('pf_cfg'))localStorage.setItem('pf_cfg',${JSON.stringify(JSON.stringify(cfg))})`);
  const p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));return p};
let p=await mk();await p.goto(BASE+'?intro=0#');await p.waitForTimeout(400);
ok(await p.locator('[data-act=sharegame]').count()===1,'el botón aparece en el inicio');
await p.evaluate(()=>{window.__opened=[];window.open=u=>{window.__opened.push(u);return null}});
await p.click('[data-act=sharegame]');
const u=(await p.evaluate(()=>window.__opened))[0]||'';
ok(u.startsWith('https://wa.me/?text='),'abre WhatsApp con el mensaje');
const t=decodeURIComponent(u.split('text=')[1]||'');
ok(/Picas y Fijas/.test(t)&&t.includes(BASE.split('?')[0].split('#')[0]),'el mensaje lleva el enlace del juego');
ok(!/#|\?intro|código/i.test(t.replace(BASE.split('?')[0],'')),'sin código de sala ni parámetros');
p=await mk({features:{shareGame:false}});await p.goto(BASE);await p.waitForTimeout(400);
ok(await p.locator('[data-act=sharegame]').count()===0,'apagado en Funciones: no aparece');
console.log(p.errs);await b.close()})()
