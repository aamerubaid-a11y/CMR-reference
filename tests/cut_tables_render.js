const pw=require('playwright');const fs=require('fs');const AX=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');
const U='file:///home/claude/work/pwa/dist/index.html';
(async()=>{const b=await pw.chromium.launch();const errs=[];
for(const [w,h,sch] of [[390,844,'light'],[1600,1000,'dark']]){const c=await b.newContext({viewport:{width:w,height:h},colorScheme:sch,deviceScaleFactor:w<500?2:1});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 for(const id of ['aortic-valve','ar-cut','as-cut','mr-cut','tr-cut','pr-cut','ms-cut','ts-cut','ps-cut','av-ev','ar-calc','sten-calc']){await p.goto('about:blank');await p.goto(U+'#'+id);await p.waitForTimeout(400);
  const o=await p.evaluate(()=>({h2:document.querySelector('h2')?.textContent,tabs:[...document.querySelectorAll('.vtabs button,.vsub button')].map(x=>x.textContent+(x.classList.contains('on')?'*':'')).join('|'),rows:document.querySelectorAll('table.cut tbody tr').length,ov:document.documentElement.scrollWidth>document.documentElement.clientWidth}));
  await p.addScriptTag({content:AX});const r=await p.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa']})).violations.map(v=>v.id+':'+v.nodes.length));
  console.log(w,id,JSON.stringify(o),'axe',JSON.stringify(r));
  if(['ar-cut','tr-cut','ms-cut'].includes(id))await p.screenshot({path:`/tmp/rv19-${id}-${w}.png`,fullPage:w<500})}
 await c.close()}
console.log('errors',JSON.stringify(errs));await b.close()})()
