import { SITE_CONFIG, getWhatsAppBookingUrl } from '../config';

export function FooterSection() {
  return (
    <footer className="border-t border-[#111111]/10 bg-[#FFFFFF] px-5 pb-24 pt-14 text-[#111111] sm:px-8 md:pb-14">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-serif text-2xl font-bold text-[#111111]">
              {SITE_CONFIG.brand.name}
            </p>
            <p className="mt-2 text-base text-[#111111]/70">
              {SITE_CONFIG.brand.availability}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-base">
            <a
              href={SITE_CONFIG.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center text-[#111111] underline decoration-[#111111]/30 underline-offset-4 transition-colors hover:text-[#B3261E] hover:decoration-[#B3261E]"
            >
              Instagram ({SITE_CONFIG.contact.instagramHandle})
            </a>
            <a
              href={getWhatsAppBookingUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center text-[#111111] underline decoration-[#111111]/30 underline-offset-4 transition-colors hover:text-[#B3261E] hover:decoration-[#B3261E]"
            >
              WhatsApp
            </a>
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              className="inline-flex min-h-[48px] items-center text-[#111111] underline decoration-[#111111]/30 underline-offset-4 transition-colors hover:text-[#B3261E] hover:decoration-[#B3261E]"
            >
              {SITE_CONFIG.contact.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
