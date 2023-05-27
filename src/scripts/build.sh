#!/bin/sh

set -e

build() {
  npx next build
}

npm run build:svg
npm run build:words
npm run build:suggestion-index
npm run build:external

if [ -n "$CI" ]; then
  build || (
    for file in $(find src -name '*.ts*'); do
      if echo "$file" | grep /api/; then
        continue
      fi

      sed 's/\(export const runtime = \)"edge";/\1"nodejs";/' $file >/tmp/file
      mv /tmp/file $file
    done

    build
  )
else
  build
fi
