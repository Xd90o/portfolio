---
description: Créer une nouvelle page projet (dossier) en respectant la DA - plan, validation, code, docs, vérifications
---

Page à créer : $ARGUMENTS

## 1. Comprendre
- Lis `CLAUDE.md`, puis `docs/ROADMAP.md`, `docs/pages.md`, `docs/assets.md`, `docs/technique.md` (§8 « Ajouter un dossier »).
- Si on te donne seulement un nom, cherche l'idée dans la ROADMAP et les autres docs. **Si tu ne la trouves pas, dis-le** et demande, n'invente pas le contenu.
- Lis l'idée en entier (fonctionnalités, décisions, questions ouvertes).

## 2. S'imprégner de la DA
- Lis `docs/design.md` en entier.
- Regarde `solo.html` (référence des pages projet) et `index.html` (composants).
- Regarde les captures de `docs/references/`.
- La page utilisera `<link rel="stylesheet" href="/assets/da.css">` et **uniquement** ses variables et composants.

## 3. Proposer un plan (sans coder)
Présente à Romain :
- la structure : en-tête, héros, chapitres/sections, « Dossier suivant » ;
- le contenu de chaque section ;
- les couleurs d'univers (déjà dans `da.css`, ou **nouvelle couleur à valider**) ;
- les assets nécessaires (ceux qui existent déjà, ceux qui manquent) ;
- le numéro de dossier et l'effet sur le compteur `rl_seen` ;
- les liens : carte de l'accueil, réaction du chibi, « Dossier suivant » d'avant et d'après, liens `/404.html` à remplacer ;
- tes questions.

**Attends la validation avant d'écrire du code.** Toute nouveauté visuelle doit être validée explicitement.

## 4. Coder
- Pars de la structure de `solo.html`.
- Textes au **tutoiement** (sauf Book pro : un peu plus pro, mais tutoiement et chibi gardés). Garde le ton de `design.md` §10.
- Suis la checklist de `docs/technique.md` §8.

## 5. Fin (obligatoire)
- Ajoute la page dans `docs/pages.md` et mets à jour les pages qui la lient.
- Ajoute chaque nouvelle image dans `docs/assets.md`, avec une description précise.
- Passe l'idée dans « Fait » de `docs/ROADMAP.md`, avec la date.
- Si une nouveauté visuelle a été validée : ajoute-la dans `docs/design.md` (et `da.css` si besoin).
- Vérifie que les liens marchent, sans `{{…}}` visible ni erreur JS : serveur local + Playwright, voir `technique.md` §10.
- Lance le contrôle de DA (comme `/da-check` sur la nouvelle page) et montre le rapport.
- Commit en local. **Pas de push** : propose `/publier`.
