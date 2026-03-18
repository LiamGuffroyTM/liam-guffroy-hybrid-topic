'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';
import { DemoShell } from '@/components/DemoShell';
import { SectionHeader } from '@/components/SectionHeader';
import { ControlPanel, Control } from '@/components/ControlPanel';

const EASING_OPTIONS = [
  { label: 'easeInOutQuad',   value: 'easeInOutQuad' },
  { label: 'easeInOutCubic',  value: 'easeInOutCubic' },
  { label: 'easeOutElastic',  value: 'easeOutElastic(1, .6)' },
  { label: 'easeOutBounce',   value: 'easeOutBounce' },
  { label: 'linear',          value: 'linear' },
];

interface Params {
  distance:  number;
  height:    number;
  scalePeak: number;
  speed:     number;
  ease:      string;
  loop:      boolean;
}

const DEFAULTS: Params = {
  distance: 80, height: 70, scalePeak: 1.4, speed: 400, ease: 'easeInOutQuad', loop: true,
};

function buildCode(p: Params) {
  return `<span style="color:#ff7b72">import</span> { <span style="color:#d2a8ff">animate</span> } <span style="color:#ff7b72">from</span> <span style="color:#a5d6ff">'animejs'</span>;

<span style="color:#d2a8ff">animate</span>(ref.current, {
  <span style="color:#79c0ff">keyframes</span>: [
    { <span style="color:#79c0ff">x</span>:   <span style="color:#f2cc60">0</span>,    <span style="color:#79c0ff">y</span>: <span style="color:#f2cc60">0</span>,          <span style="color:#79c0ff">scale</span>: <span style="color:#f2cc60">1</span>,              <span style="color:#79c0ff">duration</span>: <span style="color:#f2cc60">${p.speed}</span> },
    { <span style="color:#79c0ff">x</span>:   <span style="color:#f2cc60">${p.distance}</span>,  <span style="color:#79c0ff">y</span>: <span style="color:#f2cc60">0</span>,          <span style="color:#79c0ff">scale</span>: <span style="color:#f2cc60">${p.scalePeak}</span>,  <span style="color:#79c0ff">duration</span>: <span style="color:#f2cc60">${p.speed}</span> },
    { <span style="color:#79c0ff">x</span>:   <span style="color:#f2cc60">${p.distance}</span>,  <span style="color:#79c0ff">y</span>: <span style="color:#f2cc60">-${p.height}</span>,    <span style="color:#79c0ff">scale</span>: <span style="color:#f2cc60">0.9</span>,           <span style="color:#79c0ff">duration</span>: <span style="color:#f2cc60">${p.speed}</span> },
    { <span style="color:#79c0ff">x</span>:  -<span style="color:#f2cc60">${p.distance}</span>,  <span style="color:#79c0ff">y</span>: <span style="color:#f2cc60">-${p.height}</span>,    <span style="color:#79c0ff">scale</span>: <span style="color:#f2cc60">${p.scalePeak}</span>,  <span style="color:#79c0ff">duration</span>: <span style="color:#f2cc60">${p.speed * 1.5}</span> },
    { <span style="color:#79c0ff">x</span>:  -<span style="color:#f2cc60">${p.distance}</span>,  <span style="color:#79c0ff">y</span>: <span style="color:#f2cc60">0</span>,          <span style="color:#79c0ff">scale</span>: <span style="color:#f2cc60">0.9</span>,           <span style="color:#79c0ff">duration</span>: <span style="color:#f2cc60">${p.speed}</span> },
    { <span style="color:#79c0ff">x</span>:   <span style="color:#f2cc60">0</span>,    <span style="color:#79c0ff">y</span>: <span style="color:#f2cc60">0</span>,          <span style="color:#79c0ff">scale</span>: <span style="color:#f2cc60">1</span>,              <span style="color:#79c0ff">duration</span>: <span style="color:#f2cc60">${p.speed}</span> },
  ],
  <span style="color:#79c0ff">ease</span>: <span style="color:#a5d6ff">'${p.ease}'</span>,
  <span style="color:#79c0ff">loop</span>: <span style="color:#ff7b72">${p.loop}</span>,
});`;
}

export default function KeyframesPage() {
  const boxRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<ReturnType<typeof animate> | null>(null);
  const [params, setParams] = useState<Params>(DEFAULTS);

  const runAnimation = useCallback((p: Params = params) => {
    animRef.current?.pause();
    if (!boxRef.current) return;
    boxRef.current.style.transform = '';
    requestAnimationFrame(() => {
      animRef.current = animate(boxRef.current!, {
        keyframes: [
          { translateX: 0,          translateY: 0,        scale: 1,          duration: p.speed },
          { translateX: p.distance, translateY: 0,        scale: p.scalePeak,duration: p.speed },
          { translateX: p.distance, translateY: -p.height,scale: 0.9,        duration: p.speed },
          { translateX: -p.distance,translateY: -p.height,scale: p.scalePeak,duration: p.speed * 1.5 },
          { translateX: -p.distance,translateY: 0,        scale: 0.9,        duration: p.speed },
          { translateX: 0,          translateY: 0,        scale: 1,          duration: p.speed },
        ],
        ease: p.ease,
        loop: p.loop,
      });
    });
  }, [params]);

  useEffect(() => { runAnimation(DEFAULTS); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  function handleChange(key: string, value: number | string | boolean) {
    setParams(prev => ({ ...prev, [key]: value }));
  }

  const controls: Control[] = [
    { type: 'slider',  key: 'distance',  label: 'Horizontale afstand', min: 20,  max: 140, step: 5,    value: params.distance,  unit: 'px' },
    { type: 'slider',  key: 'height',    label: 'Verticale hoogte',     min: 10,  max: 130, step: 5,    value: params.height,    unit: 'px' },
    { type: 'slider',  key: 'scalePeak', label: 'Scale piek',           min: 1.0, max: 2.5, step: 0.1,  value: params.scalePeak, format: v => v.toFixed(1) },
    { type: 'slider',  key: 'speed',     label: 'Keyframe snelheid',    min: 100, max: 1000,step: 50,   value: params.speed,     unit: 'ms' },
    { type: 'select',  key: 'ease',      label: 'Easing',               options: EASING_OPTIONS, value: params.ease },
    { type: 'toggle',  key: 'loop',      label: 'Loop',                 value: params.loop },
  ];

  return (
    <div style={{ paddingTop: '80px' }}>
      <section style={{ padding: '80px 80px' }}>
        <SectionHeader
          index="03 — Keyframes"
          title="keyframes"
          description="Meerdere animatiestappen in één call. Verander de afstand, hoogte en snelheid per keyframe live."
        />

        <DemoShell
          stage={
            <div
              ref={boxRef}
              style={{
                width: '72px', height: '72px',
                background: '#f59e0b',
                borderRadius: '50%',
                boxShadow: '0 8px 32px rgba(245,158,11,0.5)',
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
