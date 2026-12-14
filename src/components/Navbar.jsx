import React, { useState } from 'react';
import {
  Home,
  BookOpen,
  Building2,
  Users,
  PhoneCall,
  GraduationCap,
  ShieldCheck,
  Menu,
  X,
  Award,
  Phone,
  Camera
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home, activeStyle: 'text-[#0B4EA2] bg-sky-50 border-sky-200' },
  { id: 'academics', label: 'Academics (N–12)', icon: BookOpen, activeStyle: 'text-[#2E7D32] bg-emerald-50 border-emerald-200' },
  { id: 'activities', label: 'Activities & Gallery', icon: Camera, activeStyle: 'text-[#0288D1] bg-cyan-50 border-cyan-200' },
  { id: 'campus', label: 'Campus & Labs', icon: Building2, activeStyle: 'text-[#0B2E59] bg-slate-100 border-slate-300' },
  { id: 'leadership', label: 'Leadership', icon: Users, activeStyle: 'text-[#1565C0] bg-blue-50 border-blue-200' },
  { id: 'contact', label: 'Admissions', icon: PhoneCall, activeStyle: 'text-[#2E7D32] bg-green-50 border-green-200' },
  {
    id: 'student',
    label: 'Student Portal',
    icon: GraduationCap,
    activeStyle: 'text-white bg-gradient-to-r from-[#0B4EA2] to-[#0B2E59] border-transparent shadow-sm'
  },
  {
    id: 'admin',
    label: 'Admin Panel',
    icon: ShieldCheck,
    activeStyle: 'text-white bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] border-transparent shadow-sm'
  }
];

export default function Navbar({ activeTab, setActiveTab, siteInfo }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (id) => {
    setActiveTab(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full max-w-full bg-white/95 backdrop-blur-md shadow-md border-b-4 border-[#0B4EA2] no-print">
      {/* Top Official GSEB & Helpline Strip */}
      <div className="bg-gradient-to-r from-[#082447] via-[#0B2E59] to-[#0B4EA2] text-white text-[11px] sm:text-xs xl:text-sm py-1.5 px-3 sm:px-5">
        <div className="max-w-[1580px] mx-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <div className="flex items-center gap-2 font-semibold min-w-0">
            <Award className="w-4 h-4 text-[#FBBF24] shrink-0" />
            <span className="leading-snug">
              {siteInfo?.medium || 'English Medium'} • {siteInfo?.grades || 'Nursery to 12th [ Science & Commerce ]'} • GSEB Affiliated
            </span>
          </div>
          <div className="hidden sm:flex flex-wrap items-center gap-3 font-semibold">
            <a href="tel:+918799239064" className="flex items-center gap-1.5 text-[#BAE6FD] hover:text-white transition-colors whitespace-nowrap">
              <Phone className="w-3.5 h-3.5 text-[#FBBF24] shrink-0" />
              <span>8799239064 / 7984864096</span>
            </a>
            <span className="bg-[#2E7D32] text-white px-2.5 py-0.5 rounded-full text-[11px] xl:text-xs font-bold shadow-sm whitespace-nowrap">
              Admissions Open 2026–27
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-[1580px] mx-auto px-3 xl:px-3 2xl:px-5 py-2 flex flex-wrap items-center justify-between gap-x-2 2xl:gap-x-3 gap-y-2">
        {/* Left Brand Identity */}
        <button
          onClick={() => handleSelect('home')}
          className="flex items-center gap-2.5 text-left group cursor-pointer min-w-0 flex-1 md:flex-initial"
        >
          <div className="w-10 h-10 sm:w-11 sm:h-11 2xl:w-12 2xl:h-12 rounded-2xl overflow-hidden border-2 border-[#0B4EA2]/25 shadow-sm bg-[#F4F9FE] p-1 shrink-0 group-hover:scale-105 transition-transform">
            <img
              src="./images/ris-emblem.png"
              alt="Raghuvir International School Emblem"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="min-w-0">
            <div className="font-display text-base sm:text-lg xl:text-[15.5px] 2xl:text-lg font-extrabold leading-tight tracking-tight">
              <span className="text-[#0B4EA2]">Raghuvir</span>{' '}
              <span className="text-[#2E7D32]">International School</span>
            </div>
            <div className="flex flex-wrap items-center gap-1 mt-0.5">
              <span className="text-[9.5px] 2xl:text-[10px] font-bold uppercase tracking-wider px-1.5 2xl:px-2 py-0.5 rounded-full bg-[#0B2E59] text-white whitespace-nowrap">
                Nursery – 12th
              </span>
              <span className="text-[9.5px] 2xl:text-[10px] font-bold uppercase tracking-wider px-1.5 2xl:px-2 py-0.5 rounded-full bg-[#2E7D32] text-white whitespace-nowrap">
                Science &amp; Commerce
              </span>
              <span className="hidden min-[1600px]:inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-100 text-[#0B4EA2] whitespace-nowrap">
                Smart Learning
              </span>
            </div>
          </div>
        </button>

        {/* Desktop & Zoom-Adaptive Nav Tabs (visible md+, single row on xl+, clean wrapped row on md-lg) */}
        <nav className="hidden md:flex flex-wrap items-center justify-start xl:justify-end gap-1 2xl:gap-1.5 w-full xl:w-auto pt-1.5 xl:pt-0 border-t xl:border-t-0 border-sky-100 min-w-0">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            const isSpecial = item.id === 'student' || item.id === 'admin';
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`flex items-center gap-1 2xl:gap-1.5 px-2.5 xl:px-2 2xl:px-3 py-1.5 2xl:py-2 rounded-xl text-xs xl:text-[11.5px] 2xl:text-[13px] font-bold transition-all cursor-pointer border whitespace-nowrap ${
                  isSpecial
                    ? `${item.activeStyle} ${isActive ? 'ring-2 ring-offset-1 ring-[#F59E0B]' : 'hover:opacity-95'}`
                    : isActive
                    ? `${item.activeStyle} shadow-sm`
                    : 'text-slate-700 border-transparent hover:bg-sky-50 hover:text-[#0B4EA2]'
                }`}
              >
                <Icon className="w-3.5 h-3.5 2xl:w-4 2xl:h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle (for narrow screens / very high 250%+ zoom) */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-xl bg-sky-50 text-[#0B2E59] border border-sky-200 cursor-pointer shrink-0"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-sky-100 px-3 py-3 grid grid-cols-1 sm:grid-cols-2 gap-2 shadow-lg">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold border cursor-pointer min-w-0 ${
                  isActive || item.id === 'student' || item.id === 'admin'
                    ? item.activeStyle
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
