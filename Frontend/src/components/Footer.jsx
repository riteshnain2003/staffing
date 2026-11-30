import React from 'react';

const platformLinks = [
  { label: "Platform Overview", href: "#modules" },
  { label: "Worker Mobile App", href: "#modules" },
  { label: "Client Portal", href: "#modules" },
  { label: "Recruiter Console", href: "#modules" },
  { label: "Job Distribution", href: "#modules" },
  { label: "Digital Onboarding", href: "#modules" },
  { label: "Credentialing & Compliance", href: "#modules" },
  { label: "Omnichannel Messaging", href: "#modules" },
  { label: "Payroll & Pay Delivery", href: "#modules" },
  { label: "Billing & Accounts Receivable", href: "#modules" },
  { label: "Platform Equity", href: "#equity" }
];

const resourceLinks = [
  { label: "Support", href: "#" },
  { label: "Implementation", href: "#" },
  { label: "FAQs", href: "#" },
  { label: "Integrations", href: "#integrations" },
  { label: "Resource Hub", href: "#" },
  { label: "Book a Call", href: "#book" },
  { label: "Privacy & Security", href: "#" }
];

const companyLinks = [
  { label: "About", href: "#" },
  { label: "Contact", href: "#" },
  { label: "Blog", href: "#" }
];

export default function Footer() {
  return (
    <footer className=" bg-sky-900  dark:bg-sky-900 text-white border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand info */}
          <div className="md:col-span-5 flex flex-col items-start pr-0 md:pr-10">
            <a href="/" className="mb-6 inline-block">
              <img
                src="/logo-white.png"
                alt="StaffingOS"
                className="h-8 w-auto object-contain"
              />
            </a>

            <p className="text-white/65 text-sm leading-relaxed mb-6 max-w-sm">
              The operating system for modern staffing. Built for agencies that compete like technology companies, without sacrificing their brand, their client relationships, or their identity.
            </p>

            <div className="text-[#F6CF72] font-bold text-base tracking-tight">
              Take Back Staffing.
            </div>
          </div>

          {/* Links Grid */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* Platform Column */}
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
                Platform
              </h4>
              <ul className="space-y-2.5">
                {platformLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-white/65 hover:text-[#F6CF72] text-sm transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources Column */}
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
                Resources
              </h4>
              <ul className="space-y-2.5">
                {resourceLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-white/65 hover:text-[#F6CF72] text-sm transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Column */}
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
                Company
              </h4>
              <ul className="space-y-2.5">
                {companyLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-white/65 hover:text-[#F6CF72] text-sm transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <div>
            © 2026 StaffingOS. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white/80 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white/80 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
