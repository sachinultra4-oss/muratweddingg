import { motion, useReducedMotion } from 'motion/react';
import { SITE_CONFIG, getWhatsAppBookingUrl } from '../config';

export function HowItWorksSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="how-it-works"
      className="bg-[#F7F3EE] px-5 py-20 text-[#111111] sm:px-8 sm:py-24"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-6xl"
      >
        <div className="max-w-xl">
          <h2
            className="font-serif text-[2.25rem] leading-[1.1] font-bold tracking-tight text-[#111111] sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            {SITE_CONFIG.howItWorks.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#111111]/75">
            {SITE_CONFIG.howItWorks.subline}
          </p>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {SITE_CONFIG.howItWorks.steps.map((step) => (
            <li
              key={step.number}
              className="rounded-[20px] bg-[#FFFFFF] p-6 sm:p-7"
            >
              <span className="inline-block font-serif text-3xl font-bold text-[#B3261E] tabular-nums">
                {step.number}
              </span>
              <h3 className="mt-3 font-serif text-2xl font-bold text-[#111111]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-base leading-relaxed text-[#111111]/75">
                {step.description}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-10">
          <a
            href={getWhatsAppBookingUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[52px] w-full items-center justify-center rounded-full bg-[#B3261E] px-8 text-base font-medium text-white transition-colors duration-200 hover:bg-[#961E17] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B3261E] sm:w-auto"
          >
            {SITE_CONFIG.howItWorks.ctaLabel}
          </a>
        </div>
      </motion.div>
    </section>
  );
}
