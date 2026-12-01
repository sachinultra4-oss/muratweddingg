import { motion, useReducedMotion } from 'motion/react';
import { SITE_CONFIG } from '../config';

export function WhyChooseUsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="why-us"
      className="bg-[#FFFFFF] px-5 py-20 text-[#111111] sm:px-8 sm:py-24"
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
            {SITE_CONFIG.whyChooseUs.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#111111]/75">
            {SITE_CONFIG.whyChooseUs.subline}
          </p>
        </div>

        {/* 3 Short Points — Bold Title + One Line Each, No Icons */}
        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#111111]/10 pt-10 md:grid-cols-3 md:gap-10">
          {SITE_CONFIG.whyChooseUs.points.map((point) => (
            <div key={point.title}>
              <h3 className="font-serif text-2xl font-bold text-[#111111]">
                {point.title}
              </h3>
              <p className="mt-2.5 text-base leading-relaxed text-[#111111]/75">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
