/* =====================================================================
   The editorial layout kit.

   Both long industry pages are set the same way: a numbered margin mark, a
   prose column, a narrow column of side notes, and — when a figure needs the
   whole measure — a full-width slot beneath. These two components are that
   system. They were written for the property page and pulled out here the
   day the ecommerce page needed them too, which is why the class prefix is
   still pm-: the stylesheet treats it as the shared editorial namespace.
   ===================================================================== */
import { Fragment, useEffect, useRef, useState } from 'react'
import { Reveal } from './Shell.jsx'
import { IArrow, IChevron } from './Icons.jsx'
import { Logo } from './BrandLogos.jsx'

export function Sec({ id, n, title, children, notes, full, wide = false }) {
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

/* A contents pill that tracks the section you are in. It takes its list from
   the page rather than owning one, and stands down over the closing CTA,
   where it would sit on top of the copy instead of beside it. */
/* ============================================================ logo wall ===
   One row of marks, every one at the same height and in one grey.

   The job here is recognition and nothing more: somebody finds their own
   stack at a glance and stops reading. Brand colour is what we give up for
   that. A dozen palettes at once is noise, and full-colour marks read as a
   partner page — which is not ours to imply, so the line under the wall says
   so plainly rather than hiding in a footnote. It sits directly beneath the
   marks because that is where the eye already is.

   Each mark is the company's own artwork, re-inked and not redrawn; see
   scripts/gen-logos.mjs and data/marks.json. Some of these companies publish
   no mark we could obtain, and a traced trademark would be worse than a plain
   name — so `also` names them in the caption rather than on the wall. Setting
   them in type at logo size was the first try and it read as a louder second
   tier, which is the opposite of what a name-only entry should be.

   Equal height is not equal apparent size, so each mark carries its own
   optical nudge (`k`) and its own aspect (`r`); the row gives the height and
   lets both of those decide the width. */
const andList = (xs) =>
  xs.length < 2 ? xs.join('') : xs.slice(0, -1).join(', ') + ' and ' + xs[xs.length - 1]

export function LogoWall({ marks = [], also = [], note }) {
  return (
    <Reveal className="wall">
      <ul className="wall-row">
        {marks.map((n) => (
          <li key={n}><Logo name={n} /></li>
        ))}
      </ul>
      <p className="wall-cap">
        {also.length > 0 && <><b>Also {andList(also)}.</b>{' '}</>}
        {note}
      </p>
    </Reveal>
  )
}

/* ====================================================== conversation tabs ===
   One panel, a row of tabs above it, and a worked example inside each.

   Both long pages close an argument on this. Prose can say the desk answers
   at 2am; a thread timestamped 2:07am with an answer at 2:07am is the thing
   somebody actually believes. So the register matters more than the markup:
   every line is written the way the work really reads, and the panel says
   "example conversation" out loud, because none of these is a transcript and
   publishing a real one would mean publishing somebody's customer.

   Real tabs, not styled links: arrow keys move between them, Home and End
   jump to the ends, roving tabindex keeps the group one stop on the way
   through, and only the open panel is in the document. `idp` namespaces the
   ids so two of these can sit on one page without colliding.

   Each convo is { id, tab, who, when, lines: [side, time, text][], did },
   where side is 'them' or 'us'. */
export function ConvoTabs({ convos, label = 'Example conversations', idp = 'ct' }) {
  const [at, setAt] = useState(0)
  const tabs = useRef([])

  const key = (e) => {
    const map = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }
    if (e.key === 'Home' || e.key === 'End') {
      e.preventDefault()
      const i = e.key === 'Home' ? 0 : convos.length - 1
      setAt(i); tabs.current[i]?.focus()
      return
    }
    const d = map[e.key]
    if (!d) return
    e.preventDefault()
    const i = (at + d + convos.length) % convos.length
    setAt(i); tabs.current[i]?.focus()
  }

  const c = convos[at]
  return (
    <div className="pm-journey">
      <div className="pm-tabs" role="tablist" aria-label={label} onKeyDown={key}>
        {convos.map((x, i) => (
          <button
            key={x.id} type="button" role="tab" id={`${idp}t-${x.id}`}
            ref={(n) => { tabs.current[i] = n }}
            aria-selected={i === at} aria-controls={`${idp}p-${x.id}`}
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

        <div className="pm-chat" role="tabpanel" id={`${idp}p-${c.id}`} aria-labelledby={`${idp}t-${c.id}`} tabIndex={0}>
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

/* ============================================================== the ledger ===
   A numbered list where the number means something, or a plain one where it
   does not. Three pages use it: steps in a sequence get `steps`, concurrent
   facts get `plain` and no numbers at all, because 01/02/03 on a list that is
   not a sequence is decoration pretending to be structure.

   `hl` sets the items' heading level: they sit at h3 under a section's h2,
   but at h4 when a sub-head comes between. Saying so is what makes heading
   navigation land where a reader expects. */
export function Ledger({ items, steps = false, plain = false, marked = false, hl: H = 'h3' }) {
  const Tag = plain ? 'ul' : 'ol'
  /* `marked`: the rows carry their own marker in the first column rather than
     a running number — "Day one", "Days two to four". A sequence whose steps
     are already named should say the name, not count them again. */
  return (
    <Tag className={'ec-layers' + (steps ? ' is-steps' : '') + (plain ? ' is-plain' : '')
      + (marked ? ' is-marked' : '')}>
      {items.map((row, i) => {
        const [mark, t, b] = marked ? row : [null, row[0], row[1]]
        return (
          <Reveal as="li" className="ec-layer" key={t} delay={i * 70}>
            {marked
              ? <span className="ec-layer-n mono">{mark}</span>
              : !plain && (
                <span className="ec-layer-n mono" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              )}
            <div><H>{t}</H><p>{b}</p></div>
          </Reveal>
        )
      })}
    </Tag>
  )
}

/* ============================================================ the manifest ===
   Where it arrives, what lands, who takes it — the same three columns on
   every page that runs one. It is a table of work, not a feature grid: the
   first column is the channel because that is what a reader recognises first,
   and the last is the routing rule, stated per kind of work rather than as a
   claim about how much the AI gets through.

   `takes` maps the routing key to its words, so a page can say "a person" in
   its own register without the component knowing anything about AI. */
export function Manifest({ rows, takes, head = ['Where it arrives', 'What lands', 'Who takes it'] }) {
  return (
    <div className="ec-queue">
      <div className="ec-queue-head mono" aria-hidden="true">
        {head.map((h) => <span key={h}>{h}</span>)}
      </div>
      {rows.map(([t, where, who, b], i) => (
        <Reveal className="ec-row" key={t} delay={i * 50}>
          <span className="ec-row-ch mono">{where}</span>
          <div className="ec-row-b">
            <h3>{t}</h3>
            <p>{b}</p>
          </div>
          <span className={'ec-row-who mono is-' + who}>{takes[who]}</span>
        </Reveal>
      ))}
    </div>
  )
}

/* ======================================================= the cost table ===
   Two arrangements side by side, row by row. A real <table>: the rows are
   the same question asked of both columns, which is exactly what a table is
   for, and a screen reader reading "Nights and weekends — SphereCode —
   covered" gets the comparison the sighted reader gets.

   One number on it is sourced and the citation sits directly under the
   table, linked, because it is a federal statistic and anybody is entitled
   to check it. Everything else is a difference in how the two arrangements
   work rather than a measurement, and the footnote says so rather than
   letting the table imply otherwise.

   On a narrow screen the row label stays put and the two answers stack under
   it, so the comparison survives without a horizontal scroller. */
export function CostTable({ cost }) {
  return (
    <Reveal className="cmp">
      <table className="cmp-t">
        <caption className="cmp-cap">
          What each arrangement costs you, and what it asks of you
        </caption>
        <thead>
          <tr>
            <th scope="col"><span className="sr">What</span></th>
            {cost.columns.map((c, i) => (
              <th scope="col" key={c} className={i ? 'is-us' : undefined}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {cost.rows.map(([label, a, b]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              <td data-l={cost.columns[0]}>{a}</td>
              <td data-l={cost.columns[1]} className="is-us">{b}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="cmp-src mono">
        <a href={cost.source.url} target="_blank" rel="noopener noreferrer">
          {cost.source.text}
        </a>
      </p>
      <p className="cmp-fine">{cost.footnote}</p>
    </Reveal>
  )
}

/* ================================================ the assistant add-on ===
   An add-on, and the copy leads with that — this is work for an account
   that already has a desk running, not a second thing sold cold. Kept to a
   plain list of what the work actually is, because the argument was already
   made above it and repeating it here would just be louder. */
export function Assistants({ items, cta }) {
  return (
    <Reveal className="va">
      <ul className="va-grid">
        {items.map((t) => <li key={t}>{t}</li>)}
      </ul>
      <div className="va-cta">{cta}</div>
    </Reveal>
  )
}

/* ===================================================== the client strip ===
   The only place on the site where a client is named, and the only place
   where website work is mentioned at all — it is a fact about one job, not
   something we sell, and it must never read as a service.

   Facts, not adjectives: each card is a short list of things that are true
   and checkable, with a link to the company so anybody can go and look. The
   quote slot renders nothing at all when it is empty, so a real one can be
   dropped into data/work.json later without touching this file. No invented
   quotes stand in for the gap in the meantime. */
export function WorkCards({ clients, heading, lede, nums = true, hl: NH = 'h3' }) {
  /* the number is an index into the full list; a page showing one client has
     nothing to index, so it is dropped rather than left pointing at nothing */
  const showN = nums && clients.length > 1
  return (
    <div className="work">
      {(heading || lede) && (
        <Reveal className="work-top">
          {heading && <h2 className="d2 work-h">{heading}</h2>}
          {lede && <p className="work-lede">{lede}</p>}
        </Reveal>
      )}
      <ul className="work-rows">
        {clients.map((c, i) => (
          <Reveal as="li" className="wkr" key={c.id} delay={i * 80}>
            <div className="wkr-id">
              {showN && <span className="wkr-n mono" aria-hidden="true">{c.n}</span>}
              <span className="wkr-tag mono">{c.tag}</span>
              <NH className="wkr-name">{c.name}</NH>
              <p className="wkr-line">{c.line}</p>
              <a className="wkr-a mono" href={c.url} target="_blank" rel="noopener noreferrer">
                {c.url.replace(/^https?:\/\//, '')}
                <IArrow size={13} />
                <span className="sr"> (opens in a new tab)</span>
              </a>
            </div>
            <div className="wkr-side">
              <dl className="wkr-facts">
                {c.facts.map(([k, v]) => (
                  <Fragment key={k}>
                    <dt className="mono">{k}</dt>
                    <dd>{v}</dd>
                  </Fragment>
                ))}
              </dl>
              {c.quote ? <blockquote className="wkr-q">{c.quote}</blockquote> : null}
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  )
}

export function SectionNav({ sections, endSel = '.pm-cta' }) {
  const [at, setAt] = useState(-1)
  const [open, setOpen] = useState(false)
  const box = useRef(null)

  useEffect(() => {
    let raf = 0
    const read = () => {
      raf = 0
      const line = window.innerHeight * 0.4
      let found = -1
      sections.forEach(([id], i) => {
        const n = document.getElementById(id)
        if (n && n.getBoundingClientRect().top <= line) found = i
      })
      // stand down over the closing CTA and the footer, where it would sit
      // on top of the copy instead of beside it
      const end = document.querySelector(endSel)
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
  const cur = at < 0 ? null : sections[at]

  return (
    <div className={'pm-secnav' + (cur ? ' show' : '')} ref={box}>
      <div className={'pm-secnav-list' + (open ? ' open' : '')}>
        {sections.map(([id, n, label]) => (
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

/* ---------------------------------------------------- the calculator ---
   Written for the property page, pulled out here when ecommerce needed the
   same instrument with different arithmetic. The shell owns everything
   fiddly — commas that survive typing, clamping on blur, a Reset that only
   appears once something has been touched, the live region — and the page
   supplies only the sum.

   `spec` is the JSON block: { title, caption, fields:[{key,label,value,min,
   max,step,prefix,suffix,help}] }. `compute` is handed a reader for the
   current clamped value of any field and returns { outs, sum, fine }:
   outs is up to two [figure, label] pairs, sum is the arithmetic written
   out in full, fine is the honesty line under it. The arithmetic is always
   printed, because a number a reader cannot reconstruct is a claim. */

export const fmt = (x) => x.toLocaleString('en-US')
export const money = (x) => '$' + fmt(Math.round(x))
export const count = (x) => (Math.abs(x % 1) > 0.049 ? x.toFixed(1) : String(Math.round(x)))

export function clampNum(f, raw) {
  // commas, spaces and a stray $ are all things people type; strip them
  const x = parseFloat(String(raw).replace(/[^0-9.-]/g, ''))
  if (!Number.isFinite(x)) return f.value
  return Math.min(f.max, Math.max(f.min, x))
}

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

export function Calc({ spec, compute }) {
  const fields = spec.fields
  const byKey = Object.fromEntries(fields.map((f) => [f.key, f]))
  const defaults = () => Object.fromEntries(fields.map((f) => [f.key, fmt(f.value)]))

  const [raw, setRaw] = useState(defaults)
  const set = (k) => (v) => setRaw((r) => ({ ...r, [k]: v }))
  const n = (k) => clampNum(byKey[k], raw[k])
  // compare against the formatted default, or Reset is on from the first paint
  const dirty = fields.some((f) => raw[f.key] !== fmt(f.value))

  const { outs, sum, fine } = compute(n)

  return (
    <Reveal className="pm-figure pm-calc">
      <div className="pm-figure-head">
        <h3 className="pm-figure-t">{spec.title}</h3>
        {dirty && (
          <button type="button" className="calc-reset mono" onClick={() => setRaw(defaults)}>
            Reset
          </button>
        )}
      </div>

      <div className="calc-grid">
        <div className="calc-in">
          {fields.map((f) => (
            <CalcField key={f.key} f={f} raw={raw[f.key]} set={set(f.key)} />
          ))}
        </div>

        {/* announced on change, because the whole point of moving a slider is
            the number that comes back */}
        <div className="calc-out" aria-live="polite">
          {outs.map(([figure, label]) => (
            <div className="calc-o" key={label}>
              {/* the sliders can reach nine figures; the type steps down
                  rather than breaking a number across two lines */}
              <b className="calc-fig" data-long={String(figure).length > 10 ? '' : undefined}>
                {figure}
              </b>
              <span className="calc-o-l">{label}</span>
            </div>
          ))}
        </div>
      </div>

      <p className="calc-sum">
        <span className="mono">{sum}</span>
        <span className="calc-fine">{fine} {spec.caption}</span>
      </p>
    </Reveal>
  )
}
