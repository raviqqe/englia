#!/bin/sh

set -e

npm run build:auth
npm run build:svg
npm run build:words
npm run build:suggestion-index

npx next build "$@"
npx next-sitemap
