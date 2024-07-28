#!/bin/sh

set -e

tsc --emitDeclarationOnly

esbuild \
  --bundle \
  --format=esm \
  --minify \
  --outdir=dist \
  --packages=external \
  --sourcemap \
  $(git ls-files 'src/*.ts')
