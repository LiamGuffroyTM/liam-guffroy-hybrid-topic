'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createTimeline } from 'animejs';
import { DemoShell } from '@/components/DemoShell';
import { SectionHeader } from '@/components/SectionHeader';
import { ControlPanel, Control } from '@/components/ControlPanel';

const EASING_OPTIONS = [
  { label: 'easeOutExpo',    value: 'easeOutExpo' },
  { label: 'easeOutElastic', value: 'easeOutElastic(1, .6)' },
  { label: 'easeOutBounce',  value: 'easeOutBounce' },
  { label: 'easeInOutQuad',  value: 'easeInOutQuad' },
  { label: 'linear',         value: 'linear' },
];

interface Params {
  duration:  number;
  overlap:   number;
  distance:  number;
  ease:      string;
  loop:      boolean;
}

const DEFAULTS: Params = { duration: 500, overlap: 300, distance: 200, ease: 'easeOutExpo', loop: false };

const bars = [
  { cls: 'tl-bar-1', label: '01 — Navigatie inschuift',   bg: 'rgba(124,58,237,0.2)',  border: 'rgba(124,58,237,0.4)',  text: '#a78bfa' },
  { cls: 'tl-bar-2', label: '02 — Hero titel verschijnt',  bg: 'rgba(6,182,212,0.15)',  border: 'rgba(6,182,212,0.35)',  text: '#67e8f9' },
  { cls: 'tl-bar-3', label: '03 — Subtekst invaagt',       bg: 'rgba(245,158,11,0.15)', border: 'rgba(245,158,11,0.3)',  text: '#fcd34d' },
  { cls: 'tl-bar-4', label: '04 — CTA knoppen verschijnen',bg: 'rgba(16,185,129,0.15)', border: 'rgba(16,185,129,0.3)',  text: '#6ee7b7' },
];

function buildCode(p: Params) {
  return `<span style="color:#ff7b72">import</span> { <span style="color:#d2a8ff">createTimeline</span> } <span style="color:#ff7b72">from</span> <span style="color:#a5d6ff">'animejs'</span>;

<span style="color:#ff7b72">const</span> tl = <span style="color:#d2a8ff">createTimeline</span>({
  <span style="color:#79c0ff">defaults</span>: { <span style="color:#79c0ff">ease</span>: <span style="color:#a5d6ff">'${p.ease}'</span>, <span style="color:#79c0ff">duration</span>: <span style="color:#f2cc60">${p.duration}</span> },
  <span style="color:#79c0ff">loop</span>: <span style="color:#ff7b72">${p.loop}</span>,
});

<span style="color:#484f58">// '-=${p.overlap}' = ${p.overlap}ms voor einde vorige start</span>
tl
  .<span style="color:#d2a8ff">add</span>(<span style="color:#a5d6ff">'.tl-bar-1'</span>, { <span style="color:#79c0ff">translateX</span>: [-<span style="color:#f2cc60">${p.distance}</span>, <span style="color:#f2cc60">0</span>], <span style="color:#79c0ff">opacity</span>: [<span style="color:#f2cc60">0</span>,<span style="color:#f2cc60">1</span>] })
  .<span style="color:#d2a8ff">add</span>(<span style="color:#a5d6ff">'.tl-bar-2'</span>, { <span style="color:#79c0ff">translateX</span>: [-<span style="color:#f2cc60">${p.distance}</span>, <span style="color:#f2cc60">0</span>], <span style="color:#79c0ff">opacity</span>: [<span style="color:#f2cc60">0</span>,<span style="color:#f2cc60">1</span>] }, <span style="color:#a5d6ff">'-=${p.overlap}'</span>)
  .<span style="color:#d2a8ff">add</span>(<span style="color:#a5d6ff">'.tl-bar-3'</span>, { <span style="color:#79c0ff">translateX</span>: [-<span style="color:#f2cc60">${p.distance}</span>, <span style="color:#f2cc60">0</span>], <span style="color:#79c0ff">opacity</span>: [<span style="color:#f2cc60">0</span>,<span style="color:#f2cc60">1</span>] }, <span style="color:#a5d6ff">'-=${p.overlap}'</span>)
  .<span style="color:#d2a8ff">add</span>(<span style="color:#a5d6ff">'.tl-bar-4'</span>, { <span style="color:#79c0ff">translateX</span>: [-<span style="color:#f2cc60">${p.distance}</span>, <span style="color:#f2cc60">0</span>], <span style="color:#79c0ff">opacity</span>: [<span style="color:#f2cc60">0</span>,<span style="color:#f2cc60">1</span>] }, <span style="color:#a5d6ff">'-=${p.overlap}'</span>);`;
}

export default function TimelinePage() {
  const tlRef = useRef<ReturnType<typeof createTimeline> | null>(null);
  const [params, setParams] = useState<Params>(DEFAULTS);

  const runAnimation = useCallback((p: Params = params) => {
    tlRef.current?.pause();
    bars.forEach(({ cls }) => {
      document.querySelectorAll<HTMLElement>(`.${cls}`).forEach(el => {
        el.style.transform = `translateX(-${p.distance}px)`;
        el.style.opacity = '0';
      });
    });
    setTimeout(() => {
      const tl = createTimeline({
        defaults: { ease: p.ease, duration: p.duration },
        loop: p.loop,
      });
      tl
        .add('.tl-bar-1', { translateX: [-p.distance, 0], opacity: [0, 1] })
        .add('.tl-bar-2', { translateX: [-p.distance, 0], opacity: [0, 1] }, `-=${p.overlap}`)
        .add('.tl-bar-3', { translateX: [-p.distance, 0], opacity: [0, 1] }, `-=${p.overlap}`)
        .add('.tl-bar-4', { translateX: [-p.distance, 0], opacity: [0, 1] }, `-=${p.overlap}`);
      tlRef.current = tl;
    }, 50);
  }, [params]);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { runAnimation(DEFAULTS); }, []);

  function handleChange(key: string, value: number | string | boolean) {
    setParams(prev => ({ ...prev, [key]: value }));
  }

  const controls: Control[] = [
    { type: 'slider', key: 'duration', label: 'Duur per stap',   min: 100, max: 1500, step: 50,  value: params.duration, unit: 'ms' },
    { type: 'slider', key: 'overlap',  label: 'Overlap (-=)',     min: 0,   max: 800,  step: 25,  value: params.overlap,  unit: 'ms' },
    { type: 'slider', key: 'distance', label: 'Inschuif afstand', min: 40,  max: 400,  step: 20,  value: params.distance, unit: 'px' },
    { type: 'select', key: 'ease',     label: 'Easing',           options: EASING_OPTIONS, value: params.ease },
    { type: 'toggle', key: 'loop',     label: 'Loop',             value: params.loop },
  ];

  return (
    <div style={{ paddingTop: '80px' }}>
      <section style={{ padding: '80px 80px' }}>
        <SectionHeader
          index="05 — Timeline"
          title="createTimeline()"
          description="Speel animaties na elkaar of overlappend af. Verander de overlap om de animaties meer of minder te laten overlappen."
        />

        <DemoShell
          stage={
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%', maxWidth: '300px' }}>
              {bars.map(({ cls, label, bg, border, text }) => (
                <div
                  key={cls}
                  className={cls}
                  style={{
                    height: '44px', borderRadius: '8px',
                    background: bg, border: `1px solid ${border}`,
                    display: 'flex', alignItems: 'center', padding: '0 16px',
                    fontFamily: 'var(--font-mono)', fontSize: '12px', color: text,
                    opacity: 0, whiteSpace: 'nowrap',
                    transform: `translateX(-${params.distance}px)`,
                  }}
                >
                  {label}
                </div>
              ))}
            </div>
          }
          code={buildCode(params)}
          onRun={() => runAnimation(params)}
        />

        <ControlPanel
          controls={controls}
          onChange={handleChange}
          onRun={() => runAnimation(params)}
          onReset={() => { setParams(DEFAULTS); runAnimation(DEFAULTS); }}
        />
      </section>
    </div>
  );
}
