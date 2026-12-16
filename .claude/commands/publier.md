---
description: Montrer ce qui a changé, demander confirmation, puis commit et push (mise en ligne)
---

Précision éventuelle : $ARGUMENTS

**Jamais de push sans le « oui » explicite de Romain dans ce message-ci.**

1. Lance `git status` et `git diff --stat`. Regarde aussi les commits pas encore poussés (`git log origin/<branche>..HEAD --oneline`).
2. Montre à Romain un **résumé en langage simple** :
   - pages touchées et ce qui change visuellement ;
   - nouvelles images ;
   - docs mises à jour ;
   - toute chose qui ne devrait pas partir en ligne (fichier lourd, test, info privée…).
   Rappel : **tout le dépôt est public** sur roomaaaain.fr.
3. Vérifie rapidement : aucune erreur JS, aucun `{{…}}` visible sur les pages touchées. Les docs (`pages.md`, `assets.md`, ROADMAP, `problemes.md`) sont-elles à jour ?
4. Demande : « Je mets en ligne ? » et **attends la réponse**.
5. Si oui :
   - commit ce qui reste, en français, au style de l'historique : `Page : ce qui a changé` ;
   - push.
   - Le site en ligne vient de la branche **`main`** : le « oui » de Romain vaut accord pour pousser **directement sur `main`**, même si la session impose une autre branche de travail (pousser aussi sur celle-ci si besoin). Pas de pull request, pas de deuxième question (choix de Romain, 2026-12-16).
   - En cas d'erreur réseau, réessaie quelques fois.
6. Confirme ce qui a été publié. Rappelle que GitHub Pages met 1–2 minutes à se mettre à jour.
