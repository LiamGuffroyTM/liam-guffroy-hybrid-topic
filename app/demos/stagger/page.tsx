'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import { DemoShell } from '@/components/DemoShell';
import { SectionHeader } from '@/components/SectionHeader';
import { ControlPanel, Control } from '@/components/ControlPanel';

const EASING_OPTIONS = [
  { label: 'easeOutElastic', value: 'easeOutElastic(1, .6)' },
  { label: 'easeOutExpo',    value: 'easeOutExpo' },
  { label: 'easeOutBounce',  value: 'easeOutBounce' },
  { label: 'easeInOutQuad',  value: 'easeInOutQuad' },
  { label: 'linear',         value: 'linear' },
];

const FROM_OPTIONS = [
  { label: 'first',  value: 'first' },
  { label: 'last',   value: 'last' },
  { label: 'center', value: 'center' },
  { label: 'random', value: 'random' },
];

interface Params {
  delay:     number;
  duration:  number;
  ease:      string;
  from:      string;
  loop:      boolean;
  alternate: boolean;
}

const DEFAULTS: Params = {
  delay: 60, duration: 600, ease: 'easeOutElastic(1, .6)',
  from: 'first', loop: true, alternate: true,
};

const COLS = 5;
const ROWS = 3;
const DOTS = COLS * ROWS;

function buildCode(p: Params) {
  const fromStr = p.from === 'first' ? '' : `, { from: '${p.from}' }`;
  return `<span style="color:#ff7b72">import</span> { <span style="color:#d2a8ff">animate</span>, <span style="color:#d2a8ff">stagger</span> } <span style="color:#ff7b72">from</span> <span style="color:#a5d6ff">'animejs'</span>;

<span style="color:#d2a8ff">animate</span>(<span style="color:#a5d6ff">'.dot'</span>, {
  <span style="color:#79c0ff">scale</span>:        [<span style="color:#f2cc60">0</span>, <span style="color:#f2cc60">1</span>],
  <span style="color:#79c0ff">opacity</span>:      [<span style="color:#f2cc60">0</span>, <span style="color:#f2cc60">1</span>],
  <span style="color:#79c0ff">borderRadius</span>: [<span style="color:#a5d6ff">'50%'</span>, <span style="color:#a5d6ff">'10px'</span>],
  <span style="color:#79c0ff">duration</span>:     <span style="color:#f2cc60">${p.duration}</span>,
  <span style="color:#79c0ff">delay</span>:        <span style="color:#d2a8ff">stagger</span>(<span style="color:#f2cc60">${p.delay}</span>${fromStr}),
  <span style="color:#79c0ff">ease</span>:        <span style="color:#a5d6ff">'${p.ease}'</span>,
  <span style="color:#79c0ff">loop</span>:         <span style="color:#ff7b72">${p.loop}</span>,
  <span style="color:#79c0ff">alternate</span>:   <span style="color:#ff7b72">${p.alternate}</span>,
});`;
}

export default function StaggerPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<ReturnType<typeof animate> | null>(null);
  const [params, setParams] = useState<Params>(DEFAULTS);

  const runAnimation = useCallback((p: Params = params) => {
    animRef.current?.pause();
    if (!containerRef.current) return;
    const dots = containerRef.current.querySelectorAll<HTMLElement>('.dot');
    dots.forEach(d => {
      d.style.opacity = '0';
      d.style.transform = 'scale(0)';
      d.style.borderRadius = '50%';
    });
    requestAnimationFrame(() => {
      const fromVal = p.from === 'first' ? undefined : p.from as 'last' | 'center' | 'random';
      animRef.current = animate('.dot', {
        scale:        [0, 1],
        opacity:      [0, 1],
        borderRadius: ['50%', '10px'],
        duration:     p.duration,
        delay:        fromVal ? stagger(p.delay, { from: fromVal }) : stagger(p.delay),
        ease:         p.ease,
        loop:         p.loop,
        alternate:    p.alternate,
      });
    });
  }, [params]);

  useEffect(() => { runAnimation(DEFAULTS); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  function handleChange(key: string, value: number | string | boolean) {
    setParams(prev => ({ ...prev, [key]: value }));
  }

  const controls: Control[] = [
    { type: 'slider',      key: 'delay',     label: 'Stagger delay', min: 10,  max: 300, step: 10,  value: params.delay,    unit: 'ms' },
    { type: 'slider',      key: 'duration',  label: 'Duration',      min: 100, max: 2000,step: 50,  value: params.duration, unit: 'ms' },
    { type: 'select',      key: 'ease',      label: 'Easing',        options: EASING_OPTIONS, value: params.ease },
    { type: 'buttongroup', key: 'from',      label: 'From',          options: FROM_OPTIONS,   value: params.from },
    { type: 'toggle',      key: 'loop',      label: 'Loop',          value: params.loop },
    { type: 'toggle',      key: 'alternate', label: 'Alternate',     value: params.alternate },
  ];

  return (
    <div style={{ paddingTop: '80px' }}>
      <section style={{ padding: '80px 80px' }}>
        <SectionHeader
          index="02 — Stagger"
          title="stagger()"
          description="Laat meerdere elementen na elkaar animeren. Verander de delay, richting en easing live met de controls hieronder."
        />

        <DemoShell
          stage={
            <div
              ref={containerRef}
              style={{ display: 'grid', gridTemplateColumns: `repeat(${COLS}, 1fr)`, gap: '12px' }}
            >
              {Array.from({ length: DOTS }).map((_, i) => (
                <div
                  key={i}
                  className="dot"
                  style={{
                    width: '40px', height: '40px',
                    background: `hsl(${(i / DOTS) * 200 + 240}deg, 70%, 60%)`,
                    borderRadius: '50%', opacity: 0,
                  }}
                />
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
