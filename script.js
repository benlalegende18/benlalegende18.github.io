// NEON BAR — recherche du site et visionneuse d'images
// Maintenance : ajouter une entrée INDEX pour chaque nouvelle page ou section.
const INDEX=[
 {t:"Accueil",d:"Présentation de NEON BAR",u:"index.html"},
 {t:"Accueil de l'app",d:"Dernier jeu lancé depuis NEON BAR, Performance, amis, capture, OBS, manette, musique et raccourcis",u:"accueil-app.html#nouvel-accueil"},
 {t:"Bibliothèque",d:"Tous les jeux détectés et ajoutés automatiquement, jeux Epic installés, jaquettes SteamGridDB",u:"bibliotheque.html"},
 {t:"Performance",d:"Processeur, RAM, NVIDIA, GPU Intel estimé, réseau",u:"performance.html"},
 {t:"Musique",d:"Spotify, Deezer, YouTube Music, Apple Music, sessions gardées",u:"musique.html"},
 {t:"RGB",d:"Barre néon couleur unie ou dégradé 2 à 4 couleurs, curseurs, profils, favoris",u:"rgb.html"},
 {t:"Audio",d:"Volume, casque, micro, niveaux en direct",u:"audio.html"},
 {t:"Capture",d:"Enregistrement, aperçus Windows et OBS fluides en haute qualité, galerie unifiée, OBS complet",u:"capture.html#obs-studio"},
 {t:"Amis",d:"Amis Steam, Xbox et Epic, en ligne, dernière connexion, dernier jeu, profils",u:"amis.html#amis-epic"},
 {t:"Stats Gaming",d:"Statistiques Steam et Xbox, profil officiel Epic avec succès et XP, SteamID64, OpenXBL",u:"stats-gaming.html#epic-games"},
 {t:"Paramètres",d:"Manettes Xbox et PS5, fenêtre maximisée, Xbox Game Bar, Tuto, fond personnalisé, apparence et mises à jour",u:"parametres.html#manettes"},
 {t:"Rejoignez-nous",d:"Site, Instagram @neonbar_officiel, YouTube @neonbar_officiel, Discord, WhatsApp, Ko-fi et e-mail neonbar.contact@gmail.com",u:"index.html#rejoignez-nous"},
 {t:"Partenaires",d:"AXOR serveur Minecraft Curvexio partenaire",u:"partenaires.html"},
 {t:"Discord",d:"Salons annonces, aide, idées, report-bug, captures",u:"discord.html"},
 {t:"Prochainement",d:"Version actuelle 1.2.5. Bug vidéo Windows en correction sur certains PC seulement, merci de le signaler sur Discord ou par e-mail, capture photo fonctionnelle, OBS inchangé. Plugin Stream Deck en réflexion",u:"prochainement.html"},
 {t:"Version 1.1.0 disponible",d:"Epic Games, manettes Xbox et PS5, nouvel Accueil, OBS complet, animation de lancement et page Tuto",u:"nouveautes.html#version-1-1-0"},
 {t:"Epic Games",d:"Disponible en 1.1.0 : compte Epic relié, profil officiel avec succès et XP, amis Epic et jeux installés détectés",u:"nouveautes.html#epic-games-1-1-0"},
 {t:"Manettes Xbox et PS5",d:"Disponible en 1.1.0 : Xbox ou PS5 DualSense USB ou Bluetooth, clavier virtuel AZERTY, navigateurs intégrés, petits bruits libres de droits, bouton Xbox ou PS",u:"nouveautes.html#manettes-1-1-0"},
 {t:"Nouvel Accueil",d:"Disponible en 1.1.0 : dernier jeu lancé depuis NEON BAR, Performance, amis, capture cliquable, OBS, manette et batterie, musique et raccourcis",u:"nouveautes.html#nouvel-accueil-1-1-0"},
 {t:"OBS complet",d:"Disponible en 1.1.0 : scènes, sources, audio en direct, stream, enregistrement, pause, replay, caméra virtuelle, profils et collections",u:"nouveautes.html#obs-complet-1-1-0"},
 {t:"Aperçus Capture améliorés",d:"Disponible en 1.1.0 : aperçus Windows et OBS responsifs, fluides et en haute qualité, sans effet de lumière",u:"nouveautes.html#apercus-capture-1-1-0"},
 {t:"Animation de lancement",d:"Disponible en 1.1.0 : animation néon avec le vrai logo, quel que soit le moyen de lancement, arrivée sur l’Accueil",u:"nouveautes.html#animation-lancement-1-1-0"},
 {t:"Fenêtre maximisée",d:"Disponible en 1.1.0 : ouverture en grand avec barre des tâches et boutons visibles, F11 et Échap, réglage Paramètres",u:"nouveautes.html#fenetre-maximisee-1-1-0"},
 {t:"Page Tuto",d:"Disponible en 1.1.0 : cartes colorées adaptées à l’écran, boutons Xbox et PS5 présentés séparément",u:"nouveautes.html#page-tuto-1-1-0"},
 {t:"Xbox Game Bar désactivable",d:"Disponible en 1.1.0 : option réversible dans Paramètres, sans droit administrateur",u:"nouveautes.html#xbox-game-bar-1-1-0"},
 {t:"Plugin Stream Deck",d:"En réflexion : piloter NEON BAR depuis un Stream Deck",u:"prochainement.html#plugin-stream-deck"},
 {t:"Version 1.2.5 disponible",d:"Logo de l’animation de lancement corrigé, le logo NEON BAR s’affiche de nouveau au centre au lieu d’un cercle vide",u:"nouveautes.html#version-1-2-5"},
 {t:"Version 1.2.4 disponible",d:"Bug vidéo Windows en correction, il ne semble pas toucher tous les PC, merci de le signaler sur Discord ou par e-mail, capture photo fonctionnelle, OBS inchangé",u:"nouveautes.html#version-1-2-4"},
 {t:"Bug vidéo Windows en cours",d:"En 1.2.5, l’enregistrement vidéo Windows est encore en correction, mais le bug ne semble pas toucher tous les PC ; si tu es touché, merci de le signaler sur Discord ou par e-mail ; capture photo OK, OBS inchangé",u:"capture.html#capture-amelioree"},
 {t:"Capture photo Windows",d:"NEON BAR 1.2.5 : les captures d’écran Windows continuent de fonctionner normalement",u:"nouveautes.html#capture-photo-1-2-4"},
 {t:"OBS inchangé",d:"NEON BAR 1.2.5 : le contrôle OBS depuis NEON BAR reste exactement le même",u:"nouveautes.html#obs-inchange-1-2-4"},
 {t:"Version 1.2.3 disponible",d:"Pochettes portrait entières sans bordure noire, Actualiser les pochettes, pochette manuelle Accueil, Capture photo corrigée, aide Epic",u:"nouveautes.html#version-1-2-3"},
 {t:"Actualiser les pochettes",d:"Correctif 1.2.3 : retélécharger les anciennes pochettes en vraie portrait, manuelles jamais écrasées, pochette manuelle synchronisée Accueil",u:"nouveautes.html#pochettes-1-2-3"},
 {t:"Capture photo corrigée",d:"Correctif 1.2.3 : plus de captures d’écran noires, modes compatible et secours automatiques",u:"nouveautes.html#capture-1-2-3"},
 {t:"Aide Epic store succès",d:"Correctif 1.2.3 : store Epic connecté, profil puis Succès, fermer Epic, revenir, succès automatiques",u:"nouveautes.html#aide-epic-1-2-3"},
 {t:"Version 1.2.2 disponible",d:"Epic direct sans EOS, vibrations PS5, menu rapide manette, pochettes portrait, Accueil sans barres noires, lancement des jeux et Capture plus compatible",u:"nouveautes.html#version-1-2-2"},
 {t:"Epic direct sans EOS",d:"Correctif 1.2.2 : associer son profil Epic en un clic, Stats profil succès XP direct, Amis directs, session gardée, sans store",u:"nouveautes.html#epic-direct-1-2-2"},
 {t:"Vibrations PS5 DualSense",d:"Correctif 1.2.2 : vibrations courtes avec arrêt propre, menu rapide et profil manette navigables",u:"nouveautes.html#vibrations-ps5-1-2-2"},
 {t:"Pochettes portrait 1.2.2",d:"Vraies pochettes portrait dans la Bibliothèque, Continuer à jouer sans barres noires sur l’Accueil",u:"nouveautes.html#pochettes-1-2-2"},
 {t:"Lancement des jeux",d:"Message immédiat au clic Jouer : certains jeux peuvent prendre du temps à se lancer, c’est normal, anti double clic",u:"nouveautes.html#lancement-jeux-1-2-2"},
 {t:"Capture plus compatible",d:"Modes compatible et secours automatiques si l’enregistrement normal ne démarre pas sur le PC",u:"nouveautes.html#capture-1-2-2"},
 {t:"Version 1.2.1 disponible",d:"Correctifs amis Steam, temps de jeu Xbox, premier chargement des succès et pochettes portrait",u:"nouveautes.html#version-1-2-1"},
 {t:"Correctifs 1.2.1",d:"Amis Steam 401, temps Xbox absurde, succès forcés avec progression, pochettes paysage recadrées en portrait, Cities Skylines II",u:"nouveautes.html#correctifs-1-2-1"},
 {t:"Amis Steam refusés",d:"Correctif 1.2.1 : clé Steam refusée ou liste d’amis privée, message précis sans afficher la clé",u:"nouveautes.html#amis-steam-1-2-1"},
 {t:"Temps de jeu Xbox",d:"Correctif 1.2.1 : valeurs absurdes rejetées, temps par jeu et total dans la bonne unité",u:"nouveautes.html#temps-xbox-1-2-1"},
 {t:"Pochettes portrait",d:"Correctif 1.2.1 : images paysage recadrées en portrait centré sans déformation, pochettes manquantes",u:"nouveautes.html#pochettes-1-2-1"},
 {t:"Profil NEON BAR",d:"Disponible en 1.2.0 : pseudo, photo, niveau, score, progression, Steam et Xbox automatiques, 53 badges avec icônes et points bonus, objectifs, historique et carte joueur",u:"profil.html"},
 {t:"Version 1.2.0 disponible",d:"Profil et 53 badges, page Manette personnalisable Xbox et PS5, Accueil enrichi, démarrage plus rapide, Stats Xbox protégées et correctifs",u:"nouveautes.html#version-1-2-0"},
 {t:"Page Manette",d:"Disponible en 1.2.0 : tout personnaliser Xbox et PS5, profils de boutons, vibrations, sticks, sons, batterie, test des boutons, Menu rapide : bouton Xbox/bouton PS",u:"manette.html"},
 {t:"Badges NEON BAR",d:"53 badges avec icônes, conditions, points bonus, objectifs du moment et historique",u:"profil.html#badges"},
 {t:"Carte joueur",d:"Carte joueur NEON BAR à télécharger et partager : niveau, score, badges, Steam et Xbox, aperçu zoomable",u:"profil.html#carte-joueur"},
 {t:"Vibrations manette",d:"Intensité des vibrations et événements : badge, niveau, ami en ligne, capture, jeu lancé",u:"manette.html#vibrations"},
 {t:"Profils manette",d:"3 profils Défaut Capture Confort, 8 actions remappables, conflits échangés tout seuls",u:"manette.html#profils"},
 {t:"Correctifs 1.2.0",d:"Pochettes sans clé SteamGridDB, noms de jeux, amis Steam, retour Epic, captures récentes, vidéo, OBS image noire, infos conservées après redémarrage",u:"nouveautes.html#correctifs-1-2-0"},
 {t:"Accueil enrichi",d:"Disponible en 1.2.0 : Profil et badges gagnés sur l’Accueil, couleurs RGB, synchronisation automatique",u:"accueil-app.html#nouvel-accueil"},
 {t:"Démarrage plus rapide",d:"Disponible en 1.2.0 : pages préparées en arrière-plan, informations déjà affichées",u:"nouveautes.html#demarrage-plus-rapide-1-2-0"},
 {t:"Stats Xbox protégées",d:"Disponible en 1.2.0 : limite OpenXBL surveillée, dernières mesures Xbox avec date et heure, succès repliés, temps de jeu Xbox",u:"nouveautes.html#stats-xbox-protegees-1-2-0"},
 {t:"Jeux Epic installés",d:"Bibliothèque : jeux Epic installés détectés, tous les jeux ajoutés automatiquement",u:"bibliotheque.html#jeux-epic"},
 {t:"Réglages manette",d:"Xbox et PS5 DualSense USB ou Bluetooth, clavier virtuel AZERTY, bouton Xbox ou PS, souris arrière et avant",u:"manette.html"},
 {t:"Animation et fenêtre maximisée",d:"Animation néon, ouverture en grand avec barre des tâches visible, F11 et Échap, réglage Paramètres",u:"parametres.html#animation-fenetre-maximisee"},
 {t:"Tuto dans NEON BAR",d:"Page Tuto en cartes colorées, boutons Xbox et PS5 présentés séparément",u:"tuto.html"},
 {t:"Performance plus fluide",d:"Page Performance optimisée, Accueil avec processeur, carte graphique, mémoire et bouton Plus",u:"performance.html#performance-fluide"},
{t:"Barre néon personnalisable",d:"Dégradé 2 à 4 couleurs dans RGB, lueur, survol illuminé, mode sombre, barre repliée",u:"rgb.html#barre-neon-personnalisable"},
{t:"Fond d’écran personnalisé",d:"Image de fond sur les pages NEON BAR, petites images avec fond flou, 1920x1080 recommandé",u:"parametres.html#fond-ecran"},
{t:"Capture réparée",d:"Enregistrement pendant le changement de page, aperçu, voyant rouge, chronomètre, VLC, galerie",u:"capture.html#capture-amelioree"},
{t:"OBS Studio contrôlé depuis NEON_BAR",d:"OBS complet : scènes, sources, audio, direct, enregistrement, replay, caméra virtuelle, profils, collections et aperçu en direct",u:"nouveautes.html#obs-complet-1-1-0"},
{t:"Réouverture après mise à jour",d:"NEON_BAR se rouvre tout seul dans sa nouvelle version après une mise à jour",u:"nouveautes.html#version-1-0-5"},
 {t:"Télécharger",d:"NEON BAR v1.2.5 pour Windows, alerte Windows",u:"telecharger.html"},
 {t:"Politique de confidentialité",d:"Aucune donnée envoyée à l'auteur, Epic, OBS, manettes, clés et sessions locales, 22 décembre 2026",u:"privacy.html"},
 {t:"Fonctionnalités",d:"Les 13 pages de NEON BAR en cartes, dont le Profil et ses badges, la page Manette, Epic, OBS complet et Tuto",u:"fonctionnalites.html"},
 {t:"Nouveautés",d:"Changements des versions 1.2.5, 1.2.4, 1.2.3, 1.2.2, 1.2.1, 1.2.0, 1.1.0, 1.0.5, 1.0.4, 1.0.3 et 1.0.2",u:"nouveautes.html"},
 {t:"Don",d:"Soutenir NEON BAR, don libre Ko-fi, gratuit",u:"don.html"},
 {t:"FAQ",d:"Questions fréquentes, aide, gratuit, données, comptes, mises à jour, bug",u:"faq.html"},
 {t:"Étiquettes des idées",d:"Tags du salon idées Discord, vote pouce",u:"discord.html#etiquettes-idees"},
 {t:"Est-ce que NEON BAR devient payant si je ne donne pas ?",d:"Don Ko-fi soutenir NEON BAR",u:"don.html#est-ce-que-neon-bar-devient-payant-si-je-ne-donne-pas"},
 {t:"À quoi sert mon don ?",d:"Don Ko-fi soutenir NEON BAR",u:"don.html#a-quoi-sert-mon-don"},
 {t:"Est-ce que je reçois quelque chose en échange ?",d:"Don Ko-fi soutenir NEON BAR",u:"don.html#est-ce-que-je-recois-quelque-chose-en-echange"},
 {t:"Comment faire un don ?",d:"Don Ko-fi soutenir NEON BAR",u:"don.html#comment-faire-un-don"},
 {t:"NEON BAR est-il gratuit ?",d:"Oui, toutes les pages sont disponibles, sans compte à créer chez l’auteur.",u:"faq.html#neon-bar-est-il-gratuit"},
 {t:"Sur quel Windows fonctionne NEON BAR ?",d:"Windows 10 et 11.",u:"faq.html#sur-quel-windows-fonctionne-neon-bar"},
 {t:"Mes données sont-elles envoyées quelque part ?",d:"Aucune donnée envoyée à l’auteur, pas de serveur de l’auteur ni de télémétrie, échanges directs avec Steam, Xbox, Epic, OBS ou musique.",u:"faq.html#mes-donnees-sont-elles-envoyees-quelque-part"},
 {t:"Quels comptes puis-je connecter ?",d:"Steam, Xbox et Epic Games. Steam et Xbox utilisent tes propres clés gratuites. Epic se connecte dans la page officielle intégrée, profil associé en un clic, session gardée.",u:"faq.html#quels-comptes-puis-je-connecter"},
 {t:"Tous mes jeux sont-ils ajoutés automatiquement ?",d:"Oui, dans la Bibliothèque, tous tes jeux sont détectés et ajoutés automatiquement, avec leurs jaquettes.",u:"faq.html#tous-mes-jeux-sont-ils-ajoutes-automatiquement"},
 {t:"Comment se font les mises à jour ?",d:"NEON BAR vérifie au démarrage et depuis les Paramètres, puis installe la nouvelle version en gardant tes réglages. Si tu es en 1.0.0 ou 1.0.1, installe la dernière version une fois par-dessus.",u:"faq.html#comment-se-font-les-mises-a-jour"},
 {t:"Windows affiche une alerte à l’installation, c’est normal ?",d:"Oui, NEON BAR n’est pas encore signé, c’est normal pour un petit programme indépendant. Clique Informations complémentaires puis Exécuter quand même.",u:"faq.html#windows-affiche-une-alerte-a-linstallation-cest-normal"},
 {t:"Comment signaler un bug ?",d:"Sur le Discord, salon report-bug, ou par mail à neonbar.contact@gmail.com, avec ta version de NEON BAR et ce qui s’est passé.",u:"faq.html#comment-signaler-un-bug"},
 {t:"Comment proposer une idée ?",d:"Sur le Discord, salon idées, avec un tag par page et les votes.",u:"faq.html#comment-proposer-une-idee"},
 {t:"Comment trouver mon SteamID64 ?",d:"Dans Stats Gaming, le bouton Trouver mon SteamID64 t’explique et t’ouvre ton profil Steam et steamid.io.",u:"faq.html#comment-trouver-mon-steamid64"},
 {t:"Pourquoi mes statistiques Xbox passent par OpenXBL ?",d:"Parce que NEON BAR utilise OpenXBL, un service tiers, pour lire tes statistiques Xbox avec ta clé.",u:"faq.html#pourquoi-mes-statistiques-xbox-passent-par-openxbl"},
 {t:"La page Performance affiche de vraies valeurs ?",d:"Oui, processeur total, RAM, réseau et carte NVIDIA sont lus directement sur ton PC. La valeur du GPU Intel est une estimation depuis les compteurs Windows.",u:"faq.html#la-page-performance-affiche-de-vraies-valeurs"},
 {t:"Mes sessions Steam, Xbox, Epic ou musique restent-elles connectées ?",d:"Oui, elles sont gardées localement sur ton PC, comme dans un navigateur.",u:"faq.html#mes-sessions-steam-xbox-epic-ou-musique-restent-elles-connectees"},
 {t:"Où sont gardées mes clés API ?",d:"Clés Steam, Xbox et SteamGridDB et mot de passe OBS dans le coffre d’identifiants Windows.",u:"faq.html#ou-sont-gardees-mes-cles-api"},
 {t:"Comment supprimer mes données NEON BAR ?",d:"Déconnecte tes comptes, désinstalle NEON BAR, supprime AppData et retire les entrées du Gestionnaire d’identifiants Windows.",u:"faq.html#comment-supprimer-mes-donnees-neon-bar"},
 {t:"Le Stream Deck est-il prévu ?",d:"C’est en réflexion, idée proposée par la communauté sur le Discord.",u:"faq.html#le-stream-deck-est-il-prevu"},
 {t:"Comment fonctionne Epic Games dans NEON BAR ?",d:"Page officielle Epic intégrée, profil associé en un clic, session locale gardée, jeux installés, profil succès et XP direct, amis directs, sans EOS ni store.",u:"faq.html#comment-fonctionne-epic-games-dans-neon-bar"},
 {t:"Quelles manettes sont compatibles ?",d:"Manettes Xbox et PS5 DualSense en USB ou Bluetooth, clavier virtuel AZERTY, captures et navigateurs intégrés.",u:"faq.html#quelles-manettes-sont-compatibles"},
 {t:"Le bouton Xbox ou PS peut-il rouvrir NEON BAR ?",d:"Oui depuis l’arrière-plan, avec animation. Xbox Game Bar désactivable de façon réversible dans les Paramètres.",u:"faq.html#le-bouton-xbox-ou-ps-peut-il-rouvrir-neon-bar"},
 {t:"Que peut contrôler NEON BAR dans OBS Studio ?",d:"Scènes, sources, audio, direct, enregistrement, pause, replay, caméra virtuelle, profils, collections et aperçu OBS.",u:"faq.html#que-peut-controler-neon-bar-dans-obs-studio"},
 {t:"Que montre le nouvel Accueil ?",d:"Dernier jeu lancé depuis NEON BAR, Performance, amis, capture, OBS, manette, musique, mise à jour et raccourcis.",u:"faq.html#que-montre-le-nouvel-accueil"},
 {t:"Pourquoi NEON BAR s’ouvre-t-il en grand ?",d:"Fenêtre maximisée avec barre des tâches et boutons visibles, F11 ou Échap, désactivable dans les Paramètres.",u:"faq.html#pourquoi-neon-bar-souvre-t-il-en-grand"},
 {t:"Puis-je soutenir NEON BAR ?",d:"Oui, avec un don libre sur Ko-fi, voir la page Don. NEON BAR reste gratuit.",u:"faq.html#puis-je-soutenir-neon-bar"},
 {t:"Où poser une question ?",d:"Sur le Discord, salon aide, ou par mail à neonbar.contact@gmail.com.",u:"faq.html#ou-poser-une-question"},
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
 fond.innerHTML='<div class="popup-carte" role="dialog" aria-modal="true" aria-labelledby="popup-titre"><button class="popup-fermer" aria-label="Fermer">✕</button><span class="logo-reflet popup-logo"><img src="assets/logo-neon-bar.svg" alt="Logo NEON BAR" width="64" height="64"></span><p class="eyebrow">NEON BAR 1.2.5</p><h2 id="popup-titre">Télécharger NEON BAR</h2><p>Gratuit pour Windows. Choisis ce que tu veux faire :</p><div class="popup-boutons"><a class="btn btn-telecharger popup-action" href="https://github.com/benlalegende18/benlalegende18.github.io/releases/latest/download/NEON_BAR_Setup.exe">⬇ Télécharger NEON BAR</a><a class="btn btn-violet popup-action" href="https://ko-fi.com/neonbar" target="_blank" rel="noopener noreferrer">☕ Soutenir sur Ko-fi</a><a class="btn ghost popup-action" href="https://discord.gg/52ZbPaBHjc" target="_blank" rel="noopener noreferrer">💬 Rejoindre le Discord</a></div><p class="popup-note">⚠️ Si Windows affiche une alerte à l’installation : « Informations complémentaires » puis « Exécuter quand même ». NEON BAR n’est pas encore signé, c’est normal pour un petit programme indépendant.</p></div>';
 document.body.appendChild(fond);
 const fermer=()=>{fond.hidden=true;};
 fond.querySelector('.popup-fermer').addEventListener('click',fermer);
 fond.addEventListener('click',e=>{if(e.target===fond)fermer();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!fond.hidden)fermer();});
 liens.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();fond.hidden=false;},true));
})();
