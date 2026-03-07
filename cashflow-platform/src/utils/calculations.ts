import { Transaction } from '@/types';

export const calculateKPIs = (transactions: Transaction[]) => {
  const totalInflow = transactions.reduce((sum, t) => sum + t.inflow, 0);
  const totalOutflow = transactions.reduce((sum, t) => sum + t.outflow, 0);
  const netCashFlow = totalInflow - totalOutflow;
  
  // Get opening and closing balance
  const sortedByDate = [...transactions].sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );
  const openingBalance = sortedByDate[0]?.bankBalance || 0;
  const closingBalance = sortedByDate[sortedByDate.length - 1]?.bankBalance || 0;
  
  // Calculate working capital metrics (simplified)
  const receivables = transactions
    .filter(t => t.category === 'Receivables' || t.accountType === 'Receivable')
    .reduce((sum, t) => sum + t.amount, 0);
    
  const payables = transactions
    .filter(t => t.category === 'Payables' || t.accountType === 'Payable')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const workingCapital = receivables - payables;
  
  // Calculate days (simplified - assumes 365 days and average daily flow)
  const avgDailyInflow = totalInflow / 365;
  const avgDailyOutflow = totalOutflow / 365;
  const receivableDays = avgDailyInflow > 0 ? receivables / avgDailyInflow : 0;
  const payableDays = avgDailyOutflow > 0 ? payables / avgDailyOutflow : 0;
  const cashConversionCycle = receivableDays - payableDays;
  
  // Free cash flow (simplified)
  const operatingCashFlow = netCashFlow;
  const freeCashFlow = operatingCashFlow * 0.85; // Assume 15% for capex
  
  return {
    totalInflow,
    totalOutflow,
    netCashFlow,
    openingBalance,
    closingBalance,
    operatingCashFlow,
    freeCashFlow,
    workingCapital,
    receivableDays: Math.round(receivableDays),
    payableDays: Math.round(payableDays),
    cashConversionCycle: Math.round(cashConversionCycle),
    ebitdaCashConversion: 0.85, // Simplified
    forecastCashPosition: closingBalance * 1.05, // Simplified forecast
  };
};

export const generateSparklineData = (transactions: Transaction[], field: 'inflow' | 'outflow' | 'bankBalance'): number[] => {
  const sortedByDate = [...transactions]
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(-30); // Last 30 transactions
  
  return sortedByDate.map(t => t[field]);
};

export const calculateTrend = (current: number, previous: number): number => {
  if (previous === 0) return 0;
  return ((current - previous) / previous) * 100;
};

export const generateMockPreviousPeriod = (current: number): number => {
  // Generate mock previous period data for demo (5-15% variance)
  const variance = (Math.random() * 0.2 - 0.1); // -10% to +10%
  return current * (1 - variance);
};
