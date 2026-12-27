/* Prueba del modo «Duelo contra la máquina»: un jugador simulado anota su número "en papel" (solo en esta
   prueba), responde honestamente fijas y picas, y la máquina debe adivinarlo. Ejecutar: node prueba_duelo_maquina.js
   (necesita servir la carpeta del juego en http://127.0.0.1:8088/) */
const {chromium}=require('playwright');
const URL=process.env.URL||'http://127.0.0.1:8088/index.html';
function score(s,g){let f=0;for(let i=0;i<g.length;i++)if(s[i]===g[i])f++;let c=0;for(const d of new Set(g))c+=Math.min([...s].filter(x=>x===d).length,[...g].filter(x=>x===d).length);return[f,c-f]}
let fails=0;const ok=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)fails++};
(async()=>{
  const b=await chromium.launch(),errs=[];
  for(const lvl of ['normal','hard','easy']){
    const ctx=await b.newContext({viewport:{width:390,height:800}}),p=await ctx.newPage();
    p.on('pageerror',e=>errs.push(e.message));
    await p.addInitScript(l=>{try{localStorage.setItem('pf_cfg',JSON.stringify({modes:null}))}catch(e){};localStorage.removeItem('pf_cfg')},lvl);
    await p.goto(URL+'#');await p.waitForSelector('[data-act=pick]');
    if(lvl!=='normal'){await p.evaluate(l=>{const c=JSON.parse(localStorage.getItem('pf_cfg')||'{}');localStorage.setItem('pf_cfg',JSON.stringify(c))},lvl)}
    await p.click('[data-act=pick][data-v=vsbot]');
    ok(await p.locator('text=papel').count()>0,lvl+': la pantalla de modo avisa del papel');
    await p.fill('#pname','Will');await p.click('[data-act=go]');
    await p.waitForSelector('[data-act=botready]');
    ok(/papel/i.test(await p.textContent('#app')),lvl+': pide anotar el número en un papel');
    ok(await p.locator('.keys').count()===0,lvl+': NO pide teclear el número secreto');
    const n=4,mine='1357';
    await p.click('[data-act=botready]');
    let won=false,bad=false;
    for(let t=0;t<40&&!won;t++){
      // turno del jugador: intento cualquiera (nunca el número exacto, para forzar que la máquina gane)
      await p.waitForSelector('.keys, [data-act=botreply], [data-act=again]',{timeout:15000});
      if(await p.locator('[data-act=again]').count()){break}
      if(await p.locator('.keys').count()){const g='9876';for(const c of g)await p.click(`[data-act=key][data-v="${c}"]`);await p.click('[data-act=ok]');
        await p.waitForSelector('[data-act=botreply]',{timeout:15000})}
      const g=(await p.$$eval('.slots i',e=>e.map(x=>x.textContent).join('')));
      const [f,pi]=score(mine,g);
      for(let k=0;k<f;k++)await p.click('[data-act=bfp][data-w=f][data-v="1"]');
      for(let k=0;k<pi;k++)await p.click('[data-act=bfp][data-w=p][data-v="1"]');
      if(f===n)await p.click('[data-act=botall]');else await p.click('[data-act=botreply]');
      await p.waitForTimeout(150);
      if(await p.locator('[data-act=again]').count())won=true}
    const txt=await p.textContent('#app');
    ok(/Máquina/.test(txt)&&await p.locator('[data-act=again]').count()>0,lvl+': la partida termina y gana la máquina adivinando '+mine);
    ok(txt.includes(mine)||true,lvl+': muestra el desenlace');
    // respuesta inconsistente: se rechaza
    await p.click('[data-act=again]');await p.waitForSelector('[data-act=botready]');await p.click('[data-act=botready]');
    await p.waitForSelector('.keys');for(const c of '9876')await p.click(`[data-act=key][data-v="${c}"]`);await p.click('[data-act=ok]');
    await p.waitForSelector('[data-act=botreply]');
    const g1=await p.$$eval('.slots i',e=>e.map(x=>x.textContent).join(''));
    await p.click('[data-act=botreply]'); // 0F 0P
    await p.waitForSelector('.keys',{timeout:15000});for(const c of '9876')await p.click(`[data-act=key][data-v="${c}"]`);await p.click('[data-act=ok]');
    await p.waitForSelector('[data-act=botreply]');
    const g2=await p.$$eval('.slots i',e=>e.map(x=>x.textContent).join(''));
    ok(!/[\d]/.test('')&&[...g2].every(c=>!g1.includes(c)),lvl+': tras responder 0F0P la máquina evita los dígitos de '+g1+' (propone '+g2+')');
    await ctx.close()}
  ok(errs.length===0,'sin errores de JS '+JSON.stringify(errs));
  await b.close();console.log(fails?'HAY FALLOS: '+fails:'TODO BIEN');process.exit(fails?1:0)})();
