'use client';

import { useState } from 'react';
import { IMPACT_SUITES } from '@/constants/content';

export default function ImpactMetricsSection() {
  const [activeSuiteId, setActiveSuiteId] = useState<string>(IMPACT_SUITES[0].id);
  const activeSuite = IMPACT_SUITES.find((s) => s.id === activeSuiteId) ?? IMPACT_SUITES[0];

  return (
    <section id="performance" className="py-20 lg:py-24 bg-[#FAFAFA] border-b border-[#E5E7EB]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E5E7EB]">
          <div>
            <p className="text-sm font-medium text-[#1A73E8] mb-2">
              03. Measured Reliability &amp; Impact
            </p>
            <h2 className="font-display font-semibold text-3xl md:text-4xl tracking-tight text-[#111318]">
              Quantified outcomes before and after commissioning
            </h2>
            <p className="mt-3 text-base text-[#4B5563] max-w-2xl">
              Compare legacy fragmented setups against unified Smart Set Solutions integrations
              across commercial, residential, and security benchmarks.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Select performance evaluation suite"
            className="inline-flex items-center gap-1 p-1 bg-[#EAECEF] rounded-lg self-start lg:self-auto overflow-x-auto max-w-full"
          >
            {IMPACT_SUITES.map((suite) => {
              const active = suite.id === activeSuite.id;
              return (
                <button
                  key={suite.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveSuiteId(suite.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#111318] shadow-xs'
                      : 'text-[#4B5563] hover:text-[#111318]'
                  }`}
                >
                  {suite.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#111318]">
              <span className="w-3 h-3 rounded-xs inline-block bg-[#1A73E8]" aria-hidden="true" />
              <span>Integrated by Smart Set Solutions</span>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#4B5563]">
              <span className="w-3 h-3 rounded-xs inline-block bg-[#9CA3AF]" aria-hidden="true" />
              <span>Typical Fragmented Baseline</span>
            </div>
          </div>
          <p className="text-xs text-[#6B7280]">{activeSuite.methodologyNote}</p>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 grid grid-cols-1 gap-4">
            {activeSuite.metrics.map((row) => (
              <div key={row.metricName} className="p-6 rounded-xl bg-white border border-[#E5E7EB]">
                <div className="flex items-baseline justify-between gap-4 mb-4">
                  <h3 className="font-display text-lg font-semibold text-[#111318]">
                    {row.metricName}
                  </h3>
                  <span className="text-xs text-[#6B7280]">{row.unit}</span>
                </div>

                <div className="space-y-3">
                  <div className="grid grid-cols-12 items-center gap-3">
                    <div className="col-span-4 sm:col-span-3 text-xs font-medium text-[#111318]">
                      Smart Set
                    </div>
                    <div className="col-span-6 sm:col-span-7 h-2.5 rounded-sm bg-[#F3F4F6] overflow-hidden">
                      <div
                        className="h-full rounded-sm bg-[#1A73E8] transition-all duration-300"
                        style={{ width: `${row.afterScore}%` }}
                      />
                    </div>
                    <div className="col-span-2 text-right font-mono text-xs font-semibold text-[#1A73E8] tabular-nums">
                      {row.afterScore}%
                    </div>
                  </div>

                  <div className="grid grid-cols-12 items-center gap-3">
                    <div className="col-span-4 sm:col-span-3 text-xs text-[#6B7280]">
                      Legacy Setup
                    </div>
                    <div className="col-span-6 sm:col-span-7 h-2.5 rounded-sm bg-[#F3F4F6] overflow-hidden">
                      <div
                        className="h-full rounded-sm bg-[#9CA3AF] transition-all duration-300"
                        style={{ width: `${row.beforeScore}%` }}
                      />
                    </div>
                    <div className="col-span-2 text-right font-mono text-xs text-[#6B7280] tabular-nums">
                      {row.beforeScore}%
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 bg-white border border-[#E5E7EB] rounded-xl p-6 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#111318]">
                {activeSuite.label} Audit Summary
              </h3>
              <p className="mt-1 text-xs text-[#6B7280]">
                Verified post-commissioning delta across active client sites.
              </p>

              <div className="mt-6 overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] text-xs font-medium text-[#6B7280]">
                      <th className="py-2.5 pr-3">Metric</th>
                      <th className="py-2.5 px-2 text-right">Before</th>
                      <th className="py-2.5 px-2 text-right">After</th>
                      <th className="py-2.5 pl-2 text-right">Delta</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E7EB] text-sm">
                    {activeSuite.metrics.map((row) => (
                      <tr key={row.metricName}>
                        <td className="py-3.5 pr-3 font-medium text-[#111318]">
                          <div>{row.metricName}</div>
                          <div className="text-[11px] font-normal text-[#6B7280]">{row.unit}</div>
                        </td>
                        <td className="py-3.5 px-2 text-right font-mono text-[#6B7280] tabular-nums">
                          {row.beforeScore}%
                        </td>
                        <td className="py-3.5 px-2 text-right font-mono font-semibold text-[#1A73E8] tabular-nums">
                          {row.afterScore}%
                        </td>
                        <td className="py-3.5 pl-2 text-right font-mono text-xs text-[#111318] whitespace-nowrap">
                          {row.improvementNote}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E5E7EB] text-xs leading-relaxed text-[#4B5563]">
              Every installation concludes with full network documentation, failover testing, and
              direct remote support access at{' '}
              <span className="font-mono text-[#111318]">+1 (604) 721-7497</span>.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
