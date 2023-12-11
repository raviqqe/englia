#!/bin/sh

set -e

for word in $(echo test/wiktionary/definition/* | grep -o '[^/]*\.html' | sed 's/\.html$//'); do
  npm run fixture:build -- "$(echo $word | sed 's/-/ /g')"
done
