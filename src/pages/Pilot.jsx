/* ============================================================ pilot week ===
   This page was still built from the kit the site started with: feature
   quads, a carousel, capability cards. Everything else has moved to the
   editorial system — numbered sections, a margin note per section, hairline
   rules instead of fills — and the page that asks for the commitment was the
   last one speaking the old language.

   It is rebuilt here in that system, and it ends with a form rather than a
   link to one. Somebody who has read five sections about a pilot week should
   not be sent to another page to ask for it; the last section is the ask.

   Copy rules in force: never "offshore", "local", "US-based", "nearshore",
   "chatbot" or "free trial". The week is paid at a reduced rate and the page
   has to say why without reaching for the banned comparison. No invented
   numbers; there are none on this page at all. */

import { useState } from 'react'
import { Page, Reveal, Strip, href, bookHref, bookAttrs } from '../ui/Shell.jsx'
import { Sec, SectionNav, Ledger, WorkCards } from '../ui/Editorial.jsx'
import { EMAIL } from '../seo.js'
import { IArrow, ICheck } from '../ui/Icons.jsx'
import WORK from '../../data/work.json'

const FORM = 'https://formspree.io/f/xjglrypl'

const SECTIONS = [
  ['why', '01', 'Why it is paid'],
  ['week', '02', 'The week itself'],
  ['need', '03', 'What we need'],
  ['end', '04', 'What you end with'],
  ['start', '05', 'Ask for one'],
]

const WHY = [
  ['Free work gets staffed like free work',
   'The spare agent, the quiet hour, whoever happens to be free. A paid week is scheduled, staffed and reported like real work, because it is.'],
  ['Five days is long enough to tell',
   'You see a Monday, a midweek, and whatever Friday throws at you. One day proves nothing, and a month costs you more than it should.'],
  ['Judged on your numbers',
   'Response times and resolution rates out of your own helpdesk, not a slide we made.'],
  ['You keep the work either way',
   'Playbook, macros and documentation are yours whether you carry on or not.'],
]

const DAYS = [
  ['Before day one', 'Setup and sign-off',
   'We agree the queue, the hours and the rules. You give us access, we write the playbook, you approve it. Nothing goes live until you have read how your customers will be answered.'],
  ['Day one', 'Live and supervised',
   'A trained agent takes real conversations with a team lead reviewing every reply before it leaves. Volume stays deliberately small.'],
  ['Days two to four', 'The full queue',
   'The team works unsupervised. A short report lands each evening: what came in, how fast it was answered, what we could not resolve and why.'],
  ['Day five', 'The honest review',
   'What the week actually showed, what we would change, and whether this is worth continuing. If it is not, we say so.'],
  ['The week after', 'Your decision',
   'Scale up at your pace, keep the same small arrangement, or walk away with the documentation. No notice period on a pilot.'],
]

const NEED = [
  ['Access to one queue',
   'Your helpdesk, phone line or inbox, with the narrowest permissions that let the work happen.'],
  ['Your rules in writing',
   'Refund limits, escalation thresholds, what counts as an emergency.'],
  ['One named person',
   'Somebody on your side who can answer a question within the day. This is the one we cannot work around.'],
  ['Whatever you already have',
   'Existing macros, scripts or help docs. If none exist, we write them.'],
  ['About an hour of your time',
   'A kick-off session, then a review at the end of the week.'],
  ['Agreement on what good looks like',
   'The one or two numbers the week has to move.'],
]

const GET = [
  ['Five days of your real queue handled',
   'Not a demonstration built for the occasion. The conversations that would have arrived anyway, answered.'],
  ['A short written report every evening',
   'Conversations handled by channel and by day, first reply and resolution times, what we could not resolve and what blocked it.'],
  ['The playbook, macros and documentation',
   'Everything written during the week, yours to keep and to hand to whoever answers next.'],
  ['An honest recommendation',
   'Including a recommendation not to proceed. We would rather lose the account than run one that was never going to work.'],
]

/* The ask. Every field is something the first call would open with anyway, so
   the call can start from an answer instead of a blank page. Same endpoint as
   the contact form, with a hidden `form` field so the two can be told apart
   in the inbox. */
function PilotForm() {
  const [st, setSt] = useState('idle')
  const [err, setErr] = useState('')

  const send = async (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    if (data.get('_gotcha')) { setSt('sent'); return }       // bot
    setSt('busy'); setErr('')
    try {
      const res = await fetch(FORM, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      if (!res.ok) throw new Error()
      setSt('sent')
    } catch { setSt('idle'); setErr(`Could not send. Please email ${EMAIL} instead.`) }
  }

  if (st === 'sent') {
    return (
      <Reveal className="form-ok">
        <strong>Thanks &mdash; that reached us.</strong>
        <p className="small">
          We reply within one working day with the two or three things we would need to
          scope the week.
        </p>
      </Reveal>
    )
  }

  return (
    <Reveal as="form" className="cform pf" onSubmit={send}>
      <input type="hidden" name="form" value="Pilot week" />
      <div className="hp" aria-hidden="true">
        <label htmlFor="p-gotcha">Leave this empty</label>
        <input id="p-gotcha" name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="pf-row">
        <div className="fg">
          <label htmlFor="p-name">Name</label>
          <input id="p-name" name="name" required autoComplete="name" />
        </div>
        <div className="fg">
          <label htmlFor="p-email">Email</label>
          <input id="p-email" name="email" type="email" required autoComplete="email" />
        </div>
      </div>

      <div className="pf-row">
        <div className="fg">
          <label htmlFor="p-co">Company</label>
          <input id="p-co" name="company" autoComplete="organization" />
        </div>
        <div className="fg">
          <label htmlFor="p-type">Which queue</label>
          <select id="p-type" name="industry" required defaultValue="">
            <option value="" disabled>Select one</option>
            <option>Ecommerce support</option>
            <option>Property management support</option>
            <option>Not sure yet</option>
          </select>
        </div>
      </div>

      <div className="pf-row">
        <div className="fg">
          <label htmlFor="p-vol">Conversations a week</label>
          <input id="p-vol" name="volume" placeholder="A rough number is fine" />
        </div>
        <div className="fg">
          <label htmlFor="p-hours">Hours to cover</label>
          <input id="p-hours" name="hours" placeholder="Evenings, weekends, 24/7" />
        </div>
      </div>

      <div className="fg">
        <label htmlFor="p-msg">What the week has to prove</label>
        <textarea id="p-msg" name="message" rows="4"
                  placeholder="The one or two numbers that would make this worth continuing. If you do not know yet, say so." />
      </div>

      <button type="submit" className="btn btn--ink btn--full" disabled={st === 'busy'}>
        {st === 'busy' ? 'Sending…' : 'Ask for a pilot week'}
      </button>
      <p className="pf-fine">
        No sales sequence and no drip emails. We reply within one working day, and if we are
        not the right fit we will say so.
      </p>
      {err && <p className="err">{err}</p>}
    </Reveal>
  )
}

export default function Pilot() {
  return (
    <Page current="pilot">
      <div className="pm">
        <section className="wk-head">
          <div className="wrap">
            <Reveal as="span" className="eyebrow">Pilot week</Reveal>
            <Reveal as="h1" className="d1 wk-h1" delay={60}>
              One real queue. <span className="muted">Five days. A reduced rate.</span>
            </Reveal>
            <Reveal as="p" className="lede wk-lede" delay={110}>
              You judge the work on your own numbers before committing to headcount, and you
              keep everything we write either way. For ecommerce, the week can also include
              layering AI onto one channel.
            </Reveal>
            <Reveal className="btn-row" delay={160}>
              <a className="btn btn--acc" href="#start">Ask for a pilot week <IArrow /></a>
              <a className="btn btn--ghost" href={bookHref()} {...bookAttrs()}>
                Book a call instead
              </a>
            </Reveal>
            <Reveal as="p" className="hero-note" delay={200} style={{ color: 'var(--dim)' }}>
              <ICheck size={16} />No notice period. No annual contract to sign first.
            </Reveal>
          </div>
        </section>

        <Strip label="Already answering for" />

        {/* ---------------------------------------------------- 01 why */}
        <Sec
          id="why" n="01"
          title={<>Because a free week <span className="muted">would not tell you anything.</span></>}
          notes={[['01.A',
            'The rate is reduced because we are asking you to take a risk on us. It is not reduced because the week is a sample — the conversations are real and so is the cover.']]}
          full={<Ledger items={WHY} plain />}
          wide
        >
          <Reveal as="p" className="pm-p">
            A week nobody paid for is a week nobody has to staff properly. This one is
            scheduled, staffed and reported like any other.
          </Reveal>
        </Sec>

        {/* --------------------------------------------------- 02 week */}
        <Sec
          id="week" n="02"
          title={<>How the week <span className="muted">actually runs.</span></>}
          notes={[['02.A',
            'Nothing goes live until you have read the playbook. The first day is supervised reply by reply, which is slower on purpose — it is the day we find out what your rules do not yet cover.']]}
          full={<Ledger items={DAYS} marked />}
          wide
        >
          <Reveal as="p" className="pm-p">
            Five working days, plus the setup before them and the decision after. You get a
            report every evening, not a summary at the end.
          </Reveal>
        </Sec>

        {/* --------------------------------------------------- 03 need */}
        <Sec
          id="need" n="03"
          title={<>Six things, <span className="muted">and about an hour of your time.</span></>}
          notes={[['03.A',
            'The pilot stalls without a named person on your side who can settle a question within the day. Everything else on this list we can work around.']]}
          full={<Ledger items={NEED} plain />}
          wide
        >
          <Reveal as="p" className="pm-p">
            Setup is ours. What we cannot supply is your rules, and somebody to decide the
            questions those rules do not answer yet.
          </Reveal>
        </Sec>

        {/* ---------------------------------------------------- 04 end */}
        <Sec
          id="end" n="04"
          title={<>What you end the week with, <span className="muted">whichever way you go.</span></>}
          notes={[['04.A',
            'The documentation is yours on the Friday regardless of what you decide. It is written for whoever answers your queue next, and that does not have to be us.']]}
          full={<Ledger items={GET} plain />}
          wide
        >
          <Reveal as="p" className="pm-p">
            Not a pitch deck. A week of real conversations, the numbers they produced, and a
            straight recommendation.
          </Reveal>
        </Sec>

        <section className="work-strip" aria-labelledby="pl-work-h">
          <div className="wrap">
            <WorkCards
              clients={WORK.clients}
              heading={<span id="pl-work-h">Three that started this way.</span>}
              lede="Every account below began as one queue, for one week."
            />
            <Reveal className="work-more">
              <a href={href('work')}>All three, in full <IArrow /></a>
            </Reveal>
          </div>
        </section>

        {/* -------------------------------------------------- 05 start */}
        <Sec
          id="start" n="05"
          title={<>Ask for a week. <span className="muted">We will say if it is a bad idea.</span></>}
          notes={[['05.A',
            'Everything here is something the first call would open with anyway. Answer what you know and leave the rest — a blank field is not a problem, and nothing on this form commits you to anything.']]}
          full={<PilotForm />}
          wide
        >
          <Reveal as="p" className="pm-p">
            Tell us which queue and what the week has to prove. We reply within one working
            day.
          </Reveal>
        </Sec>

        <SectionNav sections={SECTIONS} endSel="#start" />
      </div>
    </Page>
  )
}
