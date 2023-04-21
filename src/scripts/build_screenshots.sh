#!/bin/sh

set -ex

cd $(dirname $0)/../../

domain=$(jq -r .domain src/configuration.json)

for url in $(jq -r .urls[] screenshots.json); do
  for platform in google apple microsoft; do
    for index in $(seq $(jq ".$platform.sizes | length" screenshots.json)); do
      index=$(expr $index - 1)

      npx capture-website \
        --width $(jq .$platform.sizes[$index].width screenshots.json) \
        --height $(jq .$platform.sizes[$index].height screenshots.json) \
        --output assets/screenshots/$platform/$(echo "$url" | tr / _).png \
        "https://$domain$url"
    done
  done
done
