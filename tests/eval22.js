// eval22: recheck-audit fixes (28 Dec 2026). Expected behaviour from the audit; BSA by hand (Mosteller).
module.exports=async function(H,rec,R,has,av){const {p}=H;
const go=async id=>{await p.evaluate(id=>{const b=document.createElement('button');b.dataset.open=id;document.getElementById('app').appendChild(b);b.click()},id);await p.waitForTimeout(300)};
const rep=async()=>{await p.evaluate(()=>document.getElementById('nav-report').click());await p.waitForTimeout(400);return p.evaluate(()=>document.getElementById('app').innerText)};
const copy=async v=>{await p.evaluate(()=>{window.__c='';navigator.clipboard.writeText=t=>{window.__c=t;return Promise.resolve()}});const b=await p.$(`[data-rcopy="${v}"]`);if(b){await b.click();await p.waitForTimeout(300)}return p.evaluate(()=>window.__c||'')};
// AS: proposed MRI mild threshold kept out of the severity grid
{await H.open('as-cut');const o=await p.evaluate(()=>({grid:[...document.querySelectorAll('.cutcard')][0].textContent,mk:([...document.querySelectorAll('.cutcard')].find(c=>/Supporting/.test(c.textContent))||{}).textContent||''}));
 rec(2,'AS-mild-separate','as-cut','AS page','no 1.65 or 4.9 in the severity grid; listed as proposed MRI mild threshold','Kany 2025: lower limit; moderate/severe unchanged',`grid has 1.65: ${/1\.65/.test(o.grid)}; marker: ${/Proposed MRI threshold for mild AS/.test(o.mk)}`,!/1\.65|4\.9/.test(o.grid)&&/Proposed MRI threshold for mild AS[\s\S]*>1\.65 m\/s[\s\S]*>4\.9 mmHg/.test(o.mk))}
// BSA: implausible height or weight gives no BSA and a message
{await H.open('lv-vol');await H.pop('m');await p.click('[data-togglebsa]');await H.fill('#h-lv-vol',10);await H.fill('#w-lv-vol',5);await p.waitForTimeout(300);const b=await p.$eval('#bsa-lv-vol',e=>e.value);const m=await p.evaluate(()=>[...document.querySelectorAll('.bsa-calc .vmsg')].map(x=>x.textContent).join(' | '));
 rec(1,'BSA-hw-implausible','lv-vol','height 10 cm, weight 5 kg','no BSA; height message','audit: bypassed validation (was 0.12)',`bsa="${b}" ${m}`,b===''&&/Height is usually 90–230 cm/.test(m));
 await H.fill('#h-lv-vol',175);await H.fill('#w-lv-vol',70);await p.waitForTimeout(200);const b2=await p.$eval('#bsa-lv-vol',e=>e.value);rec(2,'BSA-hw-valid','lv-vol','175 cm, 70 kg','1.84','√(175×70/3600)=1.84',b2,b2==='1.84')}
// scanned BSA conflict held, and not used for indexed→absolute conversion
{await H.open('lv-vol');const it=await p.evaluate(()=>window.__cmrParse('BSA 1.9 m2\nBSA 2.3 m2\nLV EDVi 80 mL/m2').items);const b=it.find(i=>i.k==='bsa')||{},e=it.find(i=>i.k==='lvedv')||{};
 rec(1,'SCAN-bsa-conflict','scan','BSA 1.9 and 2.3; LV EDVi 80','BSA held; EDV not converted','audit',JSON.stringify([b.inc,b.note,e.v,e.note]),b.inc===false&&/different values/.test(b.note||'')&&!(e.v>0))}
{await H.open('lv-vol');const it=await p.evaluate(()=>window.__cmrParse('BSA 19 m2\nLV EDV 150 mL').items);const b=it.find(i=>i.k==='bsa')||{};rec(1,'SCAN-bsa-implausible','scan','BSA 19','held','plausible 0.5–3.5',JSON.stringify([b.inc,b.note]),b.inc===false)}
// LV EDV sync survives delete and retype
{await H.open('rv-vol');await H.pop('m');await H.fill('#lv-rv-vol',160);await go('lv-vol');await H.pop('m');await H.fill('#a-lv-vol',160);await H.fill('#a-lv-vol','');await H.fill('#a-lv-vol',175);await go('rv-vol');const v=await p.$eval('#lv-rv-vol',e=>e.value);
 rec(1,'SYNC-retype','rv-vol','LV EDV 160 → deleted → 175','RV page LV EDV 175','audit',v,v==='175');
 await H.fill('#lv-rv-vol',150);await go('lv-vol');await H.fill('#a-lv-vol',180);await go('rv-vol');const v2=await p.$eval('#lv-rv-vol',e=>e.value);rec(1,'SYNC-own-entry-kept','rv-vol','RV page LV EDV set to 150, then LV page 180','150 kept (user entry)','do not overwrite',v2,v2==='150')}
// indexed units in copy
{await H.open('lv-vol');await H.pop('m');await H.fill('#bsa-lv-vol',2);await H.fill('#a-lv-vol',150);await p.waitForTimeout(300);await rep();const c=await copy('all');rec(1,'COPY-index-units','report','LVEDV 150, BSA 2','EDV idx 75.0 mL/m²','audit',(c.match(/EDV idx[^;(]*/)||[''])[0],/EDV idx 75\.0 mL\/m²/.test(c))}
// warning shown on the report screen
{await H.open('lv-vol');await H.pop('m');await H.fill('#a-lv-vol',100);await H.fill('#b-lv-vol',120);await p.waitForTimeout(300);await rep();const w=await p.evaluate(()=>[...document.querySelectorAll('.rwarn')].map(x=>x.textContent).join(' '));rec(1,'REPORT-warning-shown','report','ESV > EDV','check-inputs warning on the report screen','audit',w.slice(0,80),/Check inputs/.test(w))}
}
