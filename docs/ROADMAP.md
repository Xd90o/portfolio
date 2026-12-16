# ROADMAP

> Ce qui est prévu, ce qui avance, ce qui est fini. Mis à jour à la fin de chaque tâche.
> Une idée arrive ici via `/idee` (une fois validée par Romain), puis se lance avec
> `/nouvelle-page` ou `/modifier`. Une fois finie, elle passe dans « Fait » avec la date.

---

## Idées validées

### 1. Grande correction de la DA (PREMIÈRE mise à jour)
- **But** : supprimer **tous** les écarts de DA listés dans `docs/problemes.md` section A, le plus tôt possible.
- **Référence** : l'accueil et Solo (`design.md`). Les autres pages restent très bien : on corrige les écarts, on ne refait pas les pages.
- **Méthode** : une page à la fois, capture avant/après dans `docs/references/`, `/da-check` sur la page, puis passage des lignes à ✅ dans `problemes.md`.
- **Décisions prises le 2026-12-12** (voir Journal de `problemes.md`). Restent à trancher : les rouges de FC Suspect / YouTube / Chibi (DA-24), les arrondis du Labo de Ma DA (DA-37), « DOSSIER ?? / 08 » de la 404 (DA-52).

### 2. Brancher les anciennes pages sur `assets/da.css`
- **But** : que les composants communs (curseur, boutons, en-tête, téléportation, couleurs) viennent d'**un seul** fichier, pour que la DA ne puisse plus dériver.
- **Méthode** : page par page (commencer par une petite page : 404, puis da, puis les dossiers ; accueil et Solo en dernier). Ajouter `<link rel="stylesheet" href="/assets/da.css">`, supprimer le CSS commun recopié, remplacer les couleurs écrites en dur par les variables. Captures avant/après : **aucune différence visible** ne doit apparaître (sauf écarts corrigés volontairement).
- Peut se faire en même temps que l'idée 1.

### 3. Version mobile
- **But** : que le site soit lisible au téléphone (aujourd'hui texte de ~4–5 px, voir `problemes.md` MOB-01 à MOB-04).
- **Gros chantier** : les pages sont construites en largeur fixe 1440px avec beaucoup de positions absolues.
- **À décider ensemble** : version mobile complète, ou version « simplifiée » (même DA, une colonne) ; remplacement des effets au survol par des appuis.
- **Attention** : l'historique git montre plusieurs essais/retours en arrière sur le zoom mobile → tester sur un vrai téléphone.

### 4. Publier seulement le site, pas les docs (option B)
- **Pourquoi** : aujourd'hui (choix A), `CLAUDE.md`, `docs/` et `.claude/` sont dans le dépôt et donc **lisibles en ligne** sur roomaaaain.fr (ex. roomaaaain.fr/docs/design.md). Rien de privé n'y est écrit, mais c'est plus propre de ne pas les publier.
- **Comment** :
  1. Créer `.github/workflows/deploy.yml` : une action GitHub qui, à chaque push sur `main`, copie seulement les pages HTML, `assets/`, `CNAME`, `.nojekyll` et `404.html` dans un dossier, puis le publie avec `actions/upload-pages-artifact` + `actions/deploy-pages`.
  2. Dans GitHub : **Settings → Pages → Source → « GitHub Actions »** (c'est Romain qui clique, Claude ne peut pas le faire d'ici).
  3. Vérifier que roomaaaain.fr marche toujours (domaine, 404, images) et que roomaaaain.fr/docs/design.md renvoie la 404.
- Romain veut le faire **plus tard**.

### 5. Petites améliorations techniques (quand on aura le temps)
- Image de partage `og:image` sur chaque page (SEO-01).
- `robots.txt` + `sitemap.xml` (SEO-03), `<h1>` sur da et 404 (SEO-02).
- Alléger les grosses vidéos de FC Suspect et le préchargement des carrousels (TEC-01, TEC-02).
- Respecter « réduire les animations » du téléphone/ordi (TEC-08).

---

## En cours

### Grande correction de la DA (idée validée n°1) — commencée le 2026-12-12
- **Lot 1 fait** (sans décision nécessaire) : DA-12, DA-14, DA-16, DA-17, DA-30, DA-31, DA-50.
- **Lot 2 fait** (décisions de Romain du 2026-12-12) : DA-01, DA-10, DA-13, DA-25, DA-26, DA-32, DA-33, DA-39, DA-51.
- **Prochain lot** : les quasi-doublons restants (DA-11, DA-15, DA-18 à DA-23), la bulle du Book scolaire (DA-34), les coins arrondis (DA-38), puis DA-24 (rouges de FC Suspect) et DA-37 / DA-52 (à confirmer).

### Panicore IRL — dossier 06 (en construction)
- Dernier projet de Romain, « le plus travaillé » d'après le chibi. Sortie annoncée « JANV. / FÉV. » sur l'accueil.
- Aujourd'hui : carte sur l'accueil (fond `#2A2019`, texte `#E0C2A0`, panneau « EN CONSTRUCTION ») → `/404.html`. Aussi lié depuis YouTube (« OUVRIR LE DOSSIER PANICORE IRL → ») et le « Dossier suivant » de Chibi.
- Assets déjà là : `panicore_logo.png`, miniatures YouTube Panicore.
- **À définir avec Romain** (via `/idee`) : contenu, sections, images. Puis `/nouvelle-page`.
- Quand la page existe : remplacer les 3 liens vers `/404.html`, ajouter `6` dans `rl_seen` (voir `technique.md` §8).

### Book pro — dossier 08 (en construction)
- Bande sombre (`#1C1C20`) sur l'accueil avec le panneau « EN CONSTRUCTION » → `/404.html`. Aussi lié par le « Dossier suivant » du Book scolaire.
- Ton : **un peu plus professionnel** que le reste — c'est la **seule** exception — mais on garde le **tutoiement** et le **chibi** (« Ici c'est costard-cravate… ou un truc comme ça je crois. »).
- **À définir avec Romain** (via `/idee`) : contenu, sections. Puis `/nouvelle-page`.
- Quand la page existe : remplacer les 2 liens vers `/404.html`, ajouter `8` dans `rl_seen`.

---

## Fait

- **2026-12-12** — Système de mémoire : `CLAUDE.md`, `docs/` (design, pages, assets, technique, problemes, ROADMAP, references), `assets/da.css` (DA centralisée, pas encore branchée sur les pages), 8 commandes dans `.claude/commands/`. Audit complet du site → `docs/problemes.md`.
- **2026-12-16** — Contrôle de zoom « ZOOM − 100 % + » dans l'en-tête des 9 pages (idée validée n°6). Paliers 100/90/80/70/60 %, clic sur le pourcentage = retour à 100 %, choix gardé dans `localStorage['rl_zoom']` pour tout le site, caché sur téléphone/tablette. Accueil : sous « DISPO POUR DES PROJETS / 2022 — 2026 » ; pages projet : sous « DOSSIER 0X / 08 » ; version encre sur Book scolaire et Ma DA. Hauteur des en-têtes inchangée. La détection du Ctrl − (`__rlFitW`) est retirée. Testé en 1280, 1440 et 1920 px + iPhone 13 (caché). **À voir avec Romain** : son avis sur le rendu (sur son Brave/Windows) ; sur Book scolaire et Ma DA, les côtés de la page réduite sont crème/papier (fond de la page) et pas noirs.
- **2026-12-16** — Ctrl + molette et Ctrl − / Ctrl + / Ctrl 0 font la même chose que les boutons du contrôle de zoom (zoom du navigateur bloqué, un cran à la fois, 100 % au maximum). Demandé par Romain.
