---
description: Vérification complète du site (liens, images, 404, meta, mobile, poids, {{…}}) - rapport seulement, aucune correction
---

Périmètre (vide = tout le site) : $ARGUMENTS

**Ne corrige rien avant validation.** Tu fais un rapport.

1. Lis `CLAUDE.md`, `docs/pages.md`, `docs/technique.md` (§9, §10) et `docs/problemes.md`.
2. Lance un serveur local (`python3 -m http.server 8765`) et vérifie avec Playwright + Chromium, puis arrête le serveur à la fin :
   - **Liens internes** cassés, ancres `#…` qui n'existent pas.
   - **Pages qui pointent vers la 404** : comparer avec la liste attendue de `pages.md` (Panicore, Book pro). Toute autre est un souci.
   - **Images et vidéos manquantes** (404 réseau) et fichiers de `assets/` jamais utilisés.
   - **`{{…}}` visibles** après chargement, et **erreurs JS** dans la console.
   - **Balises meta** : `<title>`, `description`, `og:*`, favicon, `lang`, un `<h1>` par page.
   - **Mobile** : capture en iPhone 13 ; texte lisible ? débordements ? (voir MOB-01).
   - **Poids** : images > 300 Ko, vidéos > 3 Mo, poids total de chaque page.
   - **Contenus datés** : dates passées. Les signaler en notant « Romain s'en charge ».
3. Rapport en langage simple, classé par gravité, avec page et endroit.
4. Ajoute les **nouveaux** soucis dans `docs/problemes.md` (bonne section, nouvel ID, gravité, état ⬜). Pour les soucis déjà listés et désormais réglés, propose de les passer à ✅. C'est le seul fichier que tu modifies.
5. Demande à Romain quoi corriger (→ `/modifier`).
