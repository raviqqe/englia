#!/bin/sh

set -e

git ls-files 'asset/**.svg' |
  xargs -P 0 -I % sh -c 'pnpm svgo % -o $(echo % | sed s/^asset/public/)'
