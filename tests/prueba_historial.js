/**
 * Prueba del historial separado: cada jugador ve primero SOLO sus intentos; los de los demás, aparte y opcional.
 * Anfitrión + 1 invitado (WebRTC real) y también el modo local. Requisitos: ver tests/README.md.
 */
const path=require('path');
const BASE=process.env.BASE||'http://localhost:8088/index.html';
const {chromium}=require('playwright');
const CFG=JSON.stringify({online:{peerHost:'127.0.0.1',peerPort:9000,peerPath:'/',peerSecure:false}});
const ok=(c,m)=>console.log(c?'OK  ':'FAIL',m);
(async()=>{
const b=await chromium.launch({args:['--disable-features=WebRtcHideLocalIpsWithMdns','--no-sandbox']});
const mk=async n=>{const c=await b.newContext({viewport:{width:390,height:900}});
  await c.addInitScript(`if(!localStorage.getItem('pf_cfg'))localStorage.setItem('pf_cfg',${JSON.stringify(CFG)})`);
  const p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(n+':'+e.message));return p};
const H=await mk('host'),G=await mk('g1');
await H.goto(BASE);await H.waitForTimeout(300);
await H.click('[data-v=group]');await H.click('[data-act=where][data-v=online]');await H.fill('#pname','Host');await H.click('[data-act=go]');
await H.waitForSelector('.code');const code=(await H.locator('.code').textContent()).trim();
await G.goto(BASE+'#'+code);await G.waitForTimeout(300);await G.fill('#pname','Ana');await G.click('[data-act=joingo]');
await H.waitForFunction(()=>document.querySelectorAll('.chip').length===2);
await H.click('[data-act=start]');await H.waitForTimeout(3200);
const pages={Host:H,Ana:G};
const play=async(name,digits)=>{const p=pages[name];for(const d of digits)await p.click(`.keys [data-v="${d}"]`);await p.click('.keys .ok');await H.waitForTimeout(2600)};
const mine=async n=>{for(let i=0;i<40;i++){if(await pages[n].locator('.turn.mine').count()||(n==='Host'&&(await pages[n].locator('.turn').first().textContent()).includes('tu turno')))return true;await H.waitForTimeout(300)}return false};
// 4 jugadas: 2 de cada uno
const seq=[];for(let r=0;r<4;r++){let who=null;for(const n of ['Host','Ana'])if(await mine(n)){who=n;break}
  await play(who,['1','2','3','4'].map((d,i)=>String((+d+r+i*2)%10)).filter((v,i,a)=>a.indexOf(v)===i).length===4?['1','2','3','4'].map((d,i)=>String((+d+r+i*2)%10)):['5','6','7','8']);seq.push(who)}
console.log('jugadas por:',seq.join(','));
const nH=seq.filter(x=>x==='Host').length,nA=seq.filter(x=>x==='Ana').length;
ok(await H.locator('.hist .h').count()===nH,'anfitrión ve SOLO los suyos ('+nH+')');
ok(await G.locator('.hist .h').count()===nA,'invitado ve SOLO los suyos ('+nA+')');
ok((await H.locator('.hist .h .no').first().textContent()).trim()==='#'+nH,'numeración propia: el último es #'+nH);
await H.click('[data-act=hv][data-v=others]');await H.waitForTimeout(300);
ok(await H.locator('.hgrp').count()===1&&await H.locator('.hgrp .h').count()===nA,'«Los demás»: un bloque de Ana con sus '+nA);
ok((await H.locator('.hgh').textContent()).includes('Ana'),'el bloque lleva el nombre');
await H.click('[data-act=hv][data-v=mine]');await H.waitForTimeout(300);
ok(await H.locator('.hist .h').count()===nH,'al volver a «Mis intentos» siguen los míos');
// modo local: sigue al jugador en turno
const L=await mk('local');await L.goto(BASE);await L.waitForTimeout(300);
await L.click('[data-v=group]');await L.click('[data-act=go]');
for(const n of ['Uno','Dos']){await L.fill('#pname',n);await L.click('[data-act=addp]')}
await L.click('[data-act=start]');await L.waitForTimeout(3000);
for(const d of '1234')await L.click(`.keys [data-v="${d}"]`);await L.click('.keys .ok');await L.waitForTimeout(2500);
ok((await L.locator('.seg button').first().textContent()).includes('Dos'),'local: el botón dice el nombre de quien tiene el turno (Dos)');
ok(await L.locator('.hist .h').count()===0,'local: Dos aún no tiene intentos');
await L.click('[data-act=hv][data-v=others]');await L.waitForTimeout(300);
ok(await L.locator('.hgrp .h').count()===1,'local: «Los demás» muestra el intento de Uno');
console.log([...H.errs,...G.errs,...L.errs]);await b.close()})()
