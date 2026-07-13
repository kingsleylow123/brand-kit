#!/usr/bin/env bash
# Trace a raster logo → clean SVG, and score it against the original.
# Usage: bash scripts/trace-logo.sh path/to/logo.png
# Needs: vtracer (cargo install vtracer), svgo (npm i -g svgo), dssim (brew install dssim)
set -euo pipefail

SRC="${1:?Pass a logo image: bash scripts/trace-logo.sh logo.png}"
OUT="public/brand/mark"
mkdir -p "$OUT"

echo "→ tracing $SRC"
vtracer --input "$SRC" --output "$OUT/mark.svg" --mode spline --color_precision 2 --filter_speckle 4

echo "→ cleaning"
npx --yes svgo "$OUT/mark.svg" -o "$OUT/mark.svg" >/dev/null

echo "✓ wrote $OUT/mark.svg"
echo "  Now render it to PNG at the source size and score it:"
echo "    dssim \"$SRC\" traced.png     # aim < 0.01 (0 = identical)"
