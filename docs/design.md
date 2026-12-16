# La DA du book — source de vérité

> **À lire avant toute création ou modification visuelle.**
> Ce document décrit la DA telle qu'elle est **sur les pages de référence** :
> l'accueil (`index.html`) et Solo (`solo.html`), les toutes premières pages du site,
> complétées par les règles que Romain a lui-même écrites sur la page « Ma DA » (`da.html`).
> Les écarts trouvés sur les autres pages ne font **pas** partie de la DA : ils sont listés
> dans [`problemes.md`](problemes.md) et doivent être corrigés, jamais copiés.
>
> Les valeurs existent en variables CSS dans [`/assets/da.css`](../assets/da.css).
> Une nouvelle page utilise **ces variables**, jamais une valeur tapée à la main.
>
> Toute nouveauté visuelle (couleur, police, forme, animation) doit être **proposée à
> Romain et validée avant**, puis ajoutée ici. En cas de doute : demander, ne pas improviser.

---

## 1. L'idée en une phrase

**« Une DA en papier, pas droite. »** Un monde en papier découpé aux ciseaux, peint, jamais droit.
Seule vraie inspiration : **Paper Mario Color Splash** (Wii U). D'où les coins coupés, les
étiquettes penchées, les bouts de scotch et les couleurs franches qui éclaboussent.

Chaque projet (« dossier ») a **son propre univers et sa propre couleur**, posés sur un **socle
commun** qui ne change jamais : typos, formes, ombres, mouvements, chibi, ton.

### Les 5 règles (page « Ma DA », section Le Labo)
1. **Coins coupés** — pas de coins arrondis, des coins coupés en biais.
2. **Pas droit** — tout est légèrement penché (entre -2° et +2° en général).
3. **Ombre papier** — ombres dures, décalées, **sans flou**.
4. **Un bout de scotch** — bandes de scotch semi-transparentes sur les notes et feuilles.
5. **Typo Anton** — les titres en Anton, toujours en capitales.

Et une règle que Romain ne casse jamais : **le logo est noir ou blanc. Aucune autre couleur.**

---

## 2. Couleurs

### 2.1 Les 5 couleurs de base (partout)

| Nom | Hex | Variable | Rôle |
|---|---|---|---|
| Encre | `#121214` | `--encre` | Le fond de base, le texte sur clair |
| Crème | `#F2EEE6` | `--creme` | Le papier, les bulles, les boutons clairs, le texte sur sombre |
| Orange | `#FF5A1F` | `--orange` | La signature. Pour ce qui compte (CTA, ombres des modales, curseur) |
| Bleu | `#5B8CFF` | `--bleu` | Le second accent |
| Post-it | `#FFE98A` | `--postit` | Les notes scotchées |

Blanc pur `#FFFFFF` (`--blanc`) : seulement pour le survol des liens et quelques titres très clairs.

### 2.2 Texte posé sur une couleur d'accent

On ne pose jamais du noir pur sur une couleur : on utilise une **encre teintée** de la même famille.

| Fond | Texte | Variable |
|---|---|---|
| Orange `#FF5A1F` | `#1A0800` | `--sur-orange` |
| Bleu `#5B8CFF` | `#0B1030` | `--sur-bleu` |
| Rose chibi `#FF8FCB` | `#2A0A22` | `--u-chibi-texte` |
| Jaune `#FFC21A` | `#2A1A00` | `--u-fcs-label-texte` |
| Vert Solo `#39FF14` | `#062200` | `--u-solo-texte` |
| Sable Panicore `#E0C2A0` | `#1F1813` | — |

### 2.3 Neutres (accueil)

| Hex | Variable | Usage |
|---|---|---|
| `#A9A49B` | `--gris-kicker` | Les sur-titres « // … » et le texte secondaire sur fond sombre |
| `#D8D3C9` | `--gris-texte` | Les paragraphes sur fond sombre |
| `#5E5A53` | `--gris-clair` | Le texte secondaire sur fond crème |
| `#8E8A82` | `--gris-mention` | Le © , « Clique n'importe où pour fermer. » |
| `#6E6A63` | `--gris-eteint` | Chiffre d'une case « dossier ouvert » éteinte |
| `#2A2A2E` | `--rail` | Fond de case / de barre éteinte |
| `#1C1C20` | `--carte-sombre` | Carte sombre (bande Book pro) |
| `#1F1F24` | `--fantome` | Le « ROMAIN » géant en fond du pied de page |

### 2.4 Couleurs fonctionnelles (accueil)

| Hex | Variable | Usage |
|---|---|---|
| `#E8302A` | `--rouge-erreur` | Champ invalide du formulaire, survol du bouton « FUIR ↑ » |
| `#E63946` | `--rouge-point` | Point clignotant « EN CE MOMENT », trait de marge du cahier |
| `#B6F23C` | `--vert-dispo` | Point clignotant « DISPO POUR DES PROJETS » |
| `#FFC21A` | `--jaune-chantier` | Panneau « EN CONSTRUCTION » |
| `#FFE45C` | `--surligneur` | Surlignage qui se trace au survol (bande Book scolaire) |
| `rgba(255,246,200,.85)` | `--scotch` | Bande de scotch |

> Deux rouges coexistent sur l'accueil (`#E8302A` et `#E63946`) : **validé par Romain le 2026-12-12**.
> Chacun garde **strictement** le rôle ci-dessus. Pas de troisième rouge (hors rouge d'univers YouTube).

### 2.5 Les couleurs de chaque univers

Chaque dossier a sa couleur signature, celle de sa carte sur l'accueil. Une page projet
construit sa palette **autour de cette couleur**, avec ses fonds et ses encres teintées.

| Univers | Signature | Autres couleurs de l'univers |
|---|---|---|
| **Solo — Green Boy** | vert néon `#39FF14` | fond `#020602`, texte `#CFFFC0`, encre `#062200` |
| **Solo — Risk** | noir et blanc | fond `#0C0C0C`, papier `#EDE6D6` |
| **Solo — Dark Trip** | violet nuit `#0D0828` | `#05040F`, `#7A3CFF`, `#B79BFF`, `#8E96FF`, `#DCDFFF`, `#C9CCF0`, `#05061A` |
| **Solo — page** | fond `#050505` | en-tête fixe `#050505` |
| **FC Suspect** | carte `#3A1408`, étiquette jaune `#FFC21A` | voir la page (oranges `#F7931E`, `#F26A10`, crème `#FFF1DE`, fond `#140A07`) |
| **Chaînes YouTube** | rouge `#D7263D` | fond encre `#121214` (pas de noir « à part ») |
| **Real Futbol X** | bleu nuit `#0B1A3A`, étiquette `#5B8CFF` | bleu RFX `#2B5BFF` (nommé sur « Ma DA ») ; en-tête fixe avec ombre dure bleue `0 4px 0 #2B5BFF` (validé 2026-12-12) ; police d'univers Archivo (§3) |
| **Univers chibi** | rose `#FF8FCB` | encre rose `#2A0A22` ; lueur de lampe (§6) |
| **Panicore IRL** | sable `#2A2019` | texte `#E0C2A0`, motif `#3A2D22` / `#33271E` |
| **Book scolaire** | crème `#F2EEE6` + bleu stylo `#3A63D8` | rouge marge `#E63946`. Le papier est la **crème** (l'ancien `#F3EEE2` était un écart, corrigé le 2026-12-12) |
| **Book pro** | carte `#1C1C20`, bord crème, rayures orange `#FF5A1F` | — |
| **Ma DA** | papier `#EFE6D4` | — |

Les palettes complètes des pages non-référence (FC Suspect, YouTube, RFX, Chibi, Book) sont
documentées page par page dans [`pages.md`](pages.md). Leurs quasi-doublons sont dans `problemes.md`.

---

## 3. Typographies

Chargement (accueil, à copier tel quel ; ajouter `IM+Fell+English+SC` seulement sur Solo, `Archivo:wdth,wght@100..125,700..900` seulement sur RFX) :

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Space+Mono:wght@400;700&family=Gochi+Hand&family=Pirata+One&display=swap" rel="stylesheet">
```

| Police | Variable | Rôle | Règles |
|---|---|---|---|
| **Anton** | `--f-titre` | Titres, boutons, chiffres, grosses étiquettes | Poids 400 uniquement, **toujours en capitales** |
| **Space Mono** | `--f-texte` | Texte courant, labels, sur-titres | 400 pour le texte, 700 pour les labels |
| **Gochi Hand** | `--f-note` | Notes « au feutre » : bulles du chibi, petites annotations | Phrases normales (pas en capitales, sauf cri du chibi) |
| **Pirata One** | `--f-darktrip` | Univers Dark Trip | **Réservée à Solo** (et à la carte Solo de l'accueil) |
| **IM Fell English SC** | `--f-risk` | Titre du chapitre « Risk » | **Réservée à Solo** |
| **Archivo** (large, 900) | `--f-rfx` | Titres `.wide` et étiquette de téléportation de Real Futbol X | **Réservée à RFX** : `font-stretch:125%; font-weight:900`, capitales. Police d'univers validée par Romain le 2026-12-12 |

Aucune autre police. Pas de police système visible (Arial n'apparaît que volontairement, comme
« carte toute plate » avant les règles, dans le Labo de « Ma DA »).

### Échelle (valeurs réelles)

| Élément | Police | Taille / interligne | Exemple |
|---|---|---|---|
| Titre géant du héros | Anton | 300px (accueil) / 340px (Solo) · lh .95 · ls -0.005em | « ROMAIN », « SOLO » |
| Titre de section | Anton | 140–150px · lh .88–.9 | « LES DOSSIERS », « C'EST MOI. » |
| Titre de chapitre (projet) | Anton (ou police d'univers) | 190–200px · lh .85–.9 | « GREEN BOY » |
| Titre de carte dossier | Anton | 130 / 96 / 80 / 64 / 60px · lh .9 | « SOLO », « FC SUSPECT » |
| Sous-titre de bloc | Anton | 96px / 28px | « LE REMAKE », « GREEN BOY • 2025 » |
| Étiquette de téléportation | Anton | 120px | |
| Boutons de nav | Anton | 20px (accueil) · 18px retour · 24px chapitres · 34px CTA | |
| Paragraphe d'intro | Space Mono | 16px · lh 1.65 · couleur `--gris-texte` | |
| Paragraphe sur crème | Space Mono | 17px · lh 1.7 | |
| Sur-titre « // … » | Space Mono | 13px · ls .14em · `--gris-kicker` | « // 08 PROJETS • SURVOLE POUR VOIR LA RÉACTION » |
| Étiquette | Space Mono 700 | 12px · ls .12em | « DOSSIER 01 • COVERS & DA » |
| Légende de figure | Space Mono | 12px · ls .12em · couleur de l'univers | « COVER — GREEN BOY • 2025 » |
| Micro-label | Space Mono 700 | 9–11px · ls .08–.14em | « DE TRAVAIL », « ÂGE » |
| Bulle du chibi | Gochi Hand | 18–23px · lh 1.15 | |
| Phrase feutre du pied de page | Gochi Hand | 30px · rose `#FF8FCB` | « J'avoue… toi aussi tu commences à m'intéresser. » |

---

## 4. Mise en page

- **Largeur fixe : 1440px** (`--page`), centrée. Pas de responsive (voir `problemes.md`).
- **Marges** : 48px à gauche et à droite (`--marge`). En-tête : `padding: 26px 48px`.
- **Sections** : padding vertical 80–120px. Ex. dossiers `80px 48px 120px`, « C'est moi » `110px 48px 100px`.
- **Grilles** : 12 colonnes. Écarts : 18px (dossiers), 24px (figures Solo), 32px (« C'est moi »).
- **Petits écarts** : 6, 8, 10, 12, 14, 18, 22px.
- Placement libre en `position: absolute` dans les héros (titre, chibi, bulle se chevauchent).

---

## 5. Formes

### 5.1 Coins coupés (`clip-path`)
Jamais de `border-radius` sur une carte, un bouton ou une image. On coupe 1 ou 2 coins en biais.

```css
/* carte dossier : 2 coins opposés coupés (34px) */
clip-path: polygon(0 0, calc(100% - 34px) 0, 100% 34px, 100% 100%, 34px 100%, 0 calc(100% - 34px));
/* photo du héros (40px) */
clip-path: polygon(0 0, calc(100% - 40px) 0, 100% 40px, 100% 100%, 40px 100%, 0 calc(100% - 40px));
/* un seul coin (30px) */
clip-path: polygon(0 0, calc(100% - 30px) 0, 100% 30px, 100% 100%, 0 100%);
```
Tailles de coupe utilisées : 26, 30, 34, 40px. On varie le(s) coin(s) coupé(s) d'une carte à l'autre.

### 5.2 Étiquettes et boutons en trapèze
```css
clip-path: polygon(0 0, 100% 0, 94% 100%, 0 100%);   /* étiquette (--cut-etiquette) */
clip-path: polygon(6% 0, 100% 0, 94% 100%, 0 100%);  /* bouton (--cut-bouton) */
```

### 5.3 Pas droit
- Boutons : `rotate(-2deg)`, `rotate(1.5deg)`, `rotate(-1deg)`… (on alterne le sens).
- Cartes dossiers : ±0.3° à ±0.8°. Photos et post-it : ±1.2° à ±7°.
- **Au survol, l'élément se redresse** (`rotate(0deg)`) et grossit.

### 5.4 Bords déchirés
Le haut de la section « C'est moi » :
```css
clip-path: polygon(0 40px, 8% 0, 22% 34px, 37% 6px, 55% 38px, 70% 4px, 86% 30px, 100% 8px, 100% 100%, 0 100%);
```
Solo utilise un séparateur SVG en dents de scie entre deux chapitres.

### 5.5 Rayures « chantier »
```css
background: repeating-linear-gradient(-45deg, #5B8CFF 0 26px, #121214 26px 52px);
```
Les dégradés « rayures » sont le **seul** usage normal de `linear-gradient` (plus les voiles sombres
en bas des photos pour lire le texte : `linear-gradient(0deg, rgba(5,8,5,.85), rgba(5,8,5,0))`).

### 5.6 Exceptions rondes autorisées (déjà présentes sur les pages de référence)
Points clignotants (`50%`), icône d'appli RFX (`28px`, c'est une icône d'app), maquette de
téléphone du Dark Trip (`34px` / `22px`), disque vinyle.

---

## 6. Ombres, bordures, effets

- **Ombres dures, décalées, sans flou** :
  - modales : `box-shadow: 10px 10px 0 #FF5A1F` (rose `#FF8FCB` pour la fenêtre mail) ;
  - feuilles : `box-shadow: 6px 6px 0 #FF5A1F` ou `#121214` ;
  - post-it : `box-shadow: 5px 6px 0 rgba(18,18,20,.15)` ;
  - lettres papier : `filter: drop-shadow(4px 5px 0 rgba(18,18,20,.2))` ;
  - en-tête fixe : `box-shadow: 0 6px 0 rgba(0,0,0,.25)`.
- **Bordures** : « polaroid » `border: 6px solid #F2EEE6` sur les petites photos posées ;
  `2px solid #121214` sur fond clair ; tags Solo `1.5px solid #F2EEE6`.
- **Lueurs floues** : **uniquement** comme effet de lumière d'un univers, comme sur les pages de
  référence (néon vert de Green Boy, violet du Dark Trip, diplôme doré) et sur la page Chibi
  (effet de lampe `0 0 90px 24px` + `inset`, validé le 2026-12-12). Jamais comme ombre « par
  défaut » d'une carte ou d'un bouton.
- **Textures** : trame de points papier `radial-gradient(rgba(120,90,50,.12) 1px, transparent 1.4px)`
  taille 8px ; grain SVG `feTurbulence` à 12 % d'opacité (Solo, chapitre Risk).

---

## 7. Mouvements

### 7.1 Courbes

| Nom | Valeur | Usage |
|---|---|---|
| Ressort | `cubic-bezier(.3,1.6,.5,1)` | Survols « pop » : boutons, étiquettes, chips, bulles |
| Doux | `cubic-bezier(.2,.8,.2,1)` | Cartes dossiers (.45s), logo (.4s), zoom d'image (1.2s) |
| Glissé | `cubic-bezier(.7,0,.3,1)` | Bandes de téléportation (.32s) |
| En-tête | `cubic-bezier(.3,1,.4,1)` | En-tête qui se cache / revient (.3s) |
| Remplir | `cubic-bezier(.6,0,.3,1)` | Surligneur, marge qui se trace (.5s) |

### 7.2 Survols de référence
- **Bouton** (`.btnz`, `.chap`) : `rotate(0) scale(1.12)` + `brightness(1.1)` en .2s ressort ; clic `scale(.94)`.
- **Carte dossier** (`.cube`) : `rotate(0) scale(1.045)` en .45s doux ; l'image intérieure `scale(1.06)` en 1.2s.
- **Logo de l'en-tête** : `rotate(-8deg) scale(1.1)`.
- **Média de page projet** (`.z`) : `rotate(0) scale(1.04)`.
- **Lien réseau du pied de page** : monte de 5px, penche de -4°, devient rose.

### 7.3 Animations en boucle

| Nom | Durée | Effet | Où |
|---|---|---|---|
| `bob` | 3–4s ease-in-out | flotte de 12px en oscillant | le chibi |
| `walk` | 0.7–0.9s | sautille en marchant | chibis dans le bandeau YouTube |
| `marquee` / `marqueeR` | 26s / 40s / 44s linear | défilement horizontal | bandeaux |
| `wiggle` | 2.2–3s | balancier ±3° | logo FC Suspect, chibis |
| `drift` | 10–18s | rotation lente ±4° | logos en fond |
| `float` | 4.5–5s | flotte de 14px | icônes |
| `slowzoom` | 10–12s | zoom lent 1.08→1.16 | fonds flous des cartes |
| `blink` | 1.1–1.2s | clignote | points d'état |
| `glitch` | 4s | décalage RVB rose/cyan | titre « GREEN BOY » |

### 7.4 Transitions de page
Les boutons de chapitres déclenchent la **téléportation** : 7 bandes penchées (`skewX(-12deg)`) aux
couleurs de la page balaient l'écran (décalage 0.035s par bande), une étiquette Anton 120px crème
s'affiche au centre, la page saute à la section, les bandes repartent. Durée totale : 1s.

---

## 8. Composants de référence

> Copier depuis la page indiquée. Ne jamais refaire un composant qui existe déjà.

### 8.1 En-tête d'une page projet — `solo.html` (début de `<body>`)
Logo crème 48×41 + « ROMAIN » Anton 32px à gauche · boutons de chapitres colorés au centre ·
à droite « DOSSIER 0X / 08 » (12px, ls .12em, `#A9A49B`) et le bouton retour :
```html
<a class="btnz" href="/" style="background: #F2EEE6; color: #121214; text-decoration: none; font-family: 'Anton', sans-serif; font-size: 18px; padding: 9px 24px; clip-path: polygon(6% 0, 100% 0, 94% 100%, 0 100%); transform: rotate(-2deg)">← TOUS LES DOSSIERS</a>
```
Sur fond clair, le logo passe en version encre (`logo_solid_ink.webp`) et le bouton retour en encre/crème.
L'en-tête de l'accueil est plus grand (logo 52×44, « ROMAIN » 34px) et porte la nav 01/02/03.

### 8.2 Boutons de nav (accueil)
```html
<a class="btnz" href="#dossiers" style="background: #F2EEE6; color: #121214; text-decoration: none; font-family: 'Anton', sans-serif; font-size: 20px; padding: 10px 26px; clip-path: polygon(6% 0, 100% 0, 94% 100%, 0 100%); transform: rotate(-2deg)">01 PROJETS</a>
```
Les trois boutons : crème/encre (-2°), bleu/`#0B1030` (+1.5°), orange/`#1A0800` (-1°).

### 8.3 Sur-titre + titre de section (accueil)
```html
<div style="font-size: 13px; letter-spacing: 0.14em; color: #A9A49B">// 08 PROJETS • SURVOLE POUR VOIR LA RÉACTION</div>
<h2 style="margin: 8px 0 0 0; font-family: 'Anton', sans-serif; font-weight: 400; font-size: 150px; line-height: 0.9">LES DOSSIERS</h2>
```

### 8.4 Carte de projet (dossier) — accueil, carte Solo
```html
<a href="/solo.html" class="dossier cube" data-hov="solo" data-dc-onmouseenter="{{hov.solo}}" data-dc-onmouseleave="{{hov.none}}"
   style="grid-column: span 7; height: 600px; position: relative; overflow: hidden; text-decoration: none; color: #F2EEE6;
          clip-path: polygon(0 0, calc(100% - 34px) 0, 100% 34px, 100% 100%, 34px 100%, 0 calc(100% - 34px));
          transform: rotate(-0.6deg); background: #050805">
  <img class="ph" src="/assets/solo_pdp.webp" alt="Photo de Solo" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover">
  <div aria-hidden="true" style="position: absolute; left: 0; right: 0; bottom: 0; height: 260px; background: linear-gradient(0deg, rgba(5,8,5,0.85), rgba(5,8,5,0))"></div>
  <div style="position: absolute; left: 0; bottom: 30px; display: flex; flex-direction: column; gap: 6px">
    <div style="background: #39FF14; color: #062200; padding: 6px 30px 6px 28px; font-size: 12px; font-weight: 700; letter-spacing: 0.12em; clip-path: polygon(0 0, 100% 0, 94% 100%, 0 100%); align-self: flex-start">DOSSIER 01 • COVERS & DA</div>
    <div style="font-family: 'Anton', sans-serif; font-size: 130px; line-height: 0.9; padding-left: 28px">SOLO</div>
  </div>
</a>
```
Structure fixe : fond (image ou motif) → voile → étiquette « DOSSIER 0X • CATÉGORIE » collée au bord
gauche → titre Anton. Variantes : bande pleine largeur (`band-da`, `band-sco`, `band-pro`), carte
« en construction » (panneau `.wip`, voir 8.13).

### 8.5 Bandeau défilant (accueil)
Trois bandes penchées à -2° qui débordent de 40px de chaque côté : rayures bleu/encre (34px),
bande crème avec texte Anton 34px qui défile (`marquee 26s linear`, texte doublé pour boucler),
rayures orange/encre (20px).
```html
<div style="position: absolute; left: -40px; right: -40px; top: 82px; height: 56px; transform: rotate(-2deg); background: #F2EEE6; color: #121214; overflow: hidden; display: flex; align-items: center">
  <div style="display: flex; gap: 40px; white-space: nowrap; font-family: 'Anton', sans-serif; font-size: 34px; width: max-content; animation: marquee 26s linear infinite">
    <span>SCROLL POUR OUVRIR LES DOSSIERS ✦ SOLO ✦ … ✦</span><span>(le même texte)</span>
  </div>
</div>
```
Séparateur : `✦`.

### 8.6 Le chibi et sa bulle (accueil, héros)
Bulle crème, texte Gochi Hand 22px, penchée de 2°, queue découpée dans le `clip-path` :
```html
<div style="position: absolute; width: 240px; background: #F2EEE6; color: #121214; padding: 18px 20px 46px; clip-path: polygon(0 0, 100% 0, 100% 78%, 26% 78%, 6% 100%, 14% 78%, 0 78%); transform: rotate(2deg)">
  <div style="font-family: 'Gochi Hand', cursive; font-size: 22px; line-height: 1.15">{{chibi.msg}}</div>
</div>
```
Sur une page projet (Solo, en-tête de chapitre) : chibi 100×173 en `bob 3s`, bulle 270px Gochi 19px
à la couleur pâle de l'univers, queue vers la droite :
`clip-path: polygon(0 0, 100% 0, 100% 78%, 94% 78%, 100% 100%, 84% 78%, 0 78%)`.

### 8.7 Étiquette de chapitre (Solo)
```html
<div style="align-self: flex-start; background: #39FF14; color: #062200; padding: 10px 50px 10px 22px; clip-path: polygon(0 0, 100% 0, 100% 100%, 4% 100%, 0 70%); transform: rotate(-1.5deg)">
  <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.12em">CHAPITRE 01</div>
  <div style="font-family: 'Anton', sans-serif; font-size: 28px; line-height: 1">GREEN BOY • 2025</div>
</div>
```

### 8.8 Figure + légende (Solo)
```html
<figure class="z" style="grid-column: span 4; margin: 0; transform: rotate(-1.5deg)">
  <img src="/assets/gb_old.webp" alt="…" style="width: 100%; height: 420px; object-fit: cover; display: block; clip-path: polygon(0 0, calc(100% - 30px) 0, 100% 30px, 100% 100%, 0 100%)">
  <figcaption style="margin-top: 10px; font-size: 12px; letter-spacing: 0.12em; color: #39FF14">COVER — GREEN BOY • 2025</figcaption>
</figure>
```
Légendes en capitales, format « TYPE — NOM ». Vidéos : `autoplay muted loop playsinline`.

### 8.9 Avant / après (Solo, « LE REMAKE »)
Deux images 320×320 penchées en sens opposé, étiquettes « AVANT • 2025 » (couleur pâle) et
« APRÈS • 2026 » (couleur vive) en haut à gauche, flèche Anton 70px entre les deux.

### 8.10 Tags (Solo, héros)
```html
<span style="border: 1.5px solid #F2EEE6; padding: 6px 14px; font-size: 12px; font-weight: 700; letter-spacing: 0.1em">COVERS</span>
```

### 8.11 Bloc « Dossier suivant » (fin de chaque page projet) — `solo.html`
Pleine largeur, **à la couleur du dossier suivant**, `min-height: 270px`, `padding: 0 56px` :
petit label « DOSSIER SUIVANT — 02 » (12px 700, ls .14em) + nom Anton 150px avec « → », et à droite
le chibi (120×208, `bob 2.4s`) avec une bulle blanche Gochi 20px qui fait la transition
(« C'était sombre hein ? Allez, on va jouer au foot. »).

### 8.12 Modales (accueil)
Fond `rgba(10,10,12,.65)`, fenêtre crème 520–600px **sans arrondi**, ombre dure `10px 10px 0`
orange (rose pour le mail). Barre de titre 12px 700 ls .12em (« ✉ ÉCRIS-MOI », « ⚠ ATTENTION »),
bouton ✕ qui tourne de 90° au survol. Apparition : `scale(.6)` → `scale(1)` en .35s ressort.
Titre Anton 40–44px. Boutons `.ml-btn` Anton 18px. Champs `.cf-in` : bord 2px encre, fond blanc,
Space Mono 14px ; au focus ombre `4px 4px 0 #FF5A1F` ; en erreur bord et ombre `#E8302A`.

### 8.13 Panneau « En construction » (accueil)
Losange jaune `#FFC21A` bordé d'encre qui se balance (`wipwob 2.6s`, ±6°), barrière SVG, bande
« EN CONSTRUCTION » sur rayures jaune/encre, sous-titre Gochi « page bientôt dispo… ».

### 8.14 Post-it (accueil, « EN CE MOMENT »)
Fond `#FFE98A`, penché de -1.2°, ombre `5px 6px 0 rgba(18,18,20,.15)`, bout de scotch blanc
`rgba(255,255,255,.6)` de 90×24 en haut, penché de 3°.

### 8.15 Pied de page (accueil)
660px de haut. « JE T'INTÉRESSE ? » Anton 140px (le « ? » rose qui se balance), phrase feutre
rose qui ondule avec des cœurs, boutons CONTACTER (crème) et FUIR ↑ (orange), réseaux en
Space Mono 13px, « ROMAIN » géant `#1F1F24` 360px qui dérive, logo crème 230px (lance le
mini-jeu Tape-chibi), © en 11px `#8E8A82`.

### 8.16 Contrôle de zoom de l'en-tête (toutes les pages) — validé par Romain le 2026-12-16
`ZOOM [−] 100 % [+]`, tout à droite de l'en-tête : sous « DISPO POUR DES PROJETS / 2022 — 2026 »
sur l'accueil (en position absolue, l'en-tête ne grandit pas), sous « DOSSIER 0X / 08 » sur les
pages projet. Rien de nouveau dans la DA :
- texte Space Mono 11px, ls .12em, `--gris-kicker` (`--gris-clair` sur fond crème) ; le pourcentage
  est cliquable (retour à 100 %) et passe en crème (encre sur fond crème) au survol ;
- boutons − et + : cases 18×18, bord `1.5px` crème comme les tags de Solo (§8.10), un coin coupé
  de 5px (avec son trait en biais), penchées `-2°` / `+1.5°` ; au survol elles se redressent,
  grossissent (`scale(1.12)`, ressort .2s, comme `.btnz`) et se remplissent de crème, texte encre ;
  bouton inutilisable (déjà à 100 % ou 60 %) : opacité .3 ;
- sur fond crème (Book scolaire, Ma DA) : classe `rlz-encre`, tout passe en encre comme le logo.
Le code (HTML à copier, style dans `dc.js`) est décrit dans `technique.md` §2. Caché sur téléphone/tablette.
```html
<div class="rlz" role="group" aria-label="Zoom du site"><span>ZOOM</span><button type="button" class="rlz-b rlz-moins" aria-label="Réduire la page">−</button><button type="button" class="rlz-val" title="Revenir à 100 %">100&nbsp;%</button><button type="button" class="rlz-b rlz-plus" aria-label="Agrandir la page">+</button></div>
```

---

## 9. La mascotte chibi

Le chibi, c'est **Romain dessiné** : grosse tête, cheveux bruns en frange (des traits clairs dans
les cheveux), peau beige, petite moustache, t-shirt blanc avec une étoile turquoise et blanche à
4 branches en bas à gauche, bras le long du corps, contours noirs épais, couleurs franches.
« Contours épais, couleurs franches : on me reconnaît même en tout petit. »

### 9.1 Les expressions (images seules, fond transparent, 347×600, ~25 Ko)

| Fichier | Expression |
|---|---|
| `chibi_neutre.webp` | bras croisés, bouche droite, sérieux |
| `chibi_content.webp` | yeux fermés en arcs, petit sourire, apaisé |
| `chibi_party.webp` | grand sourire ouvert, ravi |
| `chibi_rigole.webp` | rit aux larmes (gouttes bleues) |
| `chibi_kawaine.webp` | yeux fermés, joues roses, bouche « :3 » (kawaï) |
| `chibi_choque.webp` | yeux ronds écarquillés, bouche ouverte |
| `chibi_peur.webp` | yeux ronds, goutte de sueur, bouche tremblante |
| `chibi_triste.webp` | traits bleus sur le front, sourcils tombants |
| `chibi_enerve.webp` | sourcils froncés, veine rouge « colère » sur le front |
| `chibi_parle.webp` | bouche ouverte en train de parler, petit éclat jaune-orange dans les cheveux |

La page Univers chibi utilise des **planches** (`sp_<prénom>_b.webp`, `sp_<prénom>_lt.webp`) de
13 cases ; la bande compte **12 émotions** (neutre, content, heureux, triste, énervé, contrarié,
peur, débile, kawainé, rigole, party, parle). Les 7 de la bande : Romain, Maxime, Sliman, Antoine,
Florian, Haroun, Mathys.

### 9.2 Où et quand il apparaît
- **Accueil, héros** : grand (330×572), à droite, `bob 4s`, avec sa bulle. **Cliquable**.
- **Accueil, dossiers** : petit (120×208) à côté du titre et en bas de la grille, même message.
- **Il réagit** au survol de chaque dossier (appui long sur téléphone) : image + phrase propres au dossier.
- **Si on le clique** : 3 répliques de plus en plus agacées, puis il lâche l'affaire.
- **Bouton FUIR** : il arrive en courant, énervé, balaie la fausse alerte (« NON NON NON. TU RESTES. »).
- **Mini-jeu Tape-chibi** (clic sur le logo du pied de page) : des chibis surgissent 10 secondes.
- **Formulaire** : content si le message part, triste sinon.
- **Pages projets** : à côté de chaque en-tête de chapitre, et dans le bloc « Dossier suivant ».
- **404** : triste, puis énervé si on le clique.

### 9.3 Le ton de ses messages
Il **tutoie** le visiteur, parle de Romain à la 1re personne (« Moi c'est Romain ») ou le taquine,
fait de l'**autodérision**, des phrases courtes, des points de suspension « … », des apostrophes
typographiques `’`. Un emoji de temps en temps, pas plus (😎). Exemples réels :
- « Salut ! Moi c’est Romain. Fouille partout, y’a des trucs cachés. »
- « Aïe. Pourquoi tu me cliques dessus ? » → « Encore ?! J’ai un book à présenter moi. » → « Ok ok, t’as gagné. Va voir les dossiers. »
- « Les archives de l’école. Sois indulgent. »
- « Ici c’est costard-cravate… ou un truc comme ça je crois. »
- « Tu croyais aller où comme ça ? Tu n’iras pas loin. »
- « Ce dossier existe pas… ou alors je l’ai pas encore rangé. »
- « C'était sombre hein ? Allez, on va jouer au foot. »

---

## 10. Le ton des textes

- **Tutoiement partout**, sans exception. C'est une partie de la DA.
- Français parlé, direct, drôle et décalé, mais qui **montre le travail** (durées, logiciels, chiffres réels).
- Titres et étiquettes en capitales ; séparateurs « • », « — », « ✦ », « // ».
- Romain parle à la 1re personne (« Je monte des vidéos, je fais des covers, je dessine des trucs… »).
- **Exception unique : le Book pro** sera un peu plus professionnel que le reste, mais **garde le
  tutoiement et le chibi**.

Exemples réels du site :
- « Je monte des vidéos, je fais des covers, je dessine des trucs et je crée des mondes en 3D. Ici, chaque projet a son propre univers et sa propre DA. »
- « JE T'INTÉRESSE ? » / « J'avoue… toi aussi tu commences à m'intéresser. »
- « © ROMAIN — TOUS LES PROJETS ET LA DA SONT 100 % DE MOI. »
- « La page que tu cherches n'existe pas… ou pas encore. Elle est peut-être toujours sur ma timeline, en plein montage. »
- « APRÈS GREEN BOY, LE VERT C'EST FINI. » / « On abandonne totalement le vert. Direction le dark. »
- Formulaire : « UN PROJET ? UNE IDÉE ? », « Raconte-moi tout. », « Je te réponds vite, promis. »

---

## 11. Interdits

Ce qui casse la DA. Si une demande y mène, **le signaler et demander** avant de faire.

- ❌ Une couleur hors palette (socle + univers documentés ici). Pas de « presque pareil »
  (`#F3EEE2` au lieu de `#F2EEE6`, `#5B86FF` au lieu de `#5B8CFF`…).
- ❌ Une police non prévue, ou Anton en minuscules / en gras.
- ❌ Des coins arrondis sur cartes, boutons, images, modales (`border-radius`).
- ❌ Des ombres floues génériques (`0 4px 12px rgba(0,0,0,.2)`), des dégradés décoratifs
  « startup », du glassmorphism, des flous d'arrière-plan.
- ❌ Des éléments parfaitement droits et alignés partout : il faut du « pas droit ».
- ❌ Le logo dans une autre couleur que noir (encre) ou blanc (crème).
- ❌ Le vouvoiement, le ton corporate (« Nous accompagnons nos clients… »), le jargon creux.
- ❌ Un composant refait à la main alors qu'il existe (bouton, étiquette, bulle, modale, en-tête).
- ❌ Des valeurs écrites à la main dans une nouvelle page au lieu des variables de `da.css`.
- ❌ Des icônes génériques (bibliothèques d'icônes) : on utilise des caractères (✦ ✕ → ↑ ✉ ⚠) ou des dessins maison.
- ❌ Une page sans le chibi.
- ❌ Copier un écart listé dans `problemes.md` en pensant que c'est la DA.

---

## 12. Pages de référence

| Pour… | Copie la structure de |
|---|---|
| Une **nouvelle page projet** | `solo.html` : en-tête à chapitres, héros (titre géant + texte + tags + boutons de chapitres + grande photo), chapitres (étiquette + titre + chibi/bulle + grille de figures), bloc « Dossier suivant », téléportation |
| Un **composant commun** (bouton, étiquette, carte, bandeau, bulle, modale, pied de page) | `index.html` |
| Les **règles** de la DA expliquées par Romain | `da.html` (Ma DA) — et `docs/references/` pour les captures |

Avant de toucher au visuel : regarder les captures de [`docs/references/`](references/).

---

*Dernière mise à jour : 2026-12-12 — création du document (extraction de index.html, solo.html, da.html).*
*2026-12-12 — décisions de Romain : Archivo = police d'univers RFX, ombre bleue de l'en-tête RFX, lueur de lampe Chibi, deux rouges de l'accueil gardés ; papier scolaire = crème ; fond YouTube = encre ; bleu Book scolaire = `#3A63D8`.*
*2026-12-16 — contrôle de zoom de l'en-tête (§8.16), validé par Romain.*
