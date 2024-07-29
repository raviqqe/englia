#!/bin/sh

set -e

npm run build:svg
npm run build:suggestion-index
npm run build:tsc
npm run build:cloudflare

for variable in $(env | grep -e ^CF_ -e ^CLOUDFLARE_ -e ^OPENAI_); do
  export VITE_"$variable"
done

npx remix vite:build
