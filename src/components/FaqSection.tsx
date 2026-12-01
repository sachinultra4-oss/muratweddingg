import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import { SITE_CONFIG } from '../config';

export function FaqSection() {
  const prefersReducedMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(
    SITE_CONFIG.faq.items[0]?.id ?? null,
  );

  const toggleItem = (id: string) => {
    setOpenId((curr) => (curr === id ? null : id));
  };

  return (
    <section
      id="questions"
      className="bg-[#FFFFFF] px-5 py-20 text-[#111111] sm:px-8 sm:py-24"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-3xl"
      >
        <div>
          <h2
            className="font-serif text-[2.25rem] leading-[1.1] font-bold tracking-tight text-[#111111] sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            {SITE_CONFIG.faq.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#111111]/75">
            {SITE_CONFIG.faq.subline}
          </p>
        </div>

        <div className="mt-10 divide-y divide-[#111111]/10 border-y border-[#111111]/10">
          {SITE_CONFIG.faq.items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => toggleItem(item.id)}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left focus-visible:outline-2 focus-visible:outline-[#B3261E]"
                >
                  <span className="font-serif text-xl font-bold text-[#111111] sm:text-2xl">
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F7F3EE] text-[#111111]"
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="pb-5 pr-4 text-base leading-relaxed text-[#111111]/75"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
