import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useTheme } from '../context/ThemeContext';

interface HeaderProps {
  onRequestAssessment: () => void;
  activeSectionId?: string;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Systems', href: '#systems', id: 'systems' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Safety', href: '#safety', id: 'safety' },
  { label: 'Locations', href: '#locations', id: 'locations' },
];

export function Header({ onRequestAssessment, activeSectionId }: HeaderProps) {
  const { isDark } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      setProgress(Math.min(100, Math.max(0, (y / maxScroll) * 100)));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const handleNavClick = () => setMenuOpen(false);
  const handleCtaClick = () => {
    setMenuOpen(false);
    onRequestAssessment();
  };

  return (
    <header className="sticky top-0 z-40 w-full glass-header transition-colors duration-200">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Brand logo lockup */}
        <a
          href="#top"
          aria-label="Supreme Roofing home"
          className="inline-flex items-center whitespace-nowrap shrink-0"
        >
          <BrandLogo variant={isDark ? 'light' : 'dark'} size="md" />
        </a>

        {/* Zone 2: Concise single-line navigation links with live scroll spy */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--text-muted)]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSectionId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[var(--text-heading)] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:bg-[var(--accent)] after:transition-all after:duration-200 ${
                  isActive
                    ? 'text-[var(--text-heading)] after:w-full'
                    : 'after:w-0 hover:after:w-full'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleCtaClick}
            className="hidden md:inline-flex items-center justify-center rounded-sm bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[var(--accent-hover)]"
          >
            Request Assessment
          </button>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center h-11 w-11 -mr-2 text-[var(--text-heading)] rounded-sm hover:bg-[var(--surface-muted)] transition-colors"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Ultra-thin scroll reading progress hairline */}
      <div aria-hidden="true" className="h-[2px] w-full bg-transparent overflow-hidden">
        <div
          className="h-full bg-[var(--accent)] transition-[width] duration-75 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Mobile slide-down drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-[var(--border)] bg-[var(--surface)] px-6 py-4">
          <nav aria-label="Mobile" className="flex flex-col divide-y divide-[var(--border)]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className={`flex items-center min-h-[44px] text-base font-medium ${
                  activeSectionId === link.id
                    ? 'text-[var(--accent)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-heading)]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={handleCtaClick}
            className="mt-4 w-full min-h-[44px] rounded-sm bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--accent-hover)] transition-colors"
          >
            Request Assessment
          </button>
        </div>
      )}
    </header>
  );
}
