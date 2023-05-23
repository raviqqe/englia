#!/bin/sh

set -e

modify_firestore() {
  mkdir -p tmp

  # Enforce the use of a browser bundle.
  firestore_package_file=node_modules/@firebase/firestore/package.json
  node_modules/node-jq/bin/jq 'del(.exports["./lite"].node)' $firestore_package_file >tmp/package.json
  mv tmp/package.json $firestore_package_file
}

npm run build:svg
npm run build:words
npm run build:suggestion-index

modify_firestore

npx next build "$@"
