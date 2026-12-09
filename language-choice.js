(function(root){
'use strict';
function suggest(languages, supported, fallback){for(const value of languages||[]){const code=String(value).toLowerCase().split(/[-_]/)[0];if(supported.includes(code))return code;}return fallback;}
if(typeof module==='object'&&module.exports){module.exports={suggest};return;}
const cfg=root.GolfClubProfile;if(!cfg)return;
const supported=Object.keys(cfg.languages),current=document.documentElement.lang;
const key='golf360:'+cfg.id+':language';
const read=()=>{try{return localStorage.getItem(key)}catch{return null}};
const save=lang=>{try{localStorage.setItem(key,lang)}catch{}};
const labels={da:['Velkommen til','Vælg dit foretrukne sprog','Fortsæt på dansk','Dansk'],en:['Welcome to','Choose your preferred language','Continue in English','English'],de:['Willkommen bei','Wählen Sie Ihre bevorzugte Sprache','Auf Deutsch fortfahren','Deutsch'],nl:['Welkom bij','Kies uw voorkeurstaal','Verder in het Nederlands','Nederlands']};
// Profile is active for shared branding, language routes and the new module only.
document.querySelectorAll('header .brand').forEach(el=>{const img=el.querySelector('img');if(img)img.src=cfg.logo;for(const n of el.childNodes)if(n.nodeType===3&&n.textContent.trim())n.textContent=cfg.name.toUpperCase();});
for(const a of document.querySelectorAll('.languages a[lang]')){const lang=a.lang;if(!supported.includes(lang))continue;const hash=new URL(a.href).hash;a.href=cfg.languages[lang]+hash;a.addEventListener('click',()=>save(lang));}
const preferred=suggest(navigator.languages||[navigator.language],supported,cfg.fallbackLanguage);
const home=current===cfg.defaultLanguage&&(!location.hash||location.hash==='#home')&&!location.search;
const saved=read();
if(!home){if(current!==cfg.defaultLanguage)save(current);return;}
if(supported.includes(saved)){if(saved!==current)location.replace(cfg.languages[saved]);return;}
if(preferred===current){save(current);return;}
if(typeof HTMLDialogElement==='undefined'||typeof HTMLDialogElement.prototype.showModal!=='function')return;
const d=document.createElement('dialog');d.id='golf-language-choice';d.setAttribute('aria-labelledby','golf-language-title');d.lang=preferred;d.style.setProperty('--gc-navy',cfg.colors.navy);d.style.setProperty('--gc-gold',cfg.colors.gold);
const make=(tag,txt,cls)=>{const e=document.createElement(tag);e.textContent=txt;if(cls)e.className=cls;return e};
const title=make('h2',labels[preferred][0]+' '+cfg.shortName);title.id='golf-language-title';d.append(title,make('p',labels[preferred][1]));
const grid=make('div','','gc-language-grid');
function choose(lang){save(lang);d.close();if(lang!==current)location.assign(cfg.languages[lang]);}
for(const lang of supported){const b=make('button','','gc-language-button');b.type='button';b.lang=lang;const img=document.createElement('img');img.src='images/flag-'+lang+'.svg';img.alt='';b.append(img,document.createTextNode(labels[lang][3]));if(lang===preferred)b.classList.add('gc-suggested');b.onclick=()=>choose(lang);grid.append(b)}
d.append(grid);const close=make('button','×','gc-close');close.type='button';close.setAttribute('aria-label',({da:'Luk',en:'Close',de:'Schließen',nl:'Sluiten'})[preferred]);close.onclick=()=>choose(current);d.prepend(close);d.addEventListener('cancel',e=>{e.preventDefault();choose(current)});document.body.append(d);d.showModal();
})(typeof window==='undefined'?globalThis:window);
