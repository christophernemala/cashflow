import { Transaction } from '@/types';

const entities = ['Core Metals LLC', 'Emirates Steel', 'Dubai Metals', 'Abu Dhabi Alloys'];
const categories = ['Operating', 'Investing', 'Financing', 'Receivables', 'Payables'];
const customers = ['ADNOC', 'DEWA', 'Emirates Airlines', 'DP World', 'Emaar', 'Etisalat', 'Mubadala'];
const currencies = ['AED', 'USD', 'EUR'];
const accountTypes = ['Receivable', 'Payable', 'Cash', 'Bank'];
const costCenters = ['Operations', 'Sales', 'Admin', 'Production'];

export const generateSampleTransactions = (count: number = 500): Transaction[] => {
  const transactions: Transaction[] = [];
  const startDate = new Date('2024-01-01');
  const endDate = new Date('2024-12-31');
  
  for (let i = 0; i < count; i++) {
    const date = new Date(
      startDate.getTime() + Math.random() * (endDate.getTime() - startDate.getTime())
    );
    
    const inflow = Math.random() > 0.5 ? Math.random() * 500000 + 50000 : 0;
    const outflow = inflow === 0 ? Math.random() * 400000 + 30000 : 0;
    const amount = inflow || outflow;
    
    transactions.push({
      id: `txn-${Date.now()}-${i}`,
      date: date,
      entity: entities[Math.floor(Math.random() * entities.length)],
      category: categories[Math.floor(Math.random() * categories.length)],
      customer: customers[Math.floor(Math.random() * customers.length)],
      invoiceNumber: `INV-${Math.floor(Math.random() * 100000)}`,
      amount: Math.round(amount),
      inflow: Math.round(inflow),
      outflow: Math.round(outflow),
      bankBalance: Math.random() * 80000000 + 40000000,
      currency: currencies[Math.floor(Math.random() * currencies.length)],
      reference: `REF-${Math.floor(Math.random() * 1000000)}`,
      costCenter: costCenters[Math.floor(Math.random() * costCenters.length)],
      accountType: accountTypes[Math.floor(Math.random() * accountTypes.length)],
    });
  }
  
  return transactions.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
};
