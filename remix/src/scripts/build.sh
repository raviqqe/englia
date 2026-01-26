#!/bin/sh

set -e

node --run build:svg
node --run build:suggestion-index
node --run build:cloudflare
node --run build:tsc

for prefix in CF CLOUDFLARE OPENAI REVENUECAT; do
  for variable in $(env | grep -e ^$prefix); do
    export VITE_"$variable"
  done
done

react-router build
