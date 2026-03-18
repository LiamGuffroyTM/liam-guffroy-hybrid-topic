'use client';

import React from 'react';

// ── Types ────────────────────────────────────────────────────────────────────

export interface SliderControl {
  type: 'slider';
  key: string;
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  unit?: string;
  format?: (v: number) => string;
}

export interface SelectControl {
  type: 'select';
  key: string;
  label: string;
  options: { label: string; value: string }[];
  value: string;
}

export interface ToggleControl {
  type: 'toggle';
  key: string;
  label: string;
  value: boolean;
}

export interface ButtonGroupControl {
  type: 'buttongroup';
  key: string;
  label: string;
  options: { label: string; value: string }[];
  value: string;
}

export type Control =
  | SliderControl
  | SelectControl
  | ToggleControl
  | ButtonGroupControl;

interface ControlPanelProps {
  controls: Control[];
  onChange: (key: string, value: number | string | boolean) => void;
  onRun: () => void;
  onReset?: () => void;
}

// ── Helpers ──────────────────────────────────────────────────────────────────

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span style={{
      fontFamily: 'var(--font-mono)', fontSize: '11px',
      color: 'var(--text-muted)', letterSpacing: '0.5px',
      textTransform: 'uppercase',
    }}>
      {children}
    </span>
  );
}

function Value({ children }: { children: React.ReactNode }) {
  return (
    <span style={{
      fontFamily: 'var(--font-mono)', fontSize: '12px',
      color: 'var(--cyan-light)', minWidth: '52px', textAlign: 'right',
    }}>
      {children}
    </span>
  );
}

// ── Sub-controls ─────────────────────────────────────────────────────────────

function SliderRow({ ctrl, onChange }: { ctrl: SliderControl; onChange: (key: string, v: number) => void }) {
  const display = ctrl.format ? ctrl.format(ctrl.value) : `${ctrl.value}${ctrl.unit ?? ''}`;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Label>{ctrl.label}</Label>
        <Value>{display}</Value>
      </div>
      <input
        type="range"
        min={ctrl.min}
        max={ctrl.max}
        step={ctrl.step}
        value={ctrl.value}
        onChange={e => onChange(ctrl.key, parseFloat(e.target.value))}
        style={{
          width: '100%', height: '4px', borderRadius: '2px',
          appearance: 'none', WebkitAppearance: 'none',
          background: `linear-gradient(to right, var(--accent-light) 0%, var(--accent-light) ${((ctrl.value - ctrl.min) / (ctrl.max - ctrl.min)) * 100}%, var(--border2) ${((ctrl.value - ctrl.min) / (ctrl.max - ctrl.min)) * 100}%, var(--border2) 100%)`,
          cursor: 'pointer', outline: 'none', border: 'none',
        }}
      />
    </div>
  );
}

function SelectRow({ ctrl, onChange }: { ctrl: SelectControl; onChange: (key: string, v: string) => void }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <Label>{ctrl.label}</Label>
      <select
        value={ctrl.value}
        onChange={e => onChange(ctrl.key, e.target.value)}
        style={{
          width: '100%', padding: '8px 12px',
          background: 'var(--bg)', border: '1px solid var(--border2)',
          borderRadius: '6px', color: 'var(--text)',
          fontFamily: 'var(--font-mono)', fontSize: '12px',
          cursor: 'pointer', outline: 'none',
        }}
      >
        {ctrl.options.map(o => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  );
}

function ToggleRow({ ctrl, onChange }: { ctrl: ToggleControl; onChange: (key: string, v: boolean) => void }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Label>{ctrl.label}</Label>
      <button
        onClick={() => onChange(ctrl.key, !ctrl.value)}
        style={{
          width: '44px', height: '24px', borderRadius: '12px',
          background: ctrl.value ? 'var(--accent-light)' : 'var(--border2)',
          border: 'none', cursor: 'pointer', position: 'relative',
          transition: 'background 0.2s',
        }}
      >
        <span style={{
          position: 'absolute', top: '3px',
          left: ctrl.value ? '23px' : '3px',
          width: '18px', height: '18px', borderRadius: '50%',
          background: '#fff', transition: 'left 0.2s',
        }} />
      </button>
    </div>
  );
}

function ButtonGroupRow({ ctrl, onChange }: { ctrl: ButtonGroupControl; onChange: (key: string, v: string) => void }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <Label>{ctrl.label}</Label>
      <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
        {ctrl.options.map(o => {
          const active = ctrl.value === o.value;
          return (
            <button
              key={o.value}
              onClick={() => onChange(ctrl.key, o.value)}
              style={{
                padding: '6px 12px', borderRadius: '5px',
                background: active ? 'rgba(109,40,217,0.25)' : 'var(--bg)',
                border: active ? '1px solid rgba(109,40,217,0.6)' : '1px solid var(--border2)',
                color: active ? '#a78bfa' : 'var(--text-muted)',
                fontFamily: 'var(--font-mono)', fontSize: '11px',
                cursor: 'pointer', transition: 'all 0.15s', whiteSpace: 'nowrap',
              }}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

export function ControlPanel({ controls, onChange, onRun, onReset }: ControlPanelProps) {
  return (
    <div style={{
      background: 'var(--surface)', border: '1px solid var(--border)',
      borderRadius: 'var(--radius)', overflow: 'hidden',
      marginTop: '2px',
    }}>
      {/* Header */}
      <div style={{
        padding: '12px 20px',
        borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <span style={{
          fontFamily: 'var(--font-mono)', fontSize: '11px',
          color: 'var(--text-muted)', letterSpacing: '2px', textTransform: 'uppercase',
        }}>
          ⚙ Controls
        </span>
        <div style={{ display: 'flex', gap: '8px' }}>
          {onReset && (
            <button
              onClick={onReset}
              style={{
                padding: '6px 14px', borderRadius: '5px',
                background: 'transparent',
                border: '1px solid var(--border2)',
                color: 'var(--text-muted)',
                fontFamily: 'var(--font-mono)', fontSize: '11px',
                cursor: 'pointer', transition: 'all 0.15s',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = 'var(--text)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-muted)'; }}
            >
              ↺ Reset
            </button>
          )}
          <button
            onClick={onRun}
            style={{
              padding: '6px 18px', borderRadius: '5px',
              background: 'rgba(109,40,217,0.2)',
              border: '1px solid rgba(109,40,217,0.5)',
              color: '#a78bfa',
              fontFamily: 'var(--font-mono)', fontSize: '11px',
              cursor: 'pointer', transition: 'all 0.15s',
              display: 'flex', alignItems: 'center', gap: '6px',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(109,40,217,0.35)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(109,40,217,0.2)'; }}
          >
            <span style={{ fontSize: '9px' }}>▶</span> Run
          </button>
        </div>
      </div>

      {/* Controls grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
        gap: '1px', background: 'var(--border)',
      }}>
        {controls.map(ctrl => (
          <div key={ctrl.key} style={{ background: 'var(--surface)', padding: '16px 20px' }}>
            {ctrl.type === 'slider' && (
              <SliderRow ctrl={ctrl} onChange={onChange as (k: string, v: number) => void} />
            )}
            {ctrl.type === 'select' && (
              <SelectRow ctrl={ctrl} onChange={onChange as (k: string, v: string) => void} />
            )}
            {ctrl.type === 'toggle' && (
              <ToggleRow ctrl={ctrl} onChange={onChange as (k: string, v: boolean) => void} />
            )}
            {ctrl.type === 'buttongroup' && (
              <ButtonGroupRow ctrl={ctrl} onChange={onChange as (k: string, v: string) => void} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
