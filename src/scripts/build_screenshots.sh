#!/bin/sh

set -ex

cd $(dirname $0)/../../

domain=$(jq -r .domain src/configuration.json)
directory=asset/screenshots

rm -rf $directory

for url in $(jq -r .urls[] screenshots.json); do
  for platform in google apple microsoft; do
    for index in $(seq $(jq ".$platform.sizes | length" screenshots.json)); do
      index=$((index - 1))

      dimension() {
        jq -r .$platform.sizes[$index].$1 screenshots.json
      }

      width=$(dimension width)
      height=$(dimension height)
      scale=$(dimension scale)

      npx capture-website \
        --width $width \
        --height $height \
        --scale-factor $([ $scale = null ] && echo 1 || echo $scale) \
        --output $directory/$platform/${width}x$height/$(echo "$url" | tr / _).png \
        "https://$domain$url"
    done
  done
done
