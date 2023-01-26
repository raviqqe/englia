#!/bin/sh

set -e

# TODO Use a bigger corpus.
curl -fsSL https://github.com/dolph/dictionary/raw/master/popular.txt >public/words.txt
npx svgo asset/icon.svg -o public/icon.svg

npx next build
