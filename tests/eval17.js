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
};
