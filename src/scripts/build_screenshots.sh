#!/bin/sh

set -ex

cd $(dirname $0)/../../

domain=$(jq -r .domain src/configuration.json)
directory=asset/screenshots

rm -rf $directory

for platform in google apple microsoft; do
  key=.storeListing.$platform

  for index in $(seq $(jq "$key.sizes | length" screenshots.json)); do
    index=$((index - 1))

    for url in $(jq -r .storeListing.urls[] screenshots.json); do
      dimension() {
        jq $key.sizes[$index].$1 screenshots.json
      }

      width=$(dimension width)
      height=$(dimension height)
      device_width=$(dimension device.width)
      scale=$(dimension scale)
      file=$directory/$platform/${width}x$height/$(basename "$url").png

      npx capture-website \
        --delay 4 \
        --width $(expr $width / $scale) \
        --height $(expr $height / $scale) \
        --scale-factor $scale \
        --output $file \
        "https://$domain$url?width=$device_width"

      mogrify -resize ${width}x${height}! $file
    done
  done
done
