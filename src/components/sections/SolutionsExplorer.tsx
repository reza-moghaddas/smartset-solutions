'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import {
  SMARTSET_SOLUTIONS,
  type SmartSetSolution,
  type SolutionPillar,
} from '@/constants/content';

const PILLARS: SolutionPillar[] = [
  'All',
  'Smart for Business',
  'Smart for Home',
  'Smart for People',
];

interface SolutionsExplorerProps {
  onSelectForConsultation?: (pillar: Exclude<SolutionPillar, 'All'>, solutionName: string) => void;
}

export default function SolutionsExplorer({ onSelectForConsultation }: SolutionsExplorerProps) {
  const [selectedPillar, setSelectedPillar] = useState<SolutionPillar>('All');
  const [inspectedSolution, setInspectedSolution] = useState<SmartSetSolution | null>(null);

  const filteredSolutions =
    selectedPillar === 'All'
      ? SMARTSET_SOLUTIONS
      : SMARTSET_SOLUTIONS.filter((s) => s.pillar === selectedPillar);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInspectedSolution(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="solutions" className="py-20 lg:py-24 bg-white border-b border-[#E5E7EB]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E5E7EB]">
          <div>
            <p className="text-sm font-medium text-[#1A73E8] mb-2">01. Our Core Pillars</p>
            <h2 className="font-display font-semibold text-3xl md:text-4xl tracking-tight text-[#111318]">
              Tailored automation ecosystems designed around your needs
            </h2>
            <p className="mt-3 text-base text-[#4B5563] max-w-2xl">
              Filter across commercial, residential, and personal frameworks—or open any dedicated
              solution page for deep architectural specs.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter solutions by client pillar"
            className="inline-flex items-center gap-1 p-1 bg-[#F3F4F6] rounded-lg self-start lg:self-auto overflow-x-auto max-w-full"
          >
            {PILLARS.map((pillar) => {
              const active = selectedPillar === pillar;
              return (
                <button
                  key={pillar}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedPillar(pillar)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#111318] shadow-xs'
                      : 'text-[#4B5563] hover:text-[#111318]'
                  }`}
                >
                  {pillar}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSolutions.map((solution) => (
            <article
              key={solution.id}
              className="group flex flex-col justify-between p-6 rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] hover:bg-white hover:border-[#CBD5E1] transition-colors duration-150"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-[#6B7280] tabular-nums">
                  <span>{solution.pillar}</span>
                  <span aria-hidden="true">·</span>
                  <span>{solution.domainTag}</span>
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold text-[#111318] tracking-tight">
                  {solution.name}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">{solution.summary}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E5E7EB] flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-[#4B5563] truncate tabular-nums">
                  {solution.slaTarget} · {solution.deploymentTimeline}
                </span>

                <button
                  type="button"
                  onClick={() => setInspectedSolution(solution)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A73E8] hover:text-[#1557B0] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Inspect blueprint</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {inspectedSolution && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/35 backdrop-blur-[2px]"
          onClick={() => setInspectedSolution(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="inspector-solution-title"
        >
          <div
            className="w-full max-w-xl bg-white h-full overflow-y-auto border-l border-[#E5E7EB] p-6 md:p-8 flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#E5E7EB]">
                <div>
                  <p className="text-xs text-[#6B7280] tabular-nums">
                    {inspectedSolution.pillar} · {inspectedSolution.domainTag} ·{' '}
                    {inspectedSolution.deliveryScope}
                  </p>
                  <h3
                    id="inspector-solution-title"
                    className="mt-1.5 font-display text-2xl font-semibold text-[#111318]"
                  >
                    {inspectedSolution.name}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setInspectedSolution(null)}
                  aria-label="Close solution blueprint drawer"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#4B5563] hover:text-[#111318] hover:bg-[#F3F4F6] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="mt-6 text-sm md:text-base leading-relaxed text-[#4B5563]">
                {inspectedSolution.summary}
              </p>

              <div className="mt-6 p-5 rounded-xl bg-[#FAFAFA] border border-[#E5E7EB]">
                <h4 className="text-xs font-semibold text-[#111318]">Integration Architecture</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                  {inspectedSolution.architecturalHighlight}
                </p>
              </div>

              <dl className="mt-6 divide-y divide-[#E5E7EB] border-y border-[#E5E7EB] text-sm">
                <div className="py-3.5 flex items-center justify-between gap-4">
                  <dt className="text-[#6B7280]">Supported Protocols</dt>
                  <dd className="font-mono text-xs text-[#111318] text-right">
                    {inspectedSolution.coreProtocols}
                  </dd>
                </div>
                <div className="py-3.5 flex items-center justify-between gap-4">
                  <dt className="text-[#6B7280]">Target Environments</dt>
                  <dd className="font-medium text-[#111318] text-right">
                    {inspectedSolution.targetEnvironment}
                  </dd>
                </div>
                <div className="py-3.5 flex items-center justify-between gap-4">
                  <dt className="text-[#6B7280]">Delivery Model</dt>
                  <dd className="font-medium text-[#111318] text-right">
                    {inspectedSolution.deliveryScope}
                  </dd>
                </div>
                <div className="py-3.5 flex items-center justify-between gap-4">
                  <dt className="text-[#6B7280]">Typical Timeline</dt>
                  <dd className="font-medium text-[#111318] tabular-nums">
                    {inspectedSolution.deploymentTimeline}
                  </dd>
                </div>
              </dl>

              <div className="mt-6">
                <h4 className="text-xs font-semibold text-[#111318] mb-3">
                  Measured Deployment Outcomes
                </h4>
                <div className="grid grid-cols-3 gap-4">
                  {inspectedSolution.keyOutcomes.map((item) => (
                    <div
                      key={item.label}
                      className="p-3.5 rounded-lg bg-[#FAFAFA] border border-[#E5E7EB]"
                    >
                      <div className="text-lg font-semibold text-[#111318] tabular-nums">
                        {item.metric}
                      </div>
                      <div className="text-xs text-[#6B7280] mt-0.5">{item.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E5E7EB] space-y-3">
              <button
                type="button"
                onClick={() => {
                  const { pillar, name } = inspectedSolution;
                  setInspectedSolution(null);
                  onSelectForConsultation?.(pillar, name);
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full py-3 px-5 inline-flex items-center justify-center gap-2 text-sm font-medium text-white bg-[#1A73E8] hover:bg-[#1557B0] rounded-lg transition-colors cursor-pointer"
              >
                <span>Request {inspectedSolution.name} Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <Link
                href={inspectedSolution.routeHref}
                onClick={() => setInspectedSolution(null)}
                className="w-full py-2.5 px-5 inline-flex items-center justify-center gap-2 text-sm font-medium text-[#111318] bg-[#F3F4F6] hover:bg-[#E5E7EB] rounded-lg transition-colors"
              >
                <span>View full {inspectedSolution.pillar} page</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
