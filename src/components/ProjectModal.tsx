import { useEffect, useState } from 'react';
import { X, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import type { ProjectItem } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  allProjects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
  onClose: () => void;
  onInquireSimilar: () => void;
}

type BriefTab = 'challenge' | 'solution' | 'outcome';

export function ProjectModal({
  project,
  allProjects,
  onSelectProject,
  onClose,
  onInquireSimilar,
}: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<BriefTab>('challenge');

  const currentIndex = project ? allProjects.findIndex((p) => p.id === project.id) : -1;

  const goPrev = () => {
    if (currentIndex < 0 || allProjects.length < 2) return;
    const prevIdx = (currentIndex - 1 + allProjects.length) % allProjects.length;
    onSelectProject(allProjects[prevIdx]);
    setActiveTab('challenge');
  };

  const goNext = () => {
    if (currentIndex < 0 || allProjects.length < 2) return;
    const nextIdx = (currentIndex + 1) % allProjects.length;
    onSelectProject(allProjects[nextIdx]);
    setActiveTab('challenge');
  };

  useEffect(() => {
    if (!project) return;
    setActiveTab('challenge');
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project?.id]);

  if (!project) return null;

  const tabContent: Record<BriefTab, { heading: string; body: string }> = {
    challenge: { heading: 'Operational Challenge', body: project.challenge },
    solution: { heading: 'Engineered Execution', body: project.solution },
    outcome: { heading: 'Verified Outcome', body: project.outcome },
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 sm:p-6 backdrop-blur-[4px] animate-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[var(--surface)] rounded-sm border border-[var(--border-strong)] max-h-[90vh] overflow-y-auto animate-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] w-full bg-[#0c1b33] overflow-hidden">
          <ResilientImage
            src={project.image}
            alt={project.alt}
            fallbackLabel={project.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c1b33]/90 via-[#0c1b33]/30 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-sm bg-white/95 text-[#0c1b33] hover:bg-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white">
            <p className="text-xs font-medium text-slate-200">
              <span>{project.category}</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>{project.location}</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>{project.recognition}</span>
            </p>
            <h3
              id="project-modal-title"
              className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-balance"
            >
              {project.title}
            </h3>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div
            className="flex flex-wrap gap-1 border-b border-[var(--border)] pb-3"
            role="tablist"
            aria-label="Project brief sections"
          >
            {(
              [
                { id: 'challenge', label: '01. Challenge' },
                { id: 'solution', label: '02. Solution' },
                { id: 'outcome', label: '03. Outcome' },
              ] as { id: BriefTab; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-sm px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'bg-[var(--primary-solid)] text-[var(--primary-solid-text)]'
                    : 'text-[var(--text-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-heading)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="min-h-[100px]">
            <h4 className="text-xs font-semibold text-[var(--accent)]">
              {tabContent[activeTab].heading}
            </h4>
            <p className="mt-2 text-base leading-relaxed text-[var(--text-muted)]">
              {tabContent[activeTab].body}
            </p>
          </div>

          <div className="border-t border-[var(--border)] pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[var(--text-subtle)]">
                Roof System Installed
              </p>
              <p className="mt-0.5 text-sm font-semibold text-[var(--text-heading)]">
                {project.system}
              </p>
            </div>
            <p className="font-mono text-xs text-[var(--text-subtle)] tabular-nums shrink-0">
              Project 0{currentIndex + 1} / 0{allProjects.length}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t border-[var(--border)] pt-6">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous project"
                className="inline-flex items-center justify-center gap-1 rounded-sm border border-[var(--border-strong)] px-3 py-2 text-xs font-semibold text-[var(--text-heading)] hover:bg-[var(--surface-muted)] transition-colors"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Prev
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next project"
                className="inline-flex items-center justify-center gap-1 rounded-sm border border-[var(--border-strong)] px-3 py-2 text-xs font-semibold text-[var(--text-heading)] hover:bg-[var(--surface-muted)] transition-colors"
              >
                Next
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onInquireSimilar();
              }}
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap"
            >
              Discuss a Similar Facility
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
