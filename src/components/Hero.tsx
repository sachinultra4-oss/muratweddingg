import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SITE_CONFIG, getWhatsAppBookingUrl } from '../config';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [videoFailed, setVideoFailed] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || videoFailed || prefersReducedMotion) return;

    videoEl.defaultMuted = true;
    videoEl.muted = true;

    const playPromise = videoEl.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        setVideoFailed(true);
      });
    }
  }, [videoFailed, prefersReducedMotion]);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#111111] text-white"
    >
      {/* Background Wedding Film (with Portrait Fallback) */}
      <div className="absolute inset-0 overflow-hidden">
        {!videoFailed && !prefersReducedMotion ? (
          <video
            ref={videoRef}
            src={SITE_CONFIG.hero.backgroundVideo}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster={SITE_CONFIG.hero.backgroundPhoto.src}
            onError={() => setVideoFailed(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : !imgFailed ? (
          <img
            src={SITE_CONFIG.hero.backgroundPhoto.src}
            alt={SITE_CONFIG.hero.backgroundPhoto.alt}
            loading="eager"
            decoding="sync"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            style={{
              objectPosition: SITE_CONFIG.hero.backgroundPhoto.objectPosition,
            }}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full bg-[#111111]" />
        )}

        {/* Top subtle vignette for glass navbar contrast + Bottom dark gradient for text readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent"
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-28 pt-24 sm:px-8 sm:pb-16">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-white/85">
            {SITE_CONFIG.hero.eyebrow}
          </p>

          <h1
            className="mt-3 font-serif text-[2.375rem] leading-[1.08] font-bold tracking-[-0.015em] text-white sm:text-5xl lg:text-6xl"
            style={{ textWrap: 'balance' }}
          >
            {SITE_CONFIG.hero.headline}
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
            {SITE_CONFIG.hero.subline}
          </p>

          <div className="mt-7">
            <a
              href={getWhatsAppBookingUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[52px] w-full items-center justify-center rounded-full bg-[#B3261E] px-8 text-base font-medium text-white transition-colors duration-200 hover:bg-[#961E17] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
            >
              {SITE_CONFIG.hero.ctaLabel}
            </a>
          </div>

          {/* 3 Small Proof Items */}
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-white/80">
            {SITE_CONFIG.hero.proofItems.map((item, idx) => (
              <span key={item} className="inline-flex items-center gap-3">
                {idx > 0 && (
                  <span aria-hidden="true" className="text-white/45">
                    ·
                  </span>
                )}
                <span>{item}</span>
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
