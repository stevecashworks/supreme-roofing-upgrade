interface SectionRailItem {
  id: string;
  label: string;
}

const RAIL_ITEMS: SectionRailItem[] = [
  { id: 'top', label: 'Overview' },
  { id: 'services', label: 'Services' },
  { id: 'systems', label: 'Systems' },
  { id: 'industries', label: 'Planner' },
  { id: 'projects', label: 'Projects' },
  { id: 'safety', label: 'Safety' },
  { id: 'locations', label: 'Locations' },
  { id: 'contact', label: 'Contact' },
];

interface SectionScrollRailProps {
  activeSectionId: string;
}

export function SectionScrollRail({ activeSectionId }: SectionScrollRailProps) {
  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      aria-label="Page section scroller"
      className="fixed right-4 top-1/2 -translate-y-1/2 z-30 hidden xl:flex flex-col items-end gap-2.5"
    >
      {RAIL_ITEMS.map((item) => {
        const isActive =
          activeSectionId === item.id || (!activeSectionId && item.id === 'top');
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => jumpTo(item.id)}
            aria-label={`Scroll to ${item.label}`}
            aria-current={isActive ? 'true' : undefined}
            className="group flex items-center gap-2.5 py-1 focus-visible:outline-offset-4"
          >
            <span
              className={`text-[11px] font-medium whitespace-nowrap transition-all duration-200 ${
                isActive
                  ? 'opacity-100 translate-x-0 text-[var(--text-heading)]'
                  : 'opacity-0 translate-x-1 text-[var(--text-subtle)] group-hover:opacity-100 group-hover:translate-x-0'
              }`}
            >
              {item.label}
            </span>
            <span
              className={`block h-[2px] rounded-full transition-all duration-300 ${
                isActive
                  ? 'w-7 bg-[var(--accent)]'
                  : 'w-3 bg-[var(--border-strong)] group-hover:w-5 group-hover:bg-[var(--text-heading)]'
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
