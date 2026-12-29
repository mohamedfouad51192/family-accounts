'use strict';
// Acceptance preview: authenticated reads only. The private runtime is delivered
// exclusively by owner-gated RPCs. No write endpoint, test PIN, or persisted token.
const cfg=window.FAMILY_CONFIG,$=id=>document.getElementById(id);
let token=null,deadline=0,last=0,snapshot=null,archive=null,runtime=null,links=[];
const allowed=new Set(['webData','v754DataDelta','v754CEntryDelta','v754EntryProjects','faSearch','faStatement','faAlerts','v3ArchiveInfo','v3ArchiveSearch','v34Data','v37Data','v37Services','v37Arrears','v38RentData','v50Data','v52Data','v52LandData','v56ContractHistory','v58DepositData','v60AdvanceData','v61DepositData','v61EntryData','v62OpeningData','v64DebtData','v65Data','v66DeletedData','v67Data','v68Data','v68ZakatAssets','v70Data','v71Data','v72Data','v741Assessments','v741MailLog','v742Schedules','v743ReportCatalog','v744Catalog','v750Prefs','v750ReportPreview','v756BSettings','v756Alerts','v36Statement','v40TenantStatement','v63RentQuote','v74RentInfo','v750Search','v750GlobalSearch','v750Activity','v750Alerts','v756FavoriteCandidates','v756Prefs','v37EmailSettings','v74EmailDefault','v750DomainDiagnostics','v755BExtraDiagnostics','rc7kArrearsQuote','rc7kArrearsReceipts','v741MonthQuotes','v741Quote','v742BatchReceiptRefs','v750Attachments','v750Diagnostics','v750MatchHistory','v756AdminPage','v756FavoriteGet']);
const hash=async bytes=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),x=>x.toString(16).padStart(2,'0')).join('');
const decode=base=>Uint8Array.from(atob(base.replace(/\s/g,'')),x=>x.charCodeAt(0));
const unzip=bytes=>new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
async function post(path,body,bearer){const r=await fetch(cfg.url+path,{method:'POST',cache:'no-store',headers:{apikey:cfg.key,'Content-Type':'application/json',...(bearer?{Authorization:'Bearer '+bearer}:{})},body:JSON.stringify(body)});if(!r.ok)throw Error(r.status===429?'محاولات كثيرة. حاول لاحقًا.':path.includes('/token')?'تعذر تسجيل الدخول.':'الحساب غير مصرح له أو الجلسة انتهت.');return r.json();}
function clear(){document.getElementById('sessionPanel')?.remove();token=null;deadline=0;snapshot=null;archive=null;runtime=null;delete window.createFamilyRuntime;$('legacy').srcdoc='';$('app').hidden=true;$('login').hidden=false;$('password').value='';links.forEach(x=>URL.revokeObjectURL(x));links=[];}
function logout(){const current=token;clear();if(current)fetch(cfg.url+'/auth/v1/logout?scope=local',{method:'POST',cache:'no-store',headers:{apikey:cfg.key,Authorization:'Bearer '+current}}).catch(()=>{});}
function valid(){if(!token||!snapshot||Date.now()>deadline||Date.now()-last>900000){logout();throw Error('سجّل الدخول مجددًا');}last=Date.now();}
async function asset(entry){const raw=await unzip(decode(entry.gzip));if(await hash(new TextEncoder().encode(raw))!==entry.sha256)throw Error('فشل التحقق من الملف');return raw;}
function download(blob,name){const url=URL.createObjectURL(blob);links.push(url);const a=document.createElement('a');a.href=url;a.download=name;a.click();}
window.familyRPC=async(method,args)=>{
 valid();if(method==='pulse')return true;if(method==='logout'){logout();return true;}
 if(method==='v39ExportPage'||method==='v750ReportExport'){const x=args[0],r=method==='v39ExportPage'?{info:{name:x.title},blocks:x.blocks}:runtime.call('v750ReportPreview',[x])[0];const out=reportFile(r.info.name,r.blocks,x.pdf);links.push(out.url);return out;}
 if(method==='v39Backup'){const u=URL.createObjectURL(xlsx(snapshot.sheets.map(s=>({name:s.name,rows:s.values}))));links.push(u);return {pdf:false,name:'Family_Accounts.xlsx',url:u};}
 if(!allowed.has(method))throw Error('هذه العملية غير متاحة في نسخة العرض فقط.');
 return runtime.call(method,args);
};
$('show').onclick=()=>{$('password').type=$('password').type==='password'?'text':'password';$('show').textContent=$('password').type==='password'?'إظهار':'إخفاء';};
$('form').onsubmit=async e=>{e.preventDefault();$('submit').disabled=true;$('status').textContent='جاري التحقق…';try{
 const auth=await post('/auth/v1/token?grant_type=password',{email:$('email').value.trim(),password:$('password').value});$('password').value='';token=auth.access_token;if(!token)throw Error('تعذر تسجيل الدخول');deadline=Date.now()+Math.min(auth.expires_in||3600,3600)*1000;
 await post('/rest/v1/rpc/family_v8_security_status',{},token);
 const data=await post('/rest/v1/rpc/family_v8_read_archive',{},token),bytes=decode(data.archive);
 if(await hash(bytes)!==data.archive_sha)throw Error('فشل التحقق من النسخة');const raw=await unzip(bytes);if(await hash(new TextEncoder().encode(raw))!==data.source_sha)throw Error('فشل التحقق من البيانات');snapshot=JSON.parse(raw);archive={sha256:data.source_sha,payloadJson:raw};
 const ui=await post('/rest/v1/rpc/family_v8_read_ui_assets',{},token),[html,code]=await Promise.all([asset(ui['legacy.html']),asset(ui['runtime.js'])]);const script=document.createElement('script');script.textContent='(()=>{\n'+code+'\n})();';document.head.appendChild(script);script.remove();runtime=window.createFamilyRuntime(snapshot);runtime.call('webData',[]);
 const adapter='<script>window.google={script:{run:(function run(ok,fail){return {withSuccessHandler(f){return run(f,fail)},withFailureHandler(f){return run(ok,f)},faRpc(t,m,a){window.parent.familyRPC(m,a).then(v=>{if(ok)ok(v)}).catch(e=>{if(fail)fail(e)})}}})()}};document.addEventListener("DOMContentLoaded",()=>{const x=document.getElementById("faModeLabel");if(x)x.textContent="عرض فقط";const b=document.getElementById("faOriginalButton");if(b)b.hidden=true;});<\/script>';
 $('legacy').srcdoc=html.replace('<head>','<head>'+adapter).replaceAll('__FA_TOKEN__','family-preview').replaceAll('__FA_MODE__','LIVE').replaceAll('__FA_URL__',new URL('./',location.href).pathname);
 last=Date.now();$('stamp').textContent='نسخة قبول للقراءة فقط • '+snapshot.exportedAt.slice(0,10);$('login').hidden=true;$('app').hidden=false;$('status').textContent='';
 }catch(e){logout();$('status').textContent=e.message||'تعذر التحميل';}finally{$('submit').disabled=false;}};
$('backup').onclick=()=>{try{valid();download(new Blob([JSON.stringify(archive)],{type:'application/json'}),'Family_Accounts_Backup.json');}catch{}};
$('excel').onclick=()=>{try{valid();download(xlsx(snapshot.sheets.map(s=>({name:s.name,rows:s.values}))),'Family_Accounts_Backup.xlsx');}catch{}};
$('logout').onclick=logout;
setInterval(()=>{if(token&&(Date.now()>deadline||Date.now()-last>900000))logout();},10000);
window.addEventListener('pagehide',clear);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&snapshot)$('legacy').style.visibility='hidden';else $('legacy').style.visibility='visible';});

const securityButton=document.createElement('button');securityButton.type='button';securityButton.textContent='الأمان والجلسات';$('logout').before(securityButton);
async function sessionPanel(){
 valid();document.getElementById('sessionPanel')?.remove();const box=document.createElement('dialog');box.id='sessionPanel';box.style.cssText='width:min(92vw,480px);border:1px solid #bccdd5;border-radius:14px;padding:18px;color:#172d40;max-height:85vh;overflow:auto';
 const line=(t)=>{const a=document.createElement('p');a.textContent=t;box.append(a);return a;};
 const button=(t,cb)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.style.margin='4px';b.onclick=async()=>{b.disabled=true;try{await cb()}catch(e){line(e.message)}finally{b.disabled=false}};box.append(b);return b;};
 document.body.append(box);box.addEventListener('close',()=>box.remove());line('أمان حسابات العائلة');button('إغلاق',()=>box.close());box.showModal();
 const st=await post('/rest/v1/rpc/family_v8_security_status',{},token);line('التحقق الثنائي: '+(st.mfa_required?'إلزامي':'غير إلزامي حاليًا'));line('أجهزة Authenticator الموثقة: '+st.verified_totp);line('إلزام التحقق الثنائي مؤجل لحين اجتياز اختبارات الاسترداد والبريد وSAM.');
 const sessions=await post('/rest/v1/rpc/family_v8_list_sessions',{},token);
 for(const x of sessions){line((x.current_session?'الجلسة الحالية: ':'جلسة أخرى: ')+new Date(x.created_at).toLocaleString('ar-EG'));button('إلغاء هذه الجلسة للعائلة',async()=>{if(!confirm('إلغاء وصول هذه الجلسة لحسابات العائلة فقط؟'))return;await post('/rest/v1/rpc/family_v8_revoke_session',{p_session:x.session_id},token);if(x.current_session){logout();return;}await sessionPanel();});}
 button('إلغاء كل جلسات العائلة',async()=>{if(!confirm('سيتم قطع وصول الجلسات الحالية إلى حسابات العائلة فقط. ستحتاج لتسجيل الدخول مجددًا.'))return;await post('/rest/v1/rpc/family_v8_revoke_family_sessions',{},token);logout();});
 button('عرض سجل الأمان',async()=>{const events=await post('/rest/v1/rpc/family_v8_security_log',{},token);for(const e of events)line(new Date(e.created_at).toLocaleString('ar-EG')+' — '+({ui_login:'دخول',draft_write:'عملية تجريبية',family_sessions_revoked:'إلغاء جلسات العائلة',family_session_revoked:'إلغاء جلسة عائلية',mfa_required_enabled:'تفعيل المصادقة الثنائية',mfa_required_disabled:'إيقاف الإلزام'}[e.event_type]||e.event_type));});
}
securityButton.onclick=()=>sessionPanel().catch(e=>alert(e.message));
let checking=false;
async function familyHeartbeat(){if(!token||!snapshot||checking)return;checking=true;const current=token;try{const st=await post('/rest/v1/rpc/family_v8_security_status',{},current);if(st.mfa_required&&st.aal!=='aal2')throw Error('تغيرت متطلبات الأمان');}catch{if(token===current)logout();}finally{checking=false;}}
setInterval(familyHeartbeat,30000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)familyHeartbeat();});
