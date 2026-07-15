#!/bin/sh

set -e

node --run build:svg
node --run build:suggestion-index
node --run build:cloudflare
node --run build:tsc

for prefix in CLOUDFLARE OPENAI REVENUECAT WORKERS; do
  for variable in $(env | grep ^${prefix}_); do
    export VITE_"$variable"
  done
done

react-router build
