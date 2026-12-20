/* =====================================================================
   The home page.

   It is the only page that has to hold two businesses at once, and the
   temptation is to split it down the middle and say everything twice. That
   makes a worse page than either industry page and a slower one to read.

   So it does the opposite: it says the one true thing both halves share —
   somebody writes outside your hours, and the answer has to come from your
   rules rather than a guess — and then forks, early and in plain sight, to
   the page that is actually about you. Section 02 is that fork, and it is
   high up on purpose. A property manager should be able to leave for their
   own page before reading a word about returns.

   Everything below the fork is deliberately the shared half, and shorter
   than its equivalent on either industry page. It is the same editorial kit:
   numbered margin marks, a prose column, side notes, full-measure figures.
   ===================================================================== */
import { useEffect, useState } from 'react'
import { Page, Reveal, bookHref, bookAttrs, href } from '../ui/Shell.jsx'
import Faq from '../ui/Faq.jsx'
import { Sec, SectionNav, LogoWall, ConvoTabs, Ledger, Manifest, CostTable, Assistants, WorkCards } from '../ui/Editorial.jsx'
import { IArrow } from '../ui/Icons.jsx'
import HOME from '../../data/home.json'
import CONVOS from '../../data/convos.json'
import STACK from '../../data/stack.json'
import SOFTWARE from '../../data/software.json'
import COST from '../../data/cost.json'
import VA from '../../data/assistants.json'
import WORK from '../../data/work.json'

const SECTIONS = [
  ['hours', '01', 'The hours'],
  ['work', '02', 'Work we run'],
  ['build', '03', 'Software we build'],
  ['who', '04', 'Which one are you'],
  ['cost', '05', 'What it costs'],
  ['handle', '06', 'What we handle'],
  ['convos', '07', 'Conversations'],
  ['tools', '08', 'Your tools'],
  ['how', '09', 'How it works'],
  ['assistants', '10', 'Add an assistant'],
  ['faq', '11', 'Questions'],
]

/* ---------------------------------------------- the hero confluence ---
   Two bundles of lanes, one from a store and one from a building, arriving
   from opposite edges and leaving on the same line. It is the page's whole
   argument in one drawing — two kinds of business, one desk — and it asserts
   nothing, so it needs no source.

   Same mechanics as the ecommerce braid: each lane is a dashed stroke whose
   offset animates to zero. The settled state is the drawn line and JS opts
   it into the animation, so reduced motion or a dead script leaves a
   finished picture rather than an empty box. */
const BUNDLES = [
  ['Your store', ['Email', 'Live chat', 'Instagram DM']],
  ['Your properties', ['Phone', 'Email', 'Listing inquiries']],
]

function Confluence() {
  const [draw, setDraw] = useState(false)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) return
    setDraw(true)
  }, [])

  const W = 660, H = 260, MID = H / 2
  /* three lanes per bundle, held well clear of the middle so the two arrive
     as two groups rather than as one evenly spaced fan */
  const ys = [[24, 54, 84], [H - 84, H - 54, H - 24]]

  return (
    <figure className={'hm-conf' + (draw ? ' is-draw' : '')}>
      <div className="hm-conf-in">
        {/* the labels are the content; the drawing beside them is decoration */}
        <div className="hm-conf-keys">
          {BUNDLES.map(([group, lanes]) => (
            <div key={group}>
              <span className="hm-conf-g mono">{group}</span>
              <ul>{lanes.map((l) => <li key={group + l}>{l}</li>)}</ul>
            </div>
          ))}
        </div>

        <svg viewBox={`0 0 ${W} ${H}`} className="hm-conf-svg" aria-hidden="true">
          {ys.flat().map((y, i) => (
            <path
              key={y}
              className={'hm-lane' + (i === 1 || i === 4 ? ' is-acc' : '')}
              d={`M0 ${y} H160 C320 ${y} 330 ${MID} 470 ${MID} H${W - 16}`}
              style={{ '--i': i }}
            />
          ))}
          <circle className="hm-conf-dot" cx={W - 10} cy={MID} r="5.5" />
        </svg>
      </div>

      <figcaption className="hm-conf-cap mono">
        Two kinds of business <i>&middot;</i> one desk
      </figcaption>
    </figure>
  )
}

/* ------------------------------------------------------- 02 the fork ---
   The whole reason this page exists. Two panels, equal weight, each saying
   what lands and where it goes next — no "most popular", no recommendation,
   because which one you are is not a preference we get to nudge. */
function Fork() {
  return (
    <div className="hm-fork">
      {HOME.fork.map((f, i) => (
        <Reveal as="article" className="hm-card" key={f.id} delay={i * 90}>
          <span className="hm-card-k mono">{f.kicker}</span>
          <h3 className="d3 hm-card-h">{f.title}</h3>
          <p className="hm-card-p">{f.line}</p>
          <ul className="hm-card-l">
            {f.lands.map((l) => <li key={l}>{l}</li>)}
          </ul>
          {/* the arrow is tied to the last word so a label that wraps never
              leaves it stranded alone on the next line */}
          <a className="hm-card-a" href={href(f.page)}>
            {f.cta.slice(0, f.cta.lastIndexOf(' ') + 1)}
            <span className="nw">{f.cta.slice(f.cta.lastIndexOf(' ') + 1)}<IArrow /></span>
          </a>
        </Reveal>
      ))}
    </div>
  )
}

/* The conversations are the industry pages' own, picked two from each and
   relabelled so the tab says which world it came from. Single-sourced in
   data/convos.json: these threads are never written twice. */
/* Four builds, named, each one running for somebody. The software page
   carries the detail and the screenshots; this is the shortest honest
   version of it, and it sits straight after the work cards because those
   cards are where SiteTrack is first mentioned. */
const BUILDS = [
  ['SiteTrack',
   'A construction programme management system: every project\u2019s progress, contracts and payments in one place, with a field app that keeps working without a signal. Built for FAHHM.'],
  ['A clinic management system',
   'The queue, the patients, the stock and the money on one screen, run by the people at the front desk rather than by a developer.'],
  ['Storefronts and sites',
   'Surkhab\u2019s Shopify store and FAHHM\u2019s website. Built so the owner can change a price or a product without booking us first.'],
  ['AI inside a channel you already have',
   'We implemented the AI that answers live chat on Frontier Windows\u2019 site. The trained team takes whatever it hands over.'],
]

const PICKED = HOME.convos.map(([set, id, tab]) => ({
  ...CONVOS[set].find((c) => c.id === id),
  tab,
}))

/* One wall, both industries. The industry pages each show their own half;
   here they sit together, which is the only place on the site where the
   range is the point. */
const MARKS = [...STACK.marks, ...SOFTWARE.marks]
const ALSO = [...STACK.also, ...SOFTWARE.also]

export default function Home() {
  return (
    <Page current="home" overlay>
      <div className="pm hm">
        {/* ------------------------------------------------------- hero */}
        <section className="pm-hero hm-hero" data-cover>
          <div className="wrap pm-hero-in">
            <div className="pm-hero-t">
              <Reveal as="span" className="eyebrow">
                Customer support, staffed and run by us
              </Reveal>
              <Reveal as="h1" className="d1 pm-h1" delay={60}>
                Someone answers.{' '}
                <span className="muted">Every time.</span>
              </Reveal>
              <Reveal as="p" className="lede pm-lede" delay={120}>
                A trained team that answers every customer and resident, in your name, inside
                your tools, with AI handling the simple repeat questions. For ecommerce brands
                and property management companies.
              </Reveal>
              <Reveal className="btn-row" delay={180}>
                <a className="btn btn--ink" href={bookHref()} {...bookAttrs()}>
                  Book a 15-minute call <IArrow />
                </a>
                <a className="btn btn--ghost" href="#who">Which one are you?</a>
              </Reveal>
            </div>

            <Reveal className="hm-hero-art" delay={260}><Confluence /></Reveal>
          </div>
        </section>

        {/* -------------------------------------------------- 01 hours */}
        <Sec
          id="hours" n="01"
          title={<>The questions arrive <span className="muted">when nobody is there.</span></>}
          notes={[['01.A',
            'A week is 168 hours. A desk staffed Monday to Friday, nine to six, covers 45 of them. The other 123 are arithmetic, not a statistic — and they are when most of this lands.']]}
        >
          <Reveal as="p" className="pm-p">
            A customer with a question at 10pm does not wait until Monday, and neither does a
            resident with water coming through a ceiling. They open another tab or they call
            somebody else.
          </Reveal>
          <Reveal as="p" className="pm-p">
            You can&rsquo;t hire a full person for 123 scattered hours. That&rsquo;s exactly the
            gap we fill.
          </Reveal>
        </Sec>

        {/* --------------------------------------------------- 02 work */}
        <Sec
          id="work" n="02"
          title={<>Work we <span className="muted">already run.</span></>}
          notes={[['02.A',
            'No logos borrowed, no numbers we did not measure, and no quotes until the people who would be quoted have written them. Every company here approved being named.']]}
          full={<>
            <WorkCards clients={WORK.clients} />
            <Reveal className="work-more">
              <a href={href('work')}>All three, in full <IArrow /></a>
            </Reveal>
          </>}
          wide
        >
          <Reveal as="p" className="pm-p">
            Three accounts running right now, described in facts you can check.
          </Reveal>
        </Sec>

        {/* ------------------------------------------------- 03 build */}
        <Sec
          id="build" n="03"
          /* the nbsp keeps "Not only" together: without it the first line ended
     on a stranded "Not" at every desktop width */
          title={<>We also build it. <span className="muted">Not&nbsp;only answer on it.</span></>}
          notes={[['03.A',
            'A support desk finds out what is broken in a business before anyone else does, because the customers say so. Several of these started as a problem our own team kept running into.']]}
          full={<Ledger items={BUILDS} plain />}
          wide
        >
          <Reveal as="p" className="pm-p">
            Operations software, clinic systems, dashboards, storefronts and the AI that answers
            inside them.
          </Reveal>
          <Reveal className="work-more" delay={60}>
            <a href={href('software')}>What we build, and what we shipped <IArrow /></a>
          </Reveal>
        </Sec>

        {/* ---------------------------------------------------- 02 who */}
        <Sec
          id="who" n="04"
          title={<>Two kinds of business. <span className="muted">The same job.</span></>}
          notes={[['04.A',
            'An ecommerce queue and a property queue look different and are not: somebody writes outside your hours, the answer has to come from your rules rather than a guess, and the work after the reply has to happen inside your own system.']]}
          full={<Fork />}
          wide
        >
          <Reveal as="p" className="pm-p">
            Pick the one you are and the rest of that page is written for you &mdash; your
            channels, your software, your version of a bad Saturday.
          </Reveal>
        </Sec>

        {/* --------------------------------------------------- 03 cost */}
        <Sec
          id="cost" n="05"
          title={<>A full support team <span className="muted">for less than one in-house hire.</span></>}
          notes={[['05.A',
            'You pay for the hours you need covered, so an account that only wants evenings and weekends is not carrying a night shift it uses twice.']]}
          full={<CostTable cost={COST} />}
          wide
        >
          <Reveal as="p" className="pm-p">{COST.body}</Reveal>
        </Sec>

        {/* ------------------------------------------------- 04 handle */}
        <Sec
          id="handle" n="06"
          title={<>What lands in the inbox, <span className="muted">and who takes it.</span></>}
          notes={[['06.A',
            'The routing is written with you before anything goes live and it is yours to change. Nobody improvises at the moment it matters.']]}
          full={<Manifest rows={HOME.handle.rows} takes={HOME.handle.takes} />}
          wide
        >
          <Reveal as="p" className="pm-p">
            Five kinds of work, one dedicated team rather than five separate queues. The person
            who answered the first message already knows the account when the second arrives.
          </Reveal>
        </Sec>

        {/* ------------------------------------------------- 05 convos */}
        <Sec
          id="convos" n="07"
          title={<>Two from a store, <span className="muted">two from a building.</span></>}
          notes={[['07.A',
            'Written examples, not transcripts. No real customer, resident, order or property appears in any of them, and none ever will — publishing a real thread would mean publishing somebody’s customer.']]}
          wide
        >
          <Reveal as="p" className="pm-p">
            All four arrived outside office hours. None of them was still waiting the next
            morning.
          </Reveal>
          <ConvoTabs convos={PICKED} label="Example conversations" idp="hm" />
        </Sec>

        {/* -------------------------------------------------- 06 tools */}
        <Sec
          id="tools" n="08"
          title={<>We answer inside the tools <span className="muted">you already pay for.</span></>}
          notes={[['08.A',
            'Nothing is migrated and you do not buy another tool to make this work. Your helpdesk, your store, your property software — we are users on them, at the narrowest permissions that let the work happen.']]}
          full={<LogoWall marks={MARKS} also={ALSO} note={STACK.note} />}
          wide
        >
          <Reveal as="p" className="pm-p">
            Your customers and residents write wherever they already do. We take all of it into
            one queue and leave the history where it belongs &mdash; in your account.
          </Reveal>
        </Sec>

        {/* ---------------------------------------------------- 07 how */}
        <Sec
          id="how" n="09"
          title={<>How your desk starts, <span className="muted">and how it runs.</span></>}
          notes={[
            ['09.A',
             'Live in about two weeks from the day access lands. The pilot week is paid, at a reduced rate, and you can stop after it.'],
            ['09.B',
             'We do not build AI and we do not resell it. You pay the tool directly and own the account, so it stays yours if we part ways.'],
          ]}
          full={
            <>
              <Ledger items={HOME.steps} steps />
              <Reveal as="h3" className="ec-sub" id="ai">AI and people</Reveal>
              <Reveal as="p" className="pm-p ec-sub-p">
                AI layered into the support you already have, not a replacement for a person. The
                moment a question needs judgment, it is already with someone who has it.
              </Reveal>
              <Ledger items={HOME.layers} plain hl="h4" />
            </>
          }
          wide
        >
          <Reveal as="p" className="pm-p">
            You can stop after step two. The pilot week exists so the decision gets made on your
            own numbers rather than on a deck.
          </Reveal>
        </Sec>

        {/* ---------------------------------------------- 08 assistants */}
        <Sec
          id="assistants" n="10"
          title={<>Need more hands? <span className="muted">Add a dedicated assistant.</span></>}
          notes={[['10.A',
            'Store work or property work \u2014 the two industry pages list what each one actually covers. Same people, same playbook, same month-to-month terms as the desk.']]}
          full={
            <Assistants
              items={VA.home}
              cta={
                <a className="btn btn--ink" href={bookHref()} {...bookAttrs()}>
                  {VA.cta} <IArrow />
                </a>
              }
            />
          }
          wide
        >
          <Reveal as="p" className="pm-p">{VA.body}</Reveal>
        </Sec>

        {/* ---------------------------------------------------- 10 faq */}
        <section className="pm-sec pm-sec--wide" id="faq" aria-labelledby="hm-faq-h">
          <div className="wrap pm-grid">
            <Reveal className="pm-n mono" bare>11</Reveal>
            <div className="pm-body">
              <Reveal as="h2" className="d2 pm-h" id="hm-faq-h">
                Questions <span className="muted">we get asked first.</span>
              </Reveal>
            </div>
            <div className="pm-notes" />
            <div className="pm-full">
              <Faq idBase="hm-faq" items={HOME.faq} />
            </div>
          </div>
        </section>

        {/* ------------------------------------------------- client strip */}
        {/* All three, because this is the page that has to show the range.
            The full set with its own page lives at /work. */}
        {/* --------------------------------------------------- final cta */}
        <section className="pm-cta">
          <div className="wrap pm-cta-in">
            <Reveal as="h2" className="d2 pm-cta-h">
              Let us answer <span className="muted">for you.</span>
            </Reveal>
            <Reveal as="p" className="pm-cta-p" delay={60}>
              Fifteen minutes is usually enough to tell you whether this is worth doing at all.
              Bring your channels, your hours and the decisions an agent must never make alone.
            </Reveal>
            <Reveal className="btn-row" delay={120}>
              <a className="btn btn--acc" href={bookHref()} {...bookAttrs()}>
                Book a 15-minute call <IArrow />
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
