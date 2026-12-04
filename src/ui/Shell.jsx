import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { BRAND, EMAIL, PHONE, CALENDLY, OFFICES, PAGES, CLIENTS } from '../seo.js'
import { IArrow, IChevron, ICheck, ILeft, IRight, IBox, IKey, IClock, IChat, IMail, IPhone } from './Icons.jsx'

export const BASE = import.meta.env.BASE_URL
export const href = (k) => BASE + (PAGES[k].slug ? PAGES[k].slug + '/' : '')

/* While CALENDLY is empty every "Book a call" falls back to the contact page,
   so no button on the site can point at a dead URL. */
export const bookHref = () => CALENDLY || href('contact')
export const bookAttrs = () => (CALENDLY ? { target: '_blank', rel: 'noopener' } : {})

/* One accent per industry. Page() writes it to <html data-acc>, which is where
   the stylesheet reads --acc-rgb from — so a whole page re-skins in one line. */
const ACCENTS = { ecommerce: 'ecommerce', property: 'property' }

/* ------------------------------------------------------------------- mark */
/* The wordmark is a lockup, not a two-tone word. The mark carries the accent
   so the name can stay a single ink weight — two message lines and a dot,
   which is the business in one glyph: something came in, something answered.
   `SOLUTIONS` sits under it at mono microtype so the legal name is present
   without competing. */
export function Logo({ className = '' }) {
  return (
    <a className={('logo ' + className).trim()} href={BASE} aria-label={`${BRAND} — home`}>
      <svg className="logo-mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <circle cx="16" cy="16" r="15" fill="currentColor" />
        <path d="M9.6 13.2h12.8M9.6 18.4h7.2" stroke="#fff" strokeWidth="2.3" strokeLinecap="round" />
        <circle cx="21.4" cy="18.4" r="2.1" fill="rgb(var(--acc-rgb))" />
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
      [IKey, 'Leasing enquiries', 'Captured, qualified and booked into your calendar'],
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
  return (
    <div className="nav-item" ref={wrap} data-open={open || undefined}
         onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button type="button" aria-expanded={open} aria-haspopup="true"
              onClick={() => setOpen((v) => !v)}>
        {menu.label}<IChevron />
      </button>
      <div className="mega" role="group" aria-label={menu.head}>
        <p className="mega-h">{menu.head}</p>
        {menu.items.map(([Icon, t, b]) => (
          <MegaItem key={t} Icon={Icon} title={t} body={b} to={to} />
        ))}
      </div>
      {/* the hub page itself is still reachable without opening the menu */}
      <a className="sr" href={to} aria-current={current === menu.key ? 'page' : undefined}>
        {menu.label} overview
      </a>
    </div>
  )
}

export function Header({ current }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    document.body.classList.toggle('lock', open)
    const esc = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', esc)
    return () => { window.removeEventListener('keydown', esc); document.body.classList.remove('lock') }
  }, [open])

  const links = [['pilot', 'Pilot week'], ['about', 'About'], ['contact', 'Contact']]

  return (
    <>
      {/* The whole strip is the link and the track pauses on hover, so the
          offer is never a moving click target. */}
      <a className="announce" href={href('pilot')}>
        <div className="ann-t">
          {[0, 1].map((k) => (
            <span key={k}>
              <b>Start with a paid pilot week</b><i>◆</i>
              <em>One real queue, five days, reported daily</em><i>◆</i>
              <em>You keep the playbook either way</em><i>◆</i>
              <u>See how it works</u><i>◆</i>
            </span>
          ))}
        </div>
      </a>

      <header className="nav">
        <div className="wrap nav-in">
          <Logo />

          <nav className="nav-links" aria-label="Main">
            <NavItem menu={MEGA.ecommerce} current={current} />
            <NavItem menu={MEGA.property} current={current} />
            <a href={href('pilot')} aria-current={current === 'pilot' ? 'page' : undefined}>Pilot week</a>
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

export function SecHead({ eyebrow, title, muted, lede, mid = false }) {
  return (
    <Reveal className={'sec-head' + (mid ? ' sec-head--mid' : '')}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      {/* `muted` is the second clause, set in grey: the sentence carries on,
          the emphasis does not. */}
      <h2 className="d2">{title}{muted && <> <span className="muted">{muted}</span></>}</h2>
      {lede && <p className="lede">{lede}</p>}
    </Reveal>
  )
}

export function Quad({ items }) {
  return (
    <div className="quad">
      {items.map(([Icon, t, b], i) => (
        <Reveal key={t} delay={i * 90}>
          <span className="qi"><Icon size={26} /></span>
          <div><h3>{t}</h3><p>{b}</p></div>
        </Reveal>
      ))}
    </div>
  )
}

export function CapGrid({ items }) {
  return (
    <div className="capgrid">
      {items.map(([Icon, t, b], i) => (
        // across three columns, so stagger by column rather than by index
        <Reveal key={t} delay={(i % 3) * 80 + Math.floor(i / 3) * 40}>
          <span className="ci"><Icon size={22} /></span>
          <div><h3>{t}</h3><p>{b}</p></div>
        </Reveal>
      ))}
    </div>
  )
}

export function Ticks({ items }) {
  return (
    <ul className="ticks">
      {items.map((t) => <li key={t}><ICheck /><span>{t}</span></li>)}
    </ul>
  )
}

export function Steps({ items }) {
  return (
    <div className="steps">
      {items.map(([t, b], i) => (
        <Reveal className="step rv--card" key={t} delay={i * 110}>
          <span className="step-n">{i + 1}</span>
          <h3>{t}</h3><p>{b}</p>
        </Reveal>
      ))}
    </div>
  )
}

/* A real scroller, not a fake one: the track is an overflow-x element, so it
   works with a trackpad, a touch swipe and the keyboard as well as the arrows.
   Arrow disabled state is driven by measured scroll position. */
export function Carousel({ title, eyebrow, items }) {
  const track = useRef(null)
  const [at, setAt] = useState({ start: true, end: false })

  const measure = () => {
    const n = track.current
    if (!n) return
    setAt({
      start: n.scrollLeft < 8,
      end: n.scrollLeft + n.clientWidth >= n.scrollWidth - 8,
      // when every card already fits there is nothing to scroll, and two
      // permanently dead buttons is worse than no buttons
      fits: n.scrollWidth <= n.clientWidth + 8,
    })
  }
  useEffect(() => {
    measure()
    const n = track.current
    if (!n) return
    n.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('resize', measure)
    return () => { n.removeEventListener('scroll', measure); window.removeEventListener('resize', measure) }
  }, [])

  const nudge = (dir) => {
    const n = track.current
    if (!n) return
    n.scrollBy({ left: dir * Math.max(280, n.clientWidth * 0.6), behavior: 'smooth' })
  }

  return (
    <>
      <div className="caro-head">
        <Reveal className="sec-head">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h2 className="d2">{title}</h2>
        </Reveal>
        <div className="caro-nav" hidden={at.fits}>
          <button type="button" className="caro-btn" aria-label="Previous"
                  disabled={at.start} onClick={() => nudge(-1)}><ILeft /></button>
          <button type="button" className="caro-btn" aria-label="Next"
                  disabled={at.end} onClick={() => nudge(1)}><IRight /></button>
        </div>
      </div>
      <div className="caro" ref={track} tabIndex={0} role="group" aria-label={title}>
        {items.map(([e, t, b]) => (
          <div className="caro-card" key={t}>
            <span className="eyebrow">{e}</span>
            <h3>{t}</h3><p>{b}</p>
          </div>
        ))}
      </div>
    </>
  )
}

export function CtaBand({
  eyebrow = 'Get started',
  title = 'Let us answer for you',
  body = 'A short call to work out what you need covered, which queue to start with, and whether we are the right fit.',
}) {
  return (
    <section className="ctaband">
      <div className="wrap">
        {/* the channels we answer on, stated once as objects rather than
            another sentence */}
        <p className="chrow">
          {[[IMail, 'Email'], [IChat, 'Live chat'], [IChat, 'Instagram & Facebook DMs'],
            [IChat, 'WhatsApp'], [IPhone, 'Phone'], [IClock, 'After hours']].map(([Icon, l]) => (
            <span key={l}><Icon size={16} />{l}</span>
          ))}
        </p>
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="d1">{title}</h2>
        <p>{body}</p>
        <div className="btn-row">
          <a className="btn btn--acc" href={bookHref()} {...bookAttrs()}>Book a call <IArrow /></a>
          <a className="btn btn--onband" href={href('pilot')}>See the pilot week</a>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <Logo />
            <p>Outsourced customer support for ecommerce brands and property management companies.
               Our own employees, in our own offices, working inside your tools.</p>
          </div>
          <div>
            <h4>Industries</h4>
            <ul>
              <li><a href={href('ecommerce')}>Ecommerce &amp; Shopify</a></li>
              <li><a href={href('property')}>Property management</a></li>
              <li><a href={href('pilot')}>Pilot week</a></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><a href={href('about')}>About</a></li>
              <li><a href={href('contact')}>Contact</a></li>
              <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li><a href={`tel:${PHONE.replace(/\s/g, '')}`}>{PHONE}</a></li>
            </ul>
          </div>
          <div>
            <h4>Offices</h4>
            <ul>
              {OFFICES.map((o) => (
                <li key={o.city}><span>{o.city}</span></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="foot-base">
          <span>© {new Date().getFullYear()} {BRAND}</span>
          <span>
            <a href={href('privacy')}>Privacy</a> · <a href={href('terms')}>Terms</a>
          </span>
        </div>
      </div>
    </footer>
  )
}

/* ---------------------------------------------------------------- page wrap */
export function Page({ current, accent, children }) {
  useEffect(() => {
    const a = ACCENTS[accent] || ACCENTS[current]
    const root = document.documentElement
    if (a) root.setAttribute('data-acc', a)
    else root.removeAttribute('data-acc')
  }, [accent, current])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header current={current} />
      <main id="main">{children}</main>
      <Footer />
    </>
  )
}
