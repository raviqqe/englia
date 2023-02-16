#!/bin/sh

set -e

for file in asset/**/*.svg; do
  svgo $file -o $(echo $file | sed 's/^asset/public/')
done
