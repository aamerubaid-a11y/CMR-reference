// eval13 third-review reproductions. Expected values typed from the reviewer's examples and by hand.
module.exports=async function(H,rec,R,has,av){const {p}=H;
const parse=async t=>{await H.open('lv-vol');return p.evaluate(x=>window.__cmrParse(x).items,t)};const it=(L,k)=>L.find(i=>i.k===k)||{};
{const x=it(await parse('LV EDV 240 mm'),'lvedv');rec(1,'IMP-wrong-unit','scan','LV EDV 240 mm','held: unit does not match mL','reviewer example (was a ticked 240 mL)',JSON.stringify(x),x.inc===false&&/does not match mL/.test(x.note||''))}
{const x=it(await parse('LV ESV 60 mL\nLV ESV 72 mL'),'lvesv');rec(1,'IMP-conflict','scan','LV ESV 60 mL and 72 mL','held: different values found','reviewer example (was silently 60)',JSON.stringify(x),x.inc===false&&/different values found \(60, 72 mL\)/.test(x.note||''))}
{const x=it(await parse('LV ESV 60 mL\nLV ESV 60 mL'),'lvesv');rec(1,'IMP-repeat-same','scan','LV ESV 60 mL twice','kept and ticked (same value)','no false conflict',JSON.stringify(x),x.v==='60'&&x.inc===true)}
{const x=it(await parse('LV mass 140 g (70 mL/m²)'),'lvmass');rec(1,'IMP-wrong-index-unit','scan','LV mass 140 g (70 mL/m²)','held: indexed unit does not match','unit check on indexed values',JSON.stringify(x),x.inc===false&&/does not match g/.test(x.note||''))}
{await H.open('ecv');for(const [k,v] of Object.entries({hct:42,mpre:1000,mpost:450,bpre:1600,bpost:1590}))await H.fill('#ecv-'+k,v);await p.waitForTimeout(300);const t=await H.text();
 rec(2,'ECV-out-of-range','ecv','blood T1 1600 → 1590 (fixture)','Not calculated; no ECV grade','reviewer: ECV 5568.0% was graded',t.replace(/\s+/g,' ').slice(0,240),/Not calculated: the inputs give an ECV of/.test(t)&&!/(Within|Above|Below) (the )?reference/i.test(t))}
{await H.open('lv-vol');await H.pop('m');await H.fill('#a-lv-vol',150);await H.fill('#b-lv-vol',60);await p.waitForTimeout(300);await p.evaluate(()=>{try{Object.defineProperty(navigator,'clipboard',{value:{writeText:()=>Promise.reject(new Error('blocked'))},configurable:true})}catch(e){}document.execCommand=()=>false});
 await p.click('[data-copyres]');await p.waitForTimeout(300);const b=await p.$eval('[data-copyres]',e=>e.textContent);
 rec(1,'COPY-fail-honest','lv-vol','clipboard rejects and execCommand returns false','button says Copy failed, never Copied','reviewer: false "Copied"',b,/Copy failed/.test(b)&&!/Copied/.test(b))}
};
