#!/bin/sh

set -e

rm -f public/icon*.png

npm run build:svg
inkscape --export-filename public/icon.png --export-width 512 public/icon.svg
pngquant public/icon.png
mv public/icon-fs8.png public/icon.png
