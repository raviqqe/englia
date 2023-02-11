#!/bin/sh

set -e

npm run build:svg
npm run build:word-suggestions

npx next build "$@"
