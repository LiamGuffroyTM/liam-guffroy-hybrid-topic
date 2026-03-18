'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/demos/basics',    label: 'Basics' },
  { href: '/demos/stagger',   label: 'Stagger' },
  { href: '/demos/keyframes', label: 'Keyframes' },
  { href: '/demos/svg',       label: 'SVG' },
  { href: '/demos/timeline',  label: 'Timeline' },
  { href: '/demos/scroll',    label: 'Scroll' },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <nav
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: '0 40px', height: '60px',
        display: 'flex', alignItems: 'center', gap: '8px',
        background: 'rgba(8,8,16,0.85)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <Link
        href="/"
        style={{
          fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '17px',
          color: 'var(--text)', textDecoration: 'none', letterSpacing: '-0.5px',
          marginRight: '24px', flexShrink: 0,
        }}
      >
        anime<span style={{ color: 'var(--accent-light)' }}>.</span>js
      </Link>

      {links.map(({ href, label }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            style={{
              fontFamily: 'var(--font-display)', fontWeight: 600,
              fontSize: '12px', letterSpacing: '0.5px', textTransform: 'uppercase',
              color: active ? 'var(--text)' : 'var(--text-muted)',
              textDecoration: 'none', padding: '6px 12px', borderRadius: '6px',
              background: active ? 'var(--surface2)' : 'transparent',
              border: active ? '1px solid var(--border2)' : '1px solid transparent',
              transition: 'all 0.15s',
            }}
          >
            {label}
          </Link>
        );
      })}

      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <span
          style={{
            fontFamily: 'var(--font-mono)', fontSize: '11px',
            color: 'var(--text-muted)',
            background: 'var(--surface)', border: '1px solid var(--border)',
            padding: '4px 10px', borderRadius: '5px',
          }}
        >
          v4.3.6
        </span>
      </div>
    </nav>
  );
}
