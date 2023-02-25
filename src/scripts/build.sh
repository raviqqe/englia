#!/bin/sh

set -e

npm run build:svg
npm run build:word-suggestion

npx next build "$@"
npx next-sitemap
