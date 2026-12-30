import { glassConfig } from './config';
import type { ComponentProps, CSSProperties } from 'react';
import { LiquidGlass } from './LiquidGlass';

const sheen = 'linear-gradient(160deg, rgb(255 255 255 / .24), rgb(255 255 255 / .05) 45%, rgb(80 160 255 / .16))';

export type GlassBoxProps = ComponentProps<typeof LiquidGlass> & {
  blur?: number; // middle blur in px
  radius?: number; // corner radius in px
  scrollable?: boolean; // allow content to scroll when constrained by max-height/max-width
};

export function GlassBox({ blur = glassConfig.box.blur, radius = glassConfig.box.radius, scrollable = false, className = '', style, ...p }: GlassBoxProps) {
  const vars = { '--blur': `${blur}px`, '--mid-r': `${Math.max(0, radius - 10)}px`, ...(scrollable ? { overflow: 'auto', overscrollBehavior: 'contain' } : {}), ...style } as CSSProperties;
  return <LiquidGlass radius={radius} depth={glassConfig.box.depth} strength={glassConfig.box.strength} variant="clear" tint={sheen} style={vars} className={`g-box g-text p-5 ${className}`} {...p} />;
}
