/* Si el jugador adivina primero, la máquina tiene una última oportunidad (misma oportunidad por ronda):
   se avisa con claridad; si la máquina falla gana el jugador, si acierta es empate. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(),errs=[];let f=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)f++};
for(const caso of ['gana','empate']){
  const p=await b.newPage({viewport:{width:390,height:800}});p.on('pageerror',e=>errs.push(e.message));
  await p.goto(process.env.URL||'http://127.0.0.1:8088/index.html');await p.click('[data-v=vsbot]');await p.fill('#pname','Will');await p.click('[data-act=go]');
  await p.click('[data-act=botready]');await p.waitForSelector('.keys');
  const sec=await p.evaluate(()=>A.H.secret);
  for(const c of sec)await p.click(`[data-act=key][data-v="${c}"]`);await p.click('[data-act=ok]');
  await p.waitForSelector('[data-act=botreply]',{timeout:15000});
  ok(/última oportunidad/.test(await p.textContent('#app')),caso+': avisa que la máquina tiene su última oportunidad');
  if(caso==='gana')await p.click('[data-act=botreply]');else await p.click('[data-act=botall]');
  await p.waitForSelector('[data-act=again]',{timeout:15000});const t=await p.textContent('#app');
  ok(caso==='gana'?/Will/.test(t)&&!/Empate/.test(t):/Empate/.test(t),caso+': resultado correcto');
  await p.close()}
ok(!errs.length,'sin errores '+errs);await b.close();process.exit(f?1:0)})();
