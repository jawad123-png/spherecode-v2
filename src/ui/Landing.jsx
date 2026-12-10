import { useEffect, useState } from 'react'
import '../landing.css'

/* E-commerce customer care landing page. Cold-email destination, so:
   light, no nav (no escape routes), one offer, one form. */

const FORM = 'https://formspree.io/f/xjglrypl'
const asset = (p) => import.meta.env.BASE_URL + String(p).replace(/^\//, '')

async function post(data) {
  const fd = new FormData()
  Object.entries(data).forEach(([k, v]) => fd.append(k, v))
  const res = await fetch(FORM, { method: 'POST', body: fd, headers: { Accept: 'application/json' } })
  if (!res.ok) throw new Error('send failed')
}

const PAINS = [
  'Tickets pile up overnight and the first thing you do every morning is dig out of them.',
  'A one-star review appears because nobody answered a "where is my order" for two days.',
  'Peak season doubles your volume and there is no way to double your one support person.',
  'You are answering Instagram DMs at eleven at night because nobody else can.',
]

const CHANNELS = ['Email & helpdesk', 'Live chat', 'Instagram & Facebook DMs', 'WhatsApp', 'Order tracking', 'Returns & refunds', 'Pre-sales questions', 'Review responses']

const STEPS = [
  { t: 'We learn your store', d: 'Your products, your policies, your tone. We write the playbook and you approve it before anyone replies to a customer.' },
  { t: 'One paid pilot week', d: 'A small team on one real channel at a reduced rate, with daily reporting. You judge the work on actual numbers.' },
  { t: 'Scale to full coverage', d: 'Extend the hours, add channels, add agents. A named team lead owns scheduling, quality scoring and your weekly report.' },
]

/* ---- TEAM PHOTOS ----
   Only the founder's photograph exists so far. Drop real photos at
   public/images/team-<name>.jpg and replace the `photo` value — a slot
   renders until then. Do not substitute stock photography here: this is
   the section whose whole job is proving there are real people. */
const TEAM = [
  { name: 'Jawad Ahmad', role: 'Founder', photo: 'images/founder.png' },
  { name: '', role: 'Customer Care Lead', photo: null },
  { name: '', role: 'Support Agent', photo: null },
  { name: '', role: 'Quality & Reporting', photo: null },
]

/* ---- REVIEWS ----
   Awais (Frontier Windows), Junaid and Zarak have given reviews but the
   text has not been supplied. Nothing goes in these quotes until their
   actual words arrive. */
const QUOTES = []

const FAQS = [
  ['How quickly can you start?', 'A pilot usually starts within two weeks. Scoping and playbook take two to three days, training the agents on your tools takes the rest.'],
  ['Do you work inside our helpdesk?', 'Yes. Gorgias, Zendesk, Freshdesk, Shopify Inbox, Intercom, Re:amaze — we work in whatever you already use. Nothing is migrated.'],
  ['Is the team dedicated to us?', 'Yes. Your agents work only on your account, so they learn your products and your edge cases instead of queue-hopping between brands.'],
  ['What about peak season?', 'Headcount flexes up for Black Friday or a launch and back down afterwards. That is most of the reason brands outsource rather than hire.'],
  ['What if it is not working?', 'The pilot exists so you find that out in a week for a small fee rather than after a year of salary. If the numbers are not there, you stop.'],
]

function Field({ id, label, children }) {
  return <div className="lp-field"><label htmlFor={id}>{label}</label>{children}</div>
}

export default function Landing() {
  const [st, setSt] = useState('idle')
  const [err, setErr] = useState('')

  useEffect(() => {
    document.body.classList.add('light')
    return () => document.body.classList.remove('light')
  }, [])

  const send = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const f = new FormData(form)
    if (f.get('_gotcha')) { setSt('sent'); return }
    setSt('busy'); setErr('')
    try {
      await post({
        _subject: 'E-COMMERCE CARE enquiry — ' + (f.get('store') || ''),
        division: 'BPO Services', lead_magnet: 'E-commerce customer care landing',
        ...Object.fromEntries(f.entries()),
      })
      setSt('sent')
    } catch { setSt('idle'); setErr('Could not send — please email contact@spherecode.dev instead.') }
  }

  return (
    <div className="lp">
      <header className="lp-head">
        <div className="wrap">
          <a className="lp-logo" href={import.meta.env.BASE_URL}>Sphere<span>Code</span></a>
          <div className="lp-head-right">
            <a className="lp-tel" href="tel:+923250827062">0325 0827062</a>
            <a className="lp-btn lp-btn--primary" href="#start">Book a 15-min call</a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="lp-hero">
        <div className="wrap lp-hero-grid">
          <div>
            <span className="lp-eyebrow"><i />For e-commerce brands</span>
            <h1 className="lp-h1">Customer care for your store, <em>handled</em>.</h1>
            <p className="lp-lede">
              A dedicated, trained support team answering your email, chat and DMs in your brand's voice —
              working inside the helpdesk you already use. From <strong>$6 an hour</strong>, all in.
            </p>
            <div className="lp-hero-ctas">
              <a className="lp-btn lp-btn--primary" href="#start">Start a pilot week</a>
              <a className="lp-btn lp-btn--ghost" href="#how">See how it works</a>
            </div>
            <div className="lp-trust">
              <span><i>✓</i> No recruitment or training fees</span>
              <span><i>✓</i> Works in Gorgias, Zendesk, Shopify Inbox</span>
              <span><i>✓</i> Month to month</span>
            </div>
          </div>

          <div className="lp-mock" aria-hidden="true">
            <div className="lp-mock-top"><b>Support inbox</b><span className="lp-pill">Live</span></div>
            {[
              ['Where is my order #10482?', 'Replied in 4 min', 'Resolved'],
              ['Can I exchange for a larger size?', 'Replied in 6 min', 'Resolved'],
              ['Do you ship to Ireland?', 'Replied in 2 min', 'Resolved'],
              ['Refund not showing on my card', 'With the team', 'In progress'],
            ].map(([q, when, state]) => (
              <div className="lp-tick" key={q}>
                <b>{q}</b><span className="lp-when">{when}</span>
                <em>{state === 'Resolved' ? 'Customer replied: thanks!' : 'Escalated to payments'}</em>
                <span className="lp-state">{state}</span>
              </div>
            ))}
            <div className="lp-mock-foot"><span>Avg first reply · 4 min</span><span>Coverage · 7 days</span></div>
          </div>
        </div>
      </section>

      {/* PAIN */}
      <section className="lp-sec lp-sec--tint">
        <div className="wrap">
          <p className="lp-kicker">Sound familiar?</p>
          <h2 className="lp-h2">Support is the first thing to break when a store grows.</h2>
          <div className="lp-pains">
            {PAINS.map((p) => <div className="lp-pain" key={p}><i>!</i><p>{p}</p></div>)}
          </div>
        </div>
      </section>

      {/* CHANNELS */}
      <section className="lp-sec">
        <div className="wrap">
          <p className="lp-kicker">What we take over</p>
          <h2 className="lp-h2">Every channel your customers actually use.</h2>
          <p className="lp-lede">
            Trained on your products, your policies and your returns rules — then answering as you, not as an
            obvious outsourcer.
          </p>
          <div className="lp-chips">
            {CHANNELS.map((c) => <span className="lp-chip" key={c}><i>✓</i>{c}</span>)}
          </div>
        </div>
      </section>

      {/* HOW */}
      <section className="lp-sec lp-sec--tint" id="how">
        <div className="wrap">
          <p className="lp-kicker">How it works</p>
          <h2 className="lp-h2">Prove it on one week before you commit.</h2>
          <div className="lp-grid lp-grid--3" style={{ marginTop: 28 }}>
            {STEPS.map((s, i) => (
              <div className="lp-card" key={s.t}>
                <span className="lp-num">{i + 1}</span>
                <h3>{s.t}</h3><p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICE */}
      <section className="lp-sec">
        <div className="wrap lp-price">
          <div>
            <p className="lp-kicker">Pricing</p>
            <div className="lp-rate"><b>$6–9</b><span>per agent hour</span></div>
            <p className="lp-lede">
              The spread moves on hours covered, how specialised the work is, languages, and how much quality
              scoring you want. Quoted against your real volumes before you commit to anything.
            </p>
          </div>
          <div className="lp-card">
            <h3>What the rate includes</h3>
            <ul className="lp-incl">
              {['Recruitment and training at no extra cost', 'Helpdesk and phone licences on our side',
                'Cover for holidays and sickness', 'A named team lead on pods of five or more',
                'Weekly reporting — volumes, response times, CSAT', 'No per-ticket fees and no setup charge',
              ].map((x) => <li key={x}><i>✓</i>{x}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="lp-sec lp-sec--tint">
        <div className="wrap">
          <p className="lp-kicker">Who you get</p>
          <h2 className="lp-h2">Real people, in our own offices.</h2>
          <p className="lp-lede" style={{ marginBottom: 30 }}>
            SphereCode Solutions is a team of 20 to 30 across two offices in Peshawar and Islamabad. Your agents
            are employees of ours, not freelancers rotating through a marketplace.
          </p>
          <div className="lp-team">
            {TEAM.map((m, i) => (
              <div className="lp-person" key={i}>
                {m.photo
                  ? <img src={asset(m.photo)} alt={`${m.name}, ${m.role} at SphereCode Solutions`} loading="lazy" />
                  : <div className="lp-slot"><b>PHOTO</b><em>{m.role}</em></div>}
                <h4>{m.name || '—'}</h4><p>{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUOTES */}
      <section className="lp-sec">
        <div className="wrap">
          <p className="lp-kicker">What clients say</p>
          <h2 className="lp-h2">In their words.</h2>
          <div className="lp-grid lp-grid--2" style={{ marginTop: 26 }}>
            {QUOTES.length === 0 ? (
              <div className="lp-quote lp-quote--empty">
                <p>Client quotes go here once their wording has been supplied. Nothing is written on their behalf.</p>
              </div>
            ) : QUOTES.map((q) => (
              <blockquote className="lp-quote" key={q.name}>
                <p>“{q.text}”</p>
                <footer><b>{q.name}</b><span>{q.role}</span></footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="lp-sec lp-sec--tint">
        <div className="wrap">
          <p className="lp-kicker">Questions</p>
          <h2 className="lp-h2">The things brands ask first.</h2>
          <div className="lp-faq" style={{ marginTop: 26 }}>
            {FAQS.map(([q, a]) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
        </div>
      </section>

      {/* FORM */}
      <section className="lp-sec" id="start">
        <div className="wrap lp-price">
          <div>
            <p className="lp-kicker">Start here</p>
            <h2 className="lp-h2">Book a 15-minute call.</h2>
            <p className="lp-lede">
              Tell us your store and your volumes. We will come back with a scoped pilot week and the rate for
              your coverage — and if outsourcing is the wrong answer for where you are, we will say so.
            </p>
          </div>
          <div className="lp-form">
            {st === 'sent' ? (
              <div className="lp-ok"><i>✓</i><p><b>Got it.</b><br />We will reply within one working day with a scoped pilot and a rate.</p></div>
            ) : (
              <form onSubmit={send}>
                <div className="hp" aria-hidden="true">
                  <label htmlFor="_gotcha">Leave empty</label>
                  <input id="_gotcha" name="_gotcha" tabIndex={-1} autoComplete="off" />
                </div>
                <div className="lp-two">
                  <Field id="lp-name" label="Name"><input id="lp-name" name="name" required placeholder="Jane Smith" /></Field>
                  <Field id="lp-email" label="Email"><input id="lp-email" name="email" type="email" required placeholder="jane@store.com" /></Field>
                </div>
                <Field id="lp-store" label="Store URL"><input id="lp-store" name="store" required placeholder="yourstore.com" /></Field>
                <div className="lp-two">
                  <Field id="lp-vol" label="Tickets per day">
                    <select id="lp-vol" name="volume" required defaultValue="">
                      <option value="" disabled>Select</option>
                      <option>Under 20</option><option>20–50</option><option>50–150</option><option>150+</option>
                    </select>
                  </Field>
                  <Field id="lp-desk" label="Helpdesk you use">
                    <select id="lp-desk" name="helpdesk" required defaultValue="">
                      <option value="" disabled>Select</option>
                      <option>Gorgias</option><option>Zendesk</option><option>Shopify Inbox</option>
                      <option>Freshdesk</option><option>Intercom</option><option>Email only</option><option>Other</option>
                    </select>
                  </Field>
                </div>
                <Field id="lp-note" label="Anything else (optional)">
                  <textarea id="lp-note" name="note" rows="3" placeholder="Channels you need covered, hours, peak season" />
                </Field>
                <button type="submit" className="lp-btn lp-btn--primary lp-btn--full" disabled={st === 'busy'}>
                  {st === 'busy' ? 'Sending…' : 'Book my call →'}
                </button>
                <p className="lp-fine">No obligation. We reply within one working day.</p>
                {err && <div className="lp-err">{err}</div>}
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="lp-foot">
        <div className="wrap">
          <span>© 2026 SphereCode Solutions · Peshawar &amp; Islamabad, Pakistan</span>
          <span><a href="mailto:contact@spherecode.dev">contact@spherecode.dev</a> · <a href={import.meta.env.BASE_URL}>Main site</a></span>
        </div>
      </footer>
    </div>
  )
}
