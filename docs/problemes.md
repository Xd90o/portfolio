# Les soucis du site

> Tous les problèmes connus, au même endroit. **Rien n'est corrigé sans l'accord de Romain.**
> Les commandes `/verifier` et `/da-check` ajoutent ici ce qu'elles trouvent.
> Quand un souci est corrigé : passer son état à ✅, ajouter la date, et noter la ligne dans le
> **Journal** en bas. On ne supprime pas une ligne (sauf ménage mensuel validé par Romain).

**Gravité** : 🔴 à corriger en priorité · 🟠 à corriger · 🟡 à surveiller / à décider · ⚪ volontaire (pas un bug)
**État** : ⬜ ouvert · 🔧 en cours · ✅ corrigé · 💬 décision à prendre avec Romain

**Priorité annoncée par Romain** : la **première mise à jour corrige TOUS les écarts de DA**
(section A), le plus tôt possible. Référence : l'accueil et Solo (voir `design.md`).

---

## A. Écarts de DA (priorité n°1)

### A1. Polices

| ID | Page | Souci | Gravité | État |
|---|---|---|---|---|
| DA-01 | real-futbol-x | Police **Archivo** (12 usages : titres `.wide`, étiquette de téléportation en 96px) alors qu'elle n'existe pas dans la DA. À remplacer par Anton, sauf si Romain décide d'en faire une police d'univers RFX. | ⚪ | ✅ 2026-12-12 — gardée : police d'univers RFX (Romain) |
| DA-02 | da.html | La page « Ma DA » annonce 4 typos ; elle oublie **IM Fell English SC** (titre « Risk » de Solo). À ajouter sur la page Ma DA (Solo est une page de référence, la police est légitime). | 🟠 | ⬜ |
| DA-03 | toutes sauf index/solo/da | Le lien Google Fonts change d'une page à l'autre (Pirata One absente, Archivo en plus…). À unifier quand les pages passeront sur `da.css`. | 🟡 | ⬜ |

### A2. Couleurs « presque pareilles » (quasi-doublons de la palette)

| ID | Page | Couleur trouvée | Devrait être | Gravité | État |
|---|---|---|---|---|---|
| DA-10 | book-scolaire (17×), da (3×) | `#F3EEE2` « papier scolaire » | `#F2EEE6` crème — ou garder comme couleur d'univers nommée ? | 🟠 | ✅ 2026-12-12 |
| DA-11 | book-scolaire | `#ECE6D8` | `#EDE6D6` / `#F2EEE6` | 🟠 | ⬜ |
| DA-12 | real-futbol-x (16×) | `#5B86FF` | `#5B8CFF` bleu | 🔴 | ✅ 2026-12-12 |
| DA-13 | youtube (18×) | `#0E0E10` fond de page | `#121214` encre ? (ou noir d'univers assumé) | 🟠 | ✅ 2026-12-12 |
| DA-14 | youtube (10×) | `#1B1B1F` | `#1C1C20` | 🟠 | ✅ 2026-12-12 |
| DA-15 | youtube (4×), chibi | `#141210`, `#121212`, `#101014`, `#16161A`, `#14140C` | `#121214` encre | 🟠 | ⬜ |
| DA-16 | chibi | `#FF8FC8` | `#FF8FCB` rose chibi | 🔴 | ✅ 2026-12-12 |
| DA-17 | youtube, chibi | `#7FA6FF` | `#7BA3FF` (bleu clair de l'accueil) | 🟠 | ✅ 2026-12-12 |
| DA-18 | chibi | `#D8CFC9`, `#E2DCD0`, `#E8D9C4`, `#EADFD3`, `#F3F7F7` | `#D8D3C9` / `#F2EEE6` | 🟠 | ⬜ |
| DA-19 | book-scolaire, youtube | gris `#55555C` | `#5E5A53` (gris sur clair) | 🟠 | ⬜ |
| DA-20 | da, book-scolaire | `#D9D2C2`, `#C9C3B8`, `#8A8478`, `#3A3632` | neutres de l'accueil | 🟠 | ⬜ |
| DA-21 | chibi | `#9C958A`, `#C9A9BD` | neutres de l'accueil / rose | 🟠 | ⬜ |
| DA-22 | chibi | `#FFD23F`, `#FFD66B` (jaunes) | `#FFC21A` / `#FFE98A` / `#FFD34D` | 🟠 | ⬜ |
| DA-23 | youtube | `#EE5A2A`, `#F2C230` (1× chacun) | `#FF5A1F` orange / `#FFC21A` jaune | 🟠 | ⬜ |
| DA-24 | fc-suspect, youtube, chibi | 3 rouges différents : `#D7261E` (FCS 20×), `#D7263D` (YouTube), `#E8302A`, `#E63946`, `#B5122A`… | Décider **un** rouge d'alerte + le rouge d'univers YouTube | 🟠 | 💬 |
| DA-25 | index ↔ book-scolaire | Bleu « stylo » : `#3A63D8` sur la carte de l'accueil, `#2445A8` dans la page | Un seul bleu pour l'univers Book scolaire | 🟠 | ✅ 2026-12-12 — bleu de l'accueil `#3A63D8` partout |
| DA-26 | index (référence) | Deux rouges sur l'accueil (`#E8302A` erreur, `#E63946` point/marge) et deux gris très proches (`#2A2A2E` / `#2A2A30`) | À trancher : garder 2 rôles ou unifier | ⚪ | ✅ 2026-12-12 — deux rôles gardés (Romain) |

> Les palettes d'univers (oranges FC Suspect, violets YouTube, bleus RFX…) ne sont **pas** des
> erreurs : seuls les quasi-doublons ci-dessus le sont. Liste détaillée générée le 2026-12-12.

### A3. Composants qui ont dérivé

| ID | Page | Souci | Gravité | État |
|---|---|---|---|---|
| DA-30 | youtube, real-futbol-x, chibi, book-scolaire, da, 404 | **Curseur** : point de clic à `2 2` au lieu de `3 3` (accueil et Solo). | 🟠 | ✅ 2026-12-12 |
| DA-31 | book-scolaire, da | Survol des boutons `.btnz`/`.chap` **sans** le `filter: brightness(1.1)` (et sans transition du filtre sur da). | 🟠 | ✅ 2026-12-12 |
| DA-32 | real-futbol-x | Étiquette de **téléportation** en Archivo 96px fond bleu au lieu d'Anton 120px. | ⚪ | ✅ 2026-12-12 — gardée : Archivo = police d'univers RFX |
| DA-33 | real-futbol-x | En-tête fixe avec une ombre bleue `0 4px 0 #2B5BFF` au lieu de `0 6px 0 rgba(0,0,0,.25)`. | ⚪ | ✅ 2026-12-12 — gardée : touche d'univers RFX |
| DA-34 | book-scolaire | Bulle du chibi avec **bordure 3px** et fond blanc (ailleurs : pas de bordure). | 🟠 | ⬜ |
| DA-35 | youtube, real-futbol-x, chibi, book-scolaire, 404 | Bulle `.bubble` en 21px (accueil : 22px) ; fonds différents (`#FFFFFF` sur RFX/book). | 🟡 | ⬜ |
| DA-36 | book-scolaire, da | Bloc « Dossier suivant » : hauteur 260/240px et marge gauche 130px (Solo : 270px, 56px). | 🟡 | ⬜ |
| DA-37 | da | `border-radius` (14px, 4px, 999px) sur les interrupteurs du Labo et la carte « plate » : **volontaire** pour la démo « avant les règles » — à confirmer. | ⚪ | 💬 |
| DA-38 | solo, chibi, real-futbol-x, fc-suspect | Coins arrondis (`border-radius` 8–24px) hors des exceptions de `design.md` (§5.6) : à passer en revue un par un. | 🟠 | ⬜ |
| DA-39 | chibi | Lueur floue `0 0 90px 24px` + `inset` (effet lampe) : à valider comme effet de lumière d'univers. | ⚪ | ✅ 2026-12-12 — gardée : lumière d'univers Chibi |
| DA-40 | toutes | Les composants communs (curseur, boutons, en-tête, téléportation, zoom) sont **copiés-collés** dans chaque page : toute dérive future vient de là. Solution : migration vers `assets/da.css` (voir ROADMAP). | 🟠 | ⬜ |

### A4. Textes et ton

| ID | Page | Souci | Gravité | État |
|---|---|---|---|---|
| DA-50 | index | Carte Chibi : « 13 ÉMOTIONS » alors qu'il y en a **12** (confirmé par Romain). | 🔴 | ✅ 2026-12-12 |
| DA-51 | fc-suspect | « Real Futboll X » / « REAL FUTBOLL X » (10×) alors que partout ailleurs c'est « Real Futbol X ». Faute ou vrai nom de l'édition 2026 ? | 🟡 | ✅ 2026-12-12 — faute, corrigée en « Futbol » |
| DA-52 | 404 | En-tête « DOSSIER ?? / 08 » : à garder (blague) — à confirmer. | ⚪ | 💬 |

---

## B. Affichage mobile

| ID | Page | Souci | Gravité | État |
|---|---|---|---|---|
| MOB-01 | toutes | Aucune version mobile : `viewport width=1440`, la page desktop est juste **rétrécie**. Sur iPhone, le texte courant fait ~4–5 px de haut (testé le 2026-12-12). | 🔴 | ⬜ (ROADMAP) |
| MOB-02 | toutes | Beaucoup d'effets n'existent qu'au **survol** (réactions du chibi, cartes qui se redressent, « survole pour éclairer » sur Solo…) : invisibles au doigt. Seul l'accueil gère l'appui long. | 🟠 | ⬜ |
| MOB-03 | toutes | Mises en page en `position: absolute` et hauteurs fixes (`min-height: 5650px`…) : rendent une vraie version mobile longue à faire. | 🟡 | ⬜ |
| MOB-04 | historique | Plusieurs allers-retours dans l'historique git sur le zoom mobile (« mise à l'échelle par le téléphone » puis « retour au comportement d'origine ») : sujet sensible, tester sur vrai téléphone avant de toucher. | 🟡 | — |

---

## C. Contenus

| ID | Page | Souci | Gravité | État |
|---|---|---|---|---|
| TXT-01 | index | Carte « EN CE MOMENT » : « SORTIE LE 27.11 » (3 Cans a Day) — date passée. | 🟡 | ⬜ (Romain s'en charge) |
| TXT-02 | solo | « 3 Cans a Day… sort le 27 novembre » — date passée. | 🟡 | ⬜ (Romain s'en charge) |
| TXT-03 | index | « 17 ANS », « 2022 — 2026 », Panicore « JANV. / FÉV. » écrits en dur : à revoir à chaque changement. | 🟡 | ⬜ (Romain s'en charge) |
| TXT-04 | solo | « Dark Trip 2 — 2027 ?? » : à mettre à jour quand ça sort. | 🟡 | ⬜ |

---

## D. Liens et pages

| ID | Page | Souci | Gravité | État |
|---|---|---|---|---|
| LNK-01 | index, youtube, chibi | Panicore IRL pointe vers `/404.html` (carte de l'accueil, bouton « OUVRIR LE DOSSIER PANICORE IRL » de YouTube, « Dossier suivant » de Chibi). | ⚪ | page en construction |
| LNK-02 | index, book-scolaire | Book pro pointe vers `/404.html` (carte de l'accueil, « Dossier suivant » du Book scolaire). | ⚪ | page en construction |
| LNK-03 | — | Aucun autre lien cassé, aucune image manquante, aucune image inutilisée (vérifié le 2026-12-12). | — | ✅ |

---

## E. Technique et performances

| ID | Page | Souci | Gravité | État |
|---|---|---|---|---|
| TEC-01 | fc-suspect | Vidéos lourdes : `cv2.mp4` 17 Mo (4 min 19), `cv0` 9,7 Mo, `cv1` 8,7 Mo, `cv5` 7 Mo, `v_fragon_full` 6,5 Mo. | 🟠 | ⬜ |
| TEC-02 | fc-suspect | Au premier affichage, le script **précharge toutes les images** des carrousels (`vc*`) d'un coup. | 🟠 | ⬜ |
| TEC-03 | toutes | Sans JavaScript (ou si `dc.js` plante), les `{{…}}` s'afficheraient tels quels et les images du chibi seraient vides. | 🟡 | ⬜ |
| TEC-04 | toutes | Version de `dc.js` (`?v=…`, aujourd’hui `rlz20261216b`) à changer **à la main sur 9 pages** à chaque modif de `dc.js`. | 🟡 | ⬜ |
| TEC-05 | toutes | Code JS dupliqué dans chaque page (`initHeader`, `teleport`, `initZoom`, `componentWillUnmount`). | 🟡 | ⬜ |
| TEC-06 | index | Ajouter un dossier demande de modifier ~6 endroits de l'accueil + « DOSSIER 0X / 08 » sur toutes les pages (voir `technique.md` §8). | 🟡 | ⬜ |
| TEC-07 | index | Clé Web3Forms visible dans le code (normal pour ce service) : vérifier dans le compte Web3Forms que les envois sont **limités au domaine roomaaaain.fr**. | 🟡 | 💬 |
| TEC-08 | toutes | Aucune prise en compte de `prefers-reduced-motion` (beaucoup d'animations en boucle). | 🟡 | ⬜ |

---

## F. Référencement et partage

| ID | Page | Souci | Gravité | État |
|---|---|---|---|---|
| SEO-01 | toutes | Pas d'`og:image` : aucun aperçu image quand on partage un lien (Insta, Discord, WhatsApp…). | 🟠 | ⬜ |
| SEO-02 | da, 404 | Pas de `<h1>` (titre principal) sur ces pages. | 🟡 | ⬜ |
| SEO-03 | — | Pas de `robots.txt` ni de `sitemap.xml`. | 🟡 | ⬜ |
| SEO-04 | toutes | Favicon en WebP seulement, pas d'icône Apple (`apple-touch-icon`). | 🟡 | ⬜ |
| SEO-05 | — | Les docs (`CLAUDE.md`, `docs/`, `.claude/`) sont publiques sur roomaaaain.fr (choix A de Romain). Option B dans la ROADMAP. | ⚪ | — |

---

## Journal des corrections

| Date | ID | Ce qui a été fait |
|---|---|---|
| 2026-12-12 | — | Création de la liste (audit complet du site). |
| 2026-12-12 | DA-50 | Accueil : carte Chibi « 13 ÉMOTIONS » → « 12 ÉMOTIONS ». |
| 2026-12-12 | DA-30 | Curseur : point de clic `3 3` sur youtube, real-futbol-x, chibi, book-scolaire, da, 404 (même dessin qu'avant). |
| 2026-12-12 | DA-31 | Boutons : `brightness(1.1)` au survol ajouté sur book-scolaire et da (+ transition du filtre sur da). |
| 2026-12-12 | DA-12 | Real Futbol X : `#5B86FF` → `#5B8CFF` (15×). |
| 2026-12-12 | DA-14 | YouTube : `#1B1B1F` → `#1C1C20` (4×). |
| 2026-12-12 | DA-16 | Chibi : `#FF8FC8` → `#FF8FCB`. |
| 2026-12-12 | DA-01, DA-32, DA-33, DA-39, DA-26 | Décisions de Romain : Archivo = police d'univers RFX, ombre bleue de l'en-tête RFX et lueur de lampe Chibi gardées, deux rouges de l'accueil gardés. Ajoutés dans `design.md` / `da.css`. |
| 2026-12-12 | DA-10 | Book scolaire et Ma DA : `#F3EEE2` → crème `#F2EEE6` (17×). La pastille « PAPIER SCOLAIRE » de Ma DA affiche donc maintenant `#F2EEE6`. |
| 2026-12-12 | DA-13 | YouTube : fond `#0E0E10` → encre `#121214` (17×). |
| 2026-12-12 | DA-25 | Book scolaire et Ma DA : bleu `#2445A8` → `#3A63D8` (celui de l'accueil). |
| 2026-12-12 | DA-51 | FC Suspect : « Real Futboll X » → « Real Futbol X » (9×). |
| 2026-12-12 | DA-17 | YouTube et Chibi : `#7FA6FF` → `#7BA3FF`. |
