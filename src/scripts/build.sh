#!/bin/sh

set -e

build() {
  npx next build
}

npm run build:svg
npm run build:suggestion-index
npm run build:external

npx next build
