# @evelocore/liquid-glass

Liquid glass React components with real edge refraction.

```bash
npm i @evelocore/liquid-glass
```

```tsx
import { GlassNav } from '@evelocore/liquid-glass';
import '@evelocore/liquid-glass/styles.css';

// any ReactNode works as an icon; no icon library is needed
const userIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21a8 8 0 0 1 16 0" />
  </svg>
);

<GlassNav
  items={[{ icon: userIcon, text: 'User', onSelect: () => {} }]}
  orientation="vertical"
  className="my-nav" // position it with your own CSS
/>
```

Components: `GlassNav`, `GlassBox`, `GlassButton`, `GlassSegmented`, `GlassSwitch`, `GlassSlider`, `GlassInput`, `GlassDialog`, `LiquidGlass`.

Dark mode: set `data-theme="dark"` on `<html>`. Edge refraction works in Chromium browsers; others get a blur fallback.

All props and limitations: [AGENTS.md](./AGENTS.md). AI coding agents should read it first (installed at `node_modules/@evelocore/liquid-glass/AGENTS.md`).

## Publish

```bash
npm install
npm run build
npm login
npm publish
```
