import { create } from 'zustand';
import { Transaction, FilterState, ImportState } from '@/types';

interface StoreState {
  // Data
  transactions: Transaction[];
  filteredTransactions: Transaction[];
  
  // Filters
  filters: FilterState;
  
  // Import state
  importState: ImportState;
  
  // UI state
  sidebarOpen: boolean;
  activeView: string;
  
  // Actions
  setTransactions: (transactions: Transaction[]) => void;
  applyFilters: (filters: Partial<FilterState>) => void;
  resetFilters: () => void;
  setImportState: (state: Partial<ImportState>) => void;
  toggleSidebar: () => void;
  setActiveView: (view: string) => void;
  clearData: () => void;
}

const initialFilters: FilterState = {
  dateRange: { start: null, end: null },
  entity: [],
  category: [],
  customer: [],
  currency: [],
  scenario: 'actual',
};

const initialImportState: ImportState = {
  file: null,
  sheets: [],
  selectedSheet: null,
  preview: [],
  mapping: {},
  isValidated: false,
};

export const useStore = create<StoreState>((set, get) => ({
  // Initial state
  transactions: [],
  filteredTransactions: [],
  filters: initialFilters,
  importState: initialImportState,
  sidebarOpen: true,
  activeView: 'overview',
  
  // Actions
  setTransactions: (transactions) => {
    set({ transactions, filteredTransactions: transactions });
  },
  
  applyFilters: (newFilters) => {
    const filters = { ...get().filters, ...newFilters };
    const { transactions } = get();
    
    let filtered = [...transactions];
    
    // Apply date range filter
    if (filters.dateRange.start && filters.dateRange.end) {
      filtered = filtered.filter(t => {
        const date = new Date(t.date);
        return date >= filters.dateRange.start! && date <= filters.dateRange.end!;
      });
    }
    
    // Apply entity filter
    if (filters.entity.length > 0) {
      filtered = filtered.filter(t => filters.entity.includes(t.entity));
    }
    
    // Apply category filter
    if (filters.category.length > 0) {
      filtered = filtered.filter(t => filters.category.includes(t.category));
    }
    
    // Apply customer filter
    if (filters.customer.length > 0) {
      filtered = filtered.filter(t => filters.customer.includes(t.customer));
    }
    
    // Apply currency filter
    if (filters.currency.length > 0) {
      filtered = filtered.filter(t => filters.currency.includes(t.currency));
    }
    
    set({ filters, filteredTransactions: filtered });
  },
  
  resetFilters: () => {
    set({ 
      filters: initialFilters,
      filteredTransactions: get().transactions 
    });
  },
  
  setImportState: (state) => {
    set({ importState: { ...get().importState, ...state } });
  },
  
  toggleSidebar: () => set({ sidebarOpen: !get().sidebarOpen }),
  
  setActiveView: (view) => set({ activeView: view }),
  
  clearData: () => {
    set({
      transactions: [],
      filteredTransactions: [],
      filters: initialFilters,
      importState: initialImportState,
    });
  },
}));
