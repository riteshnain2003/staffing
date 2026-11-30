import React from 'react';

const problems = [
  {
    index: "01",
    title: "Legacy platforms built for a different era.",
    body: "Legacy “all in one” platforms were built when staffing ran on phones and filing cabinets. They’ve kept the lights on. But they cannot help you compete with what’s coming. Every workaround your team has accepted as normal is costing you growth."
  },
  {
    index: "02",
    title: "Workers expect more. And they have options.",
    body: "The workers you need to recruit grew up with Uber, DoorDash, and on-demand everything. They expect a mobile-first experience, instant pay, and digital onboarding. If your competition offers it and you don’t, you already know how that story ends."
  },
  {
    index: "03",
    title: "Tech-native platforms are inside your accounts.",
    body: "Traba. ShiftKey. Instawork. Wonolo. They aren’t competing on relationships. They’re competing on speed, transparency, and technology. They’re already talking to your clients and your workers. The question isn’t whether the threat is real. It’s whether you’re ready."
  }
];

export default function MarketShift() {
  return (
    <section className="py-24 md:py-32 bg-white dark:bg-[#1a253e] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="inline-block text-[#253455] dark:text-yellow-300 font-semibold text-xs uppercase tracking-widest px-3 py-1 bg-[#253455]/8 dark:bg-white/10 rounded mb-6">
            The market has already shifted
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#253455] dark:text-white leading-tight mb-6">
            Your competitors aren't outworking you.
            <br />
            They're out-technology-ing you.
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            From 2021–2023, tech-enabled staffing platforms grew at 10x the rate of traditional agencies. Specific technology investments predict virtually all of that growth differential, and they're all in StaffingOS.
          </p>
        </div>

        {/* 3 Problem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {problems.map((card, i) => (
            <div
              key={card.index}
              className="prob-card relative bg-[#f8fafc] dark:bg-[#1f2b45] border border-slate-200/80 dark:border-white/10 rounded-2xl p-8 hover:shadow-xl hover:border-slate-300 dark:hover:border-white/20 transition-all duration-300 overflow-hidden group"
            >
              {/* Gold vertical edge indicator on hover */}
              <div className="card-accent" />
              <div className="card-glow" />

              <div className="big-index dark:text-white/40 ">
                {card.index}
              </div>

              <div className="title-rule mb-4" />

              <h3 className="text-xl font-bold text-[#253455] dark:text-white mb-4 leading-snug">
                {card.title}
              </h3>

              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
                {card.body}
              </p>
            </div>
          ))}
        </div>

        {/* Data Callout Banner */}
        <div className="bg-[#253455] rounded-3xl p-8 md:p-12 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#F6CF72]/15 to-transparent rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10">
            <span className="text-[#F6CF72] font-semibold text-xs uppercase tracking-wider block mb-8">
              What the data shows
            </span>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 divide-y md:divide-y-0 md:divide-x divide-white/10">
              <div className="pt-6 md:pt-0">
                <div className="text-4xl lg:text-5xl font-extrabold text-[#F6CF72] mb-3">
                  100%
                </div>
                <p className="text-white/75 text-sm leading-relaxed">
                  Of top-growth staffing agencies offered flexible pay cycles. Near zero among slow growers.
                </p>
              </div>

              <div className="pt-6 md:pt-0 md:pl-12">
                <div className="text-4xl lg:text-5xl font-extrabold text-[#F6CF72] mb-3">
                  30–60%
                </div>
                <p className="text-white/75 text-sm leading-relaxed">
                  Fill rate improvements reported by agencies adopting mobile-first, platform-like technology.
                </p>
              </div>

              <div className="pt-6 md:pt-0 md:pl-12">
                <div className="text-4xl lg:text-5xl font-extrabold text-[#F6CF72] mb-3">
                  5
                </div>
                <p className="text-white/75 text-sm leading-relaxed">
                  Specific technology investments shared by every high-growth agency in the analysis. All five are in StaffingOS.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
