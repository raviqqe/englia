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
    sed 's/export const runtime = "edge";/export const runtime = "nodejs";/' src/**/*.ts
    build
  )
else
  build
fi
