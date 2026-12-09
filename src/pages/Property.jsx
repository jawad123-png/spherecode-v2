import { useEffect, useRef, useState } from 'react'
import { Page, Reveal, bookHref, bookAttrs, href, BASE } from '../ui/Shell.jsx'
import Faq from '../ui/Faq.jsx'
import { IArrow, IChevron } from '../ui/Icons.jsx'
import AFTER from '../../data/afterhours.json'
import SOFTWARE from '../../data/software.json'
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
  ['software', '04', 'Your software'],
  ['get', '05', 'What you get'],
  ['journey', '06', 'Resident journey'],
  ['how', '07', 'How it works'],
  ['ai', '08', 'Implement AI'],
  ['faq', '09', 'Questions'],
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
const FIELD = Object.fromEntries(CALC.fields.map((f) => [f.key, f]))
const fmt = (x) => x.toLocaleString('en-US')
const DEFAULTS = () => Object.fromEntries(CALC.fields.map((f) => [f.key, fmt(f.value)]))

function CalcField({ f, raw, set }) {
  const id = 'calc-' + f.key
  return (
    <div className="calc-f">
      <label className="calc-l mono" htmlFor={id}>{f.label}</label>
      <div className="calc-ctl">
        <input className="calc-slide" type="range"
               min={f.min} max={f.max} step={f.step}
               value={clampNum(f, raw)}
               aria-label={f.label}
               onChange={(e) => set(fmt(Number(e.target.value)))} />
        {/* text, not number: $18,000 wants its comma, and a number input
            cannot show one. The slider carries the stepping this gives up. */}
        <span className="calc-box">
          {f.prefix && <i aria-hidden="true">{f.prefix}</i>}
          <input id={id} type="text" inputMode="numeric" autoComplete="off"
                 value={raw}
                 onChange={(e) => set(e.target.value)}
                 onBlur={() => set(fmt(clampNum(f, raw)))} />
          {f.suffix && <i aria-hidden="true">{f.suffix}</i>}
        </span>
      </div>
      {f.help && <p className="calc-help">{f.help}</p>}
    </div>
  )
}

function clampNum(f, raw) {
  // commas, spaces and a stray $ are all things people type; strip them
  const x = parseFloat(String(raw).replace(/[^0-9.-]/g, ''))
  if (!Number.isFinite(x)) return f.value
  return Math.min(f.max, Math.max(f.min, x))
}

const money = (x) => '$' + fmt(Math.round(x))
const count = (x) => (Math.abs(x % 1) > 0.049 ? x.toFixed(1) : String(Math.round(x)))

function Calculator() {
  const [raw, setRaw] = useState(DEFAULTS)
  const set = (k) => (v) => setRaw((r) => ({ ...r, [k]: v }))
  const n = (k) => clampNum(FIELD[k], raw[k])

  const inq = n('inquiries'), aft = n('after'), lost = n('lost'), lease = n('lease')
  const risk = inq * (aft / 100) * (lost / 100)
  const year = risk * 12 * lease
  const dirty = CALC.fields.some((f) => raw[f.key] !== fmt(f.value))

  return (
    <Reveal className="pm-figure pm-calc">
      <div className="pm-figure-head">
        <h3 className="pm-figure-t">{CALC.title}</h3>
        {dirty && (
          <button type="button" className="calc-reset mono" onClick={() => setRaw(DEFAULTS)}>
            Reset
          </button>
        )}
      </div>

      <div className="calc-grid">
        <div className="calc-in">
          {CALC.fields.map((f) => (
            <CalcField key={f.key} f={f} raw={raw[f.key]} set={set(f.key)} />
          ))}
        </div>

        {/* announced on change, because the whole point of moving a slider is
            the number that comes back */}
        <div className="calc-out" aria-live="polite">
          <div className="calc-o">
            <b className="calc-fig">{count(risk)}</b>
            <span className="calc-o-l">{CALC.outputs[0].label}</span>
          </div>
          <div className="calc-o">
            {/* the sliders can reach nine figures; the type steps down rather
                than breaking a number across two lines */}
            <b className="calc-fig" data-long={money(year).length > 10 ? '' : undefined}>
              {money(year)}
            </b>
            <span className="calc-o-l">{CALC.outputs[1].label}</span>
          </div>
        </div>
      </div>

      <p className="calc-sum">
        <span className="mono">
          {fmt(inq)} &times; {aft}% after hours &times; {lost}% lost
          {' = '}<b>{count(risk)}</b> inquiries a month
          {'  ·  '}
          {count(risk)} &times; 12 months &times; {money(lease)} = <b>{money(year)}</b> a year
        </span>
        <span className="calc-fine">
          This treats every inquiry at risk as a lease that would have signed, so it is a
          ceiling rather than a forecast. {CALC.caption}
        </span>
      </p>
    </Reveal>
  )
}

/* --------------------------------------------------- the software wall ---
   Names set in type, never marks: we are not partnered with any of these
   companies, and a wall of their logos would say that we are.
   Two rails that drift in opposite directions rather than a list, because the
   point of this section is not which twelve — it is that there are many and
   yours is among them. Reading any one name is enough; the motion carries the
   rest. The rails are decorative and hidden from assistive tech; the real,
   ordered list sits beside them and is what a screen reader gets, and what
   everybody gets when motion is turned down.
   Each rail holds its names twice so a -50% slide loops seamlessly, and short
   groups are repeated first so the track is always wider than any screen. */
function Rail({ group, i }) {
  const unit = group.names.length >= 6
    ? group.names
    : Array.from({ length: 4 }, () => group.names).flat()
  return (
    <div className={'pm-rail' + (i ? ' pm-rail--b' : '')}>
      <span className="pm-rail-l mono">{group.label}</span>
      <div className="pm-rail-vp" aria-hidden="true">
        <div className="pm-rail-track">
          {[0, 1].map((k) => (
            <span className="pm-rail-set" key={k}>
              {unit.map((n, j) => (
                <span className="pm-rail-n" key={n + j}>{n}<i>◆</i></span>
              ))}
            </span>
          ))}
        </div>
      </div>
      <ul className="pm-rail-list">
        {group.names.map((n) => <li key={n}>{n}</li>)}
      </ul>
    </div>
  )
}

function SoftwareWall() {
  return (
    <Reveal className="pm-sw">
      {SOFTWARE.groups.map((g, i) => <Rail key={g.label} group={g} i={i} />)}
    </Reveal>
  )
}

/* ------------------------------------------------- the resident journey ---
   Real tabs: arrow keys move between them, the panel is labelled by the
   tab that opened it, and only the open panel is in the document. */
const CONVOS = [
  {
    id: 'request',
    tab: 'Maintenance request',
    who: 'Resident · unit 7A',
    when: 'Wednesday, 1:20pm',
    lines: [
      ['them', '1:20pm', 'The heating in the back bedroom has stopped working.'],
      ['us', '1:21pm', 'Sorry about that. Is the rest of the apartment warm, and is the thermostat showing anything?'],
      ['them', '1:22pm', 'Rest of the apartment is fine. Thermostat looks normal.'],
      ['us', '1:26pm', 'Logged as a work order on your account. Your heating contractor has Thursday between 8 and 11 — I have put you in and you will get a text the evening before.'],
    ],
    did: 'Work order logged in your system, vendor scheduled, resident told when. Nothing waiting on your desk.',
  },
  {
    id: 'prospect',
    tab: 'Prospect, 9:40pm',
    who: 'Prospect · inquiry from your listing',
    when: 'Tuesday, 9:40pm',
    lines: [
      ['them', '9:41pm', 'Hi — is the 2-bed on Marshall still available?'],
      ['us', '9:41pm', 'It is, and it is free from the first. Would you like to see it?'],
      ['them', '9:43pm', 'Yes please, tomorrow if you have anything late morning.'],
      ['us', '9:44pm', 'Booked you in for 11am. You will get a text with the address and who is meeting you there.'],
    ],
    did: 'Tour booked into your calendar. Lead written up before your office opened.',
  },
  {
    id: 'maintenance',
    tab: 'Resident, Saturday',
    who: 'Resident · unit 4B',
    when: 'Saturday, 10:12am',
    lines: [
      ['them', '10:12am', 'My kitchen sink is leaking under the cupboard.'],
      ['us', '10:12am', 'Is water still running, or is it a drip?'],
      ['them', '10:13am', 'A drip. I have put a bowl under it.'],
      ['us', '10:15am', 'That is not an emergency under your building’s rules, so I have raised a work order for Monday, 9 to 12. You will get a reminder on Sunday evening.'],
    ],
    did: 'Work order raised, window confirmed, nobody woken up on a Saturday.',
  },
  {
    id: 'emergency',
    tab: 'Emergency, 2am',
    who: 'Resident · third floor hallway',
    when: 'Thursday, 2:07am',
    lines: [
      ['them', '2:07am', 'Water is coming through the ceiling in the hallway.'],
      ['us', '2:07am', 'Staying on with you. Do not stand under it and keep the hallway light switched off at the breaker.'],
      ['us', '2:09am', 'Your on-call tech is on the way — about forty minutes. Your property manager has been notified.'],
      ['them', '2:10am', 'Thank you. I did not expect anyone to pick up.'],
    ],
    did: 'Escalated against your written rules. On-call tech dispatched, manager notified, call logged.',
  },
  {
    id: 'rent',
    tab: 'Rent question',
    who: 'Resident · unit 12',
    when: 'Monday, 7:52pm',
    lines: [
      ['them', '7:52pm', 'I get paid on the 5th. Will I be charged a late fee?'],
      ['us', '7:53pm', 'Checking your lease terms now.'],
      ['us', '7:54pm', 'Your grace period runs to the 5th, so a payment made that day is not late. I have noted the call on your file so nobody chases you.'],
    ],
    did: 'Answered from the property’s own policy. No guesswork, no promise an agent cannot keep.',
  },
]

function Journey() {
  const [at, setAt] = useState(0)
  const tabs = useRef([])

  const key = (e) => {
    const map = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }
    if (e.key === 'Home' || e.key === 'End') {
      e.preventDefault()
      const i = e.key === 'Home' ? 0 : CONVOS.length - 1
      setAt(i); tabs.current[i]?.focus()
      return
    }
    const d = map[e.key]
    if (!d) return
    e.preventDefault()
    const i = (at + d + CONVOS.length) % CONVOS.length
    setAt(i); tabs.current[i]?.focus()
  }

  const c = CONVOS[at]
  return (
    <div className="pm-journey">
      <div className="pm-tabs" role="tablist" aria-label="Example conversations" onKeyDown={key}>
        {CONVOS.map((x, i) => (
          <button
            key={x.id} type="button" role="tab" id={`jt-${x.id}`}
            ref={(n) => { tabs.current[i] = n }}
            aria-selected={i === at} aria-controls={`jp-${x.id}`}
            tabIndex={i === at ? 0 : -1}
            className={'pm-tab' + (i === at ? ' on' : '')}
            onClick={() => setAt(i)}
          >{x.tab}</button>
        ))}
      </div>

      <Reveal className="pm-panel" bare>
        <div className="pm-panel-top mono">
          <span>Example conversation</span>
          <span>{c.when}</span>
        </div>

        <div className="pm-chat" role="tabpanel" id={`jp-${c.id}`} aria-labelledby={`jt-${c.id}`} tabIndex={0}>
          <p className="pm-chat-who mono">{c.who}</p>
          <ol className="pm-msgs">
            {c.lines.map(([side, t, text], i) => (
              <li key={i} className={'pm-msg pm-msg--' + side}>
                <span className="pm-bub">{text}</span>
                <span className="pm-time mono">{side === 'us' ? 'Your team' : 'Them'} · {t}</span>
              </li>
            ))}
          </ol>
          <p className="pm-did"><b>What happened:</b> {c.did}</p>
        </div>
      </Reveal>
    </div>
  )
}

/* ------------------------------------------- sticky section indicator ---
   Bottom left, out of the reading column. It is a real menu: the button
   opens a list of the sections and each one is a link, so it is a way to
   move around the page and not only a readout of where you are. */
function SectionNav() {
  const [at, setAt] = useState(-1)
  const [open, setOpen] = useState(false)
  const box = useRef(null)

  useEffect(() => {
    let raf = 0
    const read = () => {
      raf = 0
      const line = window.innerHeight * 0.4
      let found = -1
      SECTIONS.forEach(([id], i) => {
        const n = document.getElementById(id)
        if (n && n.getBoundingClientRect().top <= line) found = i
      })
      // stand down over the closing CTA and the footer, where it would sit
      // on top of the copy instead of beside it
      const end = document.querySelector('.pm-cta')
      if (end && end.getBoundingClientRect().top < window.innerHeight * 0.85) found = -1
      setAt(found)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(read) }
    read()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const away = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false) }
    const esc = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('pointerdown', away)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('pointerdown', away)
      document.removeEventListener('keydown', esc)
    }
  }, [open])

  // nothing to point at until the first section is behind you
  const cur = at < 0 ? null : SECTIONS[at]

  return (
    <div className={'pm-secnav' + (cur ? ' show' : '')} ref={box}>
      <div className={'pm-secnav-list' + (open ? ' open' : '')}>
        {SECTIONS.map(([id, n, label]) => (
          <a key={id} href={'#' + id} onClick={() => setOpen(false)}
             aria-current={cur && cur[0] === id ? 'true' : undefined}>
            <i className="mono">{n}</i>{label}
          </a>
        ))}
      </div>
      <button type="button" className="pm-secnav-btn" aria-expanded={open}
              onClick={() => setOpen((v) => !v)}>
        <i className="mono">{cur ? cur[1] : '—'}</i>
        <span>{cur ? cur[2] : 'Contents'}</span>
        <IChevron cls="chev" />
      </button>
    </div>
  )
}

/* ------------------------------------------------------- section shell ---
   The number is in the margin, the heading and prose hold the measure, and
   the side notes sit in the right margin at mono microtype. On a phone the
   three columns become one and the notes follow the prose they annotate. */
function Sec({ id, n, title, children, notes, full, wide = false }) {
  return (
    <section className={'pm-sec' + (wide ? ' pm-sec--wide' : '')} id={id} aria-labelledby={id + '-h'}>
      <div className="wrap pm-grid">
        <Reveal className="pm-n mono" bare>{n}</Reveal>
        <div className="pm-body">
          <Reveal as="h2" className="d2 pm-h" id={id + '-h'}>{title}</Reveal>
          {children}
        </div>
        <div className="pm-notes">
          {(notes || []).map(([label, body, source, url]) => (
            <Reveal className="pm-note" key={label}>
              <span className="pm-note-l mono">[ {label} ]</span>
              <p>{body}</p>
              {source && (
                <p className="pm-note-s mono">
                  {url ? <a href={url} target="_blank" rel="noopener nofollow">{source}</a> : source}
                </p>
              )}
            </Reveal>
          ))}
        </div>
        {/* A figure wants the whole measure, not the prose column: the chart
            and the software wall both died inside 670px. */}
        {full && <div className="pm-full">{full}</div>}
      </div>
    </section>
  )
}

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

        {/* ----------------------------------------------- 04 software */}
        <Sec
          id="software" n="04"
          title={<>Your team works inside the tools <span className="muted">you already use.</span></>}
          notes={[['04.A',
            'Names only, never marks. We work inside these systems; we are not partnered with or endorsed by any of them.']]}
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
          id="get" n="05"
          title={<>What you get <span className="muted">for the hours you buy.</span></>}
          notes={[['05.A',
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

        {/* ------------------------------------------------ 06 journey */}
        <Sec
          id="journey" n="06"
          title={<>From first inquiry <span className="muted">to move-out.</span></>}
          notes={[['06.A',
            'Illustrative, not transcripts. Real conversations are never published — they belong to your residents.']]}
          wide
        >
          <Reveal as="p" className="pm-p">
            The same team takes the 9pm leasing question, the Saturday work order and the 2am
            escalation, which is why the second call never starts from nothing.
          </Reveal>
          <Journey />
        </Sec>

        {/* ----------------------------------------------- 07 how it works */}
        <Sec
          id="how" n="07"
          title={<>How your support team starts. <span className="muted">Three steps.</span></>}
          notes={[['07.A',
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
          id="ai" n="08"
          title={<>Implement AI <span className="muted">on the questions that repeat.</span></>}
          notes={[['08.A',
            'We implement AI inside your stack. We do not build models, and we do not promise a resolution rate.']]}
        >
          <Reveal as="p" className="pm-p pm-p--lead">
            We can implement AI to answer simple, repeat questions instantly — office hours,
            where to park, how to submit a work order. Our team handles everything that needs
            a person, which on a property is most of it.
          </Reveal>
        </Sec>

        {/* -------------------------------------------------- 09 faq */}
        <Sec id="faq" n="09" title={<>Questions <span className="muted">we get asked first.</span></>} wide>
          <Faq items={FAQ} idBase="pmfaq" />
        </Sec>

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

        <SectionNav />
      </div>
    </Page>
  )
}
