import React from 'react';

interface DemoShellProps {
  stage: React.ReactNode;
  code: string;
  onRun: () => void;
  runLabel?: string;
}

export function DemoShell({ stage, code, onRun, runLabel = 'Run animatie' }: DemoShellProps) {
  return (
    <div
      style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        border: '1px solid var(--border)', borderRadius: 'var(--radius)',
        overflow: 'hidden',
      }}
    >
      {/* Stage */}
      <div
        className="demo-stage-bg"
        style={{
          minHeight: '340px', display: 'flex',
          alignItems: 'center', justifyContent: 'center',
          padding: '48px', position: 'relative',
        }}
      >
        {stage}
      </div>

      {/* Code */}
      <div
        style={{
          background: '#0d1117', padding: '28px 28px 20px',
          display: 'flex', flexDirection: 'column', gap: '16px',
          borderLeft: '1px solid var(--border)',
        }}
      >
        <pre
          style={{
            fontFamily: 'var(--font-mono)', fontSize: '13px',
            lineHeight: '1.85', color: '#8b949e',
            overflowX: 'auto', flex: 1,
            whiteSpace: 'pre',
          }}
          dangerouslySetInnerHTML={{ __html: code }}
        />
        <button
          onClick={onRun}
          style={{
            alignSelf: 'flex-start', padding: '9px 18px',
            background: 'rgba(109,40,217,0.18)',
            border: '1px solid rgba(109,40,217,0.4)',
            color: '#a78bfa', borderRadius: '7px',
            fontFamily: 'var(--font-mono)', fontSize: '13px',
            cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px',
            transition: 'background 0.2s, transform 0.15s',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLButtonElement).style.background = 'rgba(109,40,217,0.32)';
            (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-1px)';
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLButtonElement).style.background = 'rgba(109,40,217,0.18)';
            (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)';
          }}
        >
          <span style={{ fontSize: '10px' }}>▶</span> {runLabel}
        </button>
      </div>
    </div>
  );
}
