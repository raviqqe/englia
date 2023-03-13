#!/bin/sh

set -e

rm -f public/icon*.png

npm run build:svg

for file in public/*.svg; do
  png_file=${file%.svg}.png
  inkscape --export-filename $file --export-width 512 $png_file
  pngquant $png_file
  mv ${png_file%-fs8.png}.png $png_file
done
