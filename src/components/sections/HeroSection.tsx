'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Shield } from 'lucide-react';

export default function HeroSection() {
  const [imgError, setImgError] = useState(false);

  const specMetrics = [
    { value: '3 Pillars', label: 'Business · Home · People' },
    { value: '30%', label: 'Average Energy Cost Cut' },
    { value: '99.9%', label: 'Network Uptime Guarantee' },
    { value: '24/7', label: 'Proactive System Monitoring' },
  ];

  return (
    <section id="top" className="border-b border-[#E5E7EB] bg-[#FAFAFA]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 pt-12 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm font-medium text-[#4B5563] mb-5">
                Next-Generation Integration · Global Remote &amp; On-Site
              </p>

              <h1 className="font-display font-semibold tracking-tight text-[#111318] text-[clamp(2.4rem,4.3vw,4rem)] leading-[1.06] max-w-xl">
                Smart solutions for business, home, and everyday life.
              </h1>

              <p className="mt-6 text-base md:text-[17px] leading-relaxed text-[#4B5563] max-w-xl">
                We build and deploy connected automation frameworks designed to increase operational
                output, simplify home environments, and empower individuals through intelligent,
                local-first hardware and Zero-Trust networks.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Link
                href="#contact"
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium text-white bg-[#1A73E8] hover:bg-[#1557B0] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Schedule Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="#solutions"
                className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#111318] hover:text-[#1A73E8] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Offerings</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Dominant 16:9 Architectural Media Slot */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] lg:min-h-[420px] rounded-xl overflow-hidden border border-[#E5E7EB] bg-[#EFEFEF]">
              {!imgError ? (
                <Image
                  src="/images/hero-architecture.jpg"
                  alt="Modern travertine architectural interior with smart electrochromic glass and integrated linear lighting"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  onError={() => setImgError(true)}
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full min-h-[320px] flex flex-col items-center justify-center bg-gradient-to-br from-[#F3F4F6] via-[#E5EAF4] to-[#E5E7EB] p-8 text-center">
                  <Shield className="w-10 h-10 text-[#1A73E8] mb-3" />
                  <p className="font-display text-lg font-medium text-[#111318]">
                    SmartSet Solutions
                  </p>
                  <p className="text-sm text-[#4B5563] mt-1">
                    Business · Home · People · Hardware
                  </p>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-6">
                <p className="text-xs font-medium text-white/80">
                  Serving Clients Globally · +1 (604) 721-7497
                </p>
                <p className="text-sm md:text-base font-medium text-white mt-0.5">
                  Smart for Business · Smart for Home · Smart for People
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Specification Proof Strip */}
        <div className="mt-12 pt-8 border-t border-[#E5E7EB] grid grid-cols-2 lg:grid-cols-4 gap-8">
          {specMetrics.map((metric) => (
            <div key={metric.label}>
              <div className="font-display font-semibold text-2xl md:text-3xl tracking-tight text-[#111318] tabular-nums">
                {metric.value}
              </div>
              <div className="mt-1 text-sm text-[#4B5563]">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
