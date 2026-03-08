'use client';

import { motion } from 'framer-motion';

interface BeamProps {
  from: { x: string; y: string };
  to: { x: string; y: string };
  color: 'green' | 'red';
  delay?: number;
}

function AnimatedBeam({ from, to, color, delay = 0 }: BeamProps) {
  const beamColor = color === 'green' ? '#22C55E' : '#EF4444';
  
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 1 }}
    >
      <defs>
        <linearGradient id={`beam-gradient-${color}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={beamColor} stopOpacity="0" />
          <stop offset="50%" stopColor={beamColor} stopOpacity="1" />
          <stop offset="100%" stopColor={beamColor} stopOpacity="0" />
        </linearGradient>
      </defs>
      
      <motion.line
        x1={from.x}
        y1={from.y}
        x2={to.x}
        y2={to.y}
        stroke={`url(#beam-gradient-${color})`}
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{
          pathLength: { duration: 2, delay, repeat: Infinity, repeatDelay: 1 },
          opacity: { duration: 0.5, delay }
        }}
      />
      
      {/* Glowing particle */}
      <motion.circle
        cx={from.x}
        cy={from.y}
        r="6"
        fill={beamColor}
        filter="blur(4px)"
        initial={{ opacity: 0 }}
        animate={{
          cx: [from.x, to.x],
          cy: [from.y, to.y],
          opacity: [0, 1, 1, 0]
        }}
        transition={{
          duration: 2,
          delay,
          repeat: Infinity,
          repeatDelay: 1,
          ease: 'easeInOut'
        }}
      />
    </svg>
  );
}

export default function CashFlowBeams() {
  const beams = [
    // Clients to Receivables (green inflow)
    { from: { x: '20%', y: '30%' }, to: { x: '45%', y: '40%' }, color: 'green' as const, delay: 0 },
    // Receivables to Bank (green inflow)
    { from: { x: '45%', y: '40%' }, to: { x: '50%', y: '60%' }, color: 'green' as const, delay: 0.5 },
    // Bank to Operations (red outflow)
    { from: { x: '50%', y: '60%' }, to: { x: '75%', y: '50%' }, color: 'red' as const, delay: 1 },
    // Suppliers to Payables (red outflow)
    { from: { x: '80%', y: '70%' }, to: { x: '55%', y: '75%' }, color: 'red' as const, delay: 1.5 },
  ];
  
  return (
    <div className="absolute inset-0 w-full h-full">
      {beams.map((beam, i) => (
        <AnimatedBeam key={i} {...beam} />
      ))}
    </div>
  );
}
