/* ──────────────────────────────────────────────────────────────────────────
   {{BRAND_NAME}} — Brand tokens · SINGLE SOURCE OF TRUTH
   Feeling: {{FEELING_WORD}}
   Edit values HERE only. The CSS variables, tokens.json and brand.css all
   derive from this file, so web + print + merch can never drift.
   ────────────────────────────────────────────────────────────────────────── */

export const brand = {
  color: {
    paper:    '#FAF7F2', // page ground
    paper2:   '#F2EBDF', // secondary surface
    card:     '#FFFDF9', // raised cards
    ink:      '#211C16', // primary text (never pure black)
    inkSoft:  '#5F564B', // secondary text
    inkFaint: '#978C7B', // micro-labels
    accent:   '#D97757', // THE hero colour — one accent, commit to it
    accentDeep:'#BE5C3B', // hover / emphasis
    accentTint:'rgba(217,119,87,.12)',
    line:     'rgba(33,28,22,.10)',
    line2:    'rgba(33,28,22,.18)',
    // drop palette — limited-edition pops, used ONE at a time (optional)
    honey: '#B6802A', sage: '#4B7A5A', rust: '#A9533F', stone: '#6E6657',
  },

  font: {
    serif: "var(--font-serif), Georgia, 'Times New Roman', serif", // soul / display
    sans:  "var(--font-sans), ui-sans-serif, system-ui, sans-serif", // body / UI
    mono:  "var(--font-mono), ui-monospace, monospace",             // labels / receipts
  },

  radius: { sm: '8px', md: '13px', lg: '20px', xl: '28px', pill: '999px' },

  // balanced-layout guidance (see the Colour section of the book)
  usage: { paper: 0.60, ink: 0.25, accent: 0.12, pop: 0.03 },
} as const

export type Brand = typeof brand

/** Emit the CSS custom-property block used by the brand-book page. */
export function cssVars(): string {
  const c = brand.color, f = brand.font
  return [
    `--paper:${c.paper}`, `--paper-2:${c.paper2}`, `--card:${c.card}`,
    `--ink:${c.ink}`, `--ink-soft:${c.inkSoft}`, `--ink-faint:${c.inkFaint}`,
    `--accent:${c.accent}`, `--accent-deep:${c.accentDeep}`, `--accent-tint:${c.accentTint}`,
    `--line:${c.line}`, `--line-2:${c.line2}`,
    `--serif:${f.serif}`, `--sans:${f.sans}`, `--mono:${f.mono}`,
  ].join(';')
}
