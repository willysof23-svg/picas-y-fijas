/**
 * Prueba del efecto 3D: activo por defecto (body.d3), inclinación de las tarjetas con el puntero, se limpia al salir,
 * y se apaga con theme.depth3d=false o theme.tilt=0.
 */
const BASE=process.env.BASE||'http://localhost:8088/index.html';
const {chromium}=require('playwright');
const ok=(c,m)=>console.log(c?'OK  ':'FAIL',m);
(async()=>{
const b=await chromium.launch({args:['--no-sandbox']});
const mk=async cfg=>{const c=await b.newContext({viewport:{width:390,height:844}});
  if(cfg)await c.addInitScript(`if(!localStorage.getItem('pf_cfg'))localStorage.setItem('pf_cfg',${JSON.stringify(JSON.stringify(cfg))})`);
  const p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));await p.goto(BASE);await p.waitForTimeout(700);return p};
const hover=async p=>{const r=await p.locator('.big').nth(1).boundingBox();await p.mouse.move(r.x+r.width*.9,r.y+r.height*.15);await p.waitForTimeout(250);
  return p.locator('.big').nth(1).evaluate(e=>e.style.getPropertyValue('--rx')+'|'+e.style.getPropertyValue('--ry'))};
let p=await mk();
ok(await p.evaluate(()=>document.body.classList.contains('d3')),'3D activo por defecto');
let v=await hover(p);ok(/deg\|.*deg/.test(v)&&!v.startsWith('|'),'la tarjeta se inclina con el puntero ('+v+')');
await p.mouse.move(2,2);await p.waitForTimeout(250);
ok((await p.locator('.big').nth(1).evaluate(e=>e.style.getPropertyValue('--rx')))==='','al salir el puntero se endereza');
ok(await p.evaluate(()=>getComputedStyle(document.querySelector('.big')).boxShadow.includes('0px 6px 0px')),'las tarjetas tienen grosor (sombra sólida)');
p=await mk({theme:{depth3d:false}});
ok(!(await p.evaluate(()=>document.body.classList.contains('d3'))),'depth3d=false apaga el 3D');
ok((await hover(p))==='|','sin 3D no hay inclinación');
p=await mk({theme:{tilt:0}});
ok((await hover(p))==='|','tilt=0 apaga solo la inclinación');
p=await mk({theme:{tilt:999}});
ok(await p.evaluate(()=>CFG.theme.tilt)===20,'inclinación absurda se limita a 20°');
// un juego completo sigue funcionando con 3D (teclas con volumen)
await p.click('[data-v=solo]');await p.fill('#pname','W');await p.click('[data-act=go]');await p.waitForTimeout(2800);
for(const d of '1234')await p.click(`.keys [data-v="${d}"]`);await p.click('.keys .ok');await p.waitForTimeout(2500);
ok(await p.locator('.hist .h').count()===1,'se puede jugar normalmente con el 3D');
// dados 3D del número secreto
const dice=async cfg=>{const q=await mk(cfg);await q.click('[data-v=group]');await q.click('[data-act=go]');await q.fill('#pname','A');await q.click('[data-act=addp]');await q.fill('#pname','B');await q.click('[data-act=addp]');await q.click('[data-act=start]');await q.waitForTimeout(3000);return q};
let q=await dice();
ok(await q.evaluate(()=>document.body.classList.contains('dice')),'body.dice activo por defecto');
ok(await q.locator('.secret i').first().evaluate(e=>e.querySelectorAll('s').length===5&&e.textContent==='?'),'cada cifra es un dado de 6 caras (la cara frontal muestra «?»)');
ok(await q.evaluate(()=>getComputedStyle(document.querySelector('.secret i')).transformStyle==='preserve-3d'),'el dado es un objeto 3D (preserve-3d)');
q=await dice({features:{dice3d:false}});
ok(!(await q.evaluate(()=>document.body.classList.contains('dice')))&&await q.locator('.secret i s').count()===0,'dice3d=false: vuelve la casilla plana');
q=await dice({theme:{depth3d:false}});
ok(await q.locator('.secret i s').count()===0,'depth3d=false: tampoco hay dados');
console.log(p.errs);await b.close()})()
