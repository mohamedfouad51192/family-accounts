/* R44 — compact presentation, native batch save, session-scoped deferred attachments. */
(()=>{
'use strict';
const frame=document.getElementById('legacy'),app=document.getElementById('app'),toolbar=app?.querySelector(':scope > .toolbar');
if(!frame||!app||!toolbar)return;
const outer=document.createElement('style');outer.textContent=`
@media screen {
#app.r44-ready>.toolbar:not(.r44-open){display:none!important}
#app.r44-ready>.toolbar.r44-open{position:absolute;inset:0 0 auto;z-index:110;display:flex!important;flex-wrap:wrap;padding:14px max(12px,env(safe-area-inset-right));box-shadow:0 5px 20px #0005}
#app.r44-ready>.toolbar.r44-open #stamp{flex-basis:100%;font-size:13px}
#app.r44-ready>.toolbar.r44-open button{flex:1 1 130px;min-height:44px;font-size:13px}
#app.r44-ready>.toolbar .r44-menu-close{background:#dfeaf0;color:#153449}
}
`;document.head.append(outer);
const close=()=>{toolbar.classList.remove('r44-open');};
const menuClose=document.createElement('button');menuClose.type='button';menuClose.className='r44-menu-close';menuClose.textContent='إغلاق القائمة';menuClose.addEventListener('click',close);toolbar.append(menuClose);
toolbar.addEventListener('click',e=>{if(e.target.closest('button')&&e.target!==menuClose)close();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
function frameUI(){
'use strict';
if(document.documentElement.classList.contains('fa-r44')||!document.getElementById('view')||typeof v57Rows==='undefined'||typeof call!=='function')return;
const d=document,root=d.documentElement,view=d.getElementById('view'),mq=matchMedia('(max-width:899px)');
root.classList.add('fa-r44');
const style=d.createElement('style');style.textContent=`
.r44-cardhead,.r44-next,.r44-mobile-count,.r44-sessionmark{display:none!important}
.r44-copy{display:none}
.r44-file{min-width:0;max-width:100%;margin:5px 0;font-size:12px;white-space:normal}
.r44-file summary{cursor:pointer;color:#176c70;font-weight:700}
.r44-file input[type=file]{width:100%;max-width:100%;min-width:0;min-height:36px!important;font-size:12px!important;padding:2px!important}
.r44-file p{margin:4px 0;overflow-wrap:anywhere}
.r44-file button{min-height:30px}
.r44-upload-status{padding:8px 12px;margin:0 10px;border:1px solid #b9d9db;background:#e5f2f1;color:#143d44;border-radius:9px;font-size:13px;overflow-wrap:anywhere}
.r44-upload-status:empty{display:none}
@media screen and (min-width:900px){.r44-file[open]{position:relative}.r44-file label{font-size:12px}}
@media screen and (max-width:899px){
html.fa-r44 body>header{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:8px 10px;background:#123747;flex-wrap:wrap}
html.fa-r44 body>header>div:first-child{flex:1;min-width:110px}
html.fa-r44 body>header h1{font-size:17px;margin:0!important;display:block;white-space:nowrap}
html.fa-r44 body>header h1>span{display:none!important}
html.fa-r44 #phoneBar{display:flex;gap:4px;flex:0 0 auto}
html.fa-r44 #phoneBar button{min-height:40px;width:42px;padding:3px;font-size:10px}
html.fa-r44 #phoneBar button[aria-controls=nav]{display:none!important}
html.fa-r44 #phoneBar svg{width:18px;height:18px}
html.fa-r44 #phoneTools.phoneOpen{flex-basis:100%;width:100%}
.r44-sessionmark{display:block!important;font-size:10px;color:#c0ded9;margin-top:3px}
html.fa-r44 #view #v57body tr{position:relative;border:1px solid #cedce2!important;border-radius:12px!important;margin:0 0 9px!important;background:var(--r38-panel,#fff);padding:10px!important;gap:8px!important}
html.fa-r44 #view #v57body tr.r44-current{border:2px solid #176c70!important;box-shadow:0 2px 9px #176c700e}
html.fa-r44 #view #v57body tr td.r44-cardhead{display:block!important;grid-column:1/-1!important;order:-1000!important;grid-row:1!important;padding:0!important;}
@media(min-width:361px){html.fa-r44 #view #v57body tr:has(>td:nth-child(5)>input[data-k=amount]:only-child)>td:is(:first-child,:nth-child(5)){grid-row:2!important}}
html.fa-r44 #view #v57body tr td.r44-cardhead:before{display:none!important}
html.fa-r44 #view #v57body tr.r44-closed>td:not(.r44-cardhead){display:none!important}
html.fa-r44 #view #v57body tr.r44-closed{gap:0!important}
html.fa-r44 #view #v57body tr td.r44-actions{grid-column:1/-1!important;display:flex;flex-wrap:wrap;gap:6px}
html.fa-r44 #view #v57body tr td.r44-actions:before{display:none!important}
html.fa-r44 #view #v57body tr td.r44-actions .r44-copy:not([hidden]){display:inline-flex!important}
html.fa-r44 #view #v57body tr td.r44-actions button{width:auto!important;min-width:50px!important}
html.fa-r44 #view #v57body tr td.r44-cardhead button.r44-toggle{display:flex!important;align-items:center;justify-content:space-between;gap:7px;width:100%!important;min-height:42px;white-space:normal;border:0!important;background:transparent;color:var(--r38-text,#193446);text-align:right;padding:4px!important}
.r44-toggle .r44-label{font-weight:750}.r44-toggle .r44-brief{font-size:12px;color:var(--r38-muted,#587083);min-width:0;flex:1;overflow-wrap:anywhere;text-align:right}
.r44-toggle .r44-number{font-size:15px;font-weight:750;color:var(--r38-accent,#176c70);direction:ltr}
html.fa-r44 #view #v57body button.r44-next{display:block!important;grid-column:1/-1;background:#e5f2f1;color:#176c70;font-weight:700;min-height:42px}
html.fa-r44 #view #v57body .r44-file{margin:6px 0 2px}
html.fa-r44 #view #v57body .r44-file label{font-size:12px}
html.fa-r44 #view #v57body .r44-file input{font-size:13px!important;min-height:32px!important}
.r44-mobile-count{display:block!important;font-size:13px;font-weight:700;color:var(--r38-muted,#587083);margin:7px 0}
html.fa-r44 #view #v57form:not(.hide) .stickybar:has(#v57save){position:fixed!important;inset:auto 0 calc(66px + env(safe-area-inset-bottom));z-index:79;margin:0;padding:7px 10px!important;background:var(--r38-panel,#fff);border-top:1px solid var(--r38-line,#d6e2e8);box-shadow:0 -3px 12px #19344616}
html.fa-r44 body:has(#v57form:not(.hide)){padding-bottom:calc(142px + env(safe-area-inset-bottom))}
html.fa-r44 body.r44-keyboard .r38-bottom{display:none!important}
html.fa-r44 body.r44-keyboard #view #v57form:not(.hide) .stickybar:has(#v57save){position:static!important;box-shadow:none}
html.fa-r44 body:has(#r54dialog) #view #v57form .stickybar:has(#v57save),
html.fa-r44 body:has(#overlay:not(.hide)) #view #v57form .stickybar:has(#v57save){visibility:hidden}
html.fa-r44 #view #v57summary details.r44-preview>summary{cursor:pointer;color:#176c70;padding:8px 0;font-weight:700}
html.fa-r44 #view #v754CBalances.r44-balances>details>summary{cursor:pointer;color:#176c70;font-weight:700}
}
@media print{.r44-cardhead,.r44-next,.r44-file,.r44-upload-status,.r44-mobile-count,.r44-sessionmark,.r44-session-menu{display:none!important}}
`;d.head.append(style);
const mk=(tag,text,cls='')=>{const e=d.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e};
const btn=(label,fn,cls='')=>{const b=mk('button',label,cls);b.type='button';b.addEventListener('click',fn);return b};
const header=d.querySelector('body>header'),tools=d.getElementById('phoneTools');
const stamp=parent.document.getElementById('stamp')?.textContent||'';const mark=mk('span',(/الحفظ مقفول|للقراءة فقط/.test(stamp)?'مراجعة للقراءة فقط':'جلسة محمية')+' · R44','r44-sessionmark noprint');header?.firstElementChild?.append(mark);
const menuButton=btn('الأمان والنسخ والخروج',()=>{const t=parent.document.getElementById('app')?.querySelector(':scope > .toolbar');if(t)t.classList.toggle('r44-open');},'r44-session-menu noprint');
tools?.prepend(menuButton);
if(!tools){root.classList.remove('fa-r44');return;}
const status=mk('div','','r44-upload-status noprint reportcontrols');status.setAttribute('role','status');header?.after(status);
const files=new Map();let active=null,known=new Set(),queued=false,uploading=0;
const simple=new Set(['مصروف شخصي','مصروف مشترك','إيراد للبيت','تحويل داخلي','سداد شخص للبيت','مصروف شخص من ماله للبيت']);
const byId=id=>v57Rows.findIndex(r=>r.id===id);
const alive=()=>{try{return parent.document.getElementById('legacy')?.contentDocument===d&&!parent.document.getElementById('app')?.hidden}catch{return false}};
function setStatus(t){if(status.textContent!==t)status.textContent=t}
function syncSoon(){if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;sync()})}}
function focusCard(id){active=id;sync();const tr=[...d.querySelectorAll('#v57body tr[data-row]')].find(r=>v57Rows[Number(r.dataset.row)]?.id===id);if(mq.matches)tr?.scrollIntoView({block:'nearest',behavior:'auto'});}
function updateCollapse(rows){for(const tr of rows){const r=v57Rows[Number(tr.dataset.row)];if(!r)continue;const on=r.id===active;tr.classList.toggle('r44-current',on);tr.classList.toggle('r44-closed',!on);const b=tr.querySelector('.r44-toggle');if(b)b.setAttribute('aria-expanded',String(on));}}
function newRow(id){if(byId(id)<0)return;const row=[...d.querySelectorAll('#v57body tr[data-row]')].find(tr=>v57Rows[Number(tr.dataset.row)]?.id===id);const bad=[...row.querySelectorAll('input,select,textarea')].find(x=>x.willValidate&&!x.validity.valid);if(bad){focusCard(id);bad.reportValidity();return}const n=v57Rows.length;v57Add();if(v57Rows.length>n){active=v57Rows.at(-1).id;sync();focusCard(active);}}
function duplicate(id){const i=byId(id),r=v57Rows[i];if(!r||!simple.has(r.type)||v57Rows.length>=100)return;const copy=structuredClone(r);copy.id=v57Id();v57Rows.splice(i+1,0,copy);active=copy.id;v57Draw();sync();focusCard(active);}
function fileControl(tr,r){
 const cell=tr.querySelector('[data-k=note]')?.closest('td')||tr.cells[tr.cells.length-2];if(!cell||cell.querySelector('.r44-file'))return;
 const details=mk('details','','r44-file noprint reportcontrols'),summary=mk('summary','إرفاق مستند (اختياري)'),list=mk('p',''),select=mk('input'),camera=mk('input');
 select.type='file';select.multiple=true;select.accept='application/pdf,image/jpeg,image/png';select.setAttribute('aria-label','ملفات الحركة');
 camera.type='file';camera.accept='image/jpeg,image/png';camera.setAttribute('capture','environment');camera.setAttribute('aria-label','تصوير مستند للحركة');
 const l1=mk('label','اختيار ملفات');l1.append(select);const l2=mk('label','تصوير بالكاميرا');l2.append(camera);
 const clear=btn('إزالة الملفات المختارة',()=>{files.delete(r.id);refresh();syncSoon();});
 const refresh=()=>{const chosen=files.get(r.id)||[];summary.textContent=chosen.length?'مستندات مختارة: '+chosen.length:'إرفاق مستند (اختياري)';list.textContent=chosen.map(f=>f.name).join('، ');clear.hidden=!chosen.length};
 const choose=e=>{if(byId(r.id)<0)return;const added=[...e.target.files];const types=['application/pdf','image/jpeg','image/png'];if(added.some(f=>!types.includes(f.type)||!f.size||f.size>5*1024*1024)){setStatus('اختر PDF أو JPG أو PNG حتى 5 MB للملف. لم تُضف الملفات غير المطابقة.');e.target.value='';return;}
 const old=files.get(r.id)||[],next=[...old,...added.filter(f=>!old.some(x=>x.name===f.name&&x.size===f.size&&x.lastModified===f.lastModified))];const total=[...files.entries()].filter(([id])=>id!==r.id).flatMap(([,fs])=>fs).concat(next);
 if(total.length>20||total.reduce((n,f)=>n+f.size,0)>40*1024*1024){setStatus('الحد المؤقت للدفعة: 20 مستندًا أو 40 MB.');e.target.value='';return;}
 files.set(r.id,next);e.target.value='';refresh();setStatus('تم اختيار المستندات مؤقتًا؛ ترفع بعد نجاح حفظ الحركة.');};
 select.addEventListener('change',choose);camera.addEventListener('change',choose);details.append(summary,l1,l2,list,clear);cell.append(details);refresh();
}
function decorate(tr,r,index){
 if(!tr.querySelector('.r44-cardhead')){
 const action=tr.cells[tr.cells.length-1];action?.classList.add('r44-actions');
 const cell=mk('td','','r44-cardhead noprint reportcontrols'),toggle=btn('',()=>focusCard(r.id),'r44-toggle');toggle.append(mk('span','','r44-label'),mk('span','','r44-brief'),mk('span','','r44-number'));cell.append(toggle);tr.append(cell);
 if(action){const cp=btn('نسخ الحركة',()=>duplicate(r.id),'small r44-copy');cp.hidden=!simple.has(r.type);const next=btn('إنهاء الحركة وإضافة التالية +',()=>newRow(r.id),'r44-next noprint reportcontrols');action.append(cp,next);}
 fileControl(tr,r);
 }
 const toggle=tr.querySelector('.r44-toggle'),kind=tr.querySelector('[data-k=type]'),amount=tr.querySelector('[data-k=amount]');
 const brief=[kind?.selectedOptions?.[0]?.textContent.trim(),tr.querySelector('[data-k=account]')?.selectedOptions?.[0]?.textContent.trim(),tr.querySelector('[data-k=note]')?.value.trim(),files.has(r.id)?'مرفقات: '+files.get(r.id).length:''].filter(Boolean).join(' · ');
 const label='حركة '+(index+1);if(toggle.querySelector('.r44-label').textContent!==label)toggle.querySelector('.r44-label').textContent=label;
 if(toggle.querySelector('.r44-brief').textContent!==brief)toggle.querySelector('.r44-brief').textContent=brief;
 const n=amount?.value||'—';if(toggle.querySelector('.r44-number').textContent!==n)toggle.querySelector('.r44-number').textContent=n;
}
function sync(){
 if(!d.body.contains(view))return;
 const rows=[...d.querySelectorAll('#v57body tr[data-row]')],ids=new Set(v57Rows.map(r=>r.id));
 if(!rows.length)return;
 for(const id of files.keys())if(!ids.has(id))files.delete(id);
 const fresh=[...ids].filter(id=>!known.has(id));if(!active||!ids.has(active))active=[...ids].at(-1);else if(fresh.length&&known.size&&!fresh.includes(active))active=fresh.at(-1);
 known=ids;rows.forEach((tr,i)=>{const r=v57Rows[Number(tr.dataset.row)];if(r)decorate(tr,r,i)});updateCollapse(rows);
 const form=d.getElementById('v57form');if(!form)return;
 let count=form.querySelector('.r44-mobile-count');if(!count){count=mk('div','','r44-mobile-count noprint reportcontrols');form.prepend(count);}
 const isCash=v57Rows.every(r=>simple.has(r.type));const totals=isCash?v57Rows.reduce((n,r)=>n+(Number.isFinite(Number(r.amount))?Math.round(Number(r.amount)*100):0),0):null;
 const msg=v57Rows.length+' حركة في الدفعة'+(totals!==null?' · إجمالي المبالغ '+(totals/100).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+' ج.م':'');if(count.textContent!==msg)count.textContent=msg;
 const save=d.getElementById('v57save'),label=v57Rows.length>1?'مراجعة وحفظ جميع الحركات ('+v57Rows.length+')':'مراجعة وحفظ الحركة';if(save&&save.textContent!==label)save.textContent=label;
 // Preserve the native preview and balance calculations; collapse only the visual section on mobile.
 const balances=d.getElementById('v754CBalances');
 if(mq.matches&&balances&&!balances.querySelector(':scope > details.r44-balance-details')){
 const det=mk('details','','r44-balance-details'),sum=mk('summary','الأرصدة الحالية (اضغط للعرض)');det.append(sum,...balances.childNodes);balances.classList.add('r44-balances');balances.append(det);
 }
}
view.addEventListener('input',syncSoon,true);view.addEventListener('change',syncSoon,true);
view.addEventListener('invalid',e=>{const tr=e.target.closest('#v57body tr[data-row]');const id=tr&&v57Rows[Number(tr.dataset.row)]?.id;if(id&&mq.matches){active=id;updateCollapse([...d.querySelectorAll('#v57body tr[data-row]')]);}},true);
const typing=e=>e?.matches?.('textarea,input:not([type=checkbox]):not([type=radio]):not([type=file]):not([type=date]):not([type=month]):not([type=button])');
d.addEventListener('focusin',e=>{if(mq.matches&&typing(e.target))d.body.classList.add('r44-keyboard');});
d.addEventListener('focusout',()=>setTimeout(()=>{if(!typing(d.activeElement))d.body.classList.remove('r44-keyboard');},100));
try{const vv=parent.visualViewport;let shrunk=false;vv?.addEventListener('resize',()=>{const delta=parent.innerHeight-vv.height;if(delta>100)shrunk=true;else if(shrunk){shrunk=false;d.body.classList.remove('r44-keyboard');}});}catch{}
mq.addEventListener('change',()=>{if(!mq.matches){d.body.classList.remove('r44-keyboard');const det=d.querySelector('#v754CBalances>details.r44-balance-details');if(det){const p=det.parentElement;det.querySelector('summary')?.remove();p.append(...det.childNodes);det.remove();}}syncSoon();});
const originalCall=call;let attempted=null;
function readFile(f){return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(',')[1]);reader.onerror=reject;reader.readAsDataURL(f);});}
async function upload(selected){
 let ok=0,failed=0;uploading+=selected.length;setStatus('جاري رفع '+uploading+' مستند للحركات المحفوظة…');
 for(const x of selected){try{if(!alive()||typeof parent.familyRPC!=='function')throw Error('session');const base64=await readFile(x.file);if(!alive())throw Error('session');await parent.familyRPC('v750Attach',[x.id,x.file.name,x.file.type,base64]);ok++;}catch{failed++;}finally{uploading--;}}
 if(alive())setStatus('تم حفظ الحركات. المستندات المرفوعة: '+ok+(failed?' — تعذر تأكيد '+failed+' مستند؛ راجع مستندات الحركة قبل إعادة الرفع.':'')+(uploading?' — مستندات أخرى قيد الرفع: '+uploading:''));
}
call=function(name,args,ok,fail){
 if(name!=='v57PostBatch'||!Array.isArray(args?.[0]))return originalCall.apply(this,arguments);
 const xs=args[0],signature=JSON.stringify(xs),thisCall=this;
 const nativeDraft=d.getElementById('v57form')&&!d.getElementById('v57form').classList.contains('hide')&&xs.length===v57Rows.length&&xs.every((x,i)=>x.id===v57Rows[i]?.id);
 if(!nativeDraft)return originalCall.apply(this,arguments);
 const commit=()=>{
  if(!alive()||!d.getElementById('v57form')||JSON.stringify(v57Rows.map(v57Payload))!==signature){setStatus('تغيرت الدفعة؛ راجع البيانات مرة أخرى.');return;}
  attempted=signature;const selected=xs.flatMap(x=>(files.get(x.id)||[]).map(file=>({id:x.id,file})));
  return originalCall.call(thisCall,name,args,result=>{
   attempted=null;
   // The authenticated backend must confirm the whole batch before any file is transmitted.
   const confirmed=result?.ok===true&&Number(result.count)===xs.length;
   if(confirmed){for(const x of selected)files.delete(x.id);}
   try{ok?.(result)}finally{if(selected.length){if(confirmed&&alive())void upload(selected);else if(alive())setStatus('تعذر تأكيد حفظ الدفعة؛ لم تُرفع المستندات.');}}
  },fail);
 };
 if(attempted===signature){if(confirm('إعادة محاولة نفس الدفعة دون تغيير؟ سيمنع الخادم تكرار الحركات المسجلة.'))return commit();return;}
 return originalCall.call(thisCall,'v73Preview',[xs],rows=>{
  if(!Array.isArray(rows)){setStatus('تعذر عرض المعاينة المحاسبية؛ لم يتم الحفظ.');return;}
  showModal('مراجعة الدفعة قبل الحفظ','','success',commit);const mb=d.getElementById('mb');
  mb.innerHTML='<p>'+xs.length+' حركة — التأثير المحاسبي المتوقع</p>'+rc4ImpactHTML(rows)+'<p class="muted">لن يتم التسجيل أو رفع المستندات قبل تأكيد الحفظ. يعيد الخادم التحقق عند التسجيل.</p>';
  d.getElementById('mYes').textContent='تأكيد الحفظ';d.getElementById('mNo').textContent='رجوع';
 },()=>{
  if(xs.some(x=>!simple.has(x.type))&&alive()&&JSON.stringify(v57Rows.map(v57Payload))===signature){
   showModal('المعاينة التفصيلية غير متاحة','هذه دفعة متخصصة. يمكنك الرجوع أو التأكيد باستخدام الحفظ الأصلي الذي يعيد التحقق من القيود والأرصدة. لن يتم رفع المستندات إلا بعد نجاح الحفظ.','success',commit);d.getElementById('mYes').textContent='تأكيد الحفظ الأصلي';d.getElementById('mNo').textContent='رجوع';
  }else fail?.();
 });
};
// Files and draft fields are memory-only; warn on browser refresh/closure while still pending.
const pendingDraft=()=>files.size>0||v57Rows.some(r=>String(r.note||'').trim()||Number(r.amount)>0||String(r.beneficiary||'').trim());
const beforeUnload=e=>{if(alive()&&pendingDraft()){e.preventDefault();e.returnValue='';}};
parent.addEventListener('beforeunload',beforeUnload);
window.addEventListener('pagehide',()=>{parent.removeEventListener('beforeunload',beforeUnload);},{once:true});
new MutationObserver(syncSoon).observe(view,{childList:true,subtree:true,characterData:true});
sync();
}
function install(){
 close();app.classList.remove('r44-ready');try{
 const d=frame.contentDocument;if(!d?.getElementById('view'))return;
 if(!d.documentElement.classList.contains('fa-r44')){const js=d.createElement('script');js.textContent='('+frameUI.toString()+')();';d.body.append(js);js.remove();}
 if(d.documentElement.classList.contains('fa-r44')&&d.querySelector('.r44-session-menu'))app.classList.add('r44-ready');
 }catch(e){console.warn('R44 UI unavailable; original tools retained');}
}
frame.addEventListener('load',install);install();
})();
