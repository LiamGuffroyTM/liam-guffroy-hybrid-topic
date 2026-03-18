'use client';

import Link from 'next/link';
import { useState } from 'react';

interface Demo {
  href: string;
  index: string;
  label: string;
  description: string;
  color: string;
  glow: string;
}

export function DemoCardGrid({ demos }: { demos: Demo[] }) {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section style={{ padding: '80px 80px 120px', borderTop: '1px solid var(--border)' }}>
      <div style={{
        fontFamily: 'var(--font-mono)', fontSize: '11px',
        color: 'var(--accent-light)', letterSpacing: '3px',
        textTransform: 'uppercase', marginBottom: '40px',
        display: 'flex', alignItems: 'center', gap: '12px',
      }}>
        Demo overzicht
        <span style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
      </div>

      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '1px', background: 'var(--border)',
        border: '1px solid var(--border)', borderRadius: 'var(--radius)',
        overflow: 'hidden',
      }}>
        {demos.map(({ href, index, label, description, color, glow }) => (
          <Link
            key={href}
            href={href}
            onMouseEnter={() => setHovered(href)}
            onMouseLeave={() => setHovered(null)}
            style={{
              background: hovered === href ? 'var(--surface2)' : 'var(--surface)',
              padding: '36px', textDecoration: 'none', display: 'block',
              transition: 'background 0.18s',
            }}
          >
            <div style={{
              display: 'flex', alignItems: 'center',
              justifyContent: 'space-between', marginBottom: '20px',
            }}>
              <span style={{
                fontFamily: 'var(--font-mono)', fontSize: '11px',
                color: color, background: glow,
                border: `1px solid ${color}44`,
                padding: '3px 10px', borderRadius: '4px',
              }}>
                {index}
              </span>
              <span style={{
                color: hovered === href ? color : 'var(--text-subtle)',
                fontSize: '18px',
                transform: hovered === href ? 'translateX(3px)' : 'translateX(0)',
                display: 'inline-block',
                transition: 'all 0.18s',
              }}>
                →
              </span>
            </div>
            <h3 style={{
              fontFamily: 'var(--font-display)', fontWeight: 700,
              fontSize: '20px', marginBottom: '10px', color: 'var(--text)',
            }}>
              {label}
            </h3>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              {description}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
