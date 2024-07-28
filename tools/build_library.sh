#!/bin/sh

set -e

tsc

esbuild \
  --bundle \
  --format=esm \
  --minify \
  --outdir=dist \
  --packages=external \
  --sourcemap \
  $(git ls-files 'src/*.ts')
