#!/bin/sh

set -e

npm run build:remove-node-bundles @firebase/firestore
npm run build:add-ts-exports entities
npm run build:fix-react-icons
