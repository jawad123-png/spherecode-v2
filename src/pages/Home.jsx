import { Page, Reveal, Strip, SecHead, Quad, CapGrid, Ticks, Steps, CtaBand, href } from '../ui/Shell.jsx'
import Hero, { Marquee } from '../ui/Hero.jsx'
import { Chain, Convo, Score, Note } from '../ui/Story.jsx'
import { Flow, FeatureCard, Timeline } from '../ui/Faq.jsx'
import HeroDashboard from '../ui/HeroPanels.jsx'
import { IArrow, IShield, IUsers, IClock, IChart, IBox, IKey, IChat, IMail, IPhone, IReturn, IWrench, IBell, IRoute, IBook, ITag, ISpark, IRocket } from '../ui/Icons.jsx'

const WHY = [
  [ISpark, 'AI plus people', 'AI answers the simple questions the moment they arrive. Our own employees — not freelancers — take everything that needs judgment, and stay on your account.'],
  [IShield, 'Inside your tools', 'We work in your helpdesk, your phone system, your property software. Your customers’ data stays in your systems; we do not copy it into ours.'],
  [IClock, 'Covered when you are not', 'Nights, weekends and the holiday you were meant to take off. Coverage is built around the hours you actually need, not a fixed shift.'],
  [IChart, 'Reported, not guessed', 'A weekly report of volumes, response times and quality scored against your rules. You see the same numbers we do.'],
]

const CAPS = [
  [ISpark, 'AI on the simple questions', 'Order status, shipping, sizing and store info — answered as they arrive'],
  [IMail, 'Email, chat and DMs', 'Helpdesk, website chat, Instagram, Facebook, WhatsApp'],
  [IPhone, 'Phone and after-hours', 'A real person, not a voicemail box'],
  [IReturn, 'Returns and exchanges', 'Processed end to end, exceptions escalated'],
  [IWrench, 'Maintenance triage', 'Emergency or not, decided against your rules'],
  [IRoute, 'Escalation and dispatch', 'To the right contractor, team or manager'],
  [IBook, 'Playbooks and macros', 'Written with you, and yours to keep'],
  [ITag, 'Tagging and clean data', 'Every conversation logged where it belongs'],
  [IBell, 'Overflow and peaks', 'Launches, sales and the week before a holiday'],
]

const HOW = [
  ['We learn the account', 'A working session on your product, your policies and the things an agent is never allowed to invent. We write the playbook; you approve it before anything goes live.'],
  ['We run a paid pilot week', 'One real queue, five days, at a reduced rate. Reported daily. You judge the work on your own numbers rather than on a promise.'],
  ['We scale, or we stop', 'If the week worked, we add hours and headcount at your pace. If it did not, we say so. No annual contract to sign before you have seen the work.'],
]

const WEEK = [
  ['Day 0', 'Access and rules', 'We agree the queue, the hours and the escalation thresholds, then write the playbook and hand it to you to approve. For a store, this is also where the AI gets set up on one channel.'],
  ['Day 1', 'Live, supervised', 'A trained agent takes real conversations with a lead reviewing every reply before it leaves.'],
  ['Days 2–4', 'The full queue', 'The team works the queue unsupervised. A short report lands each evening: what came in, how fast it was answered, what we could not resolve.'],
  ['Day 5', 'The honest review', 'What the week showed, what we would change, and whether this is worth continuing — including a recommendation not to proceed.'],
  ['After', 'Yours either way', 'The playbook, macros and documentation produced that week stay with you, whether you carry on or not.'],
]

export default function Home() {
  return (
    <Page current="home">
      <Hero
        current="home"
        title={['Someone answers.', <em key="e">Every time.</em>]}
        lede="AI for the simple questions, a trained team for everything else — layered into the tools you already use. For ecommerce brands and property management companies."
        note="Most teams are live in about two weeks."
        keyed aiSplit
        visual={<HeroDashboard />}
        bubbles={[
          ['Instagram DM', '“Is this back in stock?”', 'ai'],
          ['Email', '“It arrived smashed. I want a refund.”', 'team'],
        ]}
      />

      <Marquee items={['Email', 'Live chat', 'Instagram DM', 'WhatsApp', 'Phone', 'Facebook', 'Helpdesk tickets', 'SMS']} />

      <Strip />

      {/* ---------------- AI plus people ---------------- */}
      <section className="sec sec--soft">
        <div className="wrap">
          <SecHead
            mid
            eyebrow="For ecommerce"
            title="AI plus people."
            muted="Not AI instead of people."
            lede="We layer AI into your support. It answers the simple questions instantly, and our team takes over the moment it cannot. Your customers never get stuck."
          />

          <Flow steps={[
            [IChat, 'A customer writes in', 'Email, live chat, a DM or the phone — whichever they already use.'],
            [ISpark, 'AI answers the simple ones', 'Order status, shipping, sizing, store info — instantly, trained on your products, policies and tone.', true],
            [IUsers, 'A person takes the rest', 'Returns, damaged orders, angry customers, phone, anything needing judgment. Handoff rules decide, not guesswork.'],
            [IRocket, 'The weekly review makes it better', 'We read the AI conversations, fix wrong answers and update it for sales and launches.'],
          ]} />

          <div style={{ marginTop: 'clamp(28px,3.4vw,46px)' }}>
            <FeatureCard
              eyebrow="What you are buying"
              title="One service."
              muted="Set up, managed, and staffed."
              more={['See it on the ecommerce page', href('ecommerce')]}
              items={[
                [IShield, 'Layered into your support', 'Set up inside the helpdesk you already pay for, trained on your store. You own the account.'],
                [IChart, 'Managed every week', 'We read what the AI handled, correct what it got wrong, and update it before a sale.'],
                [IUsers, 'A person when it matters', 'Anything the AI should not touch goes to a trained agent on your account.'],
                [IBook, 'Rules you wrote', 'The handoff thresholds are agreed with you in writing before anything goes live.'],
                [IClock, 'Up to 24/7', 'Nights, weekends and peaks, on the channels you choose.'],
                [ITag, 'Reported, not guessed', 'A weekly report of what the AI covered and what the team handled.'],
              ]} />
          </div>
        </div>
      </section>

      {/* ---------------- why ---------------- */}
      <section className="sec">
        <div className="wrap">
          <SecHead
            mid
            eyebrow="Why SphereCode"
            title="Support that sounds like you wrote it."
            muted="Because it is written to your rules."
            lede="One service, done properly, for two industries that both live or die on how fast someone replies."
          />
          <Quad items={WHY} />
        </div>
      </section>

      {/* ---------------- the two industries ---------------- */}
      <section className="sec sec--soft">
        <div className="wrap">
          <SecHead
            eyebrow="Two industries"
            title="We only do two things."
            muted="So we do them properly."
            lede="Support is not generic. An angry customer waiting on a parcel and a tenant with no heating need completely different training, scripts and escalation rules."
          />

          <div className="cards" style={{ marginTop: 56 }}>
            <Reveal className="card card--split">
              <div>
                <span className="eyebrow">Ecommerce &amp; Shopify</span>
                <h3 className="d3">AI plus people, behind every reply</h3>
                <p>Order questions, returns and exchanges, angry customers and peak-season
                   overflow — across email, live chat, Instagram and Facebook DMs, WhatsApp and phone.</p>
                <Ticks items={[
                  'AI answers the simple questions instantly',
                  'Our team takes over the moment it cannot',
                  'Weekly review, so the AI keeps improving',
                  'Works inside Shopify, Gorgias, Zendesk, Gladly or Richpanel',
                ]} />
                <div className="btn-row">
                  <a className="btn btn--ink" href={href('ecommerce')}>Ecommerce support <IArrow /></a>
                </div>
              </div>
              {/* A real exchange says more about the service than a crate of
                  cardboard did. Illustrative UI, no figures. */}
              <div className="cstack">
                <Convo who="Marcus" channel="Live chat"
                  text="&ldquo;Box arrived crushed and the mug inside is broken.&rdquo;" />
                <Convo agent who="Support agent" channel="Replied"
                  text="&ldquo;Replacement is on its way today — I have asked the team to approve the refund too.&rdquo;" />
                <Score tone="pass" verdict="Pass" rows={[
                  ['Within discretion limits', '\u2713'],
                  ['Escalated correctly', '\u2713'],
                ]} />
              </div>
            </Reveal>

            <Reveal className="card card--split flip">
              <div>
                <span className="eyebrow">Property management</span>
                <h3 className="d3">A live after-hours and overflow line</h3>
                <p>Maintenance emergency triage and dispatch, tenant calls, leasing enquiries
                   and showings — covered through nights, weekends and holidays, and written up
                   in your software before morning.</p>
                <Ticks items={[
                  'Working inside AppFolio, Buildium, Rentvine or Yardi',
                  'Emergency thresholds agreed with you, not improvised at 2am',
                  'Agents trained on fair housing language',
                ]} />
                <div className="btn-row">
                  <a className="btn btn--ink" href={href('property')}>Property support <IArrow /></a>
                </div>
              </div>
              <div className="cstack">
                <Convo who="Tenant · unit 4B" channel="Call · 02:14"
                  text="&ldquo;There is water coming through the ceiling.&rdquo;" />
                <Note title="Dispatch" tag="On-call" rows={[
                  ['Trade', 'Plumber · first on your list'],
                  ['Access', 'Key safe — code on file'],
                  ['Logged', 'Work order raised in your PMS'],
                ]} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- live panel ---------------- */}
      <section className="sec">
        <div className="wrap">
          <Reveal className="card card--dark card--split">
            <div>
              <span className="eyebrow">What you actually see</span>
              <h3 className="d2">Your queue, answered and accounted for</h3>
              <p>Every conversation is logged, tagged and scored against your rules. The weekly
                 report is the same view we work from — volumes, response times, what we resolved
                 and what we had to escalate.</p>
              <div className="btn-row">
                <a className="btn btn--acc" href={href('pilot')}>Start with a pilot week <IArrow /></a>
              </div>
            </div>
            {/* The panel's figures are invented. It is a picture of the
                interface, not a result we have measured, so the page says so
                right where it shows them. */}
            <div>
              <p className="illus">Example dashboard · illustrative numbers</p>
              <div className="panelzone"><HeroDashboard /></div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- capabilities ---------------- */}
      <section className="sec sec--soft">
        <div className="wrap">
          <SecHead
            mid
            eyebrow="What we cover"
            title="Every channel your customers already use."
            muted="Pick the ones you want covered."
            lede="Pick the queues you want covered. You are not buying a bundle."
          />
          <CapGrid items={CAPS} />
        </div>
      </section>

      {/* ---------------- the quality loop ---------------- */}
      <section className="sec">
        <div className="wrap">
          <SecHead
            mid
            eyebrow="How a reply gets good"
            title="Every conversation is checked."
            muted="Against your rules, not a generic rubric."
            lede="Every reply is checked against the rules you wrote — the ones the AI sends and the ones a person sends. A lead scores them, and whatever was wrong gets corrected before the next one."
          />
          <div style={{ marginTop: 'clamp(44px,5vw,76px)' }}>
            <Chain steps={[
              {
                title: 'A message lands, on whichever channel they used',
                body: 'Email, live chat, a DM or the phone — it arrives in one queue inside your own helpdesk, not a separate inbox only we can see.',
                art: <Convo who="Angela" channel="Instagram DM"
                       text="&ldquo;I&rsquo;d like to return my order. What is your return policy?&rdquo;" />,
              },
              {
                title: 'The AI takes it, or hands it straight over',
                body: 'Simple questions get an instant answer. Anything outside the rules you set — a refund, a damaged order, a customer who is already upset — goes to a person without the customer having to ask twice.',
                art: <>
                  <Convo who="Angela" channel="Instagram DM"
                    text="&ldquo;I&rsquo;d like to return my order. What is your return policy?&rdquo;" />
                  <Convo agent who="Support agent" channel="Handed over"
                    text="&ldquo;Sorry, I am not sure on that one — let me check and come back to you.&rdquo;" />
                </>,
              },
              {
                title: 'Both get scored against your rules',
                body: 'AI replies and human replies go through the same review, against the policy you wrote rather than a generic rubric. A hedge, a wrong limit or the wrong tone is caught here instead of by your customer.',
                art: <>
                  <Convo agent who="Support agent" channel="Handed over"
                    text="&ldquo;Sorry, I am not sure on that one — let me check and come back to you.&rdquo;" />
                  <Score tone="warn" verdict="Needs review"
                    rows={[['Policy accuracy', '⚠'], ['Tone', '✓'], ['Resolved first time', '✕']]} />
                </>,
              },
              {
                title: 'The playbook and the AI both get fixed',
                body: 'The gap goes into the playbook, the macro library and the AI&rsquo;s training the same week. You keep all three — during the pilot and after it, whether you carry on with us or not.',
                art: <>
                  <Convo agent who="Support agent" channel="Replied"
                    text="&ldquo;Yes — 30 days from delivery. I have started the return and emailed you the label.&rdquo;" />
                  <Score tone="pass" verdict="Pass"
                    rows={[['Policy accuracy', '✓'], ['Tone', '✓'], ['Resolved first time', '✓']]} />
                </>,
              },
            ]} />
          </div>
        </div>
      </section>

      {/* ---------------- how it works ---------------- */}
      <section className="sec sec--soft">
        <div className="wrap">
          <SecHead
            eyebrow="How it works"
            title="Three steps."
            muted="And you can stop after two."
            lede="Nothing about this requires a year-long commitment before you have seen us work."
          />
          <Steps items={HOW.map(([t, b]) => [t, b])} />
        </div>
      </section>

      {/* ---------------- the pilot week ---------------- */}
      <section className="sec">
        <div className="wrap">
          <SecHead
            eyebrow="The pilot week"
            title="Five days, reported daily."
            muted="Then a decision that is genuinely yours."
            lede="One real queue at a reduced rate, so you judge the work on your own numbers rather than on a promise."
          />
          <Timeline rows={WEEK} />
          <div className="btn-row">
            <a className="btn btn--ink" href={href('pilot')}>How the pilot week works <IArrow /></a>
          </div>
        </div>
      </section>

      {/* ---------------- the team ---------------- */}
      <section className="sec sec--soft">
        <div className="wrap">
          <SecHead
            eyebrow="Who answers"
            title="Real people, on your account."
            muted="On payroll, not on a marketplace."
            lede="We do not use stock photographs of smiling agents here. These slots are reserved for photographs of the actual team."
          />
          {/* ---- REAL TEAM PHOTOS ----
              Drop files at public/images/team-1.jpg … team-4.jpg and replace
              each .slot with an <img>. Deliberately not stock: this block
              exists to prove real staff, and stock undoes exactly that. */}
          <div className="people">
            {['Support agent', 'Team lead', 'Quality & reporting', 'Operations'].map((r) => (
              <Reveal className="person" key={r}>
                <div className="slot"><b>PHOTO</b><span>{r}</span></div>
                <h4>—</h4><p>{r}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---- CASE STUDIES ----
          Nothing goes here until a client agrees to be written up with real
          numbers. No invented results, no borrowed logos. */}

      <CtaBand
        title="Let us answer for you"
        body="Fifteen minutes to work out what you need covered and whether we are the right fit. We reply within one working day."
      />
    </Page>
  )
}
