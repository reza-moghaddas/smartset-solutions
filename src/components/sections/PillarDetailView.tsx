import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { ROUTE_PREFIX, SMARTSET_SOLUTIONS, type SolutionPillar } from '@/constants/content';

type PillarKey = 'business' | 'homes' | 'people';

interface PillarDetailViewProps {
  pillarKey: PillarKey;
}

const PILLAR_CONFIG: Record<
  PillarKey,
  {
    pillarName: Exclude<SolutionPillar, 'All'>;
    kicker: string;
    headline: string;
    subhead: string;
    sectionTitle: string;
    sectionDesc: string;
    image: string;
    imageAlt: string;
    ctaLabel: string;
    ctaHeading: string;
    ctaBody: string;
    metrics: Array<{ value: string; label: string }>;
  }
> = {
  business: {
    pillarName: 'Smart for Business',
    kicker: 'Commercial Integration · Enterprise Architecture',
    headline: 'Workspace automation that drives bottom-line ROI.',
    subhead:
      'We transform static offices into dynamic environments. Enhance employee productivity, secure your enterprise with Zero-Trust access, and automate monthly overhead.',
    sectionTitle: 'Enterprise-Grade Architecture',
    sectionDesc:
      'From the server room to the boardroom, we deploy cohesive systems that communicate deterministically with one another.',
    image: '/images/boardroom.jpg',
    imageAlt: 'Intelligent corporate boardroom with acoustic oak walls and smart privacy glass',
    ctaLabel: 'Schedule Corporate Consultation',
    ctaHeading: 'Ready to upgrade your commercial infrastructure?',
    ctaBody:
      'Book an on-site or remote architecture consultation to review your corporate campus or office requirements.',
    metrics: [
      { value: '30%', label: 'Average Energy Cost Reduction' },
      { value: '99.9%', label: 'Network Uptime Guarantee' },
      { value: '24/7', label: 'Proactive System Monitoring' },
      { value: '< 2 ms', label: 'Segmented VLAN Latency' },
    ],
  },
  homes: {
    pillarName: 'Smart for Home',
    kicker: 'Residential Integration · Local-First Living',
    headline: 'Elevate your living space with seamless automation.',
    subhead:
      'Turn your house into an intelligent home. Experience centralized control of lighting, motorized shades, acoustic media, and private 4K surveillance tailored to your routine.',
    sectionTitle: 'Designed for Modern Living',
    sectionDesc:
      'Discreet technology that blends into natural stone and millwork, executing locally in milliseconds.',
    image: '/images/residence.jpg',
    imageAlt: 'Contemporary smart residence with motorized linen shades and architectural lighting',
    ctaLabel: 'Request Residential Quote',
    ctaHeading: 'Ready to unify your residence?',
    ctaBody:
      'Speak with our residential integration specialists to map out your lighting, audio, climate, and security ecosystem.',
    metrics: [
      { value: '1 Hub', label: 'Unified Lighting, Shades & Media' },
      { value: '100%', label: 'Offline Local Execution' },
      { value: '4K HDR', label: 'Encrypted Perimeter NVR' },
      { value: '18 dBA', label: 'Whisper-Quiet Motorized Shades' },
    ],
  },
  people: {
    pillarName: 'Smart for People',
    kicker: 'Personal Technology · Wellness & Cyber Defense',
    headline: 'Empowering lives through intelligent design.',
    subhead:
      'Technology should adapt to you, not the other way around. We build personal tech frameworks centered on cybersecurity, biometric wellness, assisted living, and ergonomic focus.',
    sectionTitle: 'Focus on What Matters',
    sectionDesc:
      'From hardening your personal digital identity to calibrating circadian home offices and camera-free elder safety.',
    image: '/images/people-workspace.jpg',
    imageAlt: 'Ergonomic personal home office with pale oak standing desk and circadian lighting',
    ctaLabel: 'Explore Personal Solutions',
    ctaHeading: 'Invest in your personal tech ecosystem.',
    ctaBody:
      'Contact our specialists to design a private, ergonomic, and resilient framework for your daily life.',
    metrics: [
      { value: 'FIDO2', label: 'Phishing-Resistant Hardware MFA' },
      { value: 'Zero', label: 'Indoor Assisted-Living Cameras' },
      { value: 'Circadian', label: '2700K–5000K Adaptive Lighting' },
      { value: '3-2-1', label: 'Encrypted Backup Posture' },
    ],
  },
};

export default function PillarDetailView({ pillarKey }: PillarDetailViewProps) {
  const cfg = PILLAR_CONFIG[pillarKey];
  const solutions = SMARTSET_SOLUTIONS.filter((s) => s.pillar === cfg.pillarName);

  return (
    <div className="bg-[#FAFAFA]">
      <section className="bg-white border-b border-[#E5E7EB]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between py-1">
              <div>
                <p className="text-sm font-medium text-[#1A73E8] mb-4">{cfg.kicker}</p>
                <h1 className="font-display font-semibold tracking-tight text-[#111318] text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.08]">
                  {cfg.headline}
                </h1>
                <p className="mt-5 text-base md:text-[17px] leading-relaxed text-[#4B5563] max-w-xl">
                  {cfg.subhead}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link
                  href={`${ROUTE_PREFIX}/homepage#contact`}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#1A73E8] hover:bg-[#1557B0] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{cfg.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={`${ROUTE_PREFIX}/products`}
                  className="text-sm font-medium text-[#111318] hover:text-[#1A73E8] transition-colors whitespace-nowrap shrink-0"
                >
                  Inspect Hardware Lineup
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[280px] lg:min-h-[380px] rounded-xl overflow-hidden border border-[#E5E7EB] bg-[#EFEFEF]">
                <Image
                  src={cfg.image}
                  alt={cfg.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-[#E5E7EB] grid grid-cols-2 lg:grid-cols-4 gap-8">
            {cfg.metrics.map((m) => (
              <div key={m.label}>
                <div className="font-display font-semibold text-2xl md:text-3xl text-[#111318] tabular-nums">
                  {m.value}
                </div>
                <div className="mt-1 text-sm text-[#4B5563]">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 border-b border-[#E5E7EB]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="max-w-2xl pb-10">
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#111318] tracking-tight">
              {cfg.sectionTitle}
            </h2>
            <p className="mt-3 text-base text-[#4B5563]">{cfg.sectionDesc}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {solutions.map((item) => (
              <article
                key={item.id}
                className="p-6 md:p-8 rounded-xl border border-[#E5E7EB] bg-white flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs text-[#6B7280] tabular-nums">
                    {item.domainTag} · {item.deploymentTimeline} · {item.slaTarget}
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#111318]">
                    {item.name}
                  </h3>
                  <p className="mt-3 text-sm md:text-base leading-relaxed text-[#4B5563]">
                    {item.summary}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#6B7280]">
                    {item.architecturalHighlight}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-4">
                  <span className="font-mono text-xs text-[#4B5563]">{item.coreProtocols}</span>
                  <Link
                    href={`${ROUTE_PREFIX}/homepage#contact`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A73E8] hover:text-[#1557B0] whitespace-nowrap shrink-0"
                  >
                    <span>Deploy this module</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-[#111318]">
              {cfg.ctaHeading}
            </h2>
            <p className="mt-2 text-base text-[#4B5563]">{cfg.ctaBody}</p>
          </div>
          <Link
            href={`${ROUTE_PREFIX}/homepage#contact`}
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#111318] hover:bg-[#1A73E8] rounded-lg transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>{cfg.ctaLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
