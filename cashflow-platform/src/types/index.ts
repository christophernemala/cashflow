// Core data types for Cash Flow Intelligence Platform

export interface Transaction {
  id: string;
  date: Date | string;
  entity: string;
  category: string;
  customer: string;
  invoiceNumber: string;
  amount: number;
  inflow: number;
  outflow: number;
  bankBalance: number;
  currency: string;
  reference: string;
  costCenter: string;
  accountType: string;
}

export interface KPICard {
  id: string;
  title: string;
  value: number | string;
  trend: number;
  variance: number;
  sparklineData: number[];
  unit?: string;
  format?: 'currency' | 'number' | 'percentage' | 'days';
}

export interface FilterState {
  dateRange: { start: Date | null; end: Date | null };
  entity: string[];
  category: string[];
  customer: string[];
  currency: string[];
  scenario: string;
}

export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    color?: string;
  }[];
}

export interface ExcelMapping {
  [key: string]: string; // Maps Excel column to Transaction field
}

export interface ImportState {
  file: File | null;
  sheets: string[];
  selectedSheet: string | null;
  preview: any[][];
  mapping: ExcelMapping;
  isValidated: boolean;
}
