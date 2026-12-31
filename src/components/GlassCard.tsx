import type { MouseEvent, ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  sheen?: boolean;
  sheenSlow?: boolean;
  lift?: boolean;
}

export function GlassCard({
  children,
  className = '',
  sheen = false,
  sheenSlow = false,
  lift = false,
}: GlassCardProps) {
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mx', `${x}px`);
    e.currentTarget.style.setProperty('--my', `${y}px`);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`glass-surface rounded-sm ${sheen ? 'glass-sheen' : ''} ${
        sheenSlow ? 'glass-sheen-slow' : ''
      } ${lift ? 'hover:-translate-y-1' : ''} ${className}`}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
