#!/bin/sh

set -e

npm \
  --workspace domain \
  --workspace http \
  --workspace wiktionary \
  --workspace application \
  --workspace next-node \
  run build
