#!/bin/sh

set -e

npm run build:svg
npm run build:words
npm run build:suggestion-index

npx next build "$@"
npx next-sitemap

if [ -n "$CI" ]; then
  rm -rf node_modules/@swc
fi
