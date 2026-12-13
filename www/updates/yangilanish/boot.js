/* FLYBALL yuklovchi + yangilanish tizimi.
   - Fayllar o'yin ichida (APK) bor; internet bo'lsa version.json tekshiriladi.
   - Yangi versiya bo'lsa banner chiqadi; "Yuklab olish" bosilsa fayllar telefon xotirasiga (IndexedDB) saqlanadi.
   - Keyingi ishga tushirishda yangi fayllar ishlatiladi. Yangi versiya ishlamasa, o'zi eskisiga qaytadi. */
(function(){
'use strict';
var CFG=window.FLY_CFG||{};
var DB='flyball-ota',ST='kv';
function idb(){return new Promise(function(res,rej){var r=indexedDB.open(DB,1);r.onupgradeneeded=function(){r.result.createObjectStore(ST)};r.onsuccess=function(){res(r.result)};r.onerror=function(){rej(r.error)}})}
function idbGet(k){return idb().then(function(db){return new Promise(function(res,rej){var q=db.transaction(ST).objectStore(ST).get(k);q.onsuccess=function(){res(q.result)};q.onerror=function(){rej(q.error)}})})}
function idbSetMany(obj){return idb().then(function(db){return new Promise(function(res,rej){var tx=db.transaction(ST,'readwrite'),s=tx.objectStore(ST);Object.keys(obj).forEach(function(k){s.put(obj[k],k)});tx.oncomplete=function(){res()};tx.onerror=function(){rej(tx.error)};tx.onabort=function(){rej(tx.error)}})})}
function idbClear(){return idb().then(function(db){return new Promise(function(res,rej){var tx=db.transaction(ST,'readwrite');tx.objectStore(ST).clear();tx.oncomplete=function(){res()};tx.onerror=function(){rej(tx.error)}})})}

function loadScript(src){return new Promise(function(res,rej){var s=document.createElement('script');s.src=src;s.onload=function(){res()};s.onerror=function(){rej(new Error('Yuklanmadi: '+src))};document.body.appendChild(s)})}
function sha256(buf){if(!(window.crypto&&crypto.subtle))return Promise.resolve(null);return crypto.subtle.digest('SHA-256',buf).then(function(h){return Array.prototype.map.call(new Uint8Array(h),function(b){return('0'+b.toString(16)).slice(-2)}).join('')})}

var bootErr=0;window.addEventListener('error',function(){bootErr++});
var cur=null,ov=null,useOv=false;

function fail(msg){var l=document.getElementById('shLoad');var d=l||document.body;var e=document.createElement('div');e.style.cssText='position:fixed;inset:0;z-index:99999;background:#070d1f;color:#fff;display:flex;align-items:center;justify-content:center;padding:24px;text-align:center;font:16px system-ui';e.textContent=msg;document.body.appendChild(e)}

async function start(){
 var bundled=await (await fetch('./version.json',{cache:'no-store'})).json();
 try{ov=await idbGet('manifest')}catch(e){ov=null}
 var tries=parseInt(localStorage.getItem('fly_boot_try')||'0',10);
 if(ov&&ov.build>bundled.build&&tries>=2){await idbClear();ov=null;localStorage.setItem('fly_boot_try','0')}     // yangi versiya ishga tushmadi: eskisiga qaytish
 if(ov&&ov.build<=bundled.build){await idbClear();ov=null}                                                      // APK o'zi yangilangan
 useOv=!!ov;cur=useOv?ov:bundled;
 localStorage.setItem('fly_boot_try',String(tries+1));
 async function text(name){if(useOv){var t=await idbGet('file:'+name);if(t!=null)return t}var r=await fetch('./'+name);return r.text()}
 async function run(name){
  if(useOv){var t=await idbGet('file:'+name);if(t!=null){var u=URL.createObjectURL(new Blob([t],{type:'text/javascript'}));try{await loadScript(u)}finally{URL.revokeObjectURL(u)}return}}
  await loadScript('./'+name)}
 if(await gate())return;
 var st=document.createElement('style');st.textContent=await text('ui.css');document.head.appendChild(st);
 document.body.insertAdjacentHTML('afterbegin',await text('ui.html'));
 var libs=['three.min.js','fflate.js','FBXLoader.js','SkeletonUtils.js'];
 for(var i=0;i<libs.length;i++)await loadScript('./libs/'+libs[i]);
 await run('assets.js');
 await run('game.js');
 setTimeout(function(){if(!bootErr)localStorage.setItem('fly_boot_try','0')},8000);
 try{if(navigator.wakeLock){var wl=function(){navigator.wakeLock.request('screen').catch(function(){})};wl();document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')wl()})}}catch(e){}
 setTimeout(checkUpdate,4000);setInterval(checkUpdate,10*60*1000);
 document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')checkUpdate()});
 window.FLY_VERSION=cur.version;
}

/* ---------- Yangilanish ---------- */
var banner=null,busy=false,lastSeen=0;
function updUrl(){var u=CFG.updateUrl;if(!u)u=location.origin+location.pathname.replace(/[^/]*$/,'')+'version.json';return u}
async function checkUpdate(){
 if(busy||!cur)return;
 var u=updUrl();if(u.indexOf('http')!==0)return;
 try{
  var r=await fetch(u+(u.indexOf('?')<0?'?':'&')+'t='+Date.now(),{cache:'no-store'});
  if(!r.ok)return;var m=await r.json();
  if(m.build>cur.build&&m.build>lastSeen){lastSeen=m.build;try{localStorage.setItem('fly_pending',JSON.stringify({m:m,u:u}))}catch(e2){}showBlock(m,u)}
 }catch(e){}
}
function mk(txt,btn,fn){
 if(banner)banner.remove();
 banner=document.createElement('div');
 banner.style.cssText='position:fixed;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top,0px) + 8px);z-index:100000;max-width:min(92vw,520px);display:flex;gap:10px;align-items:center;padding:8px 12px;border-radius:14px;background:#0b2a52f2;color:#fff;border:1px solid #00e5ff;box-shadow:0 6px 24px #000a;font:600 13px system-ui,sans-serif';
 var t=document.createElement('span');t.textContent=txt;t.style.flex='1';banner.appendChild(t);
 if(btn){var b=document.createElement('button');b.textContent=btn;b.style.cssText='padding:8px 12px;border-radius:10px;border:0;background:#ffe45c;color:#101827;font:800 13px system-ui;min-height:36px';b.onclick=fn;banner.appendChild(b)}
 var x=document.createElement('button');x.textContent='✕';x.style.cssText='border:0;background:transparent;color:#fff;font:700 16px system-ui;min-height:36px;padding:0 4px';x.onclick=function(){banner.remove()};banner.appendChild(x);
 document.body.appendChild(banner)}
var blk=null;
function blockUi(title,sub,btn,fn,pct){
 if(!blk){blk=document.createElement('div');blk.id='flyUpd';
  blk.style.cssText='position:fixed;inset:0;z-index:2147483000;background:linear-gradient(135deg,#020816,#0b2a52);color:#fff;display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;text-align:center;font-family:system-ui,sans-serif;touch-action:none';
  ['keydown','keyup','pointerdown','touchstart'].forEach(function(ev){blk.addEventListener(ev,function(e){e.stopPropagation()},true)});
  document.body.appendChild(blk)}
 blk.innerHTML='<div style="max-width:420px;width:100%"><div style="font-size:42px;margin-bottom:6px">⚽</div><div style="font:900 24px system-ui;letter-spacing:.12em;color:#ffe45c;margin-bottom:10px">FLYBALL</div><div style="font:800 20px system-ui;margin-bottom:8px">'+title+'</div><div style="font:500 14px/1.5 system-ui;opacity:.85;margin-bottom:18px">'+sub+'</div>'+
  (pct!=null?'<div style="height:10px;border-radius:6px;background:#ffffff22;overflow:hidden;margin-bottom:16px"><div style="height:100%;width:'+pct+'%;background:linear-gradient(90deg,#00e5ff,#ff2bd6)"></div></div>':'')+
  (btn?'<button id="flyUpdBtn" style="padding:14px 28px;border-radius:14px;border:0;background:#ffe45c;color:#101827;font:900 17px system-ui;min-height:50px;min-width:200px">'+btn+'</button>':'')+'</div>';
 var b=document.getElementById('flyUpdBtn');if(b)b.onclick=fn}
function showBlock(m,u){
 try{if(window.FLY_FREEZE)window.FLY_FREEZE(true)}catch(e){}
 blockUi('Yangi versiya chiqdi: v'+m.version,(m.notes?m.notes+'<br>':'')+'O‘ynashni davom ettirish uchun yangilanishni yuklab olishingiz kerak.','YUKLAB OLISH',function(){download(m,u)})}
async function gate(){
 var pend=null;try{pend=JSON.parse(localStorage.getItem('fly_pending')||'null')}catch(e){}
 if(pend&&pend.m&&pend.m.build<=cur.build){pend=null;try{localStorage.removeItem('fly_pending')}catch(e){}}
 var m=null,u=updUrl();
 if(u.indexOf('http')===0){
  try{var ctl=new AbortController(),tm=setTimeout(function(){ctl.abort()},4000);
   var r=await fetch(u+(u.indexOf('?')<0?'?':'&')+'t='+Date.now(),{cache:'no-store',signal:ctl.signal});clearTimeout(tm);
   if(r.ok){var j=await r.json();if(j.build>cur.build){m=j;pend={m:j,u:u};try{localStorage.setItem('fly_pending',JSON.stringify(pend))}catch(e){}}else{pend=null;try{localStorage.removeItem('fly_pending')}catch(e){}}}
  }catch(e){}
 }
 if(pend&&pend.m){try{localStorage.setItem('fly_boot_try','0')}catch(e){}var sl=document.getElementById('shLoad');if(sl)sl.remove();lastSeen=pend.m.build;showBlock(pend.m,pend.u);return true}
 return false}
async function download(m,u){
 busy=true;var base=u.split('?')[0].replace(/[^/]*$/,'');
 try{
  var names=Object.keys(m.files),todo=names.filter(function(n){return !(cur.files[n]&&cur.files[n].sha256===m.files[n].sha256)});
  var total=todo.reduce(function(a,n){return a+(m.files[n].size||0)},0)||1,done=0,out={};
  for(var i=0;i<todo.length;i++){
   var n=todo[i];blockUi('Yuklanmoqda…',n+' ('+Math.round(done/total*100)+'%)',null,null,Math.round(done/total*100));
   var r=await fetch(base+n+'?v='+m.build,{cache:'no-store'});if(!r.ok)throw new Error(n+' '+r.status);
   var buf=await r.arrayBuffer();
   if(m.files[n].sha256){var h=await sha256(buf);if(h&&h!==m.files[n].sha256)throw new Error('Fayl buzilgan: '+n)}
   out['file:'+n]=new TextDecoder('utf-8').decode(buf);done+=m.files[n].size||buf.byteLength;
  }
  if(useOv){for(var j=0;j<names.length;j++){var k=names[j];if(!out['file:'+k]&&cur.files[k]&&cur.files[k].sha256===m.files[k].sha256){var t=await idbGet('file:'+k);if(t!=null)out['file:'+k]=t}}}
  out['manifest']=m;
  await idbSetMany(out);
  try{localStorage.removeItem('fly_pending');localStorage.setItem('fly_boot_try','0')}catch(e){}
  blockUi('Tayyor!','Yangilanish o‘rnatildi (v'+m.version+'). O‘yin qayta ishga tushadi…',null,null,100);
  setTimeout(function(){location.reload()},700);
 }catch(e){busy=false;blockUi('Yuklab bo‘lmadi',String(e&&e.message||e)+'<br>Internetni tekshiring.','QAYTA URINISH',function(){download(m,u)})}
}
window.FLY_checkUpdate=checkUpdate;
start().catch(function(e){fail('Yuklashda xatolik: '+(e&&e.message||e))});
})();
