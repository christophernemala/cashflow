'use client';

import { motion } from 'framer-motion';
import { TrendingUp, DollarSign, Users, FileSpreadsheet, BarChart2, FileText } from 'lucide-react';

const features = [
  {
    icon: TrendingUp,
    title: 'Cash Flow Monitoring',
    description: 'Real-time tracking of inflows, outflows, and net cash position with predictive analytics',
    color: '#D4AF37',
  },
  {
    icon: DollarSign,
    title: 'Treasury Analytics',
    description: 'Bank balance monitoring, liquidity allocation, and currency exposure management',
    color: '#C97432',
  },
  {
    icon: Users,
    title: 'Receivables Intelligence',
    description: 'Customer aging analysis, overdue tracking, and collection optimization',
    color: '#2F5D8A',
  },
  {
    icon: BarChart2,
    title: 'Forecasting and Planning',
    description: 'AI-powered cash flow predictions and scenario planning for strategic decisions',
    color: '#D4AF37',
  },
  {
    icon: FileSpreadsheet,
    title: 'Import Excel Data',
    description: 'Seamless Excel integration with automatic field mapping and validation',
    color: '#C97432',
  },
  {
    icon: FileText,
    title: 'Export Reports',
    description: 'Generate executive reports in Excel, PDF, and CSV formats with one click',
    color: '#2F5D8A',
  },
];

export default function FeaturesSection() {
  return (
    <section className="relative py-32 px-8 bg-gradient-to-b from-metallic-graphite to-deep-navy">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-bold mb-6">
            <span className="gradient-text">Enterprise-Grade</span>
            <span className="text-light-surface"> Features</span>
          </h2>
          <p className="text-xl text-light-surface/70 max-w-3xl mx-auto">
            Comprehensive financial intelligence tools designed for CFOs and treasury teams
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                className="metallic-card rounded-2xl p-8 group cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -8 }}
              >
                <motion.div
                  className="w-16 h-16 rounded-xl mb-6 flex items-center justify-center"
                  style={{ 
                    background: `linear-gradient(135deg, ${feature.color}33 0%, ${feature.color}11 100%)`,
                    border: `1px solid ${feature.color}44`
                  }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <Icon size={32} color={feature.color} strokeWidth={2} />
                </motion.div>
                
                <h3 className="text-2xl font-bold mb-4 text-light-surface group-hover:text-gold-accent transition-colors">
                  {feature.title}
                </h3>
                
                <p className="text-light-surface/70 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
