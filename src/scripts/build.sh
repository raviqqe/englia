#!/bin/sh

set -e

build() {
  npx next build
}

npm run build:svg
npm run build:words
npm run build:suggestion-index
npm run build:external

if [ -n "$CI" ]; then
  build || (
    for file in $(find src -name '*.ts'); do
      sed 's/export const runtime = "edge";/export const runtime = "nodejs";/' $file >/tmp/file
      mv /tmp/file $file
    done

    build
  )
else
  build
fi
