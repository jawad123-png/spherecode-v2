/* ============================================================= software ===
   New section, and a reversal. Until now the site did not sell development
   at all: the two "we built their site" lines on /work were facts about
   those jobs and the data file said in as many words that it must never
   read as a service. It is a service again, by the owner's decision, and
   this page is where it is sold. The notes in data/work.json and the header
   of Work.jsx were corrected to match rather than left contradicting it.

   Everything described here is something we have actually built — a
   construction programme system, a Shopify store, a marketing site, and an
   AI agent dropped into a live chat that already existed. Nothing on this
   page is a capability we have only read about.

   On SiteTrack: the name and what it does, and nothing else. The programme
   it runs, its size, its cost and the bodies involved are the client's
   business and are deliberately absent. Do not put them back.

   Copy rules in force: never "offshore", "local", "US-based", "nearshore",
   "chatbot" or "free trial". No invented numbers; there are none here. */

import { Page, Reveal, Strip, href, bookHref, bookAttrs } from '../ui/Shell.jsx'
import { Sec, SectionNav, Ledger, WorkCards } from '../ui/Editorial.jsx'
import { IArrow } from '../ui/Icons.jsx'
import WORK from '../../data/work.json'

const SECTIONS = [
  ['build', '01', 'What we build'],
  ['sitetrack', '02', 'SiteTrack'],
  ['how', '03', 'How we work'],
]

const BUILD = [
  ['Operations software',
   'The system a team runs its day on: who did what, what it cost, what is still owed. Built around how the work actually happens, which is usually not how the spreadsheet it replaces pretended it happened.'],
  ['Storefronts',
   'Shopify stores built so the people who own them can run them — change a price, add a product, run a sale — without coming back to us.'],
  ['Websites',
   'Sites that load quickly, say the thing, and do not need a developer to correct a phone number.'],
  ['AI inside a channel you already have',
   'An AI agent put into a live chat or an inbox that already exists, answering the repeat questions, with a trained team behind it for everything it hands over.'],
]

/* Name and function only, and shorter than it was. The first draft of this
   list borrowed the client's own vocabulary — bills of quantities, payment
   certificates, variations, daily site reports — which is their language
   about their programme, not a description of our software. Plain English
   says the same thing without putting their documents on our website. */
const SITETRACK = [
  ['Progress',
   'What has actually been built, recorded from site and set against the plan. Work done and money paid are tracked separately, so paying a bill never flatters the build.'],
  ['Contracts and payments',
   'Each contractor, what they are owed, what has been deducted and what has been paid, in one place instead of in six inboxes.'],
  ['A field app',
   'Photographs and requests sent from a phone on site, with the place and time attached by the phone itself. It keeps working with no signal and catches up later.'],
  ['Reporting',
   'Where a project stands against its schedule and its budget, for everything at once or one part of it, with roles deciding who sees what.'],
]

const HOW = [
  ['We start with the work, not the screens',
   'A week of watching how the job is actually done, including the workarounds. The workarounds are usually the requirement.'],
  ['You own it',
   'The code, the data and the accounts are yours. There is no arrangement where leaving us means losing the system.'],
  ['Built to be handed over',
   'Written so another developer can pick it up. We would rather you could replace us than that you could not.'],
  ['It has to survive the field',
   'Software used on a site, in a van or on a shop floor is used on a bad phone with no signal by somebody in a hurry. That is the case it has to work in, not the demo.'],
]

export default function Software() {
  return (
    <Page current="software">
      <div className="pm">
        <section className="wk-head">
          <div className="wrap">
            <Reveal as="span" className="eyebrow">Software development</Reveal>
            <Reveal as="h1" className="d1 wk-h1" delay={60}>
              We build the software <span className="muted">our clients run on.</span>
            </Reveal>
            <Reveal as="p" className="lede wk-lede" delay={110}>
              Operations systems, storefronts and websites. Most of it started as a problem a
              support team kept running into, which is a good way to find out what software a
              business actually needs.
            </Reveal>
            <Reveal className="btn-row" delay={160}>
              <a className="btn btn--acc" href={href('contact')}>Tell us what you need <IArrow /></a>
              <a className="btn btn--ghost" href="#sitetrack">See what we built</a>
            </Reveal>
          </div>
        </section>

        <Strip label="Already building for" />

        {/* ------------------------------------------------- 01 build */}
        <Sec
          id="build" n="01"
          title={<>Four things, <span className="muted">all of them shipped.</span></>}
          notes={[['01.A',
            'Nothing on this list is a capability we have only read about. Each one names work that is live for a client who agreed to be named, and you can go and look at three of them.']]}
          full={<Ledger items={BUILD} plain />}
          wide
        >
          <Reveal as="p" className="pm-p">
            We are not a software house that will build anything. We build the four kinds of
            thing we have built before, for businesses whose work we understand because we
            answer their customers.
          </Reveal>
        </Sec>

        {/* --------------------------------------------- 02 sitetrack */}
        <Sec
          id="sitetrack" n="02"
          title={<>SiteTrack. <span className="muted">Construction programme management.</span></>}
          notes={[['02.A',
            'Built for FAHHM. What the system runs, how large it is and who it answers to are theirs to talk about, not ours, so this describes the software and stops there.']]}
          full={<Ledger items={SITETRACK} plain />}
          wide
        >
          <Reveal as="p" className="pm-p">
            A system for running construction work at scale: every project&rsquo;s progress, its
            contracts and its payments in one place, from the site to the people signing the
            cheques.
          </Reveal>
        </Sec>

        {/* --------------------------------------------------- 03 how */}
        <Sec
          id="how" n="03"
          title={<>How we build, <span className="muted">and what you keep.</span></>}
          notes={[['03.A',
            'The last one is the one people underestimate. A system that is lovely on a laptop and unusable on a building site in the rain has not been built, it has been demonstrated.']]}
          full={<Ledger items={HOW} plain />}
          wide
        >
          <Reveal as="p" className="pm-p">
            Small team, no account managers between you and whoever is writing it.
          </Reveal>
        </Sec>

        <section className="work-strip" aria-labelledby="sw-work-h">
          <div className="wrap">
            <WorkCards
              clients={WORK.clients}
              heading={<span id="sw-work-h">Who we build for.</span>}
            />
            <Reveal className="work-more">
              <a href={href('work')}>All three, in full <IArrow /></a>
            </Reveal>
          </div>
        </section>

        <section className="pm-cta">
          <div className="wrap pm-cta-in">
            <Reveal as="h2" className="d2 pm-cta-h">
              Tell us what <span className="muted">is not working.</span>
            </Reveal>
            <Reveal as="p" className="pm-cta-p" delay={60}>
              A short call about the job the software has to do. If a spreadsheet would be
              cheaper and better, we will say so.
            </Reveal>
            <Reveal className="btn-row" delay={120}>
              <a className="btn btn--acc" href={bookHref()} {...bookAttrs()}>
                Book a call <IArrow />
              </a>
              <a className="btn btn--ghost" href={href('contact')}>Send a message</a>
            </Reveal>
          </div>
        </section>

        <SectionNav sections={SECTIONS} />
      </div>
    </Page>
  )
}
