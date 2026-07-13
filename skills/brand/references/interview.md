# The Interview — 6 questions

Run these in order. Conversational, one topic at a time. Use `AskUserQuestion` for the
pick-lists so the user just clicks. Skip any question they've already answered.

---

## 1 · Brand name  *(free text)*
> "What's the brand called?"

Capture the exact spelling + any capitalisation they care about (e.g. `vvallue`, `UniWise`).

## 2 · Essence  *(free text)*
> "In one sentence — what does it do, and who is it for?"

You'll use this for the tagline, the double-read, and the tone.

## 3 · The feeling  *(AskUserQuestion — single select)*
> "What should a stranger FEEL in the first second?"

Options (offer these, plus 'Other'):
- **Warm & editorial** — cream paper, soft serif, human (our house style)
- **Bold & confident** — high contrast, big type, punchy
- **Quiet luxury** — restrained, tonal, lots of air, expensive
- **Clean & modern** — crisp sans, tech-forward, precise
- **Playful & friendly** — rounded, bright, approachable

This one word drives every downstream choice. Write it at the top of `tokens.ts` as a comment.

## 4 · Colours  *(AskUserQuestion + free text)*
> "Do you have brand colours, or should I build a palette for you?"

Branch:
- **They have hex codes** → capture them. Identify which is the ground, which is the accent,
  which is the text. Derive the rest (tints, lines, deep-accent) per `color-theory.md`.
- **They pick a vibe** → offer palettes tied to the feeling word (warm-clay / ink-and-bone /
  forest / midnight / candy). Build the full palette from the chosen accent.
- Always end with ONE accent + ONE ground + ONE ink. If they list 5 colours, gently reduce:
  "For a brand that reads expensive, we commit to one accent — the rest become tints. OK?"

## 5 · Type  *(AskUserQuestion — single select)*
> "Fonts? Paste yours, or pick a pairing:"

Options (all free Google Fonts — see `type-pairing.md`):
- **Fraunces × Hanken Grotesk** — warm editorial (our house pairing)
- **Instrument Serif × Inter** — modern, high-contrast display
- **Playfair Display × Work Sans** — classic, elegant
- **Space Grotesk × IBM Plex Sans** — techy, geometric
- **Recommend for me** — you choose based on the feeling word

Every brand also gets a **mono** for labels/receipts (default IBM Plex Mono). Each font = one job.

## 6 · Logo  *(branch)*
> "Last thing — the mark. Do you have a logo, or need a direction?"

Branch:
- **Have one** → "Drag the image in (highest-res you have). I'll vectorise it cleanly and
  score it against your original so it stays true." → run `logo-pipeline.md`.
- **Need a direction** → ask two things:
  1. "Any symbol that means something to you?" (a crescent, a mountain, an initial…)
  2. "What TWO truths could one shape carry?" (heritage + future, local + global, calm + speed)
  Then design an original mark from the name + that double-read. Wordmark option: set the
  accent as the tittle/dot of one letter (a signature move).

---

## Close the interview
Reflect back a one-paragraph brief:

> "Here's **[Brand]** — a [feeling] brand for [who]. Ground **[hex]**, accent **[hex]**,
> ink **[hex]**. Type: **[serif]** for soul, **[sans]** for body, **[mono]** for labels.
> Logo: [traced from your file / original mark carrying [truth A] + [truth B]].
> I'll build a brand-book website + PDF and deploy it. Good to go?"

Wait for an explicit "go" before Phase 2.
