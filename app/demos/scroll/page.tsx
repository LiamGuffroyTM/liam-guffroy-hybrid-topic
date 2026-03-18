'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import { DemoShell } from '@/components/DemoShell';
import { SectionHeader } from '@/components/SectionHeader';
import { ControlPanel, Control } from '@/components/ControlPanel';

const EASING_OPTIONS = [
  { label: 'easeOutExpo',   value: 'easeOutExpo' },
  { label: 'easeOutElastic',value: 'easeOutElastic(1, .6)' },
  { label: 'easeOutBounce', value: 'easeOutBounce' },
  { label: 'easeInOutQuad', value: 'easeInOutQuad' },
  { label: 'linear',        value: 'linear' },
];

const DIRECTION_OPTIONS = [
  { label: 'Omhoog (Y)',    value: 'up' },
  { label: 'Rechts (X)',    value: 'right' },
  { label: 'Links (X)',     value: 'left' },
  { label: 'Schaal (scale)',value: 'scale' },
];

interface Params {
  duration:  number;
  staggerMs: number;
  offset:    number;
  ease:      string;
  direction: string;
  threshold: number;
}

const DEFAULTS: Params = {
  duration: 600, staggerMs: 100, offset: 30,
  ease: 'easeOutExpo', direction: 'up', threshold: 0.2,
};

const cards = [
  { title: 'useRef',                desc: 'Verwijzing naar het container-element',    color: '#7c3aed' },
  { title: 'IntersectionObserver',  desc: 'Browser-API: detecteer zichtbaarheid',     color: '#06b6d4' },
  { title: 'isIntersecting',        desc: 'True zodra het element in beeld is',       color: '#f59e0b' },
  { title: 'observer.disconnect()', desc: 'Stop observeren om geheugen te besparen',  color: '#10b981' },
];

function buildCode(p: Params) {
  const fromMap: Record<string, string> = {
    up:    `translateY: [${p.offset}, 0]`,
    right: `translateX: [${p.offset}, 0]`,
    left:  `translateX: [-${p.offset}, 0]`,
    scale: `scale: [0.85, 1]`,
  };
  return `<span style="color:#ff7b72">const</span> observer = <span style="color:#ff7b72">new</span> <span style="color:#d2a8ff">IntersectionObserver</span>(
  ([entry]) => {
    <span style="color:#ff7b72">if</span> (!entry.isIntersecting) <span style="color:#ff7b72">return</span>;
    <span style="color:#d2a8ff">animate</span>(ref.current.<span style="color:#d2a8ff">querySelectorAll</span>(<span style="color:#a5d6ff">'.card'</span>), {
      <span style="color:#79c0ff">opacity</span>:   [<span style="color:#f2cc60">0</span>, <span style="color:#f2cc60">1</span>],
      <span style="color:#79c0ff">${fromMap[p.direction].split(':')[0]}</span>: ${fromMap[p.direction].split(': ')[1]},
      <span style="color:#79c0ff">delay</span>:     <span style="color:#d2a8ff">stagger</span>(<span style="color:#f2cc60">${p.staggerMs}</span>),
      <span style="color:#79c0ff">duration</span>:  <span style="color:#f2cc60">${p.duration}</span>,
      <span style="color:#79c0ff">ease</span>:     <span style="color:#a5d6ff">'${p.ease}'</span>,
    });
    observer.<span style="color:#d2a8ff">disconnect</span>();
  },
  { <span style="color:#79c0ff">threshold</span>: <span style="color:#f2cc60">${p.threshold}</span> }
);`;
}

export default function ScrollPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [params, setParams] = useState<Params>(DEFAULTS);

  const runAnimation = useCallback((p: Params = params) => {
    if (!containerRef.current) return;
    const cardEls = containerRef.current.querySelectorAll<HTMLElement>('.scroll-card');
    cardEls.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = p.direction === 'up'    ? `translateY(${p.offset}px)`
                        : p.direction === 'right'  ? `translateX(${p.offset}px)`
                        : p.direction === 'left'   ? `translateX(-${p.offset}px)`
                        : 'scale(0.85)';
    });
    setTimeout(() => {
      if (p.direction === 'up') {
        animate(containerRef.current!.querySelectorAll('.scroll-card'), {
          opacity: [0, 1], translateY: [p.offset, 0],
          delay: stagger(p.staggerMs), duration: p.duration, ease: p.ease,
        });
      } else if (p.direction === 'right') {
        animate(containerRef.current!.querySelectorAll('.scroll-card'), {
          opacity: [0, 1], translateX: [p.offset, 0],
          delay: stagger(p.staggerMs), duration: p.duration, ease: p.ease,
        });
      } else if (p.direction === 'left') {
        animate(containerRef.current!.querySelectorAll('.scroll-card'), {
          opacity: [0, 1], translateX: [-p.offset, 0],
          delay: stagger(p.staggerMs), duration: p.duration, ease: p.ease,
        });
      } else {
        animate(containerRef.current!.querySelectorAll('.scroll-card'), {
          opacity: [0, 1], scale: [0.85, 1],
          delay: stagger(p.staggerMs), duration: p.duration, ease: p.ease,
        });
      }
    }, 50);
  }, [params]);

  // Real IntersectionObserver on mount
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        runAnimation(DEFAULTS);
        observer.disconnect();
      },
      { threshold: DEFAULTS.threshold }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  function handleChange(key: string, value: number | string | boolean) {
    setParams(prev => ({ ...prev, [key]: value }));
  }

  const controls: Control[] = [
    { type: 'slider',      key: 'duration',  label: 'Duration',      min: 100, max: 2000, step: 50,   value: params.duration,  unit: 'ms' },
    { type: 'slider',      key: 'staggerMs', label: 'Stagger delay', min: 0,   max: 400,  step: 20,   value: params.staggerMs, unit: 'ms' },
    { type: 'slider',      key: 'offset',    label: 'Offset afstand',min: 5,   max: 120,  step: 5,    value: params.offset,    unit: 'px' },
    { type: 'slider',      key: 'threshold', label: 'IO Threshold',  min: 0,   max: 1,    step: 0.05, value: params.threshold, format: v => v.toFixed(2) },
    { type: 'select',      key: 'ease',      label: 'Easing',        options: EASING_OPTIONS,   value: params.ease },
    { type: 'buttongroup', key: 'direction', label: 'Richting',      options: DIRECTION_OPTIONS,value: params.direction },
  ];

  return (
    <div style={{ paddingTop: '80px' }}>
      <section style={{ padding: '80px 80px' }}>
        <SectionHeader
          index="06 — Scroll"
          title="Scroll animaties"
          description="Gebruik IntersectionObserver om animaties te triggeren als elementen in beeld komen. Kies de richting, offset en timing."
        />

        <DemoShell
          stage={
            <div
              ref={containerRef}
              style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%', maxWidth: '300px' }}
            >
              {cards.map(({ title, desc, color }) => (
                <div
                  key={title}
                  className="scroll-card"
                  style={{
                    background: 'var(--surface2)', border: '1px solid var(--border2)',
                    borderRadius: '10px', padding: '16px 18px',
                    display: 'flex', gap: '14px', alignItems: 'flex-start',
                    opacity: 0,
                  }}
                >
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: color, marginTop: '5px', flexShrink: 0 }} />
                  <div>
                    <p style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--text)', marginBottom: '4px' }}>{title}</p>
                    <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.5 }}>{desc}</p>
                  </div>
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
