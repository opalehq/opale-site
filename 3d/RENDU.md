# Rendu des séquences d'images

Les séquences du site Opale sont rendues avec Blender par `render-sequences.sh`, dans ce dossier.

## Lancer

```sh
cd ~/Documents/dev/S.O.K/sokteam-site/3d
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

## Bon à savoir

- **Reprise** : Ctrl+C à tout moment, puis relancer la même commande. Les images déjà faites sont gardées.
- **Veille** : le script empêche le Mac de se mettre en veille pendant le rendu.
- **Vérifier avant une longue nuit** : `./render-sequences.sh tourne --preview` (petit et rapide), ou `--limit 3` (les 3 premières images seulement).
- **Résultat** : les images vont dans `sequences/<nom>/`, puis, une fois la séquence complète, en WebP dans `../public/img/seq/<nom>/`. Le site les joue sur l’accueil à la construction suivante (`pnpm build`), une fois les fichiers ajoutés au dépôt.
- **Aperçu et `--limit`** : ces images restent dans `sequences/`, elles ne vont pas sur le site.
- **Place** : environ 1 Mo par PNG (300 Mo pour le thème sombre, hors du dépôt) ; les WebP du site pèsent bien moins.
- **Blender absent** : `brew install --cask blender`.
