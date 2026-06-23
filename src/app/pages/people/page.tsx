'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Lock, Activity, HeartPulse, Laptop } from 'lucide-react';

const PEOPLE_FEATURES = [
  {
    icon: Lock,
    title: 'Personal Cybersecurity',
    description: 'Military-grade network protection for your home office. Secure your digital identity, encrypt your personal communications, and stop data breaches before they happen.',
  },
  {
    icon: Activity,
    title: 'Wellness & Bio-Tracking',
    description: 'Integrate your wearable devices with your environment. Have your lighting and temperature automatically adjust based on your sleep cycles and daily biometric data.',
  },
  {
    icon: HeartPulse,
    title: 'Assisted Living Automation',
    description: 'Empower elderly family members with discreet health monitoring, voice-activated assistance, and automated daily routines that foster independence and safety.',
  },
  {
    icon: Laptop,
    title: 'Ergonomic Workspaces',
    description: 'Custom-built personal office environments featuring automated standing desks, circadian lighting, and ultra-wide seamless display integrations for peak productivity.',
  }
];

export default function PeoplePage() {
  return (
    <div className="overflow-x-hidden bg-slate-50">
      
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gray-900/60 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1576675466969-38eeae4b41f6?auto=format&fit=crop&w=1920&q=80" 
          alt="Person engaging with smart technology" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto mt-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block py-1.5 px-4 rounded-full text-sm font-semibold bg-purple-600/20 text-purple-200 border border-purple-500/30 mb-6 backdrop-blur-md"
          >
            Personal Technology
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6"
          >
            Empowering Lives Through <br/> <span className="text-purple-400">Intelligent Design</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto"
          >
            Technology should adapt to you, not the other way around. We build personal tech frameworks designed around wellness, safety, and human potential.
          </motion.p>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900">Focus on What Matters</h2>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">From safeguarding your digital identity to creating environments that foster well-being, our personal tech solutions put you first.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {PEOPLE_FEATURES.map((feature, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 sm:p-10 rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-200/40 hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="w-14 h-14 bg-purple-50 rounded-2xl flex items-center justify-center mb-6 text-purple-600">
                <feature.icon className="w-7 h-7" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-24 text-center max-w-4xl mx-auto px-4 border-t border-gray-200">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Invest in your personal tech ecosystem.</h2>
        <p className="text-gray-600 mb-10 text-lg">Contact our specialists to design a personalized framework for your daily life.</p>
        <Link href="/#contact" className="inline-block bg-gray-900 hover:bg-purple-600 text-white font-medium px-10 py-4 rounded-2xl shadow-xl hover:shadow-purple-500/25 transition-all duration-300 transform hover:-translate-y-1">
          Explore Personal Solutions
        </Link>
      </section>

    </div>
  );
}