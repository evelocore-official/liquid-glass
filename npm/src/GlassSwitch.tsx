import { useState } from 'react';
import { LiquidGlass } from './LiquidGlass';

// accent: any CSS colour, used for the track when the switch is on
export function GlassSwitch({ label, accent = '#30d158' }: { label: string; accent?: string }) {
  const [on, setOn] = useState(true);
  return (
    <LiquidGlass radius={28} className="g-text flex h-14 items-center gap-4 px-5 font-semibold">
      {label}
      <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={() => setOn(!on)}
        className={`relative h-8 w-14 rounded-full transition-colors ${on ? '' : 'bg-black/35'}`} style={on ? { backgroundColor: accent } : undefined}>
        <span className={`g-thumb absolute top-1 left-1 block h-6 w-7 rounded-full bg-white shadow-md ${on ? 'translate-x-5' : ''}`} />
      </button>
    </LiquidGlass>
  );
}
