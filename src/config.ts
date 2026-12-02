/**
 * ============================================================================
 * MUHURAT WEDDING — CENTRAL CONFIGURATION
 * ============================================================================
 * Edit WhatsApp number, phone, Instagram link, email, copy, FAQ answers,
 * and uploaded photo paths here.
 * ============================================================================
 */

export interface StudioPhoto {
  src: string;
  alt: string;
  objectPosition: string;
  /** Optional static zoom crop to trim outer borders on studio exports */
  cropScaleClass?: string;
}

export interface ServiceCardItem {
  id: string;
  title: string;
  description: string;
  photo: StudioPhoto;
  whatsappServiceLabel: string;
}

export interface WhyPointItem {
  title: string;
  description: string;
}

export interface ProcessStepItem {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  /** Editable placeholder answer — no invented prices */
  answer: string;
}

export const SITE_CONFIG = {
  brand: {
    name: 'Muhurat Wedding',
    navCtaLabel: 'Book',
    availability: 'Available worldwide',
  },

  contact: {
    /** WhatsApp number with country code, digits only */
    whatsappNumber: '917773977664',
    phoneHref: 'tel:+917773977664',
    phoneDisplay: '+91 77739 77664',
    instagramUrl: 'https://www.instagram.com/muhuratwedding/',
    instagramHandle: '@muhuratwedding',
    email: 'hello@muhuratwedding.com',
    whatsappPrefillMessage:
      'Hi Muhurat Wedding! We saw your work on Instagram and would like to check date availability for our wedding.',
  },

  hero: {
    eyebrow: 'WEDDING PHOTOGRAPHY & CINEMATOGRAPHY',
    headline: 'Your wedding story, told the way it felt.',
    subline:
      'Candid photos and cinematic films for couples across India and worldwide.',
    ctaLabel: 'Check Date Availability',
    proofItems: [
      '17.2K Instagram family',
      '218+ stories posted',
      'Worldwide',
    ],
    backgroundVideo:
      '/assets/aistudio/WhatsApp_Video_2026-11-23_at_11.55.11_PM_0b0517e7.mp4',
    backgroundPhoto: {
      src: '/assets/aistudio/WhatsApp_Image_2026-11-23_at_11.55.09_PM_90f1e3ce.jpeg',
      alt: 'Couple seated together on a coastal hill overlooking the ocean',
      objectPosition: '50% 24%',
    } as StudioPhoto,
  },

  /** Section 1: Our Work (8 uploaded photos + lightbox + Instagram pill button) */
  ourWork: {
    heading: 'Our Work',
    subline: 'Real celebrations captured across quiet mornings and late nights.',
    ctaLabel: 'See more on Instagram',
    photos: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-11-23_at_11.55.12_PM__1__f43f5c03.jpeg',
        alt: 'Couple raising joined hands beneath floral stone mandap',
        objectPosition: '50% 62%',
        cropScaleClass: 'scale-[1.14]',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-11-23_at_11.55.09_PM_90f1e3ce.jpeg',
        alt: 'Pre-wedding couple portrait overlooking coastal cliffs',
        objectPosition: '50% 22%',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-11-23_at_11.55.13_PM_1e06535b.jpeg',
        alt: 'Bride portrait in silk saree surrounded by falling petals',
        objectPosition: '50% 18%',
        cropScaleClass: 'scale-[1.22]',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-11-23_at_11.55.12_PM_73dbd16a.jpeg',
        alt: 'Intimate portrait of bride and groom holding hands',
        objectPosition: '50% 24%',
        cropScaleClass: 'scale-[1.22]',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-11-23_at_11.55.14_PM_d0b56772.jpeg',
        alt: 'Bridal portrait lit by warm wall sconce',
        objectPosition: '50% 22%',
        cropScaleClass: 'scale-[1.35]',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-11-23_at_11.55.12_PM__2__ec299b96.jpeg',
        alt: 'Four-frame pheras walk around the sacred fire',
        objectPosition: '50% 45%',
        cropScaleClass: 'scale-[1.06]',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-11-23_at_11.55.14_PM__1__2b1d4218.jpeg',
        alt: 'Couple namaste portrait at the close of rituals',
        objectPosition: '50% 74%',
        cropScaleClass: 'scale-[1.35]',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-11-23_at_11.55.11_PM_d894d168.jpeg',
        alt: 'Couple standing beneath the stone mandap',
        objectPosition: '50% 92%',
        cropScaleClass: 'scale-[1.65]',
      },
    ] as StudioPhoto[],
  },

  /** Section 2: What We Do (4 clean cards) */
  whatWeDo: {
    heading: 'What We Do',
    subline: 'Focused coverage built around real emotions and natural light.',
    cards: [
      {
        id: 'wedding-photography',
        title: 'Wedding Photography',
        description:
          'Unscripted rituals, quiet family glances, and timeless couple portraits.',
        whatsappServiceLabel: 'Wedding Photography',
        photo: {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-23_at_11.55.12_PM__1__f43f5c03.jpeg',
          alt: 'Wedding Photography under a floral mandap',
          objectPosition: '50% 60%',
          cropScaleClass: 'scale-[1.14]',
        },
      },
      {
        id: 'wedding-cinematography',
        title: 'Wedding Cinematography',
        description:
          'Story-led wedding films crafted with real audio, vows, and warmth.',
        whatsappServiceLabel: 'Wedding Cinematography',
        photo: {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-23_at_11.55.12_PM_73dbd16a.jpeg',
          alt: 'Wedding Cinematography couple frame',
          objectPosition: '50% 24%',
          cropScaleClass: 'scale-[1.22]',
        },
      },
      {
        id: 'pre-wedding-shoots',
        title: 'Pre-Wedding Shoots',
        description:
          'Relaxed outdoor sessions where you simply spend an afternoon together.',
        whatsappServiceLabel: 'Pre-Wedding Shoots',
        photo: {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-23_at_11.55.09_PM_90f1e3ce.jpeg',
          alt: 'Pre-Wedding Shoot overlooking coastal cliffs',
          objectPosition: '50% 24%',
        },
      },
      {
        id: 'reels-teasers',
        title: 'Reels & Teasers',
        description:
          'Fast, high-energy vertical edits ready to share right after your events.',
        whatsappServiceLabel: 'Reels & Teasers',
        photo: {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-23_at_11.55.13_PM_1e06535b.jpeg',
          alt: 'Bridal portrait frame for Reels and Teasers',
          objectPosition: '50% 18%',
          cropScaleClass: 'scale-[1.22]',
        },
      },
    ] as ServiceCardItem[],
  },

  /** Section 3: Why Couples Choose Us (no icons) */
  whyChooseUs: {
    heading: 'Why Couples Choose Us',
    subline: 'We keep our presence light so your celebration stays yours.',
    points: [
      {
        title: 'Candid, not staged',
        description:
          'We stay observant in the room instead of interrupting real moments for stiff poses.',
      },
      {
        title: 'Cinematic films, not just clips',
        description:
          'Every edit is paced around your voices, family warmth, and the rhythm of your wedding.',
      },
      {
        title: 'We travel anywhere',
        description:
          'Based in India and available for intimate and destination weddings worldwide.',
      },
    ] as WhyPointItem[],
  },

  /** Section 4: How It Works */
  howItWorks: {
    heading: 'How It Works',
    subline: 'Three simple steps from your first message to delivery.',
    steps: [
      {
        number: '1',
        title: 'Message us your date.',
        description:
          'Tap to open WhatsApp and share your wedding dates, city, and celebrations.',
      },
      {
        number: '2',
        title: 'We plan your shoot together.',
        description:
          'We align on your schedule, lighting windows, and custom coverage details.',
      },
      {
        number: '3',
        title: 'Get your photos and film delivered.',
        description:
          'Receive your curated gallery, reels, and wedding film crafted to last.',
      },
    ] as ProcessStepItem[],
    ctaLabel: 'Check Date Availability',
  },

  /** Section 5: Dark Quote CTA Section */
  darkCta: {
    quote: 'Dates fill up fast. Check yours today.',
    ctaLabel: 'Check Date Availability',
  },

  /** Section 6: Questions (Editable FAQ placeholders — no invented prices) */
  faq: {
    heading: 'Questions',
    subline: 'Quick answers before you message us.',
    items: [
      {
        id: 'faq-book',
        question: 'How do I book?',
        answer:
          '[Editable placeholder] Message us on WhatsApp with your wedding dates and city. Once we confirm availability and share your custom quote, a booking retainer secures your dates.',
      },
      {
        id: 'faq-travel',
        question: 'Do you travel for weddings?',
        answer:
          '[Editable placeholder] Yes. We shoot weddings across India and are available worldwide for destination celebrations.',
      },
      {
        id: 'faq-delivery',
        question: 'How long until I get photos and the film?',
        answer:
          '[Editable placeholder] Edit this timeline to match your studio workflow—for example, preview photos within days and full gallery and film delivery within your studio turnaround window.',
      },
      {
        id: 'faq-package',
        question: 'What is included in a package?',
        answer:
          '[Editable placeholder] Packages are tailored to your number of days and events, covering candid photography, cinematography, reels, and optional heirloom albums. Message us for a custom quote.',
      },
      {
        id: 'faq-films',
        question: 'Can I see full wedding films?',
        answer:
          '[Editable placeholder] Yes. Message us on WhatsApp and we will share private links to recent full wedding films matching your celebration style.',
      },
    ] as FaqItem[],
  },

  /** Section 7: Contact Form */
  contactSection: {
    heading: 'Check Date Availability',
    subline: 'Message us directly or fill in your wedding details below.',
  },

  mobileBar: {
    whatsappLabel: 'WhatsApp',
    callLabel: 'Call',
  },
};

export function getWhatsAppBookingUrl(customMessage?: string): string {
  const digits = SITE_CONFIG.contact.whatsappNumber.replace(/\D/g, '');
  const message = customMessage ?? SITE_CONFIG.contact.whatsappPrefillMessage;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
