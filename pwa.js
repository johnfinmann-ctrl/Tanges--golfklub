const installButton=document.getElementById('install-button');
let installPrompt;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;if(installButton)installButton.hidden=false});
installButton?.addEventListener('click',async()=>{if(!installPrompt)return;await installPrompt.prompt();installPrompt=null;installButton.hidden=true});
function offlineInfo(){const note=document.getElementById('offline-note');if(note)note.hidden=navigator.onLine;const status=document.querySelector('.status a[href="#banestatus"]');if(status)status.title=navigator.onLine?'Manuelt opdateret af klubben':'Offline – status kan være forældet';}
window.addEventListener('online',offlineInfo);window.addEventListener('offline',offlineInfo);offlineInfo();
if('serviceWorker' in navigator&&location.protocol!=='file:'){navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(console.warn)}
const promo=document.querySelector('.install-promo');const standalone=window.matchMedia('(display-mode: standalone)');
function refreshPromo(){if(!promo)return;promo.hidden=false;const installed=standalone.matches||navigator.standalone===true;promo.querySelector('strong').textContent=installed?'Tange Sø Golf – appen er installeret':'Installer som app';promo.querySelector('small').textContent=installed?'Se installationsvejledning og information om appen.':'Få Tange Sø Golf på din mobil – nem adgang til GolfBox, banestatus og klubnyt.';}
refreshPromo();if(standalone.addEventListener)standalone.addEventListener('change',refreshPromo);else if(standalone.addListener)standalone.addListener(refreshPromo);window.addEventListener('appinstalled',refreshPromo);
