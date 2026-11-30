#!/bin/sh
# Rebuild the importable package from workflow/.
set -e
cd "$(dirname "$0")"
rm -f Quran.com.alfredworkflow
(cd workflow && zip -qX ../Quran.com.alfredworkflow info.plist quran.js icon.png)
echo "Built Quran.com.alfredworkflow"
