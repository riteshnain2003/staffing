import React from 'react'
import Hero from './Hero'
import MarketShift from './MarketShift'
import TheAnswer from './TheAnswer'
import PlatformEquity from './PlatformEquity'
import PlatformModules from './PlatformModules'
import PartnershipModel from './PartnershipModel'
import ByTheNumbers from './ByTheNumbers'
import CtaSection from './CtaSection'

const Main = () => {
  return (
    <div className="min-h-screen bg-sky-100/40 dark:bg-[#1f2b45] text-slate-800 dark:text-slate-100 transition-colors duration-300 antialiased font-sans selection:bg-[#F6CF72] selection:text-[#253455]">
        <main>
        <Hero />
        <MarketShift />
        <TheAnswer />
        <PlatformModules />
        <PlatformEquity />
        <PartnershipModel />
        <ByTheNumbers />
        <CtaSection />
      </main>
      
    </div>
  )
}

export default Main
