'use client';

import { useState } from 'react';
import { ARCHITECTURE_LAYERS } from '@/constants/content';

type ScopeEnv = 'business' | 'home' | 'people';
type ScopeSize = 'compact' | 'mid' | 'enterprise';
type SecurityTier = 'standard' | 'zerotrust';

const ENV_SPECS: Record<
  ScopeEnv,
  { label: string; baseNodes: number; baseVlans: number; baseWeeks: number; savingsPct: number }
> = {
  business: { label: 'Smart for Business', baseNodes: 14, baseVlans: 4, baseWeeks: 2, savingsPct: 30 },
  home: { label: 'Smart for Home', baseNodes: 9, baseVlans: 3, baseWeeks: 2, savingsPct: 26 },
  people: { label: 'Smart for People', baseNodes: 4, baseVlans: 2, baseWeeks: 1, savingsPct: 18 },
};

const SIZE_MULTIPLIER: Record<ScopeSize, { label: string; factor: number; weekAdd: number }> = {
  compact: { label: '< 2,500 sq ft', factor: 1, weekAdd: 0 },
  mid: { label: '2,500 – 8,000 sq ft', factor: 1.8, weekAdd: 1 },
  enterprise: { label: '8,000+ sq ft', factor: 3.1, weekAdd: 2 },
};

const SECURITY_OPTIONS: Record<SecurityTier, { label: string; extraVlans: number; hardwareNote: string }> = {
  standard: {
    label: 'Encrypted Local',
    extraVlans: 0,
    hardwareNote: 'Local NVR + Segmented Guest/IoT VLANs + WireGuard Remote Access',
  },
  zerotrust: {
    label: 'Zero-Trust Biometric',
    extraVlans: 2,
    hardwareNote: 'Biometric Access Control + FIDO2 Keys + 802.1X NAC + Encrypted PoE NVR',
  },
};

export default function SystemArchitecture() {
  const [activeLayerId, setActiveLayerId] = useState<string>(ARCHITECTURE_LAYERS[0].id);
  const [env, setEnv] = useState<ScopeEnv>('business');
  const [size, setSize] = useState<ScopeSize>('mid');
  const [security, setSecurity] = useState<SecurityTier>('zerotrust');

  const activeLayer =
    ARCHITECTURE_LAYERS.find((l) => l.id === activeLayerId) ?? ARCHITECTURE_LAYERS[0];

  const envSpec = ENV_SPECS[env];
  const sizeSpec = SIZE_MULTIPLIER[size];
  const secSpec = SECURITY_OPTIONS[security];

  const estNodes = Math.round(envSpec.baseNodes * sizeSpec.factor);
  const estVlans = envSpec.baseVlans + secSpec.extraVlans;
  const estWeeks = envSpec.baseWeeks + sizeSpec.weekAdd;

  return (
    <section id="architecture" className="py-20 lg:py-24 bg-[#FAFAFA] border-b border-[#E5E7EB]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="max-w-2xl pb-10">
          <p className="text-sm font-medium text-[#1A73E8] mb-2">
            02. Integration Architecture
          </p>
          <h2 className="font-display font-semibold text-3xl md:text-4xl tracking-tight text-[#111318]">
            Deterministic systems built to run locally without fragile clouds
          </h2>
          <p className="mt-3 text-base text-[#4B5563]">
            Inspect the four architectural layers powering every Smart Set Solutions deployment and
            estimate your infrastructure topology below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white border border-[#E5E7EB] rounded-xl p-6 md:p-8 flex flex-col justify-between">
            <div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ARCHITECTURE_LAYERS.map((layer) => {
                  const isActive = layer.id === activeLayer.id;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setActiveLayerId(layer.id)}
                      className={`text-left p-4 rounded-lg border transition-colors duration-150 cursor-pointer ${
                        isActive
                          ? 'bg-[#F8FAFF] border-[#1A73E8]'
                          : 'bg-[#FAFAFA] border-[#E5E7EB] hover:border-[#CBD5E1]'
                      }`}
                    >
                      <div className="text-xs font-mono text-[#6B7280]">{layer.index}</div>
                      <div className="mt-1 text-sm font-semibold text-[#111318]">{layer.title}</div>
                      <div className="mt-0.5 text-xs text-[#4B5563]">{layer.subtitle}</div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 p-5 rounded-xl bg-[#FAFAFA] border border-[#E5E7EB]">
                <div className="flex flex-wrap items-baseline justify-between gap-4 pb-4 border-b border-[#E5E7EB]">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#111318]">
                      {activeLayer.index}. {activeLayer.title}
                    </h3>
                    <p className="text-xs text-[#6B7280] mt-0.5">{activeLayer.subtitle}</p>
                  </div>
                  <div className="text-right">
                    <span className="font-display text-2xl font-semibold text-[#1A73E8] tabular-nums">
                      {activeLayer.metricValue}
                    </span>
                    <span className="block text-xs text-[#4B5563]">
                      {activeLayer.metricLabel}
                    </span>
                  </div>
                </div>

                <div className="py-5">
                  {activeLayer.id === 'network-fabric' && (
                    <div className="space-y-3" aria-label="Segmented VLAN network diagram">
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {[
                          { vlan: 'VLAN 10', name: 'Core Workstations', speed: '10GbE' },
                          { vlan: 'VLAN 20', name: 'Boardroom & AV', speed: 'Dante' },
                          { vlan: 'VLAN 30', name: 'Access & NVR', speed: 'Isolated' },
                          { vlan: 'VLAN 40', name: 'Climate & IoT', speed: 'Thread' },
                        ].map((seg, i) => (
                          <div
                            key={seg.vlan}
                            className={`p-3 rounded-md border text-center ${
                              i === 0
                                ? 'bg-[#EFF6FF] border-[#1A73E8]'
                                : 'bg-white border-[#CBD5E1]'
                            }`}
                          >
                            <div className="text-[11px] font-mono text-[#6B7280]">{seg.vlan}</div>
                            <div className="text-xs font-semibold text-[#111318] mt-1">
                              {seg.name}
                            </div>
                            <div className="text-[11px] font-mono text-[#1A73E8] mt-0.5">
                              {seg.speed}
                            </div>
                          </div>
                        ))}
                      </div>
                      <p className="text-xs text-[#6B7280]">
                        Strict firewall rules prevent IoT endpoints from accessing core business or
                        personal workstations while preserving sub-2ms local routing.
                      </p>
                    </div>
                  )}

                  {activeLayer.id === 'zero-trust-security' && (
                    <div className="space-y-3" aria-label="Zero-Trust physical and digital flow">
                      <div className="grid grid-cols-4 gap-2.5">
                        {[
                          { step: '01', label: 'Biometric / FIDO2' },
                          { step: '02', label: '802.1X Policy Gate' },
                          { step: '03', label: 'Local Encrypted NVR' },
                          { step: '04', label: 'WireGuard Audit' },
                        ].map((node, i) => (
                          <div
                            key={node.step}
                            className={`p-3 rounded-md border text-center ${
                              i === 1
                                ? 'bg-[#111318] text-white border-[#111318]'
                                : 'bg-white text-[#111318] border-[#CBD5E1]'
                            }`}
                          >
                            <div className="text-[11px] font-mono opacity-70">{node.step}</div>
                            <div className="text-xs font-semibold mt-1">{node.label}</div>
                          </div>
                        ))}
                      </div>
                      <p className="text-xs text-[#6B7280]">
                        Hardware identity verification paired with on-premise encrypted storage and
                        zero exposed inbound firewall ports.
                      </p>
                    </div>
                  )}

                  {activeLayer.id === 'predictive-climate' && (
                    <div className="space-y-3" aria-label="Predictive climate and energy optimization">
                      <div className="space-y-2.5">
                        <div>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="font-medium text-[#111318]">
                              Unautomated Commercial HVAC &amp; Lighting Baseline
                            </span>
                            <span className="font-mono text-[#4B5563]">100% Load</span>
                          </div>
                          <div className="h-2.5 rounded bg-[#E5E7EB] overflow-hidden">
                            <div className="h-full bg-[#6B7280] w-full" />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="font-medium text-[#1A73E8]">
                              Occupancy + Solar-Tracked Automation
                            </span>
                            <span className="font-mono text-[#1A73E8]">70% Load (-30%)</span>
                          </div>
                          <div className="h-2.5 rounded bg-[#E5E7EB] overflow-hidden">
                            <div className="h-full bg-[#1A73E8] w-[70%]" />
                          </div>
                        </div>
                      </div>
                      <p className="text-xs text-[#6B7280]">
                        Automated blinds block peak afternoon heat gain while occupancy sensors trim
                        HVAC and lighting in vacant zones.
                      </p>
                    </div>
                  )}

                  {activeLayer.id === 'unified-control' && (
                    <div className="space-y-3" aria-label="Local-first hub architecture">
                      <div className="grid grid-cols-3 gap-2.5">
                        {[
                          { zone: 'Wall Keypads', mode: '< 15ms' },
                          { zone: 'SmartSet Hub Pro', mode: 'Edge Primary' },
                          { zone: 'Remote App', mode: 'Encrypted Tunnel' },
                        ].map((item) => (
                          <div
                            key={item.zone}
                            className="p-3 rounded-md border border-[#CBD5E1] bg-white text-center"
                          >
                            <div className="text-xs font-semibold text-[#111318]">{item.zone}</div>
                            <div className="text-[11px] font-mono text-[#1A73E8] mt-1">
                              {item.mode}
                            </div>
                          </div>
                        ))}
                      </div>
                      <p className="text-xs text-[#6B7280]">
                        Scenes, safety shutoffs, and boardroom routines run directly on the local
                        appliance without waiting on external servers.
                      </p>
                    </div>
                  )}
                </div>

                <p className="text-sm leading-relaxed text-[#4B5563]">{activeLayer.explanation}</p>
                <p className="mt-2 text-xs leading-relaxed text-[#6B7280]">
                  {activeLayer.technicalNote}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#E5E7EB] rounded-xl p-6 md:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#111318]">
                Deployment Scope Estimator
              </h3>
              <p className="mt-1 text-sm text-[#4B5563]">
                Preview recommended network segments, managed endpoints, and commissioning timeline.
              </p>

              <div className="mt-6">
                <span className="block text-xs font-medium text-[#4B5563] mb-2">
                  Client Pillar
                </span>
                <div className="grid grid-cols-1 gap-1.5">
                  {(Object.keys(ENV_SPECS) as ScopeEnv[]).map((key) => {
                    const selected = env === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setEnv(key)}
                        className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg border text-sm transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#F8FAFF] border-[#1A73E8] text-[#111318] font-medium'
                            : 'bg-[#FAFAFA] border-[#E5E7EB] text-[#4B5563] hover:text-[#111318]'
                        }`}
                      >
                        <span>{ENV_SPECS[key].label}</span>
                        <span className="font-mono text-xs text-[#6B7280]">
                          ~{ENV_SPECS[key].savingsPct}% energy trim
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <span className="block text-xs font-medium text-[#4B5563] mb-2">
                    Property Scale
                  </span>
                  <div className="grid grid-cols-3 gap-1 p-1 bg-[#F3F4F6] rounded-lg">
                    {(Object.keys(SIZE_MULTIPLIER) as ScopeSize[]).map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setSize(key)}
                        className={`py-1.5 px-2 text-xs font-medium rounded-md transition-colors truncate cursor-pointer ${
                          size === key
                            ? 'bg-white text-[#111318] shadow-xs'
                            : 'text-[#4B5563] hover:text-[#111318]'
                        }`}
                      >
                        {SIZE_MULTIPLIER[key].label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#4B5563] mb-2">
                    Security Posture
                  </span>
                  <div className="grid grid-cols-2 gap-1 p-1 bg-[#F3F4F6] rounded-lg">
                    {(Object.keys(SECURITY_OPTIONS) as SecurityTier[]).map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setSecurity(key)}
                        className={`py-1.5 px-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                          security === key
                            ? 'bg-white text-[#111318] shadow-xs'
                            : 'text-[#4B5563] hover:text-[#111318]'
                        }`}
                      >
                        {SECURITY_OPTIONS[key].label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E5E7EB]">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <div className="text-xs text-[#6B7280]">Managed Nodes</div>
                  <div className="mt-0.5 font-mono text-base font-semibold text-[#111318] tabular-nums">
                    ~{estNodes}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#6B7280]">VLAN Segments</div>
                  <div className="mt-0.5 font-mono text-base font-semibold text-[#111318] tabular-nums">
                    {estVlans}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#6B7280]">Est. Timeline</div>
                  <div className="mt-0.5 font-mono text-lg font-semibold text-[#1A73E8] tabular-nums">
                    {estWeeks} wks
                  </div>
                </div>
              </div>

              <div className="mt-4 p-3.5 rounded-lg bg-[#FAFAFA] border border-[#E5E7EB]">
                <div className="text-xs text-[#6B7280]">Recommended Hardware Baseline</div>
                <div className="mt-1 text-sm font-medium text-[#111318]">
                  {secSpec.hardwareNote}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
