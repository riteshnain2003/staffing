import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Users,Briefcase,Calendar,TrendingUp, LogOut,  Bell,  Search,  CheckCircle2,  Clock,  ArrowUpRight,  ShieldCheck,  Building2,  Mail,  User,  Layers,  Sparkles, ChevronRight, ExternalLink} from 'lucide-react';
import { ThemeButton } from './ThemeButton';

const data=[
  
                {
                  id: 'SH-8821',
                  facility: 'Memorial Care Hospital',
                  role: 'ICU Registered Nurse (Night Shift)',
                  candidate: 'Elena Vance, BSN',
                  time: '19:00 - 07:00 EST',
                  rate: '$82.00 / hr',
                  status: 'Confirmed',
                },
                {
                  id: 'SH-8822',
                  facility: 'Apex Logistics Hub A',
                  role: 'Forklift Operator / Material Handler',
                  candidate: 'Marcus Holloway',
                  time: '06:00 - 14:30 EST',
                  rate: '$28.50 / hr',
                  status: 'In Progress',
                },
                {
                  id: 'SH-8823',
                  facility: 'Summit Health Senior Living',
                  role: 'Certified Nursing Assistant (CNA)',
                  candidate: 'Aisha Al-Mansoor',
                  time: '14:00 - 22:00 EST',
                  rate: '$34.00 / hr',
                  status: 'Confirmed',
                },
                {
                  id: 'SH-8824',
                  facility: 'Precision Robotics Manufacturing',
                  role: 'CNC Machinist Level II',
                  candidate: 'Pending AI Match',
                  time: '08:00 - 16:30 EST',
                  rate: '$44.00 / hr',
                  status: 'Matching',
                },
              
]

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const storedAuth = localStorage.getItem('staffingos_auth');
    if (!storedAuth) {
      // If no authenticated user, redirect back to login
      navigate('/login', { replace: true });
      return;
    }

    try {
      const parsedUser = JSON.parse(storedAuth);
      setUser(parsedUser);
    } catch {
      setUser({ email: 'user@agency.com', role: 'Agency Admin' });
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('staffingos_auth');
    navigate('/login', { replace: true });
  };

  const displayName = user?.name || user?.email?.split('@')[0] || 'Agency Partner';
  const displayRole = user?.role || 'Agency Administrator';
  const displayAgency = user?.agency || 'StaffingOS Partner Agency';
  const displayEmail = user?.email || 'admin@staffingpartners.com';
  const displayProvider = user?.provider || 'StaffingOS Auth';

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#1a253e] text-slate-800 dark:text-slate-100 transition-colors duration-300 flex flex-col">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#253455]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-700/60 shadow-sm transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo & Agency Brand */}
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#253455] to-[#3a4f7e] dark:from-[#F6CF72] dark:to-[#e5b94c] flex items-center justify-center shadow-md">
                <Layers className="w-5 h-5 text-[#F6CF72] dark:text-[#253455]" />
              </div>
              <span className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">
                Staffing<span className="text-[#F6CF72]">OS</span>
              </span>
            </Link>

            <span className="hidden sm:inline-block h-5 w-px bg-slate-300 dark:bg-slate-700" />

            <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-slate-100 dark:bg-slate-800/80 rounded-full text-xs font-medium text-slate-600 dark:text-slate-300">
              <Building2 className="w-3.5 h-3.5 text-amber-500" />
              <span className="truncate max-w-[200px]">{displayAgency}</span>
            </div>
          </div>

          {/* Quick Search & Controls */}
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
              <input
                type="text"
                placeholder="Search candidates, shifts..."
                className="pl-9 pr-4 py-1.5 rounded-xl text-xs bg-slate-100 dark:bg-slate-800/70 border border-transparent focus:border-[#F6CF72] text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:outline-none transition-all w-52 focus:w-64"
              />
            </div>

            <ThemeButton />

            <button
              title="Notifications"
              className="p-2 rounded-xl text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors relative cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-500 rounded-full ring-2 ring-white dark:ring-[#253455]" />
            </button>

            {/* User Profile Pill */}
            <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-700">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-400 to-[#F6CF72] text-[#253455] font-bold text-xs flex items-center justify-center uppercase shadow-inner">
                {displayName.charAt(0)}
              </div>
              <div className="hidden lg:block text-left text-xs leading-tight">
                <p className="font-semibold text-slate-800 dark:text-slate-100 truncate max-w-[130px]">
                  {displayName}
                </p>
                <p className="text-[11px] text-slate-400 truncate max-w-[130px]">{displayRole}</p>
              </div>
            </div>

            {/* Logout Action */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/50 transition-colors border border-rose-200 dark:border-rose-900/60 cursor-pointer"
              title="Sign Out"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Dashboard Workspace */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Welcome Banner */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#253455] via-[#2d3f66] to-[#1f2c47] text-white p-6 sm:p-8 shadow-xl">
          <div className="absolute -right-12 -top-12 w-64 h-64 bg-[#F6CF72]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F6CF72]/20 border border-[#F6CF72]/30 text-[#F6CF72] text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Live Agency Portal • Connected via {displayProvider}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Welcome back, {displayName}!
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
                Your agency workspace for <span className="font-semibold text-white">{displayAgency}</span> is active. All dispatch pipelines, automated payroll reconciliations, and candidate pools are synced.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-slate-200 hover:text-white bg-white/10 hover:bg-white/15 backdrop-blur-sm transition-all border border-white/10"
              >
                <span>View Landing Page</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-[#253455] bg-[#F6CF72] hover:bg-[#e6be5e] transition-all shadow-md shadow-[#F6CF72]/20 cursor-pointer"
              >
                <span>+ Post New Shift</span>
              </button>
            </div>
          </div>
        </div>

        {/* User Account Verification Pill / Details Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-[#253455]/60 rounded-xl p-4 border border-slate-200 dark:border-slate-700/60 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Account Email</p>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">{displayEmail}</p>
            </div>
          </div>

          <div className="bg-white dark:bg-[#253455]/60 rounded-xl p-4 border border-slate-200 dark:border-slate-700/60 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Access Privilege</p>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">{displayRole}</p>
            </div>
          </div>

          <div className="bg-white dark:bg-[#253455]/60 rounded-xl p-4 border border-slate-200 dark:border-slate-700/60 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/50 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
              <Building2 className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Agency Tenant</p>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">{displayAgency}</p>
            </div>
          </div>
        </div>

        {/* Quick KPI Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Stat 1 */}
          <div className="bg-white dark:bg-[#253455]/60 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/60 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Active Shifts</span>
              <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Clock className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-slate-900 dark:text-white">128</span>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center">
                <ArrowUpRight className="w-3.5 h-3.5" /> +14.2%
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">96% fulfillment rate across facilities</p>
          </div>

          {/* Stat 2 */}
          <div className="bg-white dark:bg-[#253455]/60 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/60 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Candidate Pool</span>
              <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                <Users className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-slate-900 dark:text-white">1,492</span>
              <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 flex items-center">
                <ArrowUpRight className="w-3.5 h-3.5" /> +32 today
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">984 credentialed & dispatch-ready</p>
          </div>

          {/* Stat 3 */}
          <div className="bg-white dark:bg-[#253455]/60 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/60 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Placements</span>
              <div className="w-8 h-8 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                <Briefcase className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-slate-900 dark:text-white">842</span>
              <span className="text-xs font-semibold text-amber-600 dark:text-amber-400 flex items-center">
                <ArrowUpRight className="w-3.5 h-3.5" /> +8.1%
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">Direct hire & contract staffing</p>
          </div>

          {/* Stat 4 */}
          <div className="bg-white dark:bg-[#253455]/60 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/60 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Monthly Gross Billing</span>
              <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                <TrendingUp className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-slate-900 dark:text-white">$148.5K</span>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center">
                <ArrowUpRight className="w-3.5 h-3.5" /> +21.4%
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">Automated invoices verified</p>
          </div>
        </div>

        {/* Live Shifts and Candidate Pipeline Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Active Shift Dispatch Feed (2 cols) */}
          <div className="lg:col-span-2 bg-white dark:bg-[#253455]/60 rounded-2xl p-6 border border-slate-200 dark:border-slate-700/60 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Active Shift Dispatch Feed</h3>
                <p className="text-xs text-slate-400">Real-time candidate assignment and shift confirmations</p>
              </div>
              <span className="px-2.5 py-1 text-[11px] font-semibold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 rounded-full border border-emerald-200 dark:border-emerald-800 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Live Dispatch
              </span>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-700/50">
              {data.map((shift) => (
                <div key={shift.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-slate-400">{shift.id}</span>
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100">{shift.role}</span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {shift.facility} • Assigned: <span className="font-medium text-slate-700 dark:text-slate-300">{shift.candidate}</span>
                    </p>
                    <p className="text-[11px] text-slate-400">{shift.time}</p>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-1.5 shrink-0">
                    <span className="text-xs font-bold text-slate-900 dark:text-white">{shift.rate}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        shift.status === 'Confirmed'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : shift.status === 'In Progress'
                          ? 'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                      }`}
                    >
                      {shift.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Action & Agency Modules (1 col) */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-[#253455]/60 rounded-2xl p-6 border border-slate-200 dark:border-slate-700/60 shadow-sm">
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">Quick Dispatch Actions</h3>
              <p className="text-xs text-slate-400 mb-4">Common workflows for staffing administrators</p>
              
              <div className="space-y-2.5">
                {[
                  { title: 'Broadcast Open Shift', desc: 'Notify qualified available pool instantly' },
                  { title: 'Verify Candidate Credential', desc: 'Scan I-9, state licenses, background checks' },
                  { title: 'Approve Timecards & GPS', desc: '3 pending reviews for today' },
                  { title: 'Generate Client Billing Summary', desc: 'Weekly automated reconciliation' },
                ].map((action, i) => (
                  <button
                    key={i}
                    type="button"
                    className="w-full text-left p-3 rounded-xl border border-slate-100 dark:border-slate-700/50 hover:border-[#F6CF72]/50 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all flex items-center justify-between group cursor-pointer"
                  >
                    <div>
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-100 group-hover:text-amber-500 transition-colors">
                        {action.title}
                      </p>
                      <p className="text-[11px] text-slate-400">{action.desc}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                  </button>
                ))}
              </div>
            </div>

            {/* Platform Health Card */}
            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-5">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 mb-2">
                <CheckCircle2 className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wider">All Systems Operational</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                AI Match Engine, SMS Dispatch Gateway, and Payroll Sync are running smoothly with 99.98% uptime.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
