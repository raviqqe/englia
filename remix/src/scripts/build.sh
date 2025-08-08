#!/bin/sh

set -e

npm run build:svg
npm run build:suggestion-index
npm run build:cloudflare
npm run build:tsc

for variable in $(env | grep -e ^CF_ -e ^CLOUDFLARE_ -e ^OPENAI_); do
  export VITE_"$variable"
done

pnpx react-router build
