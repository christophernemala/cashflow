'use client';

import { motion } from 'framer-motion';
import { formatCurrency } from '@/utils/formatters';

const kpis = [
  { label: 'Opening Cash Balance', value: 45800000, change: 8.5 },
  { label: 'Closing Cash Balance', value: 52300000, change: 14.2 },
  { label: 'Operating Cash Flow', value: 6500000, change: 12.3 },
  { label: 'Free Cash Flow', value: 4200000, change: 9.8 },
  { label: 'Working Capital', value: 18500000, change: 5.4 },
  { label: 'Receivable Days', value: 45, change: -8.2, unit: 'days' },
  { label: 'Payable Days', value: 38, change: 4.1, unit: 'days' },
  { label: 'Cash Conversion Cycle', value: 7, change: -12.5, unit: 'days' },
];

export default function KPIPreviewSection() {
  return (
    <section className="relative py-32 px-8 bg-metallic-graphite">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-bold mb-6">
            <span className="text-light-surface">Executive </span>
            <span className="gradient-text">KPI Dashboard</span>
          </h2>
          <p className="text-xl text-light-surface/70 max-w-3xl mx-auto">
            Real-time financial metrics at your fingertips
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {kpis.map((kpi, index) => {
            const isPositive = kpi.change > 0;
            const displayValue = kpi.unit ? `${kpi.value} ${kpi.unit}` : formatCurrency(kpi.value);
            
            return (
              <motion.div
                key={index}
                className="glass rounded-2xl p-6 group cursor-pointer"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                whileHover={{ scale: 1.05, borderColor: 'rgba(212, 175, 55, 0.5)' }}
              >
                <div className="text-sm text-light-surface/60 mb-3 font-medium">
                  {kpi.label}
                </div>
                
                <div className="finance-number text-3xl text-light-surface mb-2 group-hover:text-gold-accent transition-colors">
                  {displayValue}
                </div>
                
                <div className="flex items-center gap-2">
                  <motion.div
                    className={`text-sm font-semibold ${
                      isPositive ? 'text-green-400' : 'text-red-400'
                    }`}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    {isPositive ? '↑' : '↓'} {Math.abs(kpi.change)}%
                  </motion.div>
                  <div className="text-xs text-light-surface/50">vs last period</div>
                </div>
                
                {/* Mini sparkline */}
                <div className="mt-4 h-8 flex items-end gap-1">
                  {[...Array(12)].map((_, i) => {
                    const height = Math.random() * 60 + 40;
                    return (
                      <motion.div
                        key={i}
                        className="flex-1 bg-steel-blue/40 rounded-t"
                        style={{ height: `${height}%` }}
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        transition={{ delay: index * 0.05 + i * 0.02, duration: 0.3 }}
                      />
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
