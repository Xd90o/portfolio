---
description: Discuter d'une idée pour le site sans rien modifier, puis l'écrire dans la ROADMAP une fois validée
---

Idée de Romain : $ARGUMENTS

**Ne modifie aucun fichier du site pendant la discussion.**

1. Lis `CLAUDE.md`, puis les docs utiles : `docs/ROADMAP.md` (l'idée existe-t-elle déjà ?), `docs/design.md` si c'est visuel, `docs/pages.md` si ça touche une page, `docs/technique.md` si c'est technique, `docs/problemes.md` si ça touche un souci connu.
2. Donne un avis **honnête**, en tutoyant Romain, en langage simple :
   - **Faisabilité** : facile / moyen / gros chantier, et pourquoi.
   - **Approche** : comment tu t'y prendrais, en quelques étapes.
   - **Impacts** : pages, assets, compteur de dossiers, liens, mobile, DA.
   - **Problèmes possibles** et risques pour la DA.
   - **Alternatives plus simples** s'il y en a.
   - **Tes propres idées** pour l'améliorer (en restant dans la DA de `design.md`).
   - **Tes questions** : tout ce qui n'est pas clair (ne rien inventer).
3. Discute jusqu'à ce que Romain valide clairement.
4. Une fois validée, et seulement à ce moment-là : écris l'idée dans `docs/ROADMAP.md`, section **« Idées validées »**, sous un titre clair, avec un résumé détaillé :
   - fonctionnalités ;
   - choix techniques ;
   - décisions prises ;
   - questions encore ouvertes.
5. **Publie l'idée sur `main` tout de suite** (autorisation permanente de Romain, voir règle 9 de `CLAUDE.md`), pour que toutes les sessions la voient :
   - ne commite **que** `docs/ROADMAP.md` (message : `ROADMAP : idée validée, <titre>`) ;
   - `git fetch origin main`, puis si ta branche n'est pas à jour : `git merge origin/main` (jamais de force-push) ;
   - `git push origin HEAD:main` ;
   - dis à Romain que l'idée est maintenant sur `main` (le site ne change pas, seul le fichier de docs bouge). Les autres modifications non publiées restent, elles, pour `/publier`.
6. Rappelle à Romain qu'il peut la lancer avec `/nouvelle-page <nom>` (nouvelle page) ou `/modifier <changement>` (page existante).
