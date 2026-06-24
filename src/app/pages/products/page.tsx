'use client';
import { motion } from 'framer-motion';
import { Cpu, Shield, Thermometer, Fingerprint, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const PRODUCTS = [
  {
    name: 'SmartSet Hub Pro',
    category: 'Core Infrastructure',
    description: 'The central nervous system for your environment. Connects up to 200 IoT devices with zero-latency edge computing and local processing.',
    price: '$399',
    image: 'https://images.unsplash.com/photo-1543512214-318c7553f230?auto=format&fit=crop&w=800&q=80',
    icon: Cpu,
  },
  {
    name: 'OmniCam 4K Matrix',
    category: 'Surveillance',
    description: 'Ultra-HD perimeter security with AI-driven object detection, night vision capabilities, and encrypted cloud backup.',
    price: '$249',
    image: 'https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?auto=format&fit=crop&w=800&q=80',
    icon: Shield,
  },
  {
    name: 'ClimateNode Node',
    category: 'Environment',
    description: 'An adaptive smart thermostat that learns your thermal preferences and detects room occupancy to drastically reduce HVAC energy waste.',
    price: '$199',
    image: 'https://images.unsplash.com/photo-1567427018141-0584cfcbf1b8?auto=format&fit=crop&w=800&q=80',
    icon: Thermometer,
  },
  {
    name: 'SecureAccess Biometrics',
    category: 'Access Control',
    description: 'Military-grade smart lock featuring fingerprint recognition, dynamic PIN generation for guests, and remote mobile unlocking.',
    price: '$299',
    image: 'https://images.unsplash.com/photo-1555421689-491a97ff2040?auto=format&fit=crop&w=800&q=80',
    icon: Fingerprint,
  }
];

export default function ProductsPage() {
  return (
    <div className="overflow-x-hidden bg-slate-50">
      
      {/* Products Hero Section */}
      <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-28 bg-white border-b border-gray-100 overflow-hidden">
        {/* Subtle background abstract circle */}
        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[800px] h-[800px] bg-blue-50/50 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block py-1.5 px-4 rounded-full text-sm font-semibold bg-gray-100 text-gray-700 border border-gray-200 mb-6"
          >
            Hardware & Software
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6"
          >
            Premium Hardware for <br /> <span className="text-blue-600">Smart Environments</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed"
          >
            Explore our curated lineup of proprietary automation controllers, sensors, and security endpoints designed for flawless integration.
          </motion.p>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-10">
          {PRODUCTS.map((product, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-200/40 overflow-hidden group hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              {/* Product Image */}
              <div className="relative h-72 w-full overflow-hidden bg-gray-100">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-6 left-6">
                  <span className="bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-bold text-gray-800 shadow-sm">
                    {product.category}
                  </span>
                </div>
              </div>

              {/* Product Details */}
              <div className="p-8 flex flex-col flex-grow justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-gray-900">{product.name}</h3>
                    <span className="text-xl font-extrabold text-blue-600">{product.price}</span>
                  </div>
                  <p className="text-gray-600 leading-relaxed mb-8">
                    {product.description}
                  </p>
                </div>
                
                <div className="flex items-center justify-between border-t border-gray-50 pt-6 mt-auto">
                  <div className="flex items-center text-gray-500 text-sm font-medium gap-2">
                    <product.icon className="w-5 h-5 text-gray-400" />
                    <span>In Stock</span>
                  </div>
                  <button className="flex items-center text-blue-600 font-semibold hover:text-blue-800 transition-colors group/btn">
                    Order Now 
                    <ArrowRight className="w-4 h-4 ml-2 transform group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Enterprise Volume Section */}
      <section className="py-20 mb-10 mx-4 sm:mx-6 lg:mx-auto max-w-7xl bg-gray-950 rounded-[3rem] text-center px-4 shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Need hardware at scale?</h2>
          <p className="text-gray-400 mb-10 text-lg">
            We offer volume discounts and custom hardware flashing for enterprise campuses, real estate developments, and corporate fleets.
          </p>
          <Link href="/#contact" className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-medium px-10 py-4 rounded-2xl transition-all duration-300">
            Contact Enterprise Sales
          </Link>
        </div>
      </section>

    </div>
  );
}