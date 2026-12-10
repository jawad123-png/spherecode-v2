import { useEffect, useRef, useState } from 'react'
import { Page, Reveal, bookHref, bookAttrs, href, BASE } from '../ui/Shell.jsx'
import Faq from '../ui/Faq.jsx'
import { Sec, SectionNav, LogoWall, ConvoTabs, CostTable, Assistants, WorkCards, Calc, fmt, money, count } from '../ui/Editorial.jsx'
import { IArrow } from '../ui/Icons.jsx'
import AFTER from '../../data/afterhours.json'
import SOFTWARE from '../../data/software.json'
import CONVOSET from '../../data/convos.json'
import COST from '../../data/cost.json'
import VA from '../../data/assistants.json'
import WORK from '../../data/work.json'
import SPEED from '../../data/speed.json'
import OUT from '../../data/outcomes.json'
import STATS from '../../data/stats.json'

/* =====================================================================
   /property-management — editorial build.

   This page deliberately leaves the rest of the site's section rhythm
   behind. Everything else on spherecode.dev argues in cards; this page
   argues in numbered essays with a wide margin, because the thing it is
   selling is an argument about time, and an argument needs room.

   It keeps the site's framework: the same Shell (header, footer, Page),
   the same type scale, the same Reveal, and the same accent mechanism —
   Page() writes data-acc="property" on <html> and the stylesheet reads
   one warm orange from there. One accent, spent on the dial and the
   chart and almost nowhere else.

   Copy rules in force on this page: never "offshore", "local", "US-based",
   "nearshore", "chatbot" or "free trial"; no testimonials, client logos,
   case studies or figures we did not source.
   ===================================================================== */

const OPEN_FROM = 9      // 9am
const OPEN_TO = 18       // 6pm — the hour the office closes

const SECTIONS = [
  ['problem', '01', 'The problem'],
  ['speed', '02', 'Speed wins the lease'],
  ['changes', '03', 'What changes'],
  ['cost', '04', 'What it costs'],
  ['software', '05', 'Your software'],
  ['get', '06', 'What you get'],
  ['journey', '07', 'Resident journey'],
  ['how', '08', 'How it works'],
  ['ai', '09', 'Implement AI'],
  ['assistants', '10', 'Add an assistant'],
  ['faq', '11', 'Questions'],
]

const FAQ = [
  ['Who are the agents?',
   'Customer support agents trained and managed by SphereCode, in our offices, dedicated to your account and answering in your name.'],
  ['Do you work in our software?',
   'Yes. We learn your system and work inside it — your work orders, your notes, your calendar. Nothing is migrated anywhere and you do not buy another tool to make this work.'],
  ['What about emergencies?',
   'Your escalation rules, in writing, agreed before we take a single call. What counts as an emergency is your definition, not an agent’s judgment at 2am. When one comes in we reach your on-call person immediately and stay with the resident until someone is on the way.'],
  ['How do we start?',
   'A paid pilot week at a reduced rate on one real queue — usually after-hours or the overflow line. Five days, reported daily. You keep the scripts and the escalation matrix either way.'],
  ['What does it cost?',
   'Priced per agent hour. We quote after the 15-minute call, once we know your portfolio size, the hours you need covered and how much of it is phone.'],
]

/* What the support team actually covers. Four kinds of work, not four
   features: each line is a thing a property manager currently does themselves
   or misses. Nothing here is a number, so nothing here needs sourcing. */
const SUPPORT = [
  ['Resident support',
   'Rent and payment questions, move-in and move-out, policies, complaints — answered from your own lease terms rather than an agent’s guess.'],
  ['Maintenance support',
   'Requests taken, work orders logged in your system, vendors scheduled, and the resident kept updated until the job is closed.'],
  ['Leasing support',
   'Inquiries answered fast, tours booked straight into your calendar, and leads followed up instead of sitting in an inbox overnight.'],
  ['After-hours & emergencies',
   '24/7 coverage, with emergencies escalated by your written rules — not by whoever happens to pick up.'],
]

const STEPS = [
  ['A 15-minute call',
   'Portfolio size, the hours you need covered, the software you run on, and the decisions an agent must never make alone. Fifteen minutes is usually enough to tell you whether this is worth doing at all.'],
  ['We build the rules and train your team',
   'Scripts for the calls you get most, an escalation matrix you sign off in writing, and a dedicated support team trained on your properties before they speak to a single resident.'],
  ['A paid pilot week, then month to month',
   'One real queue, five days, reported daily. If it works you carry on month to month. There is no long contract to get out of.'],
]

/* -------------------------------------------------------- the gap dial ---
   The hero's signature, and the page's whole argument in one object: 24
   hours across, the nine your office is open held in ink, the fifteen it
   is not washed in the accent. It reads the visitor's own clock, so the
   sentence under it is about their evening, not a generic one. */
function GapDial() {
  // null until mounted: the hour is the visitor's, and rendering one before
  // we have it would flash somebody else's time.
  const [now, setNow] = useState(null)
  useEffect(() => {
    const tick = () => setNow(new Date())
    tick()
    const t = setInterval(tick, 60000)
    return () => clearInterval(t)
  }, [])

  const hour = now ? now.getHours() : null
  const open = hour !== null && hour >= OPEN_FROM && hour < OPEN_TO
  const clock = now
    ? now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).toLowerCase()
    : ''

  let read = 'Nine hours open. Fifteen hours of voicemail.'
  if (hour !== null) {
    if (open) {
      read = `It is ${clock} where you are. Your office is open. Is anyone free to pick up?`
    } else if (hour < OPEN_FROM) {
      const until = OPEN_FROM - hour
      read = `It is ${clock} where you are. Your office opens in ${until} ${until === 1 ? 'hour' : 'hours'}. Anyone calling now reaches a machine.`
    } else {
      const since = hour - OPEN_TO
      read = since === 0
        ? `It is ${clock} where you are. Your office has just closed. The next fifteen hours are the gap.`
        : `It is ${clock} where you are. Your office closed ${since} ${since === 1 ? 'hour' : 'hours'} ago. Everything since then went to voicemail.`
    }
  }

  return (
    <figure className="pm-dial">
      <figcaption className="pm-dial-cap mono">
        <span>A day in a leasing office</span>
        <span className="pm-dial-key">
          <i className="k k--open" />Open<i className="k k--shut" />Nobody answers
        </span>
      </figcaption>
      {/* decorative: the sentence below states the same thing in words */}
      <div className="pm-dial-bar" aria-hidden="true">
        {Array.from({ length: 24 }, (_, h) => (
          <span
            key={h}
            className={'pm-hr'
              + (h >= OPEN_FROM && h < OPEN_TO ? ' pm-hr--open' : '')
              + (h === hour ? ' pm-hr--now' : '')}
          />
        ))}
      </div>
      <div className="pm-dial-axis mono" aria-hidden="true">
        <span>12am</span><span>6am</span><span>12pm</span><span>6pm</span><span>11pm</span>
      </div>
      <p className="pm-dial-read">{read}</p>
    </figure>
  )
}

/* ------------------------------------------------------------- the chart ---
   Not bars. The figure is a share of a whole — "of every hundred inquiries,
   this many land when you are shut" — and bars on an abstract 0–100 axis say
   that badly. A hundred squares says it exactly, and it says it in the same
   object as the hero dial: squares are this page's unit, a day up there and a
   hundred inquiries down here.

   Four separate measures from four separate sources, so four separate panels.
   No shared line, no implied series, and the source under the number it
   belongs to rather than in a footnote. */
function Waffle({ bar, i }) {
  return (
    <figure className="wf">
      <div className="wf-head">
        <b className="wf-fig">{bar.value}<span>%</span></b>
        <figcaption className="wf-l">{bar.label}</figcaption>
      </div>
      {/* decorative — the number and the label above carry the data */}
      <div className="wf-grid" aria-hidden="true">
        {Array.from({ length: 100 }, (_, k) => (
          <span key={k} className={k < bar.value ? 'on' : ''}
                style={{ '--i': k + i * 14 }} />
        ))}
      </div>
      <p className="wf-src">
        <a href={bar.url} target="_blank" rel="noopener nofollow">{bar.source}</a>
      </p>
    </figure>
  )
}

function AfterHoursChart() {
  return (
    <Reveal className="pm-figure">
      <div className="pm-figure-head">
        <h3 className="pm-figure-t">{AFTER.title}</h3>
        <span className="pm-figure-k mono">Each square is one inquiry in a hundred</span>
      </div>
      <div className="wf-row">
        {AFTER.bars.map((b, i) => <Waffle key={b.label} bar={b} i={i} />)}
      </div>
    </Reveal>
  )
}

/* -------------------------------------------------- 02 · the multiples ---
   A log scale was the other option and it is the one I did not take: most
   readers take a log axis for a linear one, and a chart you have to explain
   is not an honest chart. So the multiple IS the count of squares — one for
   the half-hour reply, twenty-one and a hundred for the five-minute one. A
   hundred squares genuinely is a hundred times one square, so there is no
   scale to misread, and it reuses the unit section 01 just taught the reader.
   The baseline sits in gray so the two accent panels read as "against that". */
function Multiple({ row, i }) {
  return (
    <figure className={'wf' + (row.base ? ' wf--base' : '')}>
      <div className="wf-head">
        <b className="wf-fig">{row.value}<span>×</span></b>
        <figcaption className="wf-l">{row.label}</figcaption>
      </div>
      {/* decorative — the number and the label above carry the data */}
      <div className="wf-grid" aria-hidden="true">
        {Array.from({ length: 100 }, (_, k) => (
          <span key={k} className={k < row.value ? 'on' : ''}
                style={{ '--i': k + i * 10 }} />
        ))}
      </div>
    </figure>
  )
}

function SpeedChart() {
  return (
    <Reveal className="pm-figure">
      <div className="pm-figure-head">
        <h3 className="pm-figure-t">{SPEED.title}</h3>
        <span className="pm-figure-k mono">{SPEED.key}</span>
      </div>
      <div className="wf-row wf-row--3">
        {SPEED.rows.map((r, i) => <Multiple key={r.label} row={r} i={i} />)}
      </div>
      {/* one study behind all three panels, so one source line under all three */}
      <p className="wf-src wf-src--full">
        {SPEED.caption}{' '}
        <a href={SPEED.url} target="_blank" rel="noopener nofollow">{SPEED.source}</a>
      </p>
    </Reveal>
  )
}

/* ---------------------------------------------------- 03 · the ledger ---
   Five outcomes as a numbered ledger rather than five cards. The section
   numbers on this page are large and serif; these are small and mono in a
   gutter, so a reader never mistakes a row for a section. The <ol> does the
   real numbering — the visible figures are decoration over it. */
function Ledger() {
  return (
    <ol className="pm-ledger">
      {OUT.rows.map((r, i) => (
        <Reveal as="li" className="pm-led" key={r.title} delay={i * 70}>
          <span className="pm-led-n mono" aria-hidden="true">
            {String(i + 1).padStart(2, '0')}
          </span>
          <div className="pm-led-t">
            <h3>{r.title}</h3>
            <p>{r.body}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  )
}

/* ---------------------------------------------- 03 · the calculator ---
   Every figure on this page so far came from somewhere and carries its
   source. This one comes from the reader, which is why the arithmetic is
   printed under it in full and restated every time a slider moves: if they
   can see the multiplication they can judge the answer, and the only claim
   the page makes is that the multiplication is correct.

   Two controls per input, sharing one label. The slider is for arriving at a
   number quickly; the box is for people who already know theirs. State is
   held as the raw strings the boxes contain, so a half-typed or cleared
   field never snaps back under the cursor; the maths clamps separately. */
const CALC = OUT.calc

/* The shell, the inputs and all the comma-wrangling live in Editorial.jsx;
   this page supplies only its own arithmetic. */
function Calculator() {
  return (
    <Calc spec={CALC} compute={(n) => {
      const inq = n('inquiries'), aft = n('after'), lost = n('lost'), lease = n('lease')
      const risk = inq * (aft / 100) * (lost / 100)
      const year = risk * 12 * lease
      return {
        outs: [[count(risk), CALC.outputs[0].label], [money(year), CALC.outputs[1].label]],
        sum: <>
          {fmt(inq)} &times; {aft}% after hours &times; {lost}% lost
          {' = '}<b>{count(risk)}</b> inquiries a month
          {'  ·  '}
          {count(risk)} &times; 12 months &times; {money(lease)} = <b>{money(year)}</b> a year
        </>,
        fine: 'This treats every inquiry at risk as a lease that would have signed, so it is a ceiling rather than a forecast.',
      }
    }} />
  )
}

/* --------------------------------------------------- the software wall ---
   The same wall the ecommerce page uses; it lives in Editorial.jsx. This page
   only says which marks go on it, from data/software.json. */
function SoftwareWall() {
  return <LogoWall marks={SOFTWARE.marks} also={SOFTWARE.also} note={SOFTWARE.note} />
}

/* ------------------------------------------------- the resident journey ---
   The tab machinery lives in Editorial.jsx and the conversations in
   data/convos.json; both are shared with the ecommerce and home pages. */
const CONVOS = CONVOSET.property


/* ------------------------------------------- sticky section indicator ---
   Bottom left, out of the reading column. It is a real menu: the button
   opens a list of the sections and each one is a link, so it is a way to
   move around the page and not only a readout of where you are. */

/* ------------------------------------------------------- section shell ---
   The number is in the margin, the heading and prose hold the measure, and
   the side notes sit in the right margin at mono microtype. On a phone the
   three columns become one and the notes follow the prose they annotate. */

/* ============================================================== the page */
export default function Property() {
  const sn = AFTER.sidenotes

  return (
    <Page current="property" accent="property" overlay>
      <div className="pm">
        {/* ------------------------------------------------------ hero */}
        <section className="pm-hero" data-cover>
          {/* THE COVER PHOTO. public/images/property-night.jpg is the 1600px
              file and property-night@2x.jpg the 2880px one — swap them as a
              pair, the srcset below names both. Source: Pexels photo
              10562341, free license, no attribution required.
              It is here because the page's argument is already inside it:
              most of the windows are dark, a scatter are still lit, and every
              one of those is somebody at home with a question at an hour the
              office is shut. The lit windows are also a grid of cells that
              are on or off, which is the gap dial below drawn in the world. */}
          <img className="pm-cover"
               src={BASE + 'images/property-night.jpg'}
               srcSet={`${BASE}images/property-night.jpg 1600w, ${BASE}images/property-night@2x.jpg 2880w`}
               sizes="100vw"
               alt="A residential tower at night: most of its windows are dark, a scatter are still lit."
               width="1600" height="755" fetchpriority="high" />
          <div className="wrap pm-hero-in">
            <div className="pm-hero-t">
              <Reveal as="span" className="eyebrow">Customer support for property managers</Reveal>
              <Reveal as="h1" className="d1 pm-h1" delay={60}>
                Every resident and prospect answered.{' '}
                <span className="muted">Evenings, weekends, and the 2pm rush.</span>
              </Reveal>
              <Reveal as="p" className="lede pm-lede" delay={120}>
                Outsourced customer support for property management companies. Our team becomes
                your dedicated support desk, handling resident, prospect and owner calls, emails,
                texts and chats, working your hours, inside your software, answering in your name.
              </Reveal>
              <Reveal className="btn-row" delay={180}>
                <a className="btn btn--ink" href={bookHref()} {...bookAttrs()}>
                  Book a 15-minute call <IArrow />
                </a>
                <a className="btn btn--ghost" href="#how">See how it works</a>
              </Reveal>
            </div>

            <Reveal className="pm-hero-dial" delay={240}><GapDial /></Reveal>
          </div>
        </section>

        {/* ------------------------------------------------ 01 problem */}
        <Sec
          id="problem" n="01"
          title={<>The after-hours gap is in messages, <span className="muted">not just calls.</span></>}
          notes={[
            /* the RealPage 3x used to sit here too — it belongs to 02, which is
               the section about speed, and one figure wants one home */
            ['01.A', sn.a.quote, sn.a.source, sn.a.url],
          ]}
          full={<AfterHoursChart />}
        >
          <Reveal as="p" className="pm-p">
            Renters shop after work, late at night and on Sunday mornings. More than half of
            email and text inquiries arrive after the leasing office closes.
          </Reveal>
          <Reveal as="p" className="pm-p">
            Calls slip too. We called 66 property management offices before opening; only 7 had
            a person answer. Working later won&rsquo;t close this gap. It&rsquo;s a customer
            support problem, and it&rsquo;s the one we solve.
          </Reveal>
        </Sec>

        {/* --------------------------------------------------- 02 speed */}
        <Sec
          id="speed" n="02"
          title={<>The first reply <span className="muted">wins the lease.</span></>}
          notes={[
            ['02.A',
             <><b className="pm-note-fig">{SPEED.notes.a.figure}</b>{SPEED.notes.a.body}</>,
             SPEED.notes.a.source, SPEED.notes.a.url],
            ['02.B', SPEED.notes.b.body],
          ]}
          full={<SpeedChart />}
          wide
        >
          <Reveal as="p" className="pm-p">
            Renters message three or four listings at once. The property that answers first
            usually gets the tour.
          </Reveal>
          <Reveal as="p" className="pm-p">
            Your support team replies in minutes, day or night, so you are the first answer,
            not the fourth.
          </Reveal>
        </Sec>

        {/* ------------------------------------------------- 03 changes */}
        <Sec
          id="changes" n="03"
          title={<>What changes when every message gets a{' '}
            <span className="muted">fast, friendly answer.</span></>}
          notes={[['03.A', OUT.note.quote, OUT.note.source, OUT.note.url]]}
          full={<Calculator />}
          wide
        >
          <Ledger />
        </Sec>

        {/* --------------------------------------------------- 04 cost */}
        <Sec
          id="cost" n="04"
          title={<>A full support team <span className="muted">for less than one in-house hire.</span></>}
          notes={[['04.A',
            'You pay for the hours you need covered, so an office that only wants evenings, weekends and the 2pm rush is not carrying a second full-time salary to get them.']]}
          full={<CostTable cost={COST} />}
          wide
        >
          <Reveal as="p" className="pm-p">{COST.body}</Reveal>
        </Sec>

        {/* ----------------------------------------------- 05 software */}
        <Sec
          id="software" n="05"
          title={<>Your team works inside the tools <span className="muted">you already use.</span></>}
          notes={[['05.A',
            'Every mark on the wall is that company\u2019s own artwork, set in one grey so the page stays quiet. Three of these systems publish nothing we could use, so their names are set in type instead of traced by hand \u2014 we would rather be plain than approximate.']]}
          full={<SoftwareWall />}
          wide
        >
          <Reveal as="p" className="pm-p">
            Already on one of these? We train your dedicated team on your exact setup in week one —
            your work orders, your notes, your calendar. Nothing is migrated and you do not buy
            another tool to make this work.
          </Reveal>
        </Sec>

        {/* ---------------------------------------------- 05 what you get */}
        <Sec
          id="get" n="06"
          title={<>What you get <span className="muted">for the hours you buy.</span></>}
          notes={[['06.A',
            'One support team, not a rotation of whoever is on shift. A small dedicated team that learns your buildings, and that is most of the value.']]}
          full={
            <>
              <Reveal className="pm-statrow">
                {STATS.stats.map((x) => (
                  <span className="pm-stat" key={x.figure}>
                    <b className="pm-fig">{x.figure}</b>
                    <span className="pm-stat-l mono">{x.label}</span>
                  </span>
                ))}
              </Reveal>
              <div className="pm-cards">
                {SUPPORT.map(([t, b], i) => (
                  <Reveal className="pm-card" key={t} delay={i * 80}>
                    <h3>{t}</h3>
                    <p>{b}</p>
                  </Reveal>
                ))}
              </div>
            </>
          }
          wide
        >
          <Reveal as="p" className="pm-p">
            Four kinds of customer support, handled by one dedicated support team rather than
            four different queues — so a resident who calls about a leak and then about rent
            talks to people who already know the building.
          </Reveal>
        </Sec>

        {/* ------------------------------------------------ 07 journey */}
        <Sec
          id="journey" n="07"
          title={<>From first inquiry <span className="muted">to move-out.</span></>}
          notes={[['07.A',
            'Illustrative, not transcripts. Real conversations are never published — they belong to your residents.']]}
          wide
        >
          <Reveal as="p" className="pm-p">
            The same team takes the 9pm leasing question, the Saturday work order and the 2am
            escalation, which is why the second call never starts from nothing.
          </Reveal>
          <ConvoTabs convos={CONVOS} label="Example conversations" idp="rj" />
        </Sec>

        {/* ----------------------------------------------- 07 how it works */}
        <Sec
          id="how" n="08"
          title={<>How your support team starts. <span className="muted">Three steps.</span></>}
          notes={[['08.A',
            'You keep the scripts and the escalation matrix whether or not you carry on after the pilot week.']]}
        >
          <ol className="pm-steps">
            {STEPS.map(([t, b], i) => (
              <Reveal as="li" className="pm-step" key={t} delay={i * 90}>
                <span className="pm-step-n mono">{i + 1}</span>
                <div><h3>{t}</h3><p>{b}</p></div>
              </Reveal>
            ))}
          </ol>
        </Sec>

        {/* --------------------------------------------------- 08 AI */}
        <Sec
          id="ai" n="09"
          title={<>Implement AI <span className="muted">on the questions that repeat.</span></>}
          notes={[['09.A',
            'We implement AI inside your stack. We do not build models, and we do not promise a resolution rate.']]}
        >
          <Reveal as="p" className="pm-p pm-p--lead">
            We can implement AI to answer simple, repeat questions instantly — office hours,
            where to park, how to submit a work order. Our team handles everything that needs
            a person, which on a property is most of it.
          </Reveal>
        </Sec>

        {/* ---------------------------------------------- 10 assistants */}
        <Sec
          id="assistants" n="10"
          title={<>Need more hands? <span className="muted">Add a dedicated assistant.</span></>}
          notes={[['10.A',
            'The same people, the same playbook and the same month-to-month terms as the support desk. It is an add-on to an account that is already running, not a separate engagement.']]}
          full={
            <Assistants
              items={VA.property}
              cta={
                <a className="btn btn--ink" href={bookHref()} {...bookAttrs()}>
                  {VA.cta} <IArrow />
                </a>
              }
            />
          }
          wide
        >
          <Reveal as="p" className="pm-p">{VA.body}</Reveal>
        </Sec>

        {/* -------------------------------------------------- 11 faq */}
        <Sec id="faq" n="11" title={<>Questions <span className="muted">we get asked first.</span></>} wide>
          <Faq items={FAQ} idBase="pmfaq" />
        </Sec>

        {/* ------------------------------------------------- client strip */}
        {/* Unnumbered: the numbered sections are one argument in parts, and
            this is evidence standing beside it. Only FAHHM shows here. */}
        <section className="work-strip" aria-labelledby="pm-work-h">
          <div className="wrap">
            <WorkCards
              clients={WORK.clients.filter((c) => c.pages.includes('property'))}
              heading={<span id="pm-work-h">Work we already run.</span>}
              lede="Named with their permission, and described in facts you can check."
            />
          </div>
        </section>

        {/* ------------------------------------------------- final cta */}
        <section className="pm-cta">
          <div className="wrap">
            <Reveal as="h2" className="d1">
              See what your office misses <span className="muted">after 6pm.</span>
            </Reveal>
            <Reveal as="p" className="lede" delay={80}>
              Fifteen minutes on the phone. Portfolio size, the hours you need covered, and a
              straight answer on whether outsourced customer support is worth doing at all.
            </Reveal>
            <Reveal className="btn-row" delay={140}>
              <a className="btn btn--acc" href={bookHref()} {...bookAttrs()}>
                Book a 15-minute call <IArrow />
              </a>
              <a className="btn btn--ghost" href={href('pilot')}>See the pilot week</a>
            </Reveal>
            <Reveal as="p" className="pm-fine mono" delay={200}>
              Paid pilot week at a reduced rate · No long contract
            </Reveal>
          </div>
        </section>

        <SectionNav sections={SECTIONS} />
      </div>
    </Page>
  )
}
