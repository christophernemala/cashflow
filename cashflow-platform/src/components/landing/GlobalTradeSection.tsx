'use client';

import { motion } from 'framer-motion';
import GlobalTradeGlobe from '@/components/3d/GlobalTradeGlobe';

export default function GlobalTradeSection() {
  const tradeStats = [
    { country: 'UAE', volume: '$148M', growth: '+12%', color: 'text-metal-gold' },
    { country: 'India', volume: '$92M', growth: '+18%', color: 'text-cash-positive' },
    { country: 'China', volume: '$76M', growth: '+8%', color: 'text-metal-gold' },
    { country: 'Europe', volume: '$54M', growth: '+15%', color: 'text-steel-blue' },
  ];
  
  return (
    <section className=\"py-16 px-8\">
      <div className=\"max-w-7xl mx-auto\">
        <motion.div
          className=\"text-center mb-12\"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className=\"text-4xl font-bold mb-4\">
            <span className=\"text-light-surface\">Global </span>
            <span className=\"bg-gradient-to-r from-metal-gold to-copper-orange bg-clip-text text-transparent\">
              Trade Network
            </span>
          </h2>
          <p className=\"text-xl text-metal-gray\">
            Real-time international metals trading and supply chain visibility
          </p>
        </motion.div>
        
        <div className=\"grid grid-cols-1 lg:grid-cols-2 gap-8 items-center\">
          {/* 3D Globe */}
          <motion.div
            className=\"h-96 rounded-2xl border border-metal-gold/20 bg-industrial-dark/40 backdrop-blur-xl overflow-hidden\"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <GlobalTradeGlobe />
          </motion.div>
          
          {/* Trade Stats */}
          <motion.div
            className=\"space-y-4\"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {tradeStats.map((stat, index) => (
              <motion.div
                key={index}
                className=\"p-6 rounded-xl border border-metal-gold/20 bg-industrial-dark/40 backdrop-blur-xl hover:border-metal-gold/60 transition-all group\"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.02, x: 8 }}
              >
                <div className=\"flex items-center justify-between\">
                  <div>
                    <h3 className=\"text-xl font-bold text-light-surface mb-1\">{stat.country}</h3>
                    <p className=\"text-sm text-metal-gray\">Trade Volume</p>
                  </div>
                  <div className=\"text-right\">
                    <div className=\"text-2xl font-bold text-metal-gold\">{stat.volume}</div>
                    <div className={`text-sm font-semibold ${stat.color}`}>{stat.growth}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
