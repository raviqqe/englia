#!/bin/sh

set -e

npm run build:svg
npm run build:suggestion-index
npm run build:scss

for path in $(git ls-files next.config.js 'src/**/*.ts' 'src/**/*.tsx'); do
  cat $path |
    sed 's/with \(.*\);/assert \1;/' |
    sed 's/nodejs/edge/' >$path.tmp
  mv $path.tmp $path
done

for path in $(find node_modules -type f -name '*.js'); do
  cat $path | sed 's/require("\(crypto\|fs\|http\|https\|querystring\|stream\|tls\)")/require("node:\1")/' >$path.tmp
  cat $path.tmp >$path
done

npx @cloudflare/next-on-pages
