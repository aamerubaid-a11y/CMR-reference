// eval13 third-review reproductions. Expected values typed from the reviewer's examples and by hand.
module.exports=async function(H,rec,R,has,av){const {p}=H;
const parse=async t=>{await H.open('lv-vol');return p.evaluate(x=>window.__cmrParse(x).items,t)};const it=(L,k)=>L.find(i=>i.k===k)||{};
{const x=it(await parse('LV EDV 240 mm'),'lvedv');rec(1,'IMP-wrong-unit','scan','LV EDV 240 mm','held: unit does not match mL','reviewer example (was a ticked 240 mL)',JSON.stringify(x),x.inc===false&&/does not match mL/.test(x.note||''))}
{const x=it(await parse('LV ESV 60 mL\nLV ESV 72 mL'),'lvesv');rec(1,'IMP-conflict','scan','LV ESV 60 mL and 72 mL','held: different values found','reviewer example (was silently 60)',JSON.stringify(x),x.inc===false&&/different values found \(60, 72 mL\)/.test(x.note||''))}
{const x=it(await parse('LV ESV 60 mL\nLV ESV 60 mL'),'lvesv');rec(1,'IMP-repeat-same','scan','LV ESV 60 mL twice','kept and ticked (same value)','no false conflict',JSON.stringify(x),x.v==='60'&&x.inc===true)}
{const x=it(await parse('LV mass 140 g (70 mL/m²)'),'lvmass');rec(1,'IMP-wrong-index-unit','scan','LV mass 140 g (70 mL/m²)','held: indexed unit does not match','unit check on indexed values',JSON.stringify(x),x.inc===false&&/does not match g/.test(x.note||''))}
for(const [id,o] of [['ar-calc',{fwd:50,rev:100}],['pr-calc',{fwd:50,rev:100}]]){const rs=await av(id,o);const t=await H.text();
 rec(2,`FRAC-${id}-200`,id,JSON.stringify(o),'no fraction or grade; Check inputs','reviewer: RF 200.0% was graded',t.replace(/\s+/g,' ').slice(0,200),/fraction above 100%/.test(t)&&!/200\.0/.test(t)&&!rs.some(r=>/fraction/i.test(r.lab)))}
{const rs=await av('ar-calc',{fwd:80,rev:80});const r=R(rs,'Regurgitant fraction');rec(2,'FRAC-ar-100','ar-calc','fwd 80, rev 80','100.0% still calculated (boundary)','r = f is possible arithmetic, not >100',r.val,/^100\.0/.test(r.val))}
{await H.open('ecv');for(const [k,v] of Object.entries({hct:42,mpre:1000,mpost:450,bpre:1600,bpost:1590}))await H.fill('#ecv-'+k,v);await p.waitForTimeout(300);const t=await H.text();
 rec(2,'ECV-out-of-range','ecv','blood T1 1600 → 1590 (fixture)','Not calculated; no ECV grade','reviewer: ECV 5568.0% was graded',t.replace(/\s+/g,' ').slice(0,240),/Not calculated: the inputs give an ECV of/.test(t)&&!/(Within|Above|Below) (the )?reference/i.test(t))}
{await H.open('ar-calc');for(const [k,v] of Object.entries({fwd:50,rev:100}))await H.fill('#av-'+k,v);await p.waitForTimeout(300);await p.evaluate(()=>navigator.clipboard.writeText('SENTINEL')).catch(()=>{});await p.click('[data-copyres]');await p.waitForTimeout(200);const b=await p.$eval('[data-copyres]',e=>e.textContent);let c='';try{c=await p.evaluate(()=>navigator.clipboard.readText())}catch(e){}
 rec(1,'COPY-no-invalid-fraction','ar-calc','copy with regurgitant volume > forward flow','nothing copied (no result to export); clipboard unchanged','invalid results must not enter exports',b+' || '+c.slice(0,120),/Nothing to copy yet/.test(b)&&!/200\.0/.test(c))}
{await av('mr-calc',{lvsv:100,fwd:60});await p.evaluate(()=>{try{Object.defineProperty(navigator,'clipboard',{value:{writeText:()=>Promise.reject(new Error('blocked'))},configurable:true})}catch(e){}document.execCommand=()=>false});
 await p.click('[data-copyres]');await p.waitForTimeout(300);const b=await p.$eval('[data-copyres]',e=>e.textContent);
 rec(1,'COPY-fail-honest','mr-calc','clipboard rejects and execCommand returns false','button says Copy failed, never Copied','reviewer: false "Copied"',b,/Copy failed/.test(b)&&!/Copied/.test(b))}
};
