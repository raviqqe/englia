#!/bin/sh

set -ex

cd $(dirname $0)/../../

domain=$(jq -r .domain src/configuration.json)

for url in $(jq -r .urls[] screenshots.json); do
  npx capture-website "https://$domain$url" --output assets/screenshots/$(echo "$url" | tr / _).png
done
