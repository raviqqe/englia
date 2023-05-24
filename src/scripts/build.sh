#!/bin/sh

set -e

npm run build:svg
npm run build:words
npm run build:suggestion-index

npm run build:remove-node-bundles node_modules/@firebase/firestore/package.json

npx next build "$@"
