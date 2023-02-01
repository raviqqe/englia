#!/bin/sh

set -e

# TODO Use a bigger corpus.
curl -fsSL https://github.com/dolph/dictionary/raw/master/popular.txt >public/words.txt
npm run build:svg

npx next build "$@"
