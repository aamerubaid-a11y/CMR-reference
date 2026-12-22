const pw=require('playwright');const fs=require('fs');const AX=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');
const U='file:///home/claude/work/pwa/dist/index.html';
(async()=>{const b=await pw.chromium.launch();
const go=async(p,id)=>{await p.evaluate(id=>{const x=document.createElement('button');x.dataset.open=id;document.getElementById('app').appendChild(x);x.click()},id);await p.waitForTimeout(300)};
const fill=async(p,s,v)=>{await p.fill(s,String(v));await p.dispatchEvent(s,'input')};
for(const [w,h,sch] of [[1600,1000,'light'],[1920,1080,'dark'],[390,844,'light']]){const c=await b.newContext({viewport:{width:w,height:h},colorScheme:sch,deviceScaleFactor:w<500?2:1});const p=await c.newPage();await p.goto(U);await p.waitForTimeout(600);
 await go(p,'lv-vol');await p.click('[data-sex=m]').catch(()=>{});await fill(p,'#bsa-lv-vol',1.9).catch(()=>{});await fill(p,'#a-lv-vol',210);await fill(p,'#b-lv-vol',95);await fill(p,'#c-lv-vol',150).catch(()=>{});await p.waitForTimeout(300);
 if(w<500)await p.screenshot({path:`/tmp/rv18/lv-${w}.png`});
 await go(p,'ar-calc');await p.waitForTimeout(300);await p.screenshot({path:`/tmp/rv18/ar-btn-${w}.png`});
 await p.click('[data-usech]');await p.waitForTimeout(300);await fill(p,'#av-fwd',150);await fill(p,'#av-rev',60);await p.waitForTimeout(500);await p.evaluate(()=>window.scrollTo(0,0));
 await p.screenshot({path:`/tmp/rv18/ar-${w}.png`});
 await p.addScriptTag({content:AX});const r=await p.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa']})).violations.map(v=>v.id+':'+v.nodes.length));
 const o=await p.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth);console.log(w,sch,'axe',JSON.stringify(r),'overflow',o);await c.close()}
await b.close()})()
