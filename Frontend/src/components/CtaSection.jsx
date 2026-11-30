import React from 'react';

export default function CtaSection() {
  return (
    <section id="book" className="bg-black/70 relative overflow-hidden pt-20 md:pt-28 pb-16 md:pb-24 border-t border-white/10">
      <div className="fcta-dots" aria-hidden="true" />

      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        {/* Eyebrow badge with glowing dot */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/8 border border-white/10 backdrop-blur-sm mb-8">
          <span className="fcta-eyebrow-dot" />
          <span className="text-[#F6CF72] font-bold text-xs uppercase tracking-widest">
            Take Back Staffing
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-[1.1] tracking-tight mb-8">
          Ready to compete like
          <br />
          a <span className="fcta-grad">technology company</span>?
        </h2>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed mb-12">
          We'll show you the full platform, white-labeled as your brand, in under 30 minutes. Not sure if it's a fit? Let's find out together.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
          <a
            href="https://calendar.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="fcta-btn-primary w-full sm:w-auto inline-flex items-center justify-center bg-[#F6CF72] text-[#253455] font-bold px-9 py-4 rounded-xl text-base"
          >
            Book a Consultation
          </a>
          <a
            href="#modules"
            className="fcta-btn-ghost w-full sm:w-auto inline-flex items-center justify-center border border-white/20 text-white font-medium px-9 py-4 rounded-xl text-base"
          >
            Explore the Platform
          </a>
        </div>

        {/* Target Segments Callout */}
        <div className="inline-block border border-white/10 bg-white/[0.03] backdrop-blur-md rounded-2xl px-6 py-4 max-w-2xl">
          <p className="text-sm text-white/80 font-medium mb-1">
            Built for multi-branch staffing organizations serving hourly, shift-based workforces.
          </p>
          <p className="text-xs text-[#F6CF72] font-medium tracking-wide">
            Light industrial · Healthcare · Hospitality · Day labor
          </p>
        </div>
      </div>
    </section>
  );
}
