/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  LayoutGrid, 
  BarChart3, 
  ShoppingCart, 
  Truck, 
  Settings, 
  Bell, 
  User, 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  Edit3, 
  Info, 
  ChevronRight,
  Package,
  Key,
  Globe,
  Download,
  Menu,
  X,
  Plus,
  Palette,
  AlertTriangle,
  Monitor,
  Rocket,
  FileDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Shared Components ---

const GlassCard = ({ children, className = "", borderAccent = "", ...props }: { children: React.ReactNode, className?: string, borderAccent?: string, [key: string]: any }) => (
  <div className={`glass-card rounded-2xl overflow-hidden relative ${className}`} {...props}>
    {borderAccent && (
      <div className={`absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r ${borderAccent}`} />
    )}
    {children}
  </div>
);

const Badge = ({ children, variant = "primary" }: { children: React.ReactNode, variant?: "primary" | "secondary" | "error" | "neutral" }) => {
  const styles = {
    primary: "bg-primary/10 border-primary/20 text-primary-bright",
    secondary: "bg-secondary/10 border-secondary/20 text-secondary",
    error: "bg-error/10 border-error/20 text-error",
    neutral: "bg-white/5 border-white/10 text-slate-400",
  };
  return (
    <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider ${styles[variant]}`}>
      {children}
    </span>
  );
};

// --- Navigation Components ---

const Sidebar = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (t: string) => void }) => {
  const navItems = [
    { id: 'dashboard', label: 'Executive Overview', icon: LayoutGrid },
    { id: 'intelligence', label: 'Market Intelligence', icon: BarChart3 },
    { id: 'orders', label: 'Order Management', icon: ShoppingCart },
    { id: 'logistics', label: 'Logistics Tracking', icon: Truck },
    { id: 'settings', label: 'Platform Settings', icon: Settings },
  ];

  return (
    <aside className="hidden md:flex flex-col fixed left-0 top-0 h-full w-72 bg-surface border-r border-white/5 z-40">
      <div className="p-8 mb-4">
        <h1 className="text-primary font-black text-2xl tracking-tighter uppercase font-mono">NokiMetrics</h1>
      </div>

      <nav className="flex-grow">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-8 py-4 transition-all relative text-left ${
                isActive 
                  ? 'text-white bg-primary/10 border-l-4 border-primary' 
                  : 'text-slate-500 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              <Icon size={20} className={isActive ? 'text-primary' : ''} />
              <span className="text-sm font-medium tracking-tight font-sans">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-6 mt-auto">
        <div className="flex items-center gap-3 p-4 glass-panel rounded-xl">
          <div className="w-10 h-10 rounded-lg overflow-hidden border border-white/10 bg-surface-card flex items-center justify-center">
             <User className="text-primary" size={20} />
          </div>
          <div>
            <p className="text-sm font-bold text-white underline decoration-primary decoration-2 underline-offset-4">Elite Operator</p>
            <p className="text-[10px] text-secondary font-bold uppercase tracking-widest">Pro Plan</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

const BottomNav = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (t: string) => void }) => {
  const navItems = [
    { id: 'dashboard', label: 'Home', icon: LayoutGrid },
    { id: 'intelligence', label: 'Insights', icon: BarChart3 },
    { id: 'orders', label: 'Orders', icon: ShoppingCart },
    { id: 'logistics', label: 'Flow', icon: Truck },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <nav className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] z-50 glass-panel rounded-2xl flex justify-around items-center px-4 py-3 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center justify-center transition-all ${
              isActive ? 'text-primary scale-110' : 'text-slate-500'
            }`}
          >
            <Icon size={20} />
            <span className="text-[8px] uppercase tracking-widest font-bold mt-1">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

// --- Screen Components ---

const OnboardingScreen = ({ onFinish }: { onFinish: () => void }) => (
  <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden bg-background">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(39,85,230,0.08),transparent_50%)]" />
    
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-lg flex flex-col items-center space-y-12 relative z-10"
    >
      <div className="text-center space-y-4">
        <div className="w-20 h-20 bg-surface-card rounded-2xl border border-white/10 flex items-center justify-center mx-auto shadow-2xl">
          <Monitor size={40} className="text-primary-bright" />
        </div>
        <h1 className="text-5xl font-black uppercase tracking-tighter blue-green-gradient-text font-mono">NokiMetrics</h1>
        <p className="text-xs font-bold text-outline uppercase tracking-[0.2em] font-mono">Configure your terminal</p>
      </div>

      <GlassCard className="w-full p-8 space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-primary uppercase tracking-widest font-mono">Brand Identity</label>
            <div className="relative group">
              <input 
                type="text" 
                placeholder="Enter Brand Name"
                className="w-full bg-background border border-outline-variant rounded-xl py-4 px-4 transition-all focus:ring-2 focus:ring-primary outline-none text-white"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-primary uppercase tracking-widest font-mono">Reporting Currency</label>
            <select className="w-full bg-background border border-outline-variant rounded-xl py-4 px-4 transition-all focus:ring-2 focus:ring-primary outline-none accent-primary text-white">
              <option>USD — United States Dollar</option>
              <option>EUR — Euro</option>
            </select>
          </div>
        </div>

        <button 
          onClick={onFinish}
          className="w-full bg-primary text-white py-5 rounded-xl font-bold flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_0_20px_rgba(39,85,230,0.3)]"
        >
          <span>Get Started</span>
          <ArrowRight size={20} />
        </button>

        <div className="text-center">
          <p className="text-[10px] text-outline/60 flex items-center justify-center gap-2 font-mono">
            <ShieldCheck size={12} />
            AES-256 BANK-LEVEL ENCRYPTION
          </p>
        </div>
      </GlassCard>

      <p className="text-[10px] text-outline/40 font-mono">v2.4.1 — SYSTEM_READY</p>
    </motion.div>
  </div>
);

const DashboardScreen = () => (
  <div className="pb-32 md:pb-12 h-screen-content overflow-y-auto pr-2">
    <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
      <div>
        <h2 className="text-4xl font-black text-white mb-2 leading-none">Dashboard Overview</h2>
        <p className="text-slate-400">Real-time performance monitoring across all channels.</p>
      </div>
      <div className="flex gap-3">
        <button className="bg-surface-card text-white px-5 py-2.5 rounded-xl border border-white/10 flex items-center gap-2 text-sm font-semibold hover:bg-white/5 transition-colors">
          <LayoutGrid size={16} />
          Last 30 Days
        </button>
        <button className="bg-primary text-white px-5 py-2.5 rounded-xl flex items-center gap-2 text-sm font-bold shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
          <Download size={16} />
          Export Report
        </button>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
      {[
        { label: 'Net Profit', value: '$124,592', change: '+14.2%', icon: Wallet, color: 'from-primary to-primary-bright' },
        { label: 'Delivery Rate', value: '98.4%', change: '+0.8%', icon: Truck, color: 'from-secondary to-secondary-dim' },
        { label: 'CPA', value: '$18.20', change: '-4.1%', icon: Zap, color: 'from-error to-red-400', isBad: true },
        { label: 'Revenue', value: '$842.1k', change: '+22.5%', icon: TrendingUp, color: 'from-primary to-secondary' },
      ].map((stat, i) => (
        <GlassCard key={i} borderAccent={stat.color} className="p-6">
          <div className="flex justify-between items-start mb-6">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono">{stat.label}</span>
            <stat.icon size={18} className="text-slate-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-black text-white font-mono">{stat.value}</h3>
            <span className={`text-[10px] font-bold ${stat.isBad ? 'text-error' : 'text-secondary'}`}>
              {stat.change}
            </span>
          </div>
          <p className="text-[10px] text-slate-500 mt-2 font-mono uppercase">vs. previous period</p>
        </GlassCard>
      ))}
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full pb-10">
      <GlassCard className="lg:col-span-2 p-8 flex flex-col min-h-[450px]">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-xl font-black text-white font-sans flex items-center gap-2">
            Performance Velocity
            <Info size={16} className="text-slate-500" />
          </h3>
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-[10px] font-bold text-slate-400 font-mono">REVENUE</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-secondary" />
              <span className="text-[10px] font-bold text-slate-400 font-mono">PROFIT</span>
            </div>
          </div>
        </div>
        <div className="flex-grow bg-surface border border-white/5 rounded-2xl relative overflow-hidden group">
          <img 
            src="https://images.unsplash.com/photo-1551288049-bbda486bdc6a?auto=format&fit=crop&q=80&w=1000" 
            alt="Chart" 
            className="w-full h-full object-cover opacity-20 filter grayscale blur-[1px] group-hover:scale-110 transition-transform duration-1000"
          />
          <div className="absolute inset-x-8 bottom-8 flex justify-between">
            {['WK01', 'WK02', 'WK03', 'WK04'].map(wk => (
              <span key={wk} className="text-[10px] text-slate-500 font-mono font-bold">{wk}</span>
            ))}
          </div>
        </div>
      </GlassCard>

      <GlassCard className="p-8 border-l-4 border-l-secondary relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-secondary/5 blur-3xl" />
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center">
            <Zap className="text-secondary" size={24} />
          </div>
          <h3 className="text-xl font-black text-white">AI Insights</h3>
          <div className="ml-auto">
             <Badge variant="secondary">Good Status</Badge>
          </div>
        </div>
        <div className="space-y-8">
          <div className="space-y-4">
            <p className="text-slate-300 text-sm leading-relaxed font-body-lg">
              Based on current trajectory, we recommend scaling your <span className="text-secondary font-bold">Facebook Retargeting</span> budget by 15%.
            </p>
            <button className="w-full bg-white/5 border border-white/10 p-3 rounded-xl flex items-center gap-3 group hover:bg-white/10 transition-all text-left">
              <Zap size={14} className="text-secondary" />
              <span className="text-xs font-bold text-white">Optimize Ad Spend Now</span>
              <ArrowRight size={14} className="ml-auto text-slate-500 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="pt-8 border-t border-white/5">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle size={14} className="text-error" />
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono">Anomaly Detected</span>
            </div>
            <div className="p-4 rounded-xl bg-error/5 border border-error/20">
              <p className="text-xs font-bold text-white mb-1 font-mono">Shipping Delay (LAX)</p>
              <p className="text-[10px] text-slate-400 font-sans">42 orders delayed by customs at Los Angeles. Estimated resolution: 24h.</p>
            </div>
          </div>
        </div>
        <button className="w-full mt-8 py-3 rounded-xl border border-white/10 text-xs font-bold text-white hover:bg-white/5 transition-all outline-none">
          View Full Analysis
        </button>
      </GlassCard>
    </div>
  </div>
);

const IntelligenceScreen = () => (
  <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
    <div className="mb-12">
      <h2 className="text-4xl font-black text-white mb-2 leading-none uppercase font-mono">Campaign Intelligence</h2>
      <p className="text-slate-400">Real-time performance metrics and cost distribution analysis for active global nodes.</p>
    </div>

    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { label: 'Ad Spend', val: '$142,840', diff: '+12.4%' },
            { label: 'Conv. Rate', val: '4.28%', diff: '+0.8%' },
            { label: 'Cost Per Acq', val: '$28.12', diff: '-2.1%', sub: 'error' },
            { label: 'Total Reach', val: '1.2M', diff: '+18.5%' },
          ].map((m, i) => (
            <GlassCard key={i} className="p-6">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 font-mono">{m.label}</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-white font-mono">{m.val}</span>
                <span className={`text-[10px] font-bold ${m.sub === 'error' ? 'text-error' : 'text-secondary'}`}>{m.diff}</span>
              </div>
            </GlassCard>
          ))}
        </div>
        
        <GlassCard className="flex-grow p-8 min-h-[400px]">
           <div className="flex justify-between items-center mb-12">
            <h3 className="text-xl font-black text-white font-sans">Performance Velocity</h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-[10px] font-bold text-slate-500 font-mono">IMPRESSIONS</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-secondary" />
                <span className="text-[10px] font-bold text-slate-500 font-mono">CONVERSIONS</span>
              </div>
            </div>
           </div>
           <div className="relative h-64 w-full flex items-end">
              <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
                <path d="M0,40 L0,30 Q10,10 20,25 T40,15 T60,35 T80,5 T100,20 L100,40 Z" fill="rgba(39,85,230,0.1)" />
                <path d="M0,30 Q10,10 20,25 T40,15 T60,35 T80,5 T100,20" fill="none" strokeWidth="0.5" stroke="#2755E6" />
                <path d="M0,35 Q10,25 20,30 T40,10 T60,20 T80,25 T100,15" fill="none" strokeWidth="0.5" stroke="#40efb7" strokeDasharray="1,1" />
              </svg>
           </div>
           <div className="flex justify-between mt-8 border-t border-white/5 pt-4">
              {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map(day => (
                <span key={day} className="text-[10px] text-slate-500 font-mono font-bold tracking-widest">{day}</span>
              ))}
           </div>
        </GlassCard>
      </div>

      <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
        <GlassCard className="p-8 flex flex-col items-center">
          <h3 className="text-xl font-black text-white mb-12 w-full font-sans">Cost Breakdown</h3>
          <div className="relative w-48 h-48 mb-8">
            <svg viewBox="0 0 100 100" className="transform -rotate-90">
              <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="12" />
              <circle cx="50" cy="50" r="40" fill="none" stroke="#2755E6" strokeWidth="12" strokeDasharray="160 251" />
              <circle cx="50" cy="50" r="40" fill="none" stroke="#40efb7" strokeWidth="12" strokeDasharray="60 251" strokeDashoffset="-160" />
              <circle cx="50" cy="50" r="40" fill="none" stroke="#b7c4ff" strokeWidth="12" strokeDasharray="31 251" strokeDashoffset="-220" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-black text-white font-mono">$142k</span>
              <span className="text-[10px] font-bold text-slate-500 font-mono">TOTAL</span>
            </div>
          </div>
          <div className="w-full space-y-4">
            {[
              { label: 'Social Ads', pct: '64%', color: 'bg-primary' },
              { label: 'Search Engine', pct: '24%', color: 'bg-secondary' },
              { label: 'Influencer', pct: '12%', color: 'bg-primary-bright' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded ${item.color}`} />
                  <span className="text-sm font-medium text-slate-300 font-sans">{item.label}</span>
                </div>
                <span className="text-sm font-mono text-white font-bold">{item.pct}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-8 flex-grow">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-black text-white font-sans">Regional Engagement</h3>
            <button className="text-[10px] font-bold text-primary tracking-widest uppercase hover:underline font-mono">View Map</button>
          </div>
          <div className="space-y-8">
            {[
              { label: 'North America', count: '428,000', change: '+5.2%', p: 82 },
              { label: 'European Union', count: '312,500', change: '+2.1%', p: 68 },
              { label: 'Asia Pacific', count: '245,100', change: '-1.4%', p: 52, isBad: true },
            ].map((reg, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-white font-sans">{reg.label}</span>
                  <span className="text-[10px] font-mono text-slate-500">
                    {reg.count} / <span className={reg.isBad ? 'text-error' : 'text-secondary'}>{reg.change}</span>
                  </span>
                </div>
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: `${reg.p}%` }} />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  </div>
);

const OrdersScreen = () => (
  <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 pb-32">
    <div className="mb-12">
      <h2 className="text-4xl font-black text-white mb-2 leading-none uppercase font-mono tracking-tighter">New Metrics Entry</h2>
      <p className="text-slate-400">Configure project parameters for real-time margin analysis.</p>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
       <div className="lg:col-span-2 space-y-8">
          <GlassCard className="p-8">
            <div className="flex items-center gap-3 mb-8">
                <Package className="text-primary" size={20} />
                <h3 className="text-sm font-bold text-white uppercase tracking-widest font-mono">Product Configuration</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono">Product SKU</label>
                <input className="w-full bg-surface border border-outline-variant rounded-xl p-4 text-white focus:ring-2 focus:ring-primary outline-none" placeholder="e.g. NOKI-X1-2024" />
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono">Base Unit Cost</label>
                <div className="relative">
                   <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">$</span>
                   <input className="w-full bg-surface border border-outline-variant rounded-xl py-4 pl-8 pr-4 text-white focus:ring-2 focus:ring-primary outline-none" placeholder="0.00" />
                </div>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-8">
            <div className="flex items-center gap-3 mb-8">
                <Truck className="text-secondary" size={20} />
                <h3 className="text-sm font-bold text-white uppercase tracking-widest font-mono">Logistics & Handling</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono">Freight Method</label>
                <select className="w-full bg-surface border border-outline-variant rounded-xl p-4 text-white focus:ring-2 focus:ring-primary outline-none appearance-none">
                  <option>Air Freight - Priority</option>
                  <option>Sea Freight - Standard</option>
                </select>
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono">Warehousing (Daily)</label>
                <div className="relative">
                   <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-mono">$</span>
                   <input className="w-full bg-surface border border-outline-variant rounded-xl py-4 pl-8 pr-4 text-white focus:ring-2 focus:ring-primary outline-none" placeholder="0.45" />
                </div>
              </div>
            </div>
          </GlassCard>

          <div className="flex gap-4">
            <button className="flex-1 bg-primary text-white font-black py-5 rounded-2xl shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all outline-none">
              Generate Market Analysis
            </button>
            <button className="px-10 py-5 border border-white/10 rounded-2xl font-bold text-white hover:bg-white/5 transition-all outline-none">
              Save Draft
            </button>
          </div>
       </div>

       <div className="space-y-8">
          <GlassCard className="p-8 border-primary/20 shadow-2xl shadow-primary/5">
            <div className="flex justify-between items-center mb-8">
              <span className="text-[10px] font-bold text-primary tracking-[0.2em] uppercase font-mono">Live Preview</span>
              <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            </div>
            <div className="space-y-8">
              <div>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1 font-mono">Projected Net Margin</p>
                <div className="flex items-baseline gap-2">
                   <span className="text-4xl font-black text-white font-mono">$24,812</span>
                   <span className="text-secondary font-bold font-mono text-sm">+12.4%</span>
                </div>
              </div>
              <div className="pt-8 border-t border-white/5 space-y-4">
                 <div className="flex justify-between">
                   <span className="text-sm text-slate-400 font-sans">CAC Target</span>
                   <span className="text-sm font-bold text-white font-mono">$42.50</span>
                 </div>
                 <div className="flex justify-between">
                   <span className="text-sm text-slate-400 font-sans">ROAS Break-even</span>
                   <span className="text-sm font-bold text-white font-mono">2.4x</span>
                 </div>
              </div>
              <div className="h-24 bg-surface rounded-xl overflow-hidden relative border border-white/5">
                 <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent" />
                 <svg className="absolute bottom-0 w-full h-16" viewBox="0 0 100 40" preserveAspectRatio="none">
                   <path d="M0,40 Q25,10 50,30 T100,5" fill="none" stroke="#2755E6" strokeWidth="1" />
                 </svg>
              </div>
              <div className="p-4 bg-secondary/10 border border-secondary/20 rounded-xl flex items-start gap-3">
                 <Zap size={14} className="text-secondary shrink-0 mt-0.5" />
                 <p className="text-[10px] leading-relaxed text-secondary font-medium font-sans">
                   Optimized logic detected: priority air freight reduces inventory holding costs by 18% based on your volume.
                 </p>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6 relative overflow-hidden group">
            <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=600" className="absolute inset-0 w-full h-full object-cover opacity-10 group-hover:scale-110 transition-transform duration-1000" alt="bg" />
            <div className="relative z-10">
              <h4 className="text-white font-black mb-2 font-sans">Market Volatility Alert</h4>
              <p className="text-[10px] text-slate-400 leading-relaxed uppercase tracking-wider font-bold font-mono">Fuel surcharges are trending upwards. We recommend locking in rates for Q4.</p>
            </div>
          </GlassCard>
       </div>
    </div>
  </div>
);

const SettingsScreen = () => (
  <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 pb-32">
    <div className="mb-12">
      <h2 className="text-4xl font-black text-white mb-2 leading-none uppercase font-mono tracking-tighter">Platform Settings</h2>
      <p className="text-slate-400">Manage your workspace security and visualization parameters.</p>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-12 glass-panel p-8 rounded-2xl flex flex-col md:flex-row items-center gap-12 relative overflow-hidden mb-8">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[120px]" />
        <div className="relative">
          <div className="w-40 h-40 rounded-3xl overflow-hidden border-2 border-primary ring-8 ring-primary/10 shadow-[0_0_50px_rgba(39,85,230,0.3)]">
             <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" alt="Avatar" />
          </div>
          <button className="absolute -bottom-3 -right-3 bg-primary p-3 rounded-2xl shadow-xl hover:scale-110 transition-transform outline-none">
             <Edit3 size={18} className="text-white" />
          </button>
        </div>
        <div className="flex-grow text-center md:text-left space-y-6">
          <div className="space-y-4">
            <div className="flex flex-col md:flex-row items-center gap-4 justify-center md:justify-start">
              <h3 className="text-3xl font-black text-white leading-none font-sans">Alex Rivera</h3>
              <Badge variant="secondary">Pro Plan Member</Badge>
            </div>
            <p className="text-slate-400 font-medium max-w-xl mx-auto md:mx-0 font-sans">Senior Operations Manager at Global Logistics Group. Monitoring 14 active flows.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { l: 'Activity Rank', v: 'Top 2%' },
              { l: 'Data Points', v: '14.2M' },
              { l: 'Next Sync', v: '14:00' },
              { l: 'Efficiency', v: '89%' },
            ].map((k, i) => (
              <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/5 text-center">
                <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono mb-1">{k.l}</span>
                <span className="text-xl font-black text-white font-mono">{k.v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="lg:col-span-7 glass-panel p-8 rounded-2xl space-y-12">
        <div className="flex items-center gap-3">
          <Bell className="text-primary" size={20} />
          <h3 className="text-xl font-black text-white uppercase tracking-tighter font-sans">Precision Notifications</h3>
        </div>
        <div className="space-y-6">
          {[
            { t: 'Critical Anomaly Alerts', d: 'Instant push for deviations above 15% threshold.', def: true },
            { t: 'Market Volatility Reports', d: 'Daily summary of competitor price fluctuations.', def: false },
            { t: 'Logistic Delay Pings', d: 'Real-time status updates on carrier performance.', def: true },
          ].map((n, i) => (
            <div key={i} className="flex items-center justify-between p-6 rounded-2xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-all group">
               <div className="space-y-1">
                 <p className="text-white font-bold font-sans">{n.t}</p>
                 <p className="text-sm text-slate-500 font-sans">{n.d}</p>
               </div>
               <div className={`w-12 h-6 rounded-full relative transition-colors cursor-pointer ${n.def ? 'bg-primary' : 'bg-slate-700'}`}>
                  <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${n.def ? 'right-1' : 'left-1'}`} />
               </div>
            </div>
          ))}
        </div>
      </div>

      <div className="lg:col-span-5 flex flex-col gap-8">
        <GlassCard className="p-8 flex-grow">
          <div className="flex items-center gap-3 mb-10">
            <Palette className="text-secondary" size={20} />
            <h3 className="text-xl font-black text-white uppercase tracking-tighter font-sans">Visual Interface</h3>
          </div>
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono">Primary Accent</span>
              <div className="flex gap-4">
                {['bg-primary', 'bg-secondary', 'bg-orange-500', 'bg-purple-500'].map(c => (
                  <div key={c} className={`w-10 h-10 rounded-2xl cursor-pointer hover:scale-110 transition-transform ${c} ${c === 'bg-primary' ? 'ring-4 ring-primary-20 scale-110' : ''}`} />
                ))}
                <div className="w-10 h-10 rounded-2xl border border-white/10 flex items-center justify-center cursor-pointer hover:bg-white/5">
                  <Plus size={16} />
                </div>
              </div>
            </div>
            <div className="pt-8 border-t border-white/5 space-y-4">
               <div className="flex justify-between items-baseline mb-2">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono">Data Density</span>
                  <span className="text-xs font-black text-primary font-mono uppercase">Standard</span>
               </div>
               <div className="relative h-1 bg-slate-700 rounded-full">
                  <div className="absolute left-1/2 -top-1.5 w-4 h-4 bg-primary border-4 border-white rounded-full cursor-pointer" />
               </div>
               <div className="flex justify-between">
                  <span className="text-[8px] font-bold text-slate-600 uppercase tracking-widest font-mono">Comfort</span>
                  <span className="text-[8px] font-bold text-slate-600 uppercase tracking-widest font-mono">Compact</span>
               </div>
            </div>
          </div>
        </GlassCard>

        <div className="bg-primary/10 border border-primary/20 p-8 rounded-3xl relative overflow-hidden group">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 blur-[100px]" />
          <div className="flex items-start gap-6 relative z-10">
            <div className="bg-primary p-3 rounded-2xl shadow-xl">
               <Zap className="text-white" size={24} />
            </div>
            <div className="space-y-1">
              <h4 className="text-white font-black text-lg font-sans">Upgrade to Enterprise</h4>
              <p className="text-sm text-slate-400 pb-4 font-sans">Unlock team management and priority API access.</p>
              <button className="bg-white text-black font-black text-xs px-6 py-3 rounded-xl hover:bg-slate-200 transition-colors uppercase tracking-widest font-mono outline-none">Learn More</button>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-12 grid md:grid-cols-3 gap-8 pb-10">
        {[
          { i: Key, t: 'Security Audit', d: 'Manage 2FA and active sessions.', c: 'bg-red-500/10 text-red-500' },
          { i: Globe, t: 'API Integrations', d: 'Connect Shopify, Amazon, and ERP.', c: 'bg-blue-500/10 text-blue-500' },
          { i: FileDown, t: 'Export Data', d: 'Download system logs and reports.', c: 'bg-emerald-500/10 text-emerald-500' },
        ].map((item, i) => (
          <GlassCard key={i} className="p-8 hover:scale-[1.02] transition-transform cursor-pointer group">
            <div className="flex items-start gap-6">
              <div className={`p-4 rounded-2xl shrink-0 group-hover:scale-110 transition-transform ${item.c}`}>
                <item.i size={24} />
              </div>
              <div className="space-y-1 text-left">
                 <span className="block text-white font-black text-lg font-sans">{item.t}</span>
                 <p className="text-sm text-slate-500 leading-relaxed font-sans">{item.d}</p>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  </div>
);

// --- Main App Component ---

export default function App() {
  const [activeTab, setActiveTab] = useState('onboarding');
  const [isOnboarded, setIsOnboarded] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardScreen />;
      case 'intelligence': return <IntelligenceScreen />;
      case 'orders': return <OrdersScreen />;
      case 'settings': return <SettingsScreen />;
      default: return <DashboardScreen />;
    }
  };

  if (!isOnboarded) {
    return <OnboardingScreen onFinish={() => {
      setIsOnboarded(true);
      setActiveTab('dashboard');
    }} />;
  }

  return (
    <div className="min-h-screen bg-background relative selection:bg-primary selection:text-white">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* Top Header */}
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-6 h-16 md:pl-80 bg-surface/80 backdrop-blur-xl border-b border-white/10 shadow-2xl">
        <div className="flex items-center gap-4">
          <div className="md:hidden cursor-pointer">
            <Menu size={24} className="text-slate-400" />
          </div>
          <span className="text-xl font-black tracking-tighter text-white uppercase md:hidden font-mono translate-y-[1px]">NokiMetrics</span>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 rounded-full hover:bg-white/5 transition-colors outline-none">
            <Bell size={20} className="text-slate-400" />
          </button>
          <div className="w-8 h-8 rounded-lg overflow-hidden border border-white/20 bg-surface-card flex items-center justify-center">
              <User size={16} className="text-primary" />
          </div>
        </div>
      </header>

      <main className="pt-24 min-h-screen md:pl-80 px-6 max-w-[1440px] mx-auto overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* Decorative Background Glows */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[10%] right-[10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[140px]" />
        <div className="absolute bottom-[10%] left-[10%] w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[120px]" />
      </div>
    </div>
  );
}
