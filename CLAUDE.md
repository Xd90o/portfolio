# Portfolio de Romain — roomaaaain.fr

Book / portfolio de Romain (monteur, designer, 3D). Public visé : **les écoles d'abord**, et des clients.
Site **statique** : pages HTML à la racine + `assets/` (images, vidéos, `dc.js`, `da.css`). Pas de framework, pas de build.
Hébergé sur **GitHub Pages** depuis la branche `main` du dépôt `xd90o/portfolio`, domaine `roomaaaain.fr` (`CNAME`).

**La DA est ce qu'il y a de plus important : elle ne doit jamais dériver.**
Référence absolue : l'**accueil** (`index.html`) et **Solo** (`solo.html`), puis **Ma DA** (`da.html`).

## Règles
1. **En début de session** : lire ce fichier, puis **seulement** les docs utiles à la tâche.
2. **Avant de créer ou modifier une page** : lire `docs/design.md`, regarder une page de référence et les captures de `docs/references/`.
3. **Ne jamais changer la DA de ma propre initiative.** Tout écart ou nouveauté visuelle : proposer → validation de Romain → noter dans `design.md`. En cas de doute sur un choix visuel : **demander**, ne pas improviser.
4. Nouvelles pages : utiliser **uniquement** les variables et composants de `assets/da.css`. Les écarts listés dans `docs/problemes.md` ne doivent **jamais** entrer dans la DA.
5. **Tutoiement partout** (fait partie de la DA). Seule exception : le Book pro, un peu plus pro, mais qui garde tutoiement et chibi.
6. Toute nouvelle page → `docs/pages.md`. Toute nouvelle image → `docs/assets.md` (description précise : Romain ne voit pas les images d'ici). Tout souci trouvé → `docs/problemes.md`.
7. **À la fin de chaque tâche**, sans qu'on me le demande : mettre à jour les docs concernées et `docs/ROADMAP.md`.
8. Pas de framework ni de dépendance sans demander.
9. C'est Claude qui modifie et commit. **Jamais de push sans l'accord explicite de Romain** (`/publier`). **Seule exception (voulue par Romain le 2026-12-16)** : une idée validée avec `/idee` est écrite dans `docs/ROADMAP.md`, commitée **seule** (ce fichier uniquement) et poussée directement sur `main`, pour que toutes les sessions la voient. En début de tâche, lire `docs/ROADMAP.md` depuis `main` à jour (`git fetch origin main`).
10. Pas sûr d'un fait ? **Demander** au lieu d'inventer.
11. **Tout le dépôt est public en ligne** (docs comprises) : ne jamais écrire d'info privée dans ces fichiers.
12. Ce fichier reste **court**. Une fois par mois, proposer un ménage des docs (resserrer, retirer l'obsolète). Dernière revue : **2026-12**.

## Docs (`docs/`)
| Fichier | Contenu | Quand le lire |
|---|---|---|
| `design.md` | La DA : couleurs, typos, formes, ombres, animations, composants avec code, chibi, ton, interdits | **Avant tout travail visuel ou texte** |
| `pages.md` | Chaque page (et celles en construction → 404) : rôle, sections, liens, état | Avant de créer/modifier une page ou un lien |
| `assets.md` | Registre de toutes les images et vidéos (description, usage, poids) | Avant d'ajouter, remplacer ou chercher une image |
| `technique.md` | `dc.js`, compteur `rl_seen`, modales, formulaire, mise en ligne, ajouter un dossier, pièges | Avant de toucher au JS, au formulaire, au mobile ou au déploiement |
| `problemes.md` | **Tous** les soucis connus (DA, mobile, contenu, technique, SEO), avec gravité et état | Avant une correction ; après `/verifier` ou `/da-check` |
| `ROADMAP.md` | Idées validées / En cours / Fait | En début de tâche ; mise à jour en fin de tâche |
| `references/` | Captures d'écran de référence | Avant tout travail visuel |

`assets/da.css` = la DA en variables CSS (`:root`) + composants communs.

## Commandes (`.claude/commands/`)
| Commande | Rôle |
|---|---|
| `/idee <idée>` | Discuter d'une idée sans rien modifier ; une fois validée, l'écrire dans la ROADMAP |
| `/trouver-idees [thème]` | Proposer des idées classées de la plus simple à la plus ambitieuse, sans rien modifier |
| `/nouvelle-page <nom ou idée>` | Créer une page projet : plan → validation → code → docs → vérifs |
| `/modifier <changement>` | Annoncer, appliquer un changement, mettre à jour les docs, vérifier la DA |
| `/produire <fichier ou besoin>` | Préparer/optimiser une image ou vidéo (WebP, taille, nom) et l'inscrire dans `assets.md` |
| `/da-check [page]` | Comparer une page (ou tout le site) à `design.md` ; rapport seulement |
| `/verifier` | Vérification complète du site (liens, images, 404, meta, mobile, poids, `{{…}}`) ; rapport seulement |
| `/publier` | Montrer ce qui a changé, demander confirmation, puis commit + push |
