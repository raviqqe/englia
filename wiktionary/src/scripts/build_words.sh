#!/bin/sh

set -e

if [ -r .env.local ]; then
  . .env.local
  export FIREBASE_SERVICE_ACCOUNT
fi

tsx src/scripts/build-words.ts
