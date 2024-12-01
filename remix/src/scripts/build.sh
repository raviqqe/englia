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

for directory in build node_modules ../node_modules; do
  for file in $(find $directory -type f); do
    if grep node:fs $file >/dev/null; then
      echo node library used: $file
      sed -i s/node:fs/node:stream/g $file
    fi
  done
done
