import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';

type FacilityType = 'logistics' | 'cold-storage' | 'healthcare' | 'retail';
type ConditionLevel = 'sound' | 'minor-wear' | 'recurring-leaks' | 'storm-damage';

interface LifecyclePlannerProps {
  onSendPlan: (opts: {
    serviceId: string;
    mode: 'assessment' | 'emergency';
    squareFootageValue: string;
    summaryNote: string;
  }) => void;
}

const FACILITY_TYPES: { id: FacilityType; label: string; sensitivity: number }[] = [
  { id: 'logistics', label: 'Warehouse / Logistics', sensitivity: 1.0 },
  { id: 'cold-storage', label: 'Cold Storage / Food', sensitivity: 1.35 },
  { id: 'healthcare', label: 'Healthcare / Data Center', sensitivity: 1.4 },
  { id: 'retail', label: 'Retail / Office / Auto', sensitivity: 1.05 },
];

const CONDITION_LEVELS: { id: ConditionLevel; label: string; risk: number }[] = [
  { id: 'sound', label: 'No leaks — proactive check', risk: 0 },
  { id: 'minor-wear', label: 'Minor flashing or drain wear', risk: 1 },
  { id: 'recurring-leaks', label: 'Recurring leaks in heavy rain', risk: 2 },
  { id: 'storm-damage', label: 'Recent hail or wind event', risk: 3 },
];

function formatSqFt(sqft: number): string {
  return `${sqft.toLocaleString()} sq. ft.`;
}

function mapSizeBucket(sqft: number): string {
  if (sqft < 25000) return 'under-25k';
  if (sqft <= 100000) return '25k-100k';
  if (sqft <= 300000) return '100k-300k';
  return 'over-300k';
}

export function LifecyclePlanner({ onSendPlan }: LifecyclePlannerProps) {
  const [facility, setFacility] = useState<FacilityType>('logistics');
  const [sqft, setSqft] = useState<number>(125000);
  const [ageYears, setAgeYears] = useState<number>(14);
  const [condition, setCondition] = useState<ConditionLevel>('minor-wear');

  const recommendation = useMemo(() => {
    const facilityMeta = FACILITY_TYPES.find((f) => f.id === facility)!;
    const conditionMeta = CONDITION_LEVELS.find((c) => c.id === condition)!;

    const urgencyScore = Math.min(
      100,
      Math.round(ageYears * 2.2 + conditionMeta.risk * 20 + (facilityMeta.sensitivity - 1) * 28),
    );

    if (condition === 'storm-damage') {
      return {
        serviceId: 'emergency-response',
        mode: 'emergency' as const,
        program: 'Emergency Diagnostics & Stabilization',
        cadence: 'Immediate dispatch + moisture survey',
        window: 'Within 24–48 hours',
        summary:
          'Prioritize rapid watertight containment, core-cut moisture mapping, and photo documentation before long-term replacement or insurance claims.',
        urgencyScore,
        relativeBars: [
          { label: 'Emergency patch + inspect', value: 18, active: true },
          { label: 'Restorative coating (if dry)', value: 44, active: false },
          { label: 'Full phased replacement', value: 100, active: false },
        ],
      };
    }

    if (facility === 'cold-storage' && (ageYears >= 12 || condition === 'recurring-leaks')) {
      return {
        serviceId: 'cold-storage-roofing',
        mode: 'assessment' as const,
        program: 'Cold Storage Thermal & Vapor Review',
        cadence: 'Quarterly thermal / infrared audits',
        window: 'Next 30 days',
        summary:
          'Cold-chain roofs face rapid condensation and energy loss once vapor barriers age. Schedule an infrared scan and deck review before ice buildup spreads.',
        urgencyScore,
        relativeBars: [
          { label: 'Quarterly preventive care', value: 14, active: false },
          { label: 'Targeted vapor-barrier repair', value: 46, active: true },
          { label: 'Full sub-zero assembly', value: 100, active: false },
        ],
      };
    }

    if (condition === 'recurring-leaks' || ageYears >= 21) {
      return {
        serviceId: 'new-construction-replacement',
        mode: 'assessment' as const,
        program: 'Phased Roof Replacement Planning',
        cadence: 'Budget & core-cut engineering walk',
        window: '1–3 months',
        summary:
          'At this roof age and leak profile, reactive patching typically costs more over 5 years than a phased NDL-warrantied replacement or recover.',
        urgencyScore,
        relativeBars: [
          { label: 'Reactive patch cycle (5 yr)', value: 68, active: false },
          { label: 'Recover / coating (if dry)', value: 52, active: false },
          { label: 'NDL phased replacement', value: 100, active: true },
        ],
      };
    }

    if (ageYears >= 12 && condition === 'minor-wear') {
      return {
        serviceId: 'green-solutions-coatings',
        mode: 'assessment' as const,
        program: 'Restorative Coating Assessment',
        cadence: 'Biannual inspection + moisture test',
        window: '2–6 months',
        summary:
          'If core cuts confirm dry insulation, a restorative silicone or acrylic coating can extend serviceable roof life 10–20 years at roughly half the cost of tear-off.',
        urgencyScore,
        relativeBars: [
          { label: 'Preventive maintenance', value: 12, active: false },
          { label: 'Restorative coating system', value: 45, active: true },
          { label: 'Full tear-off & replace', value: 100, active: false },
        ],
      };
    }

    return {
      serviceId: 'maintenance-repairs',
      mode: 'assessment' as const,
      program: 'Preventive Maintenance Program',
      cadence: 'Biannual inspections & drain care',
      window: 'Routine seasonal schedule',
      summary:
        'Scheduled drain clearing, flashing checks, and photo logs protect existing manufacturer warranties and defer capital replacement expenses.',
      urgencyScore,
      relativeBars: [
        { label: 'Preventive maintenance', value: 12, active: true },
        { label: 'Mid-life coating option', value: 46, active: false },
        { label: 'Full tear-off & replace', value: 100, active: false },
      ],
    };
  }, [facility, ageYears, condition]);

  const handleSend = () => {
    const facilityLabel = FACILITY_TYPES.find((f) => f.id === facility)?.label ?? facility;
    const conditionLabel = CONDITION_LEVELS.find((c) => c.id === condition)?.label ?? condition;
    onSendPlan({
      serviceId: recommendation.serviceId,
      mode: recommendation.mode,
      squareFootageValue: mapSizeBucket(sqft),
      summaryNote: `Facility profile: ${facilityLabel}, approx. ${formatSqFt(sqft)}, roof age ~${ageYears} yrs. Current condition: ${conditionLabel}. Recommended path: ${recommendation.program}.`,
    });
  };

  return (
    <div className="glass-surface glass-sheen glass-sheen-slow rounded-sm p-6 sm:p-8 lg:p-10">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[var(--border)] pb-5">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[var(--accent)]">
            Interactive Planning Tool
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-[var(--text-heading)]">
            Facility Roof Action Planner
          </h3>
        </div>
        <p className="text-xs text-[var(--text-subtle)]">
          Illustrative guidance · Not a binding quote
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        <div className="xl:col-span-7 space-y-6">
          <div>
            <p className="text-xs font-semibold text-[var(--text-heading)] mb-2.5">
              1. Building Type
            </p>
            <div className="grid grid-cols-2 gap-2">
              {FACILITY_TYPES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFacility(item.id)}
                  className={`rounded-sm border px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                    facility === item.id
                      ? 'border-[var(--primary-solid)] bg-[var(--primary-solid)] text-[var(--primary-solid-text)]'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-heading)]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <label
                  htmlFor="roof-sqft"
                  className="text-xs font-semibold text-[var(--text-heading)]"
                >
                  2. Roof Area
                </label>
                <span className="font-mono text-xs font-medium text-[var(--accent)] tabular-nums">
                  {formatSqFt(sqft)}
                </span>
              </div>
              <input
                id="roof-sqft"
                type="range"
                min={10000}
                max={500000}
                step={5000}
                value={sqft}
                onChange={(e) => setSqft(Number(e.target.value))}
                className="mt-3 w-full accent-[var(--accent)] cursor-pointer"
              />
              <div className="mt-1 flex justify-between font-mono text-[11px] text-[var(--text-subtle)] tabular-nums">
                <span>10k</span>
                <span>250k</span>
                <span>500k+</span>
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-2">
                <label
                  htmlFor="roof-age"
                  className="text-xs font-semibold text-[var(--text-heading)]"
                >
                  3. Approximate Age
                </label>
                <span className="font-mono text-xs font-medium text-[var(--accent)] tabular-nums">
                  {ageYears} {ageYears === 1 ? 'year' : 'years'}
                </span>
              </div>
              <input
                id="roof-age"
                type="range"
                min={1}
                max={30}
                step={1}
                value={ageYears}
                onChange={(e) => setAgeYears(Number(e.target.value))}
                className="mt-3 w-full accent-[var(--accent)] cursor-pointer"
              />
              <div className="mt-1 flex justify-between font-mono text-[11px] text-[var(--text-subtle)] tabular-nums">
                <span>New</span>
                <span>15 yrs</span>
                <span>30 yrs</span>
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-[var(--text-heading)] mb-2.5">
              4. Current Condition
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {CONDITION_LEVELS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCondition(item.id)}
                  className={`rounded-sm border px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                    condition === item.id
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-heading)]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="xl:col-span-5 flex flex-col justify-between bg-[var(--bg-subtle)] border border-[var(--border)] rounded-sm p-5 sm:p-6 space-y-5">
          <div>
            <p className="text-xs font-semibold text-[var(--accent)]">Recommended Path</p>
            <h4 className="mt-1 font-display text-xl font-bold tracking-tight text-[var(--text-heading)]">
              {recommendation.program}
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
              {recommendation.summary}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-[var(--border)] pt-4 text-xs">
            <div>
              <p className="text-[var(--text-subtle)]">Suggested Window</p>
              <p className="mt-0.5 font-semibold text-[var(--text-heading)]">
                {recommendation.window}
              </p>
            </div>
            <div>
              <p className="text-[var(--text-subtle)]">Inspection Cadence</p>
              <p className="mt-0.5 font-semibold text-[var(--text-heading)]">
                {recommendation.cadence}
              </p>
            </div>
          </div>

          <div className="border-t border-[var(--border)] pt-4 space-y-2.5">
            <p className="text-[11px] font-semibold text-[var(--text-subtle)]">
              Relative Capital Scale vs. Full Replacement
            </p>
            {recommendation.relativeBars.map((bar) => (
              <div key={bar.label} className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span
                    className={
                      bar.active
                        ? 'font-semibold text-[var(--text-heading)]'
                        : 'text-[var(--text-muted)]'
                    }
                  >
                    {bar.label}
                  </span>
                  <span className="font-mono tabular-nums text-[var(--text-subtle)]">
                    {bar.value}%
                  </span>
                </div>
                <div className="h-2 w-full bg-[var(--border)] rounded-[1px] overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      bar.active ? 'bg-[var(--accent)]' : 'bg-[var(--primary-solid)]/45'
                    }`}
                    style={{ width: `${bar.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={handleSend}
            className="w-full inline-flex items-center justify-center gap-2 rounded-sm bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
          >
            Send Profile to Estimating
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
