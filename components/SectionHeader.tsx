interface SectionHeaderProps {
  index: string;
  title: string;
  description: string;
}

export function SectionHeader({ index, title, description }: SectionHeaderProps) {
  return (
    <div style={{ marginBottom: '48px' }}>
      <div
        style={{
          fontFamily: 'var(--font-mono)', fontSize: '11px',
          color: 'var(--accent-light)', letterSpacing: '3px',
          textTransform: 'uppercase', marginBottom: '12px',
          display: 'flex', alignItems: 'center', gap: '12px',
        }}
      >
        {index}
        <span style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
      </div>
      <h2
        style={{
          fontFamily: 'var(--font-display)', fontWeight: 800,
          fontSize: 'clamp(28px, 3.5vw, 44px)', letterSpacing: '-1.5px',
          marginBottom: '14px', lineHeight: 1.1,
        }}
      >
        {title}
      </h2>
      <p style={{ color: 'var(--text-muted)', maxWidth: '540px', fontSize: '15px' }}>
        {description}
      </p>
    </div>
  );
}
