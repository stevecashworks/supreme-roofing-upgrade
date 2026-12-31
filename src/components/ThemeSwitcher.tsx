import { useState } from 'react';
import { Palette, Check } from 'lucide-react';
import { THEMES, useTheme, type ThemeId } from '../context/ThemeContext';

export function ThemeSwitcher({ inline = false }: { inline?: boolean }) {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);

  if (inline) {
    return (
      <div
        role="radiogroup"
        aria-label="Color theme"
        className="inline-flex flex-wrap items-center gap-1 rounded-sm border border-white/15 bg-white/5 p-1"
      >
        {THEMES.map((item) => {
          const active = item.id === theme;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setTheme(item.id)}
              className={`inline-flex items-center gap-2 rounded-sm px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                active
                  ? 'bg-white text-[#0c1b33]'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-[2px] border border-black/25 shrink-0"
                style={{ backgroundColor: item.swatch }}
              />
              {item.label}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-30 flex flex-col items-end gap-2">
      {open && (
        <div
          role="radiogroup"
          aria-label="Select site theme"
          className="glass-surface rounded-sm p-1.5 min-w-[168px] animate-modal"
        >
          {THEMES.map((item) => {
            const active = item.id === theme;
            return (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => {
                  setTheme(item.id as ThemeId);
                  setOpen(false);
                }}
                className={`relative z-10 flex w-full items-center justify-between gap-3 rounded-sm px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-[var(--surface-muted)] text-[var(--text-heading)]'
                    : 'text-[var(--text-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-heading)]'
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-3 w-3 rounded-[2px] border border-slate-400/50 shrink-0"
                    style={{ backgroundColor: item.swatch }}
                  />
                  {item.label}
                </span>
                {active && <Check className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Switch visual theme"
        className="glass-surface glass-sheen inline-flex items-center gap-2 rounded-sm px-3.5 py-2.5 text-xs font-semibold text-[var(--text-heading)] hover:border-[var(--accent)] transition-colors whitespace-nowrap"
      >
        <Palette className="relative z-10 h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
        <span className="relative z-10">Theme</span>
      </button>
    </div>
  );
}
