#!/bin/sh

set -e

npm ci

npm -ws run build

npm run build
