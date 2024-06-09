#!/bin/sh

set -e

npm \
  --workspace domain \
  --workspace wiktionary \
  --workspace application \
  run build
