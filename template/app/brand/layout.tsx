// Loads the three brand fonts via next/font (self-hosted, no layout shift).
// Swap these three imports to match your chosen pairing (see references/type-pairing.md).
import { Fraunces, Hanken_Grotesk, IBM_Plex_Mono } from 'next/font/google'

const serif = Fraunces({ subsets: ['latin'], weight: ['400', '600'], variable: '--font-serif' })
const sans  = Hanken_Grotesk({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-sans' })
const mono  = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono' })

export const metadata = {
  title: '{{BRAND_NAME}} — Brand Book',
  description: 'The {{BRAND_NAME}} brand identity.',
}

export default function BrandLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${serif.variable} ${sans.variable} ${mono.variable}`}>{children}</div>
}
