import type { CSSProperties } from 'react';

export function GlassSlider({ value, onChange, label }: { value: number; onChange: (v: number) => void; label: string }) {
  return <input type="range" className="g-range" aria-label={label} value={value}
    onChange={(e) => onChange(+e.target.value)} style={{ '--p': `${value}%` } as CSSProperties} />;
}
