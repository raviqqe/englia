#!/bin/sh

set -ex

cd $(dirname $0)/../../

domain=$(jq -r .domain src/configuration.json)

rm -rf assets/screenshots

for url in $(jq -r .urls[] screenshots.json); do
  for platform in google apple microsoft; do
    for index in $(seq $(jq ".$platform.sizes | length" screenshots.json)); do
      index=$((index - 1))

      dimension() {
        jq .$platform.sizes[$index].$1 screenshots.json
      }

      width=$(dimension width)
      height=$(dimension height)

      npx capture-website \
        --width $width \
        --height $height \
        --output assets/screenshots/$platform/${width}x$height/$(echo "$url" | tr / _).png \
        "https://$domain$url"
    done
  done
done
