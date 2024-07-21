#!/bin/sh

set -e

npm run build:svg
npm run build:suggestion-index
npm run build:scss
npm run build:tsc

env

npx remix vite:build
