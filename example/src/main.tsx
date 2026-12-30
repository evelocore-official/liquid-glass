import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { createRoot } from 'react-dom/client';
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react';
import { SparklesIcon, SlidersHorizontalIcon, Download01Icon, Copy01Icon, Tick02Icon, Move01Icon } from '@hugeicons/core-free-icons';
import { GlassNav, GlassBox, GlassButton, GlassSegmented, GlassSlider, canRefract } from '@evelocore/liquid-glass';
import '@evelocore/liquid-glass/styles.css';
import './style.css';
import { WallpaperPicker } from './WallpaperPicker';

const Icon = ({ icon }: { icon: IconSvgElement }) => <HugeiconsIcon icon={icon} size={20} strokeWidth={1.8} />;
const sections = [['lens', 'Lens', SparklesIcon], ['tune', 'Tune', SlidersHorizontalIcon], ['install', 'Install', Download01Icon]] as const;
const command = 'npm i @evelocore/liquid-glass lucide-react';

function App() {
  const [active, setActive] = useState(0);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [depth, setDepth] = useState(50);
  const [strength, setStrength] = useState(60);
  const [direction, setDirection] = useState<'Horizontal' | 'Vertical'>('Horizontal');
  const [names, setNames] = useState<'Icons' | 'Names'>('Icons');
  const [copied, setCopied] = useState(false);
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
      <GlassNav className="dock" showLabels items={items} active={active} />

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

        <section id="install" className="install">
          <h2>Put it in your app</h2>
          <GlassBox {...edge} className="command">
            <code>{command}</code>
            <GlassButton onClick={copy} label="Copy install command">
              <Icon icon={copied ? Tick02Icon : Copy01Icon} />{copied ? 'Copied' : 'Copy'}
            </GlassButton>
          </GlassBox>
        </section>
      </main>
    </>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
