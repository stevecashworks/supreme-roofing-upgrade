import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    id: 'occupied',
    question: 'Can Supreme Roofing replace a roof while our building remains fully occupied?',
    answer:
      'Yes. We routinely perform phased replacements above active airport terminals, hospitals, schools, and cold storage warehouses. Our superintendents coordinate shift scheduling, perimeter safety barriers, noise controls, and daily watertight tie-ins so operations continue safely.',
  },
  {
    id: 'warranty',
    question: 'What manufacturer warranties can your installations carry?',
    answer:
      'Because Supreme Roofing holds Master Contractor and certified partner standing with Elevate (Firestone), Carlisle SynTec, Johns Manville, and GAF, eligible commercial assemblies can carry up to 30-year manufacturer No Dollar Limit (NDL) system warranties.',
  },
  {
    id: 'emergency',
    question: 'How does 24/7 emergency leak response work across regional branches?',
    answer:
      'Call the nearest regional office directly or submit an emergency leak ticket through our dispatch form. Stocked service crews deploy to stop active water intrusion, install temporary dry-ins, and capture photo documentation for facility teams and insurance carriers.',
  },
  {
    id: 'cold-storage',
    question: 'How is cold storage roofing different from standard commercial flat roofs?',
    answer:
      'Sub-zero and refrigerated buildings experience intense vapor drive and condensation risk. Our cold storage assemblies pair continuous warm-side vapor barriers with staggered high-R insulation and custom condenser curb flashing to protect thermal efficiency year-round.',
  },
  {
    id: 'safety',
    question: 'Can we verify your safety record and insurance certificates before bidding?',
    answer:
      'Yes. Supreme Roofing maintains an ISNetworld-audited safety program, a 0.79 NCCI EMR, a 1.06 TRIR, and completes over 10,000 hours of safety training annually. Documentation and bonding capacity are provided directly during prequalification.',
  },
];

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  return (
    <section className="bg-[var(--bg)] py-20 lg:py-24 border-t border-[var(--border)] transition-colors duration-200">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[var(--accent)]">
            Common Questions
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-heading)] text-balance">
            What facility teams ask before we step on the roof.
          </h2>
        </div>

        <div className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[var(--accent)]"
                >
                  <span className="font-display text-base sm:text-lg font-semibold text-[var(--text-heading)]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 text-[var(--text-subtle)] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[var(--accent)]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={`faq-panel-${item.id}`}
                  className={`grid transition-all duration-200 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100 pb-6' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-sm sm:text-base leading-relaxed text-[var(--text-muted)] max-w-3xl">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
