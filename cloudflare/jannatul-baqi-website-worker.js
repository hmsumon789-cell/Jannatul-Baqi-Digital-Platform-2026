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