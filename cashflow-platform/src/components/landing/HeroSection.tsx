'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Upload, BarChart3 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Hero3DBackground from '@/components/3d/Hero3DBackground';

export default function HeroSection() {
  const router = useRouter();
  
  const stats = [
    { label: 'Real-time Visibility', value: '100%' },
    { label: 'Data Accuracy', value: '99.9%' },
    { label: 'Processing Speed', value: '<2s' },
    { label: 'Executive Reports', value: '50+' },
  ];
  
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Background */}
      <Hero3DBackground />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-metallic-graphite/50 via-deep-navy/30 to-metallic-graphite/80" />
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="inline-block px-6 py-2 mb-8 rounded-full glass"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <span className="text-gold-accent text-sm font-semibold">GCC Industrial Finance Intelligence</span>
          </motion.div>
          
          <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
            <span className="gradient-text">Cash Flow</span>
            <br />
            <span className="text-light-surface">Intelligence Platform</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-light-surface/80 mb-12 max-w-4xl mx-auto leading-relaxed">
            Real-time cash visibility, working capital analytics, treasury control, and executive forecasting
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-6 justify-center mb-16">
            <motion.button
              className="btn-primary flex items-center gap-3 text-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push('/dashboard')}
            >
              <BarChart3 size={24} />
              Open Dashboard
              <ArrowRight size={20} />
            </motion.button>
            
            <motion.button
              className="btn-secondary flex items-center gap-3 text-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push('/import')}
            >
              <Upload size={24} />
              Upload Excel
            </motion.button>
          </div>
          
          {/* Stats */}
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="glass rounded-2xl p-6"
                whileHover={{ scale: 1.05, borderColor: 'rgba(212, 175, 55, 0.5)' }}
                transition={{ duration: 0.2 }}
              >
                <div className="finance-number text-4xl text-gold-accent mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-light-surface/70">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-6 h-10 border-2 border-steel-blue rounded-full flex items-start justify-center p-2">
          <motion.div 
            className="w-1.5 h-3 bg-gold-accent rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          />
        </div>
      </motion.div>
    </section>
  );
}
