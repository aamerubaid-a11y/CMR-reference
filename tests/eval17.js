// eval17: repaired-TOF RV thresholds (Oosterhof 2007; Bokma 2016) and AR references. Boundaries typed from the abstracts.
module.exports=async function(H,rec,R,has,av){const {p}=H;const none=(ps,re)=>!ps.some(x=>re.test(x));
for(const [ctx,vals,lab,exp,neg,prov] of [
 ['gen',{bsa:1,a:160,b:60},'RVEDV/BSA',/^≥160 mL\/m²: above the limit for RV normalisation after PVR · derived in repaired TOF$/,null,'Oosterhof: normalisation when <160, so 160 is above'],
 ['gen',{bsa:1,a:159.9,b:60},'RVEDV/BSA',null,/repaired TOF/,'159.9: no TOF marker outside TOF'],
 ['tof',{bsa:1,a:159.9,b:60},'RVEDV/BSA',/^<160 mL\/m²: RV normalisation after PVR still expected$/,null,'own context shows the favourable side'],
 ['gen',{bsa:1,a:170,b:80},'RVESV/BSA',/^80–95 mL\/m²: above the favourable threshold \(<80\) for PVR timing · derived in repaired TOF$/,null,'Bokma: <80 favourable, so 80 is above'],
 ['gen',{bsa:1,a:170,b:95},'RVESV/BSA',/^80–95 mL\/m²/,null,'Bokma: >95 adverse, so 95 is intermediate'],
 ['gen',{bsa:1,a:170,b:95.1},'RVESV/BSA',/^>95 mL\/m²: higher risk of poor RV outcome and events after PVR · derived in repaired TOF$/,null,'Bokma >95'],
 ['gen',{bsa:1,a:170,b:79.9},'RVESV/BSA',null,/repaired TOF/,'79.9: no TOF marker outside TOF'],
 ['tof',{bsa:1,a:170,b:79.9},'RVESV/BSA',/^<80 mL\/m²: favourable RV outcome after PVR$/,null,'Bokma <80 favourable']]){
 const o={};if(ctx!=='gen')o.ctx=ctx;await H.open('rv-vol');await H.pop('m');if(Object.keys(o).length)await H.settings(o);for(const [k,v] of Object.entries(vals))await H.fill(`#${k}-rv-vol`,v);const rs=await H.rows();const r=R(rs,lab);
 rec(2,`TOF-${ctx}-${lab}-${JSON.stringify(vals)}`,'rv-vol',`${ctx} ${JSON.stringify(vals)}`,exp?String(exp):'no TOF marker',prov,r.pills.join(' | '),exp?has(r.pills,exp):none(r.pills,neg))}
for(const [o,lab,exp,prov] of [[{fwd:100,rev:30,bsa:1,rvesv:95.1},'RVESV/BSA',/^>95: higher risk of poor RV outcome and events after PVR \(repaired TOF\)$/,'Bokma >95'],[{fwd:100,rev:30,bsa:1,rvesv:80},'RVESV/BSA',/^80–95: above the favourable threshold/,'Bokma 80 inclusive'],[{fwd:100,rev:30,bsa:1,rvesv:79.9},'RVESV/BSA',/^<80: favourable RV outcome after PVR/,'Bokma <80'],[{fwd:100,rev:30,bsa:1,rvedv:159.9},'RVEDV/BSA',/^<160: RV normalisation/,'Oosterhof <160']]){
 const rs=await av('pr-calc',o);const r=R(rs,lab);rec(2,`PR-TOF-${JSON.stringify(o)}`,'pr-calc',JSON.stringify(o),String(exp),prov,r.pills.join(' | '),has(r.pills,exp))}
{const rs=await av('ar-calc',{fwd:100,rev:40});const t=await p.evaluate(()=>document.body.textContent);rec(1,'AR-refs','ar-calc','AR page','Bali 2026 and Harris 2017 cited; indirect-method note present in source','owner request eval17',t.length,/Bali 2026 meta-analysis/.test(t)&&/Harris 2017/.test(t))}
{await H.open('ar-calc');await H.sel('#av-m','indirect');await p.waitForTimeout(200);const t=await p.evaluate(()=>document.body.textContent);rec(1,'AR-indirect-note','ar-calc','indirect method','note: forward equals net only without PR; net-minus-net does not quantify AR','Mehmood 2026',t.length,/equals net flow only without pulmonary regurgitation/.test(t)&&/does not quantify AR/.test(t))}
};
