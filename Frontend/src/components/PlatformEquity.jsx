import React, { useState } from 'react';

const pillars = [
  {
    idx: "01",
    title: "Your technology. Your valuation.",
    body: "A proprietary technology asset on your balance sheet increases your company's valuation multiple at exit. Agencies that own their platform are worth more. Full stop."
  },
  {
    idx: "02",
    title: "Eliminate vendor acquisition risk.",
    body: "What happens to your business when your vendor gets acquired? It's not hypothetical. It's already happened in this industry. Platform Equity eliminates that risk entirely."
  },
  {
    idx: "03",
    title: "Own your roadmap.",
    body: "SaaS vendors build for their entire customer base. With Platform Equity, your development priorities aren't competing with 500 other accounts. They're yours."
  },
  {
    idx: "04",
    title: "Built for agencies that think long-term.",
    body: "This model is for operators who think in terms of legacy, valuation, and competitive advantage, not just next quarter's fill rates."
  }
];

export default function PlatformEquity() {
  const [activeAccordion, setActiveAccordion] = useState(0);

  const toggleAccordion = (idx) => {
    setActiveAccordion(activeAccordion === idx ? -1 : idx);
  };

  return (
    <section id="equity" className=" bg-black/70 relative overflow-hidden py-24 md:py-32">
      <div className="eq-dots" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <span className="inline-block text-[#F6CF72] font-semibold text-xs uppercase tracking-widest px-3 py-1 bg-white/10 rounded mb-6 backdrop-blur-sm border border-white/5">
              Platform Equity
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-8">
              Own the platform.
              <br />
              <span className="text-[#F6CF72]">Own the advantage.</span>
            </h2>

            <div className="space-y-6 text-white/70 text-base md:text-lg leading-relaxed mb-10">
              <p>
                Most staffing agencies rent their technology. The fastest-growing ones own it. Platform Equity is StaffingOS's IP ownership model, giving enterprise staffing agencies the ability to license and own the platform they run their business on.
              </p>
              <p>
                When your agency is acquired, merged, or valued, the platform is yours. Your technology should increase your multiple, not someone else's.
              </p>
            </div>

            <a
              href="#book"
              className="inline-flex items-center gap-2 bg-[#F6CF72] text-[#253455] font-bold px-7 py-3.5 rounded-xl hover:bg-[#e8b845] transition-colors text-base shadow-lg shadow-[#F6CF72]/20 group"
            >
              <span>Learn About Platform Equity</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>

          {/* Right Column: Accordion */}
          <div className="lg:col-span-7">
            <div className="eq-acc">
              {pillars.map((item, idx) => {
                const isActive = activeAccordion === idx;
                return (
                  <div
                    key={item.idx}
                    className={`eq-item ${isActive ? 'active' : ''}`}
                  >
                    <button
                      onClick={() => toggleAccordion(idx)}
                      className="eq-head"
                      aria-expanded={isActive}
                    >
                      <span className="eq-idx">{item.idx}</span>
                      <span className="eq-title">{item.title}</span>
                      <span className="eq-tog" aria-hidden="true">
                        <span className="bar bar-h" />
                        <span className="bar bar-v" />
                      </span>
                    </button>

                    <div className="eq-panel">
                      <div className="eq-panel-inner">
                        <p className="eq-body">{item.body}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
