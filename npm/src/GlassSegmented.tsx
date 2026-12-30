import { LiquidGlass } from './LiquidGlass';

export function GlassSegmented<T extends string>({ options, value, onChange, label }: { options: readonly T[]; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <LiquidGlass radius={20} className="g-text flex p-1" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o} type="button" aria-pressed={value === o} onClick={() => onChange(o)}
          className={`spring h-8 rounded-[16px] px-3 text-sm font-semibold ${value === o ? 'g-selected' : ''}`}>{o}</button>
      ))}
    </LiquidGlass>
  );
}
