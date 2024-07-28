#!/bin/sh

set -e

tsc --emitDeclarationOnly

esbuild \
  --bundle \
  --minify \
  --format=esm \
  --sourcemap \
  --outdir=dist \
  $(git ls-files 'src/*.ts')
