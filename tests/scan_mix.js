// eval22: scanning into a case that already has values defaults to a new patient (audit critical). Stubbed OCR over HTTP.
const pw=require('playwright');const port=process.argv[2]||'8765';(async()=>{const b=await pw.chromium.launch();const out=[];const rec=(id,ok,d)=>{out.push(ok);console.log((ok?'ok  ':'FAIL')+' '+id+' | '+d)};
require('fs').writeFileSync('/tmp/blank.png',Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==','base64'));
for(const mode of ['applynew','apply']){const p=await b.newPage({viewport:{width:390,height:844}});
 await p.addInitScript(()=>{window.Tesseract={createWorker:async()=>({setParameters:async()=>{},recognize:async()=>({data:{text:'Sex: Female\nLV EDV 150 mL'}}),terminate:async()=>{}})}});
 await p.goto(`http://127.0.0.1:${port}/#lv-vol`);await p.waitForTimeout(500);await p.click('.incard [data-sex=m]');await p.fill('#b-lv-vol','60');await p.dispatchEvent('#b-lv-vol','input');await p.waitForTimeout(200);
 await p.click('#nav-report');await p.waitForTimeout(300);await p.click('[data-scan=start]');await p.click('[data-scan=ack]');await p.setInputFiles('#scanfile','/tmp/blank.png');await p.waitForTimeout(800);
 const ui=await p.evaluate(()=>({nw:!!document.querySelector('[data-scan=applynew].primary'),add:!!document.querySelector('[data-scan=apply]'),note:(document.querySelector('.ref.alert')||{}).textContent||''}));
 if(mode==='applynew')rec('choice-shown',ui.nw&&ui.add&&/different sex/.test(ui.note),JSON.stringify(ui));
 const btn=await p.$(`[data-scan=${mode}]`);if(!btn){rec(mode,false,'no button');continue}await btn.click();await p.waitForTimeout(300);
 await p.evaluate(()=>{const x=document.createElement('button');x.dataset.open='lv-vol';document.getElementById('app').appendChild(x);x.click()});await p.waitForTimeout(300);
 const v=await p.evaluate(()=>({edv:document.getElementById('a-lv-vol').value,esv:document.getElementById('b-lv-vol').value}));
 if(mode==='applynew')rec('new-patient',v.edv==='150'&&v.esv==='','LV after "Apply as new patient": '+JSON.stringify(v));else rec('add-current',v.edv==='150'&&v.esv==='60','LV after "Add to current patient": '+JSON.stringify(v));await p.close()}
console.log('scan_mix total',out.length,'fail',out.filter(x=>!x).length);await b.close()})()
