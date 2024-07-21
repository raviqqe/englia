#!/bin/sh

set -e

npm run build:svg
npm run build:suggestion-index
npm run build:scss
npm run build:tsc

for variable in $(env | grep -e ^CLOUDFLARE_ -e ^OPENAI_); do
  export VITE_"$variable"
done

npx remix vite:build
