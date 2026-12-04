import { Page, Reveal, Strip, SecHead, Quad, CapGrid, Ticks, Steps, CtaBand, href, BASE } from '../ui/Shell.jsx'
import Hero, { Marquee } from '../ui/Hero.jsx'
import { Chain, Convo, Score, Note } from '../ui/Story.jsx'
import { HeroOps } from '../ui/HeroPanels.jsx'
import { IArrow, IKey, IWrench, IClock, IPhone, IRoute, IBell, IBook, IShield, IUsers, IChart, ITag } from '../ui/Icons.jsx'

const WHY = [
  [IClock, 'The phone rings at 2am anyway', 'Someone has to pick it up. Nights, weekends and holidays are covered by trained agents, not a voicemail box and an apology in the morning.'],
  [IWrench, 'Triage before dispatch', 'Emergency or not is decided against thresholds you set in writing — so a blocked toilet does not wake a contractor and a burst pipe does.'],
  [IUsers, 'Trained on fair housing language', 'Agents are briefed on what can and cannot be said to a prospective tenant, and scored on it.'],
  [IChart, 'Written up before morning', 'Every call logged in your property software with what was said, what was promised and what happens next.'],
]

const WORK = [
  [IPhone, 'After-hours line', 'A real person on the phone through the night and the weekend'],
  [IWrench, 'Maintenance triage', 'Sorted into emergency, urgent and next-working-day'],
  [IRoute, 'Contractor dispatch', 'The right trade called, with the access details they need'],
  [IKey, 'Leasing enquiries', 'Qualified and booked straight into your showing calendar'],
  [IBell, 'Overflow during the day', 'Picking up what your in-house team cannot reach'],
  [ITag, 'Logged in your PMS', 'Notes written where your team already looks for them'],
  [IBook, 'Escalation to the manager on call', 'With the context, not just a phone number'],
  [IShield, 'Resident complaints', 'De-escalated, recorded and routed, not argued with'],
  [IClock, 'Holiday cover', 'Planned ahead with an agent who already knows the portfolio'],
]

const STACK = [
  'AppFolio, Buildium, Rentvine, Yardi and Propertyware',
  'Your answering and call-routing provider',
  'Your contractor list, with escalation order agreed up front',
  'Showing schedulers and leasing calendars',
  'A written emergency matrix you sign off before we go live',
]

const HOW = [
  ['Rules and access', 'We agree what counts as an emergency, who gets called in what order, and what an agent is never allowed to promise. It goes in writing before we take a call.'],
  ['Paid pilot week', 'One real line — usually after-hours — run for five days and reported daily, so you can judge the triage decisions yourself.'],
  ['Extend the hours', 'Add daytime overflow, leasing or a second portfolio once the first line is working.'],
]

export default function Property() {
  return (
    <Page current="property" accent="property">
      <Hero
        current="property"
        title={['Nobody gets voicemail', <em key="e">at 2am.</em>]}
        lede="A live after-hours and overflow line for property managers — maintenance triage and dispatch, tenant calls and leasing enquiries, logged in your own software before morning."
        note="Emergency thresholds agreed in writing before we go live."
        visual={<HeroOps />}
        bubbles={[
          ['Call · 02:14', '“Water coming through the ceiling in unit 4B.”'],
          ['Call · 05:02', '“Lobby alarm is going off again.”'],
        ]}
      />

      <Marquee items={['After-hours calls', 'Maintenance triage', 'Leasing enquiries', 'Contractor dispatch', 'Resident complaints', 'Daytime overflow', 'Holiday cover']} />

      <Strip />

      <section className="sec">
        <div className="wrap">
          <SecHead
            mid
            eyebrow="Why it works"
            title="The call gets answered and the right thing happens next"
            lede="Answering the phone is the easy half. Deciding correctly at 2am is the part that costs you money when it goes wrong."
          />
          <Quad items={WHY} />
        </div>
      </section>

      <section className="sec sec--soft">
        <div className="wrap">
          <SecHead
            eyebrow="What we handle"
            title="The calls your team should not be taking at home"
            lede="Start with one line. Add the rest when it is working."
          />
          <CapGrid items={WORK} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal className="card card--dark card--split">
            <div>
              <span className="eyebrow">Inside your systems</span>
              <h3 className="d2">Your software, your notes, your audit trail</h3>
              <p>We work inside the property software your team already uses. Every call is
                 written up where your managers look for it, so nothing lives only in
                 somebody&rsquo;s memory of a phone call.</p>
              <Ticks items={STACK} />
            </div>
            {/* Invented figures: a picture of the interface, not a measured
                result, so the page says so where it shows them. */}
            <div>
              <p className="illus">Example dashboard · illustrative numbers</p>
              <div className="panelzone"><HeroOps /></div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- one 2am call, end to end ---------------- */}
      <section className="sec sec--soft">
        <div className="wrap">
          <SecHead
            mid
            eyebrow="One call at 2am, end to end"
            title="What actually happens between the ring and the morning"
            lede="Answering the phone is the easy half. This is the part that decides whether you wake up to a fixed problem or a flooded unit and an angry tenant."
          />
          <div style={{ marginTop: 'clamp(44px,5vw,76px)' }}>
            <Chain steps={[
              {
                title: 'The phone rings, and a person picks it up',
                body: 'No voicemail, no answering machine, no call-back promise in the morning. A trained agent who already knows the portfolio takes the call.',
                art: <Convo who="Tenant · unit 4B" channel="Call · 02:14"
                       text="&ldquo;There is water coming through the ceiling and I cannot find a stopcock.&rdquo;" />,
              },
              {
                title: 'It is triaged against thresholds you wrote',
                body: 'Emergency or not is not a judgement call made at two in the morning by someone guessing. It is checked against the matrix you signed off before we went live.',
                art: <>
                  <Convo who="Tenant · unit 4B" channel="Call · 02:14"
                    text="&ldquo;There is water coming through the ceiling and I cannot find a stopcock.&rdquo;" />
                  <Score tone="pass" verdict="Emergency" label="Triage against your matrix" rows={[
                    ['Risk to the building', '✓'],
                    ['On your emergency list', '✓'],
                    ['Out of hours', '✓'],
                  ]} />
                </>,
              },
              {
                title: 'The right trade is called, with the access details',
                body: 'From your contractor list, in the order you set, with the key-safe details and the unit history already in hand. The tenant is told what is happening and what to do in the meantime.',
                art: <Note title="Dispatch" tag="On-call" rows={[
                  ['Trade', 'Plumber · first on your list'],
                  ['Access', 'Key safe — code on file'],
                  ['Tenant told', 'Where the stopcock is, and who is coming'],
                  ['Escalated', 'Manager on call notified'],
                ]} />,
              },
              {
                title: 'It is written up in your software before morning',
                body: 'A work order raised, the call logged with what was said and what was promised, and a note waiting for whoever opens the account. Nothing lives only in somebody&rsquo;s memory of a phone call.',
                art: <Note title="Logged in your PMS" tag="Before morning" rows={[
                  ['Work order', 'Raised against unit 4B'],
                  ['Call notes', 'What was said, what was promised'],
                  ['Follow-up', 'Flagged for the morning handover'],
                  ['Owner', 'Notified per your reporting rules'],
                ]} />,
              },
            ]} />
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SecHead eyebrow="Getting started" title="Three steps, and you can stop after two" />
          <Steps items={HOW} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal className="card card--split flip">
            <div>
              <span className="eyebrow">Leasing</span>
              <h3 className="d3">A missed enquiry is a unit sitting empty</h3>
              <p>Prospective tenants call the next listing when nobody picks up. We answer,
                 qualify against your criteria and put the showing in the calendar while they
                 are still interested.</p>
              <div className="btn-row">
                <a className="btn btn--ink" href={href('pilot')}>Scope a pilot week <IArrow /></a>
              </div>
            </div>
            <figure className="card-figure">
              <img src={BASE + 'images/property.jpg'} alt="Apartment building reflecting a pink evening sky" loading="lazy" />
            </figure>
          </Reveal>
        </div>
      </section>

      {/* ---- CASE STUDY ----
          Reserved for a real write-up with real numbers, published only with
          the client's written agreement. Nothing invented goes here. */}

      <CtaBand
        eyebrow="Property support"
        title="Let us take the night shift"
        body="Tell us the portfolio size and the hours you need covered. We will tell you what a pilot week would look like."
      />
    </Page>
  )
}
