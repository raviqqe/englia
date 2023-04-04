#!/bin/sh

set -e

rm -f public/*.jpg public/*.png

npm run build:svg

for file in asset/*.svg; do
  basename=$(basename $file)
  png_file=public/${basename%.svg}.png

  inkscape --batch-process --export-filename $png_file --export-width 512 $file
  pngquant $png_file
  mv ${png_file%.png}-fs8.png $png_file
done

convert public/icon.png -strip -resize 180x180 public/apple-touch-icon.png

for file in asset/*.jpg; do
  convert $file -strip -colorspace gray -define jpeg:extent=100KB public/$(basename $file)
done

curl -fsSL 'https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png' >public/google-store.png
mogrify -trim +repage public/google-store.png

curl -fsSL 'https://get.microsoft.com/images/en-us%20dark.svg' >public/microsoft-store.svg
inkscape --batch-process --export-filename public/microsoft-store.png --export-width 512 public/microsoft-store.svg
mogrify -trim +repage public/microsoft-store.png
