# Les pages du site

> Une entrée par page, **y compris celles qui n'existent pas encore** (elles pointent vers la 404).
> Toute nouvelle page est ajoutée ici (obligatoire). Mettre à jour quand une page change.
> « Lié depuis » = les pages qui ont un lien vers celle-ci.

**Chaîne « Dossier suivant »** :
Solo (01) → FC Suspect (02) → YouTube (03) → Real Futbol X (04) → Chibi (05) → Panicore IRL (06, *404*)
Book scolaire (07) → Book pro (08, *404*) · Ma DA (00) → accueil

**Compteur « DOSSIERS OUVERTS — n/8 »** (localStorage `rl_seen`, voir `technique.md` §3) :
1 Solo · 2 FC Suspect · 3 YouTube · 4 RFX · 5 Chibi · 6 Panicore *(pas encore)* · 7 Book scolaire · 8 Book pro *(pas encore)*. Ma DA = dossier 00, non compté.

**Contrôle de zoom** « ZOOM − 100 % + » : dans l’en-tête des **9 pages** (sous « DOSSIER 0X / 08 » sur les pages projet), choix gardé pour tout le site (`technique.md` §2, `design.md` §8.16).

---

## Accueil — `index.html` ⭐ page de référence
- **Rôle** : le book. Présente Romain et ouvre tous les dossiers.
- **Titre** : « Romain — Book / Portfolio »
- **Sections** :
  - en-tête (logo, ROMAIN, nav 01 PROJETS / 02 C'EST MOI / 03 CONTACT, « DISPO POUR DES PROJETS », contrôle « ZOOM − 100 % + » dessous)
  - héros : ROMAIN géant, « MONTEUR · DESIGNER · 3D », compteur de dossiers ouverts, chibi qui parle
  - bande défilante
  - `#dossiers` : les cartes de tous les dossiers (DA, Solo, FC Suspect, YouTube, RFX, Chibi, Panicore, Book scolaire, Book pro)
  - `#moi` : photo mosaïque, 4 stats, post-it « EN CE MOMENT », fiche, diplômes, logiciels
  - `#contact` : pied de page, boutons mail et formulaire
- **Interactions** : réactions du chibi au survol des cartes (appui long au téléphone), chibi qu'on clique (3 messages), bouton « FUIR » qui explose, mini-jeu Tape-chibi, compteurs animés, logo en parallaxe, fenêtre mail, formulaire de contact (Web3Forms).
- **Palette** : base (encre, crème, orange, bleu, post-it) + couleur de chaque univers sur sa carte.
- **Liens sortants** : toutes les pages + `/404.html` (Panicore, Book pro).
- **État** : en ligne. Soucis : DA-26, DA-50, TXT-01, TXT-03.

## Solo — `solo.html` ⭐ page de référence (pages projet) — dossier 01
- **Rôle** : covers et identité visuelle pour l'artiste Solo.
- **Sections** : héros SOLO + photo · `#ch1` Green Boy (vert néon, glitch) · transition « Après Green Boy, le vert c'est fini » · `#ch2` Risk (noir et blanc, IM Fell English SC, grain) · `#ch3` Dark Trip (violet, Pirata One : Lucy avant/après, Trust Nbdy, making-of, promo, 3 Cans a Day) · Dossier suivant.
- **Palette** : fond `#050505` ; univers vert `#39FF14`, crème `#EDE6D6`, violet `#0D0828` / `#B79BFF`.
- **Lié depuis** : accueil. **Suivant** : FC Suspect.
- **État** : en ligne. Soucis : TXT-02, TXT-04.

## FC Suspect — `fc-suspect.html` — dossier 02
- **Rôle** : club Roblox de Romain : identité, réseaux, motion design, 3D.
- **Sections** : `#identite` (le logo) · rig humanisé · `#affiches` · `#vieclub` (carrousels Instagram) · `#en3d` · `#scup` (Suspect Cup) · `#videos`.
- **Palette** : bruns/oranges `#3A1408`, `#140A07`, `#F7931E`, texte `#FFF1DE`, rouge `#D7261E`, jaune `#FFC21A`.
- **Lié depuis** : accueil, Solo (suivant). **Suivant** : YouTube (le bloc utilise une image au lieu d'une bulle).
- **État** : en ligne. Soucis : DA-24, DA-38, DA-51, TEC-01, TEC-02. Page la plus lourde (vidéos).

## Chaînes YouTube — `youtube.html` — dossier 03
- **Rôle** : chaînes montées par Romain : miniatures, montage, habillage.
- **Sections** : `#xd` Roomaaain · `#sl` Sliman · `#inde` vidéos indé. Lecteur YouTube intégré (sur iPhone, ouvre l'app).
- **Palette** : rouge `#D7263D`, fond encre `#121214`, crème.
- **Liens** : bouton « OUVRIR LE DOSSIER PANICORE IRL → » vers `/404.html`.
- **Lié depuis** : accueil, FC Suspect (suivant). **Suivant** : Real Futbol X.
- **État** : en ligne. Soucis : DA-13, DA-14, DA-15, DA-17, DA-23, DA-35.

## Real Futbol X — `real-futbol-x.html` — dossier 04
- **Rôle** : jeu Roblox (serveur 100k+) où Romain était producteur : modèles 3D, GUI, kits.
- **Sections** : `#rig` · `#vest` (vestiaire) · `#kits` (maillots) · `#stade`.
- **Palette** : bleus `#0B1A3A`, `#2B5BFF`, `#08090D`, blanc. Police d'univers **Archivo** (validée).
- **Lié depuis** : accueil, YouTube (suivant). **Suivant** : Chibi.
- **État** : en ligne. Soucis : voir `problemes.md`.

## Mon univers chibi — `chibi.html` — dossier 05
- **Rôle** : la bande de chibis dessinée par Romain.
- **Sections** : `#da` · `#bande` (les 7 persos) · `#studio` (les 12 émotions) · `#tenues` · `#bonus` · `#origines`.
- **Palette** : rose `#FF8FCB`, crème, `#FFF6DA`, `#2A2227`.
- **Lié depuis** : accueil, RFX (suivant). **Suivant** : Panicore IRL → `/404.html`.
- **État** : en ligne. Soucis : DA-16, DA-18, DA-21, DA-22, DA-39.

## Panicore IRL — *pas encore de fichier* — dossier 06
- **État** : 🚧 en construction → `/404.html`. Voir ROADMAP « En cours ».
- **Lié depuis** : accueil (carte), YouTube (bouton), Chibi (suivant).

## Book scolaire — `book-scolaire.html` — dossier 07
- **Rôle** : projets scolaires (Bac Pro CVPM) de 2024 à 2026.
- **Sections** : `#ctx` (le lycée) · projets par année `#y2024`, `#y2025`, `#y2026`. Visionneuse d'images (lightbox).
- **Palette** : crème `#F2EEE6`, blanc, encre, bleu stylo `#3A63D8`.
- **Lié depuis** : accueil. **Suivant** : Book pro → `/404.html`.
- **État** : en ligne. Soucis : DA-10, DA-11, DA-19, DA-25, DA-31, DA-34, DA-36.

## Book pro — *pas encore de fichier* — dossier 08
- **État** : 🚧 en construction → `/404.html`. Ton un peu plus pro (seule exception), tutoiement et chibi gardés. Voir ROADMAP.
- **Lié depuis** : accueil (bande), Book scolaire (suivant).

## Ma DA — `da.html` ⭐ référence des règles — dossier 00
- **Rôle** : les coulisses de la DA (papier découpé, couleurs franches, rien de droit).
- **Sections** : `#histoire` · `#process` · `#labo` (interrupteurs pour voir chaque règle ; Arial volontaire) · `#palette` · `#logo`.
- **Lié depuis** : accueil (bande DA). **Suivant** : accueil. Pas de suivi `rl_seen`.
- **État** : en ligne. Soucis : DA-02, DA-31, DA-36, DA-37, SEO-02.

## Page introuvable — `404.html`
- **Rôle** : page d'erreur de GitHub Pages, et page d'attente des dossiers pas encore faits. « Ce dossier n'existe pas (encore). »
- **En-tête** : « DOSSIER ?? / 08 ».
- **État** : en ligne. Soucis : DA-52, SEO-02.
