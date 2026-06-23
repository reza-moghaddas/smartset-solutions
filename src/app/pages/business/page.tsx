'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Shield, Server, MonitorPlay, Zap } from 'lucide-react';

const BUSINESS_FEATURES = [
  {
    icon: Server,
    title: 'Enterprise Network Infrastructure',
    description: 'Robust, high-speed networking solutions that eliminate dead zones and ensure zero-latency data transfers across your entire corporate campus.',
  },
  {
    icon: Shield,
    title: 'Zero-Trust Security & Access',
    description: 'Biometric entry points, AI-driven surveillance, and encrypted data environments designed to protect your physical and digital assets.',
  },
  {
    icon: MonitorPlay,
    title: 'Intelligent Boardrooms',
    description: 'One-touch conferencing systems, automated acoustics, and smart glass privacy integrations that make remote collaboration seamless.',
  },
  {
    icon: Zap,
    title: 'Climate & Energy Automation',
    description: 'Predictive HVAC and lighting systems that adjust based on office occupancy, radically reducing overhead energy costs and your carbon footprint.',
  }
];

export default function BusinessPage() {
  return (
    <div className="overflow-x-hidden bg-slate-50">
      
      {/* Immersive Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gray-900/70 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80" 
          alt="Modern corporate office" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto mt-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block py-1.5 px-4 rounded-full text-sm font-semibold bg-blue-600/20 text-blue-200 border border-blue-500/30 mb-6 backdrop-blur-md"
          >
            Commercial Integration
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6"
          >
            Workspace Automation that <br/> Drives <span className="text-blue-400">Bottom-Line ROI</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto"
          >
            We transform static offices into dynamic environments. Enhance employee productivity, secure your enterprise, and automate your overhead.
          </motion.p>
        </div>
      </section>

      {/* Feature Deep Dive */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900">Enterprise-Grade Architecture</h2>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">From the server room to the boardroom, we deploy cohesive systems that communicate seamlessly with one another.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {BUSINESS_FEATURES.map((feature, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 sm:p-10 rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-200/40 hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-blue-600">
                <feature.icon className="w-7 h-7" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Impact/Stats Section */}
      <section className="py-20 bg-blue-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80')] mix-blend-overlay opacity-20 object-cover" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-blue-400/30">
            <div className="pt-8 md:pt-0">
              <p className="text-5xl font-extrabold mb-2">30%</p>
              <p className="text-blue-100 font-medium">Average Energy Cost Reduction</p>
            </div>
            <div className="pt-8 md:pt-0">
              <p className="text-5xl font-extrabold mb-2">99.9%</p>
              <p className="text-blue-100 font-medium">Network Uptime Guarantee</p>
            </div>
            <div className="pt-8 md:pt-0">
              <p className="text-5xl font-extrabold mb-2">24/7</p>
              <p className="text-blue-100 font-medium">Proactive System Monitoring</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 text-center max-w-4xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Ready to upgrade your infrastructure?</h2>
        <p className="text-gray-600 mb-10 text-lg">Book a free on-site consultation to discuss your specific corporate requirements.</p>
        <Link href="/#contact" className="inline-block bg-gray-900 hover:bg-blue-600 text-white font-medium px-10 py-4 rounded-2xl shadow-xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:-translate-y-1">
          Schedule Corporate Consultation
        </Link>        
      </section>

    </div>
  );
}