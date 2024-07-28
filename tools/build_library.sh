#!/bin/sh

set -e

tsc --emitDeclarationOnly

for source in $(git ls-files 'src/*.json'); do
  target=$(echo $source | sed s/src/dist/)

  mkdir -p $(dirname $target)
  cp $source $target
done

esbuild \
  --bundle \
  --format=esm \
  --minify \
  --outdir=dist \
  --packages=external \
  --sourcemap \
  $(git ls-files 'src/*.ts')
