// eval21: a cancelled scan that finishes later must not reach the next patient (audit critical #2). Stubbed OCR, real app over HTTP.
const pw=require('playwright');(async()=>{const b=await pw.chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const out=[];const rec=(id,ok,d)=>{out.push(ok);console.log((ok?'ok  ':'FAIL')+' '+id+' | '+d)};
await p.addInitScript(()=>{window.__res=[];window.Tesseract={createWorker:async()=>({setParameters:async()=>{},recognize:()=>new Promise(r=>window.__res.push(r)),terminate:async()=>{}})}});
await p.goto('http://127.0.0.1:8765/');await p.waitForTimeout(500);
require('fs').writeFileSync('/tmp/blank.png',Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==','base64'));
const start=async()=>{await p.click('#nav-report');await p.waitForTimeout(300);await p.click('[data-scan=start]');await p.click('[data-scan=ack]');await p.setInputFiles('#scanfile','/tmp/blank.png');await p.waitForTimeout(400)};
await start();rec('busy',await p.$('[data-scan=cancel]')!==null,'first scan is reading');
await p.click('[data-scan=cancel]');await p.waitForTimeout(200);
await p.click('[data-newpt]').catch(()=>{});await p.waitForTimeout(150);await p.click('[data-newpt]').catch(()=>{});await p.waitForTimeout(200);
await start();
await p.evaluate(()=>window.__res[0]({data:{text:'LV EDV 155 mL\nLV mass 140 g'}}));await p.waitForTimeout(500);
const st=await p.evaluate(()=>({apply:!!document.querySelector('[data-scan=apply]'),rows:document.querySelectorAll('.srow').length,busy:!!document.querySelector('[data-scan=cancel]')}));
rec('stale-ignored',!st.apply&&st.rows===0&&st.busy,'after the cancelled scan finishes: '+JSON.stringify(st));
await p.evaluate(()=>window.__res[1]({data:{text:'LV EDV 120 mL'}}));await p.waitForTimeout(500);
const rows=await p.evaluate(()=>[...document.querySelectorAll('.srow')].map(r=>(r.textContent.replace(/\s+/g,' ').slice(0,20)+' '+[...r.querySelectorAll('input')].map(i=>i.value).join('/'))));
rec('current-shown',rows.length===1&&/120/.test(rows[0])&&!rows.some(r=>/155/.test(r)),'current scan rows: '+JSON.stringify(rows));
console.log('scan_race total',out.length,'fail',out.filter(x=>!x).length);await b.close()})()
