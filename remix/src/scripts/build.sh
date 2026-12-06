#!/bin/sh

set -e

[ -z "$CI" -o -n "$API_ACCESS_TOKEN" ]

node --run build:svg
node --run build:background
node --run build:suggestion-index
node --run build:cloudflare
node --run build:tsc

for prefix in API REVENUECAT WORKERS; do
  for variable in $(env | grep ^${prefix}_); do
    export VITE_"$variable"
  done
done

react-router build
