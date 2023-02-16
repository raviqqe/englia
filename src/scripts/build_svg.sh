#!/bin/sh

set -e

for file in $(git ls-files 'asset/**.svg'); do
  svgo $file -o $(echo $file | sed 's/^asset/public/')
done
