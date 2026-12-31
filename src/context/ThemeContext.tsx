import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type ThemeId = 'daylight' | 'midnight' | 'blueprint';

export interface ThemeMeta {
  id: ThemeId;
  label: string;
  swatch: string;
  isDark: boolean;
}

export const THEMES: ThemeMeta[] = [
  { id: 'daylight', label: 'Daylight', swatch: '#FFFFFF', isDark: false },
  { id: 'midnight', label: 'Midnight', swatch: '#07101F', isDark: true },
  { id: 'blueprint', label: 'Blueprint', swatch: '#0F2C4E', isDark: true },
];

interface ThemeContextValue {
  theme: ThemeId;
  isDark: boolean;
  setTheme: (theme: ThemeId) => void;
}

const STORAGE_KEY = 'supreme-roofing-theme';

const ThemeContext = createContext<ThemeContextValue | null>(null);

function getInitialTheme(): ThemeId {
  if (typeof window === 'undefined') return 'daylight';
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === 'daylight' || stored === 'midnight' || stored === 'blueprint') {
    return stored;
  }
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'midnight';
  }
  return 'daylight';
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    const meta = THEMES.find((t) => t.id === theme) ?? THEMES[0];
    root.setAttribute('data-theme', theme);
    if (meta.isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage quota / privacy mode restrictions
    }
  }, [theme]);

  const isDark = theme !== 'daylight';

  return (
    <ThemeContext.Provider value={{ theme, isDark, setTheme: setThemeState }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside ThemeProvider');
  }
  return ctx;
}
