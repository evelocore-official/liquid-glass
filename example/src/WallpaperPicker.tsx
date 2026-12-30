import { useEffect, useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { Image01Icon } from '@hugeicons/core-free-icons';
import { GlassBox, GlassButton } from '@evelocore/liquid-glass';

// Files in public/wallpapers. Add a line here for each new one. An empty file means the CSS colour bands.
const wallpapers = [
  ['Colour bands', ''],
  ['Circles', 'circles-gradient.png'],
  ['Halo', 'halo-campaign.jpg'],
  ['macOS black', 'macos-27-black.png'],
  ['macOS golden', 'macos-27-golden.png'],
  ['Hydrangea', 'maomao-hydrangea.jpg'],
  ['Movie poster', 'maomao-movie-poster.jpg'],
  ['Minecraft', 'minecraft-deep.jpg'],
  ['Ninja Kamui Oni 1', 'ninja-kamui-oni-1.jpg'],
  ['Ninja Kamui Oni 2', 'ninja-kamui-oni-2.jpg'],
  ['Ninja Kamui Oni 3', 'ninja-kamui-oni-3.jpg'],
  ['Windows dark', 'windows-11-dark.png'],
] as const;
const url = (file: string) => `${import.meta.env.BASE_URL}wallpapers/${file}`;
const saved = () => { try { return localStorage.getItem('wallpaper') ?? 'windows-11-dark.png'; } catch { return 'windows-11-dark.png'; } };

export function WallpaperPicker() {
  const [open, setOpen] = useState(false);
  const [file, setFile] = useState(saved);

  useEffect(() => {
    const s = document.body.style;
    s.background = file ? `url("${url(file)}") center / cover fixed` : ''; // '' restores style.css
    try { localStorage.setItem('wallpaper', file); } catch { /* storage blocked */ }
  }, [file]);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, [open]);

  return (
    <div className="walls">
      <GlassButton round label="Change wallpaper" onClick={() => setOpen(!open)}><HugeiconsIcon icon={Image01Icon} size={22} /></GlassButton>
      {open && (
        <GlassBox radius={26} scrollable className="walls-list" contentClassName="walls-scroll" style={{ padding: 12 }}>
          {wallpapers.map(([name, f]) => (
            <button key={name} type="button" aria-pressed={file === f} onClick={() => setFile(f)}>
              <span className="thumb" style={f ? { backgroundImage: `url("${url(f)}")` } : undefined} />
              {name}
            </button>
          ))}
        </GlassBox>
      )}
    </div>
  );
}
