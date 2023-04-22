#!/bin/sh

set -ex

cd $(dirname $0)/../../

domain=$(jq -r .domain src/configuration.json)
directory=asset/screenshots

rm -rf $directory

for platform in google apple microsoft; do
  for index in $(seq $(jq ".$platform.sizes | length" screenshots.json)); do
    index=$((index - 1))

    for url in $(jq -r .urls[] screenshots.json); do
      dimension() {
        jq .$platform.sizes[$index].$1 screenshots.json
      }

      width=$(dimension width)
      height=$(dimension height)
      device_width=$(dimension device.width)
      scale=$(dimension scale)

      npx capture-website \
        --delay 2 \
        --width $(expr $width / $scale) \
        --height $(expr $height / $scale) \
        --scale-factor $scale \
        --output $directory/$platform/${width}x$height/$(basename "$url").png \
        "https://$domain$url?width=$device_width"
    done
  done
done
