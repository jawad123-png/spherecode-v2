/* ================================================================ about ===
   This page was the last one still built from the kit the site started with:
   icon quads, capability cards, a CTA band — and two large grey boxes
   reading PHOTO, one reserved for the team and one for the office floor.
   Placeholders are a promise to the reader that something is coming; these
   had been promising for long enough that they had become the design. They
   are gone, and so is the section that existed only to hold them.

   Rebuilt in the editorial system the rest of the site now speaks: numbered
   sections, a margin note per section, hairline rules, no fills.

   Copy rules in force: never "offshore", "local", "US-based", "nearshore",
   "chatbot" or "free trial". Agents are trained and managed by SphereCode —
   not described as employees, because not all of them are. No invented
   numbers; there are none on this page.

   2026-12-21: the h1 used to read "We do one thing." That stopped being true
   the day development went back on the menu, so the headline now names both
   halves and the lede links to /software/ rather than pretending otherwise. */

import { Page, Reveal, Strip, href, bookHref, bookAttrs } from '../ui/Shell.jsx'
import { Sec, SectionNav, Ledger, WorkCards } from '../ui/Editorial.jsx'
import { OFFICES } from '../seo.js'
import { IArrow } from '../ui/Icons.jsx'
import WORK from '../../data/work.json'

const SECTIONS = [
  ['people', '01', 'Who answers'],
  ['practice', '02', 'Day to day'],
  ['where', '03', 'Where we work'],
]

/* Principles, not a sequence — so the rows carry no running number. */
const PEOPLE = [
  ['We select for temperament',
   'Written and spoken clarity, and calm under pressure, both tested before an offer. Product knowledge can be taught in a fortnight. Staying civil with an angry customer cannot.'],
  ['We train against your playbook',
   'Agents learn your product, your policies and your tone, and are signed off on them before they touch a live conversation.'],
  ['We score against your rules',
   'Not a generic rubric. The scores and the reasoning behind them go into your weekly report, where you can argue with them.'],
  ['We plan for absence',
   'Holidays and sickness are covered by a trained second agent who already knows your account, not a stranger reading a script.'],
]

const PRACTICE = [
  ['Narrow access by default',
   'Named individuals, least permission, revoked the day someone leaves the account.'],
  ['Your data stays yours',
   'We work inside your systems. We do not copy customer records into ours.'],
  ['One lead per account',
   'A named person who knows your business and answers to you, not a rota of account managers.'],
  ['Escalation that reaches a human',
   'Out-of-hours paths agreed up front, written down, and not improvised at two in the morning.'],
  ['Documentation you keep',
   'Playbooks and macros we write are yours, during and after. They are written for whoever answers your queue next, and that does not have to be us.'],
  ['Agents stay on the account',
   'So what they learn compounds, rather than leaving every few months with the person who learnt it.'],
]

const WHERE = [
  [OFFICES[0].city, OFFICES[0].lines.join(', ') + '.'],
  ['On the floor, not at a kitchen table',
   'Agents work on site, on equipment we control and on connections we can account for.'],
  ['Shifts built around your hours',
   'Rotas are set by the hours each client needs covered, which is why the cover does not thin out at the hours that matter to you.'],
]

export default function About() {
  return (
    <Page current="about">
      <div className="pm">
        <section className="wk-head">
          <div className="wrap">
            <Reveal as="span" className="eyebrow">About</Reveal>
            <Reveal as="h1" className="d1 wk-h1" delay={60}>
              We answer in your name. <span className="muted">And we build what sits behind it.</span>
            </Reveal>
            <Reveal as="p" className="lede wk-lede" delay={110}>
              SphereCode Solutions answers for ecommerce brands and property management
              companies &mdash; from our own offices, with agents we train and manage, inside
              our clients&rsquo; own tools. For several of them we also built the{' '}
              <a href={href('software')}>software they run on</a>.
            </Reveal>
            <Reveal className="btn-row" delay={160}>
              <a className="btn btn--acc" href={href('contact')}>Talk to us <IArrow /></a>
              <a className="btn btn--ghost" href={href('pilot')}>See the pilot week</a>
            </Reveal>
          </div>
        </section>

        <Strip label="Already answering for" />

        {/* ------------------------------------------------- 01 people */}
        <Sec
          id="people" n="01"
          title={<>There is no trick to this. <span className="muted">There is only who answers.</span></>}
          notes={[['01.A',
            'Every one of these is checkable. Ask to see a scorecard, ask who covers your account next Tuesday, ask what happens when the person who knows your returns policy is off sick. A supplier who cannot answer those quickly has not thought about them.']]}
          full={<Ledger items={PEOPLE} plain />}
          wide
        >
          <Reveal as="p" className="pm-p">
            Support is not a product you buy once. It is a person reading your customer&rsquo;s
            message at nine on a Sunday evening and deciding what to say. Everything we do is
            upstream of that moment.
          </Reveal>
        </Sec>

        {/* ----------------------------------------------- 02 practice */}
        <Sec
          id="practice" n="02"
          title={<>What that means <span className="muted">on an ordinary Tuesday.</span></>}
          notes={[['02.A',
            'The two that clients care about most once they are running are the named lead and the documentation. One means there is somebody to ring; the other means you are not held hostage by what only we know.']]}
          full={<Ledger items={PRACTICE} plain />}
          wide
        >
          <Reveal as="p" className="pm-p">
            None of this is a feature. It is the set of arrangements that stops an outsourced
            team quietly becoming a black box you cannot inspect or leave.
          </Reveal>
        </Sec>

        {/* -------------------------------------------------- 03 where */}
        <Sec
          id="where" n="03"
          title={<>One office. <span className="muted">Everyone works from it.</span></>}
          notes={[['03.A',
            'Said plainly because the alternative is usually left unsaid. A distributed network of home workers is a different business with different risks, and you should know which one you are buying.']]}
          full={<Ledger items={WHERE} plain />}
          wide
        >
          <Reveal as="p" className="pm-p">
            We are a small operation and we would rather you knew that than found out later.
          </Reveal>
        </Sec>

        {/* --------------------------------------------- what we run */}
        <section className="work-strip" aria-labelledby="ab-work-h">
          <div className="wrap">
            <WorkCards
              clients={WORK.clients}
              heading={<span id="ab-work-h">Work we already run.</span>}
            />
            <Reveal className="work-more">
              <a href={href('work')}>All three, in full <IArrow /></a>
            </Reveal>
          </div>
        </section>

        {/* --------------------------------------------------- final cta */}
        <section className="pm-cta">
          <div className="wrap pm-cta-in">
            <Reveal as="h2" className="d2 pm-cta-h">
              Start with <span className="muted">one queue.</span>
            </Reveal>
            <Reveal as="p" className="pm-cta-p" delay={60}>
              A short call to work out what you need covered, which queue to start with, and
              whether we are the right fit. We will say if we are not.
            </Reveal>
            <Reveal className="btn-row" delay={120}>
              <a className="btn btn--acc" href={bookHref()} {...bookAttrs()}>
                Book a call <IArrow />
              </a>
              <a className="btn btn--ghost" href={href('pilot')}>See the pilot week</a>
            </Reveal>
          </div>
        </section>

        <SectionNav sections={SECTIONS} />
      </div>
    </Page>
  )
}
