#!/bin/sh

set -e

npm run build:svg
npm run build:suggestion-index

npx next build
