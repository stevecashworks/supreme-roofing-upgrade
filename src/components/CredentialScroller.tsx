const SCROLL_ITEMS = [
  'Elevate Master Contractor',
  'Carlisle SynTec Authorized',
  'Johns Manville Peak Advantage',
  'GAF Master Commercial',
  'NTRCA Golden Hammer Winner',
  'NRCA Golden Circle Award',
  'ISNetworld Safety Audited',
  'DFW Terminal A Phased Build',
  '0.79 NCCI EMR Rating',
  '200M+ Sq. Ft. Installed',
  '24/7 Emergency Dispatch',
  'Cold Storage Specialists',
];

export function CredentialScroller() {
  const items = [...SCROLL_ITEMS, ...SCROLL_ITEMS];

  return (
    <div
      aria-label="Certifications, awards, and commercial milestones"
      className="relative border-b border-[var(--border)] bg-[var(--surface)] overflow-hidden"
    >
      <div className="marquee-viewport py-4">
        <div className="marquee-track flex items-center gap-10 pr-10">
          {items.map((label, idx) => (
            <span
              key={`${label}-${idx}`}
              className="inline-flex items-center gap-10 whitespace-nowrap shrink-0 text-xs font-semibold tracking-wide text-[var(--text-muted)]"
            >
              <span>{label}</span>
              <span
                aria-hidden="true"
                className="h-1 w-1 rotate-45 bg-[var(--accent)] shrink-0 opacity-75"
              />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
