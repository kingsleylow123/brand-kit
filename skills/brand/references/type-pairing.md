# Type — one font, one job

Every brand gets THREE roles. Never more. Each does exactly one thing.

| Role | Job | Never use it for |
|------|-----|------------------|
| **serif** | brand soul — display headings, editorial pull-quotes | body paragraphs, tiny labels |
| **sans** | body copy, UI, buttons, everything functional | big emotional headlines |
| **mono** | micro-labels, member numbers, receipts, "spec" feel | body copy |

## Curated pairings (all free on Google Fonts)
| Feeling | Serif (soul) | Sans (body) | Mono (labels) |
|---------|--------------|-------------|---------------|
| Warm editorial | Fraunces | Hanken Grotesk | IBM Plex Mono |
| Modern high-contrast | Instrument Serif | Inter | IBM Plex Mono |
| Classic elegant | Playfair Display | Work Sans | Space Mono |
| Techy geometric | (skip serif → use) Space Grotesk | IBM Plex Sans | IBM Plex Mono |
| Quiet luxury | Newsreader | Söhne-alt → use Inter | Martian Mono |
| Playful | Fraunces (soft opsz) | Nunito Sans | Space Mono |

## Rules
- **Load with `next/font/google`** → self-hosted, fast, no layout shift. Expose each as a CSS var
  (`--font-serif`, `--font-sans`, `--font-mono`) and reference those in tokens.
- **Fraunces has an `opsz` axis** — crank optical size up at display sizes for extra soul.
- **The signature move:** in the wordmark, make the accent colour the *tittle* (the dot) of an
  `i` or `j`, or the counter of an `o`. One tiny brand-owned detail people subconsciously clock.
- **Weights:** ship 2–3 max (e.g. 400 + 600). More weights = slower + muddier hierarchy.
- Set generous heading `letter-spacing:-0.01em` and body `line-height:1.55`.
