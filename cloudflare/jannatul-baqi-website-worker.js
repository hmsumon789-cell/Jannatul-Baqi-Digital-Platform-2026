const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyYMaVO-oSvAna3lBpksxpZI3Qs2Tt_RggPOhzv13wkMhms-0HGba2Gf0FH4Es1B-5sRA/exec";

const DIARY_HTML = `<!doctype html>
<html lang="bn"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#123b2a">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">

<link rel="icon" href="/diary-icon.svg" type="image/svg+xml">
<title>প্রতিদিনের ডায়েরি</title>
<style>
*{box-sizing:border-box}html,body{margin:0;width:100%;height:100%;font-family:system-ui,'Noto Sans Bengali',sans-serif;background:#f5f1e7;color:#173b2b}
body{display:flex;flex-direction:column}.top{height:58px;flex:none;display:flex;align-items:center;justify-content:space-between;padding:8px 14px;background:linear-gradient(110deg,#123b2a,#1d6040);color:#fff;box-shadow:0 2px 10px #0002}
.brand{font-weight:800;font-size:16px}.install{border:1px solid #f4d37c;background:linear-gradient(135deg,#fff0b7,#d7a83c);color:#382707;border-radius:24px;padding:9px 16px;font-weight:800;font-size:14px;display:none}
.hint{display:none;background:#fff8df;color:#684a0b;padding:8px 12px;text-align:center;font-size:13px}.frame{border:0;width:100%;flex:1;min-height:0;background:#fff}
</style></head><body>
<header class="top"><div class="brand">📒 প্রতিদিনের ডায়েরি</div><button id="installBtn" class="install" type="button">অ্যাপ ইনস্টল</button></header>
<div id="hint" class="hint" role="status"></div>
<iframe id="diaryFrame" class="frame" title="প্রতিদিনের ডায়েরি" allow="fullscreen; clipboard-read; clipboard-write" allowfullscreen></iframe>
<script>
const frame=document.getElementById('diaryFrame');
const installBtn=document.getElementById('installBtn');
const hint=document.getElementById('hint');
const appUrl=new URL("https://script.google.com/macros/s/AKfycbyYMaVO-oSvAna3lBpksxpZI3Qs2Tt_RggPOhzv13wkMhms-0HGba2Gf0FH4Es1B-5sRA/exec");
appUrl.searchParams.set('dailyInfo','1');
frame.src=appUrl.toString();
let deferredInstall=null;let pinVerified=false;let swReady=false;
function showHint(message){hint.textContent=message;hint.style.display='block'}
if('serviceWorker' in navigator&&!window.matchMedia('(display-mode: standalone)').matches){navigator.serviceWorker.getRegistrations().then(function(regs){regs.filter(function(r){return new URL(r.scope).pathname.startsWith('/diary/');}).forEach(function(r){r.unregister();});}).catch(function(){});}
window.addEventListener('message',async function(event){
  if(event.source===window||!event.data||event.data.type!=='JB_DAILY_LEDGER_PIN_OK_2026'||pinVerified)return;
  pinVerified=true;
  try{
    const manifestLink=document.createElement('link');manifestLink.rel='manifest';manifestLink.href='/diary-manifest.json';document.head.appendChild(manifestLink);
    if('serviceWorker' in navigator){
      await navigator.serviceWorker.register('/diary-sw.js',{scope:'/diary/'});
      await navigator.serviceWorker.ready;swReady=true;
    }
    installBtn.style.display='inline-block';
    showHint('নিরাপত্তা কোড যাচাই হয়েছে। এখন অ্যাপ ইনস্টল করতে পারবেন।');
  }catch(err){installBtn.style.display='inline-block';showHint('PIN যাচাই হয়েছে। ইনস্টলের জন্য ব্রাউজারের মেনু থেকে Install app / Add to Home Screen নির্বাচন করুন।');}
});
window.addEventListener('beforeinstallprompt',function(event){event.preventDefault();deferredInstall=event;});
window.addEventListener('appinstalled',function(){deferredInstall=null;installBtn.style.display='none';showHint('ডায়েরি অ্যাপ সফলভাবে ইনস্টল হয়েছে।');});
installBtn.addEventListener('click',async function(){
  if(!pinVerified){showHint('প্রথমে ডায়েরির ৪ সংখ্যার নিরাপত্তা কোড দিয়ে প্রবেশ করুন।');return;}
  if(deferredInstall){deferredInstall.prompt();await deferredInstall.userChoice;deferredInstall=null;return;}
  const ua=navigator.userAgent||'';const isIOS=/iPad|iPhone|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  if(isIOS){showHint('iPhone/iPad: নিচের Share বাটন চাপুন, তারপর Add to Home Screen নির্বাচন করুন।');return;}
  showHint('ব্রাউজারের ⋮ মেনু খুলে Install app / অ্যাপ ইনস্টল নির্বাচন করুন।');
});
</script></body></html>`;

const MANIFEST = {
  id: "/diary/", name: "জান্নাতুল বাক্বী — প্রতিদিনের ডায়েরি", short_name: "প্রতিদিনের ডায়েরি",
  start_url: "/diary/", scope: "/diary/", display: "standalone",
  background_color: "#f5f1e7", theme_color: "#123b2a",
  icons: [{src:"/diary-icon.svg",sizes:"any",type:"image/svg+xml",purpose:"any maskable"}]
};

const MRS_ICON_BASE64 = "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";

const MRS_MANIFEST = {
  id: "/", name: "MRS ওয়েবসাইট", short_name: "MRS",
  start_url: "/", scope: "/", display: "standalone",
  background_color: "#073b25", theme_color: "#073b25",
  icons: [{src:"/mrs-icon.png",sizes:"96x96",type:"image/png",purpose:"any"}]
};

const ICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="112" fill="#123b2a"/><path d="M90 390V220Q90 90 256 55Q422 90 422 220V390" fill="none" stroke="#e8c36b" stroke-width="22"/><path d="M150 170h212v220H150z" rx="18" fill="#fff4d5" stroke="#d6a943" stroke-width="12"/><path d="M256 170v220M184 225h48m48 0h48M184 275h48m48 0h48M184 325h48m48 0h48" stroke="#174a35" stroke-width="12" stroke-linecap="round"/><path d="M120 410h272" stroke="#e8c36b" stroke-width="18" stroke-linecap="round"/></svg>`;

const SW = `self.addEventListener('install',event=>{self.skipWaiting()});
self.addEventListener('activate',event=>{event.waitUntil(self.clients.claim())});
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url);
  if(url.origin!==self.location.origin||!url.pathname.startsWith('/diary/'))return;
  event.respondWith(fetch(event.request).catch(()=>new Response('ইন্টারনেট সংযোগ নেই। ডায়েরি ব্যবহার করতে অনলাইনে আসুন।',{status:503,headers:{'Content-Type':'text/plain;charset=UTF-8'}})));
});`;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/health") return Response.json({status:"SUCCESS",service:"Jannatul Baqi Website",message:"Website Worker is running."});
    if (url.pathname === "/mrs-manifest.json") return new Response(JSON.stringify(MRS_MANIFEST),{headers:{"Content-Type":"application/manifest+json;charset=UTF-8","Cache-Control":"no-cache"}});
    if (url.pathname === "/mrs-icon.png") {
      const iconBytes=Uint8Array.from(atob(MRS_ICON_BASE64),c=>c.charCodeAt(0));
      return new Response(iconBytes,{headers:{"Content-Type":"image/png","Cache-Control":"public,max-age=31536000,immutable"}});
    }
    if (url.pathname === "/diary-manifest.json") return new Response(JSON.stringify(MANIFEST),{headers:{"Content-Type":"application/manifest+json;charset=UTF-8","Cache-Control":"no-cache"}});
    if (url.pathname === "/diary-icon.svg") return new Response(ICON,{headers:{"Content-Type":"image/svg+xml;charset=UTF-8","Cache-Control":"public,max-age=86400"}});
    if (url.pathname === "/diary-sw.js") return new Response(SW,{headers:{"Content-Type":"application/javascript;charset=UTF-8","Service-Worker-Allowed":"/diary/","Cache-Control":"no-cache"}});
    if (url.pathname === "/diary" || url.pathname === "/diary/") return new Response(DIARY_HTML,{headers:{"Content-Type":"text/html;charset=UTF-8","X-Content-Type-Options":"nosniff","Referrer-Policy":"strict-origin-when-cross-origin","Cache-Control":"no-store"}});
    const appUrl = new URL(APPS_SCRIPT_URL);
    url.searchParams.forEach((value,key)=>appUrl.searchParams.set(key,value));
    const html = `<!DOCTYPE html><html lang="bn"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#073b25"><link rel="manifest" href="/mrs-manifest.json"><link rel="icon" type="image/png" href="/mrs-icon.png"><link rel="apple-touch-icon" href="/mrs-icon.png"><title>MRS ওয়েবসাইট</title><style>*{box-sizing:border-box}html,body{width:100%;height:100%;margin:0;padding:0;overflow:hidden;background:#fff}iframe{display:block;width:100%;height:100%;height:100dvh;border:0}</style></head><body><iframe src="${appUrl.toString()}" title="Jannatul Baqi Digital Platform" allow="fullscreen; clipboard-read; clipboard-write" allowfullscreen></iframe></body></html>`;
    return new Response(html,{status:200,headers:{"Content-Type":"text/html; charset=UTF-8","X-Content-Type-Options":"nosniff","Referrer-Policy":"strict-origin-when-cross-origin"}});
  }
};