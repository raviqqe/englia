#!/bin/sh

set -e

for word in $(echo test/wiktionary/definition/* | grep -o '[^/]*\.html' | sed 's/\.html$//'); do
  npm run fixture:build:definition -- "$(echo $word | sed 's/-/ /g')" &
  pids="$! $pids"
done

wait $pids

npm run fixture:build:frequency-list
