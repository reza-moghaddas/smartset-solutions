'use client';
import { motion } from 'framer-motion';
import { SERVICES } from '@/constants/content';
import ServiceCard from '@/components/ui/ServiceCard';

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      {/* Upgraded Hero Section: Split Screen with Imagery */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-32 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            
            {/* Left Column: Text */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center lg:text-left"
            >
              <span className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-full text-xs font-semibold bg-blue-100 text-blue-700 mb-6 shadow-sm border border-blue-200">
                Next-Generation Integration
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-gray-900 tracking-tight leading-[1.1]">
                Smart Solutions for <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
                  Business & Life
                </span>
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                We build and deploy connected automation frameworks designed to increase operational output, simplify home environments, and empower individuals.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
                <a href="#contact" className="w-full sm:w-auto text-center bg-gray-900 hover:bg-blue-600 text-white font-medium px-8 py-4 rounded-2xl shadow-lg hover:shadow-blue-500/25 transition-all duration-300">
                  Schedule Consultation
                </a>
                <a href="#business" className="w-full sm:w-auto text-center border border-gray-200 hover:border-gray-300 bg-white hover:bg-gray-50 text-gray-700 font-medium px-8 py-4 rounded-2xl shadow-sm transition-all duration-300">
                  Explore Offerings
                </a>
              </div>
            </motion.div>

            {/* Right Column: Hero Image */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative h-[400px] lg:h-[600px] rounded-[2rem] overflow-hidden shadow-2xl shadow-blue-900/10 border border-white/50"
            >
              <div className="absolute inset-0 bg-blue-900/10 mix-blend-overlay z-10" />
              <img 
                src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80" 
                alt="Global tech connectivity network" 
                className="object-cover w-full h-full transform hover:scale-105 transition-transform duration-1000 ease-in-out"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Offerings Section (Already Completed in Previous Step) */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 bg-white rounded-t-[3rem] -mt-8 shadow-[0_-20px_40px_-15px_rgba(0,0,0,0.05)]">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Our Core Pillars</h2>
          <p className="text-gray-500 mt-3 text-lg">Tailored automation ecosystems designed around your unique needs.</p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <ServiceCard {...service} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Upgraded Contact Section: Split pane with image */}
      <section id="contact" className="py-24 bg-slate-50 border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[2.5rem] shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden flex flex-col lg:flex-row">
            
            {/* Left side Image Panel */}
            <div className="lg:w-5/12 relative h-64 lg:h-auto">
              <img 
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80" 
                alt="Professional typing on a laptop" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-blue-900/80 p-10 flex flex-col justify-end text-white backdrop-blur-[2px]">
                <h3 className="text-3xl font-bold mb-2">Let's Connect</h3>
                <p className="text-blue-100 mb-8 text-sm md:text-base leading-relaxed">
                  Ready to transform your physical or digital spaces? Reach out for a custom consultation.
                </p>
                <div className="space-y-4 text-sm font-medium">
                  <p className="flex items-center gap-3">
                    <span className="bg-blue-800/50 p-2 rounded-lg">📍</span> Global Integration Services
                  </p>
                  <p className="flex items-center gap-3">
                    <span className="bg-blue-800/50 p-2 rounded-lg">⏱</span> Responsive Support
                  </p>
                </div>
              </div>
            </div>

            {/* Right side Form Panel */}
            <div className="lg:w-7/12 p-8 sm:p-12 lg:p-16">
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">First Name</label>
                    <input type="text" className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all" placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                    <input type="email" className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all" placeholder="john@company.com" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Which service are you interested in?</label>
                  <select className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all text-gray-600 cursor-pointer">
                    <option>Smart for Business</option>
                    <option>Smart for Home</option>
                    <option>Smart for People</option>
                    <option>Other / General Inquiry</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Project Details</label>
                  <textarea rows={4} className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all resize-none" placeholder="Tell us about your goals..." />
                </div>
                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl shadow-lg shadow-blue-600/30 transition-all duration-300 transform hover:-translate-y-0.5">
                  Request Consultation
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}