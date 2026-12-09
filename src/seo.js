/* =====================================================================
   Page metadata — one source of truth.

   Read at runtime by the React pages and at build time by
   scripts/gen-pages.mjs, which writes each page's <head>, structured data
   and sitemap entry. Change a line here and the page and its metadata
   move together.

   Copy rules in force: no invented statistics, clients or testimonials;
   no pricing; no country or region named anywhere.
   Titles ~60 characters, descriptions ~155.
   ===================================================================== */

export const SITE = 'https://spherecode.dev'
export const BRAND = 'SphereCode Solutions'
export const EMAIL = 'contact@spherecode.dev'
export const PHONE = '+92 325 0827062'
export const OFFICES = [
  { city: 'Islamabad', lines: ['Office No. 17, Crown Plaza', 'F-11 Markaz'] },
  { city: 'Peshawar', lines: ['Cantonment Executive Office, Shopping Plaza', 'A-Road Arbab Rd, Saddar'] },
]

/* ---- BOOKING LINK ----------------------------------------------------
   Paste the Calendly URL here and every "Book a call" button on the site
   points at it. While it is empty the buttons fall back to the contact
   page, so nothing links to a dead URL.
   --------------------------------------------------------------------- */
export const CALENDLY = ''

/* Real customer-care clients, named with their permission.
   Names only — no logos, no invented quotes, no claimed results. */
export const CLIENTS = [
  { name: 'FAHHM', url: 'https://fahhm.co' },
  { name: 'Surkhab', url: 'https://surkhab.store' },
  { name: 'Frontier Windows', url: 'https://frontierwindows.co.uk' },
]

export const PAGES = {
  home: {
    slug: '',
    title: 'SphereCode Solutions — Customer support, handled',
    desc: 'Outsourced customer support for ecommerce brands and property management companies. A trained team inside your own tools. Start with a paid pilot week.',
    h1: 'Outsourced customer support for ecommerce and property management',
  },
  ecommerce: {
    slug: 'ecommerce',
    title: 'Ecommerce Customer Support | SphereCode Solutions',
    desc: 'The human team behind your AI agent and helpdesk. Email, chat, social DMs, WhatsApp and phone — order questions, returns, escalations and peak-season overflow.',
    h1: 'Customer support for ecommerce and Shopify brands',
  },
  property: {
    slug: 'property-management',
    title: 'Customer Support for Property Management Companies | SphereCode',
    desc: 'Every resident and prospect answered \u2014 evenings, weekends and the 2pm rush. Your dedicated team, working your hours, inside your property management software.',
    h1: 'Every resident and prospect answered. Evenings, weekends, and the 2pm rush.',
  },
  pilot: {
    slug: 'pilot',
    title: 'The Pilot Week | SphereCode Solutions',
    desc: 'A reduced-rate paid pilot week on one real queue. What we need from you, what happens day by day, and what you get at the end. Not a free trial.',
    h1: 'How the pilot week works',
  },
  about: {
    slug: 'about',
    title: 'About SphereCode Solutions',
    desc: 'Who we are, where we work from, and how we hire, train and quality-check the agents who answer on your behalf.',
    h1: 'About SphereCode Solutions',
  },
  contact: {
    slug: 'contact',
    title: 'Contact SphereCode Solutions',
    desc: 'Book a call, email us, or write to one of our two offices. We reply within one working day.',
    h1: 'Contact SphereCode Solutions',
  },
  privacy: {
    slug: 'privacy',
    title: 'Privacy Policy | SphereCode Solutions',
    desc: 'How SphereCode Solutions collects, uses and protects personal data, including data handled on behalf of our clients.',
    h1: 'Privacy policy',
  },
  terms: {
    slug: 'terms',
    title: 'Terms of Service | SphereCode Solutions',
    desc: 'The terms that apply to the SphereCode Solutions website and to support services delivered under a signed agreement.',
    h1: 'Terms of service',
  },
}

/* Routed pages in nav order. Home is handled separately. */
export const ROUTED = ['ecommerce', 'property', 'pilot', 'about', 'contact', 'privacy', 'terms']

/* Service pages that no longer exist. 301 to the homepage. */
export const GONE = [
  '/web', '/virtual-assistants', '/ai-content', '/bpo',
  '/careers', '/blog', '/ecommerce-customer-care',
]
