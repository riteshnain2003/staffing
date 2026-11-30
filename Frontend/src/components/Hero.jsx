import React from 'react';
import { TypeAnimation } from 'react-type-animation';

export default function Hero() {
  return (
    <section className="bg-sky-50 dark:bg-[#162238] flex flex-col relative overflow-hidden pt-16 transition-colors duration-300">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-[#F6CF72]/10 via-[#3b5282]/20 to-transparent blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto w-full px-6 pt-16 md:pt-24 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Copy */}
          <div className="lg:col-span-6 flex flex-col items-start z-10">
            <span className="inline-block text-sky-950 dark:text-yellow-300 font-semibold text-xs uppercase tracking-widest px-3 py-1 bg-black/10 dark:bg-white/10 rounded mb-6 backdrop-blur-sm border border-white/5">
              White-Labeled Staffing Platform
            </span>



            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-sky-900 dark:text-white leading-[1.08] tracking-tight mb-8">
              The operating system
              <br />

              <span className="text-[#F6CF72] text-md md:text-6xl"> 
                <TypeAnimation
                  sequence={[
                    'for modern staffing.',
                    2000, // Type hone ke baad 2 second rukega
                    '',   // Phir erase hokar khaali hoga
                    500,  // Khaali hone ke baad 0.5 second rukega, phir dobara type hoga
                  ]}
                  wrapper="span"
                  speed={50}
                  deletionSpeed={60}
                  repeat={Infinity}
                  />
                </span>
            </h1>

            <p className="text-lg text-black/75 dark:text-slate-300 leading-relaxed max-w-xl mb-10">
              StaffingOS is the white-labeled operating system that runs your agency end-to-end, from first worker touchpoint to final invoice, 100% branded as yours. The fastest-growing agencies win on infrastructure, not a patchwork of disconnected tools. We help you get there.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <a
                href="#book"
                className="inline-flex items-center justify-center bg-[#F6CF72] text-[#253455] font-bold px-8 py-4 rounded-xl hover:bg-[#e8b845] transition-all duration-200 text-base shadow-lg shadow-[#F6CF72]/20 hover:shadow-xl hover:shadow-[#F6CF72]/30 active:scale-95"
              >
                Book a Consultation
              </a>
              <a
                href="#modules"
                className=" dark:text-white inline-flex items-center justify-center border border-black/25 dark:border-white/25 text-black font-medium px-8 py-4 rounded-xl hover:shadow-md hover:shadow-[#CFCFCF]/30   transition-colors text-base group"
              >
                See the Platform
                <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </div>
          </div>

          {/* Right Column: Visual Dashboard Mockup */}
          <div className="lg:col-span-6 flex items-center justify-center z-10">
            <div className="hero-rise w-full max-w-2xl">
              <div className="hero-bob relative rounded-2xl p-2 bg-gradient-to-b from-white/15 to-white/5 backdrop-blur-md shadow-2xl border border-white/10">
                <img
                  src="/hero-platform.png"
                  alt="StaffingOS white-labeled staffing platform dashboard"
                  className="rounded-xl w-full h-auto shadow-inner object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Hero Bottom Stats Banner */}
        <div className="mt-20 pt-10 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <div className="text-3xl md:text-4xl font-extrabold text-[#F6CF72] tracking-tight">
              10<span className="text-2xl font-bold ml-0.5">x</span>
            </div>
            <div className="text-sm text-black/70 mt-1 font-medium leading-snug dark:text-white">
              Growth rate: tech-enabled vs. traditional
            </div>
          </div>

          <div>
            <div className="text-3xl md:text-4xl font-extrabold text-[#F6CF72] tracking-tight">
              9
            </div>
            <div className="text-sm text-black/70 mt-1 font-medium leading-snug dark:text-white">
              Integrated platform modules
            </div>
          </div>

          <div>
            <div className="text-3xl md:text-4xl font-extrabold text-[#F6CF72] tracking-tight">
              24<span className="text-2xl font-bold ml-0.5">+</span>
            </div>
            <div className="text-sm text-black/70 mt-1 font-medium leading-snug dark:text-white">
              Industry integrations
            </div>
          </div>

          <div>
            <div className="text-3xl md:text-4xl font-extrabold text-[#F6CF72] tracking-tight">
              100<span className="text-2xl font-bold ml-0.5">%</span>
            </div>
            <div className="text-sm text-black/70 mt-1 font-medium leading-snug dark:text-white">
              White-labeled as your brand
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
