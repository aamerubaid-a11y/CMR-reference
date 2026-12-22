// eval18: Villar-Calle liver ECV tertiles, Romano RVFWLS, Uretsky LVEDV fall, Salaun post-TAVI AR, fill from chamber pages, wide layout.
// Expected values typed from the abstracts / hand arithmetic, not from app code.
module.exports=async function(H,rec,R,has,av){const {p}=H;
for(const [x,exp,prov] of [[32.5,/^Lowest tertile/,'≤32.5 lowest'],[32.6,/^Middle tertile/,'>32.5 middle'],[41.3,/^Middle tertile/,'41.3 still middle'],[41.4,/^Top tertile/,'>41.3 top']]){
 const rs=await av('tr-calc',{rvsv:100,pf:60,lecv:x});const r=R(rs,'Liver ECV · tertile');rec(2,`TR-liverECV-${x}`,'tr-calc','liver ECV '+x,String(exp),'Villar-Calle 2026 '+prov,r.pills.join(' | '),has(r.pills,exp))}
for(const [x,exp,prov] of [[-16,/^Magnitude ≤16%/,'−16 is the median: worse half'],[-16.1,/^Magnitude >16%/,'−16.1 better'],[16,/^Magnitude ≤16%/,'positive entry treated as magnitude'],[-22,/^Magnitude >16%/,'−22 better']]){
 const rs=await av('tr-calc',{rvsv:100,pf:60,rvfwls:x});const r=R(rs,'RV free-wall longitudinal strain');rec(2,`TR-RVFWLS-${x}`,'tr-calc','RVFWLS '+x,String(exp),'Romano 2021 '+prov,r.pills.join(' | '),has(r.pills,exp))}
{const rs=await av('mr-calc',{lvsv:170,fwd:100,ef:60});const r=R(rs,'Expected LVEDV fall after MR correction');rec(2,'MR-Uretsky','mr-calc','RVol 70, LVEF 60','117 mL (70/0.60=116.7)','Uretsky 2020',r.val,/^117\b/.test(r.val))}
{const rs=await av('mr-calc',{lvsv:170,fwd:100,ef:60,edv:250});const t=await H.text();rec(2,'MR-Uretsky-post','mr-calc','LVEDV 250','post-correction LVEDV 133 in source text','250−117',(t.match(/Expected LVEDV after[^\n]{0,60}/)||[''])[0],/Expected LVEDV after correction[^\n]{0,30}133/.test(t))}
async function tavi(o){await H.open('ar-calc');await H.sel('#av-pv','tavi');for(const [k,v] of Object.entries(o))await H.fill('#av-'+k,v);return H.rows()}
for(const [rev,exp] of [[13.9,/^<14%: consistent with mild paravalvular AR$/],[14,/^≥14%: more than mild paravalvular AR likely$/]]){
 const rs=await tavi({fwd:100,rev});const r=R(rs,'Regurgitant fraction');rec(2,`AR-TAVI-RF-${rev}`,'ar-calc','after TAVI RF '+rev,String(exp),'Salaun 2016 RF<14',r.pills.join(' | '),has(r.pills,exp))}
{const rs=await tavi({fwd:100,rev:40});const r=R(rs,'Regurgitant volume');rec(2,'AR-TAVI-RVol','ar-calc','after TAVI RVol 40','Not graded after TAVI','no TAVI RVol threshold',r.pills.join(' | '),has(r.pills,/Not graded after TAVI/)&&!has(r.pills,/Severe/))}
{const rs=await tavi({fwd:100,rev:40,bsa:1,esv:50});const r=R(rs,'LVESV/BSA');rec(2,'AR-TAVI-NAT','ar-calc','after TAVI LVESVi 50','label derived in native AR','native AR data',r.pills.join(' | '),r.pills.length>0&&r.pills.every(x=>/derived in native AR/.test(x)))}
{const rs=await av('ar-calc',{fwd:100,rev:40});const r=R(rs,'Regurgitant fraction');rec(2,'AR-native-unchanged','ar-calc','native RF 40','native grades, no paravalvular wording','unchanged',r.pills.join(' | '),r.pills.length>0&&!has(r.pills,/paravalvular/))}
// fill from chamber pages
{await H.open('lv-vol');await H.pop('m');await H.fill('#a-lv-vol',180);await H.fill('#b-lv-vol',80);await p.evaluate(()=>{const b=document.createElement('button');b.dataset.open='mr-calc';document.getElementById('app').appendChild(b);b.click()});await p.waitForTimeout(400);
 const b=await p.evaluate(()=>{const x=document.querySelector('[data-usech]');return x?x.textContent:''});
 await p.evaluate(()=>document.querySelector('[data-usech]')&&document.querySelector('[data-usech]').click());await p.waitForTimeout(300);
 const v=await p.evaluate(()=>({lvsv:document.getElementById('av-lvsv').value,edv:document.getElementById('av-edv').value,ef:document.getElementById('av-ef').value,btn:!!document.querySelector('[data-usech]')}));
 rec(1,'FILL-mr','mr-calc','LV 180/80 on LV page','button lists LVSV 100, LVEDV 180, LVEF 55.6; fills them; button disappears','100, 180, 55.6',b+' → '+JSON.stringify(v),/LVSV 100 mL/.test(b)&&v.lvsv==='100'&&v.edv==='180'&&v.ef==='55.6'&&!v.btn)}
{await p.evaluate(()=>{const b=document.createElement('button');b.dataset.open='ar-calc';document.getElementById('app').appendChild(b);b.click()});await p.waitForTimeout(400);await H.fill('#av-edv',200);const bt=await p.evaluate(()=>document.querySelector('[data-usech]').textContent);await p.evaluate(()=>document.querySelector('[data-usech]').click());await p.waitForTimeout(300);const v=await p.evaluate(()=>({edv:document.getElementById('av-edv').value,esv:document.getElementById('av-esv').value}));rec(1,'FILL-no-overwrite','ar-calc','typed LVEDV 200 then fill','LVEDV stays 200, LVESV filled 80','fill only empty fields',bt+' → '+JSON.stringify(v),v.edv==='200'&&v.esv==='80'&&!/LVEDV/.test(bt))}
// wide layout
for(const w of [1280,1500,1920]){await p.setViewportSize({width:w,height:1000});await H.open('ar-calc');await H.fill('#av-fwd',100);await H.fill('#av-rev',40);await p.waitForTimeout(200);
 const o=await p.evaluate(()=>{const rc=document.querySelector('.rcol'),inc=document.querySelector('.incard');const a=rc&&rc.getBoundingClientRect(),b=inc&&inc.getBoundingClientRect();return {sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth,side:a&&b?a.left>=b.right-1:false,rc:!!rc}});
 const ok=o.sw<=o.cw&&(w>=1500?o.side:!o.side);rec(1,`LAYOUT-${w}`,'ar-calc','viewport '+w,w>=1500?'results beside inputs, no overflow':'single column, no overflow','eval18 wide layout',JSON.stringify(o),ok)}
await p.setViewportSize({width:1280,height:900});
{await H.open('tr-ev');const t=await p.evaluate(()=>document.getElementById('app').innerHTML);const dois=['10.1161/CIRCIMAGING.125.018988','10.1016/j.jcmg.2021.02.009','10.1093/ehjci/jeac224','10.1148/radiol.2016151556'];rec(1,'EV-TR','tr-ev','evidence page','4 new DOIs','eval18',dois.filter(d=>t.includes(d)).length+'/4',dois.every(d=>t.includes(d)))}
}
