#!/bin/sh

set -e

node --run build:svg
node --run build:suggestion-index
node --run build:cloudflare
node --run build:tsc

for variable in $(env | grep -e ^CF_ -e ^CLOUDFLARE_ -e ^OPENAI_); do
  export VITE_"$variable"
done

npx react-router build
