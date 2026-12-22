const {chromium}=require('playwright');const U='file:///home/claude/work/pwa/dist/index.html';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto(U);await p.waitForTimeout(500);
const ids=await p.evaluate(()=>[...new Set([...document.querySelectorAll('[data-open]')].map(e=>e.dataset.open))]);
const bad=[];const sets=[['0'],['-5'],['1e6'],['0.0001'],['999999'],['abc'],['50']];
for(const id of ids){await p.goto(U+'#'+id);await p.reload();await p.waitForTimeout(250);
 const ow=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(ow>1)bad.push([id,'overflow '+ow]);
 const nIn=await p.$$eval('input[type=number]',a=>a.length);
 const unl=await p.$$eval('input',a=>a.filter(i=>i.type!=='hidden'&&!(i.labels&&i.labels.length)&&!i.getAttribute('aria-label')&&!i.getAttribute('aria-labelledby')).map(i=>i.id||i.name||i.type));if(unl.length)bad.push([id,'unlabelled '+unl.join(',')]);
 for(const [v] of sets){const ins=await p.$$('input[type=number]');for(const e of ins){if(!(await e.isVisible()))continue;await e.fill(v).catch(()=>{});await e.dispatchEvent('input').catch(()=>{})}await p.waitForTimeout(120);
  const t=await p.evaluate(()=>{const r=document.getElementById('results')||document.querySelector('main');return r?r.innerText:''});
  const m=t.match(/NaN|Infinity|undefined|null\b|\[object/);if(m)bad.push([id,'value '+v+': "'+m[0]+'" in '+t.slice(Math.max(0,t.indexOf(m[0])-60),t.indexOf(m[0])+30).replace(/\s+/g,' ')]);
  const neg=t.match(/(^|\s)-\d[\d.]*\s*%/);if(neg&&v!=='-5')bad.push([id,'negative % shown for '+v+': '+neg[0]]);}
 bad.push([id,'inputs '+nIn,'info'])}
console.log(JSON.stringify({pages:ids.length,errs:[...new Set(errs)],bad:bad.filter(x=>x[2]!=='info')},null,1));await b.close()})();
