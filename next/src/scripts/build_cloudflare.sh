#!/bin/sh

set -e

npm run build:svg
npm run build:suggestion-index
npm run build:scss

npx @cloudflare/next-on-pages
