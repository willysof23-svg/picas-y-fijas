/**
 * Prueba de sala en línea
 * Anfitrión + 2 invitados (3 navegadores) por WebRTC real: entrar por enlace #CÓDIGO, QR, turnos, historial separado por jugador, reacciones.
 * Requisitos: ver tests/README.md (servidor PeerJS local y servidor web local en marcha).
 */
const path=require('path'),os=require('os');
const BASE=process.env.BASE||'http://localhost:8088/index.html';   // dónde se sirve index.html
const PEER={host:'127.0.0.1',port:9000};                          // servidor PeerJS local de pruebas
const RED=path.join(__dirname,'rojo.png');                          // imagen de ejemplo para fotos
const {chromium}=require('playwright');
const CFG=JSON.stringify({online:{peerHost:'127.0.0.1',peerPort:9000,peerPath:'/',peerSecure:false}});
const ok=(c,m)=>console.log(c?'OK  ':'FAIL',m);
(async()=>{
const b=await chromium.launch({args:['--disable-features=WebRtcHideLocalIpsWithMdns','--no-sandbox']});
const mk=async(name)=>{const c=await b.newContext({viewport:{width:390,height:900}});
  await c.addInitScript(`localStorage.setItem('pf_cfg',${JSON.stringify(CFG)})`);
  const p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(name+':'+e.message));return p};
const H=await mk('host'),G1=await mk('g1'),G2=await mk('g2');
await H.goto(BASE);await H.waitForTimeout(400);
ok(await H.locator('.ver').count()===1,'página libre carga');
await H.click('[data-v=group]');await H.click('[data-act=where][data-v=online]');
await H.fill('#pname','Host');await H.click('[data-act=go]');
await H.waitForSelector('.code',{timeout:15000});
const code=(await H.locator('.code').textContent()).trim();console.log('código',code);
ok(await H.locator('img.qr').count()===1,'QR visible en la sala de espera');
ok((await H.locator('img.qr').getAttribute('src')).startsWith('data:image/'),'QR es imagen válida');
// invitados entran por el enlace con #CÓDIGO
for(const [g,n] of [[G1,'Ana'],[G2,'Luis']]){
  await g.goto(BASE+'#'+code);await g.waitForTimeout(400);
  ok((await g.inputValue('#jcode')).toUpperCase()===code,n+': el enlace rellena el código');
  await g.fill('#pname',n);await g.click('[data-act=joingo]');}
await H.waitForFunction(()=>document.querySelectorAll('.chip').length===3,null,{timeout:15000});
ok(true,'los 3 jugadores aparecen en la sala');
await G1.waitForFunction(()=>document.querySelectorAll('.chip').length===3,null,{timeout:15000});
ok(true,'el invitado ve a los 3');
await H.click('[data-act=start]');await H.waitForTimeout(3000);
// de quién es el turno
const turn=async p=>(await p.locator('.turn').first().textContent()).trim();
console.log('host:',await turn(H),'| g1:',await turn(G1),'| g2:',await turn(G2));
// cada uno juega cuando le toca
const pages={Host:H,Ana:G1,Luis:G2};let played=0;
for(let r=0;r<4;r++){
  let who=null;for(const [n,p] of Object.entries(pages)){if(await p.locator('.turn.mine').count()||(n==='Host'&&(await turn(p)).includes('tu turno'))){who=n}}
  if(!who){await H.waitForTimeout(500);continue}
  const p=pages[who];const digits='1234'.split('').map((d,i)=>String((+d+r*2+i)%10));
  const uniq=[...new Set(digits)].length===4?digits:['1','2','3','4'];
  for(const d of uniq)await p.click(`.keys [data-v="${d}"]`);await p.click('.keys .ok');played++;await H.waitForTimeout(2600);}
ok(played>=3,'se jugaron '+played+' turnos pasando por distintos celulares');
const n1=await H.locator('.h').count(),n2=await G2.locator('.h').count();
// Historial separado: cada quien ve SOLO sus intentos; entre todos suman las jugadas.
const n3=await G1.locator('.h').count();
ok(n1+n2+n3===played,'cada quien ve solo lo suyo: anfitrión '+n1+' + invitados '+n2+' y '+n3+' = '+played);
// reacción de un invitado llega al anfitrión
await G1.click('.react button:nth-child(1)');await H.waitForTimeout(600);
ok(await H.locator('.fl').count()>=1,'reacción del invitado aparece en el anfitrión');
console.log([...H.errs,...G1.errs,...G2.errs]);
await b.close()})()
