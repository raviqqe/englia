#!/bin/sh

set -e

for word in $(echo test/definition/* | grep -o '[^/]*\.html' | sed 's/\.html$//'); do
  npm run fixture:build:definition -- "$(echo $word | sed 's/-/ /g')"
done

npm run fixture:build:frequency-list
npm run fixture:build:words-of-the-day

prettier --write $(find . -name '*.html')
