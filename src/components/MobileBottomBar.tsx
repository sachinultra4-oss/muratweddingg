import { SITE_CONFIG, getWhatsAppBookingUrl } from '../config';

export function MobileBottomBar() {
  return (
    <div
      role="region"
      aria-label="Quick contact actions"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#111111]/10 bg-white/95 px-4 py-1.5 backdrop-blur-md md:hidden"
    >
      <div className="grid grid-cols-2 gap-3">
        <a
          href={getWhatsAppBookingUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center justify-center rounded-full bg-[#B3261E] px-4 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#961E17] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B3261E]"
        >
          {SITE_CONFIG.mobileBar.whatsappLabel}
        </a>

        <a
          href={SITE_CONFIG.contact.phoneHref}
          className="inline-flex h-12 items-center justify-center rounded-full border border-[#111111] bg-transparent px-4 text-sm font-medium text-[#111111] transition-colors duration-200 hover:bg-[#111111] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
        >
          {SITE_CONFIG.mobileBar.callLabel}
        </a>
      </div>
    </div>
  );
}
