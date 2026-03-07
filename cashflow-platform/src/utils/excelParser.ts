import * as XLSX from 'xlsx';
import { Transaction } from '@/types';

export const parseExcelFile = async (file: File): Promise<{ sheets: string[]; workbook: XLSX.WorkBook }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheets = workbook.SheetNames;
        resolve({ sheets, workbook });
      } catch (error) {
        reject(error);
      }
    };
    
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsArrayBuffer(file);
  });
};

export const getSheetPreview = (workbook: XLSX.WorkBook, sheetName: string, rows: number = 10): any[][] => {
  const worksheet = workbook.Sheets[sheetName];
  const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
  return jsonData.slice(0, rows) as any[][];
};

export const getSheetData = (workbook: XLSX.WorkBook, sheetName: string): any[] => {
  const worksheet = workbook.Sheets[sheetName];
  return XLSX.utils.sheet_to_json(worksheet);
};

export const mapExcelToTransactions = (
  data: any[],
  mapping: { [key: string]: string }
): Transaction[] => {
  return data.map((row, index) => {
    const transaction: any = {
      id: `txn-${Date.now()}-${index}`,
    };
    
    Object.keys(mapping).forEach((field) => {
      const excelColumn = mapping[field];
      let value = row[excelColumn];
      
      // Handle date conversion
      if (field === 'date' && value) {
        if (typeof value === 'number') {
          // Excel date number
          const date = XLSX.SSF.parse_date_code(value);
          value = new Date(date.y, date.m - 1, date.d);
        } else if (typeof value === 'string') {
          value = new Date(value);
        }
      }
      
      // Handle numeric fields
      if (['amount', 'inflow', 'outflow', 'bankBalance'].includes(field)) {
        value = parseFloat(value) || 0;
      }
      
      // Handle string fields
      if (typeof value === 'string') {
        value = value.trim();
      }
      
      transaction[field] = value ?? '';
    });
    
    return transaction as Transaction;
  });
};

export const validateMapping = (mapping: { [key: string]: string }): { valid: boolean; errors: string[] } => {
  const requiredFields = ['date', 'amount'];
  const errors: string[] = [];
  
  requiredFields.forEach((field) => {
    if (!mapping[field]) {
      errors.push(`Required field '${field}' is not mapped`);
    }
  });
  
  return {
    valid: errors.length === 0,
    errors,
  };
};

export const exportToExcel = (transactions: Transaction[], filename: string = 'cashflow-data.xlsx') => {
  const worksheet = XLSX.utils.json_to_sheet(transactions);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Transactions');
  XLSX.writeFile(workbook, filename);
};

export const exportToCSV = (transactions: Transaction[], filename: string = 'cashflow-data.csv') => {
  const worksheet = XLSX.utils.json_to_sheet(transactions);
  const csv = XLSX.utils.sheet_to_csv(worksheet);
  
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
};
