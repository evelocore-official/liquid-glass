import { glassConfig } from './config';
import type { ComponentProps, CSSProperties } from 'react';
import { LiquidGlass } from './LiquidGlass';

const sheen = 'linear-gradient(160deg, rgb(255 255 255 / .24), rgb(255 255 255 / .05) 45%, rgb(80 160 255 / .16))';

export type GlassBoxProps = ComponentProps<typeof LiquidGlass> & {
  blur?: number; // middle blur in px
  radius?: number; // corner radius in px
  scrollable?: boolean; // scroll the content, with a glass scrollbar, when constrained by max-height/max-width
  contentClassName?: string; // classes for the inner scroller (only with scrollable): put grid/flex/gap here
};

export function GlassBox({ blur = glassConfig.box.blur, radius = glassConfig.box.radius, scrollable = false, contentClassName = '', className = '', style, children, ...p }: GlassBoxProps) {
  const vars = { '--blur': `${blur}px`, '--mid-r': `${Math.max(0, radius - 10)}px`, ...style } as CSSProperties;
  return (
    <LiquidGlass radius={radius} depth={glassConfig.box.depth} strength={glassConfig.box.strength} variant="clear" tint={sheen} style={vars} className={`g-box g-text p-5 ${scrollable ? 'g-scrollable' : ''} ${className}`} {...p}>
      {/* the glass stays still and only this layer scrolls, so the blur, shine and rim don't move with the content */}
      {scrollable ? <div className={`g-scroll ${contentClassName}`}>{children}</div> : children}
    </LiquidGlass>
  );
}
