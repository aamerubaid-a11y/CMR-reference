// eval23: eval22 recheck fixes (28 Dec 2026). Expected values by hand from the audit's synthetic cases.
module.exports=async function(H,rec,R,has,av){const {p}=H;
const go=async id=>{await p.evaluate(id=>{const b=document.createElement('button');b.dataset.open=id;document.getElementById('app').appendChild(b);b.click()},id);await p.waitForTimeout(300)};
const rep=async()=>{await p.evaluate(()=>document.getElementById('nav-report').click());await p.waitForTimeout(400);return p.evaluate(()=>document.getElementById('app').innerText)};
const copy=async v=>{await p.evaluate(()=>{window.__c='';navigator.clipboard.writeText=t=>{window.__c=t;return Promise.resolve()}});const b=await p.$(`[data-rcopy="${v}"]`);if(b){await b.click();await p.waitForTimeout(300)}return p.evaluate(()=>window.__c||'')};
// "LV EDV/BSA" is not a BSA line
{await H.open('lv-vol');const it=await p.evaluate(()=>window.__cmrParse('LV EDV/BSA 70 mL/m2\nLV EDV 140 mL').items);const b=it.find(i=>i.k==='bsa');
 rec(1,'SCAN-edvbsa-not-bsa','scan','LV EDV/BSA 70 mL/m2','no BSA item','audit',JSON.stringify(b||null),!b)}
{await H.open('lv-vol');const it=await p.evaluate(()=>window.__cmrParse('BSA: 1.9 m2\nBody surface area 1.9 m²').items);const b=it.find(i=>i.k==='bsa')||{};rec(1,'SCAN-bsa-line','scan','BSA: 1.9; Body surface area 1.9','BSA 1.9','still read',b.v,b.v==='1.9')}
// Clear page on LV clears the LV EDV copies it made
{await H.open('rv-vol');await H.pop('m');await H.fill('#lv-rv-vol',160);await go('lv-vol');await H.pop('m');await H.fill('#a-lv-vol',160);await H.fill('#a-lv-vol',170);await p.click('[data-reset]');await p.waitForTimeout(300);await go('rv-vol');const v=await p.$eval('#lv-rv-vol',e=>e.value);
 rec(1,'CLEAR-lv-copies','rv-vol','LV EDV 170 synced, then Clear page on LV','RV page LV EDV empty','audit',JSON.stringify(v),v==='')}
// ECV warnings reach the copied text
{await H.open('ecv');for(const [k,v] of Object.entries({hct:42,mpre:400,mpost:1000,bpre:1600,bpost:300}))await H.fill('#ecv-'+k,v);await p.waitForTimeout(300);await rep();const c=await copy('all');
 rec(1,'ECV-warn-copied','report','post-contrast myocardial T1 longer than native','warning in Copy all','audit',(c.match(/Check inputs:[^\n]{0,80}/)||['none'])[0],/Post-contrast T1 must be shorter than native T1/.test(c))}
// Copy all names held modules
{await H.open('lv-vol');await H.pop('m');await H.fill('#a-lv-vol',150);await go('rv-vol');await H.pop('m');await H.fill('#a-rv-vol',9999);await p.waitForTimeout(200);await rep();const c=await copy('all');
 rec(1,'COPY-names-held','report','LV valid, RV 9999','copy says RV not included','audit',(c.match(/Not included[^\n]*/)||['none'])[0],/Not included \(values outside the plausible range\): Right ventricle/.test(c)&&!/9999/.test(c))}
// BSA corrected on the page recalculates a volume that came from an index (scan path tested in scan_bsa.js)
}
