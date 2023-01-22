#!/bin/sh

set -e

curl -fsSL https://github.com/dwyl/english-words/raw/master/words_alpha.txt >public/words.txt

npx next build
