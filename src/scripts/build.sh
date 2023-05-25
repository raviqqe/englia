#!/bin/sh

set -e

npm run build:svg
npm run build:words
npm run build:suggestion-index

npm run build:remove-node-bundles @firebase/firestore
npm run build:add-ts-exports entities
npm run build:fix-react-icons

npx next build "$@"
