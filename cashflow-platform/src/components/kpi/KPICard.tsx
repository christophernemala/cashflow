'use client';

import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import NumberTicker from '@/components/effects/NumberTicker';
import { formatCurrency, formatNumber, formatPercentage } from '@/utils/formatters';

interface KPICardProps {
  title: string;
  value: number | string;
  trend: number;
  variance: number;
  sparklineData?: number[];
  format?: 'currency' | 'number' | 'percentage' | 'days';
  onClick?: () => void;
}

export default function KPICard({ 
  title, 
  value, 
  trend, 
  variance, 
  sparklineData = [], 
  format = 'currency',
  onClick 
}: KPICardProps) {
  const isPositive = trend >= 0;
  
  const formatValue = (val: number | string) => {
    if (typeof val === 'string') return val;
    
    switch (format) {
      case 'currency':
        return formatCurrency(val);
      case 'percentage':
        return formatPercentage(val);
      case 'days':
        return `${val} days`;
      default:
        return formatNumber(val);
    }
  };
  
  const displayValue = formatValue(value);
  
  return (
    <motion.div
      className="metallic-card rounded-xl p-6 cursor-pointer group"
      whileHover={{ scale: 1.03, y: -4 }}
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="text-sm text-light-surface/60 font-medium">{title}</div>
        <motion.div
          className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-semibold ${
            isPositive ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
          }`}
          whileHover={{ scale: 1.1 }}
        >
          {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {Math.abs(trend).toFixed(1)}%
        </motion.div>
      </div>
      
      <div className="finance-number text-3xl text-light-surface mb-3 group-hover:text-gold-accent transition-colors">
        {typeof value === 'number' ? (
          <NumberTicker value={value} format={format} duration={1.5} />
        ) : (
          displayValue
        )}
      </div>
      
      <div className="flex items-center justify-between mb-3">
        <div className="text-xs text-light-surface/50">
          vs previous: {formatPercentage(variance)}
        </div>
      </div>
      
      {/* Sparkline */}
      {sparklineData.length > 0 && (
        <div className="h-10 flex items-end gap-0.5">
          {sparklineData.map((val, i) => {
            const max = Math.max(...sparklineData);
            const height = (val / max) * 100;
            return (
              <motion.div
                key={i}
                className="flex-1 bg-gradient-to-t from-steel-blue/60 to-gold-accent/40 rounded-t"
                style={{ height: `${height}%` }}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ delay: i * 0.02, duration: 0.3 }}
              />
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
