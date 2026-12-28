// eval18 checks that still apply after eval19: wide layout (now on a chamber page) and evidence DOIs.
module.exports=async function(H,rec,R,has,av){const {p}=H;
for(const w of [1280,1500,1920]){await p.setViewportSize({width:w,height:1000});await H.open('lv-vol');await H.pop('m');await H.fill('#a-lv-vol',150);await H.fill('#b-lv-vol',60);await p.waitForTimeout(200);
 const o=await p.evaluate(()=>{const rc=document.querySelector('.rcol'),inc=document.querySelector('.incard');const a=rc&&rc.getBoundingClientRect(),b=inc&&inc.getBoundingClientRect();return {sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth,side:a&&b?a.left>=b.right-1:false,rc:!!rc}});
 const ok=o.sw<=o.cw&&(w>=1500?o.side:!o.side);rec(1,`LAYOUT-${w}`,'lv-vol','viewport '+w,w>=1500?'results beside inputs, no overflow':'single column, no overflow','eval18 wide layout',JSON.stringify(o),ok)}
await p.setViewportSize({width:1280,height:900});
{await H.open('tr-ev');const t=await p.evaluate(()=>document.getElementById('app').innerHTML);const dois=['10.1161/CIRCIMAGING.125.018988','10.1016/j.jcmg.2021.02.009','10.1093/ehjci/jeac224','10.1148/radiol.2016151556'];rec(1,'EV-TR','tr-ev','evidence page','4 new DOIs','eval18',dois.filter(d=>t.includes(d)).length+'/4',dois.every(d=>t.includes(d)))}
}
