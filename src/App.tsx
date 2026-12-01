import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { OurWorkSection } from './components/OurWorkSection';
import { WhatWeDoSection } from './components/WhatWeDoSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { DarkCtaSection } from './components/DarkCtaSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { FooterSection } from './components/FooterSection';
import { MobileBottomBar } from './components/MobileBottomBar';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FFFFFF] text-[#111111]">
        <Navbar />

        <main>
          <Hero />
          <OurWorkSection />
          <WhatWeDoSection />
          <WhyChooseUsSection />
          <HowItWorksSection />
          <DarkCtaSection />
          <FaqSection />
          <ContactSection />
        </main>

        <FooterSection />
        <MobileBottomBar />
      </div>
    </MotionConfig>
  );
}
