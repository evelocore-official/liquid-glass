# @evelocore/liquid-glass

Liquid glass UI components for React, with live edge refraction, soft blur, and a clean glass-like finish.

Build glass-style navigation, panels, buttons, and controls without bringing in a separate icon library or requiring Tailwind CSS in your application.

**Live demo:** [View the component showcase](https://evelocore-official.github.io/liquid-glass/).

## Installation

```bash
npm install @evelocore/liquid-glass
```

**Peer dependencies:** React 18 or later and React DOM 18 or later.

## Quick start

Import the stylesheet once in your application entry point, then use the components wherever you need them.

```tsx
import { GlassBox, GlassButton } from '@evelocore/liquid-glass';
import '@evelocore/liquid-glass/styles.css';

export function Example() {
  return (
    <GlassBox style={{ maxWidth: 360 }}>
      <h2>Welcome</h2>
      <p>Your content goes inside the glass panel.</p>
      <GlassButton onClick={() => alert('Hello!')}>
        Get started
      </GlassButton>
    </GlassBox>
  );
}
```

Glass effects look best over a colourful or photographic background. Components do not position themselves; use your own layout, CSS classes, or inline styles to place them.

## Components

| Component | Description |
| --- | --- |
| `GlassNav` | Responsive glass navigation with a sliding active indicator and optional collapsible labels. |
| `GlassBox` | Glass panel for grouping content, with optional scrolling. |
| `GlassButton` | Glass-style button or link. |
| `GlassSegmented` | Controlled segmented selector. |
| `GlassSwitch` | Self-managed toggle switch. |
| `GlassSlider` | Controlled range slider. |
| `GlassInput` | Styled glass search input. |
| `GlassDialog` | Demonstration dialog component. |
| `LiquidGlass` | Low-level glass surface for custom components. |

The package also exports `GlassDefaults`, `glassConfig`, and `canRefract`.

## Styling and browser support

- Import `@evelocore/liquid-glass/styles.css` once in your app. Without it, the components will not receive their package styles.
- Tailwind CSS is **not** required in the consuming application.
- Set `data-theme="dark"` on the root `<html>` element to enable the package's dark theme.
- Place glass components over colourful images, gradients, or other detailed backgrounds for the best visual effect.
- Live edge refraction is supported in Chromium-based browsers. Other browsers automatically use a blur-based fallback.
- Components provide their appearance, not your page layout. Position and size them with your own CSS or styles.

### Next.js

The package is marked with `"use client"`. Import the stylesheet from your application layout (for example, `app/layout.tsx`). Components that receive callback props should be rendered from a Client Component.

## Documentation

For complete prop tables, examples, limitations, and AI coding guidance, see the [component guide](./AGENTS.md).

## TypeScript

TypeScript declarations are included in the package. No additional type package is required.

## Author

Created and maintained by **Evelocore**.

## License

MIT
