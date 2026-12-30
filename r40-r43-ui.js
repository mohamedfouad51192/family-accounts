/* R40–R43 presentation: existing approved actions only, no new network, stored financial data or accounting changes. */
(() => {
'use strict';
const css = `
@media screen {
:root.fa-r38{--r38-bg:#edf3f5;--r38-panel:#fff;--r38-text:#193446;--r38-muted:#587083;--r38-line:#d6e2e8;--r38-accent:#176c70;--r38-soft:#e5f2f1;--r38-head:#123747;--r38-hover:#eff7f7}
:root.fa-r38[data-r38-theme=dark]{--r38-bg:#142731;--r38-panel:#1e3643;--r38-text:#eff6f8;--r38-muted:#b9ccd5;--r38-line:#47616d;--r38-accent:#80dfd1;--r38-soft:#264c50;--r38-head:#102b39;--r38-hover:#2b4653}
.fa-r38 body{background:var(--r38-bg);color:var(--r38-text);font-family:system-ui,-apple-system,Tahoma,Arial,sans-serif}
.fa-r38 body>header{background:var(--r38-head);border-bottom:1px solid #ffffff24;box-shadow:none}
.fa-r38 main{max-width:1600px;min-width:0}
.fa-r38 #view{min-width:0}
.fa-r38 #view .card,.fa-r38 #view .tile{background:var(--r38-panel);border-color:var(--r38-line);border-radius:13px;box-shadow:0 2px 9px #102e4107}
.fa-r38 #view h2{font-size:19px;color:var(--r38-text);line-height:1.5}
.fa-r38 #view .big{font-weight:750;letter-spacing:-.025em;font-variant-numeric:tabular-nums;color:var(--r38-accent);overflow-wrap:anywhere}
.fa-r38 #view .muted,.fa-r38 #view .subline{color:var(--r38-muted)}
.fa-r38[data-r38-theme=dark] #view .negative{color:#ffb0a9}.fa-r38[data-r38-theme=dark] #view .positive{color:#9ae8be}
.fa-r38 #view .grid{gap:12px}
.fa-r38 #view .wrap{max-width:100%;min-width:0}
.fa-r38 #view table:not(.v57table) th{background:var(--r38-soft);color:var(--r38-text);font-weight:700}
.fa-r38 #view table:not(.v57table) :is(th,td){border-color:var(--r38-line);font-variant-numeric:tabular-nums}
.fa-r38 #view table:not(.v57table) tr.r38-selected>td{outline:2px solid #1a8d91;outline-offset:-2px}
.fa-r38 #view :is(input,select,textarea):not([type=checkbox]):not([type=radio]){color:var(--r38-text);background:var(--r38-panel);border-color:var(--r38-line)}
.fa-r38 #view button:not(.primary):not(.danger):not(.m31brief){border:1px solid var(--r38-line)}
.fa-r38 #nav .r38-group{font-size:11px;font-weight:750;color:#aed0db;padding:10px 9px 1px;line-height:1.5}
.fa-r38 #nav .nav{border-radius:8px;line-height:1.6}
.fa-r38 #nav .nav.active{background:#187a7b;color:white}
.fa-r38 #nav .nav:focus-visible,.r38-bottom button:focus-visible,.r38-shortcuts button:focus-visible{outline:3px solid #55bfb6;outline-offset:2px}
.r38-bottom{display:none}
.r38-shortcuts{display:flex;gap:7px;flex-wrap:wrap;align-items:center}
.r38-shortcuts button{background:#285467;color:#fff;min-height:40px;white-space:nowrap;font-size:13px}
.r38-shortcuts .r38-new{background:#176e72;color:white}
.r38-summary{display:block;grid-column:2;min-width:0;padding:15px 18px;border:1px solid var(--r38-line);border-radius:13px;background:var(--r38-panel);margin:0 0 16px}
.r38-summary h2{font-size:16px;margin-bottom:10px}
.r38-summary .r38-meter{display:flex;height:12px;overflow:hidden;border-radius:10px;background:var(--r38-line);margin:10px 0}
.r38-summary .r38-meter span:first-child{background:#16847c}.r38-summary .r38-meter span:last-child{background:#7995aa}
.r38-summary .r38-legend{display:flex;gap:12px;flex-wrap:wrap;font-size:13px;color:var(--r38-muted)}
.r38-summary .r38-legend span::before{content:'';display:inline-block;width:8px;height:8px;border-radius:2px;margin-inline-end:5px;background:#16847c}
.r38-summary .r38-legend span+span::before{background:#7995aa}
.r38-entrytools{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 12px}.r38-entrytools button{min-height:44px;font-size:13px}.r38-duplicate{padding:9px 12px;color:#79500a;background:#fff4d9;border:1px solid #efd69e;border-radius:8px;margin:8px 0}
.r40-tools{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0;align-items:center}.r40-tools input,.r40-tools select{width:auto;min-width:0;max-width:100%}.fa-r38 #view table tbody tr.r40-hidden{display:none!important}.r40-camera{display:block;margin:8px 0}.r40-camera input{max-width:100%}.r40-attachment{margin:3px}.r40-recent-filter{padding:8px 0}.r40-recent-filter input{flex:1;min-width:120px}
@media(min-width:900px){
.fa-r38 main{grid-template-columns:236px minmax(0,1fr);gap:18px;padding:20px}
.fa-r38 #nav{background:#173d50;padding:11px;gap:3px;max-height:calc(100dvh - 30px);overflow-y:auto}
.fa-r38 #nav .nav{padding:9px 12px;font-size:14px}
.fa-r38 #view table:not(.v57table) thead th{position:sticky;top:0;z-index:1}
.fa-r38 body>header{flex-wrap:wrap;gap:10px;padding:12px 24px}
.fa-r38 body>header>div:first-child{flex:1;min-width:245px}
.fa-r38 body>header h1{margin:0 0 3px}
.fa-r38 body>header>#phoneTools.toolbar{display:none!important}
.fa-r38 body>header>#phoneTools.toolbar.r38-tools-open{display:flex!important;flex-basis:100%;order:20;margin:4px 0 0;padding:7px 0 0;border-top:1px solid #ffffff24}
.r38-shortcuts{margin-inline-start:auto}
.r38-shortcuts button{font-size:13px;min-height:42px;padding:9px 11px}
}
@media(max-width:899px){
.fa-r38 body{padding-bottom:calc(74px + env(safe-area-inset-bottom))}
.fa-r38 main{padding:10px}
.fa-r38 #view .card{padding:12px}
.fa-r38 #view .tile{padding:13px;min-width:0}
.fa-r38 #view .grid{gap:9px;grid-template-columns:repeat(2,minmax(0,1fr))}
.fa-r38 #view .big{font-size:clamp(16px,4.4vw,23px)}
.fa-r38 #view #faHome .faBar input{min-width:0}
.fa-r38 #view :is(input,select,textarea):not([type=checkbox]):not([type=radio]){font-size:16px}
.fa-r38 #nav.phoneOpen .r38-group{grid-column:1/-1;color:var(--r38-muted);padding:8px 3px 0}
.fa-r38 #nav.phoneOpen .nav{background:var(--r38-panel);color:var(--r38-text);border:1px solid var(--r38-line)}
.fa-r38 #nav.phoneOpen .nav.active{background:#176c70;color:#fff}
.r38-shortcuts{display:none}
.r38-bottom{position:fixed;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));inset:auto 0 0;z-index:80;background:var(--r38-panel);border-top:1px solid var(--r38-line);padding:5px 4px calc(5px + env(safe-area-inset-bottom));gap:2px;box-shadow:0 -4px 18px #12374712}
.r38-bottom button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:5px 1px;min-height:50px;font-size:11px;line-height:1.2;color:var(--r38-text);background:transparent;border:0;border-radius:9px;font-weight:650;white-space:normal}
.r38-bottom button .r38-symbol{font-size:21px;line-height:21px;font-weight:500}
.r38-bottom button[aria-current=page]{background:var(--r38-soft);color:var(--r38-accent)}
.r38-bottom button.r38-new{color:#fff;background:#176c70}
.fa-r38 #view .stickybar{bottom:69px}
.fa-r38[data-r38-theme=dark] #view .m31row,.fa-r38[data-r38-theme=dark] #view .m31brief{background:var(--r38-panel)!important;color:var(--r38-text)!important}
.fa-r38[data-r38-theme=dark] #view .m31row.m31open{background:var(--r38-hover)!important}
.r38-summary{margin:10px}
}
}
@media print{.r38-bottom,.r38-shortcuts,.r38-group,.r38-summary,.r38-entrytools,.r38-duplicate{display:none!important}}
`;
const groups = [
 ['الرئيسية والحركات',['home','entry']],
 ['الحسابات والسيولة',['accounts','people','external']],
 ['الديون والالتزامات',['loans','obligations','zakat']],
 ['العقارات والإيجارات',['rents','investment','lands','farms']],
 ['الأصول الأخرى',['gold','fx']]
];
const button=(d,label,fn,cls='')=>{const b=d.createElement('button');b.type='button';b.textContent=label;b.className=cls;b.addEventListener('click',fn);return b};
function install(d){
 if(!d?.body||!d.getElementById('nav')||!d.getElementById('view')||d.documentElement.classList.contains('fa-r38'))return;
 d.documentElement.classList.add('fa-r38');
 const st=d.createElement('style');st.textContent=css;d.head.append(st);
 const nav=d.getElementById('nav'),view=d.getElementById('view');
 const getKey=b=>b.getAttribute('onclick')?.match(/\bgo\(['"]([^'"]+)['"]\)/)?.[1];
 const action=k=>{const target=[...nav.querySelectorAll('button.nav')].find(b=>getKey(b)===k);if(target)target.click()};
 const tool=fn=>{const target=[...d.querySelectorAll('#phoneTools button,#phoneBar button')].find(b=>b.getAttribute('onclick')===fn);if(target)target.click()};
 const header=d.querySelector('body>header');
 let attachmentTarget=null;
 function openTool(func,id=''){
  const native=[...d.querySelectorAll('#phoneTools button')].find(b=>b.textContent.trim()==='مراجعة وإدارة النظام');if(!native)return;
  native.click();
  const dialog=d.getElementById('r54dialog');
  attachmentTarget=id&&dialog?{dialog,id}:null;
  dialog?.querySelector('button[onclick="'+func+'()"]')?.click();
 }
 function keyboards(){
  d.querySelectorAll('#v57body [data-k=amount],#v57edAmount').forEach(el=>{
   el.setAttribute('lang','en-US');el.setAttribute('dir','ltr');el.setAttribute('inputmode','decimal');el.setAttribute('autocapitalize','off');el.setAttribute('spellcheck','false');
  });
  d.querySelectorAll('#v57body [data-k=note],#v57edNote').forEach(el=>{
   el.setAttribute('lang','ar');el.setAttribute('dir','rtl');el.setAttribute('inputmode','text');
  });
  view.querySelectorAll('#v57body input[type=number]').forEach(el=>{if(!el.inputMode)el.inputMode=el.step==='1'?'numeric':'decimal'});
 }
 function attachmentForm(){
  const form=d.getElementById('v750attach');
  if(attachmentTarget&&!attachmentTarget.dialog.isConnected)attachmentTarget=null;
  if(!form||form.dataset.r40Ready)return;
  form.dataset.r40Ready='1';
  if(attachmentTarget&&attachmentTarget.dialog.contains(form)){form.elements.id.value=attachmentTarget.id;attachmentTarget=null;}
  const file=form.elements.file;
  if(!file)return;
  const label=d.createElement('label');label.className='r40-camera noprint';label.textContent='تصوير مستند بالكاميرا (اختياري)';
  const cam=d.createElement('input');cam.type='file';cam.accept='image/jpeg,image/png';cam.setAttribute('capture','environment');cam.setAttribute('aria-label','تصوير مستند بالكاميرا');label.append(cam);
  const status=d.createElement('p');status.className='muted noprint';status.setAttribute('role','status');status.textContent='يمكن رفع أكثر من مستند للحركة نفسها، واحدًا بعد الآخر. الحد 5 MB لكل ملف.';
  cam.addEventListener('change',()=>{
   const f=cam.files?.[0];if(!f)return;
   if(!['image/jpeg','image/png'].includes(f.type)||f.size>5*1024*1024){status.textContent='اختر صورة JPG أو PNG لا تتجاوز 5 MB.';cam.value='';return;}
   try{const dt=new DataTransfer();dt.items.add(f);file.files=dt.files;file.dispatchEvent(new Event('change',{bubbles:true}));status.textContent='الصورة مختارة. اضغط رفع المستند لإتمام العملية.';cam.value='';}
   catch{status.textContent='تعذر نقل الصورة. استخدم حقل المستند الأصلي لاختيارها.';cam.value='';}
  });
  file.parentElement.after(label,status);
 }
 const filterTables=new Map();
 function recentTools(){
  for(const [table,bar] of filterTables)if(!view.contains(table)){bar.remove();filterTables.delete(table)}
  for(const table of view.querySelectorAll('.rc3recent table,table:has(.r42mov),table:has(.rc7rActions)')){
   for(const b of table.querySelectorAll('button[onclick="editMovement(this.dataset.id)"],button[onclick="rc7rEdit(this.dataset.id)"]')){
    if(b.parentElement.querySelector('.r40-attachment')||!b.dataset.id)continue;
    const attach=button(d,'مستندات',()=>openTool('v756AttachUI',b.dataset.id),'small r40-attachment noprint reportcontrols');b.after(attach);
   }
   if(table.dataset.r40Ready||!table.tHead||!table.tBodies.length)continue;table.dataset.r40Ready='1';
   const wrap=table.parentElement,rows=[...table.tBodies[0].rows];
   const ti=[...table.tHead.rows[0].cells].findIndex(c=>['النوع','نوع الحركة'].includes(c.textContent.trim()));if(ti<0)continue;
   const bar=d.createElement('div');bar.className='r40-tools r40-recent-filter noprint reportcontrols';
   const q=d.createElement('input');q.type='search';q.lang='ar';q.dir='rtl';q.placeholder='تصفية الحركات المعروضة';q.setAttribute('aria-label',q.placeholder);
   const type=d.createElement('select');type.setAttribute('aria-label','نوع الحركة');const option=(label,val)=>{const o=d.createElement('option');o.textContent=label;o.value=val;type.append(o)};
   option('كل الأنواع','');for(const t of new Set(rows.map(r=>r.cells[ti]?.textContent.trim()).filter(Boolean)))option(t,t);
   const count=d.createElement('span');count.className='muted';count.setAttribute('aria-live','polite');
   const filter=()=>{let n=0;for(const r of rows){const ok=(!type.value||r.cells[ti]?.textContent.trim()===type.value)&&r.textContent.toLocaleLowerCase().includes(q.value.trim().toLocaleLowerCase());r.classList.toggle('r40-hidden',!ok);if(ok)n++;}count.textContent=n+' من '+rows.length+' حركة معروضة';};
   q.addEventListener('input',filter);type.addEventListener('change',filter);bar.append(q,type,button(d,'إلغاء التصفية',()=>{q.value='';type.value='';filter()}),count);const bulk=wrap.previousElementSibling;if(bulk?.querySelector('[onclick*=r42mov]'))bulk.before(bar);else wrap.before(bar);filterTables.set(table,bar);filter();
  }
 }
 
 const shortcuts=d.createElement('div');shortcuts.className='r38-shortcuts noprint';
 const theme=()=>{const on=d.documentElement.dataset.r38Theme!=='dark';d.documentElement.dataset.r38Theme=on?'dark':'light';themeBtn.textContent=on?'الوضع الفاتح':'الوضع الليلي'};
 shortcuts.append(button(d,'＋ حركة جديدة',()=>action('entry'),'r38-new'),button(d,'بحث',()=>tool('faLookup()')),button(d,'التنبيهات',()=>tool('faInbox()')),button(d,'مركز التقارير',()=>tool('v742MailCenter()')));
 const themeBtn=button(d,'الوضع الليلي',theme);shortcuts.append(themeBtn);
 const toolsPanel=d.getElementById('phoneTools');
 const more=button(d,'المزيد ▾',()=>{const on=toolsPanel?.classList.toggle('r38-tools-open');more.setAttribute('aria-expanded',String(!!on))});more.setAttribute('aria-controls','phoneTools');more.setAttribute('aria-expanded','false');shortcuts.append(more);header?.append(shortcuts);
 d.addEventListener('keydown',e=>{if(e.key==='Escape'){toolsPanel?.classList.remove('r38-tools-open');more.setAttribute('aria-expanded','false')}});

 const mobileTheme=button(d,'الوضع الليلي',()=>{theme();mobileTheme.textContent=themeBtn.textContent});d.getElementById('phoneTools')?.append(mobileTheme);
 const bottom=d.createElement('nav');bottom.className='r38-bottom noprint';bottom.setAttribute('aria-label','التنقل السريع');
 for(const [key,sym,label,fn] of [['home','⌂','الرئيسية',()=>action('home')],['entry','＋','حركة',()=>action('entry')],['accounts','▤','الحسابات',()=>action('accounts')],['reports','▧','التقارير',()=>tool('v742MailCenter()')],['more','☰','الأقسام',()=>{d.querySelector('#phoneBar [aria-controls=nav]')?.click();if(nav.classList.contains('phoneOpen'))nav.scrollIntoView({block:'start',behavior:'auto'})}]]){
 const b=button(d,'',fn,key==='entry'?'r38-new':'');b.dataset.key=key;b.setAttribute('aria-label',label);const i=d.createElement('span');i.className='r38-symbol';i.textContent=sym;i.setAttribute('aria-hidden','true');b.append(i,d.createTextNode(label));bottom.append(b);
 }d.body.append(bottom);
 // Keep every native button and its original handler; only group and reorder siblings.
 function arrange(){
 const orig=[...nav.querySelectorAll('button.nav')];if(!orig.length)return;
 if(nav.querySelector('.r38-group'))return;
 const frag=d.createDocumentFragment(),seen=new Set();
 const add=(name,list)=>{if(!list.length)return;const h=d.createElement('div');h.className='r38-group noprint';h.textContent=name;frag.append(h,...list);list.forEach(b=>seen.add(b))};
 for(const [name,keys] of groups)add(name,orig.filter(b=>keys.includes(getKey(b))));
 add('أقسام أخرى',orig.filter(b=>!seen.has(b)));nav.append(frag);
 }
 function entryTools(){
 const form=d.getElementById('v57form'),body=d.getElementById('v57body');if(!form||!body)return;
 if(!d.getElementById('r38-entrytools')){
  const bar=d.createElement('div');bar.id='r38-entrytools';bar.className='r38-entrytools noprint reportcontrols';
  bar.append(button(d,'الحركات المفضلة',()=>openTool('v756FavoritesUI')),button(d,'مستندات الحركات',()=>openTool('v756AttachUI')));form.before(bar);
 }
 // Advisory only: identical completed rows in the current unsaved batch. It does not block submission.
 const seen=new Set();let repeated=false;
 for(const row of body.rows){
  const amount=row.querySelector('[data-k=amount]'),note=row.querySelector('[data-k=note]');
  if(!(Number(amount?.value)>0)||!note?.value.trim())continue;
  const controls=[...row.querySelectorAll('input[data-k],select[data-k],textarea[data-k]')].filter(el=>!el.disabled);
  const signature=JSON.stringify(controls.map(el=>[el.dataset.k,el.type==='checkbox'?el.checked:el.value.trim()]));
  if(seen.has(signature)){repeated=true;break}seen.add(signature);
 }
 let hint=d.getElementById('r38-duplicate');
 if(repeated&&!hint){hint=d.createElement('p');hint.id='r38-duplicate';hint.className='r38-duplicate noprint reportcontrols';hint.setAttribute('role','status');hint.textContent='تنبيه: توجد حركة مطابقة في الدفعة الحالية. راجعها قبل الحفظ.';form.querySelector('#v57summary')?.before(hint)}
 else if(!repeated&&hint)hint.remove();
 }
 view.addEventListener('input',entryTools,true);view.addEventListener('change',entryTools,true);
 function sync(){
 if(!d.body.contains(nav)||!d.body.contains(view)){bottom.remove();shortcuts.remove();mobileTheme.remove();observer.disconnect();return}
 arrange();entryTools();keyboards();recentTools();attachmentForm();const active=getKey(nav.querySelector('button.nav.active')||d.createElement('button'));
 bottom.querySelectorAll('button').forEach(b=>{if(b.dataset.key===active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 // Chart only compares the two balances already rendered by the approved dashboard.
 const previous=d.getElementById('r38-summary');
 if(active!=='home'){previous?.remove();return}
 const tiles=[...view.querySelectorAll('.tile')];
 const pick=label=>tiles.find(t=>t.querySelector('.muted')?.textContent.trim()===label)?.querySelector('.big')?.textContent.trim();
 const a=pick('السيولة المتاحة'),b=pick('الأرصدة المقيدة');
 const parse=x=>{if(!x)return NaN;const y=x.replace(/ج\.?\s*م\.?|EGP|[,\s\u200e\u200f]/g,'');return /^\d+(\.\d+)?$/.test(y)?Number(y):NaN};
 const x=parse(a),y=parse(b);if(!Number.isFinite(x+y)||x+y<=0){previous?.remove();return}
 const signature=a+'|'+b;if(previous?.dataset.signature===signature)return;previous?.remove();
 const box=d.createElement('section');box.id='r38-summary';box.className='r38-summary reportcontrols noprint';box.dataset.signature=signature;
 const h=d.createElement('h2');h.textContent='توزيع السيولة والأرصدة المقيدة';
 const bar=d.createElement('div');bar.className='r38-meter';bar.setAttribute('role','img');bar.setAttribute('aria-label','السيولة '+a+'، والأرصدة المقيدة '+b);
 for(const n of [x,y]){const s=d.createElement('span');s.style.width=(n/(x+y)*100)+'%';bar.append(s)}
 const leg=d.createElement('div');leg.className='r38-legend';for(const label of ['السيولة المتاحة: '+a,'الأرصدة المقيدة: '+b]){const s=d.createElement('span');s.textContent=label;leg.append(s)}
 box.append(h,bar,leg);const anchor=view.querySelector("#faHome");if(anchor)anchor.after(box);else view.prepend(box);
 }
 const observer=new MutationObserver(()=>sync());
 observer.observe(nav,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
 observer.observe(d.body,{childList:true,subtree:true});
 d.addEventListener('click',e=>{const row=e.target.closest('#view table:not(.v57table) tbody tr');if(!row||e.target.closest('button,a,input,select,textarea,label'))return;view.querySelectorAll('.r38-selected').forEach(r=>r.classList.remove('r38-selected'));row.classList.add('r38-selected')});
 sync();
}
const frame=document.getElementById('legacy');
if(frame){frame.addEventListener('load',()=>{try{install(frame.contentDocument)}catch(e){console.warn('R40–R43 presentation unavailable')}});try{install(frame.contentDocument)}catch(e){}}
})();
