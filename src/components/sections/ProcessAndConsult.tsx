'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react';
import {
  DEPLOYMENT_PHASES,
  INTEGRATION_PLATFORMS,
  ROUTE_PREFIX,
  type SolutionPillar,
} from '@/constants/content';

interface ProcessAndConsultProps {
  preselectedPillar?: Exclude<SolutionPillar, 'All'>;
  preselectedSolution?: string;
  onPillarChange?: (pillar: Exclude<SolutionPillar, 'All'>) => void;
  onSolutionFocusChange?: (focus: string) => void;
}

export default function ProcessAndConsult({
  preselectedPillar,
  preselectedSolution,
  onPillarChange,
  onSolutionFocusChange,
}: ProcessAndConsultProps) {
  const [activePhaseId, setActivePhaseId] = useState<string>(DEPLOYMENT_PHASES[0].id);
  const [copiedSpec, setCopiedSpec] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [localPillar, setLocalPillar] = useState<Exclude<SolutionPillar, 'All'>>('Smart for Business');
  const [localSolutionFocus, setLocalSolutionFocus] = useState('Enterprise Network Infrastructure');
  const [deliveryMode, setDeliveryMode] = useState('On-Site Integration');
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);

  const pillar = preselectedPillar ?? localPillar;
  const solutionFocus = preselectedSolution ?? localSolutionFocus;

  const setPillar = (next: Exclude<SolutionPillar, 'All'>) => {
    setLocalPillar(next);
    onPillarChange?.(next);
  };

  const setSolutionFocus = (next: string) => {
    setLocalSolutionFocus(next);
    onSolutionFocusChange?.(next);
  };

  const activePhase =
    DEPLOYMENT_PHASES.find((p) => p.id === activePhaseId) ?? DEPLOYMENT_PHASES[0];

  const handleCopySpec = async () => {
    try {
      await navigator.clipboard.writeText(activePhase.deliverableSpec);
      setCopiedSpec(true);
      window.setTimeout(() => setCopiedSpec(false), 1800);
    } catch {
      setCopiedSpec(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    if (name.trim().length < 2) {
      setFormError('Please enter your name or organization.');
      return;
    }

    const trimmedEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: trimmedEmail,
          phone: phone.trim(),
          pillar,
          solutionFocus: solutionFocus.trim() || 'Full Ecosystem Integration',
          deliveryMode,
          notes: notes.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFormError(data.error || 'Unable to submit consultation request.');
      } else {
        setFormSuccess(
          data.message ||
            'Consultation request received. We will contact you within one business day.'
        );
        setName('');
        setEmail('');
        setPhone('');
        setNotes('');
      }
    } catch {
      setFormError('Network error while submitting request. Please call +1 (604) 721-7497.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section id="process" className="py-20 lg:py-24 bg-white border-b border-[#E5E7EB]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#1A73E8] mb-2">
                Hardware &amp; Open Standards
              </p>
              <h2 className="font-display font-semibold text-3xl md:text-4xl tracking-tight text-[#111318]">
                Proprietary endpoints and open automation buses
              </h2>
              <p className="mt-3 text-base text-[#4B5563]">
                We pair curated SmartSet hardware with proven commercial and residential standards—avoiding
                fragile vendor lock-in.
              </p>
            </div>
            <Link
              href={`${ROUTE_PREFIX}/products`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1A73E8] hover:text-[#1557B0] whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>Browse Hardware Catalog</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {INTEGRATION_PLATFORMS.map((platform) => {
              const isSelected = activePhaseId === platform.phaseId;
              return (
                <button
                  key={platform.name}
                  type="button"
                  onClick={() => {
                    setActivePhaseId(platform.phaseId);
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`group text-left p-5 rounded-xl border transition-colors duration-150 flex flex-col justify-between cursor-pointer ${
                    isSelected
                      ? 'bg-[#F8FAFF] border-[#1A73E8]'
                      : 'bg-[#FAFAFA] border-[#E5E7EB] hover:bg-white hover:border-[#CBD5E1]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-base font-semibold text-[#111318]">
                      {platform.name}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#6B7280] group-hover:text-[#1A73E8] transition-colors shrink-0" />
                  </div>
                  <span className="mt-2 text-xs text-[#4B5563]">{platform.role}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 lg:py-24 bg-[#FAFAFA]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="max-w-2xl pb-8">
            <p className="text-sm font-medium text-[#1A73E8] mb-2">
              04. Integration Process &amp; Contact
            </p>
            <h2 className="font-display font-semibold text-3xl md:text-4xl tracking-tight text-[#111318]">
              Let&apos;s connect and plan your deployment
            </h2>
            <p className="mt-3 text-base text-[#4B5563]">
              Review our four-stage commissioning workflow or reach out directly for a custom
              remote or on-site consultation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 rounded-xl border border-[#1E2430] bg-[#111318] text-white overflow-hidden flex flex-col justify-between">
              <div>
                <div className="px-4 sm:px-6 pt-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div
                    role="tablist"
                    aria-label="Deployment lifecycle phases"
                    className="flex items-center gap-1 overflow-x-auto"
                  >
                    {DEPLOYMENT_PHASES.map((phase) => {
                      const active = phase.id === activePhase.id;
                      return (
                        <button
                          key={phase.id}
                          role="tab"
                          type="button"
                          aria-selected={active}
                          onClick={() => {
                            setActivePhaseId(phase.id);
                            setCopiedSpec(false);
                          }}
                          className={`px-3 py-2.5 text-xs font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'border-[#60A5FA] text-white'
                              : 'border-transparent text-[#9CA3AF] hover:text-white'
                          }`}
                        >
                          {phase.label}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={handleCopySpec}
                    className="mb-1 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/15 text-xs font-medium text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedSpec ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#60A5FA]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy blueprint</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="px-6 py-4 bg-white/[0.03] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs sm:text-sm text-[#D1D5DB]">{activePhase.summary}</p>
                  <span className="font-mono text-xs text-[#60A5FA] whitespace-nowrap shrink-0">
                    {activePhase.duration}
                  </span>
                </div>

                <pre className="p-6 text-xs sm:text-[13px] leading-relaxed font-mono text-[#E5E7EB] overflow-x-auto">
                  <code>{activePhase.deliverableSpec}</code>
                </pre>
              </div>

              <div className="px-6 py-5 border-t border-white/10 bg-white/[0.02] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#D1D5DB]">
                <div className="flex flex-wrap items-center gap-5">
                  <a
                    href="tel:+16047217497"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors font-mono"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#60A5FA]" />
                    <span>+1 (604) 721-7497</span>
                  </a>
                  <a
                    href="mailto:reza.moghaddas@smartsetsolutions.net"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#60A5FA]" />
                    <span>reza.moghaddas@smartsetsolutions.net</span>
                  </a>
                </div>
                <span className="text-[#9CA3AF]">Serving Clients Globally</span>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl border border-[#E5E7EB] bg-white p-6 md:p-8 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#111318]">
                  Request Consultation
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                  Ready to transform your physical or digital spaces? Tell us about your goals.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="consult-name"
                        className="block text-xs font-medium text-[#111318] mb-1.5"
                      >
                        First Name / Company
                      </label>
                      <input
                        id="consult-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John / Northstar Labs"
                        required
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D1D5DB] bg-[#FAFAFA] text-[#111318] placeholder:text-[#9CA3AF] focus:bg-white focus:border-[#1A73E8] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="consult-phone"
                        className="block text-xs font-medium text-[#111318] mb-1.5"
                      >
                        Phone (Optional)
                      </label>
                      <input
                        id="consult-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 (604) 555-0192"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D1D5DB] bg-[#FAFAFA] text-[#111318] placeholder:text-[#9CA3AF] focus:bg-white focus:border-[#1A73E8] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="consult-email"
                      className="block text-xs font-medium text-[#111318] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="consult-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="john@company.com"
                      required
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D1D5DB] bg-[#FAFAFA] text-[#111318] placeholder:text-[#9CA3AF] focus:bg-white focus:border-[#1A73E8] transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="consult-pillar"
                        className="block text-xs font-medium text-[#111318] mb-1.5"
                      >
                        Service Interest
                      </label>
                      <select
                        id="consult-pillar"
                        value={pillar}
                        onChange={(e) =>
                          setPillar(e.target.value as Exclude<SolutionPillar, 'All'>)
                        }
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D1D5DB] bg-[#FAFAFA] text-[#111318] focus:bg-white focus:border-[#1A73E8] transition-colors"
                      >
                        <option value="Smart for Business">Smart for Business</option>
                        <option value="Smart for Home">Smart for Home</option>
                        <option value="Smart for People">Smart for People</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="consult-delivery"
                        className="block text-xs font-medium text-[#111318] mb-1.5"
                      >
                        Delivery Mode
                      </label>
                      <select
                        id="consult-delivery"
                        value={deliveryMode}
                        onChange={(e) => setDeliveryMode(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D1D5DB] bg-[#FAFAFA] text-[#111318] focus:bg-white focus:border-[#1A73E8] transition-colors"
                      >
                        <option value="On-Site Integration">On-Site Integration</option>
                        <option value="Remote Architecture">Remote Architecture</option>
                        <option value="Hybrid Deployment">Hybrid Deployment</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="consult-focus"
                      className="block text-xs font-medium text-[#111318] mb-1.5"
                    >
                      Primary System Focus
                    </label>
                    <input
                      id="consult-focus"
                      type="text"
                      value={solutionFocus}
                      onChange={(e) => setSolutionFocus(e.target.value)}
                      placeholder="Intelligent Boardrooms, SmartSet Hub Pro, etc."
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D1D5DB] bg-[#FAFAFA] text-[#111318] focus:bg-white focus:border-[#1A73E8] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="consult-notes"
                      className="block text-xs font-medium text-[#111318] mb-1.5"
                    >
                      Project Details
                    </label>
                    <textarea
                      id="consult-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Tell us about your goals..."
                      className="w-full px-3.5 py-2 text-sm rounded-lg border border-[#D1D5DB] bg-[#FAFAFA] text-[#111318] placeholder:text-[#9CA3AF] focus:bg-white focus:border-[#1A73E8] transition-colors resize-none"
                    />
                  </div>

                  {formError && (
                    <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                      {formError}
                    </p>
                  )}

                  {formSuccess && (
                    <p role="status" className="text-xs font-medium text-[#15803D]">
                      {formSuccess}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-2.5 px-4 text-sm font-medium text-white bg-[#111318] hover:bg-[#1A73E8] disabled:opacity-60 rounded-lg transition-colors duration-150 cursor-pointer"
                  >
                    {submitting ? 'Submitting Request...' : 'Request Consultation'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
