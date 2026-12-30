import { LiquidGlass } from './LiquidGlass';

// inline, so the package needs no icon library
const searchIcon = (
  <svg className="shrink-0" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-4-4" />
  </svg>
);

export function GlassInput({ placeholder }: { placeholder: string }) {
  return (
    <LiquidGlass radius={24} tint="rgb(0 30 100 / .35)" className="g-search g-text flex h-12 items-center gap-3 px-4">
      {searchIcon}
      <input aria-label={placeholder} placeholder={placeholder} className="w-full bg-transparent placeholder:text-white/80" />
    </LiquidGlass>
  );
}
