import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { createRoot } from 'react-dom/client';
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react';
import { SparklesIcon, SlidersHorizontalIcon, Download01Icon, Copy01Icon, Tick02Icon, Move01Icon, GridViewIcon, CodeIcon } from '@hugeicons/core-free-icons';
import { GlassNav, GlassBox, GlassButton, GlassSegmented, GlassSlider, GlassSwitch, GlassInput, GlassDialog, LiquidGlass, canRefract } from '@evelocore/liquid-glass';
import '@evelocore/liquid-glass/styles.css';
import './style.css';
import { WallpaperPicker } from './WallpaperPicker';

const Icon = ({ icon }: { icon: IconSvgElement }) => <HugeiconsIcon icon={icon} size={20} strokeWidth={1.8} />;
const sections = [['lens', 'Lens', SparklesIcon], ['tune', 'Tune', SlidersHorizontalIcon], ['more', 'More', GridViewIcon], ['guide', 'Guide', CodeIcon], ['install', 'Install', Download01Icon]] as const;
const command = 'npm i @evelocore/liquid-glass';

function App() {
  const [active, setActive] = useState(0);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [depth, setDepth] = useState(50);
  const [strength, setStrength] = useState(60);
  const [direction, setDirection] = useState<'Horizontal' | 'Vertical'>('Horizontal');
  const [names, setNames] = useState<'Icons' | 'Names'>('Icons');
  const [copied, setCopied] = useState(false);
  const [accent, setAccent] = useState('#30d158');
  const grab = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const seen = new IntersectionObserver(
      (list) => list.forEach((e) => e.isIntersecting && setActive(sections.findIndex(([id]) => id === e.target.id))),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach(([id]) => seen.observe(document.getElementById(id)!));
    return () => seen.disconnect();
  }, []);

  const items = sections.map(([id, text, icon]) => ({
    text, icon: <Icon icon={icon} />, onSelect: () => document.getElementById(id)!.scrollIntoView({ behavior: 'smooth' }),
  }));
  const down = (e: PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    grab.current = { x: e.clientX - pos.x, y: e.clientY - pos.y };
  };
  const move = (e: PointerEvent) => { if (grab.current) setPos({ x: e.clientX - grab.current.x, y: e.clientY - grab.current.y }); };
  const up = () => { grab.current = null; };
  const nudge = (e: KeyboardEvent) => {
    const step: Record<string, [number, number]> = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] };
    const s = step[e.key];
    if (s) { e.preventDefault(); setPos((p) => ({ x: p.x + s[0], y: p.y + s[1] })); }
  };
  const copy = () => navigator.clipboard.writeText(command).then(() => setCopied(true), () => setCopied(false));
  const edge = { depth: Math.round(depth * 0.6), strength };

  return (
    <>
      <WallpaperPicker />
      <GlassNav className="rail" orientation="vertical" collapsible items={items} active={active} />
      <GlassNav className="dock" items={items} active={active} />

      <main>
        <section id="lens" className="hero">
          <h1>Glass that bends what’s behind it</h1>
          <div className="lens-handle" style={{ translate: `${pos.x}px ${pos.y}px` }} tabIndex={0} role="group"
            aria-label="Glass lens. Drag it or use the arrow keys." onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={nudge}>
            <GlassBox radius={90} blur={0} {...edge} className="orb"><Icon icon={Move01Icon} /></GlassBox>
          </div>
          <p>{canRefract ? 'Drag the lens across the words.' : 'Drag the lens. Edge refraction needs a Chromium browser, so you’re seeing the blur fallback.'}</p>
        </section>

        <section id="tune" className="tune">
          <GlassBox {...edge} className="panel">
            <h2>Tune it</h2>
            <label>Edge width {edge.depth}px<GlassSlider label="Edge width" value={depth} onChange={setDepth} /></label>
            <label>Bend {strength}<GlassSlider label="Bend strength" value={strength} onChange={setStrength} /></label>
            <p>The sliders change this card and the lens above.</p>
          </GlassBox>
          <div className="stage">
            <div className="choices">
              <GlassSegmented label="Nav direction" options={['Horizontal', 'Vertical']} value={direction} onChange={setDirection} />
              <GlassSegmented label="Nav style" options={['Icons', 'Names']} value={names} onChange={setNames} />
            </div>
            <GlassNav label="Preview" orientation={direction === 'Vertical' ? 'vertical' : 'horizontal'} showLabels={names === 'Names'}
              items={[{ text: 'Sparkle', icon: <Icon icon={SparklesIcon} /> }, { text: 'Adjust', icon: <Icon icon={SlidersHorizontalIcon} /> }, { text: 'Save', icon: <Icon icon={Download01Icon} /> }]} />
          </div>
        </section>

        <section id="more" className="more">
          <h2>More glass</h2>
          <div className="samples">
            <div>
              <h3>Switch</h3>
              <GlassSwitch label="Notifications" accent={accent} />
              <label className="accent">Accent colour<input type="color" value={accent} onChange={(e) => setAccent(e.target.value)} /></label>
            </div>
            <div>
              <h3>Search field</h3>
              <GlassInput placeholder="Search" />
            </div>
            <div>
              <h3>Dialog</h3>
              <GlassDialog />
            </div>
            <div>
              <h3>Base glass</h3>
              <LiquidGlass radius={28} {...edge} className="raw g-text">Build your own with LiquidGlass</LiquidGlass>
            </div>
          </div>
        </section>

        <section id="guide" className="guide">
          <div>
            <p className="eyebrow">A quick start guide</p>
            <h2>Make your own liquid glass UI</h2>
            <p>Install the package, import the stylesheet, and add glass components to your React app.</p>
          </div>
          <div className="guide-grid">
            <GlassBox className="guide-card">
              <span className="step">01 / Install</span>
              <h3>Add the package</h3>
              <pre><code>npm install @evelocore/liquid-glass</code></pre>
            </GlassBox>
            <GlassBox className="guide-card">
              <span className="step">02 / Import</span>
              <h3>Load the components and styles</h3>
              <pre><code>{'import { GlassBox, GlassButton, GlassNav } from "@evelocore/liquid-glass";\nimport "@evelocore/liquid-glass/styles.css";'}</code></pre>
            </GlassBox>
            <GlassBox className="guide-card wide">
              <span className="step">03 / Compose</span>
              <h3>Use components in your page</h3>
              <pre><code>{'export function App() {\n  return (\n    <GlassBox radius={28} style={{ maxWidth: 420 }}>\n      <h2>Hello, glass</h2>\n      <p>Put any React content inside.</p>\n      <GlassButton onClick={() => alert("Hello!")}>\n        Get started\n      </GlassButton>\n    </GlassBox>\n  );\n}'}</code></pre>
            </GlassBox>
            <GlassBox className="guide-card">
              <span className="step">04 / Customize</span>
              <h3>Control the appearance</h3>
              <pre><code>{'<GlassBox\n  radius={28}\n  blur={2}\n  style={{ maxWidth: 420, padding: 24 }}\n>'}</code></pre>
              <p>Position components with your own CSS. Glass components do not set page layout.</p>
            </GlassBox>
            <GlassBox className="guide-card">
              <span className="step">05 / Navigate</span>
              <h3>Create a glass nav</h3>
              <pre><code>{'<GlassNav\n  orientation="vertical"\n  collapsible\n  items={[\n    { text: "Home", icon: <HomeIcon /> },\n    { text: "Settings", icon: <SettingsIcon /> },\n  ]}\n/>'}</code></pre>
              <p>Pass any React node as an icon. Handle navigation in each item's <code>onSelect</code>.</p>
            </GlassBox>
          </div>
          <p className="guide-note">Tip: use a colourful image or gradient behind the glass to make the refraction stand out. Live edge refraction is available in Chromium browsers; other browsers use the blur fallback.</p>
        </section>

        <section id="install" className="install">
          <h2>Put it in your app</h2>
          <GlassBox {...edge} className="command">
            <code>{command}</code>
            <GlassButton onClick={copy} label="Copy install command">
              <Icon icon={copied ? Tick02Icon : Copy01Icon} />{copied ? 'Copied' : 'Copy'}
            </GlassButton>
          </GlassBox>
          <div>
            <GlassButton href={`${import.meta.env.BASE_URL}AGENTS.md`} download="AGENTS.md">
              <Icon icon={Download01Icon} />Download AGENTS.md
            </GlassButton>
          </div>
        </section>
      </main>
    </>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
