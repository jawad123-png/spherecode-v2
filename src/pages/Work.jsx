/* =====================================================================
   /work — the client stories.

   This is the only page on the site that names a client, and that needs
   saying plainly: all three companies have approved being named.

   The "we also built their site" lines used to carry a caveat, because
   development was not something we sold. As of 2026-12-21 it is, and
   /software/ is the page that sells it. These rows are the evidence for
   that page rather than an aside from it, so they stay as they are and the
   caveat is gone.

   Deliberately short. Facts and a link, no adjectives, no pull quotes with
   nobody's name under them. Every card carries an empty quote slot in
   data/work.json which renders nothing at all until a real one exists.
   ===================================================================== */
import { Page, Reveal, bookHref, bookAttrs, href } from '../ui/Shell.jsx'
import { WorkCards } from '../ui/Editorial.jsx'
import { IArrow } from '../ui/Icons.jsx'
import WORK from '../../data/work.json'

export default function Work() {
  return (
    <Page current="work">
      <div className="pm wk">
        <section className="wk-head">
          <div className="wrap">
            <Reveal as="span" className="eyebrow">Work we already run</Reveal>
            <Reveal as="h1" className="d1 wk-h1" delay={60}>
              Three accounts, <span className="muted">running right now.</span>
            </Reveal>
            <Reveal as="p" className="lede wk-lede" delay={120}>
              Named with their permission, and described in facts you can check rather than
              adjectives you cannot. No logos borrowed, no numbers we did not measure, and no
              quotes until the people who would be quoted have written them.
            </Reveal>
          </div>
        </section>

        <section className="wk-body" aria-label="Client stories">
          <div className="wrap">
            <WorkCards clients={WORK.clients} hl="h2" />
          </div>
        </section>

        <section className="pm-cta">
          <div className="wrap pm-cta-in">
            <Reveal as="h2" className="d2 pm-cta-h">
              Yours could be <span className="muted">the fourth.</span>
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
      </div>
    </Page>
  )
}
