import { type FormEvent, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SITE_CONFIG, getWhatsAppBookingUrl } from '../config';

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState('');
  const [weddingDate, setWeddingDate] = useState('');
  const [city, setCity] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !city.trim()) {
      setErrorMsg('Please enter your name and wedding city.');
      return;
    }

    const parts = [
      'Hi Muhurat Wedding! I would like to check date availability.',
      `Name: ${name.trim()}`,
      weddingDate ? `Wedding Date: ${weddingDate}` : '',
      `City: ${city.trim()}`,
      message.trim() ? `Message: ${message.trim()}` : '',
    ].filter(Boolean);

    const url = getWhatsAppBookingUrl(parts.join('\n'));
    setPreparedUrl(url);

    try {
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      // Fallback link remains rendered below the submit button
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#F7F3EE] px-5 py-20 text-[#111111] sm:px-8 sm:py-24"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-2xl"
      >
        <div className="text-center">
          <h2
            className="font-serif text-[2.25rem] leading-[1.1] font-bold tracking-tight text-[#111111] sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            {SITE_CONFIG.contactSection.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#111111]/75">
            {SITE_CONFIG.contactSection.subline}
          </p>
        </div>

        {/* Big WhatsApp and Call Buttons Above the Form */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <a
            href={getWhatsAppBookingUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[52px] items-center justify-center rounded-full bg-[#B3261E] px-6 text-base font-medium text-white transition-colors duration-200 hover:bg-[#961E17] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B3261E]"
          >
            WhatsApp
          </a>
          <a
            href={SITE_CONFIG.contact.phoneHref}
            className="inline-flex h-[52px] items-center justify-center rounded-full border border-[#111111] bg-transparent px-6 text-base font-medium text-[#111111] transition-colors duration-200 hover:bg-[#111111] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            Call
          </a>
        </div>

        {/* Booking Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-8 space-y-5 rounded-[20px] bg-[#FFFFFF] p-6 sm:p-8"
        >
          <div>
            <label
              htmlFor="booking-name"
              className="block text-sm font-medium text-[#111111]"
            >
              Name *
            </label>
            <input
              id="booking-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your names"
              className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#111111]/20 bg-[#FFFFFF] px-4 py-3 text-base text-[#111111] placeholder:text-[#111111]/40 focus:border-[#B3261E] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="booking-date"
                className="block text-sm font-medium text-[#111111]"
              >
                Wedding date
              </label>
              <input
                id="booking-date"
                type="date"
                value={weddingDate}
                onChange={(e) => setWeddingDate(e.target.value)}
                className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#111111]/20 bg-[#FFFFFF] px-4 py-3 text-base text-[#111111] focus:border-[#B3261E] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="booking-city"
                className="block text-sm font-medium text-[#111111]"
              >
                City *
              </label>
              <input
                id="booking-city"
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="City or destination"
                className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#111111]/20 bg-[#FFFFFF] px-4 py-3 text-base text-[#111111] placeholder:text-[#111111]/40 focus:border-[#B3261E] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="booking-message"
              className="block text-sm font-medium text-[#111111]"
            >
              Message
            </label>
            <textarea
              id="booking-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share your events or what you are looking for"
              className="mt-1.5 w-full rounded-xl border border-[#111111]/20 bg-[#FFFFFF] px-4 py-3 text-base text-[#111111] placeholder:text-[#111111]/40 focus:border-[#B3261E] focus:outline-none"
            />
          </div>

          {errorMsg && (
            <p role="alert" className="text-base font-medium text-[#B3261E]">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            className="inline-flex h-[52px] w-full items-center justify-center rounded-full bg-[#B3261E] px-8 text-base font-medium text-white transition-colors duration-200 hover:bg-[#961E17] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B3261E]"
          >
            Check Date Availability
          </button>

          {preparedUrl && (
            <p className="text-center text-base text-[#111111]/75">
              Opening WhatsApp with your details.{' '}
              <a
                href={preparedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#B3261E] underline underline-offset-4"
              >
                Tap here if it did not open
              </a>
            </p>
          )}
        </form>
      </motion.div>
    </section>
  );
}
