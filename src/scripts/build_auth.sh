#!/bin/sh

set -ex

cd $(dirname $0)/../..

project=$(jq -r .firebase.projectId <src/configuration.json)

for file in handler handler.js experiments.js iframe iframe.js; do
  path=__/auth/$file
  mkdir -p public/$(dirname $path)
  curl -fsSL https://$project.firebaseapp.com/$path >public/$path
done
