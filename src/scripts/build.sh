#!/bin/sh

set -e

build() {
  npx next build
}

npm run build:svg
npm run build:words
npm run build:suggestion-index
npm run build:external

if [ -n "$CI" ]; then
  log_file=/tmp/next-build.log

  while [ ! -r $log_file ] || grep -i sigkill $log_file; do
    build 2>&1 | tee $log_file
  done
else
  build
fi
