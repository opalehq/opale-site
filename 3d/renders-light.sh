#!/bin/zsh
# Renders the stone stills lit for the light theme.
cd "${0:A:h}"
for spec in "commune --fire 0.25 --rot 18" "noble --fire 1.0 --rot 18" "sok --palette sok --rot 30" "fret --palette fret --rot 6"; do
  a=(${=spec}); name=$a[1]
  blender -b -P opale.py -- $PWD/renders/$name-light.png --res 1600x1000 --samples 112 --light ${a[2,-1]} 2>&1 | grep -E "Saved|Error|Trace" | tail -1
done
