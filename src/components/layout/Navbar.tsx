'use client';
import { useState } from 'react';
import Image from 'next/image';
import { NAV_LINKS } from '@/constants/content';

// Import your logo directly from your resources folder
// Change '.png' to '.svg' or '.jpg' depending on your exact file extension
import logoFile from '@/constants/resources/smartset-logo.png';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-25 items-center">
          
          {/* Brand & Logo Section */}
          <a href={NAV_LINKS[0].href} className="flex-shrink-0 flex items-center gap-3 group">
            <Image 
              src={logoFile} 
              alt="Smart Set Solutions Logo" 
              width={250} 
              height={250} 
              className="h-25 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
              priority
            />
            <div className="hidden sm:flex items-center">
              <span className="text-2xl font-bold tracking-tight text-blue-600">SmartSet</span>
              <span className="text-2xl font-light text-gray-900">Solutions</span>
            </div>
          </a>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8 items-center">
            {NAV_LINKS.map((link) => (
              <a key={link.label} href={link.href} className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
                {link.label}
              </a>
            ))}
            <a href={`${NAV_LINKS[0].href}#contact`} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full font-medium transition-all shadow-sm">
              Get Started
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 focus:outline-none p-2">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 px-4 pt-2 pb-6 space-y-3 shadow-lg">
          {NAV_LINKS.map((link) => (
            <a key={link.label} href={link.href} onClick={() => setIsOpen(false)} className="block text-lg font-medium text-gray-700 hover:text-blue-600 py-2">
              {link.label}
            </a>
          ))}
          <a href={`${NAV_LINKS[0].href}#contact`} onClick={() => setIsOpen(false)} className="block text-center bg-blue-600 text-white px-4 py-3 rounded-xl font-medium">
            Get Started
          </a>
        </div>
      )}
    </nav>
  );
}