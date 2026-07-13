#!/usr/bin/env bash
# Turn the live /brand page into a print-ready PDF (same source → web + print never drift).
# Usage: npm run dev  (in another terminal), then:  bash scripts/export-pdf.sh
set -euo pipefail

URL="${1:-http://localhost:3000/brand?flat=1}"
OUT="${2:-$HOME/Downloads/brand-book.pdf}"

CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
[ -x "$CHROME" ] || CHROME="$(command -v google-chrome || command -v chromium || true)"
[ -n "$CHROME" ] || { echo "Chrome not found"; exit 1; }

echo "→ rendering $URL"
"$CHROME" --headless --disable-gpu --no-pdf-header-footer \
  --virtual-time-budget=12000 --print-to-pdf="$OUT" "$URL" 2>/dev/null

echo "✓ PDF → $OUT"
