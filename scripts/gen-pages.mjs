/* Generates one real HTML file per URL, plus the sitemap.
 *
 * The site is client-rendered, so without this every page would share a
 * single <title>. Each generated file carries its own title, description,
 * canonical and Open Graph tags — what a crawler reads before it runs any
 * JavaScript. index.html is both the home page and the template, and is
 * rewritten from PAGES.home so it can never drift from src/seo.js.
 *
 * Runs automatically before `vite build` (see package.json prebuild).
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { SITE, BRAND, EMAIL, OFFICES, PAGES, ROUTED } from '../src/seo.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const indexPath = resolve(root, 'index.html')
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/* Replacement goes through functions, never template strings: a value
   containing "$1" would otherwise be read as a capture-group reference and
   splice the matched tag into its own attribute. */
function swap(html, { title, desc, url }) {
  const put = (re, v) => { out = out.replace(re, (m, a, b) => a + v + b) }
  let out = html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(title)}</title>`)
  put(/(<meta name="description" content=")[^"]*(")/, esc(desc))
  put(/(<link rel="canonical" href=")[^"]*(")/, url)
  put(/(<meta property="og:url" content=")[^"]*(")/, url)
  put(/(<meta property="og:title" content=")[^"]*(")/, esc(title))
  put(/(<meta property="og:description" content=")[^"]*(")/, esc(desc))
  put(/(<meta name="twitter:title" content=")[^"]*(")/, esc(title))
  put(/(<meta name="twitter:description" content=")[^"]*(")/, esc(desc))
  return out
}

const ld = (o) => `  <script type="application/ld+json">\n${JSON.stringify(o, null, 2)}\n  </script>\n`
const LD_BLOCK = /\n\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/g

const organisation = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: BRAND,
  legalName: BRAND,
  url: SITE + '/',
  email: EMAIL,
  description: 'Outsourced customer support for ecommerce brands and property management companies.',
  logo: `${SITE}/images/favicon-256.png`,
  image: `${SITE}/images/og.png`,
  location: OFFICES.map((o) => ({
    '@type': 'Place',
    name: `${BRAND} — ${o.city}`,
    address: { '@type': 'PostalAddress', streetAddress: o.lines.join(', '), addressLocality: o.city },
  })),
  sameAs: [
    'https://www.instagram.com/spherecode_/',
    'https://www.linkedin.com/company/spherecode-solutions/',
    'https://www.facebook.com/profile.php?id=61594862801595',
  ],
}

const SERVICE = {
  ecommerce: ['Ecommerce customer support', 'Outsourced customer support for online stores: email, live chat, social messages and phone, covering order questions, returns, escalations and peak-season overflow.'],
  property: ['Property management answering service', 'After-hours and overflow support for property management companies: maintenance emergency triage and dispatch, tenant calls and leasing inquiries.'],
}

const written = []
const today = new Date().toISOString().slice(0, 10)

/* home first — it is also the template the others derive from */
const home = PAGES.home
/* strip the JSON-LD a previous run injected before injecting it again, or
   every build appends another copy of the Organization block to the source
   file. The routed pages below already do this; the home page did not, and
   had accumulated 100 of them. */
let tpl = swap(readFileSync(indexPath, 'utf8').replace(LD_BLOCK, ''),
  { title: home.title, desc: home.desc, url: SITE + '/' })
tpl = tpl.replace('</head>', ld(organisation) + '</head>')
writeFileSync(indexPath, tpl)
written.push('index.html')

for (const key of ROUTED) {
  const page = PAGES[key]
  const url = `${SITE}/${page.slug}/`
  let html = swap(tpl.replace(LD_BLOCK, ''), { title: page.title, desc: page.desc, url })
  let blocks = ld(organisation)
  if (SERVICE[key]) {
    const [name, description] = SERVICE[key]
    blocks += ld({
      '@context': 'https://schema.org', '@type': 'Service', name, description,
      serviceType: 'Customer support outsourcing',
      provider: { '@type': 'Organization', name: BRAND, url: SITE + '/' },
      url,
    })
  }
  html = html.replace('</head>', blocks + '</head>')
  const dir = resolve(root, page.slug)
  mkdirSync(dir, { recursive: true })
  writeFileSync(resolve(dir, 'index.html'), html)
  written.push(`${page.slug}/index.html`)
}

const PRI = { '': '1.0', ecommerce: '0.9', 'property-management': '0.9', work: '0.8', pilot: '0.8', about: '0.6', contact: '0.6', privacy: '0.3', terms: '0.3' }
const urls = [{ loc: `${SITE}/`, pri: '1.0' },
  ...ROUTED.map((k) => ({ loc: `${SITE}/${PAGES[k].slug}/`, pri: PRI[PAGES[k].slug] || '0.5' }))]
writeFileSync(resolve(root, 'public/sitemap.xml'),
`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${u.pri}</priority>
  </url>`).join('\n')}
</urlset>
`)
writeFileSync(resolve(root, 'public/robots.txt'),
`User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)

console.log('gen-pages:', written.join(', '), `+ sitemap.xml (${urls.length} urls) + robots.txt`)
