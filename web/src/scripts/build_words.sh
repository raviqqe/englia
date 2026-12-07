#!/bin/sh

set -e

if [ -r .env.local ]; then
  eval "$(cat .env.local | grep -v '^#' | sed 's/^/export /')"
fi

tsx src/scripts/build-words.ts
