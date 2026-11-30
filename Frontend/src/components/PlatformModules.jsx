import React, { useState } from 'react';

const modules = [
  {
    name: "Worker Mobile App",
    outcome: "Workers find, claim, and manage shifts from their phone.",
    detail: "Reduces recruiter workload. Drives fill rates. Increases redeployment. Available on iOS and Android, under your brand.",
    image: "/platform-images/1. Worker Mobile App.png",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <circle cx="12" cy="17" r="1" fill="currentColor" />
      </svg>
    )
  },
  {
    name: "Client Portal",
    outcome: "Real-time shift visibility. Self-serve clients.",
    detail: "Order submission, time and attendance, live chat. Clients stop calling. Your NPS goes up. Your team gets time back.",
    image: "/platform-images/2. Client Portal.png",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    )
  },
  {
    name: "Recruiter Console",
    outcome: "Everything recruiters need. Nothing they don't.",
    detail: "Full ATS plus scheduling, timesheets, messaging, automated rates, OT/DT calculations, and credentialing, in one place.",
    image: "/platform-images/3. Recruiter Console.png",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    )
  },
  {
    name: "Job Distribution",
    outcome: "Own your talent network. Reduce job board spend.",
    detail: "A branded mobile app that becomes your direct recruiting channel, a white-labeled job portal on your subdomain, and 75+ job board distribution when you need to go wide.",
    image: "/platform-images/4. Job Distribution.png",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
      </svg>
    )
  },
  {
    name: "Digital Onboarding",
    outcome: "Application to first shift with zero paperwork.",
    detail: "I-9, W-4, background check, drug screen, E-Verify, direct deposit, all mobile. No branch visit required. No manual follow-up.",
    image: "/platform-images/5. Digital Onboarding.png",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    )
  },
  {
    name: "Credentialing & Compliance",
    outcome: "Zero non-compliant placements. Automated.",
    detail: "Licenses, certifications, permits: tracked, assigned, and enforced. The ceiling on manual compliance is removed entirely.",
    image: "/platform-images/6. Credentialing & Compliance.png",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    )
  },
  {
    name: "Omnichannel Messaging",
    outcome: "One inbox. Every channel. AI handles the routine.",
    detail: "Workers, clients, and recruiters unified across email, SMS, WhatsApp, and live chat. AI agents handle common questions automatically.",
    image: "/platform-images/7. Omnichannel Messaging.png",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    )
  },
  {
    name: "Payroll & Pay Delivery",
    outcome: "Automated payroll. Daily or weekly pay. Worker's choice.",
    detail: "Timesheet data flows straight to payroll with zero manual exports. W-2 and 1099 handled in one platform. Daily pay available without fronting capital.",
    image: "/platform-images/8. Payroll & Pay Delivery.png",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
      </svg>
    )
  },
  {
    name: "Billing & Accounts Receivable",
    outcome: "Invoicing and AR automation. Get paid faster.",
    detail: "Stop building invoices manually. StaffingOS queues fully formatted invoices for review the moment timesheets are approved. AR tracking, automated reminders, and client self-serve payments included.",
    image: "/platform-images/9. Billing & Accounts Receivable.png",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    )
  }
];

export default function PlatformModules() {
  const [activeTab, setActiveTab] = useState(0);
  const activeModule = modules[activeTab];

  const handlePrev = () => {
    setActiveTab((prev) => (prev > 0 ? prev - 1 : modules.length - 1));
  };

  const handleNext = () => {
    setActiveTab((prev) => (prev < modules.length - 1 ? prev + 1 : 0));
  };

  return (
    <section id="modules" className="bg-white dark:white/ py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <span className="inline-block text-[#253455] font-semibold text-xs uppercase tracking-widest px-3 py-1 bg-[#253455]/8 rounded mb-6">
            The Platform
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#253455] leading-tight mb-6">
            Nine modules. One platform.
            <br />
            Zero compromises.
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Every module built for the reality of hourly, shift-based staffing. From the worker's first shift claim to the recruiter's final billing approval, it's all connected, all automated, all under your brand.
          </p>
        </div>

        {/* Showcase Container */}
        <div className="ph-showcase ">
          {/* Mobile navigation header */}
          <div className="ph-mobile-nav">
            <button
              onClick={handlePrev}
              className="ph-mobile-arrow"
              aria-label="Previous module"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M15 19l-7-7 7-7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className="ph-mobile-current">
              <span className="ph-mobile-count">
                {activeTab + 1} of {modules.length}
              </span>
              <span className="ph-mobile-name">{activeModule.name}</span>
            </div>
            <button
              onClick={handleNext}
              className="ph-mobile-arrow"
              aria-label="Next module"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M9 5l7 7-7 7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          {/* Left Tab List (Desktop/Tablet) */}
          <div className="ph-nav">
            {modules.map((m, idx) => (
              <button
                key={m.name}
                onClick={() => setActiveTab(idx)}
                className={`ph-nav-btn ${activeTab === idx ? 'ph-active' : ''}`}
              >
                <div className="ph-nav-icon">
                  {m.icon}
                </div>
                <span className="ph-nav-name">{m.name}</span>
              </button>
            ))}
          </div>

          {/* Right Showcase Details */}
          <div key={activeTab} className="ph-panel ph-animate ">
            {/* Copy details */}
            <div className="flex flex-col items-start">
              <div className="text-xs font-bold text-[#8a9ab5] dark:text-white uppercase tracking-wider mb-2">
                {activeModule.name} · {activeTab + 1} / {modules.length}
              </div>

              <h3 className="text-2xl lg:text-3xl font-bold text-[#253455] dark:text-white leading-snug mb-4">
                {activeModule.outcome}
              </h3>

              <p className="text-slate-600 dark:text-white leading-relaxed mb-8 text-base">
                {activeModule.detail}
              </p>

              <a
                href="#book"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#253455] dark:text-yellow-300 hover:text-[#d9a920] group transition-colors"
              >
                <span>Explore {activeModule.name}</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </div>

            {/* High-res Image Preview */}
            <div className="flex items-center justify-center bg-slate-50 border border-slate-100 rounded-2xl p-3 shadow-inner overflow-hidden">
              <img
                src={activeModule.image}
                alt={`StaffingOS ${activeModule.name} module screenshot`}
                className="rounded-xl w-full h-auto object-contain max-h-[460px] shadow-sm hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
