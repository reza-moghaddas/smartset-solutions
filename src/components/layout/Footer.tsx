import Link from 'next/link';
import { ROUTE_PREFIX } from '@/constants/content';

export default function Footer() {
  return (
    <footer className="bg-white py-14 border-t border-[#E5E7EB]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 pb-10 border-b border-[#E5E7EB]">
          <div className="max-w-sm">
            <Link
              href={`${ROUTE_PREFIX}/homepage`}
              className="inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight text-[#111318] font-display"
            >
              <svg width="22" height="22" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <path d="M5 13V6H17V9.5H8.5V13H5Z" fill="#111318" />
                <path d="M11 9.5H23V16.5H19.5V13H11V9.5Z" fill="#1A73E8" />
                <path d="M17 15H23V22H11V18.5H19.5V15H17Z" fill="#111318" />
                <path d="M5 15H14.5V18.5H8.5V22H5V15Z" fill="#0D7377" />
              </svg>
              <span>SmartSet Solutions</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
              Building and deploying connected automation frameworks designed to increase
              operational output, simplify home environments, and empower individuals.
            </p>
            <div className="mt-4 space-y-1 text-xs text-[#4B5563]">
              <p>
                <a
                  href="tel:+16047217497"
                  className="font-mono hover:text-[#111318] transition-colors"
                >
                  +1 (604) 721-7497
                </a>
              </p>
              <p>
                <a
                  href="mailto:reza.moghaddas@smartsetsolutions.net"
                  className="hover:text-[#111318] transition-colors"
                >
                  reza.moghaddas@smartsetsolutions.net
                </a>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 text-sm">
            <div>
              <h4 className="font-semibold text-[#111318] mb-3">Solutions</h4>
              <ul className="space-y-2 text-[#4B5563]">
                <li>
                  <Link href={`${ROUTE_PREFIX}/business`} className="hover:text-[#111318] transition-colors">
                    Smart for Business
                  </Link>
                </li>
                <li>
                  <Link href={`${ROUTE_PREFIX}/homes`} className="hover:text-[#111318] transition-colors">
                    Smart for Home
                  </Link>
                </li>
                <li>
                  <Link href={`${ROUTE_PREFIX}/people`} className="hover:text-[#111318] transition-colors">
                    Smart for People
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-[#111318] mb-3">Hardware</h4>
              <ul className="space-y-2 text-[#4B5563]">
                <li>
                  <Link href={`${ROUTE_PREFIX}/products`} className="hover:text-[#111318] transition-colors">
                    SmartSet Hub Pro
                  </Link>
                </li>
                <li>
                  <Link href={`${ROUTE_PREFIX}/products`} className="hover:text-[#111318] transition-colors">
                    OmniCam 4K Matrix
                  </Link>
                </li>
                <li>
                  <Link href={`${ROUTE_PREFIX}/products`} className="hover:text-[#111318] transition-colors">
                    ClimateNode &amp; Biometrics
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-[#111318] mb-3">Contact</h4>
              <ul className="space-y-2 text-[#4B5563]">
                <li>
                  <Link href={`${ROUTE_PREFIX}/homepage#contact`} className="hover:text-[#111318] transition-colors">
                    Book Consultation
                  </Link>
                </li>
                <li>
                  <a href="tel:+16047217497" className="hover:text-[#111318] transition-colors font-mono text-xs">
                    1 (604) 721-7497
                  </a>
                </li>
                <li className="text-xs text-[#6B7280]">
                  Serving clients globally with remote &amp; on-site integration.
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#6B7280]">
          <p>© {new Date().getFullYear()} Smart Set Solutions. All rights reserved.</p>
          <p>smartsetsolutions.net · Remote &amp; On-Site Integration</p>
        </div>
      </div>
    </footer>
  );
}
