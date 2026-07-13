# Gotchas — the 6 traps (we hit all of them)

1. **Chrome PDF eats your logos.** `--print-to-pdf` silently drops CSS-variable `fill=` and
   inline-SVG `mask=` → marks render as white boxes. **Fix:** printed marks must be flattened
   `<path>` fills with hardcoded hex, no masks. External `<img>` SVGs rasterise fine either way.

2. **Don't describe a logo — trace it.** Hand-guessing geometry always reads "off". Vectorise the
   real reference with vtracer + score with dssim. Your eyes lie; the diff score doesn't.

3. **Trace the RIGHT source.** A Canva re-export has thicker strokes / wrong proportions. Always
   trace the highest-res original.

4. **Tokens first, or you can never rebrand.** Hardcoded hex across 40 files = a weekend to change
   the accent. From one `tokens.ts`, it's one line.

5. **Ultra-tall pages blank out.** Headless-Chrome screenshots taller than ~15,000px render blank.
   Use the paginated PDF path, or split the page, or add `--virtual-time-budget=12000`.

6. **One domain, one project.** Know which Vercel project actually serves the live domain before
   deploying — `vercel domains inspect yourdomain.com`. Deploying the wrong project ships to a URL
   nobody visits.

## Nice-to-know
- `?flat=1` query param should reveal every scroll-section at once (for a clean PDF/screenshot).
- Google Fonts need network at PDF-render time — headless Chrome fetches them by default; keep a
  system-font fallback in the stack so nothing breaks offline.
- Run `npm run build` before every deploy; a type error in one section fails the whole page.
