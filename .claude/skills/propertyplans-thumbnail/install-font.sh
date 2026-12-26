#!/usr/bin/env bash
# Installs Jameel Noori Nastaleeq v4 for this machine from the npm package "jameel-noori" (pinned).
# The font is free to use but "all rights reserved", so it is not stored in this repository.
set -euo pipefail
fc-list | grep -q "Jameel Noori Nastaleeq" && { echo "Font already installed"; exit 0; }
W=$(mktemp -d); trap 'rm -rf "$W"' EXIT
(cd "$W" && npm pack jameel-noori@1.1.2 --ignore-scripts --silent >/dev/null && tar xzf ./*.tgz)
python3 -c "import fontTools, brotli" 2>/dev/null || python3 -m pip install -q fonttools brotli
mkdir -p "$HOME/.fonts"
python3 - "$W/package/fonts/jameel-noori-nastaleeq4.woff2" "$HOME/.fonts/JameelNooriNastaleeq.ttf" <<'P'
import sys
from fontTools.ttLib import TTFont
f = TTFont(sys.argv[1]); f.flavor = None; f.save(sys.argv[2])
P
fc-cache -f; fc-list | grep "Jameel Noori Nastaleeq"
