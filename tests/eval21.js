// eval21: independent audit fixes (28 Dec 2026). Expected behaviour from the audit's reproduction steps.
module.exports=async function(H,rec,R,has,av){const {p}=H;
const go=async id=>{await p.evaluate(id=>{const b=document.createElement('button');b.dataset.open=id;document.getElementById('app').appendChild(b);b.click()},id);await p.waitForTimeout(300)};
const rep=async()=>{await p.evaluate(()=>document.getElementById('nav-report').click());await p.waitForTimeout(400);return p.evaluate(()=>document.getElementById('app').innerText)};
const copyAll=async()=>{await p.evaluate(()=>{window.__clip='';navigator.clipboard.writeText=t=>{window.__clip=t;return Promise.resolve()}});const b=await p.$('[data-rcopy]');if(b){await b.click();await p.waitForTimeout(300)}return p.evaluate(()=>window.__clip||'')};
// A1 out-of-range values are held back from the report and Copy all, on every calculator module
for(const [id,setup,bad] of [
 ['lv-vol',async()=>{await H.pop('m');await H.fill('#a-lv-vol',9999)},/9999/],
 ['rv-vol',async()=>{await H.pop('m');await H.fill('#a-rv-vol',9999)},/9999/],
 ['la-vol',async()=>{await H.pop('m');await H.fill('#a-la-vol',9999)},/9999/],
 ['ra-vol',async()=>{await H.pop('m');await H.fill('#a-ra-vol',9999)},/9999/],
 ['ao-calc',async()=>{await p.click('[data-aosex=m]');await H.fill('#ao-age',50);await H.fill('#ao-d',999)},/999/],
 ['ecv',async()=>{for(const [k,v] of Object.entries({hct:95,mpre:1000,mpost:450,bpre:1600,bpost:300}))await H.fill('#ecv-'+k,v)},/ECV/],
 ['iron',async()=>{await p.click('[data-ironf="1.5"]');await H.fill('#ir-c',5000)},/5000/]]){
 await H.open(id);await setup();await p.waitForTimeout(800);const held=await p.evaluate(()=>!!document.querySelector('#warnbar'));const t=await rep();const c=await copyAll();
 const ok=held&&/Not included until corrected/.test(t)&&!bad.test(c.replace(/CMR Reference[^\n]*/,''));
 rec(1,`HOLD-${id}`,id,'out-of-range value','held on page; not in report or Copy all','audit critical #1',`held=${held} notice=${/Not included until corrected/.test(t)} copy="${c.slice(0,80)}"`,ok)}
// A1b a valid page still reports alongside a held one
{await H.open('lv-vol');await H.pop('m');await H.fill('#a-lv-vol',150);await go('rv-vol');await H.pop('m');await H.fill('#a-rv-vol',9999);await p.waitForTimeout(200);
 const t=await rep();const c=await copyAll();rec(1,'HOLD-mixed','report','LV valid, RV 9999','LV reported, RV held','audit critical #1',c.slice(0,90),/EDV 150/.test(c)&&!/9999/.test(c)&&/Not included until corrected:[^\n]*Right ventricle/.test(t))}
// A5 abnormal absolute volume kept when the indexed value is normal
{await H.open('lv-vol');await H.pop('m');await H.fill('#bsa-lv-vol',2.6);await H.fill('#a-lv-vol',230);await p.waitForTimeout(300);await rep();const c=await copyAll();
 rec(1,'KEY-abs-abnormal','report','LVEDV 230 mL, BSA 2.6 (index 88.5 normal)','Copy all includes EDV 230 (above reference)','audit high',c.slice(0,200),/EDV idx 88\.5/.test(c)&&/EDV 230/.test(c))}
// A6 tapping "Compared with" does not change the context
{await H.open('rv-vol');await H.pop('m');await H.fill('#a-rv-vol',150);await p.waitForTimeout(200);const sel=()=>p.evaluate(()=>[...document.querySelectorAll('button[data-ctx]')].map(b=>b.dataset.ctx+(b.classList.contains('on')||b.getAttribute('aria-pressed')==='true'?'*':'')).join('|')+' :: '+document.querySelector('.rctx').textContent);const before=await sel();await p.click('.rctx');await p.waitForTimeout(300);
 const after=await sel();rec(1,'CTX-text-inert','rv-vol','tap Compared with','context unchanged','audit high',before===after?'unchanged':before+' → '+after,before===after)}
// A3 removing weight clears the BSA it produced; a typed BSA is kept
{await H.open('lv-vol');await H.pop('m');await p.evaluate(()=>{const b=document.querySelector('[data-togglebsa]');if(b)b.click()});await p.waitForTimeout(200);
 const has=await p.$('#w-lv-vol');if(!has){const t=await p.$$eval('button',a=>a.map(x=>x.textContent).filter(x=>/height|weight|BSA/i.test(x)));rec(1,'BSA-hw-clear','lv-vol','helper','found','',JSON.stringify(t),false)}
 else{await H.fill('#h-lv-vol',175);await H.fill('#w-lv-vol',70);const b1=await p.$eval('#bsa-lv-vol',e=>e.value);await H.fill('#w-lv-vol','');await p.waitForTimeout(200);const b2=await p.$eval('#bsa-lv-vol',e=>e.value);
  rec(2,'BSA-hw-clear','lv-vol','175 cm, 70 kg, then weight deleted','BSA 1.84 then cleared','Mosteller √(175×70/3600)=1.84; audit high',b1+' → "'+b2+'"',b1==='1.84'&&b2==='');
  await H.fill('#bsa-lv-vol',1.9);await H.fill('#h-lv-vol','');await p.waitForTimeout(200);const b3=await p.$eval('#bsa-lv-vol',e=>e.value);rec(1,'BSA-typed-kept','lv-vol','typed BSA 1.9, then height cleared','1.9 kept','typed value is the user\'s',b3,b3==='1.9')}}
// A4 editing LV EDV updates the RV page's LV EDV when it still holds the old value; a different RV-page entry is kept
{await H.open('rv-vol');await H.pop('m');await H.fill('#lv-rv-vol',160);await go('lv-vol');await H.pop('m');await H.fill('#a-lv-vol',160);await H.fill('#a-lv-vol',175);await p.waitForTimeout(200);
 await go('rv-vol');const v=await p.$eval('#lv-rv-vol',e=>e.value).catch(()=>'no field');
 rec(1,'SYNC-lvedv','rv-vol','LV EDV 160 on both pages, then LV page edited to 175','RV page LV EDV 175','audit high',v,v==='175')}
}
