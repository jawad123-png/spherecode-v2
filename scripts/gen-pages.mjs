/* Generates one real HTML entry per division, plus the sitemap.
 *
 * The site is a client-rendered SPA, so without this every division shares
 * a single URL and a single <title> — and one page cannot rank for three
 * different service categories at once. Each generated file carries its own
 * title, description, canonical, Open Graph and FAQPage data, which is what
 * a crawler reads before it runs any JavaScript.
 *
 * index.html is the template and the home page; subpages are derived from it
 * so they can never drift. Output dirs are generated, not committed.
 * Runs automatically before `vite build` (see package.json).
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { SITE, BRAND, HOME, PAGES, ABOUT, CAREERS, AICONTENT, LANDING } from '../src/seo.js'
import { POSTS } from '../src/blog.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const indexPath = resolve(root, 'index.html')
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/* Replacements go through functions, never template strings. A copy value
   containing "$15,000" would otherwise be read as a capture-group reference
   ($1) and splice the matched tag back into its own attribute, producing
   unparseable HTML. */
function swap(html, { title, desc, url }) {
  const put = (re, value) => { out = out.replace(re, (m, a, b) => a + value + b) }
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

function faqLd(page, url) {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': url + '#faq',
    mainEntity: page.faq.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }, null, 2)
}

function breadcrumbLd(page, url) {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: BRAND, item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: page.title.split('|')[0].trim(), item: url },
    ],
  }, null, 2)
}

/* index.html is both the home page and the template for the others, so apply
   HOME to it FIRST and write it back. Previously its tags were maintained by
   hand and silently drifted out of step with src/seo.js — the home title kept
   an old brand name while every subpage had the new one. */
const tpl = swap(readFileSync(indexPath, 'utf8'), { title: HOME.title, desc: HOME.desc, url: SITE + '/' })
writeFileSync(indexPath, tpl)

const written = ['index.html']
for (const page of [...PAGES, ABOUT, CAREERS, AICONTENT, LANDING]) {
  const url = `${SITE}/${page.slug}/`   // trailing slash: that is what Netlify serves 200 on
  let html = swap(tpl, { title: page.title, desc: page.desc, url })
  html = html.replace('</head>', `  <script type="application/ld+json">\n${faqLd(page, url)}\n  </script>\n  <script type="application/ld+json">\n${breadcrumbLd(page, url)}\n  </script>\n</head>`)
  const dir = resolve(root, page.slug)
  if (page.slug === LANDING.slug) {
    html = html.replace('<meta name="theme-color" content="#04070f" />', '<meta name="theme-color" content="#fdfbf7" />')
  }
  mkdirSync(dir, { recursive: true })
  writeFileSync(resolve(dir, 'index.html'), html)
  written.push(`${page.slug}/index.html`)
}

/* ---- blog ---- */
const BLOG_INDEX = {
  slug: 'blog',
  title: 'Blog | SphereCode Solutions',
  desc: 'Practical writing on outsourcing, web development, virtual assistants and AI content from the team at SphereCode Solutions.',
}
{
  const url = `${SITE}/blog/`
  let html = swap(tpl, { title: BLOG_INDEX.title, desc: BLOG_INDEX.desc, url })
  mkdirSync(resolve(root, 'blog'), { recursive: true })
  writeFileSync(resolve(root, 'blog/index.html'), html)
  written.push('blog/index.html')
}
for (const post of POSTS) {
  const url = `${SITE}/blog/${post.slug}/`
  let html = swap(tpl, { title: `${post.title} | SphereCode Solutions`, desc: post.desc, url })
  const article = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.desc,
    datePublished: post.date,
    dateModified: post.date,
    author: { '@type': 'Organization', name: BRAND, url: SITE + '/' },
    publisher: { '@type': 'Organization', name: BRAND, url: SITE + '/' },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    articleSection: post.tag,
  }, null, 2)
  html = html.replace('</head>', `  <script type="application/ld+json">\n${article}\n  </script>\n</head>`)
  mkdirSync(resolve(root, 'blog', post.slug), { recursive: true })
  writeFileSync(resolve(root, 'blog', post.slug, 'index.html'), html)
  written.push(`blog/${post.slug}/index.html`)
}

const today = new Date().toISOString().slice(0, 10)
const urls = [{ loc: `${SITE}/`, pri: '1.0' }, ...PAGES.map((p) => ({ loc: `${SITE}/${p.slug}/`, pri: '0.9' })),
  { loc: `${SITE}/${ABOUT.slug}/`, pri: '0.7' },
  { loc: `${SITE}/${CAREERS.slug}/`, pri: '0.6' },
  { loc: `${SITE}/${AICONTENT.slug}/`, pri: '0.8' },
  { loc: `${SITE}/${LANDING.slug}/`, pri: '0.9' },
  { loc: `${SITE}/blog/`, pri: '0.7' },
  ...POSTS.map((b) => ({ loc: `${SITE}/blog/${b.slug}/`, pri: '0.6', lastmod: b.date }))]
writeFileSync(resolve(root, 'public/sitemap.xml'),
`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod || today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${u.pri}</priority>
  </url>`).join('\n')}
</urlset>
`)

console.log('gen-pages:', written.join(', '), '+ sitemap.xml (' + urls.length + ' urls)')
