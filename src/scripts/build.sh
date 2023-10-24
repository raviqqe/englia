#!/bin/sh

set -e

build() {
  npx next build
}

npm run build:svg
npm run build:suggestion-index
npm run build:external

if [ -n "$CI" ]; then
  for file in app/components/icons; do
    rm -f src/$file.ts
  done

  for file in $(find src -name '*.ts*'); do
    if echo "$file" | grep -e /about -e /example -e /api -e '/\(definition\|synonym\|antonym\)/\[word\]'; then
      continue
    fi

    sed 's/\(export const runtime = \)"edge";/\1"nodejs";/' $file >/tmp/file
    mv /tmp/file $file
  done

  build
else
  build
fi
