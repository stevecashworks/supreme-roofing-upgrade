import { useEffect, useState } from 'react';

interface BrandLoaderProps {
  onComplete?: () => void;
}

export function BrandLoader({ onComplete }: BrandLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (prefersReduced) {
      setProgress(100);
      const t = window.setTimeout(() => {
        document.body.style.overflow = originalOverflow;
        setMounted(false);
        onComplete?.();
      }, 280);
      return () => {
        window.clearTimeout(t);
        document.body.style.overflow = originalOverflow;
      };
    }

    const duration = 1480;
    const start = performance.now();
    let rafId = 0;
    let exitTimer = 0;
    let unmountTimer = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      // Smooth cubic ease-out so the loader settles cleanly at 100%
      const eased = 1 - Math.pow(1 - ratio, 2.4);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        exitTimer = window.setTimeout(() => {
          setExiting(true);
          document.body.style.overflow = originalOverflow;
          unmountTimer = window.setTimeout(() => {
            setMounted(false);
            onComplete?.();
          }, 700);
        }, 160);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimer);
      window.clearTimeout(unmountTimer);
      document.body.style.overflow = originalOverflow;
    };
  }, [onComplete]);

  const handleSkip = () => {
    setProgress(100);
    setExiting(true);
    document.body.style.overflow = '';
    window.setTimeout(() => {
      setMounted(false);
      onComplete?.();
    }, 420);
  };

  if (!mounted) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Supreme Roofing"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#091529] text-white overflow-hidden ${
        exiting ? 'loader-curtain-exit pointer-events-none' : ''
      }`}
    >
      {/* Subtle architectural blueprint drafting grid */}
      <div aria-hidden="true" className="absolute inset-0 loader-grid opacity-80" />

      {/* Drifting ambient refractive light behind the glass crest */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/4 h-[360px] w-[360px] rounded-full bg-blue-500/12 blur-3xl ambient-orb-a"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1/4 right-1/4 h-[320px] w-[320px] rounded-full bg-[#da291c]/15 blur-3xl ambient-orb-b"
      />

      {/* Center Frosted Glass Brand Crest */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <div className="glass-dark rounded-sm px-10 py-9 sm:px-14 sm:py-11 flex flex-col items-center">
          <div className="relative z-10 flex flex-col items-center">
            <svg
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-20 w-20 sm:h-24 sm:w-24"
              aria-hidden="true"
            >
              {/* Drawn Shield Body */}
              <path
                className="loader-shield-path"
                d="M7 18.5L20 10.2L33 18.5V27.2C33 32.5 27.1 36.1 20 38.2C12.9 36.1 7 32.5 7 27.2V18.5Z"
                fill="#152A4C"
                stroke="#FFFFFF"
                strokeWidth="1.25"
                strokeOpacity="0.6"
              />
              {/* Snapping Supreme Red Roof Peak Chevron */}
              <path
                className="loader-chevron-path"
                d="M1.8 16.4L20 3.8L38.2 16.4L35.4 19.9L20 9.4L4.6 19.9L1.8 16.4Z"
                fill="#DA291C"
              />
              {/* Subtle interior ridge highlight */}
              <path
                d="M10.2 19.6L20 13.2L29.8 19.6"
                stroke="#FFFFFF"
                strokeWidth="0.9"
                strokeOpacity="0.32"
                strokeLinecap="square"
              />
              {/* Drawn SR Monogram */}
              <path
                className="loader-monogram-path"
                d="M18.3 23C18.3 21.7 17 20.9 15.1 20.9C13.2 20.9 11.9 21.8 11.9 23.2C11.9 24.6 13.2 25.3 15.1 25.7C17 26.1 18.4 26.8 18.4 28.5C18.4 30.1 17 31.1 15 31.1C13.1 31.1 11.8 30.2 11.7 28.9"
                stroke="#FFFFFF"
                strokeWidth="2.15"
                strokeLinecap="square"
                strokeLinejoin="round"
              />
              <path
                className="loader-monogram-path"
                d="M21.9 31.1V21.1H25.7C27.5 21.1 28.6 22.1 28.6 23.8C28.6 25.3 27.6 26.2 25.9 26.4H21.9M25.4 26.4L28.7 31.1"
                stroke="#FFFFFF"
                strokeWidth="2.15"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
            </svg>

            <h1 className="loader-wordmark mt-6 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              <span>Supreme</span>{' '}
              <span className="text-[#e83c30] font-semibold">Roofing</span>
            </h1>

            <p className="loader-tagline mt-2.5 text-xs sm:text-sm font-medium tracking-wide text-slate-300">
              <span>Roofing. Done. Right.</span>
              <span aria-hidden="true" className="mx-2 text-slate-500">·</span>
              <span>Since 1987</span>
            </p>

            {/* Hairline Progress Rail */}
            <div className="mt-8 w-56 sm:w-64">
              <div className="h-[2px] w-full bg-white/15 overflow-hidden">
                <div
                  className="h-full bg-[#da291c] transition-[width] duration-75 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between font-mono text-[11px] text-slate-400 tabular-nums">
                <span>Dallas · OKC · Denver · New England</span>
                <span className="text-white/90">{progress}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Skip Control */}
      <button
        type="button"
        onClick={handleSkip}
        className="absolute bottom-6 right-6 z-10 text-xs font-medium text-slate-400 hover:text-white underline decoration-white/25 underline-offset-4 transition-colors"
      >
        Skip intro
      </button>

      {/* Crisp bottom crimson trim edge along the rising curtain */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#da291c]/40 via-[#da291c] to-[#da291c]/40"
      />
    </div>
  );
}
