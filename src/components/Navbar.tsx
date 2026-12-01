import { useEffect, useState } from 'react';
import { SITE_CONFIG, getWhatsAppBookingUrl } from '../config';

export function Navbar() {
  const [overHero, setOverHero] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      setOverHero(window.scrollY < window.innerHeight * 0.78);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 backdrop-blur-md ${
        overHero
          ? 'border-b border-white/15 bg-white/15 text-white'
          : 'border-b border-[#111111]/10 bg-white/85 text-[#111111]'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 sm:h-16 sm:px-8">
        <a
          href="#top"
          className={`font-serif text-xl font-semibold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 ${
            overHero
              ? 'text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] focus-visible:outline-white'
              : 'text-[#111111] focus-visible:outline-[#B3261E]'
          }`}
        >
          {SITE_CONFIG.brand.name}
        </a>

        <a
          href={getWhatsAppBookingUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#B3261E] px-6 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#961E17] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B3261E]"
        >
          {SITE_CONFIG.brand.navCtaLabel}
        </a>
      </div>
    </header>
  );
}
