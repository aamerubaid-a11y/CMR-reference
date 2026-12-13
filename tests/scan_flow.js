// eval12: scan review stages changes; Apply commits, Cancel and unticking leave existing values; destinations are correct.
// Real UI + bundled OCR on a synthetic image. Serve the repo root on http://localhost:8765 first.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:430,height:900}});const out=[];const rec=(id,ok,a)=>out.push((ok?'ok   ':'FAIL ')+id+' | '+a);
const rp=await b.newPage({viewport:{width:900,height:420}});
await rp.setContent(`<body style="font:24px Arial;padding:20px;background:#fff;color:#000"><table cellpadding=6>
<tr><td>BSA</td><td>2.0 m2</td></tr><tr><td>LV End-diastolic volume</td><td>160 mL (80 mL/m2)</td></tr><tr><td>LV Mass</td><td>140 g (70 g/m2)</td></tr>
<tr><td>RV Stroke volume</td><td>80 mL</td></tr><tr><td>Pulmonary forward flow</td><td>75 mL</td></tr></table></body>`);await rp.screenshot({path:'/tmp/rep12.png'});
const U=process.env.U||'http://localhost:8765/';await p.goto(U);await p.evaluate(()=>{try{localStorage.clear()}catch(e){}});await p.reload();await p.waitForTimeout(800);
const go=async id=>{await p.evaluate(id=>{const b=document.createElement('button');b.dataset.open=id;(document.getElementById('app')||document.body).appendChild(b);b.click()},id);await p.waitForTimeout(500)};
const val=async sel=>p.$eval(sel,e=>e.value).catch(()=>'(none)');
const fill=async(sel,v)=>{const e=await p.$(sel);await e.fill(String(v));await e.dispatchEvent('input');await p.waitForTimeout(200)};
const scanTo=async()=>{await p.click('#nav-report');await p.waitForTimeout(400);await p.click('[data-scan=start]');await p.click('[data-scan=ack]');await p.setInputFiles('#scanfile','/tmp/rep12.png');await p.waitForSelector('.srow',{timeout:180000})};
const rows=async()=>p.evaluate(()=>Object.fromEntries([...document.querySelectorAll('.srow')].map(r=>[r.querySelector('b').textContent,r.querySelector('input[type=number]').value+(r.querySelector('input').checked?'':'(off)')])));
await go('lv-vol');await fill('#a-lv-vol',155);
await scanTo();const R=await rows();rec('SCAN-parse',R['LV EDV']==='160'&&R['LV mass']==='140'&&R['RV SV']==='80'&&R['Pulmonary forward volume']==='75',JSON.stringify(R));
const i=await p.evaluate(()=>[...document.querySelectorAll('.srow')].findIndex(r=>r.querySelector('b').textContent==='LV EDV'));
await p.click(`[data-si="${i}"]`);await p.waitForTimeout(200);await p.click(`[data-si="${i}"]`);await p.waitForTimeout(200);
await go('lv-vol');const v1=await val('#a-lv-vol');rec('SCAN-toggle-no-fill',v1==='155','LV EDV after toggling twice before Apply: '+v1);
await p.click('#nav-report');await p.waitForTimeout(400);await p.click('[data-scan=cancel]');await p.waitForTimeout(200);
await go('lv-vol');const v2=await val('#a-lv-vol');await go('ar-calc');await p.selectOption('#av-m','indirect');await p.waitForTimeout(200);const pf0=await val('#av-pf');
rec('SCAN-cancel',v2==='155'&&!pf0,'after Cancel: LV EDV '+v2+', AR pulmonary forward flow "'+pf0+'"');
await scanTo();const j=await p.evaluate(()=>[...document.querySelectorAll('.srow')].findIndex(r=>r.querySelector('b').textContent==='LV EDV'));await p.click(`[data-si="${j}"]`);await p.click('[data-scan=apply]');await p.waitForTimeout(300);
await go('lv-vol');const v3=await val('#a-lv-vol'),m3=await val('#c-lv-vol');rec('SCAN-apply-unticked',v3==='155'&&m3==='140','after Apply with LV EDV unticked: EDV '+v3+', mass '+m3);
await go('ar-calc');await p.selectOption('#av-m','indirect');await p.waitForTimeout(200);const pf=await val('#av-pf');rec('SCAN-AR-pf',pf==='75','AR pulmonary forward flow after Apply: '+pf+' (RV SV 80 must not go here)');
await go('tr-calc');const tr=[await val('#av-rvsv'),await val('#av-pf')];rec('SCAN-TR',tr[0]==='80'&&tr[1]==='75','TR RVSV/PF: '+tr.join('/'));
await scanTo();await go('lv-vol');await p.click('[data-newpt]');await p.waitForTimeout(150);await p.click('[data-newpt]');await p.waitForTimeout(300);
await p.click('#nav-report');await p.waitForTimeout(400);const pend=await p.evaluate(()=>[!!document.querySelector('[data-scan=apply]'),document.querySelectorAll('.srow').length]);
await go('lv-vol');const v4=await val('#a-lv-vol'),m4=await val('#c-lv-vol');rec('SCAN-newpatient-discards',!pend[0]&&pend[1]===0&&v4===''&&m4==='','after New patient with a review pending: Apply present '+pend[0]+', rows '+pend[1]+', LV EDV "'+v4+'", mass "'+m4+'"');
console.log(out.join('\n'));await b.close()})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
