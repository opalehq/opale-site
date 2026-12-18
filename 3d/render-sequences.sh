#!/bin/zsh
# Renders the image sequences of the Opale site with Blender, one frame at a time.
#
#   ./render-sequences.sh                 all sequences, final quality, dark theme
#   ./render-sequences.sh tourne          one sequence: tourne | revele | silice
#   ./render-sequences.sh all --light     the same, lit for the light theme
#   ./render-sequences.sh tourne --preview  small and fast, to check before a long night
#   ./render-sequences.sh tourne --limit 3  only the first 3 frames (a quick test)
#   ./render-sequences.sh silice --large    the silica in 2880x1800, for wide screens (silice only)
#
# It can be stopped at any time (Ctrl+C) and started again: frames already rendered are kept
# and skipped. The Mac is kept awake while it runs. Frames go to 3d/sequences/<name>/,
# then are converted to WebP in public/img/seq/<name>/ when the sequence is complete:
# the site plays a sequence on the home page as soon as all its frames are there.
set -u
cd "${0:A:h}"

WHAT=${1:-all}; [[ $WHAT == --* ]] && WHAT=all
LIGHT=""; PREVIEW=0; LIMIT=0; LARGE=0
for ((i = 1; i <= $#; i++)); do
  case ${@[i]} in
    --light) LIGHT="--light" ;;
    --preview) PREVIEW=1 ;;
    --large) LARGE=1 ;;
    --limit) LIMIT=${@[i+1]} ;;
  esac
done

if (( PREVIEW )); then RES=640x400; SAMPLES=24; else RES=1600x1000; SAMPLES=112; fi
# The large version fills a wide screen without being stretched: rendered and served at 2880 px.
WIDTH=1280
if (( LARGE )); then
  [[ $WHAT == silice && -z $LIGHT ]] || { echo "--large ne vaut que pour la silice, en thème sombre : ./render-sequences.sh silice --large"; exit 1; }
  (( PREVIEW )) || RES=2880x1800
  WIDTH=2880
fi
SUFFIX=${LIGHT:+-light}; (( LARGE )) && SUFFIX="$SUFFIX-large"; (( PREVIEW )) && SUFFIX="$SUFFIX-preview"

command -v blender >/dev/null || { echo "Blender est introuvable. Installe-le : brew install --cask blender"; exit 1; }

# The sequences. Each line: name, script, frames, then how one frame is described (bc maths on t, from 0 to 1).
#   tourne : the noble stone makes a full turn, its flashes passing by (the colours chapter).
#   revele : the stone turns a little and its fire lights up (from common to noble opal).
#   silice : the silica spheres go from disorder to order (the order chapter).
frame_args() { # name t -> extra args for that frame
  local t=$2
  case $1 in
    tourne) echo "--fire 1.0 --rot $(printf '%.2f' $(( 360.0 * t )))" ;;
    revele) echo "--fire $(printf '%.3f' $(( 0.25 + 0.75 * t * t * (3 - 2 * t) ))) --rot $(printf '%.2f' $(( 18 + 40 * t )))" ;;
    silice) echo "--order $(printf '%.3f' $(( t * t * (3 - 2 * t) )))" ;;
  esac
}
typeset -A SCRIPT=( tourne opale.py revele opale.py silice silice.py )
typeset -A FRAMES=( tourne 120 revele 90 silice 90 )

case $WHAT in
  all) LIST=(revele tourne silice) ;;
  tourne|revele|silice) LIST=($WHAT) ;;
  *) echo "Séquence inconnue : $WHAT (tourne, revele, silice ou all)"; exit 1 ;;
esac
# The silica is always a dark room: it has no light version, the site plays the dark one in both themes.
if [[ -n $LIGHT && " ${LIST[*]} " == *" silice "* ]]; then
  echo "Note : la silice est toujours une pièce sombre, elle n'a pas de version claire."
  LIST=(${LIST:#silice})
fi

# Keep the Mac awake (no sleep) for as long as this script runs.
caffeinate -i -w $$ &

fmt() { printf '%dh%02d' $(( $1 / 3600 )) $(( $1 % 3600 / 60 )); }

for NAME in $LIST; do
  N=${FRAMES[$NAME]}; (( LIMIT > 0 && LIMIT < N )) && N=$LIMIT
  OUT="sequences/$NAME$SUFFIX"; mkdir -p "$OUT"
  LIGHTARG=$LIGHT
  echo "== $NAME : $N images dans 3d/$OUT"
  START=$SECONDS; DONE=0
  for ((f = 0; f < N; f++)); do
    FILE=$(printf '%s/%04d.png' "$OUT" $((f + 1)))
    [[ -f $FILE ]] && continue
    T=$(( N > 1 ? f / (N - 1.0) : 0.0 ))
    ARGS=(${=$(frame_args $NAME $T)})
    blender -b -P ${SCRIPT[$NAME]} -- "$PWD/$FILE" --res $RES --samples $SAMPLES $LIGHTARG $ARGS >/dev/null 2>&1
    if [[ ! -f $FILE ]]; then echo "   image $((f + 1)) en échec, arrêt. Relance le script pour reprendre."; exit 1; fi
    (( DONE++ ))
    LEFT=$(( (SECONDS - START) / DONE * (N - f - 1) ))
    echo "   $((f + 1))/$N  ·  reste environ $(fmt $LEFT)"
  done
  # Once the full sequence is complete, convert it for the site (1280 px wide: the stone never shows
  # larger; 2880 for the large silica, which fills the screen).
  (( PREVIEW || LIMIT > 0 )) && continue
  if ! command -v cwebp >/dev/null; then echo "   cwebp est introuvable (brew install webp) : conversion à faire plus tard."; continue; fi
  if (( $(ls "$OUT"/*.png 2>/dev/null | wc -l) >= N )); then
    WEB="../public/img/seq/$NAME$SUFFIX"; mkdir -p "$WEB"
    for p in "$OUT"/*.png; do cwebp -quiet -resize $WIDTH 0 -q 80 -alpha_q 85 "$p" -o "$WEB/${p:t:r}.webp"; done
    echo "   converti en WebP dans public/img/seq/$NAME$SUFFIX ($(du -sh "$WEB" | cut -f1))"
  fi
done
echo "Terminé."
