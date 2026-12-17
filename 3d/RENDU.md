# Rendu des séquences d'images

Les séquences du site Opale sont rendues avec Blender par `render-sequences.sh`, dans ce dossier.

## Lancer

```sh
cd ~/Documents/dev/Opale/opale-site/3d
./render-sequences.sh tourne          # une séquence
./render-sequences.sh                 # tout, thème sombre
./render-sequences.sh all --light     # tout, thème clair
```

Conseil pour une nuit : commencer par `tourne`, la plus importante pour le site.

## Les séquences

| Séquence | Ce qu'elle montre | Images | Durée (M1) |
|---|---|---|---|
| `revele` | La pierre laiteuse qui s'allume jusqu'à l'opale noble | 90 | ≈ 1 h 45 |
| `tourne` | L'opale noble qui fait un tour complet | 120 | ≈ 2 h 20 |
| `silice` | Les billes qui passent du désordre à l'ordre | 90 | ≈ 3 h 30 |

Total : ≈ 7 h 30 en thème sombre, ≈ 4 h de plus en thème clair (`--light`). La silice n'a pas de version claire.

## La silice en grand (écrans larges)

La silice remplit tout l'écran : sur un grand écran (2560, ultra wide) ou un Mac Retina, ses images de 1280 px sont
agrandies et floues. Une version en 2880x1800 les remplace là-bas, et seulement là (les téléphones et les écrans
ordinaires gardent les images actuelles) :

```sh
./render-sequences.sh silice --large
```

- **Durée** : ≈ 9 min par image, ≈ 13 h 20 pour les 90 (deux nuits ; Ctrl+C puis relancer pour reprendre).
- **Résultat** : `sequences/silice-large/` (≈ 7 Mo par PNG, ≈ 660 Mo en tout, à supprimer une fois converti), puis
  `../public/img/seq/silice-large/` en WebP (≈ 20 Mo). Le site s'en sert dès que les 90 images sont là.

## Bon à savoir

- **Reprise** : Ctrl+C à tout moment, puis relancer la même commande. Les images déjà faites sont gardées.
- **Veille** : le script empêche le Mac de se mettre en veille pendant le rendu.
- **Vérifier avant une longue nuit** : `./render-sequences.sh tourne --preview` (petit et rapide), ou `--limit 3` (les 3 premières images seulement).
- **Résultat** : les images vont dans `sequences/<nom>/`, puis, une fois la séquence complète, en WebP dans `../public/img/seq/<nom>/`. Le site les joue sur l’accueil à la construction suivante (`pnpm build`), une fois les fichiers ajoutés au dépôt.
- **Aperçu et `--limit`** : ces images restent dans `sequences/`, elles ne vont pas sur le site.
- **Place** : environ 1 Mo par PNG (300 Mo pour le thème sombre, hors du dépôt) ; les WebP du site pèsent bien moins.
- **Blender absent** : `brew install --cask blender`.

## Les éclats des outils

Chaque outil (trueflac…) a un éclat de la pierre, dans sa couleur. Deux images fixes, une par thème :

```sh
cd ~/Documents/dev/Opale/opale-site/3d
blender -b -P opale.py -- $PWD/renders/trueflac.png --shape shard --seed 4 --palette trueflac --res 1600x1000 --samples 112
blender -b -P opale.py -- $PWD/renders/trueflac-light.png --shape shard --seed 4 --palette trueflac --res 1600x1000 --samples 112 --light
cwebp -q 80 -alpha_q 85 renders/trueflac.png -o ../public/img/trueflac.webp
cwebp -q 80 -alpha_q 85 renders/trueflac-light.png -o ../public/img/trueflac-light.webp
```

- **Un nouvel outil** : choisir un `--seed` (sa cassure ; essayer plusieurs valeurs en petit, `--res 800x500 --samples 48`) et ajouter sa couleur dans `PALETTES` de `opale.py`.
- **Thème clair** : un éclat a ses propres réglages par défaut (pièce plus sombre, lumière de côté plus forte, feu plus fort, caméra plus basse), sinon ses faces du dessus se fondent dans la page.
- Environ 1 min par image sur un M1.
