#!/bin/sh

set -e

for word in $(echo test/definition/* | grep -o '[^/]*\.html' | sed 's/\.html$//'); do
  node --run fixture:build:definition -- "$(echo $word | sed 's/-/ /g')"
  sleep 10
done

node --run fixture:build:frequency-list
node --run fixture:build:words-of-the-day

prettier --write $(find . -name '*.html')
