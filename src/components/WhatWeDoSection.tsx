import { motion, useReducedMotion } from 'motion/react';
import { SITE_CONFIG, getWhatsAppBookingUrl } from '../config';
import { StudioImage } from './StudioImage';

export function WhatWeDoSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="what-we-do"
      className="bg-[#F7F3EE] px-5 py-20 text-[#111111] sm:px-8 sm:py-24"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-6xl"
      >
        <div className="max-w-xl">
          <h2
            className="font-serif text-[2.25rem] leading-[1.1] font-bold tracking-tight text-[#111111] sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            {SITE_CONFIG.whatWeDo.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#111111]/75">
            {SITE_CONFIG.whatWeDo.subline}
          </p>
        </div>

        {/* Single column on mobile, 2x2 on desktop */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {SITE_CONFIG.whatWeDo.cards.map((card) => {
            const serviceMsg = `Hi Muhurat Wedding! We are interested in ${card.whatsappServiceLabel} and would like to check date availability.`;

            return (
              <article
                key={card.id}
                className="flex flex-col overflow-hidden rounded-[20px] bg-[#FFFFFF] p-4 sm:p-5"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-[#F7F3EE]">
                  <StudioImage photo={card.photo} />
                </div>

                <div className="mt-5 flex flex-1 flex-col justify-between px-1 pb-1">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-[#111111] sm:text-[1.75rem]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-[#111111]/75">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-4">
                    <a
                      href={getWhatsAppBookingUrl(serviceMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center text-base font-medium text-[#B3261E] underline decoration-[#B3261E]/40 underline-offset-4 transition-colors hover:text-[#961E17] hover:decoration-[#961E17] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B3261E]"
                    >
                      Ask about this
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
