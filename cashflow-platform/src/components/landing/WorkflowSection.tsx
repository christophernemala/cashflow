'use client';

import { motion } from 'framer-motion';
import { Upload, Settings, CheckCircle, BarChart3, Download } from 'lucide-react';

const steps = [
  {
    icon: Upload,
    title: 'Upload Excel',
    description: 'Drag and drop your financial data file',
    color: '#D4AF37',
  },
  {
    icon: Settings,
    title: 'Map Fields',
    description: 'Automatic or manual column mapping',
    color: '#C97432',
  },
  {
    icon: CheckCircle,
    title: 'Validate Data',
    description: 'Ensure data quality and completeness',
    color: '#2F5D8A',
  },
  {
    icon: BarChart3,
    title: 'Visualize Dashboard',
    description: 'Instant analytics and insights',
    color: '#D4AF37',
  },
  {
    icon: Download,
    title: 'Export Reports',
    description: 'Generate executive presentations',
    color: '#C97432',
  },
];

export default function WorkflowSection() {
  return (
    <section className="relative py-32 px-8 bg-gradient-to-b from-deep-navy to-metallic-graphite">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-bold mb-6">
            <span className="text-light-surface">Seamless </span>
            <span className="gradient-text">Workflow</span>
          </h2>
          <p className="text-xl text-light-surface/70 max-w-3xl mx-auto">
            From data import to executive insights in minutes
          </p>
        </motion.div>
        
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-steel-blue to-transparent" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  className="flex flex-col items-center text-center"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.5 }}
                >
                  <motion.div
                    className="relative mb-6"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Glow effect */}
                    <div 
                      className="absolute inset-0 rounded-full blur-xl opacity-50"
                      style={{ background: step.color }}
                    />
                    
                    {/* Icon container */}
                    <div
                      className="relative w-24 h-24 rounded-full flex items-center justify-center glass"
                      style={{ 
                        borderColor: step.color,
                        borderWidth: 2,
                      }}
                    >
                      <Icon size={40} color={step.color} strokeWidth={2} />
                    </div>
                    
                    {/* Step number */}
                    <motion.div
                      className="absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm"
                      style={{ 
                        background: step.color,
                        color: '#121417',
                      }}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ delay: index * 0.15 + 0.3, type: 'spring' }}
                    >
                      {index + 1}
                    </motion.div>
                  </motion.div>
                  
                  <h3 className="text-xl font-bold mb-3 text-light-surface">
                    {step.title}
                  </h3>
                  
                  <p className="text-light-surface/70 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
