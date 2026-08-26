#!/bin/sh

set -e

render_png() {
  pnpm tsx src/scripts/render-png.ts --input $1 --width $2 --output $3
}

rm -f public/*.jpg public/*.png

node --run build:svg

for file in asset/*.svg; do
  basename=$(basename $file)
  png_file=public/${basename%.svg}.png

  render_png $file 512 $png_file
  pngquant $png_file
  mv ${png_file%.png}-fs8.png $png_file
done

for size in 16 32 48 64; do
  render_png public/icon.svg $size public/icon-$size.png
done

sharp resize --optimize 180 180 <public/icon.png >public/apple-touch-icon.png
sharp resize --optimize 300 300 <public/icon.png >public/microsoft-app-tile-icon.png

for file in asset/*.jpg; do
  sharp greyscale --optimize --quality 1 <$file >public/$(basename ${file%.*}.webp)
done

for file in \
  asset/screenshots/landing/phone/dictionary.webp \
  asset/screenshots/landing/desktop/dictionary.webp; do
  destination=$(echo $file | sed s/asset/public/)

  mkdir -p $(dirname $destination)
  cp $file $destination
done
