'use strict';
const READ=new Set(['v754DataDelta','v754CEntryDelta','v754EntryProjects','faSearch','faStatement','faAlerts','v3ArchiveInfo','v3ArchiveSearch','v38RentData','v37Services','v37Arrears','v52LandData','v56ContractHistory','v58DepositData','v61DepositData','v61EntryData','v62OpeningData','v66DeletedData','v67Data','v68ZakatAssets','v70Data','v71Data','v72Data','v741Assessments','v741MailLog','v742Schedules','v743ReportCatalog','v750Prefs','v756BSettings','v756Alerts','v36Statement','v40TenantStatement','v63RentQuote','v74RentInfo','v750Search','v750Activity','v750Alerts','v756FavoriteCandidates','v756FavoriteGet','v756Prefs','v37EmailSettings','v74EmailDefault','v750GlobalSearch','v750DomainDiagnostics','v755BExtraDiagnostics','rc7rRepeatInfo','rc7qOutflowInfo','webData','v37Data','v741Quote','v741MonthQuotes','v56ResetPreview','v60AdvancePreview','v73Preview','v755Preview','v755BPreview','rc7qReceiptInfo','rc7qReceiptPreview','rc7qUndoPreview','v756AdminPage','v34Data','v64DebtData','v68Data','v50Data','v52Data','v65Data','v60AdvanceData','faPreview','v67Analyze','v750ReportPreview','v744Catalog']);
const WRITE=new Set(['v58DepositSave','v58DepositPost','v58DepositCancel','v50Post','v50Cancel','v50SetSaleCost','v51Historical','v51CancelHistorical','v65CancelMoney','v68Cancel','webSaveAccount','v39ArchiveAccount','webPost','webEdit','webCancel','v57PostBatch','v42BatchCollect','rc7qReceiptCommit','rc7qUndoCommit','v56ResetMonth','v60AdvancePost','v60AdvanceCancel','rc7qServiceSave','rc7qDiscountSave','v34Post','v64SetDue','v68Save','v54OwnerSave','v54DistributionSave','v741CloseMonth','v52Transfer','v55ReverseTransfer','v54Reopen','v65SaveLand','v65SaveSale','v50SaveProject','v50AddDue','v50AddSale']);
const cfg=window.FAMILY_CONFIG,$=id=>document.getElementById(id);
let token=null,rev=0,expiry=0,last=0,queue=Promise.resolve(),links=[],pending=null;
const hash=async bytes=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),x=>x.toString(16).padStart(2,'0')).join('');
async function post(path,body,bearer){
 const r=await fetch(cfg.url+path,{method:'POST',cache:'no-store',headers:{apikey:cfg.key,'Content-Type':'application/json',...(bearer?{Authorization:'Bearer '+bearer}:{})},body:JSON.stringify(body)});
 const j=await r.json().catch(()=>({}));
 if(!r.ok)throw Object.assign(Error(r.status===429?'محاولات كثيرة، حاول لاحقًا.':r.status===409?'تغيرت نسخة الاختبار؛ أعد فتح الصفحة.':r.status===401||r.status===403?'تعذر التحقق من صلاحية الحساب.':j.message||'تعذر تنفيذ العملية التجريبية.'),{status:r.status});
 return j;
}
function clear(){token=null;rev=0;expiry=0;pending=null;$('legacy').srcdoc='';$('app').hidden=true;$('login').hidden=false;$('password').value='';links.forEach(URL.revokeObjectURL);links=[];}
function logout(){const t=token;clear();if(t)fetch(cfg.url+'/auth/v1/logout?scope=local',{method:'POST',cache:'no-store',headers:{apikey:cfg.key,Authorization:'Bearer '+t}}).catch(()=>{});}
function valid(){if(!token||Date.now()>expiry||Date.now()-last>900000){logout();throw Error('سجل الدخول مجددًا');}last=Date.now();}
async function lab(x){valid();const current=token;const y=await post('/functions/v1/family-v8-r7-lab',x,current);if(token!==current||y.mode!=='SYNTHETIC_ONLY'||!y.ok)throw Error('عملية خارج المختبر');rev=y.revision;return y;}
async function asset(entry){const bytes=Uint8Array.from(atob(entry.gzip.replace(/\s/g,'')),x=>x.charCodeAt(0));const raw=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text();if(await hash(new TextEncoder().encode(raw))!==entry.sha256)throw Error('فشل التحقق من الواجهة');return raw;}
function url(blob){const u=URL.createObjectURL(blob);links.push(u);return u;}
function download(blob,name){const a=document.createElement('a');a.href=url(blob);a.download=name;a.click();}
async function backup(){const x=await lab({action:'backup'});if(x.snapshot?.fixture!=='SYNTHETIC_ONLY')throw Error('غير تجريبي');return x.snapshot;}
function scrub(m,raw){const a=structuredClone(raw);for(const x of a)if(x&&typeof x==='object'&&!Array.isArray(x)){for(const k of ['password','pin','adminPassword'])if(k in x)x[k]='TEST';}if(['webCancel','v55ReverseTransfer','v54Reopen','v50Cancel','v51CancelHistorical','v65CancelMoney','v68Cancel'].includes(m))a[1]='TEST';if(m==='v39ArchiveAccount')a[2]='TEST';return a;}
async function rpc(method,args){
 valid();if(method==='pulse')return true;if(method==='logout'){logout();return true;}
 if(method==='v39ExportPage'||method==='v750ReportExport'){const x=args[0],y=method==='v39ExportPage'?{info:{name:x.title},blocks:x.blocks}:(await lab({action:'call',method:'v750ReportPreview',args:[x]})).result[0];const out=reportFile('اختبار فقط - '+y.info.name,y.blocks,x.pdf);links.push(out.url);return out;}
 if(method==='v39Backup'){const x=await backup();return {pdf:false,name:'LAB_ONLY.xlsx',url:url(xlsx(x.sheets.map(s=>({name:s.name,rows:s.values}))))};}
 if(!READ.has(method)&&!WRITE.has(method))throw Error('هذه الوظيفة لم تعتمد للاختبار بعد.');
 if(READ.has(method))return (await lab({action:'call',method,args:scrub(method,args)})).result;
 args=scrub(method,args);const signature=JSON.stringify([method,args]);
 if(pending&&pending.signature!==signature)throw Error('تعذر تأكيد آخر عملية. أعد محاولة نفس العملية أو أعد فتح المختبر وراجع السجل.');
 if(!pending)pending={signature,body:{action:'call',method,args,revision:rev,request_id:crypto.randomUUID()}};
 try{const y=await lab(pending.body);pending=null;return y.result;}
 catch(e){if([400,401,403,409,413].includes(e.status))pending=null;throw e;}
}
window.familyRPC=(m,a)=>{const task=queue.then(()=>rpc(m,a));queue=task.catch(()=>{});return task;};
$('show').onclick=()=>{$('password').type=$('password').type==='password'?'text':'password';$('show').textContent=$('password').type==='password'?'إظهار':'إخفاء';};
$('form').onsubmit=async e=>{e.preventDefault();$('submit').disabled=true;$('status').textContent='جاري التحقق…';try{
 const auth=await post('/auth/v1/token?grant_type=password',{email:$('email').value.trim(),password:$('password').value});$('password').value='';token=auth.access_token;expiry=Date.now()+Math.min(auth.expires_in||3600,3600)*1000;last=Date.now();
 await lab({action:'state'});
 const ui=await post('/rest/v1/rpc/family_v8_read_ui_assets',{},token),html=await asset(ui['legacy.html']);
 const adapter='<style>#faOriginalButton{display:none!important}</style><script>window.google={script:{run:(function run(ok,fail){return {withSuccessHandler(f){return run(f,fail)},withFailureHandler(f){return run(ok,f)},faRpc(t,m,a){window.parent.familyRPC(m,a).then(v=>{if(ok)ok(v)}).catch(e=>{if(fail)fail(e)})}}})()}};document.addEventListener("DOMContentLoaded",()=>{const x=document.getElementById("faModeLabel");if(x)setTimeout(()=>x.textContent="مختبر R8 فقط",0);const b=document.getElementById("faOriginalButton");if(b)b.hidden=true;});<\/script>';
 $('legacy').srcdoc=html.replace('<head>','<head>'+adapter).replaceAll('__FA_TOKEN__','family-synthetic-lab').replaceAll('__FA_MODE__','TEST').replaceAll('__FA_URL__',location.pathname).replaceAll("rc7jPrefsKey='","rc7jPrefsKey='LAB_");
 $('stamp').textContent='مختبر R8 • بيانات وهمية فقط • عند طلب تأكيد اكتب TEST';$('login').hidden=true;$('app').hidden=false;$('status').textContent='';
 }catch(e){logout();$('status').textContent=e.message||'تعذر التحميل';}finally{$('submit').disabled=false;}};
$('backup').onclick=async()=>{try{const s=await backup();download(new Blob([JSON.stringify(s)],{type:'application/json'}),'Family_LAB_ONLY.json');}catch(e){alert(e.message);}};
$('excel').onclick=async()=>{try{const s=await backup();download(xlsx(s.sheets.map(s=>({name:s.name,rows:s.values}))),'Family_LAB_ONLY.xlsx');}catch(e){alert(e.message);}};
$('logout').onclick=logout;
setInterval(()=>{if(token&&(Date.now()>expiry||Date.now()-last>900000))logout();},10000);
window.addEventListener('pagehide',clear);
document.addEventListener('visibilitychange',()=>{$('legacy').style.visibility=document.hidden?'hidden':'visible';});
