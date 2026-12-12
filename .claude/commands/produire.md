---
description: Préparer ou optimiser une image ou une vidéo (WebP, taille, nom cohérent) et l'inscrire dans assets.md
---

Fichier ou besoin : $ARGUMENTS

1. Lis `docs/assets.md` : règles de nommage, et vérifie si un fichier semblable existe déjà.
2. Regarde le fichier : affiche-le ou fais une planche avec `montage`, puis décris ce que tu vois. Donne ses infos avec `identify` (image) ou `ffprobe` (vidéo).
3. Propose à Romain :
   - le **nom** : minuscules, `_`, préfixe de famille (`gb_`, `r_`, `s_`, `th_`, `chibi_`, `x_`, `env_`, `v_`…) ;
   - le **format** :
     - images en WebP qualité ~80–85 ;
     - PNG seulement si la transparence l'exige et que c'est plus léger ;
     - vidéos en MP4 H.264 avec `-movflags +faststart` et une image `_poster.webp` ;
   - la **taille** : pas plus grand que l'affichage ×2 (ex. une image affichée en 600px → 1200px max) ;
   - le **poids visé** : image < 300 Ko si possible, vidéo la plus légère possible (alerte au-delà de 3 Mo).
4. Après accord, produis le fichier dans `assets/` avec ImageMagick ou ffmpeg (pas de nouvelle dépendance). **Ne remplace jamais un fichier existant sans le dire.** Montre le poids avant → après.
5. Ajoute ou mets à jour la ligne dans `docs/assets.md`, dans la bonne section :
   - nom ;
   - **description précise** : ce qu'on voit, les couleurs, le texte écrit dessus (Romain ne voit pas l'image d'ici) ;
   - où elle est utilisée ;
   - format, dimensions, poids, statut.
6. Commit en local. **Pas de push.**
