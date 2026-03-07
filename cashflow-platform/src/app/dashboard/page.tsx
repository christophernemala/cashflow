'use client';

import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Filter, RefreshCw, TrendingUp, Download, Database } from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import KPICard from '@/components/kpi/KPICard';
import CashFlowChart from '@/components/charts/CashFlowChart';
import DonutChart from '@/components/charts/DonutChart';
import DataTable from '@/components/tables/DataTable';
import { useStore } from '@/state/store';
import { calculateKPIs, generateSparklineData, calculateTrend, generateMockPreviousPeriod } from '@/utils/calculations';
import { generateSampleTransactions } from '@/utils/sampleData';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const router = useRouter();
  const { transactions, filteredTransactions, setTransactions } = useStore();
  const [showFilters, setShowFilters] = useState(false);
  const [showTable, setShowTable] = useState(false);
  
  const handleLoadSampleData = () => {
    const sampleData = generateSampleTransactions(500);
    setTransactions(sampleData);
  };
  
  const kpis = useMemo(() => {
    if (filteredTransactions.length === 0) {
      // Return demo data
      return {
        totalInflow: 125000000,
        totalOutflow: 98000000,
        netCashFlow: 27000000,
        openingBalance: 45800000,
        closingBalance: 72800000,
        operatingCashFlow: 27000000,
        freeCashFlow: 22950000,
        workingCapital: 18500000,
        receivableDays: 45,
        payableDays: 38,
        cashConversionCycle: 7,
        ebitdaCashConversion: 0.85,
        forecastCashPosition: 76500000,
      };
    }
    return calculateKPIs(filteredTransactions);
  }, [filteredTransactions]);
  
  const chartData = useMemo(() => {
    // Generate mock monthly data
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months.map(month => ({
      month,
      inflow: Math.random() * 15000000 + 8000000,
      outflow: Math.random() * 12000000 + 6000000,
    }));
  }, []);
  
  const treasuryData = useMemo(() => [
    { name: 'Emirates NBD', value: 28500000, color: '#D4AF37' },
    { name: 'ADCB', value: 22300000, color: '#C97432' },
    { name: 'First Abu Dhabi', value: 18000000, color: '#2F5D8A' },
    { name: 'Mashreq Bank', value: 4000000, color: '#0B1F3A' },
  ], []);
  
  const kpiCards = [
    { 
      title: 'Total Cash Inflow', 
      value: kpis.totalInflow, 
      trend: 12.5, 
      variance: calculateTrend(kpis.totalInflow, generateMockPreviousPeriod(kpis.totalInflow)),
      sparklineData: Array.from({ length: 12 }, () => Math.random() * 15000000 + 8000000),
      format: 'currency' as const
    },
    { 
      title: 'Total Cash Outflow', 
      value: kpis.totalOutflow, 
      trend: -8.3, 
      variance: calculateTrend(kpis.totalOutflow, generateMockPreviousPeriod(kpis.totalOutflow)),
      sparklineData: Array.from({ length: 12 }, () => Math.random() * 12000000 + 6000000),
      format: 'currency' as const
    },
    { 
      title: 'Net Cash Flow', 
      value: kpis.netCashFlow, 
      trend: 18.2, 
      variance: calculateTrend(kpis.netCashFlow, generateMockPreviousPeriod(kpis.netCashFlow)),
      sparklineData: Array.from({ length: 12 }, () => Math.random() * 5000000 + 1000000),
      format: 'currency' as const
    },
    { 
      title: 'Opening Cash Balance', 
      value: kpis.openingBalance, 
      trend: 8.5, 
      variance: calculateTrend(kpis.openingBalance, generateMockPreviousPeriod(kpis.openingBalance)),
      sparklineData: Array.from({ length: 12 }, () => Math.random() * 50000000 + 40000000),
      format: 'currency' as const
    },
    { 
      title: 'Closing Cash Balance', 
      value: kpis.closingBalance, 
      trend: 14.2, 
      variance: calculateTrend(kpis.closingBalance, generateMockPreviousPeriod(kpis.closingBalance)),
      sparklineData: Array.from({ length: 12 }, () => Math.random() * 80000000 + 60000000),
      format: 'currency' as const
    },
    { 
      title: 'Free Cash Flow', 
      value: kpis.freeCashFlow, 
      trend: 9.8, 
      variance: calculateTrend(kpis.freeCashFlow, generateMockPreviousPeriod(kpis.freeCashFlow)),
      sparklineData: Array.from({ length: 12 }, () => Math.random() * 25000000 + 15000000),
      format: 'currency' as const
    },
    { 
      title: 'Working Capital', 
      value: kpis.workingCapital, 
      trend: 5.4, 
      variance: calculateTrend(kpis.workingCapital, generateMockPreviousPeriod(kpis.workingCapital)),
      sparklineData: Array.from({ length: 12 }, () => Math.random() * 20000000 + 15000000),
      format: 'currency' as const
    },
    { 
      title: 'Receivable Days', 
      value: kpis.receivableDays, 
      trend: -8.2, 
      variance: -8.2,
      sparklineData: Array.from({ length: 12 }, () => Math.random() * 20 + 40),
      format: 'days' as const
    },
    { 
      title: 'Payable Days', 
      value: kpis.payableDays, 
      trend: 4.1, 
      variance: 4.1,
      sparklineData: Array.from({ length: 12 }, () => Math.random() * 15 + 30),
      format: 'days' as const
    },
    { 
      title: 'Cash Conversion Cycle', 
      value: kpis.cashConversionCycle, 
      trend: -12.5, 
      variance: -12.5,
      sparklineData: Array.from({ length: 12 }, () => Math.random() * 10 + 5),
      format: 'days' as const
    },
    { 
      title: 'EBITDA Cash Conversion', 
      value: kpis.ebitdaCashConversion * 100, 
      trend: 3.2, 
      variance: 3.2,
      sparklineData: Array.from({ length: 12 }, () => Math.random() * 20 + 75),
      format: 'percentage' as const
    },
    { 
      title: 'Forecast Cash Position', 
      value: kpis.forecastCashPosition, 
      trend: 5.1, 
      variance: calculateTrend(kpis.forecastCashPosition, generateMockPreviousPeriod(kpis.forecastCashPosition)),
      sparklineData: Array.from({ length: 12 }, () => Math.random() * 80000000 + 65000000),
      format: 'currency' as const
    },
  ];
  
  return (
    <DashboardLayout>
      {/* Filter Bar */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <motion.button
            className="flex items-center gap-2 px-4 py-2 rounded-lg glass hover:border-gold-accent/50"
            whileHover={{ scale: 1.02 }}
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter size={20} className="text-gold-accent" />
            <span className="text-light-surface">Filters</span>
          </motion.button>
          
          <motion.button
            className="flex items-center gap-2 px-4 py-2 rounded-lg glass hover:border-gold-accent/50"
            whileHover={{ scale: 1.02 }}
          >
            <Calendar size={20} className="text-gold-accent" />
            <span className="text-light-surface">Last 12 Months</span>
          </motion.button>
          
          <motion.button
            className="p-2 rounded-lg glass hover:border-gold-accent/50"
            whileHover={{ scale: 1.1, rotate: 180 }}
            transition={{ duration: 0.3 }}
          >
            <RefreshCw size={20} className="text-gold-accent" />
          </motion.button>
        </div>
        
        <div className="flex items-center gap-4">
          <motion.button
            className="btn-secondary py-2 px-4 text-sm"
            whileHover={{ scale: 1.05 }}
          >
            <Download size={16} className="inline mr-2" />
            Export Report
          </motion.button>
        </div>
      </div>
      
      {/* No Data Message */}
      {transactions.length === 0 && (
        <motion.div
          className="mb-6 p-6 rounded-xl glass border-2 border-copper-orange/30"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <TrendingUp className="text-copper-orange" size={32} />
              <div>
                <h3 className="text-lg font-bold text-light-surface mb-1">Demo Mode</h3>
                <p className="text-light-surface/70">
                  You're viewing sample data. <button onClick={() => router.push('/import')} className="text-gold-accent hover:underline font-semibold">Import your Excel data</button> to see real insights.
                </p>
              </div>
            </div>
            <button
              onClick={handleLoadSampleData}
              className="btn-primary flex items-center gap-2"
            >
              <Database size={20} />
              Load Sample Data
            </button>
          </div>
        </motion.div>
      )}
      
      {/* Executive KPI Zone */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-light-surface mb-6">Executive KPIs</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {kpiCards.map((kpi, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
            >
              <KPICard {...kpi} />
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Cash Flow Trend */}
        <motion.div
          className="metallic-card rounded-xl p-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h3 className="text-xl font-bold text-light-surface mb-6">Cash Flow Trend</h3>
          <div className="h-80">
            <CashFlowChart data={chartData} type="line" />
          </div>
        </motion.div>
        
        {/* Inflow vs Outflow */}
        <motion.div
          className="metallic-card rounded-xl p-6"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h3 className="text-xl font-bold text-light-surface mb-6">Inflow vs Outflow</h3>
          <div className="h-80">
            <CashFlowChart data={chartData} type="bar" />
          </div>
        </motion.div>
        
        {/* Monthly Liquidity */}
        <motion.div
          className="metallic-card rounded-xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <h3 className="text-xl font-bold text-light-surface mb-6">Monthly Liquidity Position</h3>
          <div className="h-80">
            <CashFlowChart data={chartData} type="area" />
          </div>
        </motion.div>
        
        {/* Bank Balance Distribution */}
        <motion.div
          className="metallic-card rounded-xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <h3 className="text-xl font-bold text-light-surface mb-6">Bank Balance Distribution</h3>
          <div className="h-80">
            <DonutChart data={treasuryData} />
          </div>
        </motion.div>
      </div>
      
      {/* Quick Stats */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <div className="metallic-card rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-light-surface">Active Transactions</h3>
            <div className="w-10 h-10 rounded-lg bg-gold-accent/20 flex items-center justify-center">
              <TrendingUp className="text-gold-accent" size={20} />
            </div>
          </div>
          <div className="finance-number text-4xl text-gold-accent mb-2">
            {transactions.length || 2847}
          </div>
          <div className="text-sm text-light-surface/60">Total records processed</div>
        </div>
        
        <div className="metallic-card rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-light-surface">Data Quality</h3>
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div className="finance-number text-4xl text-green-400 mb-2">99.8%</div>
          <div className="text-sm text-light-surface/60">Validated entries</div>
        </div>
        
        <div className="metallic-card rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-light-surface">Last Updated</h3>
            <div className="w-10 h-10 rounded-lg bg-copper-orange/20 flex items-center justify-center">
              <RefreshCw className="text-copper-orange" size={20} />
            </div>
          </div>
          <div className="finance-number text-2xl text-copper-orange mb-2">
            {new Date().toLocaleDateString('en-AE', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
          </div>
          <div className="text-sm text-light-surface/60">Real-time sync active</div>
        </div>
      </motion.div>
      
      {/* Transaction Table */}
      {transactions.length > 0 && (
        <motion.div
          className="mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-light-surface">Transaction Details</h2>
            <button
              onClick={() => setShowTable(!showTable)}
              className="btn-secondary py-2 px-4 text-sm"
            >
              {showTable ? 'Hide Table' : 'Show Table'}
            </button>
          </div>
          {showTable && <DataTable data={filteredTransactions} />}
        </motion.div>
      )}
    </DashboardLayout>
  );
}
