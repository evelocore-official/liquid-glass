# @evelocore/liquid-glass: guide for AI agents

React components with a liquid glass look and edge refraction. Read this before writing code that uses the package. Only the exports and props listed here exist; do not invent others.

**Live demo:** [View the component showcase](https://evelocore-official.github.io/liquid-glass/).

## Setup

```bash
npm i @evelocore/liquid-glass
```

Peer dependencies: `react >=18`, `react-dom >=18`. No icon library is needed. ESM only.

Import the stylesheet once, at the app entry (Next.js: `app/layout.tsx`):

```ts
import '@evelocore/liquid-glass/styles.css';
```

Without it the components render unstyled. Tailwind is **not** required.

## Rules

1. Put glass over a colorful or photographic background. Text inside is white with a shadow, and refraction is invisible on a flat color.
2. Dark mode: set `data-theme="dark"` on `<html>`. It does not follow `prefers-color-scheme` by itself.
3. Components do not position themselves. Place them with your own `className` or `style`, or a wrapper element.
4. The stylesheet only contains the utility classes the package itself uses. To style with your own classes, define them in your app.
5. Refraction runs in Chromium browsers only. Others get a blur fallback automatically.
6. The bundle is marked `"use client"`. In a Next.js server component, do not pass functions such as `onSelect` or `onChange`; render from a client component.

## GlassNav

A navigation bar with a sliding highlight.

```tsx
import { useState } from 'react';
import { GlassNav } from '@evelocore/liquid-glass';

// any ReactNode works as an icon; these are plain inline SVGs
const icon = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
const userIcon = icon('M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21a8 8 0 0 1 16 0');
const mailIcon = icon('M3 5h18v14H3zM3 7l9 6 9-6');

export function Nav() {
  const [active, setActive] = useState(0);
  return (
    <GlassNav
      orientation="vertical"
      collapsible
      active={active}
      onActiveChange={setActive}
      style={{ position: 'fixed', left: 12, top: '50%', translate: '0 -50%' }}
      items={[
        { icon: userIcon, text: 'User', onSelect: () => console.log('user') },
        { icon: mailIcon, text: 'Mail' },
      ]}
    />
  );
}
```

`items`: `{ icon: ReactNode; text: string; onSelect?: () => void }[]`. `text` must be unique (it is the React key and the accessible name).

| Prop | Type | Default | Meaning |
|---|---|---|---|
| `items` | `GlassNavItem[]` | required | Buttons to show |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Direction |
| `active` | `number` | none | Controlled highlight index; `-1` hides it |
| `defaultActive` | `number` | `0` | Start index when uncontrolled |
| `onActiveChange` | `(index: number) => void` | none | Called on item click |
| `showLabels` | `boolean` | `false` | Always show names (under the icon when horizontal) |
| `collapsible` | `boolean` | `false` | Menu button that expands names; overrides `showLabels` |
| `className`, `style` | | | Applied to the outer wrapper |
| `label` | `string` | `'Main'` | `aria-label` of the `<nav>` |

The nav does not route or scroll. Do that in `onSelect`.

## GlassBox

A glass card. Takes all `div` attributes plus:

| Prop | Default | Meaning |
|---|---|---|
| `radius` | `36` | Corner radius, px |
| `blur` | `1` | Middle blur, px |
| `depth` | `28` | Width of the bending edge, px |
| `strength` | `40` | How hard the edge bends |
| `tint` | built-in sheen | CSS background of the glass |
| `scrollable` | `false` | Scroll the content with a glass scrollbar; set a `maxHeight` |
| `contentClassName` | none | Classes for the inner scroller (only with `scrollable`), for grid, flex or gap |

Default padding is 20px; change it with `style={{ padding: 8 }}`.

```tsx
<GlassBox style={{ maxWidth: 360 }}><h2>Title</h2></GlassBox>
```

## LiquidGlass

The base element. Takes all `div` attributes plus `radius` (20), `depth`, `strength`, `tint` and `variant` (`'regular'` default, or `'clear'`). No padding.

## Controls

| Component | Props | Notes |
|---|---|---|
| `GlassButton` | `children`, `href?`, `download?`, `onClick?`, `label?`, `round?`, `tint?` | Renders `<a>` if `href` is set; `download` (with `href`) saves the file under that name. Give `label` for icon-only buttons. No `className`, `type` or `disabled`. |
| `GlassSegmented` | `options: readonly string[]`, `value`, `onChange(value)`, `label` | All required. Controlled. |
| `GlassSlider` | `value: number` (0 to 100), `onChange(value)`, `label` | All required. Controlled. |
| `GlassSwitch` | `label: string`, `accent?: string` | `accent` is the CSS colour of the track when on (default `#30d158`). Keeps its own state, starts on. **No `checked` or `onChange`**, so the app cannot read it. |
| `GlassInput` | `placeholder: string` | Search field. **No `value` or `onChange`**, so the app cannot read it. |
| `GlassDialog` | none | **Demo only**: fixed button and text. For a real dialog, use `<dialog>` with a `GlassBox` inside. |

```tsx
const [tab, setTab] = useState<'Day' | 'Week'>('Day');
<GlassSegmented label="Range" options={['Day', 'Week']} value={tab} onChange={setTab} />
<GlassSlider label="Volume" value={volume} onChange={setVolume} />
<GlassButton onClick={save}>Save</GlassButton>
```

If you need a controlled switch or input, build your own with `LiquidGlass` instead of passing unsupported props.

## Global settings

`GlassDefaults` is a React context for every glass element. Provide all four values:

```tsx
<GlassDefaults.Provider value={{ depth: 22, strength: 28, blur: 2, fringe: 0.08 }}>
  <App />
</GlassDefaults.Provider>
```

`blur` is the whole-glass blur and `fringe` is the color split (0 to 0.25). `GlassBox` sets its own `depth` and `strength`, so those two context values do not affect it.

Also exported: `glassConfig` (the default numbers) and `canRefract` (`boolean`, false on the server).
