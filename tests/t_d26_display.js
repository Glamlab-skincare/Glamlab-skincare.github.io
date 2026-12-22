// בדיקת תצוגה D26: מוצר חסום לא מלווה בהודעת מטרה. המנוע מוחלף בתשובה מדומה.
const { chromium } = require('playwright'); const path = require('path');
const file = process.argv[2];
(async () => {
 const b = await chromium.launch(); const p = await b.newPage();
 const errors = []; p.on('pageerror', e => errors.push(e.message));
 await p.route(/^https?:/, r => r.abort());
 await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(800);
 const run = c => p.evaluate(async c => {
  Object.assign(healthAnswers, { pregnant:false, breastfeeding:false, isotretinoin:false }, c.health);
  requestRoutine = async () => {
   if (c.fail) throw new Error('x');
   return { ok:true, data:{ am:[], pm:[], removed:{ items: c.removed || [] }, blocked_products: c.byProduct ? [{ name: serverName(document.getElementById('lblProductName').value), reason:'HEALTH_RETINOID_FAMILY', text:'חסום ברמת המוצר' }] : [] } };
  };
  const rec = (id, raw, pos) => ({ ingredient_id:id, canonical_he:raw, raw, position:pos });
  renderLabelResult({ items:[1,2], _from:'text', product_notes:[], percents:{}, explain:{},
   groups:{ recognized:[rec('ing_retinol','retinol',1), rec('ing_vitamin_c_derivative','sap',2)], confirm:[], attention:[], info:[], known_unanalyzed:[], base:[], vehicle:[], not_analyzed:[], sun_filters:[] },
   goal_feedback:[ { ingredient:'ing_retinol', kind:'caution', text:'תני לו זמן' }, { ingredient:'ing_vitamin_c_derivative', kind:c.sapKind || 'fit', text:'הבהרת כתמים' } ] });
  await new Promise(r => setTimeout(r, 150));
  const shown = e => { for (; e && e.id !== 'scanResult'; e = e.parentElement) if (e.style.display === 'none') return false; return !!e; };
  const card = id => document.querySelector(`#scanResult .lbl-ing[data-ing="${id}"]`);
  const msg = (id, t) => [...card(id).querySelectorAll('.conflict-alert-box,.lbl-fit')].some(e => e.textContent.includes(t) && shown(e));
  const box = document.querySelector('#scanResult [role="note"]');
  const btn = document.getElementById('addLabelToRoutineBtn');
  return { retinolMsg: msg('ing_retinol','תני לו זמן'), sapMsg: msg('ing_vitamin_c_derivative','הבהרת'), box: !!box,
   boxFirst: !!box && !!(box.compareDocumentPosition(card('ing_retinol')) & Node.DOCUMENT_POSITION_FOLLOWING), canAdd: shown(btn) && !btn.disabled };
 }, c);
 const item = [{ id:'ing_retinol', reason:'PREGNANCY_RETINOID' }];
 const blocked = { retinolMsg:false, sapMsg:false, box:true, boxFirst:true, canAdd:false };
 const cases = [
  ['הריון', { health:{pregnant:true}, removed:item }, blocked],
  ['הנקה', { health:{breastfeeding:true}, removed:[{ id:'ing_retinol', reason:'BREASTFEEDING_RETINOID' }] }, blocked],
  ['רואקוטן (שני רכיבים חסומים)', { health:{isotretinoin:true}, removed:[{ id:'ing_retinol', reason:'ISOTRETINOIN_ACTIVE' },{ id:'ing_vitamin_c_derivative', reason:'ISOTRETINOIN_ACTIVE' }] }, { ...blocked, sapMsg:false }],
  ['חסימה ברמת המוצר', { health:{pregnant:true}, byProduct:true }, { ...blocked, sapMsg:false }],
  ['אזהרה על רכיב אחר נשארת', { health:{pregnant:true}, removed:item, sapKind:'caution' }, { ...blocked, sapMsg:true }],
  ['בדיקה נכשלה', { health:{pregnant:true}, fail:true }, { retinolMsg:false, sapMsg:false, box:false, boxFirst:false, canAdd:false }],
  ['בלי מצב בריאותי', { health:{} }, { retinolMsg:true, sapMsg:true, box:false, boxFirst:false, canAdd:true }],
  ['הריון, לא נחסם', { health:{pregnant:true} }, { retinolMsg:true, sapMsg:true, box:false, boxFirst:false, canAdd:true }],
 ];
 let bad = 0;
 for (const [name, c, want] of cases) {
  const got = await run(c);
  const diff = Object.keys(want).filter(k => got[k] !== want[k]);
  if (diff.length) bad++;
  console.log(diff.length ? 'נכשל' : 'עבר ', name, diff.map(k => `${k}=${got[k]}`).join(' '));
 }
 console.log(`${cases.length - bad}/${cases.length}; page errors: ${errors.length}`, errors.slice(0,3));
 await b.close();
})();
