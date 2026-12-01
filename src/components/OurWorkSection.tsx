import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { SITE_CONFIG } from '../config';
import { StudioImage } from './StudioImage';

export function OurWorkSection() {
  const prefersReducedMotion = useReducedMotion();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const photos = SITE_CONFIG.ourWork.photos;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((curr) =>
      curr === null ? null : (curr - 1 + photos.length) % photos.length,
    );
  }, [photos.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((curr) =>
      curr === null ? null : (curr + 1) % photos.length,
    );
  }, [photos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') showPrev();
      else if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activePhoto =
    lightboxIndex !== null ? photos[lightboxIndex] ?? null : null;

  return (
    <section
      id="our-work"
      className="bg-[#FFFFFF] px-5 py-20 text-[#111111] sm:px-8 sm:py-24"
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
            {SITE_CONFIG.ourWork.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#111111]/75">
            {SITE_CONFIG.ourWork.subline}
          </p>
        </div>

        {/* 2-Column Mobile / 3-Column Desktop Photo Grid with 20px Rounded Corners */}
        <div className="mt-10 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-3">
          {photos.map((photo, idx) => (
            <button
              key={`${photo.src}-${idx}`}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Open photo ${idx + 1}: ${photo.alt}`}
              className="group block aspect-[3/4] w-full overflow-hidden rounded-[20px] bg-[#F7F3EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B3261E]"
            >
              <StudioImage photo={photo} />
            </button>
          ))}
        </div>

        {/* Pill Button: See more on Instagram */}
        <div className="mt-10 flex justify-center sm:justify-start">
          <a
            href={SITE_CONFIG.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-[#111111] bg-transparent px-8 text-base font-medium text-[#111111] transition-colors duration-200 hover:bg-[#111111] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            {SITE_CONFIG.ourWork.ctaLabel}
          </a>
        </div>
      </motion.div>

      {/* Full-Screen Swipe Lightbox */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo gallery lightbox"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#111111] p-5 text-white sm:p-8"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const delta = e.changedTouches[0].clientX - touchStartX.current;
            if (delta > 50) showPrev();
            else if (delta < -50) showNext();
            touchStartX.current = null;
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-white/75 tabular-nums">
              {(lightboxIndex ?? 0) + 1} / {photos.length}
            </span>
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative my-4 flex flex-1 items-center justify-center overflow-hidden">
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              referrerPolicy="no-referrer"
              className="max-h-[74svh] max-w-full rounded-[20px] object-contain"
            />

            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous photo"
              className="absolute left-0 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 sm:inline-flex"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next photo"
              className="absolute right-0 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 sm:inline-flex"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-center justify-between gap-4 sm:hidden">
            <button
              type="button"
              onClick={showPrev}
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full border border-white/25 text-sm font-medium text-white"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              Prev
            </button>
            <button
              type="button"
              onClick={showNext}
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full border border-white/25 text-sm font-medium text-white"
            >
              Next
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
