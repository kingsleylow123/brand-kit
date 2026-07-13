# Colour — derive a full palette from ONE accent

The goal: one ground, one ink, one accent. Everything else is derived so it can't clash.

## The 6 slots every brand needs
| Token | Role | How to derive |
|-------|------|---------------|
| `paper` | page ground | Light brands: a near-white tinted toward the accent's warmth (e.g. warm accent → `#FAF7F2`). Dark brands: a near-black (`#0E0D0B`). |
| `paper2` | secondary surface | `paper` nudged ~4% darker (light) / lighter (dark). |
| `ink` | primary text | Warm near-black `#211C16` (warm brands) or cool `#0F1115` (cool brands). Never pure `#000`. |
| `inkSoft` | secondary text | `ink` at ~65% toward paper. |
| `inkFaint` | micro-labels | `ink` at ~45% toward paper. |
| `accent` | THE hero colour | Their choice, or picked from the vibe below. |
| `accentDeep` | hover / emphasis | `accent` darkened ~12%. |
| `line` | hairlines | `ink` at 10% alpha. |

## If they pick a vibe (no hex given)
| Vibe | Ground | Accent | Ink |
|------|--------|--------|-----|
| Warm clay | `#FAF7F2` | `#D97757` | `#211C16` |
| Ink & bone | `#F4F1EA` | `#1A1A1A` | `#1A1A1A` |
| Forest | `#F3F5F1` | `#4B7A5A` | `#1C241E` |
| Midnight | `#0E1116` | `#6E9BF4` | `#EAF0FA` |
| Candy | `#FFF7F9` | `#E5566E` | `#241318` |

## Rules
- **One accent only.** If they hand you 5 colours, keep the strongest as accent, demote the
  rest to a "drop palette" (used one-at-a-time for limited editions), never all at once.
- **Usage ratio target:** ~60% paper · 25% ink · 12% accent · 3% pops. Say this in the book.
- **Contrast check:** ink-on-paper must clear WCAG AA (4.5:1). If not, deepen the ink.
- **Print approximations:** give CMYK + a "confirm with printer" note. Never promise exact.

## Emit it
Write the values into `lib/brand/tokens.ts` (the single source of truth). The CSS variables,
the `tokens.json`, and `brand.css` all derive from that one file — never hardcode a hex twice.
