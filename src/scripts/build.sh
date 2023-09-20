#!/bin/sh

set -e

npm run build:svg
npm run build:suggestion-index
npm run build:external

npx next build
