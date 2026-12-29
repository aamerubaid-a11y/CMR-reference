// eval21: service worker keeps other apps' caches on the same origin and never caches error responses (audit high).
const pw=require('playwright');const port=process.argv[2]||'8765';(async()=>{const b=await pw.chromium.launch();const c=await b.newContext();const p=await c.newPage();const out=[];const rec=(id,ok,d)=>{out.push(ok);console.log((ok?'ok  ':'FAIL')+' '+id+' | '+d)};
await p.goto(`http://127.0.0.1:${port}/README.txt`);await p.evaluate(async()=>{const x=await caches.open('other-app-v1');await x.put('/other.txt',new Response('x'))});
await p.goto(`http://127.0.0.1:${port}/`);await p.waitForFunction(()=>navigator.serviceWorker&&navigator.serviceWorker.controller,null,{timeout:15000}).catch(()=>{});await p.reload();await p.waitForTimeout(1500);
const keys=await p.evaluate(()=>caches.keys());rec('foreign-cache-kept',keys.includes('other-app-v1')&&keys.some(k=>k.startsWith('cmr-ref-')),JSON.stringify(keys));
await p.evaluate(()=>fetch('./no-such-file.png').then(r=>r.status));await p.waitForTimeout(500);
const bad=await p.evaluate(async()=>{for(const k of await caches.keys()){if(!k.startsWith('cmr-ref-'))continue;const x=await caches.open(k);if(await x.match('./no-such-file.png'))return true}return false});rec('404-not-cached',!bad,'404 response cached: '+bad);
console.log('sw_scope total',out.length,'fail',out.filter(x=>!x).length);await b.close()})()
