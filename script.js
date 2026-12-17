// NEON BAR — recherche du site et visionneuse d'images
// Maintenance : ajouter une entrée INDEX pour chaque nouvelle page ou section.
const INDEX=[
 {t:"Accueil",d:"Présentation de NEON BAR",u:"index.html"},
 {t:"Accueil de l'app",d:"Raccourcis vers toutes les pages",u:"accueil-app.html"},
 {t:"Bibliothèque",d:"Tous les jeux détectés et ajoutés automatiquement, jaquettes SteamGridDB",u:"bibliotheque.html"},
 {t:"Performance",d:"Processeur, RAM, NVIDIA, GPU Intel estimé, réseau",u:"performance.html"},
 {t:"Musique",d:"Spotify, Deezer, YouTube Music, Apple Music, sessions gardées",u:"musique.html"},
 {t:"RGB",d:"Curseurs rouge vert bleu, profils, couleurs favorites",u:"rgb.html"},
 {t:"Audio",d:"Volume, casque, micro, niveaux en direct",u:"audio.html"},
 {t:"Capture",d:"Photo et vidéo, plein écran ou fenêtre, galerie",u:"capture.html"},
 {t:"Amis",d:"Amis Steam et Xbox, dernière connexion, dernier jeu, profils",u:"amis.html"},
 {t:"Stats Gaming",d:"Statistiques Steam et Xbox, succès, SteamID64, OpenXBL, Epic",u:"stats-gaming.html"},
 {t:"Paramètres",d:"Apparence, mises à jour, version, signalement de bug",u:"parametres.html"},
 {t:"Discord",d:"Salons annonces, aide, idées, report-bug, captures",u:"discord.html"},
 {t:"Prochainement",d:"Stream Deck en réflexion, Epic en préparation, version 1.0.4",u:"prochainement.html"},
 {t:"Télécharger",d:"NEON BAR v1.0.4 pour Windows, alerte Windows",u:"telecharger.html"},
 {t:"Politique de confidentialité",d:"Aucune donnée envoyée à l'auteur, clés, sessions locales",u:"privacy.html"},
 {t:"Fonctionnalités",d:"Les 10 pages de NEON BAR en cartes",u:"fonctionnalites.html"},
 {t:"Nouveautés",d:"Changements des versions 1.0.4, 1.0.3 et 1.0.2",u:"nouveautes.html"},
 {t:"Questions fréquentes",d:"Gratuit, données, comptes, mises à jour, signaler un bug",u:"telecharger.html#faq"},
 {t:"Étiquettes des idées",d:"Tags du salon idées Discord, vote pouce",u:"discord.html#etiquettes-idees"},
];
const norm=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const input=document.getElementById("recherche"),box=document.getElementById("resultats");
if(input&&box){
 input.addEventListener("input",()=>{
  const q=norm(input.value.trim());
  if(q.length<2){box.hidden=true;box.innerHTML="";return;}
  const res=INDEX.filter(e=>norm(e.t+" "+e.d).includes(q)).slice(0,8);
  box.innerHTML=res.length?res.map(e=>`<a href="${e.u}">${e.t}<small>${e.d}</small></a>`).join(""):'<a>Aucun résultat</a>';
  box.hidden=false;
 });
 input.addEventListener("keydown",e=>{
  if(e.key==="Enter"){const a=box.querySelector("a[href]");if(a)location.href=a.getAttribute("href");}
  if(e.key==="Escape"){box.hidden=true;input.blur();}
 });
 document.addEventListener("click",e=>{if(!e.target.closest(".recherche"))box.hidden=true;});
}
const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav.main");
if(toggle&&nav){
 const fermerMenu=()=>{nav.classList.remove("ouvert");toggle.textContent="☰";toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Ouvrir le menu");};
 toggle.addEventListener("click",e=>{
  e.stopPropagation();
  const o=nav.classList.toggle("ouvert");
  toggle.textContent=o?"✕":"☰";
  toggle.setAttribute("aria-expanded",String(o));
  toggle.setAttribute("aria-label",o?"Fermer le menu":"Ouvrir le menu");
 });
 nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",fermerMenu));
 document.addEventListener("click",e=>{
  if(nav.classList.contains("ouvert")&&!e.target.closest(".nav.main")&&!e.target.closest(".menu-toggle"))fermerMenu();
 });
 document.addEventListener("keydown",e=>{if(e.key==="Escape")fermerMenu();});
 window.addEventListener("resize",()=>{if(window.innerWidth>760)fermerMenu();});
}
document.querySelectorAll(".plus-images").forEach(b=>b.addEventListener("click",()=>{
 const g=b.nextElementSibling,open=g.hidden;g.hidden=!open;b.setAttribute("aria-expanded",open);
 b.textContent=open?"Moins d’images":"Plus d’images";
}));
// Visionneuse plein écran
const vis=document.getElementById("visionneuse");
if(vis){
 const img=vis.querySelector("img"),cap=vis.querySelector("figcaption");
 let list=[],idx=0;
 const show=()=>{const el=list[idx];img.src=el.src;img.alt=el.alt;cap.textContent=(el.closest("figure")?.querySelector("figcaption")?.textContent||el.alt)+` (${idx+1}/${list.length})`;};
 document.querySelectorAll("img[data-agrandir]").forEach(el=>el.addEventListener("click",()=>{
  list=[...document.querySelectorAll("img[data-agrandir]")].filter(i=>i.offsetParent!==null||i===el);
  idx=list.indexOf(el);vis.hidden=false;show();
 }));
 const close=()=>{vis.hidden=true;img.removeAttribute("src");};
 vis.querySelector(".fermer").addEventListener("click",close);
 vis.querySelector(".suivant").addEventListener("click",()=>{idx=(idx+1)%list.length;show();});
 vis.querySelector(".precedent").addEventListener("click",()=>{idx=(idx-1+list.length)%list.length;show();});
 vis.addEventListener("click",e=>{if(e.target===vis)close();});
 document.addEventListener("keydown",e=>{
  if(vis.hidden)return;
  if(e.key==="Escape")close();
  if(e.key==="ArrowRight"){idx=(idx+1)%list.length;show();}
  if(e.key==="ArrowLeft"){idx=(idx-1+list.length)%list.length;show();}
 });
}
// Pop-up de téléchargement
(function(){
 const liens=document.querySelectorAll('[data-ouvrir-popup-telechargement]');
 if(!liens.length)return;
 const fond=document.createElement('div');
 fond.className='popup-telechargement';fond.hidden=true;
 fond.innerHTML='<div class="popup-carte" role="dialog" aria-modal="true" aria-labelledby="popup-titre"><button class="popup-fermer" aria-label="Fermer">✕</button><span class="logo-reflet popup-logo"><img src="assets/logo-neon-bar.svg" alt="Logo NEON BAR" width="64" height="64"></span><p class="eyebrow">NEON BAR 1.0.4</p><h2 id="popup-titre">Télécharger NEON BAR</h2><p>Gratuit pour Windows. Choisis ce que tu veux faire :</p><div class="popup-boutons"><a class="btn btn-telecharger popup-action" href="https://github.com/benlalegende18/benlalegende18.github.io/releases/latest/download/NEON_BAR_Setup.exe">⬇ Télécharger NEON BAR</a><a class="btn btn-violet popup-action" href="https://ko-fi.com/neonbar" target="_blank" rel="noopener noreferrer">☕ Soutenir sur Ko-fi</a><a class="btn ghost popup-action" href="https://discord.gg/52ZbPaBHjc" target="_blank" rel="noopener noreferrer">💬 Rejoindre le Discord</a></div><p class="popup-note">⚠️ Si Windows affiche une alerte à l’installation : « Informations complémentaires » puis « Exécuter quand même ». NEON BAR n’est pas encore signé, c’est normal pour un petit programme indépendant.</p></div>';
 document.body.appendChild(fond);
 const fermer=()=>{fond.hidden=true;};
 fond.querySelector('.popup-fermer').addEventListener('click',fermer);
 fond.addEventListener('click',e=>{if(e.target===fond)fermer();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!fond.hidden)fermer();});
 liens.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();fond.hidden=false;},true));
})();
