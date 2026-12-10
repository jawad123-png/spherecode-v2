# SphereCode v2 — sandbox

A duplicate of the live SphereCode v2 project, kept apart from it so the site
can be rebuilt without any risk to what is deployed.

**This repository has no git remote.** Nothing in here can reach the
repository that builds spherecode.dev, however hard anyone tries to push it.
Adding a remote is the only way to change that, and it should be a deliberate
decision rather than an accident.

```bash
npm install          # or: ln -s ../SphereCode-v2/node_modules node_modules
npm run dev          # http://localhost:5173
npm run build        # static output in dist/
npm run preview
```

## History

Two commits, on purpose, so the change is readable as a diff:

| | |
| --- | --- |
| **1. Snapshot of the live site** | v2 exactly as it stood — three divisions: web and mobile, BPO, virtual assistants, plus the blog, careers and AI-content pages. |
| **2. The support-only rebuild** | What the site becomes: one service, two industries. |

`git diff HEAD~1 HEAD` is the whole change.

## What the rebuild does

One service — outsourced customer support — sold to two industries.

| Route | |
| --- | --- |
| `/` | Home |
| `/ecommerce/` | Ecommerce and Shopify, including the AI + people offer |
| `/property-management/` | After-hours and overflow line |
| `/pilot/` | The paid pilot week |
| `/about/`, `/contact/` | |
| `/privacy/`, `/terms/` | Legal — **not yet reviewed by a lawyer** |

Web and mobile development, virtual assistants, AI content, careers and the
blog are gone. `public/_redirects` 301s every one of those URLs so no existing
link breaks, and `/ecommerce-customer-care` points at `/ecommerce/`.

Three.js and the three `@react-three/*` packages are gone with them —
dependencies are now react and react-dom only.

`npm run build` runs `scripts/gen-pages.mjs` first, which writes one HTML file
per route with its own title, description, canonical, Open Graph tags and
JSON-LD, plus `sitemap.xml` and `robots.txt`. Page metadata lives in one place,
`src/seo.js`.

## Rules the copy is held to

Deliberate. Breaking one needs a decision, not an edit.

- **No invented statistics, testimonials, client logos or case studies.** The
  dashboard panels carry made-up figures because they are a picture of an
  interface, not a measured result — so every place one appears is labelled
  "Example dashboard · illustrative numbers". Keep that label with the panel.
- **No pricing** until real numbers are agreed.
- **No country named as a target market.** Pakistan appears once, in the
  ecommerce FAQ, because that is where the team is — not who it sells to.
- **AI** or **AI agent**, never "chatbot". Never a claim that we built our own
  model: the FAQ says the opposite outright. No resolution-rate promise.
- Property management is a people service. It has no AI offer, which is why
  `<Hero>` only splits answers between AI and the team on pages that pass
  `aiSplit`.

## Animation

Every animated element settles into its **CSS default**, and JavaScript opts it
*into* the animation once it knows frames are coming and motion is wanted. A
stalled observer, a script error or `prefers-reduced-motion` therefore leaves
content visible rather than stranded. If you add motion, follow the same shape —
the reverse has broken this page twice.

## Before any of this goes live

- [ ] `CALENDLY` in `src/seo.js` is empty, so every "Book a call" falls back to
      the contact page.
- [ ] Real photographs for the team and office placeholders.
- [ ] Written agreement from FAHHM, Surkhab and Frontier Windows to be named.
- [ ] A lawyer on `/privacy/` and `/terms/`.
- [ ] Decide what happens to the blog: it is 301'd to the homepage today, which
      throws away whatever search traffic those posts had.

Image licences and attributions: `CREDITS.md`.
