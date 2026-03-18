'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';
import { DemoShell } from '@/components/DemoShell';
import { SectionHeader } from '@/components/SectionHeader';
import { ControlPanel, Control } from '@/components/ControlPanel';

const EASING_OPTIONS = [
  { label: 'easeInOutSine',  value: 'easeInOutSine' },
  { label: 'easeInOutQuad',  value: 'easeInOutQuad' },
  { label: 'easeInOutExpo',  value: 'easeInOutExpo' },
  { label: 'linear',         value: 'linear' },
  { label: 'easeOutElastic', value: 'easeOutElastic(1, .4)' },
];

const SHAPE_OPTIONS = [
  { label: 'Ster',    value: 'star' },
  { label: 'Hart',    value: 'heart' },
  { label: 'Pijl',    value: 'arrow' },
];

const SHAPES: Record<string, string> = {
  star:  'M 110 25 L 132 80 L 192 80 L 144 116 L 162 170 L 110 136 L 58 170 L 76 116 L 28 80 L 88 80 Z',
  heart: 'M 110 175 C 60 140 20 110 20 75 C 20 45 45 25 70 25 C 90 25 105 38 110 50 C 115 38 130 25 150 25 C 175 25 200 45 200 75 C 200 110 160 140 110 175 Z',
  arrow: 'M 20 110 L 130 110 L 130 70 L 200 110 L 130 150 L 130 110 M 20 80 L 80 80 M 20 140 L 80 140',
};

interface Params {
  duration:  number;
  ease:      string;
  loop:      boolean;
  alternate: boolean;
  strokeW:   number;
  shape:     string;
}

const DEFAULTS: Params = {
  duration: 2500, ease: 'easeInOutSine', loop: true, alternate: true, strokeW: 2.5, shape: 'star',
};

function buildCode(p: Params) {
  return `<span style="color:#ff7b72">import</span> { <span style="color:#d2a8ff">animate</span> } <span style="color:#ff7b72">from</span> <span style="color:#a5d6ff">'animejs'</span>;

<span style="color:#ff7b72">const</span> len = path.<span style="color:#d2a8ff">getTotalLength</span>();
path.style.strokeDasharray  = len;
path.style.strokeDashoffset = len;

<span style="color:#d2a8ff">animate</span>(path, {
  <span style="color:#79c0ff">strokeDashoffset</span>: [len, <span style="color:#f2cc60">0</span>],
  <span style="color:#79c0ff">duration</span>:         <span style="color:#f2cc60">${p.duration}</span>,
  <span style="color:#79c0ff">ease</span>:            <span style="color:#a5d6ff">'${p.ease}'</span>,
  <span style="color:#79c0ff">loop</span>:             <span style="color:#ff7b72">${p.loop}</span>,
  <span style="color:#79c0ff">alternate</span>:       <span style="color:#ff7b72">${p.alternate}</span>,
});`;
}

export default function SvgPage() {
  const pathRef = useRef<SVGPathElement>(null);
  const animRef = useRef<ReturnType<typeof animate> | null>(null);
  const [params, setParams] = useState<Params>(DEFAULTS);

  const runAnimation = useCallback((p: Params = params) => {
    animRef.current?.pause();
    const path = pathRef.current;
    if (!path) return;
    const len = path.getTotalLength();
    path.style.strokeDasharray  = String(len);
    path.style.strokeDashoffset = String(len);
    animRef.current = animate(path, {
      strokeDashoffset: [len, 0],
      duration:         p.duration,
      ease:             p.ease,
      loop:             p.loop,
      alternate:        p.alternate,
    });
  }, [params]);

  useEffect(() => { runAnimation(DEFAULTS); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Re-run when shape changes
  useEffect(() => {
    requestAnimationFrame(() => runAnimation(params));
  }, [params.shape]); // eslint-disable-line react-hooks/exhaustive-deps

  function handleChange(key: string, value: number | string | boolean) {
    setParams(prev => ({ ...prev, [key]: value }));
  }

  const controls: Control[] = [
    { type: 'slider',      key: 'duration', label: 'Duration',     min: 500,  max: 5000, step: 100, value: params.duration, unit: 'ms' },
    { type: 'slider',      key: 'strokeW',  label: 'Stroke breedte',min: 1,   max: 8,    step: 0.5, value: params.strokeW,  format: v => v.toFixed(1) },
    { type: 'select',      key: 'ease',     label: 'Easing',       options: EASING_OPTIONS, value: params.ease },
    { type: 'buttongroup', key: 'shape',    label: 'Vorm',         options: SHAPE_OPTIONS,  value: params.shape },
    { type: 'toggle',      key: 'loop',     label: 'Loop',         value: params.loop },
    { type: 'toggle',      key: 'alternate',label: 'Alternate',    value: params.alternate },
  ];

  return (
    <div style={{ paddingTop: '80px' }}>
      <section style={{ padding: '80px 80px' }}>
        <SectionHeader
          index="04 — SVG"
          title="SVG drawing animatie"
          description="Het pad tekent zichzelf via strokeDashoffset. Verander de vorm, snelheid en easing live."
        />

        <DemoShell
          stage={
            <svg viewBox="0 0 220 220" style={{ width: '200px', height: '200px' }}>
              <circle cx="110" cy="110" r="100" fill="none" stroke="var(--border2)" strokeWidth="1" />
              <path
                ref={pathRef}
                d={SHAPES[params.shape]}
                fill="none"
                stroke="#06b6d4"
                strokeWidth={params.strokeW}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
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
