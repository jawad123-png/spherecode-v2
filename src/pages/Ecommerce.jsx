/* =====================================================================
   Ecommerce — set the same way as the property page: a numbered margin
   mark, a prose column, side notes, and figures that take the whole
   measure. Same system, different instruments, because the argument is a
   different one.

   Property's argument is a gap in the clock, so its instrument is a dial.
   This page's argument is that a store has no closing time and the messages
   arrive on five different doorsteps, so its instruments are a week of 168
   hours and a wall of the tools those messages come from.

   Nothing here is a statistic. The week grid is arithmetic and says so; the
   example conversation is labelled an example. There is no sourced figure on
   this page because the ones in circulation for ecommerce support are vendor
   estimates with no primary source behind them, and one invented number here
   would undo everything the property page's cited ones earn.
   ===================================================================== */
import { useEffect, useState } from 'react'
import { Page, Reveal, bookHref, bookAttrs, href } from '../ui/Shell.jsx'
import { Sec, SectionNav, LogoWall, ConvoTabs, Ledger, Manifest, CostTable, Assistants, WorkCards, fmt, money } from '../ui/Editorial.jsx'
import Faq from '../ui/Faq.jsx'
import { IArrow } from '../ui/Icons.jsx'
import STACK from '../../data/stack.json'
import WEEK from '../../data/week.json'
import WORTH from '../../data/worth.json'
import CONVOS from '../../data/convos.json'
import COST from '../../data/cost.json'
import VA from '../../data/assistants.json'
import WORK from '../../data/work.json'

const SECTIONS = [
  ['hours', '01', 'The hours'],
  ['stack', '02', 'Your stack'],
  ['handle', '03', 'What we handle'],
  ['convos', '04', 'Conversations'],
  ['worth', '05', 'What it is worth'],
  ['cost', '06', 'What it costs'],
  ['hard', '07', 'A hard one'],
  ['how', '08', 'How it works'],
  ['assistants', '09', 'Add an assistant'],
  ['faq', '10', 'Questions'],
]

/* --------------------------------------------------- the hero braid ---
   Five channels arrive from the left on their own lines, braid together in
   the middle, and leave as one. It is the page's whole argument in a single
   drawing and it asserts nothing, so it needs no source.

   It draws itself on: each line is a dashed stroke whose offset animates to
   zero, staggered the way the lines arrive. The settled state is the drawn
   line and JS opts it into the animation, so reduced motion or a dead script
   leaves a finished picture rather than an empty box. */
const LANES = ['Email', 'Live chat', 'Instagram DM', 'WhatsApp', 'Phone']

function Braid() {
  const [draw, setDraw] = useState(false)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) return
    setDraw(true)
  }, [])

  /* five lanes, evenly spaced, in a 250-tall box: lane centres land at
     25 / 75 / 125 / 175 / 225, which is exactly the centre of each row of a
     five-row grid the same height. That is why the labels beside it can be
     an ordinary grid and still line up with the drawing. */
  const W = 660, H = 250, GAP = H / LANES.length
  const mid = H / 2

  return (
    <figure className={'ec-braid' + (draw ? ' is-draw' : '')}>
      <div className="ec-braid-in">
        {/* the labels are the content; the drawing beside them is decoration */}
        <ul className="ec-braid-keys">
          {LANES.map((label, i) => (
            <li key={label} className={i === 2 ? 'is-acc' : undefined}>{label}</li>
          ))}
        </ul>

        <svg viewBox={`0 0 ${W} ${H}`} className="ec-braid-svg" aria-hidden="true">
          {LANES.map((label, i) => {
            const y = GAP / 2 + i * GAP
            const d = `M0 ${y} H170 C330 ${y} 340 ${mid} 470 ${mid} H${W - 16}`
            return <path key={label} className={'ec-lane' + (i === 2 ? ' is-acc' : '')}
                         d={d} style={{ '--i': i }} />
          })}
          <circle className="ec-braid-dot" cx={W - 10} cy={mid} r="5.5" />
        </svg>
      </div>

      <figcaption className="ec-braid-cap mono">
        Five places they write <i>&middot;</i> one team answering
      </figcaption>
    </figure>
  )
}

/* ------------------------------------------------ 01 · the 168 hours ---
   168 squares, one per hour of a week. The hours a Monday-to-Friday desk
   covers are hollow outlines; the rest are filled in the accent, because the
   uncovered hours are the thing being sold against. Same inversion as the
   property page's dial, so the two pages read as one argument. */
function WeekGrid() {
  const cells = []
  for (let d = 0; d < 7; d++) {
    for (let h = 0; h < 24; h++) {
      cells.push(d < 5 && h >= WEEK.openFrom && h < WEEK.openTo)
    }
  }
  const covered = cells.filter(Boolean).length
  const hr = (h) => (h % 12 === 0 ? 12 : h % 12) + (h < 12 ? 'am' : 'pm')

  return (
    <Reveal className="pm-figure ec-week">
      <div className="pm-figure-head">
        <h3 className="pm-figure-t">{WEEK.title}</h3>
        <span className="pm-figure-k mono">{WEEK.key}</span>
      </div>

      <div className="ec-week-wrap">
        <div className="ec-week-days" aria-hidden="true">
          {WEEK.days.map((d) => <span key={d}>{d}</span>)}
        </div>
        {/* decorative — the two figures and the sentence below carry the data */}
        <div className="ec-week-grid" aria-hidden="true">
          {cells.map((isOpen, k) => (
            <span key={k} className={isOpen ? 'on' : ''} style={{ '--i': k }} />
          ))}
        </div>
        <div className="ec-week-key mono" aria-hidden="true">
          <span><i className="k k--open" />Desk open</span>
          <span><i className="k k--shut" />Nobody on</span>
        </div>
      </div>

      <div className="ec-week-read">
        <div className="ec-week-figs">
          <p className="ec-week-fig">
            <b>{covered}</b><span className="mono">hours covered</span>
          </p>
          <p className="ec-week-fig is-acc">
            <b>{168 - covered}</b><span className="mono">hours not</span>
          </p>
        </div>
        <p className="ec-week-note">
          A desk that runs Monday to Friday, {hr(WEEK.openFrom)} to {hr(WEEK.openTo)}, covers{' '}
          {covered} of the 168 hours in a week. Your store is open for all of them, and so is the
          inbox. That is arithmetic, not a forecast.
        </p>
      </div>
    </Reveal>
  )
}

/* ------------------------------------------------- 02 · the tool wall ---
   The wall itself lives in Editorial.jsx — the property page runs the same
   one. This page only says which marks go on it, and that list is in
   data/stack.json so it can be corrected without touching code. */
function ToolWall() {
  return <LogoWall marks={STACK.marks} also={STACK.also} note={STACK.note} />
}

/* --------------------------------------------------- 03 · what we do --- */
/* The heading asks two things — what lands, and who takes it — so the row
   answers both. The third column is the routing rule from 05 stated per
   kind of work, not a claim about how much the AI gets through. */
const HANDLE = [
  ['Where is my order', 'Email · Chat · DM', 'ai',
   'Tracking chased, the carrier contacted, and the customer told the truth rather than a holding line.'],
  ['Pre-sale questions', 'Chat · DM', 'ai',
   'Sizing, stock, compatibility, delivery dates — the ones that close a sale, answered while the cart is still open.'],
  ['Returns and exchanges', 'Email · Chat', 'person',
   'Processed end to end inside your helpdesk and your store, to your policy, with the label sent.'],
  ['Damage and missing items', 'Email · DM · Phone', 'person',
   'Photos collected, the claim opened, the replacement moved, and the refund decided against limits you set.'],
  ['Calls and callbacks', 'Phone', 'person',
   'Order problems, returns, and the customers who’d rather talk than type, answered in your brand’s name.'],
  ['Comments and public DMs', 'Instagram · Facebook · TikTok', 'person',
   'Answered in the same queue as email, so nothing sits unread in an app nobody has open — and nothing awkward is answered in public by a machine.'],
  ['Peak and launch cover', 'Every channel', 'team',
   'Extra hands for a drop, a sale, or the week volume triples — and we stand down afterwards.'],
]

const TAKES = {
  ai: 'A person (AI can help)',
  person: 'A person',
  team: 'The whole team',
}

/* -------------------------------------------- 05 · one difficult one ---
   Labelled an example, because it is one. Not a transcript, and no real
   order or customer appears in it. */
const HARD = [
  ['The ask is outside your policy',
   'Not a tracking question. A judgment call, arriving on a Sunday, from someone already annoyed.',
   [['them', 'Live chat · Sunday 9:12pm',
     'Box arrived crushed and the mug inside is broken. I want a refund and a replacement sent out.']]],
  ['The agent knows the limit before answering',
   'Every agent knows exactly what they can offer without asking — replacement value, refund ceiling, the exceptions. Outside that line nobody improvises.',
   [['us', '9:14pm',
     'Sorry — that should not have arrived like that. I am sending a replacement now, and I have put the refund to the team. I will confirm by email today.']]],
  ['It reaches you as a decision, not a forwarded mess',
   'One short note: the order, the reason, what has already been done, and what we would do. You reply yes or no.',
   null],
  ['Your answer becomes the rule',
   'Whatever you decide goes into the playbook and the macro library that week, so the same question never comes back to you twice.',
   [['us', 'Monday 8:40am',
     'Refund approved and on its way back to your card. The replacement ships today.']]],
]

const ESCALATION = [
  ['Order', '#10482 · third order this year'],
  ['Asked for', 'Refund and replacement'],
  ['Already done', 'Replacement dispatched — inside the limit'],
  ['Needs you', 'The refund is above the agreed ceiling'],
  ['We would', 'Approve — damage photos attached'],
]

function Hard() {
  return (
    <ol className="ec-chain">
      {HARD.map(([title, body, lines], i) => (
        <Reveal as="li" className="ec-step" key={title} delay={i * 70}>
          <span className="ec-step-n mono" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          <div className="ec-step-t">
            <h3>{title}</h3>
            <p>{body}</p>
          </div>
          <div className="ec-step-art">
            {lines
              ? lines.map(([who, when, text]) => (
                  <div className={'ec-msg ec-msg--' + who} key={text}>
                    <span className="ec-msg-m mono">{when}</span>
                    <p>{text}</p>
                  </div>
                ))
              : (
                <div className="ec-esc">
                  <span className="ec-esc-l mono">Escalation · for approval</span>
                  <dl>
                    {ESCALATION.map(([k, v]) => (
                      <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                    ))}
                  </dl>
                </div>
              )}
          </div>
        </Reveal>
      ))}
    </ol>
  )
}

/* ------------------------------------------------- 06 / 07 · ledgers --- */
const LAYERS = [
  ['AI takes the repeat questions',
   'Order status, shipping windows, store info, sizing — answered the moment they arrive, from your own catalog and your own policy. We set it up inside the tool you already pay for, and you own the account.'],
  ['A person takes everything else',
   'Returns, damage, an angry customer, anything needing judgment. Handoff rules decide, written with you before anything goes live — not guesswork in the moment.'],
  ['We read it every week',
   'We go through what the AI handled, correct what it got wrong, and update it before a sale or a launch. AI replies are scored against your rules exactly like a person’s.'],
]

const STEPS = [
  ['Access and playbook',
   'You give us the narrowest permissions that let the work happen. We write the playbook — tone, policy, discretion limits, escalation — and you approve it before anything goes live.'],
  ['A paid pilot week',
   'One real queue, five days, reported daily. You judge it on your own first-reply and resolution numbers, and you keep the playbook either way.'],
  ['Scale at your pace',
   'Add hours, channels or people when the volume says so. Stop when it does not. No long contract.'],
]

/* `plain` drops the numbers and the list semantics. 06 and 07 are a layering
   and a sequence, so their rows are numbered and ordered. 04 is five things
   that change, in no particular order — numbering it would claim an order
   that is not there, so it gets a plain list and a rule between the rows. */

/* ----------------------------------------------- 04 · what it is worth ---
   What the uncovered hours cost, and what covering them yourself would take.

   Shown as worked examples rather than sliders. A calculator asks the reader
   to supply the numbers that make the argument, which on a first visit they
   do not have to hand; three worked stores make the same case while they are
   still reading, and the conversation above them shows what any of it
   actually looks like.

   Every figure in the table is derived here from ASSUMPTIONS, never typed in
   twice, so the table can never drift from the assumptions printed beneath
   it. The cost side is deliberately expressed in WORK rather than money: we
   put no price on this site, and a saving we have not measured is not ours
   to claim — but the hours are arithmetic, and they make the better point
   anyway. Even the busiest column is about one person's worth of work,
   arriving in hours one person cannot be rostered across. */
const EX = WORTH.examples
const A = EX.assumptions
/* 173 is a full-time month: 40 hours a week over 52 weeks, divided by 12 */
const FTE_MONTH = 173


function Examples() {
  const cols = EX.columns.map((c) => {
    const after = c.msgs * (A.after / 100)
    const hours = (after * A.handle) / 60
    const orders = after * (A.lost / 100)
    return {
      ...c,
      after,
      hours,
      fte: hours / FTE_MONTH,
      orders,
      year: orders * 12 * A.aov,
    }
  })
  /* fmt, not count: count rounds but does not group, and 1800 in a column
     under 1,500 reads as a different order of magnitude. Kept to one decimal
     so every row reconciles with the money row below it. */
  const num = (x) => fmt(Math.round(x * 10) / 10)
  const rows = [
    ['Messages a month', (c) => fmt(c.msgs)],
    ['Arriving outside your hours', (c) => num(c.after)],
    ['Work waiting in those hours', (c) => num(c.hours) + ' hrs'],
    ['As a full-time person', (c) => c.fte.toFixed(1)],
    ['Orders at risk a month', (c) => num(c.orders)],
  ]
  return (
    <Reveal className="pm-figure ec-ex">
      <div className="pm-figure-head">
        <h3 className="pm-figure-t">{EX.title}</h3>
      </div>
      <p className="pm-figure-k mono">{EX.key}</p>

      {/* a table, because it is one: five measures across three stores, and
          the point is reading along a row as much as down a column */}
      <div className="ec-ex-scroll">
        <table className="ec-ex-t">
          <thead>
            <tr>
              <th scope="col"><span className="sr">Measure</span></th>
              {cols.map((c) => (
                <th scope="col" key={c.label}>
                  <span className="ec-ex-h">{c.label}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, read]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                {cols.map((c) => <td key={c.label} className="mono">{read(c)}</td>)}
              </tr>
            ))}
            <tr className="ec-ex-sum">
              <th scope="row">Order value at risk a year</th>
              {cols.map((c) => <td key={c.label}>{money(c.year)}</td>)}
            </tr>
          </tbody>
        </table>
      </div>

      <p className="calc-sum">
        <span className="mono">
          Assumed throughout: {A.after}% of messages arrive outside the hours you cover
          {'  ·  '}{A.handle} min to handle one
          {'  ·  '}{A.lost}% of those after-hours messages are a sale a slow reply loses you
          {'  ·  '}{money(A.aov)} average order
        </span>
        <span className="calc-fine">
          This treats every at-risk message as an order that would have been placed, so each
          column is a ceiling rather than a forecast. {EX.footnote}
        </span>
      </p>
    </Reveal>
  )
}

const FAQ = [
  ['Who are the agents?',
   'Customer support agents trained and managed by SphereCode, in our offices, dedicated to your account and answering in your name. The same people stay on your store.'],
  ['Do I need the AI to work with you?',
   'No. People only, AI only, or both. Plenty of brands start with a trained team on the queue and add the AI later, or never.'],
  ['Which AI do you use?',
   'The AI built into the tools you already have. We set it up, train it on your store and manage it. We did not build our own AI, and we will not ask you to change helpdesk to suit us.'],
  ['Who pays for the software?',
   'You pay the tools directly and own the accounts, so everything stays yours if we part ways. We do not mark up software — we charge for setting it up, managing it, and the team behind it.'],
  ['Will my customers know?',
   'No. We answer in your name, inside your helpdesk, from your addresses. The conversation history is yours and stays in your account.'],
  ['What happens when the AI gets something wrong?',
   'The handoff rules pass the conversation to a person, and we fix the answer in that week’s review so the same mistake does not come back.'],
]

export default function Ecommerce() {
  return (
    <Page current="ecommerce" accent="ecommerce" overlay>
      <div className="pm ec">
        {/* ------------------------------------------------------- hero */}
        <section className="pm-hero ec-hero" data-cover>
          <div className="wrap pm-hero-in">
            <div className="pm-hero-t">
              <Reveal as="span" className="eyebrow">Customer support for ecommerce brands</Reveal>
              <Reveal as="h1" className="d1 pm-h1" delay={60}>
                Your store never closes.{' '}
                <span className="muted">Neither should the inbox.</span>
              </Reveal>
              <Reveal as="p" className="lede pm-lede" delay={120}>
                Outsourced customer support for ecommerce brands. Our team becomes your support
                desk &mdash; email, live chat, Instagram, WhatsApp and phone in one queue, answered
                inside the helpdesk you already use, in your name.
              </Reveal>
              <Reveal className="btn-row" delay={180}>
                <a className="btn btn--ink" href={bookHref()} {...bookAttrs()}>
                  Book a 15-minute call <IArrow />
                </a>
                <a className="btn btn--ghost" href="#how">See how it works</a>
              </Reveal>
            </div>

            <Reveal className="ec-hero-art" delay={260}><Braid /></Reveal>
          </div>
        </section>

        {/* -------------------------------------------------- 01 hours */}
        <Sec
          id="hours" n="01"
          title={<>The store is open all week. <span className="muted">The desk is not.</span></>}
          notes={[
            ['01.A',
             'Peak is worse, not better. Volume climbs in the week before a sale or a drop, and it climbs hardest in the hours nobody is on.'],
            ['01.B',
             'We cover the hours you pick — evenings, weekends, overnight, or all of it. You are not buying a bundle.'],
          ]}
          full={<WeekGrid />}
          wide
        >
          <Reveal as="p" className="pm-p">
            A customer with a question at 10pm does not wait until Monday. They open a second tab,
            and the answer they get there is the one that keeps the sale.
          </Reveal>
          <Reveal as="p" className="pm-p">
            Hiring your way out of it means hiring for the hours you cannot fill — a night
            shift, a weekend rotation, cover for the week volume triples. You can&rsquo;t hire a
            full person for 123 scattered hours. That&rsquo;s exactly the gap we fill.
          </Reveal>
        </Sec>

        {/* -------------------------------------------------- 02 stack */}
        <Sec
          id="stack" n="02"
          title={<>We answer inside the tools <span className="muted">you already pay for.</span></>}
          notes={[['02.A',
            'Nothing is migrated and you do not buy another tool to make this work. Your helpdesk, your store, your accounts — we are users on them, at the narrowest permissions that let the work happen.']]}
          full={<ToolWall />}
          wide
        >
          <Reveal as="p" className="pm-p">
            Your customers write on whichever doorstep they already use. We take all of them into
            one queue, answer from your catalog and your policy, and leave the history where it
            belongs — in your account.
          </Reveal>
        </Sec>

        {/* ------------------------------------------------- 03 handle */}
        <Sec
          id="handle" n="03"
          title={<>What lands in the inbox, <span className="muted">and who takes it.</span></>}
          notes={[['03.A',
            'Pick the queues you want covered. A brand that only wants evenings and weekends on live chat is a normal way to start.']]}
          full={
            <Manifest rows={HANDLE} takes={TAKES} />
          }
          wide
        >
          <Reveal as="p" className="pm-p">
            Seven kinds of work, one dedicated team rather than seven separate queues — so the
            customer who asks about a delivery and then about a refund talks to people who already
            know the order.
          </Reveal>
        </Sec>

        {/* ------------------------------------------------- 04 convos */}
        <Sec
          id="convos" n="04"
          title={<>The same desk takes the 11pm question <span className="muted">and the Sunday complaint.</span></>}
          notes={[['04.A',
            'Written examples, not transcripts. No real customer, order, product or store appears in any of them, and none ever will \u2014 publishing a real thread would mean publishing somebody\u2019s customer.']]}
          wide
        >
          <Reveal as="p" className="pm-p">
            Five of them, taken across one week, and deliberately the ordinary ones. Every one
            arrived outside your hours, and none was still waiting when you opened.
          </Reveal>
          <ConvoTabs convos={CONVOS.ecommerce} label="Example customer conversations" idp="ec" />
        </Sec>

        {/* -------------------------------------------------- 05 worth */}
        <Sec
          id="worth" n="05"
          title={<>What it changes, <span className="muted">and what the gap is worth.</span></>}
          notes={[
            ['05.A',
             'Covering a whole week with your own staff is 168 hours against a 40-hour week — 4.2 people before anybody takes vacation, falls ill or goes to lunch. That is the arithmetic, not a quote.'],
            ['05.B',
             'You pay for the hours you cover, so a brand that only wants evenings and weekends is not carrying a night shift it uses twice.'],
          ]}
          full={
            <>
              <Ledger items={WORTH.changes.rows} plain />
              <Examples />
            </>
          }
          wide
        >
          <Reveal as="p" className="pm-p">
            The work in those hours is real but rarely a whole job: too much to absorb, too
            little to hire for, and all of it at night and at weekends. Below, what a year of
            those evenings comes to at three sizes of store.
          </Reveal>
        </Sec>

        {/* ---------------------------------------------------- 06 cost */}
        <Sec
          id="cost" n="06"
          title={<>A full support team <span className="muted">for less than one in-house hire.</span></>}
          notes={[['06.A',
            'You pay for the hours you cover, so a brand that only wants evenings and weekends is not carrying a night shift it uses twice.']]}
          full={<CostTable cost={COST} />}
          wide
        >
          <Reveal as="p" className="pm-p">{COST.body}</Reveal>
        </Sec>

        {/* --------------------------------------------------- 07 hard */}
        <Sec
          id="hard" n="07"
          title={<>The easy tickets are easy. <span className="muted">This is the one that decides it.</span></>}
          notes={[['07.A',
            'An example, written to show the shape of the work. It is not a transcript, and no real customer or order appears in it.']]}
          full={<Hard />}
          wide
        >
          <Reveal as="p" className="pm-p">
            Anyone can answer a tracking question. What you are really buying is what happens when
            the answer is not in the policy — and whether it reaches you as a decision or as a
            forwarded mess.
          </Reveal>
        </Sec>

        {/* ---------------------------------------------------- 08 how */}
        {/* Two halves of one question. The steps are how the desk starts; the
            layers underneath are how it runs once it has. They used to be two
            numbered sections and read as two subjects, which they are not —
            a buyer asking "how does this actually work" wants both answers in
            one place. The sub-head keeps them legible as separate arguments. */}
        <Sec
          id="how" n="08"
          title={<>How your support desk starts, <span className="muted">and how it runs.</span></>}
          notes={[
            ['08.A',
             'Live in about two weeks from the day access lands. The pilot week is paid, at a reduced rate, and you can stop after it.'],
            ['08.B',
             'We do not build AI and we do not resell it. You pay the tool directly and own the account, so it stays yours if we part ways.'],
          ]}
          full={
            <>
              <Ledger items={STEPS} steps />
              <Reveal as="h3" className="ec-sub" id="ai">AI and people</Reveal>
              <Reveal as="p" className="pm-p ec-sub-p">
                AI layered into the support you already have, not a replacement for a person. The
                moment a question needs judgment, it is already with someone who has it.
              </Reveal>
              <Ledger items={LAYERS} plain hl="h4" />
            </>
          }
          wide
        >
          <Reveal as="p" className="pm-p">
            You can stop after step two. The pilot week exists so the decision gets made on your own
            numbers rather than on a deck.
          </Reveal>
        </Sec>

        {/* ---------------------------------------------- 09 assistants */}
        <Sec
          id="assistants" n="09"
          title={<>Need more hands? <span className="muted">Add a dedicated assistant.</span></>}
          notes={[['09.A',
            'The same people, the same playbook and the same month-to-month terms as the support desk. It is an add-on to an account that is already running, not a separate engagement.']]}
          full={
            <Assistants
              items={VA.ecommerce}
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

        {/* ---------------------------------------------------- 10 faq */}
        <section className="pm-sec pm-sec--wide" id="faq" aria-labelledby="ec-faq-h">
          <div className="wrap pm-grid">
            <Reveal className="pm-n mono" bare>10</Reveal>
            <div className="pm-body">
              <Reveal as="h2" className="d2 pm-h" id="ec-faq-h">
                Questions <span className="muted">we get asked first.</span>
              </Reveal>
            </div>
            <div className="pm-notes" />
            <div className="pm-full">
              <Faq idBase="ec-faq" items={FAQ} />
            </div>
          </div>
        </section>

        {/* ------------------------------------------------- client strip */}
        {/* Unnumbered on purpose: the numbered sections are one argument in
            parts, and this is evidence standing beside it rather than the
            next step in it. Only the two stores show here. */}
        <section className="work-strip" aria-labelledby="ec-work-h">
          <div className="wrap">
            <WorkCards
              clients={WORK.clients.filter((c) => c.pages.includes('ecommerce'))}
              heading={<span id="ec-work-h">Work we already run.</span>}
              lede="Named with their permission, and described in facts you can check."
            />
          </div>
        </section>

        {/* --------------------------------------------------- final cta */}
        <section className="pm-cta">
          <div className="wrap">
            <Reveal as="h2" className="d1">
              See what your inbox looks like <span className="muted">at 11pm.</span>
            </Reveal>
            <Reveal as="p" className="lede" delay={80}>
              Fifteen minutes on the phone. Your channels, your volumes, and a straight answer on
              whether outsourced customer support is worth doing at all.
            </Reveal>
            <Reveal className="btn-row" delay={140}>
              <a className="btn btn--acc" href={bookHref()} {...bookAttrs()}>
                Book a 15-minute call <IArrow />
              </a>
              <a className="btn btn--ghost" href={href('pilot')}>See the pilot week</a>
            </Reveal>
            <Reveal as="p" className="pm-fine mono" delay={200}>
              Paid pilot week at a reduced rate &middot; No long contract
            </Reveal>
          </div>
        </section>

        <SectionNav sections={SECTIONS} />
      </div>
    </Page>
  )
}
