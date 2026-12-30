import { Search } from 'lucide-react';
import { LiquidGlass } from './LiquidGlass';

export function GlassInput({ placeholder }: { placeholder: string }) {
  return (
    <LiquidGlass radius={24} tint="rgb(0 30 100 / .35)" className="g-text flex h-12 items-center gap-3 px-4">
      <Search size={18} />
      <input aria-label={placeholder} placeholder={placeholder} className="w-full bg-transparent placeholder:text-white/80" />
    </LiquidGlass>
  );
}
