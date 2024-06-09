#!/bin/sh

set -e

npm \
  --workspace domain \
  --workspace wiktionary \
  --workspace app \
  run build
