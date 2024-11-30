#!/bin/sh

set -e

npm run build:svg
npm run build:suggestion-index
npm run build:cloudflare
npm run build:tsc

for variable in $(env | grep -e ^CF_ -e ^CLOUDFLARE_ -e ^OPENAI_); do
  export VITE_"$variable"
done

npx react-router build

# TODO Remove this when Wrangler is updated on Cloudflare Pages deployments.
npm install -g wrangler@latest
