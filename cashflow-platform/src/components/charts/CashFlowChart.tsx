'use client';

import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { formatCurrency, formatCompact } from '@/utils/formatters';

interface CashFlowChartProps {
  data: any[];
  type?: 'line' | 'area' | 'bar';
}

export default function CashFlowChart({ data, type = 'line' }: CashFlowChartProps) {
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass rounded-lg p-4 border border-steel-blue/30">
          <p className="text-sm text-light-surface/70 mb-2">{payload[0].payload.month}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm font-semibold" style={{ color: entry.color }}>
              {entry.name}: {formatCurrency(entry.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };
  
  const renderChart = () => {
    const commonProps = {
      data,
      margin: { top: 10, right: 30, left: 0, bottom: 0 },
    };
    
    switch (type) {
      case 'area':
        return (
          <AreaChart {...commonProps}>
            <defs>
              <linearGradient id="colorInflow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#D4AF37" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorOutflow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#C97432" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#C97432" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#2F5D8A" opacity={0.2} />
            <XAxis dataKey="month" stroke="#F4F6F8" opacity={0.7} />
            <YAxis stroke="#F4F6F8" opacity={0.7} tickFormatter={(value) => formatCompact(value)} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Area type="monotone" dataKey="inflow" stroke="#D4AF37" fillOpacity={1} fill="url(#colorInflow)" />
            <Area type="monotone" dataKey="outflow" stroke="#C97432" fillOpacity={1} fill="url(#colorOutflow)" />
          </AreaChart>
        );
      
      case 'bar':
        return (
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2F5D8A" opacity={0.2} />
            <XAxis dataKey="month" stroke="#F4F6F8" opacity={0.7} />
            <YAxis stroke="#F4F6F8" opacity={0.7} tickFormatter={(value) => formatCompact(value)} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar dataKey="inflow" fill="#D4AF37" radius={[8, 8, 0, 0]} />
            <Bar dataKey="outflow" fill="#C97432" radius={[8, 8, 0, 0]} />
          </BarChart>
        );
      
      default:
        return (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2F5D8A" opacity={0.2} />
            <XAxis dataKey="month" stroke="#F4F6F8" opacity={0.7} />
            <YAxis stroke="#F4F6F8" opacity={0.7} tickFormatter={(value) => formatCompact(value)} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Line type="monotone" dataKey="inflow" stroke="#D4AF37" strokeWidth={3} dot={{ fill: '#D4AF37', r: 5 }} />
            <Line type="monotone" dataKey="outflow" stroke="#C97432" strokeWidth={3} dot={{ fill: '#C97432', r: 5 }} />
          </LineChart>
        );
    }
  };
  
  return (
    <ResponsiveContainer width="100%" height="100%">
      {renderChart()}
    </ResponsiveContainer>
  );
}
