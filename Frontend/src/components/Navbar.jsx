import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {ThemeButton} from "../components/ThemeButton"

const platformItems = [
  { name: "Worker Mobile App", href: "/#modules", desc: "Shift claiming & management from mobile" },
  { name: "Client Portal", href: "/#modules", desc: "Real-time visibility, self-serve clients" },
  { name: "Recruiter Console", href: "/#modules", desc: "Full ATS plus scheduling and compliance" },
  { name: "Job Distribution", href: "/#modules", desc: "Your talent network, job portal, and 75+ job boards" },
  { name: "Digital Onboarding", href: "/#modules", desc: "Application to first shift, no paperwork" },
  { name: "Credentialing & Compliance", href: "/#modules", desc: "Zero non-compliant placements, automated" },
  { name: "Omnichannel Messaging", href: "/#modules", desc: "Unified inbox with AI automation" },
  { name: "Payroll & Pay Delivery", href: "/#modules", desc: "Automated payroll, daily or weekly pay cycles" },
  { name: "Billing & Accounts Receivable", href: "/#modules", desc: "Invoicing, collections, and AR automation" }
];

const industryItems = [
  { name: "Light Industrial", href: "/#", desc: "High-volume shift staffing at scale" },
  { name: "Dental Staffing", href: "/#", desc: "Per diem and temp dental professionals" },
  { name: "Nursing & Healthcare", href: "/#", desc: "Per diem, allied health, and credentialing" },
  { name: "Hospitality", href: "/#", desc: "Event and venue staffing operations" }
];

export default function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [authData, setAuthData] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('staffingos_auth') || 'null');
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const handleStorageChange = () => {
      try {
        setAuthData(JSON.parse(localStorage.getItem('staffingos_auth') || 'null'));
      } catch {
        setAuthData(null);
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      setScrolled(scrollTop > 10);

      // Calculate scroll percentage (0 to 100)
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(Math.min(100, Math.max(0, progress)));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-sky-950 via-sky-700 to-white border-b  border-white/10  transition-shadow duration-300 ${scrolled ? 'shadow-xl shadow-black/20' : ''}`}>
      {/* Yellow Scroll Lighting Effect (Left to Right) */}
      <div className="absolute top-0 left-0 w-full h-[2.5px] bg-black/20 pointer-events-none overflow-visible">
        <div
          style={{ width: `${scrollProgress}%` }}
          className="h-full bg-gradient-to-r from-yellow-500/10 via-yellow-400 to-yellow-500 shadow-[0_0_12px_#fde047,0_0_24px_#eab308,0_0_36px_rgba(234,179,8,0.5)] transition-[width] duration-75 ease-out"
        >
          {/* Glowing Light Beam Flare / Head */}   
          
        </div>
      </div>

      
      
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center shrink-0">
          <img
            src="/logo-white.png"
            alt="StaffingOS"
            className="h-8 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {/* Platform Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown('platform')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              className={`flex items-center gap-1.5 text-white hover:text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-white/10 transition-colors ${activeDropdown === 'platform' ? 'text-white bg-white/10' : ''}`}
            >
              Platform
              <svg
                className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === 'platform' ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>

            {activeDropdown === 'platform' && (
              <div className="absolute top-full left-0  w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 p-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="text-xs font-bold text-gray-400 uppercase tracking-wider px-3 py-1.5 mb-1">
                  Platform Modules
                </div>
                <div className="grid grid-cols-1 gap-1">
                  {platformItems.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="group flex flex-col px-3 py-2 rounded-xl hover:bg-slate-50 transition-colors"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <span className="text-sm font-semibold text-navy-800 group-hover:text-[#253455]">
                        {item.name}
                      </span>
                      <span className="text-xs text-gray-500">
                        {item.desc}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Industries Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown('industries')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              className={`flex items-center gap-1.5 text-white hover:text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-white/10 transition-colors ${activeDropdown === 'industries' ? 'text-white bg-white/10' : ''}`}
            >
              Industries
              <svg
                className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === 'industries' ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>

            {activeDropdown === 'industries' && (
              <div className="absolute  left-0 top-full  w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 p-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="text-xs font-bold text-gray-400 uppercase tracking-wider px-3 py-1.5 mb-1">
                  Target Industries
                </div>
                <div className="flex flex-col gap-1">
                  {industryItems.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="group flex flex-col px-3 py-2 rounded-xl hover:bg-slate-50 transition-colors"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <span className="text-sm font-semibold text-navy-800 group-hover:text-[#253455]">
                        {item.name}
                      </span>
                      <span className="text-xs text-gray-500">
                        {item.desc}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            href="/#equity"
            className="text-white hover:text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-white/8 transition-colors"
          >
            Platform Equity
          </a>

          <a
            href="/#integrations"
            className="text-white hover:text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-white/8 transition-colors"
          >
            Integrations
          </a>
        </nav>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <ThemeButton />
          <div className="w-px h-5 bg-white/30" />
          {authData ? (
            <Link
              to="/dashboard"
              className="bg-[#F6CF72] text-[#253455] font-bold text-sm px-4 py-2 rounded-lg hover:bg-[#e8b845] transition-all shadow-sm"
            >
              Dashboard
            </Link>
          ) : (
            <Link
              to="/login"
              className="text-white hover:text-yellow-100 text-sm font-medium px-4 py-2 rounded-lg border border-white hover:border-white/40 transition-colors"
            >
              Sign In
            </Link>
          )}
          <a
            href="/#book"
            className="bg-white/10 hover:bg-white/20 text-white font-semibold text-sm px-5 py-2.5 rounded-lg border border-white/20 transition-all duration-200 shadow-sm"
          >
            Book a Call
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          className="lg:hidden text-white p-2 rounded-lg hover:bg-white/10"
        >
          {mobileMenuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#1f2b45] border-t border-white/10 px-6 py-5 max-h-[80vh] overflow-y-auto space-y-4">
          <div>
            <button
              onClick={() => setMobileSubmenu(mobileSubmenu === 'platform' ? null : 'platform')}
              className="w-full flex items-center justify-between text-white font-medium py-2"
            >
              <span>Platform</span>
              <svg
                className={`w-4 h-4 transition-transform ${mobileSubmenu === 'platform' ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            {mobileSubmenu === 'platform' && (
              <div className="pl-4 py-2 space-y-2 border-l border-white/10 mt-1">
                {platformItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-white/80 hover:text-white text-sm py-1"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div>
            <button
              onClick={() => setMobileSubmenu(mobileSubmenu === 'industries' ? null : 'industries')}
              className="w-full flex items-center justify-between text-white font-medium py-2"
            >
              <span>Industries</span>
              <svg
                className={`w-4 h-4 transition-transform ${mobileSubmenu === 'industries' ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            {mobileSubmenu === 'industries' && (
              <div className="pl-4 py-2 space-y-2 border-l border-white/10 mt-1">
                {industryItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-white/80 hover:text-white text-sm py-1"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            )}
          </div>

          <a
            href="/#equity"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-white font-medium py-2"
          >
            Platform Equity
          </a>
          <a
            href="/#integrations"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-white font-medium py-2"
          >
            Integrations
          </a>

          <div className="pt-4 border-t border-white/20 flex flex-col gap-3">
            <div className="flex items-center justify-between py-1">
              <span className="text-black text-sm font-medium">Theme</span>
              <ThemeButton />
            </div>
            {authData ? (
              <Link
                to="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center bg-[#F6CF72] text-[#253455] py-2.5 rounded-lg font-bold text-sm shadow-sm"
              >
                Go to Dashboard
              </Link>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center text-white py-2.5 rounded-lg border border-white/40 font-medium text-sm hover:bg-white/10"
              >
                Sign In
              </Link>
            )}
            <a
              href="/#book"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center bg-[#F6CF72] text-[#253455] py-2.5 rounded-lg font-semibold text-sm"
            >
              Book a Call
            </a>
          </div>
        </div>
         
      )}
     
    </header>
  );
}
