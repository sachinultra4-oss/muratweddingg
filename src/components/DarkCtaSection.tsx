import { motion, useReducedMotion } from 'motion/react';
import { SITE_CONFIG, getWhatsAppBookingUrl } from '../config';

export function DarkCtaSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Check Date Availability"
      className="bg-[#111111] px-5 py-20 text-white sm:px-8 sm:py-28"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-4xl text-center"
      >
        <h2
          className="font-serif text-[2.375rem] leading-[1.1] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
          style={{ textWrap: 'balance' }}
        >
          {SITE_CONFIG.darkCta.quote}
        </h2>

        <div className="mt-8 flex justify-center">
          <a
            href={getWhatsAppBookingUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[52px] w-full items-center justify-center rounded-full bg-[#B3261E] px-8 text-base font-medium text-white transition-colors duration-200 hover:bg-[#961E17] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
          >
            {SITE_CONFIG.darkCta.ctaLabel}
          </a>
        </div>
      </motion.div>
    </section>
  );
}
