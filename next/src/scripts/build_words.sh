#!/bin/sh

set -e

if [ -r .env.local ]; then
  . .env.local
  export CLOUDFLARE_ACCOUNT_ID
  export CLOUDFLARE_API_TOKEN
  export CLOUDFLARE_KV_NAMESPACE_ID
fi

tsx src/scripts/build-words.ts
