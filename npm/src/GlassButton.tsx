import { useState, type MouseEvent, type ReactNode } from 'react';
import { LiquidGlass } from './LiquidGlass';

type Props = { children: ReactNode; href?: string; download?: string; onClick?: () => void; label?: string; round?: boolean; tint?: string };

export function GlassButton({ children, href, download, onClick, label, round, tint = 'rgb(10 100 255 / .35)' }: Props) {
  const [dot, setDot] = useState<{ x: number; y: number; k: number }>();
  const press = (e: MouseEvent) => {
    const b = e.currentTarget.getBoundingClientRect();
    setDot({ x: e.clientX - b.left, y: e.clientY - b.top, k: Date.now() });
    onClick?.();
  };
  const cls = `flex h-12 items-center justify-center gap-2 rounded-full font-semibold ${round ? 'w-12' : 'px-6'}`;
  return (
    <LiquidGlass radius={24} tint={tint} className="g-btn g-text spring inline-block">
      {href ? <a className={cls} href={href} download={download} onClick={press} aria-label={label}>{children}</a>
        : <button type="button" className={cls} onClick={press} aria-label={label}>{children}</button>}
      {dot && <span key={dot.k} className="g-ripple" style={{ left: dot.x, top: dot.y }} />}
    </LiquidGlass>
  );
}
