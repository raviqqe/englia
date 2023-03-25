#!/bin/sh

set -ex

rm -f public/*.png

npm run build:svg

for file in asset/*.svg; do
  basename=$(basename $file)
  png_file=public/${basename%.svg}.png

  inkscape --batch-process --export-filename $png_file --export-width 512 $file
  pngquant $png_file
  mv ${png_file%.png}-fs8.png $png_file
done

for file in asset/*.jpg; do
  basename=$(basename $file)
  png_file=public/${basename%.jpg}.png

  convert $file $png_file
  pngquant $png_file
  mv ${png_file%.png}-fs8.png $png_file
done
