#!/bin/sh

set -x

curl -fsSL 'https://en.wiktionary.org/w/api.php?action=featuredfeed&feed=wotd&feedformat=atom' >test/wiktionary/words-of-the-day.xml
