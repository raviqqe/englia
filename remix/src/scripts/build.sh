#!/bin/sh

set -e

npm run build:svg
npm run build:suggestion-index
npm run build:cloudflare
npm run build:tsc

for variable in $(env | grep -e ^CF_ -e ^CLOUDFLARE_ -e ^OPENAI_); do
  export VITE_"$variable"
done

npx react-router build

# TODO Don't do this when React Router's depenencies are fixed.
for directory in node_modules ../node_modules; do
  for file in $(find $directory -type f -name '*.js'); do
    sed -i s/node:fs/node:stream/g $file
  done
done
