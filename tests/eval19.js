// eval19: valve calculators replaced by cutoff tables. Expected cells typed from the sources (CMR: the thresholds the eval18
// calculators used; echo: ACC/AHA 2020 Tables 13, 15–18, 20; ASE 2017; EAE/ASE 2009 Tables 9–11; Hahn & Zamorano 2017).
module.exports=async function(H,rec,R,has,av){const {p}=H;
const grab=async id=>{await H.open(id);return p.evaluate(()=>[...document.querySelectorAll('.cutcard')].map(c=>({cap:c.querySelector('h3').textContent,sec:(()=>{let s='',o=[];for(const tr of c.querySelectorAll('table.cut tbody tr')){if(tr.classList.contains('sub')){s=tr.textContent.trim();continue}if(tr.classList.contains('csrc')||tr.classList.contains('cnote'))continue;o.push([s,...[...tr.children].map((x,i)=>(i===0?x.childNodes[0].textContent:x.textContent).trim())])}return o})(),txt:c.textContent})))};
const E=(cards,cap,sub,param)=>{const c=cards.find(x=>x.cap.startsWith(cap));if(!c)return null;const r=c.sec.find(x=>(sub==null||x[0]===sub)&&x[1]===param);return r?r.slice(2).join(' | '):null};
const C=[
 ['ar-cut','CMR','Native aortic valve','Regurgitant fraction (%)','<15 | 15 to <32 | ≥32','Steeds & Myerson / Hashimoto 2022'],
 ['ar-cut','CMR','Native aortic valve','Regurgitant volume, direct (mL)','— | — | >40','Polte 2017'],
 ['ar-cut','CMR','Native aortic valve','Regurgitant volume, indirect (mL)','— | — | >62','Polte 2017'],
 ['ar-cut','CMR','After TAVI (paravalvular AR)','Regurgitant fraction (%)','<14 | ≥14: more than mild | —','Salaun 2016'],
 ['ar-cut','Echo',null,'Regurgitant fraction (%)','<30 | 30–49 | ≥50','ACC/AHA Table 15'],
 ['ar-cut','Echo',null,'Regurgitant volume (mL)','<30 | 30–59 | ≥60','ACC/AHA Table 15'],
 ['ar-cut','Echo',null,'EROA (cm²)','<0.10 | 0.10–0.29 | ≥0.30','ACC/AHA Table 15'],
 ['ar-cut','Echo',null,'Vena contracta (cm)','<0.3 | 0.3–0.6 | >0.6','ACC/AHA Table 15'],
 ['ar-cut','Echo',null,'Jet width (% of LVOT)','<25 | 25–64 | ≥65','ACC/AHA Table 15'],
 ['as-cut','CMR','Severity bands adopted from echo (phase contrast under-reads)','Peak velocity, PC (m/s)','2.0–2.9 | 3.0–3.9 | ≥4 (very severe ≥5)','ACC/AHA Table 13, adopted'],
 ['as-cut','CMR','Severity bands adopted from echo (phase contrast under-reads)','Mean gradient, PC (mmHg)','<20 | 20–39 | ≥40','ACC/AHA Table 13, adopted'],
 ['as-cut','CMR','Severity bands adopted from echo (phase contrast under-reads)','Planimetric AVA (cm²)','— | — | ≤1.0','SCMR Table 57'],
 ['as-cut','CMR','Severity bands adopted from echo (phase contrast under-reads)','AVA/BSA (cm²/m²)','— | — | ≤0.6','echo-adopted'],
 ['as-cut','Echo',null,'Peak velocity (m/s)','2.0–2.9 | 3.0–3.9 | ≥4.0 (very severe ≥5)','ACC/AHA Table 13'],
 ['as-cut','Echo',null,'Mean gradient (mmHg)','<20 | 20–39 | ≥40 (very severe ≥60)','ACC/AHA Table 13'],
 ['mr-cut','CMR','Primary MR (LV stroke volume − aortic forward flow)','Regurgitant fraction (%)','<20 | 20–40 | >40','Myerson 2016'],
 ['mr-cut','CMR','Primary MR (LV stroke volume − aortic forward flow)','Regurgitant volume (mL)','— | — | >55 (mortality ≥60)','Myerson 2016; Penicka 2018'],
 ['mr-cut','CMR','Primary MR (mitral inflow − aortic forward flow)','Regurgitant fraction (%)','— | — | >30','Polte 2017'],
 ['mr-cut','CMR','Primary MR (mitral inflow − aortic forward flow)','Regurgitant volume (mL)','— | — | >40','Polte 2017'],
 ['mr-cut','CMR','Secondary MR, LVEF <50%','Regurgitant fraction (%)','<20 | 20 to <35 | ≥35','Wang 2023'],
 ['mr-cut','CMR','Secondary MR, LVEF <50%','Regurgitant volume (mL)','No CMR grading','none'],
 ['mr-cut','Echo','Primary MR','Regurgitant fraction (%)','<30 | 30–49 | ≥50','ASE 2017'],
 ['mr-cut','Echo','Primary MR','Regurgitant volume (mL)','<30 | 30–59 | ≥60','ASE 2017'],
 ['mr-cut','Echo','Primary MR','EROA (cm²)','<0.20 | 0.20–0.39 | ≥0.40','ASE 2017'],
 ['mr-cut','Echo','Secondary MR','EROA (cm²)','— | <0.40 (progressive) | ≥0.40','ACC/AHA Table 18'],
 ['tr-cut','CMR',null,'TR fraction (%)','<20 | 20 to <40 (elevated risk) | ≥40 high risk; ≥50 highest','Margonato 2025; Zhan 2020'],
 ['tr-cut','CMR',null,'TR volume (mL)','<35 | 35 to <45 | ≥45','Wang 2021; Zhan 2020'],
 ['tr-cut','Echo',null,'EROA (cm²)','<0.20 | 0.20–0.39 | ≥0.40','ASE 2017'],
 ['tr-cut','Echo',null,'Regurgitant volume (mL)','<30 | 30–44 | ≥45','ASE 2017'],
 ['tr-cut','Echo','Proposed extension (severe · massive · torrential)','Vena contracta, biplane (mm)','7–13 | 14–20 | ≥21','Hahn 2017'],
 ['tr-cut','Echo','Proposed extension (severe · massive · torrential)','EROA, PISA (mm²)','40–59 | 60–79 | ≥80','Hahn 2017'],
 ['pr-cut','CMR',null,'PR fraction (%)','<20 | 20–40 | >40','review/ASE 2017'],
 ['pr-cut','CMR',null,'PR volume (mL)','No CMR grading','none'],
 ['pr-cut','Echo',null,'PR index','— | — | <0.77','ASE 2017 Table 16'],
 ['ms-cut','CMR',null,'Planimetric MVA, cine (cm²)','— | — | <1.65 (≈ cath ≤1.5)','Djavidani 2005'],
 ['ms-cut','CMR',null,'Mean gradient, PC (mmHg)','No CMR grading','none'],
 ['ms-cut','Echo',null,'MVA (cm²)','— | >1.5 (progressive) | ≤1.5 (very severe ≤1.0)','ACC/AHA Table 16'],
 ['ms-cut','Echo',null,'Pressure half-time (ms)','— | <150 (progressive) | ≥150','ACC/AHA Table 16'],
 ['ms-cut','Echo',null,'Mean gradient (mmHg)','<5 | 5–10 | >10','EAE/ASE 2009 Table 9'],
 ['ts-cut','CMR',null,'Any CMR measure','No CMR grading','none'],
 ['ts-cut','Echo',null,'Mean gradient (mmHg)','— | — | ≥5','EAE/ASE 2009 Table 10'],
 ['ts-cut','Echo',null,'Pressure half-time (ms)','— | — | ≥190','EAE/ASE 2009 Table 10'],
 ['ts-cut','Echo',null,'Valve area (cm²)','— | — | ≤1.0','EAE/ASE 2009 Table 10'],
 ['ps-cut','CMR',null,'Peak velocity, PC (m/s)','— | — | >4','SCMR Table 57'],
 ['ps-cut','CMR',null,'Conduit minimal diameter (mm)','— | — | <18','Martinez 1992'],
 ['ps-cut','Echo',null,'Peak velocity (m/s)','<3 | 3–4 | >4','EAE/ASE 2009 Table 11'],
 ['ps-cut','Echo',null,'Peak gradient (mmHg)','<36 | 36–64 | >64','EAE/ASE 2009 Table 11']];
const cache={};for(const [id,cap,sub,par,exp,prov] of C){cache[id]=cache[id]||await grab(id);const got=E(cache[id],cap,sub,par);rec(2,`CUT-${id}-${cap}-${sub||''}-${par}`,id,par,exp,prov,String(got),got===exp)}
// outcome markers present with population/source
for(const [id,mk] of [['ar-cut','LVESV/BSA'],['ar-cut','LGE'],['as-cut','ECV'],['mr-cut','LA emptying fraction'],['tr-cut','Liver ECV'],['tr-cut','RV free-wall longitudinal strain'],['pr-cut','RVESV/BSA']]){
 const t=(cache[id].find(c=>c.cap.startsWith('Supporting'))||{}).txt||'';rec(1,`MK-${id}-${mk}`,id,mk,'marker listed','eval18 thresholds carried over',t.includes(mk)?'present':'missing',t.includes(mk))}
// no calculator inputs anywhere on valve pages
for(const id of ['ar-cut','as-cut','mr-cut','tr-cut','pr-cut','ms-cut','ts-cut','ps-cut']){await H.open(id);const n=await p.$$eval('.app input,.app select',a=>a.length);rec(1,`NOINPUT-${id}`,id,'valve page','no inputs','owner: tables, not calculators',n,n===0)}
// tabs
{await H.open('aortic-valve');const t=await p.$$eval('.vtabs [role=tab]',a=>a.map(x=>x.textContent+':'+x.getAttribute('aria-selected')));const sub=await p.$$eval('.vsub button',a=>a.map(x=>x.textContent));
 await p.click('.vsub button:nth-child(2)');await p.waitForTimeout(300);const h=await p.evaluate(()=>location.hash+' '+document.querySelector('.dhead h2').textContent);
 rec(1,'UI-valve-tabs','aortic-valve','Aortic valve page','Cutoffs|Evidence tabs; lesion row switches to stenosis','approved two-row layout',t.join(',')+' / '+sub.join(',')+' / '+h,t.join(',')==='Cutoffs:true,Evidence:false'&&sub.join(',')==='Regurgitation,Stenosis'&&h==='#as-cut Aortic valve')}
// legacy links and favourites
for(const [old,exp] of [['ar-calc','ar-cut'],['mr-calc','mr-cut'],['sten-calc','ms-cut'],['valves','ar-cut']]){await H.open(old);const h=await p.evaluate(()=>location.hash);rec(1,`LEGACY-${old}`,old,'#'+old,'#'+exp,'old links keep working',h,h==='#'+exp)}
{await H.open('');await p.evaluate(()=>{localStorage.setItem('cmr-favs',JSON.stringify(['ar-calc','tr-calc','lv-vol']))});await p.reload();await p.waitForTimeout(500);const f=await p.evaluate(()=>JSON.parse(localStorage.getItem('cmr-favs')||'[]'));
 const t=await p.evaluate(()=>document.body.innerText);rec(1,'LEGACY-favs','home','favourites ar-calc, tr-calc','shown as Aortic valve and Tricuspid valve','favourites survive',JSON.stringify(f),/Aortic valve/.test(t)&&/Tricuspid valve/.test(t));await p.evaluate(()=>localStorage.removeItem('cmr-favs'))}
// report and scan carry no valve calculator sections or fields
{await H.open('lv-vol');await H.pop('m');await H.fill('#a-lv-vol',150);await p.evaluate(()=>document.getElementById('nav-report').click());await p.waitForTimeout(300);const t=await p.evaluate(()=>document.body.innerText);
 rec(1,'REPORT-no-valve','report','LV EDV 150','report lists LV only','valve calculators removed',(t.match(/EDV\s+150[^\n]*/)||['no LV row'])[0],!/\b(AR|MR|TR|PR|AS)\n/.test(t)&&!/regurgitation/i.test(t.split('NORMAL VALUES')[1]||'')&&/EDV\s+150/.test(t))}
{await H.open('lv-vol');const items=await p.evaluate(()=>window.__cmrParse('Aortic forward flow 80 mL\nAortic regurgitant volume 20 mL\nLV EDV 150 mL').items);const ks=items.map(i=>i.k);
 rec(1,'SCAN-no-valve','scan','aortic flows + LV EDV','only LV EDV mapped','no valve calculator to fill',JSON.stringify(ks),ks.includes('lvedv')&&!ks.some(k=>/^ao(fwd|rev)$/.test(k)))}
// echo source DOIs listed on each page
for(const [id,d] of [['ar-cut','10.1161/CIR.0000000000000923'],['mr-cut','10.1016/j.echo.2017.01.007'],['tr-cut','10.1093/ehjci/jex139'],['ps-cut','10.1016/j.echo.2008.11.029']]){await H.open(id);const h=await p.evaluate(()=>document.querySelector('.app').innerHTML);rec(1,`DOI-${id}`,id,'echo sources',d,'citation present',h.includes(d)?'present':'missing',h.includes(d))}
// eval20: every citation resolves to a numbered reference with a DOI; no long source text under rows
for(const id of ['ar-cut','as-cut','mr-cut','tr-cut','pr-cut','ms-cut','ts-cut','ps-cut']){await H.open(id);const o=await p.evaluate(()=>{const c=[...document.querySelectorAll('[data-cite]')];const bad=c.filter(a=>{const li=document.getElementById(a.getAttribute('href').slice(1));return !li||!li.querySelector('a[href^="https://doi.org/10."]')});const refs=document.querySelectorAll('.reflist li').length;const long=[...document.querySelectorAll('tr.csrc')].length;return {cites:c.length,bad:bad.length,refs,long}});
 rec(1,`REF-${id}`,id,'citations','all link to a reference with a DOI; no source paragraphs','owner: citations only, DOIs at page end',JSON.stringify(o),o.cites>0&&o.bad===0&&o.refs>0&&o.long===0)}
{await H.open('ar-cut');await p.evaluate(()=>document.querySelector('[data-cite]').click());await p.waitForTimeout(600);const h=await p.evaluate(()=>location.hash);rec(1,'REF-click-keeps-page','ar-cut','tap a citation','page address unchanged','scroll only',h,h==='#ar-cut')}
}
