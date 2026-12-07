(()=>{
const splash=document.getElementById('pwa-splash');
if(splash&&!matchMedia('(prefers-reduced-motion: reduce)').matches){splash.hidden=false;setTimeout(()=>splash.hidden=true,850);}
let promptEvent=null, offlineReady=false;
function update(){const state=document.getElementById('pwa-state');if(!state)return;const ms=document.documentElement.lang.toLowerCase().startsWith('ms');const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;state.textContent=[navigator.onLine?'Online':'Offline',isSecureContext?'HTTPS / secure context':(ms?'HTTP tempatan · HTTPS diperlukan untuk cache offline':'Local HTTP · HTTPS required for offline cache'),standalone?(ms?'Mod aplikasi':'Installed mode'):(ms?'Mod pelayar':'Browser mode'),offlineReady?(ms?'Cache offline sedia':'Offline cache ready'):''].filter(Boolean).join(' · ');}
const observer=new MutationObserver(()=>{const state=document.getElementById('pwa-state');if(state&&!state.textContent)update();});observer.observe(document.body,{childList:true,subtree:true});
addEventListener('online',update);addEventListener('offline',update);
addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;update();});addEventListener('appinstalled',()=>{promptEvent=null;update();});
document.addEventListener('click',async e=>{if(!e.target.closest('#pwa-install'))return;const help=document.getElementById('pwa-help');if(promptEvent){const event=promptEvent;promptEvent=null;try{await event.prompt();}catch{if(help){help.hidden=false;help.textContent='Use your browser installation menu.';}}}else if(help){help.hidden=false;help.textContent='iPhone: Safari → Share → Add to Home Screen. Android: Chrome → Install app / Add to Home screen. HTTPS hosting is recommended.';}});
if('serviceWorker' in navigator&&isSecureContext){navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{offlineReady=true;update();}).catch(()=>{offlineReady=false;update();});}
})();