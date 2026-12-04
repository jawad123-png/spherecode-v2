import { Page, Reveal, Strip, SecHead, Quad, CapGrid, Ticks, Steps, CtaBand, href, BASE } from '../ui/Shell.jsx'
import Hero, { Marquee } from '../ui/Hero.jsx'
import Faq, { Flow, Trio } from '../ui/Faq.jsx'
import { Chain, Convo, Score, Note } from '../ui/Story.jsx'
import HeroDashboard from '../ui/HeroPanels.jsx'
import { IArrow, IBox, IReturn, IChat, IClock, IMail, IPhone, ITag, IChart, IShield, IUsers, IBook, ISpark, IRocket } from '../ui/Icons.jsx'

const WHY = [
  [IClock, 'First reply, not eventual reply', 'The simple questions are answered the moment they arrive. The gap between a question and an answer is where refunds and chargebacks are born.'],
  [IUsers, 'Trained on your catalogue', 'The AI and the agents both learn your products, sizing, shipping windows and returns policy before either takes a conversation.'],
  [IShield, 'Nobody invents a refund', 'Discretion limits and escalation thresholds are agreed with you in writing. Anything outside them comes to you.'],
  [IChart, 'You see the same numbers', 'Volumes, first reply time, resolution rate and quality scores, reported weekly against your own rules.'],
]

const WORK = [
  [IBox, 'Where is my order', 'Tracking chased, carrier contacted, customer told the truth'],
  [IReturn, 'Returns and exchanges', 'Processed end to end inside your helpdesk and store'],
  [IChat, 'Pre-sale questions', 'Sizing, stock, compatibility — the ones that close a sale'],
  [IMail, 'Email and helpdesk', 'Macros written with you, kept current as the catalogue changes'],
  [IChat, 'Social DMs', 'Instagram, Facebook and WhatsApp, in the same queue as email'],
  [IPhone, 'Phone when you need it', 'For the orders and the customers that warrant a call'],
  [ITag, 'Tagging and clean data', 'So your reporting is worth reading at the end of the month'],
  [IClock, 'Peak and launch cover', 'Extra hands for sales, drops and the holiday rush'],
  [IBook, 'Escalation to you', 'A short, written handover — never a forwarded mess'],
]

const STACK = [
  'Shopify and Shopify Plus',
  'Gorgias, Zendesk, Gladly, Richpanel, Freshdesk',
  'Loop, Returnly and your own returns portal',
  'Klaviyo and Recharge for subscription questions',
  'Your carrier portals, so tracking is chased properly',
]

const HOW = [
  ['Access and playbook', 'You give us the narrowest permissions that let the work happen. We write the playbook — tone, policy, escalation — and you approve it before anything goes live.'],
  ['Paid pilot week', 'One real queue, five days, reported daily. You judge the work on your own first-reply and resolution numbers.'],
  ['Scale at your pace', 'Add hours, channels or headcount when the volume says so. Stop when it does not.'],
]

export default function Ecommerce() {
  return (
    <Page current="ecommerce" accent="ecommerce">
      <Hero
        current="ecommerce"
        title={['Every message gets', <em key="e">a real reply.</em>]}
        lede="AI answers the simple questions instantly. Our team takes over the moment it cannot — returns, damaged orders, angry customers, phone. All of it inside the helpdesk you already use."
        note="Live in about two weeks. Start with a paid pilot."
        keyed aiSplit
        visual={<HeroDashboard />}
        bubbles={[
          ['Live chat', '“Where is my order? It says shipped.”', 'ai'],
          ['Email', '“Ordered the wrong size — can I swap it?”', 'team'],
        ]}
      />

      <Marquee items={['Email', 'Live chat', 'Instagram DM', 'WhatsApp', 'Phone', 'Facebook', 'Helpdesk tickets', 'SMS']} />

      <Strip />

      {/* ---------------- AI plus people ---------------- */}
      <section className="sec">
        <div className="wrap">
          <SecHead
            mid
            eyebrow="How it fits together"
            title="AI plus people, not AI instead of people"
            lede="We layer AI into your support. It answers the simple questions instantly, and our team takes over the moment it cannot. Your customers never get stuck."
          />

          <Flow steps={[
            [IChat, 'A customer writes in', 'Email, live chat, a DM or the phone — whichever they already use.'],
            [ISpark, 'AI answers the simple ones', 'Order status, shipping, sizing, store info — instantly, trained on your products, policies and tone.', true],
            [IUsers, 'A person takes the rest', 'Returns, damaged orders, angry customers, phone, anything needing judgment. Handoff rules decide, not guesswork.'],
            [IRocket, 'The weekly review makes it better', 'We read the AI conversations, fix wrong answers and update it for sales and launches.'],
          ]} />

          <div style={{ marginTop: 'clamp(28px,3.4vw,46px)' }}>
            <Trio items={[
              [IShield, 'Layered into your support', 'We set the AI up inside the helpdesk you already pay for, train it on your store, and write the rules for when it hands off to a person. You own the account.'],
              [IChart, 'Managed every week', 'We read what the AI handled, correct the answers it got wrong, update it before a sale or a launch, and report what it covered.'],
              [IUsers, 'A person when it matters', 'Anything the AI should not touch goes straight to a trained agent on your account — up to 24/7, on the channels you choose.'],
            ]} />
          </div>
        </div>
      </section>

      <section className="sec sec--soft">
        <div className="wrap">
          <SecHead
            mid
            eyebrow="Why it works"
            title="Support that protects the margin you already earned"
            lede="A slow reply costs more than the agent would have. That is the whole argument."
          />
          <Quad items={WHY} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SecHead
            eyebrow="What we handle"
            title="Everything that lands in the inbox at 11pm"
            lede="Pick the queues you want covered — you are not buying a bundle."
          />
          <CapGrid items={WORK} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal className="card card--dark card--split">
            <div>
              <span className="eyebrow">Inside your helpdesk</span>
              <h3 className="d2">We work in your tools, not ours</h3>
              <p>Your customers never learn our name. Conversations stay in your helpdesk, orders
                 stay in your store, and the history stays yours if we ever part ways.</p>
              <Ticks items={STACK} />
            </div>
            {/* Invented figures: a picture of the interface, not a measured
                result, so the page says so where it shows them. */}
            <div>
              <p className="illus">Example dashboard · illustrative numbers</p>
              <div className="panelzone"><HeroDashboard /></div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- what happens to a hard one ---------------- */}
      <section className="sec sec--soft">
        <div className="wrap">
          <SecHead
            mid
            eyebrow="A difficult one, end to end"
            title="What happens when the answer is not in the policy"
            lede="The easy tickets are easy. This is the one that decides whether outsourcing your inbox was a good idea."
          />
          <div style={{ marginTop: 'clamp(44px,5vw,76px)' }}>
            <Chain steps={[
              {
                title: 'A customer asks for more than your policy allows',
                body: 'Not a tracking question. A judgement call, arriving on a Sunday, from someone who is already annoyed.',
                art: <Convo who="Marcus" channel="Live chat"
                       text="&ldquo;Box arrived crushed and the mug inside is broken. I want a refund and a replacement sent out.&rdquo;" />,
              },
              {
                title: 'The agent checks the limit before answering',
                body: 'Every agent knows exactly what they can offer without asking: the replacement value, the refund ceiling, the exceptions. Outside that line they do not improvise.',
                art: <>
                  <Convo who="Marcus" channel="Live chat"
                    text="&ldquo;Box arrived crushed and the mug inside is broken. I want a refund and a replacement sent out.&rdquo;" />
                  <Convo agent who="Support agent" channel="Replied"
                    text="&ldquo;I am sending the replacement now and I have requested the refund with the team — I will confirm by email.&rdquo;" />
                </>,
              },
              {
                title: 'It comes to you as a decision, not a forwarded mess',
                body: 'One short note with the order, the reason, what has already been done and what we would recommend. You reply with a yes or a no.',
                art: <Note title="Escalation" tag="For approval" rows={[
                  ['Order', '#10482 · repeat customer'],
                  ['Asked for', 'Refund plus replacement'],
                  ['Done', 'Replacement dispatched, within limit'],
                  ['Needs you', 'Refund is above the agreed ceiling'],
                  ['We suggest', 'Approve — damage photos attached'],
                ]} />,
              },
              {
                title: 'Your answer becomes the rule for next time',
                body: 'Whatever you decide goes into the playbook and the macro library that week, so the same question never has to come back to you twice.',
                art: <>
                  <Convo agent who="Support agent" channel="Replied"
                    text="&ldquo;Refund approved and on its way back to your card. The replacement ships today.&rdquo;" />
                  <Score tone="pass" verdict="Pass" rows={[
                    ['Within discretion limits', '✓'],
                    ['Tone', '✓'],
                    ['Escalated correctly', '✓'],
                  ]} />
                </>,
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
          <Reveal className="card card--split">
            <div>
              <span className="eyebrow">Peak season</span>
              <h3 className="d3">The week before a holiday should not break you</h3>
              <p>Volume triples, the same two people answer it, and quality falls off a cliff
                 exactly when every conversation is worth the most. We staff the spike and stand
                 down afterwards.</p>
              <div className="btn-row">
                <a className="btn btn--ink" href={href('pilot')}>Scope a pilot week <IArrow /></a>
              </div>
            </div>
            <figure className="card-figure">
              <img src={BASE + 'images/ecommerce.jpg'} alt="A large stack of parcels sealed with blue tape" loading="lazy" />
            </figure>
          </Reveal>
        </div>
      </section>

      {/* ---- CASE STUDY ----
          Reserved for a real write-up with real numbers, published only with
          the client's written agreement. Nothing invented goes here. */}

      {/* ---------------- FAQ ---------------- */}
      <section className="sec sec--soft">
        <div className="wrap wrap-n">
          <SecHead
            eyebrow="Questions"
            title="The things people ask before the first call"
          />
          <Faq idBase="ecom-faq" items={[
            ['Do I need AI to work with you?',
             'No. People only, AI only, or both — whichever fits how you already work. Plenty of brands start with a trained team on the queue and add the AI later, or never.'],
            ['Which AI do you use?',
             'The AI built into the tools you already have, such as Shopify Inbox, Gorgias AI Agent, Fin or Tidio Lyro. We set it up, train it on your store and manage it. We do not build our own AI and we do not ask you to switch helpdesk to suit us.'],
            ['Who pays for the AI tool?',
             'You pay the tool directly and own the account, so it stays yours if we part ways. We do not mark up software — we charge for setting it up, managing it, and the team behind it.'],
            ['What happens when the AI gets something wrong?',
             'Handoff rules pass the conversation to our team, and we fix the answer in the weekly review so the same mistake does not come back. AI replies are scored against your rules exactly like human ones.'],
            ['Where is your team?',
             'Our own employees, in our own offices in Pakistan, working your hours. Not freelancers rotating through a marketplace — the same agents stay on your account.'],
          ]} />
        </div>
      </section>

      <CtaBand
        eyebrow="Ecommerce support"
        title="Let us take the inbox"
        body="Tell us your channels and your volumes. We will tell you what a pilot week would cover and what it should prove."
      />
    </Page>
  )
}
