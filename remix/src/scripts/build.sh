#!/bin/sh

set -e

npm run build:svg
npm run build:suggestion-index
npm run build:scss
npm run build:tsc

npx remix vite:build
