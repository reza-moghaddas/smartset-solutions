import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ROUTE_PREFIX } from '@/constants/content';

export default function NotFound() {
  return (
    <section className="bg-[#FAFAFA] py-24 lg:py-32">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 max-w-2xl">
        <p className="font-mono text-sm font-medium text-[#1A73E8] mb-3 tabular-nums">404</p>
        <h1 className="font-display text-3xl md:text-5xl font-semibold tracking-tight text-[#111318]">
          Page not found
        </h1>
        <p className="mt-4 text-base text-[#4B5563] leading-relaxed">
          The requested automation route could not be located. Return to the main Smart Set
          Solutions overview or browse our hardware lineup.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href={`${ROUTE_PREFIX}/homepage`}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1A73E8] hover:bg-[#1557B0] rounded-lg transition-colors"
          >
            <span>Return Home</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href={`${ROUTE_PREFIX}/products`}
            className="text-sm font-medium text-[#111318] hover:text-[#1A73E8] transition-colors"
          >
            Browse Hardware Lineup
          </Link>
        </div>
      </div>
    </section>
  );
}
