'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function DashboardPreviewSection() {
  const router = useRouter();
  
  return (
    <section className="relative py-32 px-8 bg-metallic-graphite overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-radial from-steel-blue/20 via-transparent to-transparent" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-bold mb-6">
            <span className="text-light-surface">Experience the </span>
            <span className="gradient-text">Platform</span>
          </h2>
          <p className="text-xl text-light-surface/70 max-w-3xl mx-auto">
            A comprehensive finance control center at your fingertips
          </p>
        </motion.div>
        
        <motion.div
          className="relative group cursor-pointer"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          whileHover={{ scale: 1.02 }}
          onClick={() => router.push('/dashboard')}
        >
          {/* Dashboard Preview Image Placeholder */}
          <div className="relative rounded-3xl overflow-hidden metallic-card p-8">
            {/* Top Bar Mockup */}
            <div className="flex items-center justify-between mb-8 pb-6 border-b border-steel-blue/30">
              <div className="flex items-center gap-6">
                <div className="w-32 h-10 rounded-lg bg-steel-blue/30" />
                <div className="w-40 h-10 rounded-lg bg-steel-blue/30" />
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-copper-orange/30" />
                <div className="w-10 h-10 rounded-lg bg-gold-accent/30" />
              </div>
            </div>
            
            {/* Dashboard Content Mockup */}
            <div className="grid grid-cols-4 gap-6 mb-8">
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  className="glass rounded-xl p-6 h-32"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="w-20 h-4 bg-steel-blue/40 rounded mb-4" />
                  <div className="w-32 h-8 bg-gold-accent/40 rounded mb-2" />
                  <div className="w-16 h-3 bg-green-400/40 rounded" />
                </motion.div>
              ))}
            </div>
            
            {/* Charts Mockup */}
            <div className="grid grid-cols-2 gap-6">
              <motion.div
                className="glass rounded-xl p-6 h-64"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <div className="w-40 h-6 bg-steel-blue/40 rounded mb-4" />
                <div className="flex items-end justify-between h-40 gap-2">
                  {[...Array(8)].map((_, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-gradient-to-t from-copper-orange/60 to-gold-accent/60 rounded-t"
                      style={{ height: `${Math.random() * 80 + 20}%` }}
                    />
                  ))}
                </div>
              </motion.div>
              
              <motion.div
                className="glass rounded-xl p-6 h-64"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <div className="w-40 h-6 bg-steel-blue/40 rounded mb-4" />
                <div className="flex items-center justify-center h-40">
                  <div className="w-32 h-32 rounded-full border-8 border-gold-accent/40 border-t-copper-orange" />
                </div>
              </motion.div>
            </div>
            
            {/* Hover Overlay */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-deep-navy/90 via-deep-navy/50 to-transparent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
              <motion.button
                className="btn-primary flex items-center gap-3 text-xl"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                Open Live Dashboard
                <ArrowRight size={24} />
              </motion.button>
            </motion.div>
          </div>
          
          {/* Glow effect on hover */}
          <div className="absolute -inset-4 bg-gradient-to-r from-gold-accent/0 via-copper-orange/20 to-gold-accent/0 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
        </motion.div>
      </div>
    </section>
  );
}
