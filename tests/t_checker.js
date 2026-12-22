// בדיקה מקצה לקצה: הדף האמיתי מול המנוע האמיתי (engine-api v11) שרץ מקומית. שום בקשה לא יוצאת לרשת.
const {chromium}=require('playwright'),path=require('path');
const file=process.argv[2];
(async()=>{
const {default:C}=await import('./engine/engine.js');const {bootEngine}=await import('./engine/boot.js');
const lg=console.log;console.log=()=>{};const B=await bootEngine(C);console.log=lg;if(!B.ok)throw Error('engine');
let fail=false,delay=0;
const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:800}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.exposeFunction('__eng',async s=>{const q=JSON.parse(s);const f=fail;if(delay&&q.module==='routine')await new Promise(r=>setTimeout(r,delay));
 if(f&&q.module==='routine')throw Error('net');if(q.action==='read'){q.action='read_text';q.payload.text=globalThis.__txt;}
 console.log=()=>{};let r;try{r=api_call(JSON.stringify(q))}finally{console.log=lg}return typeof r==='string'?r:JSON.stringify(r)});
await p.route(/^https?:/,r=>r.abort());
const init=async()=>{await p.goto('file://'+path.resolve(file));await p.waitForTimeout(900);
 await p.evaluate(()=>{apiCall=async(module,action,payload)=>JSON.parse(await __eng(JSON.stringify({module,action,payload,lang:'he'})));
 imageToJpegB64=async()=>'x';selectedGender='female';selectedSkinType='dry';['authOverlay','splashOverlay','onboardingOverlay'].forEach(i=>{const e=document.getElementById(i);if(e)e.style.display='none'});document.getElementById('appRoot').style.display='';
 selectedGoals.clear();['anti-aging','brightening','acne'].forEach(g=>selectedGoals.add(g));try{activateTab(2)}catch(e){}})};
const health=h=>p.evaluate(h=>{Object.keys(healthAnswers).forEach(k=>healthAnswers[k]=!!h[k])},h);
const scan=async(t,how='text')=>{globalThis.__txt=t;await p.evaluate(async([t,how])=>{if(how==='text'){document.getElementById('pasteInput').value=t;await runPasteScan()}else await runLabelScan(new File(['x'],'a.jpg'))},[t,how]);await p.waitForTimeout(250+delay)};
const st=()=>p.evaluate(()=>{const r=document.getElementById('scanResult');const vis=e=>e.getClientRects().length>0;
 const goals=[...r.querySelectorAll('.lbl-ing')].map(c=>[c.dataset.ing,[...c.querySelectorAll('.lbl-fit,.conflict-alert-box')].filter(vis).map(e=>e.textContent)]).filter(x=>x[1].length);
 const btn=document.getElementById('addLabelToRoutineBtn'),n=r.querySelector('[role=note]');
 return {goalIds:[...new Set(goals.map(x=>x[0]))],box:n?n.textContent:'',boxTop:!!n&&n.parentElement===r.querySelector('.scan-card').firstElementChild,add:!!btn&&vis(btn)&&!btn.disabled,
  ok:[...r.querySelectorAll('.lbl-row')].some(e=>vis(e)&&/✅ על האריזה|✅.*מתאים גם בהריון/.test(e.textContent)),
  warn:[...r.querySelectorAll('.lbl-ing')].some(e=>e.innerText.includes('לא ייכנס לשגרה שלך')||e.innerText.includes('אבל בשגרה שלך')),
  boxInView:!!n&&n.getBoundingClientRect().top>=-1&&n.getBoundingClientRect().bottom<=innerHeight+1,y:scrollY}});
const wrong=async id=>{await p.evaluate(id=>document.querySelector(`[data-wrong="${id}"]`).click(),id);await p.waitForTimeout(250)};
let ok=0,n=0;const chk=(name,c,x)=>{n++;if(c)ok++;lg((c?'עבר  ':'נכשל ')+name+(c?'':'  '+JSON.stringify(x)))};
await init();
const H={preg:{pregnant:true},bf:{breastfeeding:true},iso:{isotretinoin:true},'preg+derm':{pregnant:true,derm:true},'iso+preg':{isotretinoin:true,pregnant:true}};
const R='Aqua, Retinol, Niacinamide, Hyaluronic Acid',F='Aqua, Retinal, Niacinamide',R2='Aqua, Retinoll, Niacinamide';
for(const how of['text','image'])for(const h in H){await health(H[h]);await scan(R,how);let s=await st();
 chk(`${how} ${h} רטינול`,s.box&&s.boxTop&&!s.add&&!s.goalIds.includes('ing_retinol'),s);
 await scan(F,how);s=await st();chk(`${how} ${h} משפחה`,s.box&&!s.add&&!s.goalIds.length,s)}
for(const h of[{}, {derm:true}]){await health(h);await scan(R);const s=await st();chk('בלי חסימה '+JSON.stringify(h),!s.box&&s.add&&s.goalIds.length>0,s)}
await health({pregnant:true});await scan('Aqua, Glycolic Acid 10%, Niacinamide');let s=await st();chk('גליקולית 10%',s.box&&!s.add&&!s.goalIds.length,s);
await scan('Aqua, Salicylic Acid 4%, Niacinamide');s=await st();chk('סליצילית 4%',s.box&&!s.add&&!s.goalIds.length,s);
await scan('Aqua, Glycolic Acid 5%');s=await st();chk('גליקולית 5% לבד: מותר, ✅ מוצג',!s.box&&s.add&&s.ok,s);
await scan('Aqua, Glycolic Acid 5%, Retinol');s=await st();chk('גליקולית 5% + רטינול: אין ✅ על מוצר חסום',s.box&&!s.ok,s);
// לא נכון
await scan(R2);await wrong('ing_retinol');s=await st();chk('"לא נכון?" על רטינול: ההודעה לא חוזרת',!s.goalIds.includes('ing_retinol')&&s.goalIds.includes('ing_niacinamide')&&s.add,s);
await wrong('ing_retinol');s=await st();chk('החזרה: נחסם שוב',s.box&&!s.goalIds.includes('ing_retinol'),s);
await scan('Aqua, Retinoll');await wrong('ing_retinol');s=await st();chk('הוצא הרכיב היחיד: ההודעה לא חוזרת',!s.goalIds.length,s);
await health({});await scan(R2);await wrong('ing_retinol');s=await st();chk('בלי מצב בריאותי, "לא נכון?": כמו קודם (ההודעה נשארת, מעומעמת)',s.goalIds.includes('ing_retinol'),s);
// כשל
await health({pregnant:true});fail=true;await scan(R);s=await st();chk('כשל: אין עידוד, אין הוספה',!s.goalIds.length&&!s.add,s);chk('כשל: אזהרת "לא ייכנס" על הרטינול נשארת',s.warn,s);
await scan('Aqua, Glycolic Acid 5%');s=await st();chk('כשל: אין ✅ הריכוז מתאים',!s.ok,s);
await scan(R);fail=false;await p.evaluate(()=>{document.querySelector('.scan-card').style.paddingBottom='900px';const x=document.getElementById('lblHealth');x.style.marginTop='900px';const r=document.getElementById('lblRetry');r.scrollIntoView();r.click()});await p.waitForTimeout(300);s=await st();chk('נסי שוב ← חסום: התיבה נגללת לתצוגה',s.box&&s.boxInView,s);
// קפיצת גלילה
await scan('Aqua, Retinol, Niacinamid, Ascorbic Acid, Salicylic Acid, Azelaic Acid');await p.evaluate(()=>{document.querySelector('.scan-card').style.paddingTop='900px'});await p.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));await p.waitForTimeout(500);await p.evaluate(()=>{document.querySelector('.scan-card').style.paddingBottom='1200px';document.querySelector('[data-wrong=ing_niacinamide]').scrollIntoView({block:'start'})});await p.waitForTimeout(400);const y0=(await st()).y;await wrong('ing_niacinamide');await p.waitForTimeout(500);s=await st();chk('מוצר חסום: נגיעה ברכיב אחר לא מקפיצה למעלה',s.box&&Math.abs(s.y-y0)<150,{y0,...s});
// מרוץ
delay=400;await health({});await scan(R2);await health({pregnant:true});await p.evaluate(()=>{recheckScan()});s=await st();chk('שינוי מצב, בזמן בדיקה: אין עידוד',!s.goalIds.length&&!s.add,s);await p.waitForTimeout(700);s=await st();chk('שינוי מצב: נחסם',s.box&&!s.goalIds.includes('ing_retinol'),s);
await p.evaluate(()=>{const b=document.querySelector('[data-wrong="ing_retinol"]');b.click();b.click()});await p.waitForTimeout(1300);s=await st();chk('הקשה כפולה מהירה: המצב האחרון קובע',s.box&&!s.goalIds.includes('ing_retinol'),s);
await health({});await p.evaluate(()=>recheckScan());await p.waitForTimeout(100);s=await st();chk('הסרת מצב: חוזר',!s.box&&s.add&&s.goalIds.includes('ing_retinol'),s);delay=0;
// שחזור אחרי טעינה מחדש
await health({});await scan(R);await p.evaluate(()=>{localStorage.setItem('glamlab_health',JSON.stringify({pregnant:true}))});await p.evaluate(async()=>{document.getElementById('scanResult').innerHTML='';await loadHealth();await restoreLastScan()});await p.waitForTimeout(300);s=await st();chk('שחזור עם מצב בריאותי',s.box&&!s.goalIds.includes('ing_retinol'),s);
// מסנני קרינה
const SUN='Aqua, Zinc Oxide, Retinyl Palmitate, Niacinamide';await scan(SUN);s=await st();chk('קרם הגנה עם רטינואיד מהמשפחה',s.box&&!s.add,s);
await p.evaluate(()=>{for(let i=0;i<30;i++)scannedProducts.push({name:'מוצר מדף '+i,ids:['ing_ha'],hold:['Aqua'+i],pct:{}})});
await scan(SUN);s=await st();chk('קרם הגנה כזה כשעל המדף 30 מוצרים',s.box&&!s.add,s);await scan(R);s=await st();chk('רטינול עם 30 מוצרים',s.box&&!s.add,s);
await p.evaluate(()=>{scannedProducts=[]});
// שאלת אישור
const ans=async id=>{await p.evaluate(id=>document.querySelector(`.lbl-choice[data-k="0"][data-id="${id}"]`).click(),id);await p.waitForTimeout(300)};
await scan('Aqua, Retinall, Niacinamide');s=await st();chk('שאלה פתוחה: אין הוספה',!s.add,s);await ans('ing_retinol');s=await st();chk('שאלה ← כן, רטינול: נחסם',s.box&&!s.add,s);
await ans('');s=await st();chk('שאלה (קרוב ל-retinal) ← אף אחד מהם: נחסם',s.box&&!s.add,s);
for(const t of ['Tretinoinn','Adapalen','Retinyl Palmitat','Retinaldehyd'])for(const h in H){await health(H[h]);await scan('Aqua, Niacinamide, '+t);s=await st();chk('שגיאת כתיב '+t+' '+h,s.box&&!s.add,s)}
await health({});await scan('Aqua, Niacinamide, Tretinoinn');s=await st();chk('שגיאת כתיב בלי מצב בריאותי: כמו קודם',!s.box&&s.add,s);
await health({pregnant:true});await scan('Aqua, Niacinamide, Tocopheryl Acetat, Squalan, Allantoinn');s=await st();chk('שגיאות כתיב לא קשורות: אין חסימת יתר',!s.box&&s.add,s);
await scan('Aqua, <img src=x onerror=window.__x=1>, Retinol');chk('טקסט חיצוני לא רץ',!await p.evaluate(()=>window.__x));
// פאז: חומצה חזקה בהריון על מדפים אקראיים
let leak=[];const pool=['ing_ha','ing_niacinamide','ing_salicylic','ing_glycolic','ing_vitamin_c','ing_azelaic','ing_lactic','ing_ceramides','ing_retinol'];
for(let i=0;i<60;i++){const k=1+i%6,sh=[];for(let j=0;j<k;j++)sh.push({name:'p'+j,ids:pool.filter((_,z)=>((i*7+j*5+z*3)%4)===0),pct:{},hold:[]});
 await p.evaluate(x=>{scannedProducts=x},sh);const t=i%2?'Aqua, Glycolic Acid 10%, Niacinamide':'Aqua, Salicylic Acid 4%, Glycolic Acid 5%';await health(i%3?{pregnant:true}:{pregnant:true,derm:true});await scan(t);s=await st();if(!s.box||s.add)leak.push([t,sh.map(x=>x.ids)])}
chk('60 מדפים אקראיים: חומצה חזקה תמיד נחסמת',!leak.length,{n:leak.length,ex:leak[0]});
lg(`${ok}/${n}; שגיאות דף: ${errs.length}`,errs.slice(0,3));await b.close();
})().catch(e=>{console.error(e);process.exit(1)});
