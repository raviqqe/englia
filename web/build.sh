#!/bin/sh

set -e

# TODO Use a bigger corpus.
curl -fsSL https://github.com/dolph/dictionary/raw/master/popular.txt >public/words.txt
cp asset/icon.svg public/icon.svg

npx next build
