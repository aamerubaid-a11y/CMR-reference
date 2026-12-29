// eval23: correcting a scanned BSA recalculates values derived from indexed measurements; age-only case prompts for new patient. Stubbed OCR over HTTP.
const pw=require('playwright');const port=process.argv[2]||'8765';(async()=>{const b=await pw.chromium.launch();const out=[];const rec=(id,ok,d)=>{out.push(ok);console.log((ok?'ok  ':'FAIL')+' '+id+' | '+d)};
require('fs').writeFileSync('/tmp/blank.png',Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==','base64'));
const page=async txt=>{const p=await b.newPage({viewport:{width:390,height:844}});await p.addInitScript(t=>{window.Tesseract={createWorker:async()=>({setParameters:async()=>{},recognize:async()=>({data:{text:t}}),terminate:async()=>{}})}},txt);await p.goto(`http://127.0.0.1:${port}/`);await p.waitForTimeout(500);return p};
const scanIt=async p=>{await p.click('#nav-report');await p.waitForTimeout(300);await p.click('[data-scan=start]');await p.click('[data-scan=ack]');await p.setInputFiles('#scanfile','/tmp/blank.png');await p.waitForTimeout(800)};
const go=async(p,id)=>{await p.evaluate(id=>{const x=document.createElement('button');x.dataset.open=id;document.getElementById('app').appendChild(x);x.click()},id);await p.waitForTimeout(300)};
const row=async(p,lab)=>p.evaluate(l=>{const r=[...document.querySelectorAll('.srow')].find(r=>r.querySelector('b').textContent===l);return r?r.querySelector('input[data-sv]').value:null},lab);
{const p=await page('BSA 2.0 m2\nLV EDVi 70 mL/m2');await scanIt(p);const v0=await row(p,'LV EDV');
 const bi=await p.evaluate(()=>[...document.querySelectorAll('.srow')].findIndex(r=>r.querySelector('b').textContent==='BSA'));await p.fill('#sv'+bi,'1.6');await p.dispatchEvent('#sv'+bi,'input');await p.waitForTimeout(200);const v1=await row(p,'LV EDV');
 rec('review-recalc',v0==='140'&&v1==='112','LV EDV in review: BSA 2.0 → '+v0+'; BSA corrected to 1.6 → '+v1+' (70 × 1.6 = 112)');
 const btn=await p.$('[data-scan=applynew]')||await p.$('[data-scan=apply]');await btn.click();await p.waitForTimeout(300);await go(p,'lv-vol');await p.click('.incard [data-sex=m]');await p.waitForTimeout(300);
 const a=await p.evaluate(()=>({edv:document.getElementById('a-lv-vol').value,bsa:document.getElementById('bsa-lv-vol').value,txt:document.getElementById('results').innerText}));
 rec('applied',a.edv==='112'&&a.bsa==='1.6'&&/70\.0/.test(a.txt),'after Apply: EDV '+a.edv+', BSA '+a.bsa+', index shown 70.0: '+/70\.0/.test(a.txt));
 await p.fill('#bsa-lv-vol','1.8');await p.dispatchEvent('#bsa-lv-vol','input');await p.waitForTimeout(300);const c=await p.evaluate(()=>({edv:document.getElementById('a-lv-vol').value,txt:document.getElementById('results').innerText}));
 rec('page-recalc',c.edv==='126'&&/70\.0/.test(c.txt)&&!/87\.5/.test(c.txt),'BSA corrected to 1.8 on the LV page: EDV '+c.edv+' (70 × 1.8 = 126), index 70.0 kept');
 await p.fill('#a-lv-vol','130');await p.dispatchEvent('#a-lv-vol','input');await p.fill('#bsa-lv-vol','2.0');await p.dispatchEvent('#bsa-lv-vol','input');await p.waitForTimeout(300);const d=await p.$eval('#a-lv-vol',e=>e.value);
 rec('typed-kept',d==='130','EDV typed 130, then BSA 2.0: EDV '+d+' (user value kept)');await p.close()}
{const p=await page('LV EDV 150 mL');await go(p,'ao-calc');await p.fill('#ao-age','54');await p.dispatchEvent('#ao-age','input');await p.waitForTimeout(200);await scanIt(p);
 const nw=!!await p.$('[data-scan=applynew]');rec('age-only-prompts',nw,'aorta age 54 entered, then scan: new-patient choice shown '+nw);
 if(nw){await p.click('[data-scan=applynew]');await p.waitForTimeout(300);await go(p,'ao-calc');const ag=await p.$eval('#ao-age',e=>e.value);rec('age-cleared',ag==='','after Apply as new patient: aorta age "'+ag+'"')}await p.close()}
console.log('scan_bsa total',out.length,'fail',out.filter(x=>!x).length);await b.close()})()
