import React, { useState } from 'react';

const cards = [
  {
    title: "Custom development included.",
    body: "Every market is different. Every agency has nuances. We offer a hybrid of out-of-the-box SaaS and custom development to match your specific operational approach."
  },
  {
    title: "Your roadmap drives ours.",
    body: "We build with you for the long term. That means your business needs, your client requirements, and your growth trajectory inform our development priorities."
  },
  {
    title: "Not for everyone, by design.",
    body: "StaffingOS is built for mid-size to large organizations with the resources and ambition to operate like a technology company. If that's you, we're built for you."
  }
];

export default function PartnershipModel() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, cardIdx: null });

  const handleMouseMove = (e, idx) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      cardIdx: idx
    });
  };

  return (
    <section className="bg-[#f8fafc] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="inline-block text-[#253455] font-semibold text-xs uppercase tracking-widest px-3 py-1 bg-[#253455]/8 rounded mb-6">
            The Partnership Model
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#253455] leading-tight mb-6">
            We build <span className="hl">with you.</span>
            <br />
            Not just for you.
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Most SaaS companies sell you a subscription, run an onboarding call, and hand you a support ticket queue. That's not what this is. StaffingOS is a technology and development partner, one that operates more like an extension of your team than a vendor on a contract.
          </p>
        </div>

        {/* 3 Interactive Cards with 3D feel & cursor spotlight */}
        <div className="part-grid grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((c, idx) => {
            const isHovered = mousePos.cardIdx === idx;
            return (
              <div
                key={idx}
                className="part-card group cursor-pointer"
                onMouseMove={(e) => handleMouseMove(e, idx)}
                onMouseLeave={() => setMousePos({ x: 0, y: 0, cardIdx: null })}
                style={{
                  '--mx': `${mousePos.x}px`,
                  '--my': `${mousePos.y}px`
                }}
              >
                <div className="part-glow" />
                <div className="part-line" />
                <h3 className="part-label">{c.title}</h3>
                <p className="part-body">{c.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
