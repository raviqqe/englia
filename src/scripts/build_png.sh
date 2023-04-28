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
convert public/mobile-maskable-icon.png -strip -resize 300x300 public/microsoft-app-tile-icon.png

for file in asset/*.jpg; do
  convert $file -strip -colorspace gray -define jpeg:extent=100KB public/$(basename $file)
done

for file in \
  asset/screenshots/landing/phone/dictionary.png \
  asset/screenshots/landing/desktop/dictionary.png; do
  destination=$(echo $file | sed s/asset/public/)

  mkdir -p $(dirname $destination)
  cp $file $destination
done
