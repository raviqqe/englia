#!/bin/sh

set -e

npm run build:svg
npm run build:words
npm run build:suggestion-index

mkdir -p tmp

firestore_package_file=node_modules/@firebase/firestore/package.json
npx jq 'del(.exports["./lite"].node)' $firestore_package_file >tmp/package.json
mv tmp/package.json $firestore_package_file

npx next build "$@"
