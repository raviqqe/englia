#!/bin/sh

set -e

git ls-files 'asset/**.svg' |
  xargs -P 0 -I % pnpm svgo % -o $(echo % | sed s/^asset/public/)
