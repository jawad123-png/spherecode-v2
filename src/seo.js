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
]

/* ---- BOOKING LINK ----------------------------------------------------
   Paste the Calendly URL here and every "Book a call" button on the site
   points at it. While it is empty the buttons fall back to the contact
   page, so nothing links to a dead URL.
   --------------------------------------------------------------------- */
/* Real customer-care clients, named with their permission.
   Names only — no logos, no invented quotes, no claimed results. */
export const CLIENTS = [
  { name: 'FAHHM', url: 'https://fahhm.co' },
  { name: 'Surkhab', url: 'https://surkhab.store' },
  { name: 'Frontier Windows', url: 'https://frontierwindows.co.uk' },
]

/* ---- SOCIAL ----------------------------------------------------------
   The one place these live. The footer renders them and gen-pages.mjs puts
   the same list into every page's organisation JSON-LD as `sameAs`, so a
   profile that moves is corrected once here rather than in three files.
   Facebook's canonical URL is used rather than the profile.php form, which
   only 301s to it. --------------------------------------------------- */
export const SOCIAL = [
  { key: 'instagram', name: 'Instagram', url: 'https://www.instagram.com/spherecode_/' },
  { key: 'linkedin', name: 'LinkedIn', url: 'https://www.linkedin.com/company/spherecode-solutions/' },
  { key: 'facebook', name: 'Facebook', url: 'https://www.facebook.com/people/SphereCode-Solutions/61594862801595/' },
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
    desc: 'Outsourced customer support for ecommerce brands. Email, live chat, Instagram, WhatsApp and phone in one queue, answered inside the helpdesk you already use, in your name.',
    h1: 'Your store never closes. Neither should the inbox.',
  },
  property: {
    slug: 'property-management',
    title: 'Customer Support for Property Management Companies | SphereCode',
    desc: 'Outsourced customer support for property managers: resident, maintenance and leasing support by phone, email, text and chat, 24/7, inside your software.',
    h1: 'Every resident and prospect answered. Evenings, weekends, and the 2pm rush.',
  },
  work: {
    slug: 'work',
    title: 'Work We Already Run | SphereCode Solutions',
    desc: 'Three customer support accounts we run today, named with their permission: a Shopify store, a home improvement manufacturer and a property management firm.',
    h1: 'Three accounts, running right now',
  },
  pilot: {
    slug: 'pilot',
    title: 'The Pilot Week | SphereCode Solutions',
    desc: 'A reduced-rate paid pilot week on one real queue. What we need from you, what happens day by day, and what you get at the end.',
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
  software: {
    slug: 'software',
    title: 'Software Development | SphereCode Solutions',
    desc: 'Operations software, clinic systems, dashboards, Shopify storefronts and AI inside your own channels — built for the companies whose customers we answer for, and for companies who just need the software.',
    h1: 'We build the software our clients run on',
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
export const ROUTED = ['ecommerce', 'property', 'software', 'work', 'pilot', 'about', 'contact', 'privacy', 'terms']

/* Service pages that no longer exist. 301 to the homepage. */
/* /web is no longer here: it used to 301 to the homepage because we had
   stopped selling development. We sell it again, so it goes to /software/,
   which is what somebody following that old link was looking for. */
export const GONE = [
  '/virtual-assistants', '/ai-content', '/bpo',
  '/careers', '/blog', '/ecommerce-customer-care',
]
