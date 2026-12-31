import { useState, useEffect, type FormEvent } from 'react';
import { CheckCircle2, PhoneCall } from 'lucide-react';
import { OFFICES, SERVICES } from '../data/siteData';

export type InquiryMode = 'assessment' | 'emergency';

interface ContactSectionProps {
  selectedBranchId: string;
  onBranchChange: (branchId: string) => void;
  selectedServiceId: string;
  onServiceChange: (serviceId: string) => void;
  mode: InquiryMode;
  onModeChange: (mode: InquiryMode) => void;
  prefilledSqFt?: string;
  prefilledNotes?: string;
  prefillVersion?: number;
}

interface FormState {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  squareFootage: string;
  notes: string;
}

interface FormErrors {
  fullName?: string;
  company?: string;
  email?: string;
  phone?: string;
  notes?: string;
}

export function ContactSection({
  selectedBranchId,
  onBranchChange,
  selectedServiceId,
  onServiceChange,
  mode,
  onModeChange,
  prefilledSqFt,
  prefilledNotes,
  prefillVersion = 0,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    squareFootage: '',
    notes: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const activeOffice = OFFICES.find((o) => o.id === selectedBranchId) ?? OFFICES[0];

  useEffect(() => {
    if (mode === 'emergency' && selectedServiceId !== 'emergency-response') {
      onServiceChange('emergency-response');
    }
  }, [mode, selectedServiceId, onServiceChange]);

  useEffect(() => {
    if (prefillVersion > 0) {
      setSubmittedRef(null);
      setForm((prev) => ({
        ...prev,
        squareFootage: prefilledSqFt ?? prev.squareFootage,
        notes: prefilledNotes ?? prev.notes,
      }));
    }
  }, [prefillVersion, prefilledSqFt, prefilledNotes]);

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!form.fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    }
    if (!form.company.trim()) {
      next.company = 'Please enter your company or facility name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please provide a valid business email address.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      next.phone = 'Please provide a valid 10-digit phone number.';
    }
    if (mode === 'emergency' && !form.notes.trim()) {
      next.notes = 'Briefly describe the active leak location or storm damage.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const referenceCode = `SR-${String(Date.now()).slice(-6)}`;
    setSubmittedRef(referenceCode);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setForm({
      fullName: '',
      company: '',
      email: '',
      phone: '',
      squareFootage: '',
      notes: '',
    });
    setErrors({});
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[var(--bg-subtle)] blueprint-grid py-20 lg:py-24 border-t border-[var(--border)] transition-colors duration-200"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-24 h-[380px] w-[380px] rounded-full ambient-orb-a"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-10 h-[320px] w-[320px] rounded-full ambient-orb-b"
      />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[var(--accent)]">
                Estimating & Dispatch
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-heading)] text-balance">
                Schedule a commercial roof assessment.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)]">
                Request a scoped bid estimate, warranty compliance inspection, or immediate
                leak containment crew from the regional Supreme Roofing branch nearest your
                facility.
              </p>
            </div>

            <div className="border-t border-[var(--border-strong)] pt-6 space-y-4">
              <div>
                <p className="text-xs font-semibold text-[var(--text-subtle)]">
                  Assigned Regional Branch
                </p>
                <p className="mt-1 font-display text-lg font-bold text-[var(--text-heading)]">
                  {activeOffice.name} — {activeOffice.regionLabel}
                </p>
                <p className="mt-1 text-sm text-[var(--text-muted)]">
                  {activeOffice.addressLine1}, {activeOffice.addressLine2}
                </p>
              </div>

              <a
                href={activeOffice.phoneHref}
                className="inline-flex items-center gap-2.5 text-base font-semibold text-[var(--text-heading)] hover:text-[var(--accent)] transition-colors font-mono tabular-nums"
              >
                <PhoneCall className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>{activeOffice.phone}</span>
              </a>
            </div>

            <div className="border-t border-[var(--border-strong)] pt-6 text-sm text-[var(--text-muted)] space-y-2">
              <p>
                <span className="font-semibold text-[var(--text-heading)]">
                  General inquiries:
                </span>{' '}
                <a
                  href="mailto:info@supremeroofing.com"
                  className="underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--text-heading)] hover:decoration-[var(--accent)]"
                >
                  info@supremeroofing.com
                </a>
              </p>
              <p>
                <span className="font-semibold text-[var(--text-heading)]">
                  Standard response:
                </span>{' '}
                Estimating reviews commercial bids within one business day; emergency leaks
                route directly to regional dispatch.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 glass-surface rounded-sm p-6 sm:p-8 lg:p-10">
            {submittedRef ? (
              <div className="py-6 space-y-5">
                <div className="flex items-center gap-3 text-[var(--text-heading)]">
                  <CheckCircle2 className="h-6 w-6 text-emerald-500 shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-bold tracking-tight">
                    {mode === 'emergency'
                      ? 'Emergency dispatch request logged.'
                      : 'Assessment request received.'}
                  </h3>
                </div>
                <p className="text-base leading-relaxed text-[var(--text-muted)]">
                  Thank you,{' '}
                  <span className="font-semibold text-[var(--text-heading)]">
                    {form.fullName}
                  </span>
                  . Your inquiry for{' '}
                  <span className="font-semibold text-[var(--text-heading)]">
                    {form.company}
                  </span>{' '}
                  has been prepared for our{' '}
                  <span className="font-semibold text-[var(--text-heading)]">
                    {activeOffice.name}
                  </span>{' '}
                  team under reference{' '}
                  <span className="font-mono font-medium text-[var(--text-heading)] tabular-nums">
                    {submittedRef}
                  </span>
                  .
                </p>

                <div className="border-t border-[var(--border)] pt-5 text-sm text-[var(--text-muted)] space-y-1.5">
                  <p>
                    {mode === 'emergency'
                      ? 'For immediate crew mobilization right now, call the branch line directly:'
                      : 'Need to share blueprints or speak with estimating sooner?'}
                  </p>
                  <a
                    href={activeOffice.phoneHref}
                    className="inline-flex items-center gap-2 font-mono text-base font-medium text-[var(--accent)] hover:underline tabular-nums"
                  >
                    <PhoneCall className="h-4 w-4" aria-hidden="true" />
                    {activeOffice.phone} ({activeOffice.name})
                  </a>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-sm border border-[var(--border-strong)] px-5 py-2.5 text-sm font-semibold text-[var(--text-heading)] hover:bg-[var(--surface-muted)] transition-colors"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div
                  className="inline-flex w-full sm:w-auto rounded-sm bg-[var(--surface-muted)] p-1 border border-[var(--border)]"
                  role="tablist"
                  aria-label="Request type"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'assessment'}
                    onClick={() => onModeChange('assessment')}
                    className={`flex-1 sm:flex-none px-4 py-2 text-sm font-semibold rounded-sm whitespace-nowrap transition-colors ${
                      mode === 'assessment'
                        ? 'bg-[var(--surface)] text-[var(--text-heading)] border border-[var(--border)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-heading)]'
                    }`}
                  >
                    Project Bid / Assessment
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'emergency'}
                    onClick={() => onModeChange('emergency')}
                    className={`flex-1 sm:flex-none px-4 py-2 text-sm font-semibold rounded-sm whitespace-nowrap transition-colors ${
                      mode === 'emergency'
                        ? 'bg-[var(--accent)] text-white'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-heading)]'
                    }`}
                  >
                    24/7 Emergency Leak
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-medium text-[var(--text-heading)]"
                    >
                      Full name *
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => {
                        setForm((f) => ({ ...f, fullName: e.target.value }));
                        if (errors.fullName) setErrors((err) => ({ ...err, fullName: undefined }));
                      }}
                      className={`mt-1.5 w-full rounded-sm border px-3.5 py-2.5 text-sm text-[var(--text-heading)] bg-[var(--input-bg)] placeholder:text-[var(--text-subtle)] transition-colors focus:outline-none focus:border-[var(--text-heading)] ${
                        errors.fullName ? 'border-[var(--accent)]' : 'border-[var(--border-strong)]'
                      }`}
                      placeholder="Jordan Alvarez"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs font-medium text-[var(--accent)]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="company"
                      className="block text-sm font-medium text-[var(--text-heading)]"
                    >
                      Company / facility *
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      value={form.company}
                      onChange={(e) => {
                        setForm((f) => ({ ...f, company: e.target.value }));
                        if (errors.company) setErrors((err) => ({ ...err, company: undefined }));
                      }}
                      className={`mt-1.5 w-full rounded-sm border px-3.5 py-2.5 text-sm text-[var(--text-heading)] bg-[var(--input-bg)] placeholder:text-[var(--text-subtle)] transition-colors focus:outline-none focus:border-[var(--text-heading)] ${
                        errors.company ? 'border-[var(--accent)]' : 'border-[var(--border-strong)]'
                      }`}
                      placeholder="Northgate Logistics Center"
                    />
                    {errors.company && (
                      <p className="mt-1 text-xs font-medium text-[var(--accent)]">
                        {errors.company}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-[var(--text-heading)]"
                    >
                      Work email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm((f) => ({ ...f, email: e.target.value }));
                        if (errors.email) setErrors((err) => ({ ...err, email: undefined }));
                      }}
                      className={`mt-1.5 w-full rounded-sm border px-3.5 py-2.5 text-sm text-[var(--text-heading)] bg-[var(--input-bg)] placeholder:text-[var(--text-subtle)] transition-colors focus:outline-none focus:border-[var(--text-heading)] ${
                        errors.email ? 'border-[var(--accent)]' : 'border-[var(--border-strong)]'
                      }`}
                      placeholder="jalvarez@company.com"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-medium text-[var(--accent)]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-[var(--text-heading)]"
                    >
                      Direct phone *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm((f) => ({ ...f, phone: e.target.value }));
                        if (errors.phone) setErrors((err) => ({ ...err, phone: undefined }));
                      }}
                      className={`mt-1.5 w-full rounded-sm border px-3.5 py-2.5 text-sm text-[var(--text-heading)] bg-[var(--input-bg)] placeholder:text-[var(--text-subtle)] font-mono tabular-nums transition-colors focus:outline-none focus:border-[var(--text-heading)] ${
                        errors.phone ? 'border-[var(--accent)]' : 'border-[var(--border-strong)]'
                      }`}
                      placeholder="(214) 555-0194"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs font-medium text-[var(--accent)]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="branch"
                      className="block text-sm font-medium text-[var(--text-heading)]"
                    >
                      Regional branch
                    </label>
                    <select
                      id="branch"
                      value={selectedBranchId}
                      onChange={(e) => onBranchChange(e.target.value)}
                      className="mt-1.5 w-full rounded-sm border border-[var(--border-strong)] bg-[var(--input-bg)] px-3.5 py-2.5 text-sm text-[var(--text-heading)] focus:outline-none focus:border-[var(--text-heading)]"
                    >
                      {OFFICES.map((office) => (
                        <option key={office.id} value={office.id}>
                          {office.name} ({office.addressLine2.split(',')[1]?.trim() || office.regionLabel})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="block text-sm font-medium text-[var(--text-heading)]"
                    >
                      Primary service
                    </label>
                    <select
                      id="service"
                      value={selectedServiceId}
                      onChange={(e) => onServiceChange(e.target.value)}
                      className="mt-1.5 w-full rounded-sm border border-[var(--border-strong)] bg-[var(--input-bg)] px-3.5 py-2.5 text-sm text-[var(--text-heading)] focus:outline-none focus:border-[var(--text-heading)]"
                    >
                      {SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.id}>
                          {svc.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="squareFootage"
                    className="block text-sm font-medium text-[var(--text-heading)]"
                  >
                    Approximate roof area (optional)
                  </label>
                  <select
                    id="squareFootage"
                    value={form.squareFootage}
                    onChange={(e) => setForm((f) => ({ ...f, squareFootage: e.target.value }))}
                    className="mt-1.5 w-full rounded-sm border border-[var(--border-strong)] bg-[var(--input-bg)] px-3.5 py-2.5 text-sm text-[var(--text-heading)] focus:outline-none focus:border-[var(--text-heading)]"
                  >
                    <option value="">Select approximate facility size</option>
                    <option value="under-25k">Under 25,000 sq. ft.</option>
                    <option value="25k-100k">25,000 – 100,000 sq. ft.</option>
                    <option value="100k-300k">100,000 – 300,000 sq. ft.</option>
                    <option value="over-300k">Over 300,000 sq. ft. / multi-building</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="notes"
                    className="block text-sm font-medium text-[var(--text-heading)]"
                  >
                    {mode === 'emergency'
                      ? 'Leak location & active impact *'
                      : 'Project scope & timeline (optional)'}
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={4}
                    value={form.notes}
                    onChange={(e) => {
                      setForm((f) => ({ ...f, notes: e.target.value }));
                      if (errors.notes) setErrors((err) => ({ ...err, notes: undefined }));
                    }}
                    className={`mt-1.5 w-full rounded-sm border px-3.5 py-2.5 text-sm text-[var(--text-heading)] bg-[var(--input-bg)] placeholder:text-[var(--text-subtle)] transition-colors focus:outline-none focus:border-[var(--text-heading)] ${
                      errors.notes ? 'border-[var(--accent)]' : 'border-[var(--border-strong)]'
                    }`}
                    placeholder={
                      mode === 'emergency'
                        ? 'Example: Active leak above Dock Bay 4 following hailstorm; staging access open via west gate.'
                        : 'Share building address, current roof system if known, and target construction or inspection window.'
                    }
                  />
                  {errors.notes && (
                    <p className="mt-1 text-xs font-medium text-[var(--accent)]">{errors.notes}</p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-[var(--text-subtle)]">
                    Requests route directly to {activeOffice.name} estimating or dispatch.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-sm bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[var(--accent-hover)]"
                  >
                    {mode === 'emergency'
                      ? 'Submit Emergency Dispatch'
                      : 'Submit Assessment Request'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
