# Logo pipeline — trace, don't guess

The #1 lesson: **do not hand-derive logo geometry.** Four hand-built attempts will read "off".
Trace the real reference and score it with a number.

## Tools (install once)
```bash
cargo install vtracer          # raster → SVG        github.com/visioncortex/vtracer
npm  install -g svgo           # clean the SVG       github.com/svg/svgo
brew install dssim             # score vs reference  github.com/kornelski/dssim
```

## A · They HAVE a logo (trace it)
1. Get the **highest-res original** (not a screenshot of a screenshot, not a Canva re-export).
2. Crop to just the mark; flatten to 2 colours (PIL/ImageMagick or by hand).
3. Trace:
   ```bash
   vtracer --input mark.png --output mark.svg --mode spline --color_precision 2
   ```
4. Clean: `svgo mark.svg -o mark.min.svg`
5. Normalise the paths onto a 200×200 artboard, centred (translate + uniform scale).
6. **Score it:** render your SVG to PNG at the reference's size, then
   ```bash
   dssim reference.png traced.png      # 0 = identical. Aim < 0.01.
   ```
7. If > 0.01, adjust the trace params (`--color_precision`, `--filter_speckle`) and repeat.
   `template/scripts/trace-logo.sh` wraps steps 3–6.

## B · They NEED a mark (design one)
- Start from the **double-read**: two truths in one shape (heritage + future, local + global).
- Build from simple geometry (circles, a crescent, an initial) — ownable, not clip-art.
- Author as **flattened `<path>` fills with hardcoded hex**. No CSS-variable fills. No `<mask>`.
  (Chrome's PDF export silently drops both → white boxes. See `gotchas.md`.)
- Make a **wordmark** too: the brand name in the serif, accent as one letter's tittle/counter.
- Ship these variants: `mark.svg` (full colour), `mark-mono-ink.svg`, `mark-mono-paper.svg`
  (reversed), and a `mark-construction.svg` (with the clear-space + grid, for the book).

## Verify (both paths)
Render the mark at **512px, 96px, 28px**. If it still reads at 28px, it's real. If the detail
mushes, simplify. A logo that only works big isn't a logo — it's an illustration.
