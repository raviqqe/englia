#!/bin/sh

set -e

for word in $(echo test/wiktionary/definition/* | grep -o '[^/]*\.html' | sed 's/\.html$//'); do
  npm run build:fixture -- $word || npm run build:fixture -- "$(echo $word | sed 's/-/ /g')"
done
