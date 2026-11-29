'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Building2, Home, ShieldCheck } from 'lucide-react';

export default function EnvironmentShowcase() {
  const [boardroomErr, setBoardroomErr] = useState(false);
  const [residenceErr, setResidenceErr] = useState(false);
  const [hardwareErr, setHardwareErr] = useState(false);

  return (
    <section className="py-20 lg:py-24 bg-white border-b border-[#E5E7EB]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="max-w-2xl pb-10">
          <p className="text-sm font-medium text-[#1A73E8] mb-2">Three Connected Pillars</p>
          <h2 className="font-display font-semibold text-3xl md:text-4xl tracking-tight text-[#111318]">
            Designed around people, workspaces, and residences
          </h2>
          <p className="mt-3 text-base text-[#4B5563]">
            Every deployment pairs clean architectural aesthetics with hardened local networking so
            technology recedes quietly into the background.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <article className="lg:col-span-7 rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] overflow-hidden flex flex-col">
            <div className="relative aspect-[16/10] w-full bg-[#EFEFEF] overflow-hidden">
              {!boardroomErr ? (
                <Image
                  src="/images/boardroom.jpg"
                  alt="Modern intelligent executive boardroom with acoustic oak paneling, recessed linear lights, and smart privacy glass"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  onError={() => setBoardroomErr(true)}
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F3F4F6] to-[#E5E7EB] p-8">
                  <Building2 className="w-9 h-9 text-[#1A73E8] mb-2" />
                  <span className="text-sm font-medium text-[#111318]">Smart for Business</span>
                </div>
              )}
            </div>
            <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
              <div>
                <div className="text-xs text-[#6B7280]">
                  Boardrooms · Commercial Lighting · Enterprise Wi-Fi 7 · Access Control
                </div>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#111318]">
                  Smart for Business
                </h3>
                <p className="mt-2.5 text-sm md:text-base leading-relaxed text-[#4B5563]">
                  Increase operational output with one-touch acoustic boardrooms, zero-dead-zone
                  multi-gigabit networks, biometric access control, and predictive HVAC automation
                  that lowers monthly utility overhead.
                </p>
              </div>
            </div>
          </article>

          <article className="lg:col-span-5 rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] overflow-hidden flex flex-col">
            <div className="relative aspect-[4/3] w-full bg-[#EFEFEF] overflow-hidden">
              {!residenceErr ? (
                <Image
                  src="/images/residence.jpg"
                  alt="Contemporary residence living room with motorized linen shades, travertine fireplace, and subtle architectural lighting"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  onError={() => setResidenceErr(true)}
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F3F4F6] to-[#E5E7EB] p-8">
                  <Home className="w-9 h-9 text-[#1A73E8] mb-2" />
                  <span className="text-sm font-medium text-[#111318]">Smart for Home</span>
                </div>
              )}
            </div>
            <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
              <div>
                <div className="text-xs text-[#6B7280]">
                  Centralized Dashboards · Motorized Shades · Atmos Audio · 4K NVR
                </div>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#111318]">
                  Smart for Home
                </h3>
                <p className="mt-2.5 text-sm md:text-base leading-relaxed text-[#4B5563]">
                  Unify architectural lighting, automated climate and shading, multi-room theater
                  audio, and private 4K perimeter surveillance into a calm, local-first household
                  dashboard.
                </p>
              </div>
            </div>
          </article>

          <article className="lg:col-span-12 rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="relative lg:col-span-5 aspect-[4/3] lg:aspect-auto lg:min-h-[280px] bg-[#EFEFEF] overflow-hidden">
              {!hardwareErr ? (
                <Image
                  src="/images/hardware-node.jpg"
                  alt="Precision anodized silver and matte black network security and biometric controller module on pale limestone"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  onError={() => setHardwareErr(true)}
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full min-h-[240px] flex flex-col items-center justify-center bg-gradient-to-br from-[#F3F4F6] to-[#E5E7EB] p-8">
                  <ShieldCheck className="w-9 h-9 text-[#1A73E8] mb-2" />
                  <span className="text-sm font-medium text-[#111318]">Smart for People</span>
                </div>
              )}
            </div>
            <div className="lg:col-span-7 p-6 md:p-10 flex flex-col justify-center">
              <div className="text-xs text-[#6B7280]">
                Personal Cybersecurity · Biometric Wellness · Assisted Living · Ergonomic Offices
              </div>
              <h3 className="mt-2 font-display text-2xl md:text-3xl font-semibold text-[#111318]">
                Smart for People &amp; Personal Resilience
              </h3>
              <p className="mt-3 text-sm md:text-base leading-relaxed text-[#4B5563] max-w-2xl">
                Personal technology tailored for safety, privacy, and everyday well-being. From
                FIDO2 hardware security hardening and ergonomic circadian offices to camera-free
                mmWave assisted-living automation.
              </p>
              <div className="mt-6 pt-6 border-t border-[#E5E7EB] grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <div className="font-display text-xl font-semibold text-[#111318]">
                    Zero-Trust
                  </div>
                  <div className="text-xs text-[#6B7280] mt-0.5">
                    Hardware-Backed Personal Cyber Defense
                  </div>
                </div>
                <div>
                  <div className="font-display text-xl font-semibold text-[#111318]">
                    Camera-Free
                  </div>
                  <div className="text-xs text-[#6B7280] mt-0.5">
                    60GHz mmWave Assisted Living Safety
                  </div>
                </div>
                <div>
                  <div className="font-display text-xl font-semibold text-[#111318]">
                    Remote + On-Site
                  </div>
                  <div className="text-xs text-[#6B7280] mt-0.5">
                    Global Integration &amp; Ongoing Support
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
