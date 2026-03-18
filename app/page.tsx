import Link from 'next/link';
import { DemoCardGrid } from '@/components/DemoCardGrid';

const demos = [
  {
    href: '/demos/basics',
    index: '01',
    label: 'animate()',
    description: 'De kernfunctie. Animeer elk CSS-property met easing, duur en delay.',
    color: '#7c3aed',
    glow: 'rgba(124,58,237,0.12)',
  },
  {
    href: '/demos/stagger',
    index: '02',
    label: 'stagger()',
    description: 'Laat meerdere elementen na elkaar animeren met een instelbare vertraging.',
    color: '#06b6d4',
    glow: 'rgba(6,182,212,0.08)',
  },
  {
    href: '/demos/keyframes',
    index: '03',
    label: 'keyframes',
    description: 'Definieer meerdere tussenstappen in één animatie, elk met eigen easing.',
    color: '#f59e0b',
    glow: 'rgba(245,158,11,0.08)',
  },
  {
    href: '/demos/svg',
    index: '04',
    label: 'SVG drawing',
    description: 'Teken SVG-paden via strokeDashoffset. Het spectaculairste Anime.js-effect.',
    color: '#10b981',
    glow: 'rgba(16,185,129,0.08)',
  },
  {
    href: '/demos/timeline',
    index: '05',
    label: 'createTimeline()',
    description: 'Speel animaties na elkaar of overlappend af voor complexe sequenties.',
    color: '#f43f5e',
    glow: 'rgba(244,63,94,0.08)',
  },
  {
    href: '/demos/scroll',
    index: '06',
    label: 'Scroll animaties',
    description: 'Animaties starten zodra elementen in beeld komen via IntersectionObserver.',
    color: '#8b5cf6',
    glow: 'rgba(139,92,246,0.08)',
  },
];

const setupSteps = [
  {
    n: '01',
    title: 'Project aanmaken',
    cmd: 'npx create-next-app@14 naam-achternaam-hybrid-topic \\\n  --typescript --app --tailwind \\\n  --eslint --no-src-dir --yes',
  },
  {
    n: '02',
    title: 'Anime.js installeren',
    cmd: 'cd naam-achternaam-hybrid-topic\nnpm install animejs',
    note: '⚠ v4 API verschil: easing → ease',
  },
  {
    n: '03',
    title: "'use client' directive",
    cmd: "'use client';\nimport { animate } from 'animejs';\nimport { useRef, useEffect } from 'react';",
    note: 'Vereist in elk component dat Anime.js gebruikt',
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ── */}
      <section
        style={{
          minHeight: '100vh',
          display: 'flex', flexDirection: 'column',
          justifyContent: 'center', padding: '80px 80px 60px',
          position: 'relative', overflow: 'hidden',
        }}
      >
        <div style={{
          position: 'absolute', top: '-80px', right: '-80px',
          width: '500px', height: '500px', borderRadius: '50%',
          background: 'var(--accent)', filter: 'blur(120px)', opacity: 0.07,
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: '0', left: '60px',
          width: '380px', height: '380px', borderRadius: '50%',
          background: 'var(--cyan-light)', filter: 'blur(100px)', opacity: 0.05,
          pointerEvents: 'none',
        }} />

        <p style={{
          fontFamily: 'var(--font-mono)', fontSize: '12px',
          color: 'var(--cyan-light)',
          background: 'rgba(6,182,212,0.08)',
          border: '1px solid rgba(6,182,212,0.2)',
          padding: '6px 14px', borderRadius: '6px',
          display: 'inline-block', marginBottom: '32px',
        }}>
          {'// npm install animejs  ·  v4.3.6  ·  MIT'}
        </p>

        <h1 style={{
          fontFamily: 'var(--font-display)', fontWeight: 800,
          fontSize: 'clamp(60px, 9vw, 120px)',
          letterSpacing: '-4px', lineHeight: 0.92,
          marginBottom: '36px',
        }}>
          Anime<span style={{ color: 'var(--accent-light)' }}>.</span>js<br />
          <span style={{ color: 'var(--text-muted)' }}>in Next.js</span>
        </h1>

        <p style={{
          fontSize: '18px', color: 'var(--text-muted)',
          maxWidth: '500px', lineHeight: 1.65, marginBottom: '48px',
        }}>
          Leer animaties maken met{' '}
          <strong style={{ color: 'var(--text)' }}>Anime.js v4</strong> in een{' '}
          <strong style={{ color: 'var(--text)' }}>Next.js App Router</strong> project.
          Kies een demo hieronder om te beginnen.
        </p>

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <Link href="/demos/basics" style={{
            padding: '14px 28px', borderRadius: '8px',
            background: 'var(--accent-light)', color: '#fff',
            fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '14px',
            textDecoration: 'none',
            boxShadow: '0 4px 24px rgba(124,58,237,0.35)',
          }}>
            ▶ Start met demo 01
          </Link>
          <a href="https://animejs.com/documentation" target="_blank" rel="noopener noreferrer"
            style={{
              padding: '14px 28px', borderRadius: '8px',
              background: 'transparent', color: 'var(--text)',
              fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '14px',
              textDecoration: 'none', border: '1px solid var(--border2)',
            }}>
            Documentatie →
          </a>
        </div>
      </section>

      {/* ── Setup ── */}
      <section style={{ padding: '80px 80px', borderTop: '1px solid var(--border)' }}>
        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: '11px',
          color: 'var(--accent-light)', letterSpacing: '3px',
          textTransform: 'uppercase', marginBottom: '40px',
          display: 'flex', alignItems: 'center', gap: '12px',
        }}>
          00 — Setup
          <span style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2px' }}>
          {setupSteps.map(({ n, title, cmd, note }) => (
            <div key={n} style={{ background: 'var(--surface)', padding: '32px', borderTop: '2px solid var(--border)' }}>
              <div style={{
                fontFamily: 'var(--font-display)', fontWeight: 800,
                fontSize: '44px', color: 'var(--border2)',
                lineHeight: 1, marginBottom: '18px',
              }}>
                {n}
              </div>
              <h3 style={{
                fontFamily: 'var(--font-display)', fontWeight: 700,
                fontSize: '16px', marginBottom: '16px',
              }}>
                {title}
              </h3>
              <pre style={{
                fontFamily: 'var(--font-mono)', fontSize: '12px',
                color: 'var(--cyan-light)', background: '#0d1117',
                padding: '14px 16px', borderRadius: '7px',
                overflowX: 'auto', lineHeight: 1.7, whiteSpace: 'pre-wrap',
              }}>
                {cmd}
              </pre>
              {note && (
                <p style={{ marginTop: '12px', fontSize: '13px', color: 'var(--text-muted)' }}>
                  {note}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── Demo Cards (client component for hover) ── */}
      <DemoCardGrid demos={demos} />
    </>
  );
}
