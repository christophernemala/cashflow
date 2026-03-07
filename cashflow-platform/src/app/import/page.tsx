'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Upload, FileSpreadsheet, AlertCircle, CheckCircle2, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/state/store';
import { parseExcelFile, getSheetPreview, getSheetData, mapExcelToTransactions, validateMapping } from '@/utils/excelParser';
import * as XLSX from 'xlsx';

export default function ImportPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState(1);
  const [workbook, setWorkbook] = useState<XLSX.WorkBook | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  
  const { importState, setImportState, setTransactions } = useStore();
  
  const fieldOptions = [
    'date', 'entity', 'category', 'customer', 'invoiceNumber',
    'amount', 'inflow', 'outflow', 'bankBalance', 'currency',
    'reference', 'costCenter', 'accountType'
  ];
  
  const handleFileSelect = async (file: File) => {
    if (!file) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const { sheets, workbook: wb } = await parseExcelFile(file);
      setWorkbook(wb);
      setImportState({ file, sheets });
      setStep(2);
    } catch (err) {
      setError('Failed to parse Excel file. Please ensure it\'s a valid .xlsx or .xls file.');
    } finally {
      setLoading(false);
    }
  };
  
  const handleSheetSelect = (sheetName: string) => {
    if (!workbook) return;
    
    const preview = getSheetPreview(workbook, sheetName, 10);
    setImportState({ selectedSheet: sheetName, preview });
    setStep(3);
  };
  
  const handleMapping = (field: string, column: string) => {
    const mapping = { ...importState.mapping, [field]: column };
    setImportState({ mapping });
  };
  
  const handleImport = () => {
    if (!workbook || !importState.selectedSheet) return;
    
    const validation = validateMapping(importState.mapping);
    
    if (!validation.valid) {
      setError(validation.errors.join(', '));
      return;
    }
    
    setLoading(true);
    
    try {
      const data = getSheetData(workbook, importState.selectedSheet);
      const transactions = mapExcelToTransactions(data, importState.mapping);
      
      setTransactions(transactions);
      setImportState({ isValidated: true });
      setStep(4);
      
      setTimeout(() => {
        router.push('/dashboard');
      }, 2000);
    } catch (err) {
      setError('Failed to import data. Please check your field mappings.');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="min-h-screen bg-metallic-graphite p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <button
            onClick={() => router.push('/')}
            className="text-light-surface/70 hover:text-gold-accent mb-6 flex items-center gap-2"
          >
            ← Back to Home
          </button>
          <h1 className="text-5xl font-bold mb-4">
            <span className="gradient-text">Import</span>
            <span className="text-light-surface"> Excel Data</span>
          </h1>
          <p className="text-xl text-light-surface/70">
            Upload your financial data and map fields to generate insights
          </p>
        </div>
        
        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-4">
            {['Upload', 'Select Sheet', 'Map Fields', 'Import'].map((label, index) => (
              <div key={index} className="flex items-center flex-1">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                  step > index + 1 ? 'bg-green-500 text-metallic-graphite' :
                  step === index + 1 ? 'bg-gold-accent text-metallic-graphite' :
                  'bg-steel-blue/30 text-light-surface/50'
                }`}>
                  {step > index + 1 ? '✓' : index + 1}
                </div>
                <div className="ml-3">
                  <div className={`text-sm font-semibold ${
                    step >= index + 1 ? 'text-light-surface' : 'text-light-surface/50'
                  }`}>
                    {label}
                  </div>
                </div>
                {index < 3 && (
                  <div className={`flex-1 h-0.5 mx-4 ${
                    step > index + 1 ? 'bg-green-500' : 'bg-steel-blue/30'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>
        
        {/* Error Message */}
        {error && (
          <motion.div
            className="mb-6 p-4 rounded-xl bg-red-500/20 border border-red-500/50 flex items-center gap-3"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <AlertCircle className="text-red-400" size={24} />
            <span className="text-red-400">{error}</span>
            <button onClick={() => setError(null)} className="ml-auto">
              <X className="text-red-400" size={20} />
            </button>
          </motion.div>
        )}
        
        {/* Step 1: File Upload */}
        {step === 1 && (
          <motion.div
            className="metallic-card rounded-2xl p-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div
              className="border-2 border-dashed border-steel-blue/50 rounded-2xl p-16 text-center cursor-pointer hover:border-gold-accent/50 transition-colors"
              onClick={() => fileInputRef.current?.click()}
              onDrop={(e) => {
                e.preventDefault();
                const file = e.dataTransfer.files[0];
                if (file) handleFileSelect(file);
              }}
              onDragOver={(e) => e.preventDefault()}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".xlsx,.xls"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFileSelect(file);
                }}
              />
              
              {loading ? (
                <div className="animate-spin w-16 h-16 border-4 border-gold-accent border-t-transparent rounded-full mx-auto mb-6" />
              ) : (
                <Upload className="w-16 h-16 text-gold-accent mx-auto mb-6" />
              )}
              
              <h3 className="text-2xl font-bold text-light-surface mb-3">
                {loading ? 'Parsing file...' : 'Drop Excel file here or click to browse'}
              </h3>
              <p className="text-light-surface/70">
                Supported formats: .xlsx, .xls
              </p>
            </div>
          </motion.div>
        )}
        
        {/* Step 2: Sheet Selection */}
        {step === 2 && (
          <motion.div
            className="metallic-card rounded-2xl p-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h3 className="text-2xl font-bold text-light-surface mb-6">
              Select Sheet
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {importState.sheets.map((sheet, index) => (
                <motion.button
                  key={index}
                  className="p-6 rounded-xl glass hover:border-gold-accent/50 text-left transition-all"
                  whileHover={{ scale: 1.02 }}
                  onClick={() => handleSheetSelect(sheet)}
                >
                  <FileSpreadsheet className="text-gold-accent mb-3" size={32} />
                  <div className="text-lg font-semibold text-light-surface">
                    {sheet}
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
        
        {/* Step 3: Field Mapping */}
        {step === 3 && importState.preview.length > 0 && (
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="metallic-card rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-light-surface mb-6">
                Map Fields
              </h3>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                {fieldOptions.map((field) => (
                  <div key={field}>
                    <label className="block text-sm font-semibold text-light-surface/70 mb-2 capitalize">
                      {field} {['date', 'amount'].includes(field) && <span className="text-red-400">*</span>}
                    </label>
                    <select
                      className="w-full px-4 py-3 rounded-lg bg-deep-navy border border-steel-blue/30 text-light-surface focus:border-gold-accent outline-none"
                      value={importState.mapping[field] || ''}
                      onChange={(e) => handleMapping(field, e.target.value)}
                    >
                      <option value="">Select column...</option>
                      {importState.preview[0]?.map((col: any, i: number) => (
                        <option key={i} value={col}>{col}</option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
              
              <button
                className="btn-primary w-full"
                onClick={handleImport}
                disabled={loading}
              >
                {loading ? 'Importing...' : 'Import Data'}
              </button>
            </div>
            
            {/* Preview */}
            <div className="metallic-card rounded-2xl p-8">
              <h4 className="text-xl font-bold text-light-surface mb-4">Data Preview</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-steel-blue/30">
                      {importState.preview[0]?.map((col: any, i: number) => (
                        <th key={i} className="px-4 py-3 text-left text-light-surface/70 font-semibold">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {importState.preview.slice(1).map((row: any[], i: number) => (
                      <tr key={i} className="border-b border-steel-blue/10">
                        {row.map((cell: any, j: number) => (
                          <td key={j} className="px-4 py-3 text-light-surface/80">
                            {String(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}
        
        {/* Step 4: Success */}
        {step === 4 && (
          <motion.div
            className="metallic-card rounded-2xl p-16 text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <CheckCircle2 className="w-24 h-24 text-green-400 mx-auto mb-6" />
            <h3 className="text-3xl font-bold text-light-surface mb-4">
              Data Imported Successfully!
            </h3>
            <p className="text-xl text-light-surface/70 mb-8">
              Redirecting to dashboard...
            </p>
            <div className="w-64 h-2 bg-steel-blue/30 rounded-full overflow-hidden mx-auto">
              <motion.div
                className="h-full bg-gold-accent"
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 2 }}
              />
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
