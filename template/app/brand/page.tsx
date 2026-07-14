'use client'
import { useEffect } from 'react'
import { brand, cssVars } from '@/lib/brand/tokens'

// {{BRAND_NAME}} brand book. Every colour + font comes from lib/brand/tokens.ts.
// ?flat=1 reveals all sections at once (used for PDF export).

export default function BrandBook() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('in')),
      { threshold: 0.15 }
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const c = brand.color

  return (
    <main className="bb" style={{ cssText: cssVars() } as React.CSSProperties}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {/* ── Cover ── */}
      <section className="reveal cover bleed">
        <div>
          <div className="eyebrow">Brand Book · v1</div>
          <h1>{'{{BRAND_NAME}}'}</h1>
          <p className="sub">{'{{TAGLINE}}'}</p>
        </div>
      </section>

      {/* ── Colour ── */}
      <section className="reveal wrap">
        <div className="secnum">01</div>
        <h2>Colour</h2>
        <p className="lead">One ground, one ink, one accent. Everything else is a tint.</p>
        <div className="bands">
          <div className="band" style={{ background: c.paper, color: c.ink }}>Paper<span>{c.paper}</span></div>
          <div className="band" style={{ background: c.ink, color: c.paper }}>Ink<span>{c.ink}</span></div>
          <div className="band" style={{ background: c.accent, color: '#fff' }}>Accent<span>{c.accent}</span></div>
        </div>
      </section>

      {/* ── Type ── */}
      <section className="reveal wrap">
        <div className="secnum">02</div>
        <h2>Type</h2>
        <p className="lead">Each font has exactly one job.</p>
        <div className="type-row"><span className="role">Serif · soul</span><span style={{ fontFamily: 'var(--serif)', fontSize: 34 }}>Display headlines with soul</span></div>
        <div className="type-row"><span className="role">Sans · body</span><span style={{ fontFamily: 'var(--sans)', fontSize: 17 }}>Body copy, UI and everything functional.</span></div>
        <div className="type-row"><span className="role">Mono · labels</span><span style={{ fontFamily: 'var(--mono)', fontSize: 14, letterSpacing: '.05em' }}>MEMBER 0007 · EST 2026</span></div>
      </section>

      {/* ── Logo ── */}
      <section className="reveal wrap">
        <div className="secnum">03</div>
        <h2>Logo</h2>
        <p className="lead">The mark, its clear space, and how it must never be used.</p>
        <div className="logo-stage">
          <img src="/brand/mark/mark.svg" alt="{{BRAND_NAME}} mark" width={140} height={140} />
        </div>

        {/* How the mark works — so Claude or any designer gets it right first time.
            The skill fills the {{PLACEHOLDERS}}; the reproduction rules are universal. */}
        <div className="mark-how">
          <p className="mini-label">How the mark works — get the code right first time</p>
          <p className="mark-read"><b>The idea:</b> {'{{LOGO_DOUBLE_READ}}'}</p>
          <ul className="mark-parts">
            <li><span>Ground</span> {'{{LOGO_GROUND}}'}</li>
            <li><span>Marks</span> {'{{LOGO_MARKS}}'}</li>
            <li><span>Artboard</span> 200×200, mark optically centred</li>
            <li><span>Clear space</span> ≥ 25% of the mark width on every side</li>
            <li><span>Min size</span> 24px screen / 10mm print — smaller? use a mono variant</li>
          </ul>
          <pre className="code">{`/* THE MARK IS TRACED, NOT DRAWN FROM A FORMULA.
   Do NOT hand-build geometry from a description — every hand
   attempt reads "off". The SVG files ARE the spec:
     · /brand/mark/mark.svg            full colour
     · /brand/mark/mark-mono-ink.svg   one colour, no ground
     · /brand/mark/mark-mono-paper.svg reversed — for dark grounds

   IF you must regenerate from a reference image:
     1. vtracer --mode spline --color_precision 2   (raster → SVG)
     2. svgo to clean · normalise onto a 200×200 artboard
     3. score it:  dssim reference.png output.png   →   aim < 0.01
   AUTHOR marks as flattened <path> fills with HARDCODED hex.
   No CSS-variable fills. No <mask>. (Chrome print-to-PDF drops both.) */`}</pre>
        </div>
      </section>

      {/* ── Applications ── */}
      <section className="reveal wrap last">
        <div className="secnum">04</div>
        <h2>In the wild</h2>
        <p className="lead">One system, applied everywhere — so it's recognised at a glance.</p>
      </section>
    </main>
  )
}

const CSS = `
  .bb{ background:var(--paper); color:var(--ink); font-family:var(--sans); line-height:1.55; }
  .bb h1,.bb h2{ font-family:var(--serif); font-weight:600; letter-spacing:-.01em; margin:0; }
  .bb .eyebrow{ font-family:var(--mono); font-size:11px; letter-spacing:.2em; text-transform:uppercase; color:var(--accent-deep); }
  .bb .bleed{ width:100vw; margin-left:calc(50% - 50vw); }
  .bb .cover{ min-height:80vh; display:flex; align-items:center; padding:0 8vw; background:var(--accent); color:#fff; }
  .bb .cover h1{ color:#fff; font-size:14vw; line-height:.95; margin:.1em 0; }
  .bb .cover .eyebrow{ color:rgba(255,255,255,.8); }
  .bb .cover .sub{ font-family:var(--serif); font-style:italic; font-size:20px; max-width:32ch; }
  .bb .wrap{ max-width:960px; margin:0 auto; padding:9vh 24px; }
  .bb .secnum{ font-family:var(--mono); color:var(--accent); font-size:13px; letter-spacing:.1em; }
  .bb h2{ font-size:42px; margin:.15em 0 .1em; }
  .bb .lead{ color:var(--ink-soft); font-size:16px; max-width:52ch; }
  .bb .bands{ display:grid; grid-template-columns:1fr 1fr 1fr; gap:10px; margin-top:24px; }
  .bb .band{ height:150px; border-radius:14px; padding:16px; display:flex; align-items:flex-end; font-family:var(--mono); font-size:13px; }
  .bb .band span{ display:block; opacity:.7; }
  .bb .type-row{ display:flex; gap:24px; align-items:baseline; padding:18px 0; border-bottom:1px solid var(--line); }
  .bb .role{ flex:0 0 120px; font-family:var(--mono); font-size:11px; letter-spacing:.08em; text-transform:uppercase; color:var(--ink-faint); }
  .bb .logo-stage{ margin-top:24px; background:var(--paper-2); border:1px solid var(--line); border-radius:20px; height:280px; display:flex; align-items:center; justify-content:center; }
  .bb .mark-how{ margin-top:20px; border:1px solid var(--line); border-radius:18px; background:var(--card); padding:20px 22px; }
  .bb .mini-label{ font-family:var(--mono); font-size:11px; letter-spacing:.14em; text-transform:uppercase; color:var(--accent-deep); margin:0 0 12px; }
  .bb .mark-read{ font-size:15px; line-height:1.55; color:var(--ink-soft); margin:0 0 14px; }
  .bb .mark-read b{ color:var(--ink); font-weight:600; }
  .bb .mark-parts{ list-style:none; margin:0 0 16px; padding:0; display:flex; flex-direction:column; gap:8px; }
  .bb .mark-parts li{ font-size:14px; color:var(--ink-soft); }
  .bb .mark-parts li span{ display:inline-block; min-width:96px; font-family:var(--mono); font-size:11px; letter-spacing:.1em; text-transform:uppercase; color:var(--accent-deep); }
  .bb .code{ font-family:var(--mono); font-size:12px; line-height:1.6; color:var(--ink); white-space:pre-wrap; margin:0; background:var(--paper-2); border-radius:12px; padding:14px 16px; overflow-x:auto; }
  .bb .last{ padding-bottom:16vh; }
  .bb .reveal{ opacity:0; transform:translateY(22px); transition:opacity .7s ease, transform .7s ease; }
  .bb .reveal.in{ opacity:1; transform:none; }
  @media (max-width:640px){ .bb .cover h1{ font-size:22vw; } .bb .bands{ grid-template-columns:1fr; } }
`
