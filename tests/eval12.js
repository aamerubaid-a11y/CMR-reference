// eval12 reviewer reproductions. Expected values typed from the reviewer's examples and by hand; not computed by app code.
module.exports=async function(H,rec,R,has,av){const {p}=H;
const parse=async t=>{await H.open('lv-vol');return p.evaluate(x=>window.__cmrParse(x).items,t)};
const it=(L,k)=>L.find(i=>i.k===k)||{};
// 1. import pairs each number with its own unit
{const L=await parse('LV EDV 160 mL (80 mL/m²)\nBSA 2.0 m²');const x=it(L,'lvedv');rec(1,'IMP-edv-abs-with-index','scan','LV EDV 160 mL (80 mL/m²), BSA 2.0','160, included','reviewer example (was 320)',JSON.stringify(x),x.v==='160'&&x.inc===true)}
{const L=await parse('LV mass 140 g (70 g/m²)\nBSA 2.0 m²');const x=it(L,'lvmass');rec(1,'IMP-mass-abs-with-index','scan','LV mass 140 g (70 g/m²), BSA 2.0','140, included','reviewer example (was 280)',JSON.stringify(x),x.v==='140'&&x.inc===true)}
{const L=await parse('LV EDV index 80 mL/m²\nBSA 2.0 m²');const x=it(L,'lvedv');rec(1,'IMP-index-only','scan','LVEDVi 80 mL/m², BSA 2.0','160 calculated from index × BSA','80 × 2.0 by hand',JSON.stringify(x),x.v==='160'&&/indexed value × BSA/.test(x.note||''))}
{const L=await parse('LV EDV 160\nBSA 2.0 m²');const x=it(L,'lvedv');rec(1,'IMP-no-unit-held','scan','LV EDV 160 (no unit)','held for confirmation (unticked)','reviewer: hold ambiguous rows',JSON.stringify(x),x.v==='160'&&x.inc===false&&/unit not read/.test(x.note||''))}
{const L=await parse('LV EDV 160 mL (90 mL/m²)\nBSA 2.0 m²');const x=it(L,'lvedv');rec(1,'IMP-disagree-held','scan','160 mL vs 90 mL/m² × 2.0 = 180','held for confirmation','consistency check',JSON.stringify(x),x.inc===false&&/disagree/.test(x.note||''))}
{const L=await parse('Aortic regurgitant volume 0 mL');const x=it(L,'aorev');rec(1,'IMP-zero-reg','scan','Aortic regurgitant volume 0 mL','0 kept and included','reviewer: zero dropped',JSON.stringify(x),x.v==='0'&&x.inc===true)}
// 3. destinations: RV SV and pulmonary forward flow are separate
{const L=await parse('RV SV 80 mL\nPulmonary forward flow 75 mL');const r=it(L,'rvsv'),f=it(L,'pafwd');rec(1,'IMP-rvsv-vs-pf','scan','RV SV 80, pulmonary forward 75','RV SV fills TR/PR only; forward flow fills AR','reviewer: RVSV was mapped to AR forward-flow field',JSON.stringify([r.w,f.w]),!/AR/.test(r.w||'')&&/AR/.test(f.w||''))}
// 4. zero regurgitation is a valid result
for(const [id,o,lab,exp] of [['ar-calc',{m:'indirect',lvsv:80,pf:80},'Regurgitant fraction',/^Mild \(<15%\)$/],['mr-calc',{lvsv:80,fwd:80},'Regurgitant fraction',/^Mild \(<20%\)$/],['pr-calc',{m:'indirect',rvsv:80,lvsv:80},'PR fraction',/^Mild \(<20%\)$/],['tr-calc',{rvsv:80,pf:80},'TR fraction',/Below the 20% risk threshold/],['ar-calc',{fwd:80,rev:0},'Regurgitant fraction',/^Mild \(<15%\)$/]]){
 const rs=await av(id,o);const r=R(rs,lab);rec(2,`ZERO-${id}-${JSON.stringify(o)}`,id,JSON.stringify(o),'0.0% with the lowest grade','equal flows = no regurgitation (by hand)',r.val+' '+r.pills.join(' | '),/^0\.0/.test(r.val)&&has(r.pills,exp))}
{const rs=await av('ar-calc',{m:'indirect',lvsv:70,pf:80});const t=await H.text();rec(1,'AR-indirect-neg','ar-calc','LVSV 70 < PF 80','Check inputs message','negative result',t.replace(/\s+/g,' ').slice(0,160),/Check inputs/.test(t)&&!/Regurgitant fraction/.test(t))}
// 5/6. atrial helper provenance and method binding
const helper=async(vals)=>{for(const [k,v] of Object.entries(vals))await H.fill(`#${k}-la-vol`,v);await p.waitForTimeout(300)};
{await H.open('la-vol');await H.pop('m');await p.click('[data-atrtoggle]');await p.waitForTimeout(150);await helper({v_a4x:20,v_a2x:20,v_l4x:5});
 const a1=await p.$eval('#a-la-vol',e=>e.value);await helper({v_a4x:'',v_a2x:'',v_l4x:''});const a2=await p.$eval('#a-la-vol',e=>e.value);const st=(await H.text()).replace(/\s+/g,' ');
 rec(1,'ATR-helper-clear','la-vol','helper 20/20/5 then cleared','68.0 then empty','0.85×20×20÷5 = 68.0 by hand; reviewer: stale volume',JSON.stringify([a1,a2,st.slice(0,80)]),a1==='68.0'&&a2===''&&/Enter volumes/.test(st))}
{await H.open('la-vol');await H.pop('m');await H.fill('#a-la-vol',70);await p.click('[data-atrtoggle]');await p.waitForTimeout(150);await helper({v_a4x:20});await helper({v_a4x:''});const a=await p.$eval('#a-la-vol',e=>e.value);
 rec(1,'ATR-manual-kept','la-vol','manual 70, helper area typed then cleared without length','70 kept (helper never produced a value)','manual values are not helper-derived',a,a==='70')}
{await H.open('la-vol');await H.pop('m');await p.click('[data-atrtoggle]');await p.waitForTimeout(150);await helper({v_a4x:20,v_l4x:5});const t=await H.text();
 rec(1,'ATR-single-plane-LA','la-vol','LA helper 4ch only (single-plane)','no reference comparison; explains why','SCMR 2025 Table 13 has biplane and Simpson only',t.replace(/\s+/g,' ').slice(0,220),/no LA reference for that method/.test(t)&&!/reference \(/i.test(t)&&!/Within reference|Above reference|Below reference/.test(t))}
{await H.open('la-vol');await H.pop('m');await H.settings({method:'simpson'});await p.click('[data-atrtoggle]');await p.waitForTimeout(150);await helper({v_a4x:20,v_a2x:20,v_l4x:5});const t=await H.text();
 rec(1,'ATR-biplane-vs-simpson','la-vol','biplane helper with Simpson references selected','no comparison; asks to choose Biplane','method binding',t.replace(/\s+/g,' ').slice(0,220),/Choose Biplane area-length/.test(t)&&!/Within reference|Above reference|Below reference/.test(t))}
{await H.open('la-vol');await H.pop('m');await p.click('[data-atrtoggle]');await p.waitForTimeout(150);await helper({v_a4x:20,v_a2x:20,v_l4x:5});const t=await H.text();const ctx=await p.$eval('.rctx',e=>e.textContent);
 rec(1,'ATR-biplane-ok','la-vol','biplane helper with biplane references','compared; context names the helper','method preserved for export',ctx,/Within reference|Above reference|Below reference/.test(t)&&/area-length helper \(biplane\)/.test(ctx))}
};
