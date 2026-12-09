import { useState } from 'react'
import { Page, Reveal, SecHead, Ticks, CtaBand, bookHref, bookAttrs } from '../ui/Shell.jsx'
import { EMAIL, PHONE, OFFICES } from '../seo.js'
import { BOOKING_URL } from '../config.js'
import { IArrow, ICheck } from '../ui/Icons.jsx'

const FORM = 'https://formspree.io/f/xjglrypl'

export default function Contact() {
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

  return (
    <Page current="contact">
      <section className="sec sec--tight" style={{ paddingTop: 'clamp(44px,7vw,92px)' }}>
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="eyebrow">Contact</span>
            <h1 className="d1">Book a call.</h1>
            <p className="lede">
              Fifteen minutes to work out what you need covered and whether we are the right fit.
              We reply within one working day.
            </p>
            <div className="btn-row">
              <a className="btn btn--acc" href={bookHref()} {...bookAttrs()}>
                {BOOKING_URL ? 'Book a call' : 'Email to book a call'} <IArrow />
              </a>
              <a className="btn btn--ghost" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </div>
            {/* Booking link not set yet — set BOOKING_URL in src/config.js and this note goes. */}
            {!BOOKING_URL && (
              <p className="hero-note" style={{ color: 'var(--dim)' }}>
                <ICheck size={16} />Prefer a calendar? Send a note and we will reply with times.
              </p>
            )}
          </Reveal>
        </div>
      </section>

      <section className="sec sec--soft">
        <div className="wrap">
          <div className="card card--split" style={{ background: 'transparent', padding: 0 }}>
            <Reveal>
              <span className="eyebrow">Or send a message</span>
              <h2 className="d2" style={{ marginTop: 16 }}>Tell us what needs answering</h2>
              <p className="lede" style={{ marginTop: 18 }}>
                Which queue, roughly how many conversations a week, and the hours you need
                covered. If you do not know the numbers yet, say so — that is a normal place
                to start.
              </p>
              <Ticks items={[
                'We reply within one working day',
                'No sales sequence, no drip emails',
                'If we are not the right fit we will tell you',
              ]} />
            </Reveal>

            {st === 'sent' ? (
              <Reveal className="form-ok">
                <strong>Thanks — that reached us.</strong>
                <p className="small">We reply within one working day.</p>
              </Reveal>
            ) : (
              <Reveal as="form" className="cform" onSubmit={send}>
                <div className="hp" aria-hidden="true">
                  <label htmlFor="_gotcha">Leave this empty</label>
                  <input id="_gotcha" name="_gotcha" tabIndex={-1} autoComplete="off" />
                </div>
                <div className="fg">
                  <label htmlFor="c-name">Name</label>
                  <input id="c-name" name="name" required autoComplete="name" />
                </div>
                <div className="fg">
                  <label htmlFor="c-email">Email</label>
                  <input id="c-email" name="email" type="email" required autoComplete="email" />
                </div>
                <div className="fg">
                  <label htmlFor="c-co">Company</label>
                  <input id="c-co" name="company" autoComplete="organization" />
                </div>
                <div className="fg">
                  <label htmlFor="c-type">What do you need covered?</label>
                  <select id="c-type" name="industry" required defaultValue="">
                    <option value="" disabled>Select one</option>
                    <option>Ecommerce support</option>
                    <option>Property management support</option>
                    <option>Not sure yet</option>
                  </select>
                </div>
                <div className="fg">
                  <label htmlFor="c-msg">Anything else</label>
                  <textarea id="c-msg" name="message" rows="4" />
                </div>
                <button type="submit" className="btn btn--ink btn--full" disabled={st === 'busy'}>
                  {st === 'busy' ? 'Sending…' : 'Send message'}
                </button>
                {err && <p className="err">{err}</p>}
              </Reveal>
            )}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SecHead eyebrow="Find us" title="Offices and direct lines" />
          <div className="deets">
            {OFFICES.map((o) => (
              <Reveal className="deet" key={o.city}>
                <h3>{o.city}</h3>
                <p>{o.lines.join(', ')}</p>
              </Reveal>
            ))}
            <Reveal className="deet">
              <h3>Email</h3>
              <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
            </Reveal>
            <Reveal className="deet">
              <h3>Phone</h3>
              <p><a href={`tel:${PHONE.replace(/\s/g, '')}`}>{PHONE}</a></p>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Still deciding"
        title="Read how the pilot week works"
        body="Five days on one real queue, reported daily, at a reduced rate. You keep the documentation either way."
      />
    </Page>
  )
}
