#!/bin/sh

set -e

npm run build:svg
npm run build:words
npm run build:suggestion-index

yq -iP -o json 'del(.exports["./lite"].node)' node_modules/@firebase/firestore/package.json

npx next build "$@"
