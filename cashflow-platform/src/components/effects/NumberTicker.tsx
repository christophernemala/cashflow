'use client';

import { useEffect, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

interface NumberTickerProps {
  value: number;
  format?: 'currency' | 'number' | 'percentage';
  duration?: number;
}

export default function NumberTicker({ value, format = 'number', duration = 2 }: NumberTickerProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const spring = useSpring(0, { duration: duration * 1000 });
  
  useEffect(() => {
    spring.set(value);
  }, [spring, value]);
  
  useEffect(() => {
    const unsubscribe = spring.on('change', (latest) => {
      setDisplayValue(latest);
    });
    return () => unsubscribe();
  }, [spring]);
  
  const formatValue = (val: number) => {
    switch (format) {
      case 'currency':
        return new Intl.NumberFormat('en-AE', {
          style: 'currency',
          currency: 'AED',
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
        }).format(val);
      case 'percentage':
        return `${val.toFixed(2)}%`;
      default:
        return new Intl.NumberFormat('en-AE').format(Math.round(val));
    }
  };
  
  return (
    <motion.span
      className="finance-number tabular-nums"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {formatValue(displayValue)}
    </motion.span>
  );
}
