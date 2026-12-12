---
description: Modifier quelque chose sur le site - annoncer, appliquer, mettre à jour les docs, vérifier la DA
---

Changement demandé : $ARGUMENTS

1. Lis `CLAUDE.md` et la doc concernée :
   - visuel ou texte → `docs/design.md` + captures de `docs/references/` ;
   - page ou lien → `docs/pages.md` ;
   - image → `docs/assets.md` ;
   - JS, formulaire, mobile → `docs/technique.md` ;
   - correction d'un souci → `docs/problemes.md`.
   Si le changement est dans la ROADMAP, relis son résumé.
2. **Annonce** les changements précis avant de les faire : fichiers, endroits, avant → après.
   - Si ça touche la DA (nouvelle couleur, nouvelle forme, nouvel effet…), **demande la validation d'abord**.
   - Si quelque chose n'est pas clair, demande.
3. Applique les changements :
   - en réutilisant les composants et les valeurs de `design.md` / `da.css`, pas de valeurs inventées ;
   - au tutoiement et dans le ton du site.
4. Mets à jour les docs :
   - `pages.md`, `assets.md`, `technique.md` si besoin ;
   - `problemes.md` : souci corrigé → ✅ + date + ligne dans le Journal ;
   - `docs/ROADMAP.md` : « En cours » ou « Fait ».
5. Vérifie (serveur local + Playwright) : aucune erreur JS, aucun `{{…}}` visible, rien de cassé autour. Pour un changement visuel, fais une capture avant/après.
6. Lance le contrôle de DA (comme `/da-check`) sur la page touchée et montre le rapport.
7. Commit en local. **Pas de push** : propose `/publier`.
