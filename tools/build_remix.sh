#!/bin/sh

set -e

directory=$(dirname $0)

npm ci

$directory/build_libraries.sh

cd $directory/../remix
npm run build
