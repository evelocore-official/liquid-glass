# @evelocore/liquid-glass

Liquid glass React components with real edge refraction.

```bash
npm i @evelocore/liquid-glass lucide-react
```

```tsx
import { User } from 'lucide-react';
import { GlassNav } from '@evelocore/liquid-glass';
import '@evelocore/liquid-glass/styles.css';

<GlassNav
  items={[{ icon: <User />, text: 'User', onSelect: () => {} }]}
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
