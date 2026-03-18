'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';
import { DemoShell } from '@/components/DemoShell';
import { SectionHeader } from '@/components/SectionHeader';
import { ControlPanel, Control } from '@/components/ControlPanel';

const EASING_OPTIONS = [
  { label: 'easeOutElastic', value: 'easeOutElastic(1, .6)' },
  { label: 'easeOutExpo',    value: 'easeOutExpo' },
  { label: 'easeOutBounce',  value: 'easeOutBounce' },
  { label: 'easeInOutQuad',  value: 'easeInOutQuad' },
  { label: 'spring',         value: 'spring(1, 80, 10, 0)' },
  { label: 'linear',         value: 'linear' },
];

interface Params {
  duration:   number;
  translateY: number;
  scale:      number;
  rotate:     number;
  ease:       string;
  loop:       boolean;
}

const DEFAULTS: Params = {
  duration:   900,
  translateY: 40,
  scale:      0.7,
  rotate:     10,
  ease:       'easeOutElastic(1, .6)',
  loop:       false,
};

function buildCode(p: Params) {
  return `<span style="color:#ff7b72">'use client'</span>;
<span style="color:#ff7b72">import</span> { <span style="color:#d2a8ff">animate</span> } <span style="color:#ff7b72">from</span> <span style="color:#a5d6ff">'animejs'</span>;

<span style="color:#d2a8ff">animate</span>(ref.current, {
  <span style="color:#79c0ff">opacity</span>:     [<span style="color:#f2cc60">0</span>, <span style="color:#f2cc60">1</span>],
  <span style="color:#79c0ff">translateY</span>:  [<span style="color:#f2cc60">${p.translateY}</span>, <span style="color:#f2cc60">0</span>],
  <span style="color:#79c0ff">scale</span>:       [<span style="color:#f2cc60">${p.scale}</span>, <span style="color:#f2cc60">1</span>],
  <span style="color:#79c0ff">rotate</span>:      [<span style="color:#a5d6ff">'${p.rotate}deg'</span>, <span style="color:#a5d6ff">'0deg'</span>],
  <span style="color:#79c0ff">duration</span>:    <span style="color:#f2cc60">${p.duration}</span>,
  <span style="color:#79c0ff">ease</span>:        <span style="color:#a5d6ff">'${p.ease}'</span>,
  <span style="color:#79c0ff">loop</span>:        <span style="color:#ff7b72">${p.loop}</span>,
});`;
}

export default function BasicsPage() {
  const boxRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<ReturnType<typeof animate> | null>(null);
  const [params, setParams] = useState<Params>(DEFAULTS);

  const runAnimation = useCallback((p: Params = params) => {
    animRef.current?.pause();
    if (!boxRef.current) return;
    boxRef.current.style.opacity = '0';
    boxRef.current.style.transform = '';
    // tiny delay so reset is visible
    requestAnimationFrame(() => {
      animRef.current = animate(boxRef.current!, {
        opacity:    [0, 1],
        translateY: [p.translateY, 0],
        scale:      [p.scale, 1],
        rotate:     [`${p.rotate}deg`, '0deg'],
        duration:   p.duration,
        ease:       p.ease,
        loop:       p.loop,
      });
    });
  }, [params]);

  useEffect(() => { runAnimation(DEFAULTS); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  function handleChange(key: string, value: number | string | boolean) {
    setParams(prev => ({ ...prev, [key]: value }));
  }

  const controls: Control[] = [
    { type: 'slider',      key: 'duration',   label: 'Duration',    min: 100,  max: 3000, step: 50,  value: params.duration,   unit: 'ms' },
    { type: 'slider',      key: 'translateY', label: 'TranslateY',  min: 0,    max: 120,  step: 5,   value: params.translateY, unit: 'px' },
    { type: 'slider',      key: 'scale',      label: 'Scale (from)',min: 0.1,  max: 1,    step: 0.05,value: params.scale,      format: v => v.toFixed(2) },
    { type: 'slider',      key: 'rotate',     label: 'Rotate (from)',min: 0,   max: 180,  step: 5,   value: params.rotate,     unit: '°' },
    { type: 'select',      key: 'ease',       label: 'Easing',      options: EASING_OPTIONS, value: params.ease },
    { type: 'toggle',      key: 'loop',       label: 'Loop',        value: params.loop },
  ];

  return (
    <div style={{ paddingTop: '80px' }}>
      <section style={{ padding: '80px 80px' }}>
        <SectionHeader
          index="01 — Basisanimatie"
          title="animate()"
          description="De kernfunctie van Anime.js. Pas de controls aan en klik Run om het effect live te zien. De code update mee."
        />

        <DemoShell
          stage={
            <div
              ref={boxRef}
              style={{
                width: '88px', height: '88px',
                background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
                borderRadius: '18px',
                boxShadow: '0 8px 40px rgba(124,58,237,0.45)',
                opacity: 0,
              }}
            />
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
