#!/usr/bin/env bash
# Draw the Kasfad wordmark onto the Kasfad photo set.
#
# The logo is not "stamped" on top of the picture: it is printed where a real
# laundry would print it — white on the courier's polo and bag, white on the
# presser's apron, white on the wicker laundry baskets, and teal on the
# washing machine fascia. Run this from the repo root:
#
#   bash scripts/brand-photos.sh
#
# Requires ImageMagick 6 (`convert`). Every photo is rebuilt from the clean
# original in git (commit a4cfdd0), so running it twice never double-prints.

set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
IMG="$ROOT/public/images"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

LOGO="$IMG/logo-transparent.png"

# ---- brand assets carved out of the supplied logo -------------------------
convert "$LOGO" -crop 387x125+41+282 +repage -trim +repage "$WORK/word.png"

# Solid white version of the wordmark: flatten onto white, then threshold so
# the soft halo of the artwork becomes clean print-grade edges.
convert "$WORK/word.png" -background white -alpha remove -colorspace gray \
  -threshold 55% -negate -trim +repage "$WORK/word-mask.png"

W="$(identify -format %w "$WORK/word-mask.png")"
H="$(identify -format %h "$WORK/word-mask.png")"

convert -size "${W}x${H}" xc:white "$WORK/word-mask.png" -alpha off \
  -compose CopyOpacity -composite -colorspace sRGB "$WORK/white.png"

print_white() { # width, angle
  convert "$WORK/white.png" -resize "$1"x -alpha set \
    -channel A -evaluate multiply 0.9 +channel \
    -background none -rotate "$2" "$WORK/print-${1}-${2}.png"
  echo "$WORK/print-${1}-${2}.png"
}

# ---- clean originals ------------------------------------------------------
# Photos are pulled from git so the script is idempotent.
mkdir -p "$WORK/orig"
for f in pickup-delivery-2 pressing-service washing-machines hero-laundry-day hero-laundry; do
  git -C "$ROOT" show "a4cfdd0:public/images/$f.jpg" > "$WORK/orig/$f.jpg"
done

CHEST="$(print_white 112 -3)"
BAG="$(print_white 214 -5)"
APRON="$(print_white 150 2)"
BASKET_ROOM="$(print_white 236 -1)"
BASKET_HERO="$(print_white 122 -3)"

# ---- delivery rider: polo chest + delivery bag ---------------------------
convert "$WORK/orig/pickup-delivery-2.jpg" \
  "$CHEST" -geometry +830+214 -compose over -composite \
  "$BAG" -geometry +512+330 -compose over -composite \
  -quality 90 -strip -sampling-factor 4:2:0 "$IMG/pickup-delivery-2.jpg"

# ---- pressing service: apron bib ----------------------------------------
convert "$WORK/orig/pressing-service.jpg" \
  "$APRON" -geometry +1150+300 -compose over -composite \
  -quality 90 -strip -sampling-factor 4:2:0 "$IMG/pressing-service.jpg"

# ---- laundry room: machine fascia + branded basket ----------------------
convert "$WORK/white.png" -fill '#0f6c87' -colorize 100 -resize 90x \
  -alpha set -channel A -evaluate multiply 0.9 +channel "$WORK/badge-room.png"

convert "$WORK/orig/washing-machines.jpg" \
  "$WORK/badge-room.png" -geometry +172+570 -compose over -composite \
  "$BASKET_ROOM" -geometry +324+352 -compose over -composite \
  -quality 90 -strip -sampling-factor 4:2:0 "$IMG/washing-machines.jpg"

# ---- hero: machine fascia + basket --------------------------------------
convert "$WORK/white.png" -fill '#103f55' -colorize 100 -resize 124x \
  -alpha set -channel A -evaluate multiply 0.95 +channel \
  -background none -rotate -0.5 "$WORK/machine.png"

convert "$WORK/orig/hero-laundry-day.jpg" \
  "$WORK/machine.png" -geometry +612+342 -compose over -composite \
  "$BASKET_HERO" -geometry +1198+380 -compose over -composite \
  -quality 90 -strip -sampling-factor 4:2:0 "$IMG/hero-laundry-day.jpg"

# ---- staff portrait: polo chest -----------------------------------------
convert "$WORK/orig/hero-laundry.jpg" \
  "$(print_white 118 -3)" -geometry +712+318 -compose over -composite \
  -quality 90 -strip -sampling-factor 4:2:0 "$IMG/hero-laundry.jpg"

# ---- social share card: built from the branded courier shot -------------
convert "$IMG/pickup-delivery-2.jpg" -resize '1200x630^' -gravity center \
  -crop 1200x630+0+0 +repage -quality 88 -strip "$IMG/og-kasfad.jpg"

echo "Branded photos written to public/images/"
