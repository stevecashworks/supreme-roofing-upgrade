import { useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';
import type { ServiceItem } from '../data/siteData';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onRequestService: (serviceId: string) => void;
}

export function ServiceModal({ service, onClose, onRequestService }: ServiceModalProps) {
  useEffect(() => {
    if (!service) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 sm:p-6 backdrop-blur-[4px] animate-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[var(--surface)] rounded-sm border border-[var(--border-strong)] max-h-[90vh] overflow-y-auto animate-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-6 border-b border-[var(--border)] p-6 sm:p-8">
          <div>
            <p className="font-mono text-xs text-[var(--text-subtle)] tabular-nums">
              {service.index}. Commercial Division
            </p>
            <h3
              id="service-modal-title"
              className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-heading)]"
            >
              {service.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-[var(--text-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-heading)] transition-colors shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <p className="text-base leading-relaxed text-[var(--text-muted)]">{service.fullDesc}</p>

          <div className="border-t border-[var(--border)] pt-6">
            <h4 className="text-xs font-semibold tracking-wide text-[var(--text-subtle)]">
              Assemblies & Scope Covered
            </h4>
            <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[var(--text-heading)]">
              {service.assemblies.map((item) => (
                <li key={item} className="flex items-baseline gap-2.5">
                  <span
                    className="h-1.5 w-1.5 bg-[var(--accent)] shrink-0 translate-y-[-1px]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-[var(--border)] pt-6">
            <div>
              <h4 className="text-xs font-semibold text-[var(--text-subtle)]">
                Warranty Protection
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-heading)]">
                {service.warranties}
              </p>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-[var(--text-subtle)]">
                Primary Facilities
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-heading)]">
                {service.idealFor}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3 border-t border-[var(--border)] pt-6">
            <button
              type="button"
              onClick={onClose}
              className="rounded-sm border border-[var(--border-strong)] px-5 py-2.5 text-sm font-medium text-[var(--text-heading)] hover:bg-[var(--surface-muted)] transition-colors whitespace-nowrap"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onRequestService(service.id);
                onClose();
              }}
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap"
            >
              Request Bid for This Service
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
