import { glassConfig } from './config';
import './glass.css';
import { createContext, useContext, useEffect, useId, useRef, useState, type HTMLAttributes } from 'react';

export const GlassDefaults = createContext({ depth: glassConfig.glass.depth, strength: glassConfig.glass.strength, blur: glassConfig.glass.edgeBlur, fringe: glassConfig.glass.fringe });
const ua = typeof navigator === 'undefined' ? '' : navigator.userAgent; // safe on the server; iOS browsers say CriOS/FxiOS, so they get the fallback
export const canRefract = /Chrome\//.test(ua) && !/Firefox/.test(ua);

function makeMap(w: number, h: number, r: number, rim: number) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d')!, img = g.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const px = x + 0.5 - w / 2, py = y + 0.5 - h / 2;
    const qx = Math.abs(px) - (w / 2 - r), qy = Math.abs(py) - (h / 2 - r);
    const ox = Math.max(qx, 0), oy = Math.max(qy, 0), len = Math.hypot(ox, oy);
    const dist = -(len + Math.min(Math.max(qx, qy), 0) - r); // distance inside the edge
    const t = Math.min(Math.max(1 - dist / rim, 0), 1);
    const m = 1 - Math.sqrt(1 - t * t); // convex lens: steepest at the edge
    // outward normal of the rounded rectangle
    const nx = (len ? ox / len : qx > qy ? 1 : 0) * Math.sign(px);
    const ny = (len ? oy / len : qx > qy ? 0 : 1) * Math.sign(py);
    const i = (y * w + x) * 4;
    img.data[i] = Math.round(128 - nx * m * 127); // sample inwards
    img.data[i + 1] = Math.round(128 - ny * m * 127);
    img.data[i + 2] = 128; img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  return c.toDataURL();
}

type Props = HTMLAttributes<HTMLDivElement> & {
  radius?: number; depth?: number; strength?: number; tint?: string; variant?: 'regular' | 'clear';
};

export function LiquidGlass({ radius = 20, depth, strength, tint, variant = 'regular', className = '', children, style, ...rest }: Props) {
  const d = useContext(GlassDefaults);
  const id = 'lg' + useId().replace(/:/g, '');
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [map, setMap] = useState('');
  useEffect(() => {
    const el = ref.current!;
    const ro = new ResizeObserver(() => setSize({ w: el.offsetWidth, h: el.offsetHeight }));
    ro.observe(el, { box: 'border-box' });
    return () => ro.disconnect();
  }, []);
  const { w, h } = size;
  const r = Math.min(radius, w / 2, h / 2);
  const rim = Math.max(1, Math.min(depth ?? d.depth, w / 2, h / 2));
  const s = Math.min(strength ?? d.strength, rim * 1.4) * 2;
  useEffect(() => { if (canRefract && w && h) setMap(makeMap(w, h, r, rim)); }, [w, h, r, rim]);

  return (
    <div ref={ref} {...rest} className={`glass ${variant} ${className}`} style={{ borderRadius: radius, ['--glass-border' as string]: `${glassConfig.glass.border}px`, ...style }}
      onPointerLeave={(e) => {
        e.currentTarget.style.removeProperty('--x');
        e.currentTarget.style.removeProperty('--y');
      }}
      onPointerMove={(e) => {
        const b = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--x', `${e.clientX - b.left}px`);
        e.currentTarget.style.setProperty('--y', `${e.clientY - b.top}px`);
      }}>
      {map && (
        <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden>
          <filter id={id} x="0" y="0" width={w} height={h} filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feImage href={map} x="0" y="0" width={w} height={h} preserveAspectRatio="none" result="map" />
            <feGaussianBlur in="SourceGraphic" stdDeviation={d.blur / 2} result="src" />
            {[1 + d.fringe, 1, 1 - d.fringe].flatMap((k, i) => [
              <feDisplacementMap key={'d' + i} in="src" in2="map" scale={s * k} xChannelSelector="R" yChannelSelector="G" />,
              <feColorMatrix key={'c' + i} result={'c' + i}
                values={[0, 1, 2].map((row) => [0, 1, 2].map((col) => +(row === i && col === i)).join(' ') + ' 0 0').join(' ') + ' 0 0 0 1 0'} />,
            ])}
            <feBlend in="c0" in2="c1" mode="screen" result="rg" />
            <feBlend in="rg" in2="c2" mode="screen" />
          </filter>
        </svg>
      )}
      <div className="backdrop" style={{ background: tint, backdropFilter: map ? `url(#${id}) saturate(1.5)` : undefined }} />
      <div className="shine" />
      {children}
    </div>
  );
}
