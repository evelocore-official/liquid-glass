import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { GlassBox } from './GlassBox';
import './GlassNav.css';

export type GlassNavItem = { icon: ReactNode; text: string; onSelect?: () => void };

export type GlassNavProps = {
  items: readonly GlassNavItem[];
  orientation?: 'horizontal' | 'vertical';
  /** Controlled highlight index. Leave out to let the component track it. -1 hides it. */
  active?: number;
  defaultActive?: number;
  onActiveChange?: (index: number) => void;
  /** Always show names (ignored when collapsible). */
  showLabels?: boolean;
  /** Adds a button that expands the nav to show names. */
  collapsible?: boolean;
  /** Use these to place the nav anywhere. */
  className?: string;
  style?: CSSProperties;
  label?: string;
};

export function GlassNav({ items, orientation = 'horizontal', active, defaultActive = 0, onActiveChange, showLabels = false, collapsible = false, className = '', style, label = 'Main' }: GlassNavProps) {
  const [own, setOwn] = useState(defaultActive);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const lens = useRef<HTMLSpanElement>(null);
  const current = active ?? own;
  const vertical = orientation === 'vertical';
  const named = collapsible ? open : showLabels;
  const stacked = named && !vertical && !collapsible; // name under the icon

  useEffect(() => { // stretch the lens along the direction of travel
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
      lens.current?.animate([{ scale: '1' }, { scale: vertical ? '.9 1.18' : '1.18 .9' }, { scale: '1' }], { duration: 450, easing: 'ease-out' });
  }, [current, vertical]);

  useEffect(() => { // close on outside click or Escape
    if (!open) return;
    const down = (e: PointerEvent) => { if (!root.current!.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    addEventListener('pointerdown', down);
    addEventListener('keydown', key);
    return () => { removeEventListener('pointerdown', down); removeEventListener('keydown', key); };
  }, [open]);

  const classes = ['gn', vertical ? 'gn-vertical' : 'gn-horizontal', named && 'gn-named', stacked && 'gn-stacked', !named && 'gn-magnify', className].filter(Boolean).join(' ');

  return (
    <div ref={root} className={classes} style={style}>
      <GlassBox radius={30} style={{ padding: 8 }}>
        <div className="gn-track">
          {collapsible && (
            <button type="button" className="gn-btn" aria-expanded={open} aria-label={open ? 'Collapse menu' : 'Expand menu'} onClick={() => setOpen(!open)}>
              <span className="gn-face">
                <span className="gn-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden
                    style={{ transform: open ? 'rotateY(180deg)' : 'rotateY(0deg)', transition: 'transform .3s ease-in-out' }}><path d="M4 12h16M14 6l6 6-6 6" /></svg>
                </span>
                <span className="gn-text" aria-hidden>Collapse</span>
              </span>
            </button>
          )}
          <nav aria-label={label} className="gn-list" style={{ '--i': current, '--n': items.length } as CSSProperties}>
            <span ref={lens} aria-hidden className="lens gn-lens" hidden={current < 0 || current >= items.length}
              style={{ transition: 'translate .55s cubic-bezier(.45,0,.2,1), width .3s ease-in-out' }} />
            {items.map((item, i) => (
              <button key={item.text} type="button" className="gn-btn" aria-label={item.text} title={named ? undefined : item.text} aria-current={current === i || undefined}
                onClick={() => { setOwn(i); onActiveChange?.(i); item.onSelect?.(); setOpen(false); }}>
                <span className="gn-face"><span className="gn-icon">{item.icon}</span><span className="gn-text">{item.text}</span></span>
              </button>
            ))}
          </nav>
        </div>
      </GlassBox>
    </div>
  );
}
