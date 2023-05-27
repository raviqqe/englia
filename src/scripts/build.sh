#!/bin/sh

set -e

npm run build:svg
npm run build:words
npm run build:suggestion-index
npm run build:external

npx next build "$@"
