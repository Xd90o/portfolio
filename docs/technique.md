# Comment le site marche (technique)

> À lire avant de toucher au JavaScript, aux fenêtres (modales), au formulaire, à la mise à l'échelle
> ou à la mise en ligne. Les pièges connus sont en §9 ; les soucis ouverts dans `problemes.md`.

## 1. Vue d'ensemble
- **Site statique**, sans outil de build, sans framework, sans dépendance npm. On édite les `.html` directement.
- 9 pages HTML à la racine (liste dans `pages.md`), un dossier `assets/` (images, vidéos, `dc.js`, `da.css`).
- Chaque page contient **tout** : un gros `<style>` (+ beaucoup de `style=""` en ligne), le HTML, et un `<script>` qui définit la logique de la page.
- Polices : Google Fonts (lien dans le `<head>` de chaque page).
- `assets/da.css` : la DA centralisée (variables `:root` + composants communs). **Pas encore chargée** par les anciennes pages ; **obligatoire** pour toute nouvelle page. Voir `design.md` et ROADMAP idée 2.

## 2. Le moteur `assets/dc.js`
Petit moteur maison (157 lignes) qui remplit les « trous » du HTML.
- Dans le HTML : du texte `{{nom}}` et des attributs `data-dc-onclick`, `data-dc-ref`, `data-dc-src`, `data-dc-class`, `data-dc-style`.
- Dans la page : `window.__DC = class extends DCLogic { … renderVals() { return { nom: … } } }`. `renderVals()` renvoie les valeurs ; `this.setState({...})` redessine (au prochain micro-tick).
- Fin du `<body>` : `<script src="/assets/dc.js?v=rlz20261216b"></script>` puis `<script>window.__dcBoot();</script>`.
- Bonus de `dc.js` :
  - les vidéos `autoplay loop` hors de l'écran sont mises en pause (IntersectionObserver, marge 200px) ;
  - `window.__rlFitW()` donne la largeur à utiliser pour le zoom : largeur de la fenêtre × zoom choisi par le visiteur (sur téléphone/tablette : toujours 100 %, comportement d'origine). L'ancienne détection du dézoom du navigateur est retirée (2026-12-16) : Ctrl − / molette passent maintenant par notre zoom (voir plus bas).
  - **Contrôle de zoom** « ZOOM − 100 % + » (classe `.rlz`, voir `design.md` §8.16) : `dc.js` branche les boutons au démarrage, ajoute leur style (balise `<style id="rlz-css">`, car les pages ne chargent pas encore `da.css`) et cache le contrôle sur écran tactile (classe `rl-touch` sur `<html>`). Paliers `1 / .9 / .8 / .7 / .6`, gardés dans `localStorage['rl_zoom']` (absent = 100 %). Un changement envoie un événement `resize` : l'`initZoom()` de chaque page se recalcule.
  - **Ctrl + molette** et **Ctrl − / Ctrl + / Ctrl 0** (aussi Cmd sur Mac) sont interceptés par `dc.js` : le zoom du navigateur est bloqué et notre zoom bouge d'un cran à la place (Ctrl 0 = 100 %). Molette : un cran toutes les 0,2 s au plus (sinon le pincement du pavé tactile irait de 100 à 60 % d'un coup). Pas au-dessus de 100 %. Le menu Zoom du navigateur, lui, ne peut pas être intercepté. Rien sur téléphone/tablette.
- **Version `?v=rlz20261216b`** : à changer **à la main dans les 9 pages** si on modifie `dc.js` (sinon les navigateurs gardent l'ancienne version en cache).

## 3. Compteur de dossiers ouverts (`rl_seen`)
- Chaque page projet a, dans son `<head>`, une ligne qui ajoute son numéro dans `localStorage['rl_seen']` (tableau JSON). Exemple Solo :
  `<script>try{var k='rl_seen',v=JSON.parse(localStorage.getItem(k)||'[]');if(!Array.isArray(v))v=[];if(v.indexOf(1)<0){v.push(1);localStorage.setItem(k,JSON.stringify(v))}}catch(e){}</script>`
- Numéros : Solo 1, FC Suspect 2, YouTube 3, RFX 4, Chibi 5, (Panicore 6), Book scolaire 7, (Book pro 8). Ma DA et 404 : rien.
- L'accueil lit ce tableau (`initSeen`, table `K = { solo:1, fcs:2, yt:3, rfx:4, chibi:5, book:7 }`) → « DOSSIERS OUVERTS — n/8 », cases `d1`…`d8`, cases `sb-wip` pour 6 et 8.

## 4. Anatomie d'une page (code recopié partout)
- `<meta name="viewport" content="width=1440">` + `initZoom()` : la page est dessinée en **1440px** puis `document.documentElement.style.zoom = largeur / 1440`.
- `initHeader()` : en-tête fixe qui se cache en descendant et revient en remontant (classes `.hd-fixed`, `.hd-show`, `.hd-instant`).
- `teleport()` : transition entre pages (7 bandes `.tp-ov` + étiquette `.tp-lbl`).
- Curseur SVG personnalisé, boutons `.btnz` / `.chap`, logo `.logo-hd`, `.z`.
- 2ᵉ bloc `<style>` commun : `html{-webkit-text-size-adjust:100%}`, `x-dc{display:contents}`, `#haut{margin:auto}`, `.hd.hd-fixed{left:50%;margin-left:-720px}`.
- Tout ça existe aussi dans `da.css` : à terme on le supprime des pages (ROADMAP idée 2).

## 5. Fenêtres et interactions
- **Accueil** :
  - réactions du chibi au survol (`data-hov` + `reactions()`), appui long sur téléphone (`initTouch`) ;
  - clic sur le chibi (`pokes()`, 3 messages) ;
  - bouton FUIR (fausse fenêtre qui éclate en morceaux, `shatter()`) ;
  - mini-jeu Tape-chibi (`tcPlay`, 10 s) ;
  - compteurs animés (`initCounters`), logo en parallaxe (`initPlx`).
- **Fenêtre mail** (`.ml-ov`) : copier l'adresse ou ouvrir l'appli mail.
- **Formulaire de contact** (`.cf-ov`) : voir §6.
- **Visionneuses d'images** (`.lb`) : Book scolaire, Real Futbol X.
- **Lecteur YouTube** (youtube.html) : iframe `youtube-nocookie` ; sur iPhone/Safari, ouvre directement YouTube.
- **À ne jamais casser** : réactions du chibi, compteur de dossiers, formulaire, bouton FUIR, Tape-chibi, logo noir ou blanc seulement.

## 6. Formulaire de contact (Web3Forms)
- `fetch('https://api.web3forms.com/submit', { method: 'POST', … access_key: '…' })` dans `index.html` (~ligne 1007).
- La clé est **publique par nature** (Web3Forms est fait pour ça). Elle ne sert qu'à envoyer vers la boîte de Romain.
- En cas d'échec, le formulaire affiche l'adresse `contact@roomaaaain.fr` à la place.
- Pour tester sans spammer Romain : ne pas envoyer de vrai message, vérifier seulement l'affichage et les erreurs.

## 7. Mise en ligne
- **GitHub Pages** sert la branche `main` du dépôt `xd90o/portfolio` telle quelle (`.nojekyll` présent, `CNAME` = `roomaaaain.fr`). Pas de build.
- **Tout le dépôt est en ligne**, y compris `CLAUDE.md`, `docs/` et `.claude/` (choix A de Romain) → **ne jamais rien écrire de privé dans ces fichiers**. Option B (publier seulement le site) : ROADMAP idée 4.
- C'est Claude qui fait les changements et les commits ; **le push ne se fait qu'avec l'accord explicite de Romain** (commande `/publier`). Exception : les idées validées par `/idee` (fichier `docs/ROADMAP.md` seul) sont poussées directement sur `main`.
- Messages de commit en français, style de l'historique : `Page : ce qui a changé` (ex. « Solo : visualizer et affiche Out now de 3 Cans a Day »).
- Après un push sur `main`, GitHub Pages met en général 1–2 minutes à se mettre à jour.

## 8. Ajouter un dossier (checklist)
1. Créer la page en partant de `solo.html` (structure) + `<link rel="stylesheet" href="/assets/da.css">`.
2. Dans son `<head>` : la ligne `rl_seen` avec son numéro (§3).
3. En-tête : « DOSSIER 0X / 08 » (si le total change, le changer sur **toutes** les pages, 404 comprise).
4. Accueil :
   - la carte du dossier (`href`, retirer `.wip`) ;
   - la réaction du chibi (`data-hov` + texte dans `reactions()`) ;
   - le numéro dans `K` de `initSeen` ;
   - la case `d0X` (retirer `sb-wip`) ;
   - le texte « n/8 ».
5. Chaîne « Dossier suivant » : la page d'avant pointe vers la nouvelle, la nouvelle vers la suivante.
6. Remplacer tous les liens `/404.html` qui annonçaient ce dossier (voir `pages.md`).
7. Mettre à jour `pages.md`, `assets.md`, ROADMAP, puis `/verifier` et `/da-check`.

## 9. Pièges connus
- **Mobile** : sujet sensible, plusieurs allers-retours dans l'historique (zoom CSS ↔ viewport 1440). Toujours tester sur un vrai téléphone. Aujourd'hui la page est juste rétrécie (MOB-01).
- **Sans JS**, les `{{…}}` s'affichent tels quels : toujours vérifier qu'il n'en reste aucun de visible après chargement.
- **Positions absolues et hauteurs fixes** : ajouter un bloc peut faire chevaucher la suite. Revérifier la hauteur de la section.
- **FC Suspect** : vidéos très lourdes (cv2 = 17 Mo) et préchargement de toutes les images des carrousels.
- **Polices** : le lien Google Fonts diffère selon les pages ; une police utilisée doit être dans le lien de **cette** page.
- **Cache** : changer `?v=` de `dc.js` après modif (§2).
- **Nom de classe `.zm`** : déjà pris par les images agrandissables de Book scolaire et RFX (avec un `::after` « ⤢ AGRANDIR » qui couvre tout). Le contrôle de zoom s'appelle donc `.rlz`. Vérifier qu'un nouveau nom de classe n'existe pas déjà dans les pages.
- **Caractères** : les textes utilisent l'apostrophe typographique `’` et les espaces fines ; garder le même style.

## 10. Outils de vérification (dans l'environnement de Claude)
- Serveur local : `python3 -m http.server 8765` à la racine, puis ouvrir `http://localhost:8765/`.
- **Playwright + Chromium** (déjà installés) : captures d'écran, erreurs JS, `{{` restants, liens.
  - Ordi : fenêtre 1440×900.
  - Téléphone : appareil « iPhone 13 ».
- **ImageMagick** (`convert`, `identify`, `montage`) : conversion WebP, redimensionnement, planches contact pour voir les images.
- **ffmpeg / ffprobe** : poids, durée et compression des vidéos, image d'attente (`_poster`).
- Pas de Python PIL : utiliser ImageMagick.
