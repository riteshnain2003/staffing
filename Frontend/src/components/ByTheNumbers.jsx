import React from 'react';

const stats = [
  {
    num: "10",
    suffix: "×",
    label: "Growth rate differential",
    sub: "Tech-enabled vs. traditional staffing agencies, 2021–2023"
  },
  {
    prefix: "30–",
    num: "60",
    suffix: "%",
    label: "Fill rate improvement",
    sub: "Reported by agencies adopting mobile-first, platform-like technology"
  },
  {
    num: "2",
    suffix: "K+",
    label: "Branches served",
    sub: "Across multiple signed enterprise partnerships, and growing"
  },
  {
    num: "24",
    suffix: "+",
    label: "Native integrations",
    sub: "Purpose-built for staffing: payroll, compliance, VMS, and more"
  }
];

const partners = [
  { name: "Haley Marketing", src: "/logo/hayle.png" },
  { name: "Everee", src: "/logo/everee.png" },
  { name: "Zeal", src: "/logo/Zeal.png" },
  { name: "Rapid PayCard", src: "/logo/rapid.png" },
  { name: "Stitch Workflow", src: "/logo/stitch.png" },
  { name: "Bilflo", src: "/logo/bilflo.png" },
  { name: "dstribute", src: "/logo/dstribute.png" },
  { name: "JobRobotix", src: "/logo/JobRobotix.png" },
  { name: "Staffing Referrals", src: "/logo/Staffingref.png" },
  { name: "Crisp", src: "/logo/crisp.png" },
  { name: "Twilio", src: "/logo/twilio.png" },
  { name: "WhatsApp", src: "/logo/whatsapp.png" },
  { name: "Yardstik", src: "/logo/yardstik.png" },
  { name: "E-Verify", src: "/logo/everify.png" },
  { name: "BTNX Rapid Reader", src: "/logo/btnx.png" },
  { name: "TempWorks", src: "/logo/tempworks.png" },
  { name: "Bullhorn", src: "/logo/Bullhorn.png" },
  { name: "JobAdder", src: "/logo/jobadder.png" },
  { name: "MJA & Associates", src: "/logo/mja.jpg" },
  { name: "ADP", src: "/logo/adp.png" },
  { name: "Experian", src: "/logo/experian.png" },
  { name: "American Funding Solutions", src: "/logo/afs.png" },
  { name: "Payroll Funding Canada", src: "/logo/pfc.jpg" },
  { name: "People 2.0", src: "/logo/People2.png" }
];

export default function ByTheNumbers() {
  return (
    <section id="integrations" className="bg-sky-900 relative overflow-hidden pt-16 md:pt-20 pb-12 md:pb-16 border-t border-white/10">
      <div className="pr-dots" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="inline-block text-[#F6CF72] font-semibold text-xs uppercase tracking-widest px-3 py-1 bg-white/10 rounded mb-6 backdrop-blur-sm border border-white/5">
            By the Numbers
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
            The data says what
            <br />
            we don't have to.
          </h2>
          <p className="text-lg text-white/65 leading-relaxed">
            This isn't self-promotion. It's market intelligence, drawn from analysis of what actually separates high-growth staffing agencies from the ones watching their market share erode.
          </p>
        </div>

        {/* 4 Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 mb-24">
          {stats.map((s, idx) => (
            <div
              key={idx}
              className={`stat-cell ${idx > 0 ? 'lg:border-l lg:border-white/10 lg:pl-8' : ''}`}
            >
              <div className="pr-num flex items-baseline">
                {s.prefix && <span className="text-2xl lg:text-3xl font-bold mr-0.5">{s.prefix}</span>}
                <span>{s.num}</span>
                <span className="text-2xl lg:text-3xl font-bold ml-1">{s.suffix}</span>
              </div>
              <div className="pr-rule mb-4 mt-3" style={{ width: '46px' }} />
              <p className="text-white font-semibold text-base mb-2 leading-snug">
                {s.label}
              </p>
              <p className="text-white/60 text-xs leading-relaxed">
                {s.sub}
              </p>
            </div>
          ))}
        </div>

        {/* Partners Marquee */}
        <div className="pt-8 border-t border-white/10">
          <div className="text-xs font-bold text-white/50 uppercase tracking-widest mb-8">
            Key partners
          </div>

          <div className="relative overflow-hidden w-full py-4 mask-marquee">
            {/* Gradient fades on left and right edges */}
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#253455] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#253455] to-transparent z-10 pointer-events-none" />

            <div className="marquee flex items-center gap-10">
              {/* First loop of partner logos */}
              {partners.concat(partners).map((p, idx) => (
                <div
                  key={`${p.name}-${idx}`}
                  className="pr-pill shrink-0 flex items-center gap-3 bg-white/5 border border-white/10 hover:border-white/25 rounded-xl px-4 py-2.5 backdrop-blur-sm"
                >
                  <img
                    src={p.src}
                    alt={p.name}
                    className="h-6 w-auto max-w-[100px] object-contain filter grayscale invert brightness-200 contrast-125 opacity-80 hover:opacity-100 transition-opacity"
                  />
                  <span className="text-xs font-semibold text-white/80 whitespace-nowrap">
                    {p.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
