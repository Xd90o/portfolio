---
description: Comparer une page (ou tout le site) à design.md et lister tous les écarts de DA - rapport seulement, aucune correction
---

Page à contrôler (vide = tout le site) : $ARGUMENTS

**Ne corrige rien.** Tu fais un rapport ; la correction viendra après l'accord de Romain.

1. Lis `docs/design.md` en entier, `assets/da.css`, et `docs/problemes.md` (pour ne pas recompter un écart déjà listé).
2. Compare la ou les pages à la référence (accueil + Solo) et cherche :
   - **Couleurs** hors palette, ou « presque pareilles » qu'une couleur de la palette (compare les codes hex).
   - **Polices** qui ne sont pas dans `design.md` §3, ou mal utilisées (titre pas en Anton majuscules…).
   - **Valeurs écrites en dur** au lieu des variables de `da.css`, pour les pages qui la chargent.
   - **Composants refaits** au lieu d'être réutilisés : en-tête, boutons, bulle du chibi, « Dossier suivant », cartes, téléportation, curseur. Compare tailles, ombres, survols et easings avec `design.md` §8.
   - **Formes** : coins arrondis hors exceptions, éléments parfaitement droits là où la DA veut « pas droit », ombres floues hors lumières d'univers.
   - **Animations** : easings ou durées hors `design.md` §7.
   - **Ton** : vouvoiement, ton trop corporate (sauf Book pro), chibi qui ne parle pas comme ailleurs.
   - Éléments de la liste « Interdits » (`design.md` §11).
3. Si utile, fais des captures (Playwright, 1440px) et compare-les visuellement avec `docs/references/` et l'accueil/Solo.
4. Rapport, en langage simple, classé par gravité. Pour chaque écart :
   - la page et l'endroit (ligne ou section) ;
   - ce qui est fait ;
   - ce que dit la DA ;
   - la correction proposée.
5. Ajoute les **nouveaux** écarts dans `docs/problemes.md` (section A), avec un nouvel ID, la gravité et l'état ⬜. C'est le seul fichier que tu modifies.
6. Demande à Romain ce qu'il veut corriger (→ `/modifier`).
