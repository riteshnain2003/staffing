import React from 'react';

const systemPillars = [
  {
    title: "Your brand. Everywhere. Ours, nowhere.",
    body: "Workers download your app. Clients log into your portal. Every notification, every email, every touchpoint carries your brand. StaffingOS is invisible. You own the relationship. We power it."
  },
  {
    title: "Full stack. Nothing missing.",
    body: "Nine integrated modules from worker acquisition through payroll and billing. This isn't an ATS with bolt-ons. It's one coherent operating system designed to work as a whole."
  },
  {
    title: "A partner. Not a vendor.",
    body: "StaffingOS combines out-of-the-box SaaS with custom development to match your market and operational approach. We build with you for the long term, not just activate a subscription and disappear."
  }
];

export default function TheAnswer() {
  return (
    <section className="bg-sky-50 dark:bg-[#162238] py-24 md:py-32 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Mission Copy */}
          <div className="lg:col-span-6">
            <span className="inline-block text-[#253455] dark:text-yellow-300 font-semibold text-xs uppercase tracking-widest px-3 py-1 bg-[#253455]/8 dark:bg-white/10 rounded mb-6">
              The Answer
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#253455] dark:text-white leading-tight mb-8">
              One platform.
              <br />
              Every workflow.
              <br />
              <span className="grad-text">Zero patchwork.</span>
            </h2>

            <div className="space-y-6 text-slate-600 dark:text-slate-300 text-base md:text-lg leading-relaxed">
              <p>
                StaffingOS is not an ATS. Not a scheduling tool. Not a pay delivery platform. It's a complete workforce management operating system: from worker acquisition through mobile app, through onboarding, scheduling, timesheets, payroll, billing, and client portal. All in one, all under your brand.
              </p>
              <p>
                For agencies on legacy ATS platforms, we serve as a bridge and a destination. You don't have to rip everything out on day one. You have to start moving, because every day you wait is a day your competition gets further ahead.
              </p>
            </div>
          </div>

          {/* Right Column: System Status Box */}
          <div className="lg:col-span-6">
            <div className="sys-panel">
              {/* Header */}
              <div className="sys-header">
                <span className="sys-dot" aria-hidden="true" />
                <span className="sys-label">System status</span>
                <span className="sys-state">All systems operational</span>
              </div>

              {/* Rows with animated glowing spine */}
              <div className="sys-rows">
                <div className="sys-spine" aria-hidden="true" />
                <div className="sys-flow" aria-hidden="true" />
                <div className="sys-flow sys-flow-2" aria-hidden="true" />

                {systemPillars.map((item, idx) => (
                  <div key={idx} className="sys-row">
                    <div className="sys-node" aria-hidden="true">
                      <svg
                        className="w-4 h-4 text-[#F6CF72]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="sys-title">{item.title}</h3>
                      <p className="sys-body">{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
