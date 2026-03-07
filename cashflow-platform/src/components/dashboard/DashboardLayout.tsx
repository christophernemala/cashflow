'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { 
  LayoutDashboard, 
  TrendingUp, 
  DollarSign, 
  Users, 
  CreditCard, 
  Wallet,
  BarChart3, 
  FileText,
  Upload,
  Download,
  Menu,
  X
} from 'lucide-react';
import { useStore } from '@/state/store';

const navigation = [
  { name: 'Overview', icon: LayoutDashboard, path: '/dashboard' },
  { name: 'Cash Flow', icon: TrendingUp, path: '/dashboard/cashflow' },
  { name: 'Working Capital', icon: DollarSign, path: '/dashboard/working-capital' },
  { name: 'Receivables', icon: Users, path: '/dashboard/receivables' },
  { name: 'Payables', icon: CreditCard, path: '/dashboard/payables' },
  { name: 'Treasury', icon: Wallet, path: '/dashboard/treasury' },
  { name: 'Forecast', icon: BarChart3, path: '/dashboard/forecast' },
  { name: 'Reports', icon: FileText, path: '/dashboard/reports' },
  { name: 'Import Center', icon: Upload, path: '/import' },
  { name: 'Export Center', icon: Download, path: '/dashboard/export' },
];

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { activeView, setActiveView } = useStore();
  
  return (
    <div className="min-h-screen bg-metallic-graphite flex">
      {/* Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.aside
            className="w-64 bg-deep-navy border-r border-steel-blue/20 flex flex-col"
            initial={{ x: -256 }}
            animate={{ x: 0 }}
            exit={{ x: -256 }}
            transition={{ duration: 0.3 }}
          >
            {/* Logo */}
            <div className="p-6 border-b border-steel-blue/20">
              <h2 className="text-xl font-bold gradient-text">Cash Flow Intelligence</h2>
              <p className="text-xs text-light-surface/60 mt-1">Core Metals Company</p>
            </div>
            
            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = activeView === item.name.toLowerCase();
                
                return (
                  <motion.button
                    key={item.name}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all ${
                      isActive 
                        ? 'bg-gold-accent/20 text-gold-accent border border-gold-accent/30' 
                        : 'text-light-surface/70 hover:bg-steel-blue/20 hover:text-light-surface'
                    }`}
                    whileHover={{ x: 4 }}
                    onClick={() => {
                      setActiveView(item.name.toLowerCase());
                      router.push(item.path);
                    }}
                  >
                    <Icon size={20} />
                    <span className="font-medium">{item.name}</span>
                  </motion.button>
                );
              })}
            </nav>
            
            {/* User Profile */}
            <div className="p-4 border-t border-steel-blue/20">
              <div className="flex items-center gap-3 p-3 rounded-lg glass">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-accent to-copper-orange flex items-center justify-center font-bold text-metallic-graphite">
                  CM
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-light-surface">CFO Admin</div>
                  <div className="text-xs text-light-surface/60">Finance Team</div>
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <header className="h-16 bg-deep-navy/50 backdrop-blur-lg border-b border-steel-blue/20 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <button
              className="p-2 rounded-lg hover:bg-steel-blue/20 transition-colors"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <X size={24} className="text-light-surface" /> : <Menu size={24} className="text-light-surface" />}
            </button>
            
            <div className="text-xl font-semibold text-light-surface">
              Dashboard
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button
              className="btn-secondary py-2 px-4 text-sm"
              onClick={() => router.push('/import')}
            >
              <Upload size={16} className="inline mr-2" />
              Import Data
            </button>
            
            <button className="p-2 rounded-lg glass">
              <svg className="w-6 h-6 text-light-surface" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>
          </div>
        </header>
        
        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
