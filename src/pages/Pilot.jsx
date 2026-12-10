import { Page, Reveal, Strip, SecHead, Quad, CapGrid, Ticks, Steps, Carousel, CtaBand, href, bookHref, bookAttrs } from '../ui/Shell.jsx'
import { IArrow, IShield, IClock, IChart, IBook, IUsers, IRoute, ITag, IBell, IMail, ICheck } from '../ui/Icons.jsx'

const WHY = [
  [IShield, 'Free work gets staffed like free work', 'The spare agent, the quiet hour, whoever happens to be free. A paid week is scheduled, staffed and reported like real work — because it is.'],
  [IClock, 'Five days is long enough to tell', 'You see a Monday, a midweek, and whatever Friday throws at you. One day proves nothing; a month costs you more than it should.'],
  [IChart, 'Judged on your numbers', 'Response times and resolution rates out of your own helpdesk, not a slide we made.'],
  [IBook, 'You keep the work either way', 'Playbook, macros and documentation are yours whether you carry on or not.'],
]

const NEED = [
  [IRoute, 'Access to one queue', 'Your helpdesk, phone line or inbox, with the narrowest permissions that let the work happen'],
  [IShield, 'Your rules in writing', 'Refund limits, escalation thresholds, what counts as an emergency'],
  [IUsers, 'One named person', 'Someone on your side who can answer a question within the day'],
  [IBook, 'Whatever you already have', 'Existing macros, scripts or help docs — if none exist, we write them'],
  [IClock, 'About an hour of your time', 'A kick-off session, then a review at the end of the week'],
  [ITag, 'Agreement on what good looks like', 'The one or two numbers the week has to move'],
]

const DAYS = [
  ['Before day one', 'Setup and sign-off', 'We agree the queue, the hours and the rules. You give us access, we write the playbook, you approve it. Nothing goes live until you have read how your customers will be answered.'],
  ['Day one', 'Live and supervised', 'A trained agent takes real conversations with a team lead reviewing every reply before it leaves. Volume stays deliberately small.'],
  ['Days two to four', 'The full queue', 'The team works unsupervised. A short report lands each evening: what came in, how fast it was answered, what we could not resolve and why.'],
  ['Day five', 'The honest review', 'What the week actually showed, what we would change, and whether this is worth continuing. If it is not, we say so.'],
  ['The week after', 'Your decision', 'Scale up at your pace, keep the same small arrangement, or walk away with the documentation. No notice period on a pilot.'],
]

const GET = [
  'Five days of your real queue handled — not a demonstration built for the occasion',
  'A short written report every evening and a full review at the end',
  'The playbook, macros and documentation produced during the week',
  'An honest recommendation, including a recommendation not to proceed',
]

const STEPS = [
  ['Tell us the queue', 'A fifteen-minute call to pick which line or inbox the week should cover and what it has to prove. For an ecommerce store that can include layering AI onto one channel.'],
  ['We prepare and you approve', 'Playbook, escalation rules and access. You read it before a single customer is answered.'],
  ['Five days, reported daily', 'Then a review together, and a decision that is genuinely yours to make.'],
]

export default function Pilot() {
  return (
    <Page current="pilot">
      <section className="sec sec--tight" style={{ paddingTop: 'clamp(44px,7vw,92px)' }}>
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="eyebrow">Pilot week</span>
            <h1 className="d1">A paid pilot week, at a reduced rate.</h1>
            <p className="lede">
              One real queue, one week, at a reduced rate. You judge the work on your own numbers
              before committing to headcount — and you keep everything we write either way.
              For ecommerce, the week can also include layering AI onto one channel.
            </p>
            <div className="btn-row">
              <a className="btn btn--acc" href={bookHref()} {...bookAttrs()}>Book a call <IArrow /></a>
              <a className="btn btn--ghost" href={href('contact')}>Send a message instead</a>
            </div>
            <p className="hero-note" style={{ color: 'var(--dim)' }}>
              <ICheck size={16} />No notice period. No annual contract to sign first.
            </p>
          </Reveal>
        </div>
      </section>

      <Strip label="Already answering for" />

      <section className="sec">
        <div className="wrap">
          <SecHead
            mid
            eyebrow="Why it is paid"
            title="Because a free week would not tell you anything"
            lede="The rate is reduced because we are asking you to take a risk on us — not because the week is a sample."
          />
          <Quad items={WHY} />
        </div>
      </section>

      <section className="sec sec--soft">
        <div className="wrap">
          <Carousel eyebrow="Day by day" title="How the week actually runs" items={DAYS} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SecHead
            eyebrow="What we need from you"
            title="Six things, and about an hour of your time"
            lede="The pilot stalls without a named person on your side. Everything else we can work around."
          />
          <CapGrid items={NEED} />
        </div>
      </section>

      <section className="sec sec--soft">
        <div className="wrap">
          <Reveal className="card card--dark card--split">
            <div>
              <span className="eyebrow">What you get at the end</span>
              <h3 className="d2">Something you can actually decide on</h3>
              <p>Not a pitch deck. A week of real conversations, the numbers they produced, and
                 a straight recommendation — including the one nobody else gives you.</p>
              <Ticks items={GET} />
            </div>
            <div>
              <Reveal className="card" style={{ background: 'rgba(255,255,255,.06)' }}>
                <span className="eyebrow" style={{ color: 'var(--acc)' }}>End-of-week report</span>
                <h3 className="d3" style={{ color: '#fff' }}>What lands in your inbox on Friday</h3>
                <Ticks items={[
                  'Conversations handled, by channel and by day',
                  'First reply and full resolution times',
                  'What we could not resolve, and what blocked it',
                  'Quality scores against your rules, with the reasoning',
                  'What we would change before week two',
                ]} />
              </Reveal>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SecHead eyebrow="Getting started" title="From first call to live in days, not months" />
          <Steps items={STEPS} />
        </div>
      </section>

      <CtaBand
        eyebrow="Pilot week"
        title="Scope a pilot week"
        body="A short call to work out which queue to start with and what the week should prove."
      />
    </Page>
  )
}
