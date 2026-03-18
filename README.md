# Anime.js Tutorial — Hybrid Topics

Een Next.js tutorial project dat de kernfunctionaliteiten van **Anime.js v4** demonstreert.

## Project structuur (App Router)

```
naam-achternaam-hybrid-topic/
├── app/
│   ├── layout.tsx              # Root layout met Nav
│   ├── page.tsx                # Homepage met setup + demo-overzicht
│   ├── globals.css             # Design system (CSS variabelen)
│   └── demos/
│       ├── basics/page.tsx     # 01 — animate()
│       ├── stagger/page.tsx    # 02 — stagger()
│       ├── keyframes/page.tsx  # 03 — keyframes
│       ├── svg/page.tsx        # 04 — SVG drawing
│       ├── timeline/page.tsx   # 05 — createTimeline()
│       └── scroll/page.tsx     # 06 — IntersectionObserver
├── components/
│   ├── Nav.tsx                 # Navigatiebalk
│   ├── DemoShell.tsx           # Demo-wrapper (stage + code + run-knop)
│   ├── DemoCardGrid.tsx        # Homepage demo-kaarten
│   └── SectionHeader.tsx       # Sectie-header
└── lib/
    └── highlight.ts            # Syntax highlighting helper
```

## Commando's

### 1. Project aanmaken

```bash
npx create-next-app@14 naam-achternaam-hybrid-topic \
  --typescript --app --tailwind \
  --eslint --no-src-dir --yes
```

### 2. Anime.js installeren

```bash
cd naam-achternaam-hybrid-topic
npm install animejs
```

### 3. Development server starten

```bash
npm run dev
# → open http://localhost:3000
```

---

## ⚠ Anime.js v4 vs v3 — API-wijzigingen

| v3 (oud)            | v4 (nieuw)               |
|---------------------|--------------------------|
| `anime({ ... })`    | `animate(target, { ... })` |
| `easing: '...'`     | `ease: '...'`            |
| `anime.timeline()`  | `createTimeline()`       |
| `anime.stagger()`   | `stagger()` (named import)|

## Regels in Next.js App Router

```tsx
'use client'; // ← verplicht bovenaan elk component!
import { useEffect, useRef } from 'react';
import { animate } from 'animejs';

export default function MyComponent() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const anim = animate(ref.current, {
      opacity: [0, 1],
      translateY: [30, 0],
      duration: 800,
      ease: 'easeOutExpo', // ← 'ease' niet 'easing' in v4!
    });
    return () => anim.pause(); // ← cleanup!
  }, []);

  return <div ref={ref}>Hello</div>;
}
```
