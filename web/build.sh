#!/bin/sh

set -e

curl -fsSL https://github.com/dwyl/english-words/raw/master/words.txt >public/words.txt

npx next build
