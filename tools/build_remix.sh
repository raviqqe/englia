#!/bin/sh

set -e

npm ci

$(dirname $0)/build_libraries.sh

cd remix
npm run build
