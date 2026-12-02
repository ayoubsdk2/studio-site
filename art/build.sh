#!/bin/sh
# Re-renders the concept stills and exports optimised JPEGs to ../public/work.
# Usage: PY=/path/to/python-with-bpy sh build.sh [scene ...]
cd "$(dirname "$0")"
PY=${PY:-python3}
SCENES=${*:-perfume beverage watch automotive beauty fashion}
for n in $SCENES; do
  for shot in cover detail; do
    [ -f "out/$n-$shot.png" ] && continue
    $PY render.py $n $shot 0.8 44 >/dev/null 2>&1 || echo FAIL $n $shot
    echo done $n $shot
  done
done
[ -f out/perfume-hero.png ] || $PY render.py perfume hero 0.8 56 >/dev/null 2>&1
echo done hero
