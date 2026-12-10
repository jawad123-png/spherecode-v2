/* ============================================================== contact ===
   Rebuilt in the editorial system, and cut down.

   Two things were wrong with the old page beyond the kit it was built from.
   It asked twice: a hero whose whole job was "Book a call", and then a form
   further down competing with it. And it closed on the shared CTA band,
   which opens with a row of channel pills — Email, Live chat, WhatsApp,
   Phone. On every other page those are the channels we answer on for a
   client. On this page, floating above a heading about the pilot week, they
   read as ways to contact us, which they are not. They are gone from here.

   This is the page closest to converting, so it is the calmest one: the form
   first, the direct lines second, what happens next third. Nothing else.

   Copy rules in force: never "offshore", "local", "US-based", "nearshore",
   "chatbot" or "free trial". No invented numbers. */

import { useState } from 'react'
import { Page, Reveal, Strip, href, bookHref, bookAttrs } from '../ui/Shell.jsx'
import { Sec, SectionNav, Ledger } from '../ui/Editorial.jsx'
import { EMAIL, PHONE, OFFICES } from '../seo.js'
import { BOOKING_URL } from '../config.js'
import { IArrow, ICheck } from '../ui/Icons.jsx'

const FORM = 'https://formspree.io/f/xjglrypl'

const SECTIONS = [
  ['send', '01', 'Send a message'],
  ['direct', '02', 'Direct lines'],
  ['next', '03', 'What happens next'],
]

/* A real sequence, so these rows carry their own named markers rather than
   a running count. */
const NEXT = [
  ['Same day', 'It reaches a person',
   'Not an autoresponder and not a sequence. Someone who can actually answer the question reads it.'],
  ['Within one working day', 'You get a reply',
   'Either a few times for a call, or a straight question about the thing we would need to know before one is worth booking.'],
  ['The call', 'Fifteen minutes, usually',
   'Which queue, how many conversations, which hours, and the decisions an agent must never make alone. You do not need numbers ready.'],
  ['After that', 'A pilot week, or nothing',
   'If we are not the right fit, we will say so on the call rather than sell you a pilot to find out slowly.'],
]

function ContactForm() {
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
        <p className="small">We reply within one working day.</p>
      </Reveal>
    )
  }

  return (
    <Reveal as="form" className="cform pf" onSubmit={send}>
      <input type="hidden" name="form" value="Contact" />
      <div className="hp" aria-hidden="true">
        <label htmlFor="c-gotcha">Leave this empty</label>
        <input id="c-gotcha" name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="pf-row">
        <div className="fg">
          <label htmlFor="c-name">Name</label>
          <input id="c-name" name="name" required autoComplete="name" />
        </div>
        <div className="fg">
          <label htmlFor="c-email">Email</label>
          <input id="c-email" name="email" type="email" required autoComplete="email" />
        </div>
      </div>

      <div className="pf-row">
        <div className="fg">
          <label htmlFor="c-co">Company</label>
          <input id="c-co" name="company" autoComplete="organization" />
        </div>
        <div className="fg">
          <label htmlFor="c-type">What needs covering</label>
          <select id="c-type" name="industry" required defaultValue="">
            <option value="" disabled>Select one</option>
            <option>Ecommerce support</option>
            <option>Property management support</option>
            <option>Not sure yet</option>
          </select>
        </div>
      </div>

      <div className="fg">
        <label htmlFor="c-msg">What needs answering</label>
        <textarea id="c-msg" name="message" rows="4"
                  placeholder="Which queue, roughly how many conversations a week, and the hours you need covered. If you do not know the numbers yet, say so — that is a normal place to start." />
      </div>

      <button type="submit" className="btn btn--ink btn--full" disabled={st === 'busy'}>
        {st === 'busy' ? 'Sending…' : 'Send message'}
      </button>
      <p className="pf-fine">
        We reply within one working day, and if we’re not the right fit, we’ll say so.
      </p>
      {err && <p className="err">{err}</p>}
    </Reveal>
  )
}

export default function Contact() {
  return (
    <Page current="contact">
      <div className="pm">
        <section className="wk-head">
          <div className="wrap">
            <Reveal as="span" className="eyebrow">Contact</Reveal>
            <Reveal as="h1" className="d1 wk-h1" delay={60}>
              Tell us what <span className="muted">needs answering.</span>
            </Reveal>
            <Reveal as="p" className="lede wk-lede" delay={110}>
              Which queue, roughly how many conversations a week, and the hours you need
              covered. We reply within one working day, and we will say if we are not the
              right fit.
            </Reveal>
            <Reveal className="btn-row" delay={160}>
              <a className="btn btn--acc" href="#send">Send a message <IArrow /></a>
              <a className="btn btn--ghost" href={bookHref()} {...bookAttrs()}>
                {BOOKING_URL ? 'Book a call' : `Email ${EMAIL}`}
              </a>
            </Reveal>
            {/* Booking link not set yet — set BOOKING_URL in src/config.js and this note goes. */}
            {!BOOKING_URL && (
              <Reveal as="p" className="hero-note" delay={200} style={{ color: 'var(--dim)' }}>
                <ICheck size={16} />Prefer a calendar? Send a note and we will reply with times.
              </Reveal>
            )}
          </div>
        </section>

        <Strip label="Already answering for" />

        {/* --------------------------------------------------- 01 send */}
        <Sec
          id="send" n="01"
          title={<>Send a message. <span className="muted">A rough one is fine.</span></>}
          notes={[['01.A',
            'Answer what you know and leave the rest. A blank field is not a problem, and nothing on this form commits you to anything — every question here is one the first call would open with anyway.']]}
          full={<ContactForm />}
          wide
        >
          <Reveal as="p" className="pm-p">
            No sales sequence and no drip emails. One reply, from someone who can answer the
            question.
          </Reveal>
        </Sec>

        {/* ------------------------------------------------- 02 direct */}
        <Sec
          id="direct" n="02"
          title={<>Or go round the form <span className="muted">entirely.</span></>}
          notes={[['02.A',
            'The address is here because an outsourced support company asking you to trust it with your customers should be findable. Visits by arrangement — the floor is a working one.']]}
          full={
            <Ledger
              items={[
                ['Email', <a href={`mailto:${EMAIL}`} key="e">{EMAIL}</a>],
                ['Phone', <a href={`tel:${PHONE.replace(/\s/g, '')}`} key="p">{PHONE}</a>],
                [OFFICES[0].city, OFFICES[0].lines.join(', ') + '.'],
              ]}
              plain
            />
          }
          wide
        >
          <Reveal as="p" className="pm-p">
            Email reaches the same place the form does. The phone is answered during office
            hours.
          </Reveal>
        </Sec>

        {/* --------------------------------------------------- 03 next */}
        <Sec
          id="next" n="03"
          title={<>What happens <span className="muted">after you send it.</span></>}
          notes={[['03.A',
            'Written down so you can hold us to it. If a working day passes and nothing has arrived, the email address above is not a second queue — it is the same one, and something has gone wrong.']]}
          full={<Ledger items={NEXT} marked />}
          wide
        >
          <Reveal as="p" className="pm-p">
            Four steps, and you can stop at any of them.
          </Reveal>
        </Sec>

        {/* --------------------------------------------------- final cta */}
        <section className="pm-cta">
          <div className="wrap pm-cta-in">
            <Reveal as="h2" className="d2 pm-cta-h">
              Still deciding? <span className="muted">Start with the pilot week.</span>
            </Reveal>
            <Reveal as="p" className="pm-cta-p" delay={60}>
              Five days on one real queue, reported daily, at a reduced rate. You keep the
              documentation either way.
            </Reveal>
            <Reveal className="btn-row" delay={120}>
              <a className="btn btn--acc" href={href('pilot')}>See the pilot week <IArrow /></a>
              <a className="btn btn--ghost" href={href('work')}>Work we already run</a>
            </Reveal>
          </div>
        </section>

        <SectionNav sections={SECTIONS} endSel=".pm-cta" />
      </div>
    </Page>
  )
}
