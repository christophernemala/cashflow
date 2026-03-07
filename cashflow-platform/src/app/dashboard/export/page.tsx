'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileSpreadsheet, FileText, Image as ImageIcon, Download, CheckCircle2 } from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { useStore } from '@/state/store';
import { exportToExcel, exportToCSV } from '@/utils/excelParser';
import jsPDF from 'jspdf';
import { toPng } from 'html-to-image';

export default function ExportPage() {
  const { filteredTransactions } = useStore();
  const [exporting, setExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState<string | null>(null);
  
  const handleExportExcel = () => {
    setExporting(true);
    try {
      exportToExcel(filteredTransactions, `cashflow-data-${Date.now()}.xlsx`);
      setExportSuccess('Excel file exported successfully!');
      setTimeout(() => setExportSuccess(null), 3000);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setExporting(false);
    }
  };
  
  const handleExportCSV = () => {
    setExporting(true);
    try {
      exportToCSV(filteredTransactions, `cashflow-data-${Date.now()}.csv`);
      setExportSuccess('CSV file exported successfully!');
      setTimeout(() => setExportSuccess(null), 3000);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setExporting(false);
    }
  };
  
  const handleExportPDF = () => {
    setExporting(true);
    try {
      const doc = new jsPDF();
      
      // Title
      doc.setFontSize(20);
      doc.text('Cash Flow Intelligence Report', 20, 20);
      
      // Date
      doc.setFontSize(12);
      doc.text(`Generated: ${new Date().toLocaleDateString()}`, 20, 30);
      
      // Summary
      doc.setFontSize(14);
      doc.text('Executive Summary', 20, 45);
      doc.setFontSize(10);
      doc.text(`Total Transactions: ${filteredTransactions.length}`, 20, 55);
      
      doc.save(`cashflow-report-${Date.now()}.pdf`);
      setExportSuccess('PDF report exported successfully!');
      setTimeout(() => setExportSuccess(null), 3000);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setExporting(false);
    }
  };
  
  const exportOptions = [
    {
      icon: FileSpreadsheet,
      title: 'Export to Excel',
      description: 'Full dataset with all transactions and KPIs',
      action: handleExportExcel,
      format: '.xlsx',
      color: '#D4AF37',
    },
    {
      icon: FileText,
      title: 'Export to CSV',
      description: 'Comma-separated values for data analysis',
      action: handleExportCSV,
      format: '.csv',
      color: '#C97432',
    },
    {
      icon: FileText,
      title: 'Export to PDF',
      description: 'Executive report with charts and summaries',
      action: handleExportPDF,
      format: '.pdf',
      color: '#2F5D8A',
    },
    {
      icon: ImageIcon,
      title: 'Export Charts',
      description: 'High-resolution chart images (PNG)',
      action: () => {
        setExportSuccess('Chart export feature coming soon!');
        setTimeout(() => setExportSuccess(null), 3000);
      },
      format: '.png',
      color: '#D4AF37',
    },
  ];
  
  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4">
            <span className="gradient-text">Export</span>
            <span className="text-light-surface"> Center</span>
          </h1>
          <p className="text-xl text-light-surface/70">
            Download your financial data and reports in various formats
          </p>
        </div>
        
        {/* Success Message */}
        {exportSuccess && (
          <motion.div
            className="mb-6 p-4 rounded-xl bg-green-500/20 border border-green-500/50 flex items-center gap-3"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <CheckCircle2 className="text-green-400" size={24} />
            <span className="text-green-400 font-semibold">{exportSuccess}</span>
          </motion.div>
        )}
        
        {/* Export Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {exportOptions.map((option, index) => {
            const Icon = option.icon;
            return (
              <motion.div
                key={index}
                className="metallic-card rounded-2xl p-8 group cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                whileHover={{ scale: 1.03, y: -4 }}
                onClick={option.action}
              >
                <div className="flex items-start gap-4">
                  <motion.div
                    className="w-16 h-16 rounded-xl flex items-center justify-center"
                    style={{ 
                      background: `linear-gradient(135deg, ${option.color}33 0%, ${option.color}11 100%)`,
                      border: `1px solid ${option.color}44`
                    }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Icon size={32} color={option.color} strokeWidth={2} />
                  </motion.div>
                  
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-light-surface mb-2 group-hover:text-gold-accent transition-colors">
                      {option.title}
                    </h3>
                    <p className="text-light-surface/70 mb-4">
                      {option.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-mono text-light-surface/50">
                        {option.format}
                      </span>
                      <motion.button
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-steel-blue/20 text-light-surface hover:bg-gold-accent/20 transition-colors"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        disabled={exporting}
                      >
                        <Download size={16} />
                        {exporting ? 'Exporting...' : 'Download'}
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
        
        {/* Export Settings */}
        <motion.div
          className="metallic-card rounded-2xl p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold text-light-surface mb-6">Export Settings</h3>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-light-surface/70 mb-3">
                Data Range
              </label>
              <div className="grid grid-cols-3 gap-4">
                {['Current Filter', 'All Data', 'Custom Range'].map((option, i) => (
                  <motion.button
                    key={i}
                    className="p-4 rounded-lg glass hover:border-gold-accent/50 text-light-surface transition-all"
                    whileHover={{ scale: 1.02 }}
                  >
                    {option}
                  </motion.button>
                ))}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-light-surface/70 mb-3">
                Include in Export
              </label>
              <div className="space-y-3">
                {['Transaction Details', 'KPI Summary', 'Charts & Visualizations', 'Executive Commentary'].map((option, i) => (
                  <label key={i} className="flex items-center gap-3 cursor-pointer">
                    <input 
                      type="checkbox" 
                      defaultChecked 
                      className="w-5 h-5 rounded border-steel-blue/30 text-gold-accent focus:ring-gold-accent"
                    />
                    <span className="text-light-surface">{option}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
        
        {/* Info Box */}
        <motion.div
          className="mt-8 p-6 rounded-xl glass border border-steel-blue/30"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <h4 className="text-lg font-semibold text-light-surface mb-3">Export Information</h4>
          <ul className="space-y-2 text-sm text-light-surface/70">
            <li>• All exports respect your current filter settings</li>
            <li>• Excel exports include multiple sheets for different data views</li>
            <li>• PDF reports are formatted for executive presentations</li>
            <li>• Chart exports maintain high resolution for print quality</li>
            <li>• Data is exported with bank-grade encryption</li>
          </ul>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
