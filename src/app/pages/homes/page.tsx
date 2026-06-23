'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Home, Thermometer, Volume2, ShieldCheck } from 'lucide-react';

const HOME_FEATURES = [
  {
    icon: Home,
    title: 'Centralized Ecosystems',
    description: 'Control your entire home from a single, intuitive dashboard. Seamlessly link lighting, shades, media, and security into one cohesive experience.',
  },
  {
    icon: Thermometer,
    title: 'Climate & Energy Management',
    description: 'Smart thermostats and automated shading that learn your routines, optimizing comfort while drastically reducing your monthly energy footprint.',
  },
  {
    icon: Volume2,
    title: 'Immersive Audio & Theater',
    description: 'High-fidelity multi-room audio and bespoke home theater designs. Experience cinematic sound and visuals without leaving your living room.',
  },
  {
    icon: ShieldCheck,
    title: 'Intelligent Surveillance',
    description: 'Peace of mind with 4K perimeter cameras, smart locks, and instant mobile alerts. Know exactly what is happening at your property from anywhere in the world.',
  }
];

export default function HomePage() {
  return (
    <div className="overflow-x-hidden bg-slate-50">
      
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gray-900/60 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1920&q=80" 
          alt="Luxury smart home interior" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto mt-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block py-1.5 px-4 rounded-full text-sm font-semibold bg-emerald-600/20 text-emerald-200 border border-emerald-500/30 mb-6 backdrop-blur-md"
          >
            Residential Integration
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6"
          >
            Elevate Your Living Space with <br/> <span className="text-emerald-400">Seamless Automation</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto"
          >
            Turn your house into an intelligent home. Experience unparalleled comfort, security, and entertainment tailored to your exact lifestyle.
          </motion.p>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900">Designed for Modern Living</h2>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">Discreet technology that blends beautifully with your interior design, working silently in the background to enhance your day.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {HOME_FEATURES.map((feature, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 sm:p-10 rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-200/40 hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 text-emerald-600">
                <feature.icon className="w-7 h-7" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-24 text-center max-w-4xl mx-auto px-4 border-t border-gray-200">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Ready to transform your home?</h2>
        <p className="text-gray-600 mb-10 text-lg">Speak with our residential design specialists to map out your perfect smart home ecosystem.</p>
        <Link href="/#contact" className="inline-block bg-gray-900 hover:bg-emerald-600 text-white font-medium px-10 py-4 rounded-2xl shadow-xl hover:shadow-emerald-500/25 transition-all duration-300 transform hover:-translate-y-1">
          Request Residential Quote
        </Link>
      </section>

    </div>
  );
}