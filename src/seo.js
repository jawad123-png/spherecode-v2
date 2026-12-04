/* =====================================================================
   Page-level SEO copy — ONE source of truth.

   Read at runtime by src/ui/divisions.jsx (so the FAQ and H1 rendered on
   a page come from here) and at build time by scripts/gen-pages.mjs (so
   the <title>, description, canonical, Open Graph and FAQPage structured
   data in each generated HTML file come from here too). Editing a line
   here updates the page and its <head> together.

   Keep titles ~60 characters and descriptions ~155, or Google truncates.
   ===================================================================== */

export const SITE = 'https://spherecode.dev'
export const BRAND = 'SphereCode Solutions'

export const HOME = {
  slug: '',
  title: 'SphereCode Solutions \u2014 Web Development, BPO & Virtual Assistants',
  desc: 'SphereCode Solutions \u2014 websites and custom systems, dedicated offshore support teams, and vetted virtual assistants. Offices in Peshawar and Islamabad.',
  h1: 'SphereCode Solutions \u2014 web development, BPO services and virtual assistants',
}

/* Standalone pages that are not one of the three divisions. */
export const ABOUT = {
  slug: 'about',
  title: 'About SphereCode Solutions | Founded in Peshawar',
  desc: 'SphereCode Solutions was founded by Jawad Ahmad in 2025, growing from freelance work into a team of 20-30 across web development, BPO and virtual assistants.',
  h1: 'About SphereCode Solutions \u2014 founded by Jawad Ahmad in Peshawar, Pakistan',
  faq: [
    ['Who founded SphereCode Solutions?',
     'Jawad Ahmad founded SphereCode Solutions in 2025, after working independently as a freelancer. What began as one person taking on client work is now a team running three divisions.'],
    ['Where is SphereCode Solutions based?',
     'Two offices in Pakistan: Saddar, Peshawar, and Crown Plaza, F-11 Markaz, Islamabad. Both serve clients worldwide, with shift patterns arranged around each client\u2019s time zone.'],
    ['How big is the team?',
     'Between 20 and 30 people as of 2026, across web development, BPO services and virtual assistants. The company has been operating with a full team since early 2026.'],
    ['What does SphereCode Solutions do?',
     'Three things: builds websites and custom systems, runs outsourced business processes such as customer support and sales, and places managed virtual assistants.'],
  ],
}

export const CAREERS = {
  slug: 'careers',
  title: 'Careers at SphereCode Solutions | Peshawar & Islamabad',
  desc: 'Join SphereCode Solutions in Peshawar or Islamabad. We went from one freelancer in 2025 to a team of 20-30 across web development, BPO services and virtual assistants.',
  h1: 'Careers at SphereCode Solutions \u2014 jobs in Peshawar and Islamabad, Pakistan',
  faq: [
    ['Is SphereCode Solutions hiring?',
     'We review applications on a rolling basis across all three divisions \u2014 web development, BPO services and virtual assistants. Send your CV even when no specific role is listed.'],
    ['Where is the job based?',
     'We have two offices: Saddar in Peshawar, and F-11 Markaz in Islamabad. Roles supporting clients in other time zones may involve shift work, which is always stated up front.'],
    ['What is the team like?',
     'Small and growing. The company started in 2025 with one person and now runs 20 to 30 people, so individual work is visible rather than lost in a department.'],
    ['How do I apply?',
     'Send your details through the form on this page, including a link to your CV or portfolio. We reply to every application.'],
  ],
}

export const AICONTENT = {
  slug: 'ai-content',
  title: 'AI Content Writing Services | SphereCode Solutions',
  desc: 'AI-drafted, human-edited content at volume: product descriptions, blog posts, landing page copy, social and ad creative. For any business that needs content fast.',
  h1: 'AI content writing services \u2014 product descriptions, blogs and landing page copy',
  faq: [
    ['What kind of content do you produce?',
     'Product descriptions and category copy, blog and article content, landing page copy, social posts and ad creative, plus email and newsletter copy. Any industry, not only e-commerce.'],
    ['Is it purely AI generated?',
     'No. AI does the drafting, which is what makes volume and speed possible, and a person edits every piece before it reaches you — for accuracy, brand voice and anything the model got wrong. Unedited AI output is not something we would put our name on.'],
    ['Will AI content hurt my search rankings?',
     'Google does not penalise content for being AI-assisted; it penalises unhelpful, low-quality content however it was made. That is exactly why we edit rather than publish raw output, and why we will not take on work where volume is the only goal.'],
    ['How much content can you turn around?',
     'Volume is the point. Hundreds of product descriptions in days rather than weeks is normal. Turnaround depends on how much research each piece needs, which we agree before starting.'],
    ['How is it priced?',
     'Per piece or per batch, depending on length and how much research is involved. Send us a sample of what you need and we will quote against it.'],
  ],
}

/* Cold-email landing page. Light themed and outside the division system —
   see src/ui/Landing.jsx. */
export const LANDING = {
  slug: 'ecommerce-customer-care',
  title: 'E-Commerce Customer Care from $6/hr | SphereCode Solutions',
  desc: 'Dedicated customer care for online stores. Email, chat and DMs answered in your brand voice inside your own helpdesk, from $6 an hour. Pilot week available.',
  h1: 'E-commerce customer care outsourcing for online stores',
  faq: [
    ['How much does e-commerce customer care cost?',
     'From $6 to $9 per agent hour, all in. The spread depends on hours covered, how specialised the work is, languages needed and how much quality scoring you want. There are no recruitment fees, training charges or per-ticket costs.'],
    ['Which helpdesks do you work in?',
     'Gorgias, Zendesk, Freshdesk, Shopify Inbox, Intercom and Re:amaze among others. We work inside whatever you already use, so nothing is migrated.'],
    ['Can we try it before committing?',
     'Yes. A one-week pilot at a reduced rate on one real channel, with daily reporting and a review at the end. It is a paid pilot rather than a free trial.'],
    ['Do you handle social media DMs?',
     'Yes — Instagram and Facebook DMs, WhatsApp, live chat and email, plus order tracking, returns, refunds and pre-sales questions.'],
    ['How quickly can the team start?',
     'Usually within two weeks. Scoping and the playbook take two to three days, then training agents on your tools and tone before they touch a live customer.'],
  ],
}

export const PAGES = [
  {
    key: 'web',
    slug: 'web',
    title: 'Web & Mobile App Development Agency | SphereCode Solutions',
    desc: 'SphereCode Solutions builds custom websites, Shopify stores, mobile apps for iOS and Android, and web apps that convert. Most projects live in 7-14 days.',
    h1: 'SphereCode Solutions \u2014 web development, mobile apps and Shopify stores',
    faq: [
      ['How much does a website cost?',
       'Most clients invest between $1,000 and $3,000. Launch starts at $1,000 for up to 3 pages, Growth at $2,000 for e-commerce or booking systems, and Scale+ at $4,000 for advanced custom builds.'],
      ['How long does it take to build a website?',
       'Most projects go live in 7 to 14 days. You see a working design in Figma and approve every page before a single line of code is written.'],
      ['Do you build Shopify stores and handle migrations?',
       'Yes. We build custom Shopify themes and migrate from WooCommerce, Wix or Squarespace with zero downtime and every SEO ranking preserved.'],
      ['Do you build mobile apps?',
     'Yes. We build cross-platform iOS and Android apps from a single codebase, along with the APIs, admin panels and reporting behind them.'],
    ['Can you build custom web apps, not just websites?',
       'Yes. We build full systems — client portals, dashboards, booking and internal tools with auth, roles, reporting and backups, including clinic and practice management platforms.'],
    ],
  },
  {
    key: 'bpo',
    slug: 'bpo',
    title: 'BPO Services & Offshore Teams | SphereCode Solutions',
    desc: 'SphereCode Solutions runs dedicated offshore teams for customer support, sales and back-office. Your tools, your SLAs, a named team lead. Live in 14 days.',
    h1: 'SphereCode Solutions \u2014 BPO services and dedicated offshore support teams',
    faq: [
      ['What is BPO and what can you take over?',
       'Business process outsourcing means we run a process for you with our own staff. We cover customer support, inbound and outbound sales, back-office and data work, technical helpdesk, finance admin, and QA and reporting.'],
      ['How is a pod priced?',
       'Per seat, per month, scoped to your volumes, hours, language and skill level. Because those vary so widely we quote against your actual requirements rather than publishing a rate.'],
      ['Can we try it before committing to headcount?',
       'Yes. We run a one-week pilot at a reduced rate on one real process, with daily reporting and a results review on day five. It is a paid pilot, not a free trial.'],
      ['How quickly can a team be live?',
       'Most pods are live in 14 days: scope and SLAs in days 0 to 3, recruiting and training days 3 to 12, then the pilot week.'],
      ['Is the team dedicated to us or shared?',
       'Dedicated. Your agents work only on your account, inside your CRM and helpdesk, to your scripts. Every pod of five or more comes with a named team lead.'],
    ],
  },
  {
    key: 'va',
    slug: 'virtual-assistants',
    title: 'Hire a Vetted Virtual Assistant | SphereCode Solutions',
    desc: 'SphereCode Solutions matches you with vetted virtual assistants for admin, inbox, calendar and bookkeeping. Shortlisted in 72 hours, 20 free trial hours.',
    h1: 'SphereCode Solutions \u2014 virtual assistant services for admin, inbox and calendar',
    faq: [
      ['How much does a virtual assistant cost?',
       'Priced monthly on hours and skill level, from part-time at 20 hours a week through full-time at 40 hours to a small team of specialised assistants. We quote against your actual task list, with no recruitment fee and no lock-in.'],
      ['How long does it take to get matched?',
       'We shortlist candidates within 72 hours of your task-audit call. You interview two or three matched assistants and you choose.'],
      ['Is there a free trial?',
       'Yes. 20 free hours across five working days on real work. No card required, and everything your assistant produces is yours to keep either way.'],
      ['What can a virtual assistant actually do?',
       'Inbox and calendar management, customer service, social media and content scheduling, bookkeeping and invoice chasing, research and lead generation, plus general executive assistant work.'],
      ['What happens if the assistant is not a good fit?',
       'We replace them at no cost. We handle training, quality checks and cover, and a backup assistant is trained on your account so holidays and sick days do not land back on you.'],
    ],
  },
]
