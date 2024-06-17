#!/bin/sh

set -e

if [ -r .env.local ]; then
  for line in $(cat .env.local); do
    export $line
  done
fi

tsx src/scripts/build-words.ts
