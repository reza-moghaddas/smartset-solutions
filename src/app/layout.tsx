import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import { Mail, MapPin, Phone } from 'lucide-react';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Smart Set Solutions | Intelligent Tech Integration',
  description: 'Providing premium smart solutions for businesses, homes, and people.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-slate-50 text-gray-900 antialiased flex flex-col min-h-screen`}>
        <Navbar />
        <main className="flex-grow">{children}</main>
        
        {/* Professional, "Completed" Footer */}
        <footer className="bg-gray-950 text-gray-400 py-16 border-t border-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
              <div className="col-span-1 md:col-span-2">
                <span className="text-2xl font-bold tracking-tight text-white mb-4 block">
                  SmartSet <span className="font-light text-gray-400">Solutions</span>
                </span>
                <p className="text-gray-500 max-w-sm leading-relaxed">
                  Building and deploying connected automation frameworks designed to increase operational output, simplify home environments, and empower individuals.
                </p>
              </div>
              
              <div>
                <h4 className="text-white font-semibold mb-4">Solutions</h4>
                <ul className="space-y-3 text-sm">
                  <li><a href="#business" className="hover:text-blue-500 transition-colors">Smart for Business</a></li>
                  <li><a href="#home" className="hover:text-blue-500 transition-colors">Smart for Home</a></li>
                  <li><a href="#people" className="hover:text-blue-500 transition-colors">Smart for People</a></li>
                </ul>
              </div>

              <div>
                <h4 className="text-white font-semibold mb-4">Contact</h4>
                <ul className="space-y-4 text-sm">
                  <li className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-blue-500" />
                    <span>reza.moghaddas@smartsetsolutions.net</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-blue-500" />
                    <span>1 (604) 721-7497</span>
                  </li>
                  <li className="flex flex-start gap-3">
                    <MapPin className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                    <span>Serving clients globally<br/>with remote & on-site integration.</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
              <p>© {new Date().getFullYear()} Smart Set Solutions. All rights reserved.</p>
              <div className="flex space-x-6 mt-4 md:mt-0">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}