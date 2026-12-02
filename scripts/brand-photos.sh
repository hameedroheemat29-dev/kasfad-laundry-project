#!/usr/bin/env bash
# Draw the Kasfad logo onto the Kasfad photo set.
#
# The logo is not stamped on top of the picture: it is printed where a real
# laundry would print it — the mark and the KASFAD wordmark, together, in one
# ink. White on fabric and wicker (the courier's polo and bag, the presser's
# apron, the baskets, the attendant's polo) and brand colour on the white
# washing machines.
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
# mark = the t-shirt on the bucket, wordmark = the KASFAD lettering. The clean
# crops keep their transparency; the "-flat" versions sit on white.
convert "$LOGO" -crop 213x275+122+0 +repage -trim +repage "$WORK/mark.png"
convert "$LOGO" -crop 387x125+41+282 +repage -trim +repage "$WORK/word.png"

convert "$WORK/mark.png" -background white -alpha remove -alpha off "$WORK/mark-flat.png"
convert "$WORK/word.png" -background white -alpha remove -alpha off "$WORK/word-flat.png"

W="$(identify -format %w "$WORK/word-flat.png")"
H="$(identify -format %h "$WORK/word-flat.png")"

# White ink: the artwork's own shape becomes the opacity mask, so the print
# keeps the hanger, the sparkles and the swirl instead of turning into a blob.
convert "$WORK/mark.png" -alpha extract -threshold 30% "$WORK/mark-mask.png"
MW="$(identify -format %w "$WORK/mark-mask.png")"
MH="$(identify -format %h "$WORK/mark-mask.png")"
convert -size "${MW}x${MH}" xc:white "$WORK/mark-mask.png" -alpha off \
  -compose CopyOpacity -composite -colorspace sRGB "$WORK/mark-white.png"

# The wordmark is thresholded then inverted so the glyphs (not the paper
# around them) end up as the opaque part of the mask.
convert "$WORK/word-flat.png" -colorspace gray -threshold 55% -negate "$WORK/word-mask.png"
convert -size "${W}x${H}" xc:white "$WORK/word-mask.png" -alpha off \
  -compose CopyOpacity -composite -colorspace sRGB "$WORK/word-white.png"

# ---- lockups --------------------------------------------------------------
# Horizontal lockup, mark first: the crest stays big enough to read while the
# name stays legible. Built once at high resolution, then scaled per placement.
lockup() { # mark-file, word-file, canvas-colour, out
  local mark="$1" word="$2" canvas="$3" out="$4" mh=240 wh=82 gap=24
  local lmw lww lwh
  convert "$mark" -resize "x${mh}" "$WORK/l-m.png"
  lmw="$(identify -format %w "$WORK/l-m.png")"
  convert "$word" -resize "x${wh}" "$WORK/l-w.png"
  lww="$(identify -format %w "$WORK/l-w.png")"
  lwh="$(identify -format %h "$WORK/l-w.png")"
  convert -size "$((lmw + gap + lww))x${mh}" "xc:$canvas" \
    "$WORK/l-m.png" -geometry +0+0 -compose over -composite \
    "$WORK/l-w.png" -geometry "+$((lmw + gap))+$(((mh - lwh) / 2))" -compose over -composite \
    -trim +repage "$out"
}

# white ink for fabric and wicker, printed artwork on white for the machines
lockup "$WORK/mark-white.png" "$WORK/word-white.png" none "$WORK/ink-white.png"
lockup "$WORK/mark-flat.png" "$WORK/word-flat.png" white "$WORK/ink-colour.png"

print_white() { # width, angle, out
  convert "$WORK/ink-white.png" -resize "$1"x -alpha set \
    -channel A -evaluate multiply 0.92 +channel \
    -background none -rotate "$2" +repage "$3"
}
print_colour() { # width, out, [blur]
  local blur="${3:-}"
  if [ -n "$blur" ]; then
    convert "$WORK/ink-colour.png" -resize "$1"x -blur "0x${blur}" -trim +repage "$2"
  else
    convert "$WORK/ink-colour.png" -resize "$1"x -trim +repage "$2"
  fi
}

# Crest: the mark on its own, for the small chest panels of the polos where the
# wordmark would have to spill over the placket or the sleeve seam.
print_mark() { # width, angle, out
  convert "$WORK/mark-white.png" -resize "$1"x -alpha set \
    -channel A -evaluate multiply 0.95 +channel \
    -background none -rotate "$2" +repage "$3"
}

# Stacked lockup: mark above the wordmark, for a face that is tall and narrow
# (the delivery bag), so the print never crosses the webbing straps or hardware.
print_stacked() { # word-width, angle, out
  local ww="$1"
  convert "$WORK/mark-white.png" -resize "$((ww * 68 / 100))"x "$WORK/s-mark.png"
  convert "$WORK/word-white.png" -resize "${ww}"x "$WORK/s-word.png"
  convert -background none -gravity center "$WORK/s-mark.png" "$WORK/s-word.png" \
    -append -trim +repage -alpha set -channel A -evaluate multiply 0.95 +channel \
    -background none -rotate "$2" +repage "$3"
}

# ---- clean originals ------------------------------------------------------
mkdir -p "$WORK/orig"
# Originals keep the names they had when the photos landed in the repo; the
# branded files are written under new names so browsers and CDNs fetch them.
for f in pickup-delivery-2 pressing-service washing-machines hero-laundry-day hero-laundry; do
  git -C "$ROOT" show "a4cfdd0:public/images/$f.jpg" > "$WORK/orig/$f.jpg"
done

print_mark 32 -3 "$WORK/c-chest.png"
print_stacked 88 -2 "$WORK/c-bag.png"
print_white 154 2 "$WORK/p-apron.png"
print_white 176 -1 "$WORK/r-basket.png"
print_white 102 -3 "$WORK/h-basket.png"
print_colour 108 "$WORK/r-machine.png"
print_colour 48 "$WORK/h-machine.png" 0.4
print_mark 40 -2 "$WORK/s-polo.png"

# ---- delivery rider: polo chest + delivery bag ---------------------------
convert "$WORK/orig/pickup-delivery-2.jpg" \
  "$WORK/c-chest.png" -geometry +836+220 -compose over -composite \
  "$WORK/c-bag.png" -geometry +524+356 -compose over -composite \
  -quality 90 -strip -sampling-factor 4:2:0 "$IMG/pickup-delivery-branded.jpg"

# ---- pressing service: apron bib ----------------------------------------
convert "$WORK/orig/pressing-service.jpg" \
  "$WORK/p-apron.png" -geometry +1160+304 -compose over -composite \
  -quality 90 -strip -sampling-factor 4:2:0 "$IMG/pressing-service-branded.jpg"

# ---- laundry room: machine fascia + branded basket ----------------------
convert "$WORK/orig/washing-machines.jpg" \
  "$WORK/r-machine.png" -geometry +558+564 -compose multiply -composite \
  "$WORK/r-basket.png" -geometry +372+380 -compose over -composite \
  -quality 90 -strip -sampling-factor 4:2:0 "$IMG/washing-machines-branded.jpg"

# ---- hero: machine fascia + basket --------------------------------------
convert "$WORK/orig/hero-laundry-day.jpg" \
  "$WORK/h-machine.png" -geometry +618+408 -compose multiply -composite \
  "$WORK/h-basket.png" -geometry +1230+388 -compose over -composite \
  -quality 90 -strip -sampling-factor 4:2:0 "$IMG/hero-laundry-day-branded.jpg"

# ---- staff portrait: polo chest -----------------------------------------
convert "$WORK/orig/hero-laundry.jpg" \
  "$WORK/s-polo.png" -geometry +764+340 -compose over -composite \
  -quality 90 -strip -sampling-factor 4:2:0 "$IMG/hero-laundry-branded.jpg"

# ---- social share card: built from the branded courier shot -------------
convert "$IMG/pickup-delivery-branded.jpg" -resize '1200x630^' -gravity center \
  -crop 1200x630+0+0 +repage -quality 88 -strip "$IMG/og-kasfad.jpg"

echo "Branded photos written to public/images/"
