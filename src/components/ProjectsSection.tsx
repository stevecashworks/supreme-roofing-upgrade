import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, LayoutGrid, Rows3 } from 'lucide-react';
import type { ProjectItem } from '../data/siteData';
import { ResilientImage } from './ResilientImage';
import { GlassCard } from './GlassCard';

type ProjectCategoryFilter = 'All' | ProjectItem['category'];
const PROJECT_FILTERS: ProjectCategoryFilter[] = [
  'All',
  'Aviation',
  'Cold Storage',
  'Commercial',
  'Automotive',
];

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onOpenProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ projects, onOpenProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectCategoryFilter>('All');
  const [viewMode, setViewMode] = useState<'scroller' | 'grid'>('scroller');
  const [scrollPct, setScrollPct] = useState<number>(0);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const filtered =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  const getCount = (cat: ProjectCategoryFilter) =>
    cat === 'All' ? projects.length : projects.filter((p) => p.category === cat).length;

  useEffect(() => {
    const el = trackRef.current;
    if (!el || viewMode !== 'scroller') return;
    el.scrollTo({ left: 0, behavior: 'smooth' });
    setScrollPct(0);
  }, [filter, viewMode]);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const max = Math.max(1, el.scrollWidth - el.clientWidth);
    setScrollPct(Math.min(100, Math.max(0, (el.scrollLeft / max) * 100)));
  };

  const scrollByCard = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(320, el.clientWidth * 0.65);
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const renderCard = (project: ProjectItem, isScroller: boolean) => (
    <div
      key={project.id}
      className={
        isScroller
          ? 'w-[86vw] sm:w-[440px] lg:w-[500px] shrink-0 snap-start'
          : 'w-full'
      }
    >
      <GlassCard sheen lift className="h-full flex flex-col">
        <article
          onClick={() => onOpenProject(project)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenProject(project);
            }
          }}
          tabIndex={0}
          role="button"
          aria-label={`Inspect project brief for ${project.title}`}
          className="group cursor-pointer flex h-full flex-col focus-visible:outline-none"
        >
          <div className="aspect-[4/3] w-full overflow-hidden bg-[#0c1b33]">
            <ResilientImage
              src={project.image}
              alt={project.alt}
              fallbackLabel={project.title}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.045]"
            />
          </div>
          <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
            <div>
              <p className="text-xs font-medium text-[var(--text-subtle)]">
                <span>{project.category}</span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span>{project.location}</span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span className="text-[var(--text-heading)]">{project.recognition}</span>
              </p>
              <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-heading)] group-hover:text-[var(--accent)] transition-colors">
                {project.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                {project.summary}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[var(--border)] flex items-center justify-between gap-4">
              <span className="text-xs font-medium text-[var(--text-subtle)] truncate">
                {project.system}
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-heading)] group-hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0">
                Read Brief
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </span>
            </div>
          </div>
        </article>
      </GlassCard>
    </div>
  );

  return (
    <section
      id="projects"
      className="relative bg-[var(--bg)] py-20 lg:py-24 overflow-hidden transition-colors duration-200"
    >
      {/* Subtle drifting light behind frosted glass project cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-[380px] w-[380px] rounded-full ambient-orb-a"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-10 h-[340px] w-[340px] rounded-full ambient-orb-b"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[var(--accent)]">
              Selected Commercial Work
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-heading)] text-balance">
              Proven execution across complex building envelopes.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Interactive category filter */}
            <div
              className="flex flex-wrap items-center gap-1 rounded-sm bg-[var(--surface-muted)] p-1 border border-[var(--border)]"
              role="tablist"
              aria-label="Filter projects by sector"
            >
              {PROJECT_FILTERS.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(cat)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-sm whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[var(--surface)] text-[var(--text-heading)] border border-[var(--border)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-heading)]'
                    }`}
                  >
                    {cat}{' '}
                    <span className="font-mono text-[11px] opacity-65 tabular-nums">
                      {getCount(cat)}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Scroller / Grid view switch */}
            <div
              className="inline-flex items-center gap-1 rounded-sm bg-[var(--surface-muted)] p-1 border border-[var(--border)]"
              role="group"
              aria-label="Project layout mode"
            >
              <button
                type="button"
                aria-label="Horizontal scroller view"
                aria-pressed={viewMode === 'scroller'}
                onClick={() => setViewMode('scroller')}
                className={`p-1.5 rounded-sm transition-colors ${
                  viewMode === 'scroller'
                    ? 'bg-[var(--surface)] text-[var(--text-heading)] border border-[var(--border)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-heading)]'
                }`}
              >
                <Rows3 className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-sm transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[var(--surface)] text-[var(--text-heading)] border border-[var(--border)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-heading)]'
                }`}
              >
                <LayoutGrid className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {viewMode === 'scroller' ? (
          <div className="mt-10">
            <div
              ref={trackRef}
              onScroll={handleScroll}
              className="snap-scroller flex gap-6 overflow-x-auto pb-4 -mx-6 px-6 lg:mx-0 lg:px-0"
            >
              {filtered.map((project) => renderCard(project, true))}
            </div>

            {/* Scroller controls + live progress rail */}
            <div className="mt-5 flex items-center gap-5">
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => scrollByCard(-1)}
                  aria-label="Scroll projects left"
                  className="glass-surface inline-flex h-10 w-10 items-center justify-center rounded-sm text-[var(--text-heading)] hover:border-[var(--accent)] transition-colors"
                >
                  <ChevronLeft className="h-4 w-4 relative z-10" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByCard(1)}
                  aria-label="Scroll projects right"
                  className="glass-surface inline-flex h-10 w-10 items-center justify-center rounded-sm text-[var(--text-heading)] hover:border-[var(--accent)] transition-colors"
                >
                  <ChevronRight className="h-4 w-4 relative z-10" aria-hidden="true" />
                </button>
              </div>

              <div className="relative h-[2px] flex-1 bg-[var(--border)] overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 bg-[var(--accent)] transition-all duration-150 ease-out"
                  style={{
                    width: `${Math.max(22, scrollPct || 22)}%`,
                  }}
                />
              </div>

              <span className="font-mono text-xs text-[var(--text-subtle)] whitespace-nowrap tabular-nums">
                Drag or scroll · {filtered.length} {filtered.length === 1 ? 'brief' : 'briefs'}
              </span>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {filtered.map((project) => renderCard(project, false))}
          </div>
        )}
      </div>
    </section>
  );
}
