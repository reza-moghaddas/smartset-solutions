'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, ROUTE_PREFIX } from '@/constants/content';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 bg-[#FAFAFA]/92 backdrop-blur-md border-b border-[#E5E7EB]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand mark & wordmark */}
        <Link
          href={`${ROUTE_PREFIX}/homepage`}
          className="inline-flex items-center gap-2.5 text-[18px] font-semibold tracking-tight text-[#111318] whitespace-nowrap shrink-0 font-display"
        >
          <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true" className="shrink-0">
            <path d="M5 13V6H17V9.5H8.5V13H5Z" fill="#111318" />
            <path d="M11 9.5H23V16.5H19.5V13H11V9.5Z" fill="#1A73E8" />
            <path d="M17 15H23V22H11V18.5H19.5V15H17Z" fill="#111318" />
            <path d="M5 15H14.5V18.5H8.5V22H5V15Z" fill="#0D7377" />
          </svg>
          <span>SmartSet Solutions</span>
        </Link>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4B5563]"
        >
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors whitespace-nowrap shrink-0 py-1 underline-offset-4 decoration-[#1A73E8] ${
                  active
                    ? 'text-[#111318] underline decoration-2'
                    : 'hover:text-[#111318] hover:underline'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href={`${ROUTE_PREFIX}/homepage#contact`}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#111318] hover:bg-[#1A73E8] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Get Started
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#111318] hover:bg-[#F3F4F6] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E5E7EB] bg-white px-6 py-4 space-y-2">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-2.5 text-sm font-medium transition-colors ${
                  active ? 'text-[#1A73E8]' : 'text-[#111318] hover:text-[#1A73E8]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href={`${ROUTE_PREFIX}/homepage#contact`}
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 block w-full text-center px-4 py-2.5 text-sm font-medium text-white bg-[#111318] rounded-lg"
          >
            Get Started
          </Link>
        </div>
      )}
    </header>
  );
}
