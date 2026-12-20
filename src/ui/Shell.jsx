import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { BRAND, EMAIL, PHONE, OFFICES, SOCIAL, PAGES, CLIENTS } from '../seo.js'
import { BOOKING_URL } from '../config.js'
import { IArrow, IChevron, IBox, IKey, IClock, IChat,
         IInstagram, ILinkedIn, IFacebook } from './Icons.jsx'

export const BASE = import.meta.env.BASE_URL
export const href = (k) => BASE + (PAGES[k].slug ? PAGES[k].slug + '/' : '')

/* One source of truth: src/config.js. While BOOKING_URL is empty every
   "Book a call" falls back to the contact page, so no button on the site can
   point at a dead URL. */
export const bookHref = () => BOOKING_URL || href('contact')
export const bookAttrs = () => (BOOKING_URL ? { target: '_blank', rel: 'noopener' } : {})

/* One accent per industry. Page() writes it to <html data-acc>, which is where
   the stylesheet reads --acc-rgb from — so a whole page re-skins in one line. */
const ACCENTS = { ecommerce: 'ecommerce', property: 'property' }

/* ------------------------------------------------------------------- mark */
/* The real SphereCode emblem, redrawn as vector so it stays crisp at 31px and
   can take the page's own background in its knockout halo. Every figure is
   measured off public/images/spherecode-logo.png rather than eyeballed:
   the ring, the vertical torus, the orbit it is threaded through, the
   four-point star and the bead riding the orbit. The wordmark stays live text
   — it has to match the nav's own font and invert with it, which a flat image
   cannot do, and it keeps the name selectable and searchable. */
export function Logo({ className = '' }) {
  /* three instances of this render on one page (bar, drawer, footer) and an
     SVG gradient is addressed by id, so the ids have to be per-instance or
     the document carries duplicates. */
  const uid = useId().replace(/:/g, '')
  const g = (n) => `sc-${uid}-${n}`
  return (
    <a className={('logo ' + className).trim()} href={BASE} aria-label={`${BRAND} — home`}>
      <svg className="logo-mark" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={g('r')} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#5576F9" />
            <stop offset=".5" stopColor="#A66BDF" />
            <stop offset="1" stopColor="#FF69C3" />
          </linearGradient>
          <linearGradient id={g('t')} x1=".2" y1="0" x2=".8" y2="1">
            <stop offset="0" stopColor="#D7AEEA" />
            <stop offset=".45" stopColor="#7FD6E6" />
            <stop offset="1" stopColor="#5B33B4" />
          </linearGradient>
          <linearGradient id={g('o')} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#79C8B2" />
            <stop offset=".55" stopColor="#B9B2EE" />
            <stop offset="1" stopColor="#7367D4" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="30" fill="none"
                stroke={`url(#${g('r')})`} strokeWidth="1.17" />
        {/* the torus is a donut, not a stroke: its inner void sits left of the
            outer one, which is what gives the right wall its weight */}
        <path d="M32.78 8.16a6.48 23.06 0 1 0 .01 0z M32 12.31a4.66 18.65 0 1 1 -.01 0z"
              fillRule="evenodd" fill={`url(#${g('t')})`} />
        <ellipse cx="32.78" cy="31.61" rx="23.32" ry="3.89" fill="none"
                 stroke={`url(#${g('o')})`} strokeWidth="1.68" />
        {/* star and bead sit in front, so they carry a hairline of whatever is
            behind the logo — on paper, on the dark band, over the cover photo */}
        <path d="M22.41 21.25 Q22.96 29.38 31.21 29.93 Q22.96 30.48 22.41 38.61
                 Q21.86 30.48 11.31 29.93 Q21.86 29.38 22.41 21.25Z"
              fill="#5B46E8" stroke="var(--logo-bg,#FAF9F6)" strokeWidth="1.1"
              paintOrder="stroke" />
        <circle cx="15.16" cy="34.07" r="2.53" fill="#CFC6F2"
                stroke="var(--logo-bg,#FAF9F6)" strokeWidth="1.1" paintOrder="stroke" />
      </svg>
      <span className="logo-txt">
        <b>SphereCode</b>
        <span>Solutions</span>
      </span>
    </a>
  )
}

/* ------------------------------------------------------------------ reveal */
export function Reveal({ as: Tag = 'div', className = '', delay = 0, bare = false,
                         style, children, ...rest }) {
  const el = useRef(null)
  // The settled state is the CSS default. We opt an element INTO the animation
  // only once we know JS runs and motion is wanted, so a stalled observer,
  // a script error or reduced-motion can never strand content invisible.
  useLayoutEffect(() => {
    const n = el.current
    if (!n || !('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) return
    n.classList.add('pre')
    const show = () => n.classList.add('in')
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { show(); io.unobserve(e.target) } }),
      { threshold: 0, rootMargin: '0px 0px -8% 0px' })
    io.observe(n)
    const t = setTimeout(show, 4000)          // last resort: never leave it hidden
    return () => { clearTimeout(t); io.disconnect() }
  }, [])
  // `bare` keeps the pre/in state machine but skips the .rv fade, for things
  // that animate some other way — the chain's connector draws instead.
  const cls = ((bare ? '' : 'rv ') + className).trim()
  const st = delay ? { ...style, '--d': `${delay}ms` } : style
  return <Tag ref={el} className={cls} style={st} {...rest}>{children}</Tag>
}

/* ------------------------------------------------------------------- header */
const MEGA = {
  ecommerce: {
    label: 'Ecommerce & Shopify',
    key: 'ecommerce',
    head: 'What we answer for stores',
    items: [
      [IBox, 'Order and delivery questions', 'Where is it, when does it land, why has it not moved'],
      [IChat, 'Returns and exchanges', 'Handled to your policy, not improvised'],
      [IClock, 'Peak and overflow cover', 'Sales, launches and the week before a holiday'],
      [IChat, 'Every channel', 'Email, live chat, Instagram and Facebook DMs, WhatsApp, phone'],
    ],
  },
  property: {
    label: 'Property management',
    key: 'property',
    head: 'What we answer for property teams',
    items: [
      [IKey, 'Leasing inquiries', 'Captured, qualified and booked into your calendar'],
      [IClock, 'After-hours line', 'Nights, weekends and holidays, with no voicemail'],
      [IChat, 'Maintenance triage', 'Emergency or not — decided against your rules, then dispatched'],
      [IBox, 'Logged in your software', 'Every call written up in your PMS before morning'],
    ],
  },
}

function MegaItem({ Icon, title, body, to }) {
  return (
    <a href={to}>
      <span className="mi"><Icon size={18} /></span>
      <span><b>{title}</b><span>{body}</span></span>
    </a>
  )
}

function NavItem({ menu, current }) {
  const [open, setOpen] = useState(false)
  const wrap = useRef(null)
  useEffect(() => {
    if (!open) return
    const away = (e) => { if (wrap.current && !wrap.current.contains(e.target)) setOpen(false) }
    const esc = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('pointerdown', away)
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', esc) }
  }, [open])

  const to = href(menu.key)

  /* The label is a link to the hub page, not a button. Somebody who clicks the
     words "Ecommerce & Shopify" means to go to the ecommerce page, and before
     this the only thing that took them there was a screen-reader-only link
     they could not see. The menu opens on hover and on focus instead, so no
     pointer or keyboard ever loses it. Where there is no hover to open it, the
     first tap opens the menu and the second follows the link — otherwise a
     touch user could reach the panel or the page but never both. */
  const tap = (e) => {
    if (!open && window.matchMedia('(hover: none)').matches) {
      e.preventDefault()
      setOpen(true)
    }
  }

  return (
    <div className="nav-item" ref={wrap} data-open={open || undefined}
         onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}
         onFocus={() => setOpen(true)}
         onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}>
      <a className="nav-top" href={to} onClick={tap} aria-expanded={open}
         aria-current={current === menu.key ? 'page' : undefined}>
        {menu.label}<IChevron />
      </a>
      <div className="mega" role="group" aria-label={menu.head}>
        <p className="mega-h">{menu.head}</p>
        {menu.items.map(([Icon, t, b]) => (
          <MegaItem key={t} Icon={Icon} title={t} body={b} to={to} />
        ))}
      </div>
    </div>
  )
}

const ANN_KEY = 'sc-announce-2026-12'

/* One sentence, one link, one way to close it. The scrolling ticker it
   replaces made the offer a moving click target and could not be dismissed;
   closing this is remembered, so the bar never argues with somebody who has
   already said no. The faint warm lights at either end are the same motif as
   the property cover: windows going past in the dark. */
function Announce() {
  const [shut, setShut] = useState(false)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    try { setShut(localStorage.getItem(ANN_KEY) === 'off') } catch { /* private mode */ }
    setReady(true)
  }, [])
  if (!ready || shut) return null
  return (
    /* the strip is set from JS rather than the stylesheet so it survives a
       non-root VITE_BASE, the same reason every other image on the site is
       built from BASE */
    <div className="announce" style={{ '--ann-img': `url(${BASE}images/ann-strip.jpg)` }}>
      <div className="ann-in">
        <p className="ann-msg">
          <b className="mono">Pilot week</b>
          <span>One real queue, five days, reported daily — and you keep the playbook either way.</span>
          <a href={href('pilot')}>See how it works <IArrow /></a>
        </p>
        <button type="button" className="ann-x" aria-label="Dismiss this announcement"
                onClick={() => {
                  setShut(true)
                  try { localStorage.setItem(ANN_KEY, 'off') } catch { /* private mode */ }
                }}>
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none"
               stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
          </svg>
        </button>
      </div>
    </div>
  )
}

export function Header({ current, overlay = false }) {
  const [open, setOpen] = useState(false)
  /* With `overlay` the page opens on a full-bleed dark cover: the bar starts
     transparent so the photograph runs up behind it, and takes its paper back
     the moment the cover has gone by, so the links are never ink on a photo. */
  /* three states, not two. ghost: resting at the very top, nothing behind it
     but the cover. dark: scrolled, still over the cover — it has to become a
     bar or the headline scrolls straight through the links. paper: the cover
     has gone by. */
  const [mode, setMode] = useState(overlay ? 'ghost' : 'paper')
  const bar = useRef(null)

  useEffect(() => {
    document.body.classList.toggle('lock', open)
    /* The bar is sticky and sits above the sheet, so the sheet has to start
       below wherever the bar actually is — which is not a constant: with the
       announcement showing and the page unscrolled the bar sits 46px lower
       than it does once you have scrolled past it. Body scroll is locked the
       moment this runs, so the measurement holds for as long as the sheet
       is open. */
    if (open && bar.current) {
      document.documentElement.style.setProperty(
        '--navb', Math.round(bar.current.getBoundingClientRect().bottom) + 'px')
    }
    const esc = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', esc)
    return () => { window.removeEventListener('keydown', esc); document.body.classList.remove('lock') }
  }, [open])

  /* the cover has to know how far to reach up under the bar, and the bar
     changes height between breakpoints */
  useEffect(() => {
    const el = bar.current
    if (!el) return
    const measure = () => document.documentElement.style
      .setProperty('--navh', Math.round(el.getBoundingClientRect().height) + 'px')
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (!overlay) { setMode('paper'); return }
    let raf = 0
    const read = () => {
      raf = 0
      const cover = document.querySelector('main [data-cover]')
      const h = bar.current ? bar.current.getBoundingClientRect().height : 74
      if (!cover || cover.getBoundingClientRect().bottom <= h + 2) setMode('paper')
      else setMode(window.scrollY > 18 ? 'dark' : 'ghost')
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(read) }
    read()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [overlay])

  const links = [['software', 'Software development'], ['work', 'Work'],
                 ['pilot', 'Pilot week'], ['about', 'About'], ['contact', 'Contact']]

  return (
    <>
      <Announce />

      <header ref={bar}
              className={'nav' + (overlay ? ' nav--over' : '') + ' nav--' + (open ? 'paper' : mode)}>
        <div className="wrap nav-in">
          <Logo />

          <nav className="nav-links" aria-label="Main">
            <NavItem menu={MEGA.ecommerce} current={current} />
            <NavItem menu={MEGA.property} current={current} />
            <a href={href('software')} aria-current={current === 'software' ? 'page' : undefined}>Software</a>
            <a href={href('work')} aria-current={current === 'work' ? 'page' : undefined}>Work</a>
            <a href={href('about')} aria-current={current === 'about' ? 'page' : undefined}>About</a>
          </nav>

          <div className="nav-side nav-side--r">
            <nav className="nav-links" aria-label="Contact">
              <a href={href('contact')} aria-current={current === 'contact' ? 'page' : undefined}>Contact</a>
            </nav>
            <span className="nav-div" aria-hidden="true" />
            <a className="btn btn--ghost btn--sm" href={href('pilot')}>Pilot week</a>
            <a className="btn btn--ink btn--sm" href={bookHref()} {...bookAttrs()}>Book a call</a>
          </div>

          <button type="button" className={'burger' + (open ? ' x' : '')}
                  aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}
                  aria-controls="m-nav" onClick={() => setOpen((v) => !v)}>
            <span /><span /><span />
          </button>
        </div>
      </header>

      {/* Sibling of <header>: .nav sets backdrop-filter, which would make it the
          containing block for a position:fixed child and clip the drawer. */}
      <nav id="m-nav" className={'drawer' + (open ? ' open' : '')} aria-label="Mobile">
        <a href={href('ecommerce')} aria-current={current === 'ecommerce' ? 'page' : undefined}
           onClick={() => setOpen(false)}>Ecommerce support</a>
        <a href={href('property')} aria-current={current === 'property' ? 'page' : undefined}
           onClick={() => setOpen(false)}>Property support</a>
        {links.map(([k, l]) => (
          <a key={k} href={href(k)} aria-current={current === k ? 'page' : undefined}
             onClick={() => setOpen(false)}>{l}</a>
        ))}
        <a className="btn btn--ink" href={bookHref()} {...bookAttrs()} onClick={() => setOpen(false)}>
          Book a call
        </a>
      </nav>
    </>
  )
}

/* -------------------------------------------------------------- components */
export function Strip({ label = 'Brands we answer for' }) {
  return (
    <div className="strip">
      <div className="wrap strip-in">
        <p className="strip-l">{label}</p>
        {CLIENTS.map((c) => (
          <a className="strip-n" key={c.name} href={c.url} target="_blank" rel="noopener">{c.name}</a>
        ))}
      </div>
    </div>
  )
}

/* The kit this site started with — SecHead, Quad, CapGrid, Ticks, Steps,
   Carousel and CtaBand — lived here. Every page has since moved to the
   editorial system in Editorial.jsx, and about and contact were the last
   two holding these alive. Deleted rather than left dead: a component that
   nothing renders is a component nobody is checking.

   The CtaBand went with them, and with it the row of channel pills it
   opened on. Those name the channels we answer on for a client, which is a
   claim that belongs on the pages making it, not above every closing
   heading on the site. */

/* The ecommerce footer's band. The property pages close on the photograph
   they opened on; this page opened on five channels braiding into one, so it
   closes on the same figure, run full-bleed and much quieter. preserveAspect
   -Ratio is left alone and the box is stretched by CSS instead, with
   non-scaling strokes, so the lines keep their weight at any width. */
/* Each page closes on the figure it opened on, quieter and run full-bleed.
   `split` is the home page's: the same lanes grouped into two bundles rather
   than evenly spaced, because that page opened on two kinds of business
   arriving at one desk, not five channels arriving at one. */
function FootBraid({ split = false }) {
  const Y = split ? [26, 54, 82, 138, 166, 194] : [34, 72, 110, 148, 186]
  const MID = 110
  const d = (y) => `M0 ${y} H480 C760 ${y} 790 ${MID} 950 ${MID} H1200`
  const acc = split ? [1, 4] : [2]
  return (
    <svg className="foot-braid" viewBox="0 0 1200 220" preserveAspectRatio="none" aria-hidden="true">
      {Y.map((y, i) => (
        <path key={y} d={d(y)} className={'foot-lane' + (acc.includes(i) ? ' is-acc' : '')}
              vectorEffect="non-scaling-stroke" />
      ))}
      {/* one message travelling the length of the joined lane */}
      <path d={d(MID)} className="foot-spark" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

const SOCIAL_ICON = { instagram: IInstagram, linkedin: ILinkedIn, facebook: IFacebook }

export function Footer({ current }) {
  /* Only ecommerce gets the braid. Lit apartment windows belong to the
     property pages and read as someone else's business on a store's site. */
  /* The photograph of lit apartment windows belongs to the property pages.
     On a store's site it reads as someone else's business, and on the home
     page it quietly picks one of the two industries over the other — which
     is the one thing that page is built not to do. Both get lanes instead. */
  const braid = current === 'ecommerce' || current === 'home'
  return (
    /* The page opens on lit windows and closes on them. Same photograph as the
       announcement bar, cut taller; set from JS for the same reason as every
       other image on the site — it has to survive a non-root VITE_BASE. */
    <footer className={'foot' + (braid ? ' foot--braid' : '')}
            style={braid ? undefined : { '--foot-img': `url(${BASE}images/foot-strip.jpg)` }}>
      <div className="wrap">
        {/* the band and the rule belong to the row; the line inside it keeps a
            short measure so it stays in the darkened part of the photograph */}
        <div className="foot-now">
          {braid && <FootBraid split={current === 'home'} />}
          <p className="foot-line">
            {current === 'home'
              ? <>Somebody is awake. <span>It may as well be us.</span></>
              : braid
                ? <>Your store is open. <span>So is the desk.</span></>
                : <>The queue doesn&rsquo;t close <span>when you do.</span></>}
          </p>
        </div>
        <div className="foot-grid">
          <div className="foot-brand">
            <Logo />
            <p>Outsourced customer support for ecommerce brands and property management companies,
               and the software several of them run on. Trained and managed by SphereCode, in our
               own offices, working inside your tools.</p>
            {/* Icon-only, so each link carries its own name for a screen reader —
                the mark is decorative and cannot speak for it. They leave the
                site, so they open in a new tab and say so. */}
            <ul className="foot-social">
              {SOCIAL.map(({ key, name, url }) => {
                const Mark = SOCIAL_ICON[key]
                return (
                  <li key={key}>
                    <a href={url} target="_blank" rel="noopener noreferrer">
                      <Mark size={19} />
                      <span className="sr">{name}, opens in a new tab</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
          <div>
            {/* "What we do", not "Industries": development is a service now,
                and it is not an industry we answer for. */}
            <h3>What we do</h3>
            <ul>
              <li><a href={href('ecommerce')}>Ecommerce &amp; Shopify support</a></li>
              <li><a href={href('property')}>Property management support</a></li>
              <li><a href={href('software')}>Software development</a></li>
              <li><a href={href('pilot')}>Pilot week</a></li>
            </ul>
          </div>
          <div>
            <h3>Company</h3>
            <ul>
              <li><a href={href('work')}>Work</a></li>
              <li><a href={href('about')}>About</a></li>
              <li><a href={href('contact')}>Contact</a></li>
              <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li><a href={`tel:${PHONE.replace(/\s/g, '')}`}>{PHONE}</a></li>
            </ul>
          </div>
          <div>
            <h3>{OFFICES.length > 1 ? 'Offices' : 'Office'}</h3>
            <ul>
              {OFFICES.map((o) => (
                <li key={o.city}><span>{o.city}</span></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="foot-base">
          <span>&copy; {new Date().getFullYear()} {BRAND}</span>
          <span>
            <a href={href('privacy')}>Privacy</a> &middot; <a href={href('terms')}>Terms</a>
          </span>
        </div>
      </div>
    </footer>
  )
}

/* ---------------------------------------------------------------- page wrap */
export function Page({ current, accent, overlay = false, children }) {
  useEffect(() => {
    const a = ACCENTS[accent] || ACCENTS[current]
    const root = document.documentElement
    if (a) root.setAttribute('data-acc', a)
    else root.removeAttribute('data-acc')
  }, [accent, current])

  /* lets the announcement band match the cover it now sits on top of */
  useEffect(() => {
    const root = document.documentElement
    if (overlay) root.setAttribute('data-oncover', '')
    else root.removeAttribute('data-oncover')
    return () => root.removeAttribute('data-oncover')
  }, [overlay])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header current={current} overlay={overlay} />
      <main id="main">{children}</main>
      <Footer current={current} />
    </>
  )
}
