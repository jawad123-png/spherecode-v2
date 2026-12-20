/* ============================================================= software ===
   New section, and a reversal. Until now the site did not sell development
   at all: the two "we built their site" lines on /work were facts about
   those jobs and the data file said in as many words that it must never
   read as a service. It is a service again, by the owner's decision, and
   this page is where it is sold. The notes in data/work.json and the header
   of Work.jsx were corrected to match rather than left contradicting it.

   This page carries real screenshots, which is new for the site. Everything
   in section 02 is a thing that exists. Surkhab's storefront and FAHHM's
   site are live and both companies are named with their agreement.

   The clinic shots were taken off the system itself on 21 December 2026,
   from a second instance started on a throwaway database seeded by the
   project's own seed_demo.py, with the clinic name left at the app's
   default. So the software is real and the records are not anybody's: no
   patient, no doctor and no practice on those screens exists. That is the
   only way a patient-management system can appear on a marketing page, and
   the panel says so under the rows rather than leaving it to be assumed.

   On SiteTrack: the name and what it does, and nothing else. The programme
   it runs, its size, its cost and the bodies involved are the client's
   business and are deliberately absent. Do not put them back.

   The two drawn figures assert nothing — they are shapes, not data — so
   they need no source. Same mechanics as the ecommerce braid: the settled
   state is the finished drawing and JS opts it into the animation, so
   reduced motion or a dead script leaves a picture rather than a gap.

   Copy rules in force: never "offshore", "local", "US-based", "nearshore",
   "chatbot" or "free trial". No invented numbers; there are none here. */

import { useEffect, useState } from 'react'
import { BASE, Page, Reveal, Strip, href, bookHref, bookAttrs } from '../ui/Shell.jsx'
import { Sec, SectionNav, Ledger, WorkCards } from '../ui/Editorial.jsx'
import { IArrow } from '../ui/Icons.jsx'
import WORK from '../../data/work.json'

const SECTIONS = [
  ['build', '01', 'What we build'],
  ['shipped', '02', 'What we shipped'],
  ['how', '03', 'How we work'],
]

/* ------------------------------------------------------- the hero art ---
   A screen that assembles itself. Every other hero on this site draws lines
   that merge; a page selling software should show software, and the first
   attempt here — three lanes into a box and out again — described the work
   instead of doing it.

   It is a wireframe made of words. The labels are real text in the page's
   own faces, and the values are hairline bars, because a number in here
   would be a number we made up. The caption says it is drawn so that nobody
   has to wonder, and points at the real screenshots further down.

   The last beat is the point: the status line starts at Offline and resolves
   to Synced. That is the single most useful thing about the field app, and
   it is easier to show in two seconds than to claim in a sentence.

   Settled state is the finished screen with Synced showing; JS opts the
   whole thing into the build, so reduced motion or a dead script leaves a
   complete interface rather than an empty box. */
const NAV = ['Overview', 'Projects', 'Contracts', 'Payments', 'Field', 'Reports']
const TILES = ['Open today', 'Waiting on you', 'Done this week']
const ROWS = ['Daily report', 'Site photo', 'Approval', 'Invoice']

function Rig() {
  const [draw, setDraw] = useState(false)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) return
    setDraw(true)
  }, [])

  /* the chart is a shape, not a reading: no axis, no scale, nothing to source */
  const pts = [10, 30, 22, 46, 40, 58, 52, 74, 88]
  const d = pts.map((v, i) => `${i ? 'L' : 'M'}${(i / (pts.length - 1)) * 260} ${44 - v * 0.42}`).join(' ')

  return (
    <figure className={'sw-rig' + (draw ? ' is-draw' : '')}>
      <div className="sw-win" aria-hidden="true">
        <div className="sw-win-bar" style={{ '--i': 0 }}>
          <i /><i /><i /><b />
        </div>

        <div className="sw-win-body">
          <ul className="sw-win-nav">
            {NAV.map((n, i) => (
              <li key={n} className={i === 1 ? 'on' : undefined} style={{ '--i': 1 + i * 0.4 }}>{n}</li>
            ))}
          </ul>

          <div className="sw-win-main">
            <ul className="sw-win-tiles">
              {TILES.map((t, i) => (
                <li key={t} style={{ '--i': 4 + i * 0.6 }}>
                  <span className="sw-win-l">{t}</span>
                  <span className="sw-win-v" />
                </li>
              ))}
            </ul>

            <div className="sw-win-chart" style={{ '--i': 6.4 }}>
              <svg viewBox="0 0 260 48" preserveAspectRatio="none">
                <line className="sw-win-rule" x1="0" y1="24" x2="260" y2="24" />
                <path className="sw-win-line" d={d} />
              </svg>
            </div>

            <ul className="sw-win-rows">
              {ROWS.map((r, i) => (
                <li key={r} style={{ '--i': 7.2 + i * 0.5 }}>
                  <span className="sw-win-l">{r}</span>
                  <span className="sw-win-v" />
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>

      {/* The phone is the half of the composition that is not a dashboard.
          It overlaps the screen because that is the relationship: the same
          system, held by somebody standing in it. The status line lives here
          rather than on the desk screen, because offline is a thing that
          happens to a person on a site, not to a browser in an office. */}
      <div className="sw-phone" aria-hidden="true" style={{ '--i': 10 }}>
        <div className="sw-phone-shot"><span /><i /></div>
        <p className="sw-phone-l">Daily report</p>
        <p className="sw-phone-stat">
          <span className="sw-stat sw-stat--off"><em /> Offline</span>
          <span className="sw-stat sw-stat--on"><em /> Synced</span>
        </p>
      </div>

      <figcaption className="sw-rig-cap mono">
        A wireframe <i>&middot;</i> the real ones are below
      </figcaption>
    </figure>
  )
}

/* ------------------------------------------------------- panel figures ---
   For the two builds we cannot screenshot. Both are shapes in the page's
   own line weight, not charts: no axis, no scale, no number anywhere, so
   there is nothing to source and nothing to mistake for a claim. */
function PlanVsActual() {
  /* the fill is never longer than its track: a bar that overran read as a
     rendering fault rather than as being ahead of plan */
  const rows = [[100, 88], [93, 89], [97, 62], [85, 79], [100, 44], [78, 70], [89, 56], [71, 32]]
  return (
    <div className="sw-fig sw-fig--bars" aria-hidden="true">
      {rows.map(([plan, actual], i) => (
        <div className="sw-bar" key={i}>
          <span className="sw-bar-plan" style={{ width: plan + '%' }} />
          <span className={'sw-bar-act' + (i === 4 ? ' is-acc' : '')} style={{ width: actual + '%' }} />
        </div>
      ))}
      <p className="sw-fig-cap mono">Planned <i>&middot;</i> actually built</p>
    </div>
  )
}

function Signals() {
  const pts = [4, 26, 18, 44, 38, 70, 62, 92]
  const d = pts.map((v, i) => `${i === 0 ? 'M' : 'L'}${(i / (pts.length - 1)) * 300} ${96 - v * 0.82}`).join(' ')
  return (
    <div className="sw-fig sw-fig--sig" aria-hidden="true">
      <svg viewBox="0 0 300 100" className="sw-sig-svg">
        {[24, 48, 72].map((y) => <line key={y} className="sw-sig-rule" x1="0" y1={y} x2="300" y2={y} />)}
        <path className="sw-sig-line" d={d} />
        <circle className="sw-sig-dot" cx="300" cy={96 - 92 * 0.82} r="4" />
      </svg>
      <ul className="sw-sig-tiles">
        <li><span /><span /></li>
        <li><span /><span /></li>
        <li><span /><span /></li>
      </ul>
      <p className="sw-fig-cap mono">One view <i>&middot;</i> whoever is asking</p>
    </div>
  )
}

/* ------------------------------------------------------------- panels ---
   `shot` is a real screenshot; `fig` is a drawn stand-in for a build we
   cannot show. Never both. A panel with neither would be a claim with no
   face on it, so the shape of the data stops that happening by accident. */
const SHIPPED = [
  {
    id: 'clinic',
    kicker: 'Practice software',
    name: 'A clinic management system',
    sub: 'The whole practice, on one screen',
    lede: 'Everything a small practice does in a day, in one place: the queue, the patients, the stock, the lab and the money \u2014 run by the people at the desk, not by a developer.',
    rows: [
      ['The day',
       'Today\u2019s queue in token order \u2014 who is waiting, who is in the room, who has been seen \u2014 and the next patient called in from the same screen. It refreshes itself, so reception and the doctor are never looking at different lists.'],
      ['It knows what kind of clinic it is',
       'Gestation weeks on the queue row, due dates in the calendar, antenatal history on the patient. Generic practice software makes you keep that somewhere else.'],
      ['Money, and where it went',
       'Fees by type, operations, expenses, and income against expense for any range of dates. The report prints.'],
      ['It backs itself up',
       'Hourly, onto the machine it runs on, with the time of the last backup and the number kept shown on the dashboard rather than buried in a setting.'],
    ],
    shot: { src: 'shot-clinic.jpg', w: 1700, h: 1062,
            alt: 'The clinic dashboard: today\u2019s visits, fees collected, pending lab tests and overdue follow-ups across the top, a live \u201cnow serving\u201d panel with the waiting list, and a visit statistics chart.' },
    pair: [
      { src: 'shot-clinic-queue.jpg', w: 1700, h: 826,
        alt: 'The live queue: four patients in token order with age, visit number and waiting status, one showing gestation weeks.' },
      { src: 'shot-clinic-reports.jpg', w: 1700, h: 1062,
        alt: 'A day\u2019s report: patients and revenue by fee type, operations earned, expenses by head, and income against expense.' },
    ],
    note: 'Photographed off the running system on 21 December 2026, on its demo dataset \u2014 the clinic name, the doctor and every patient on these screens are the seed data that ships with it. No real practice\u2019s records go on a marketing page.',
  },
  {
    id: 'sitetrack',
    kicker: 'Operations software',
    name: 'SiteTrack',
    sub: 'Construction programme management',
    lede: 'A system for running construction work at scale: every project\u2019s progress, its contracts and its payments in one place, from the site to the people signing the cheques.',
    rows: [
      ['Progress', 'What has actually been built, recorded from site and set against the plan. Work done and money paid are tracked separately, so paying a bill never flatters the build.'],
      ['Contracts and payments', 'Each contractor, what they are owed, what has been deducted and what has been paid, in one place instead of in six inboxes.'],
      ['A field app', 'Photographs and requests sent from a phone on site, with the place and time attached by the phone itself. It keeps working with no signal and catches up later.'],
      ['Reporting', 'Where a project stands against its schedule and its budget, for everything at once or one part of it, with roles deciding who sees what.'],
    ],
    fig: <PlanVsActual />,
    note: 'Built for FAHHM, and new. What the system runs, how large it is and who it answers to are theirs to talk about, not ours, so this describes the software and stops there.',
  },
  {
    id: 'stores',
    kicker: 'Storefronts and sites',
    name: 'Stores people can run themselves',
    sub: 'Shopify storefronts and the sites around them',
    lede: 'A store the owner can change \u2014 a price, a product, a sale \u2014 without booking us first. Sites that load quickly, say the thing, and do not need a developer to correct a phone number.',
    rows: [
      ['Surkhab', 'A Shopify store selling Pakistani designer clothing to customers in the UK. We built it, and we answer for it.'],
      ['FAHHM', 'The site for an engineering, design and construction firm in Islamabad, live for about a year \u2014 the app came after it.'],
    ],
    pair: [
      { src: 'shot-surkhab.jpg', w: 1600, h: 956, alt: 'Surkhab\u2019s storefront: a seasonal sale banner over the shop navigation.' },
      { src: 'shot-fahhm.jpg', w: 1600, h: 956, alt: 'FAHHM\u2019s website: the firm\u2019s name over a line drawing of a building under a crane.' },
    ],
  },
  {
    id: 'ai',
    kicker: 'Dashboards and AI',
    name: 'Dashboards, and AI that does the repeat work',
    sub: 'What the people in charge see, and what they stop being asked',
    lede: 'Reporting that answers the question before the meeting, and an AI agent put into a channel that already exists \u2014 with a trained team behind it for everything it hands over.',
    rows: [
      ['Dashboards', 'The handful of things a business actually steers by, on one screen, pulled from the system that already holds them rather than from a monthly export.'],
      ['AI inside your own channel', 'We put the AI into the live chat or the inbox you already have. Frontier Windows\u2019 website chat is ours; the team takes what it hands over.'],
      ['Automations', 'The repeated keystroke between two systems you already pay for, done without a person in the middle of it.'],
    ],
    fig: <Signals />,
  },
]

const BUILD = [
  ['Operations software',
   'The system a team runs its day on: who did what, what it cost, what is still owed. Built around how the work actually happens, which is usually not how the spreadsheet it replaces pretended it happened.'],
  ['Practice and clinic systems',
   'Patients, queue, stock and money on one screen, for a front desk with no technical staff behind it.'],
  ['Dashboards and reporting',
   'The few numbers a business steers by, read out of the system that already holds them.'],
  ['AI agents and automations',
   'An AI agent inside a live chat or an inbox you already have, and the repeated keystrokes between systems taken off a person.'],
  ['Shopify storefronts',
   'Built so the people who own them can run them \u2014 change a price, add a product, run a sale \u2014 without coming back to us.'],
  ['Websites',
   'Sites that load quickly, say the thing, and do not need a developer to correct a phone number.'],
]

const HOW = [
  ['We start with the work, not the screens',
   'A week of watching how the job is actually done, including the workarounds. The workarounds are usually the requirement.'],
  ['You own it',
   'The code, the data and the accounts are yours. There is no arrangement where leaving us means losing the system.'],
  ['Built to be handed over',
   'Written so another developer can pick it up. We would rather you could replace us than that you could not.'],
  ['It has to survive the field',
   'Software used on a site, in a van or on a shop floor is used on a bad phone with no signal by somebody in a hurry. That is the case it has to work in, not the demo.'],
]

/* SWAP POINT: real screenshots, in public/images/. shot-clinic*.jpg come
   straight off the running app at 1440 CSS px and 2x; shot-surkhab and
   shot-fahhm are resized from the full-size thumb-* originals, which are
   still in the folder. width/height are declared so the panel reserves its
   space before the image lands. */
function Shot({ src, alt, w, h, small = false }) {
  return (
    <figure className={'sw-shot' + (small ? ' sw-shot--sm' : '')}>
      <div className="sw-shot-bar" aria-hidden="true"><span /><span /><span /></div>
      <div className="sw-shot-win">
        <img src={BASE + 'images/' + src} alt={alt} width={w} height={h}
             loading="lazy" decoding="async" />
      </div>
    </figure>
  )
}

/* The art runs the full width of the panel and the rows sit under it in a
   band. The first draft put the art in a half column beside the rows, which
   made a 2880px screenshot of running software about 500px wide and left a
   column of empty paper beside a very tall list. The asset is the point, so
   the asset gets the width. */
function Panel({ p }) {
  return (
    <Reveal as="article" className="sw-panel" id={p.id}>
      <header className="sw-panel-top">
        <span className="sw-panel-k mono">{p.kicker}</span>
        <h3 className="d3 sw-panel-name">{p.name}</h3>
        <p className="sw-panel-s">{p.sub}</p>
        <p className="sw-panel-p">{p.lede}</p>
      </header>

      <div className={'sw-panel-a' + (p.fig ? ' is-fig' : '')}>
        {p.shot && <Shot {...p.shot} />}
        {p.pair && <div className="sw-pair">{p.pair.map((x) => <Shot key={x.src} {...x} small />)}</div>}
        {p.fig}
      </div>

      <ul className="sw-rows">
        {p.rows.map(([t, b]) => (
          <li key={t}><h4>{t}</h4><p>{b}</p></li>
        ))}
      </ul>

      {p.note && <p className="sw-note">{p.note}</p>}
    </Reveal>
  )
}

export default function Software() {
  return (
    <Page current="software" overlay>
      <div className="pm sw">
        {/* ------------------------------------------------------- hero */}
        <section className="pm-hero sw-hero" data-cover>
          <div className="wrap pm-hero-in">
            <div className="pm-hero-t">
              <Reveal as="span" className="eyebrow">Software development</Reveal>
              <Reveal as="h1" className="d1 pm-h1" delay={60}>
                We build the software{' '}
                <span className="muted">our clients run on.</span>
              </Reveal>
              <Reveal as="p" className="lede pm-lede" delay={120}>
                Operations systems, clinic software, dashboards, storefronts and the AI that
                answers inside them. Most of it started as a problem a support team kept running
                into, which is a good way to find out what software a business actually needs.
              </Reveal>
              <Reveal className="btn-row" delay={180}>
                <a className="btn btn--ink" href={bookHref()} {...bookAttrs()}>
                  Book a 15-minute call <IArrow />
                </a>
                <a className="btn btn--ghost" href="#shipped">See what we shipped</a>
              </Reveal>
            </div>

            <Reveal className="sw-hero-art" delay={260}><Rig /></Reveal>
          </div>
        </section>

        <Strip label="Already building for" />

        {/* ------------------------------------------------- 01 build */}
        <Sec
          id="build" n="01"
          title={<>Six kinds of thing, <span className="muted">all of them shipped.</span></>}
          notes={[['01.A',
            'Nothing on this list is a capability we have only read about. Each line names work that is running for somebody, and section 02 opens four of them up \u2014 three of those photographed off the software itself.']]}
          full={<Ledger items={BUILD} plain />}
          wide
        >
          <Reveal as="p" className="pm-p">
            We are not a software house that will build anything. We build the kinds of thing we
            have built before, for businesses whose work we understand because we answer their
            customers.
          </Reveal>
        </Sec>

        {/* ----------------------------------------------- 02 shipped */}
        <Sec
          id="shipped" n="02"
          title={<>Four builds, <span className="muted">and what each one is for.</span></>}
          notes={[['02.A',
            'Two of these you can look at: the clinic system and the storefronts are photographed off the running software, not drawn. The two that cannot be shown get a figure rather than a stock image of somebody pointing at a laptop.']]}
          full={<div className="sw-panels">{SHIPPED.map((p) => <Panel p={p} key={p.id} />)}</div>}
          wide
        >
          <Reveal as="p" className="pm-p">
            The quickest way to say what we do is to show what is running.
          </Reveal>
        </Sec>

        {/* --------------------------------------------------- 03 how */}
        <Sec
          id="how" n="03"
          title={<>How we build, <span className="muted">and what you keep.</span></>}
          notes={[['03.A',
            'The last one is the one people underestimate. A system that is lovely on a laptop and unusable on a building site in the rain has not been built, it has been demonstrated.']]}
          full={<Ledger items={HOW} plain />}
          wide
        >
          <Reveal as="p" className="pm-p">
            Small team, no account managers between you and whoever is writing it.
          </Reveal>
        </Sec>

        <section className="work-strip" aria-labelledby="sw-work-h">
          <div className="wrap">
            <WorkCards
              clients={WORK.clients}
              heading={<span id="sw-work-h">Who we build for.</span>}
            />
            <Reveal className="work-more">
              <a href={href('work')}>All three, in full <IArrow /></a>
            </Reveal>
          </div>
        </section>

        <section className="pm-cta">
          <div className="wrap pm-cta-in">
            <Reveal as="h2" className="d2 pm-cta-h">
              Tell us what <span className="muted">is not working.</span>
            </Reveal>
            <Reveal as="p" className="pm-cta-p" delay={60}>
              A short call about the job the software has to do. If a spreadsheet would be
              cheaper and better, we will say so.
            </Reveal>
            <Reveal className="btn-row" delay={120}>
              <a className="btn btn--acc" href={bookHref()} {...bookAttrs()}>
                Book a call <IArrow />
              </a>
              <a className="btn btn--ghost" href={href('contact')}>Send a message</a>
            </Reveal>
          </div>
        </section>

        <SectionNav sections={SECTIONS} />
      </div>
    </Page>
  )
}
