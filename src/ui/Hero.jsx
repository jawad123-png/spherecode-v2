import { useEffect, useLayoutEffect, useState } from 'react'
import { href, bookHref, bookAttrs } from './Shell.jsx'
import { IArrow, ICheck } from './Icons.jsx'

/* Copy hard left, one large object on the right — the reference's shape.

   `title` takes an array of lines; wrap one in <em> for the serif italic.
   One per page: that contrast is the page's personality and it stops
   working if it is everywhere.

   `bubbles` carry questions only, never a response time or a score — a
   number floating in a hero reads as a measured claim. Each says who
   answered instead, and only pages that actually offer AI pass `aiSplit`;
   property management does not, so there every message is answered by a
   person and the chip says so. */
export default function Hero({
  title, lede, note, visual, bubbles = [], current, showSwitch = true,
  keyed = false, aiSplit = false,
  primary = 'Book a call', secondary = ['See the pilot week', 'pilot'],
}) {
  const [anim, setAnim] = useState(false)
  const [answered, setAnswered] = useState(-1)

  useLayoutEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion:reduce)').matches) setAnim(true)
  }, [])

  // One conversation at a time is answered, and it keeps moving through
  // them: the offer acted out rather than asserted.
  useEffect(() => {
    if (!anim || !bubbles.length) return
    const id = setInterval(() => setAnswered((n) => (n + 1) % bubbles.length), 2800)
    return () => clearInterval(id)
  }, [anim, bubbles.length])

  return (
    <section className={'hero' + (anim ? ' anim' : '')}>
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>

      <div className="hero-in">
        <div className="hero-copy">
          {showSwitch && (
            <div className="hero-top">
              <nav className="swch" aria-label="Choose your industry"
                   data-at={current === 'ecommerce' ? 'a' : current === 'property' ? 'b' : undefined}>
                <a href={href('ecommerce')}
                   aria-current={current === 'ecommerce' ? 'page' : undefined}>Ecommerce support</a>
                <a href={href('property')}
                   aria-current={current === 'property' ? 'page' : undefined}>Property support</a>
              </nav>
            </div>
          )}

          <h1>
            {title.map((line, i) => (
              // the trailing space stops a screen reader running the lines
              // together as "answers.Every time."
              <span className="ln" key={i}><span>{line}{' '}</span></span>
            ))}
          </h1>

          <p className="lede">{lede}</p>

          <div className="btn-row">
            <a className="btn btn--ink" href={bookHref()} {...bookAttrs()}>{primary} <IArrow /></a>
            {secondary && <a className="btn btn--ghost" href={href(secondary[1])}>{secondary[0]}</a>}
          </div>

          {note && <p className="hero-note"><ICheck size={16} />{note}</p>}

          {keyed && (
            <p className="hero-key">
              {/* the space keeps a screen reader from running the halves
                  together as "simple onesOur team" */}
              <span><i className="k-ai" aria-hidden="true" />AI answers the simple ones</span>{' '}
              <span><i className="k-team" aria-hidden="true" />Our team takes the rest</span>
            </p>
          )}
        </div>

        <div className="hero-vis">
          <div className="panelzone">{visual}</div>
          {/* The panel's figures are invented. Every other place it appears
              says so, and the hero has to as well. */}
          <p className="illus illus--hero">Example dashboard · illustrative numbers</p>
          {bubbles.map(([channel, text, by], i) => {
            const kind = aiSplit ? (by || 'ai') : 'team'
            const chip = !aiSplit ? 'Answered by our team'
              : kind === 'team' ? 'Passed to the team' : 'Answered by AI'
            return (
              <aside className={'hbub hbub--' + kind + (i === answered ? ' hbub--on' : '')} key={i}>
                <b>{channel}</b>{text}
                <em><span><ICheck size={12} />{chip}</span></em>
              </aside>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* Channel marquee. The track holds the list twice and slides exactly -50%,
   so the loop is seamless whatever width the list turns out to be. */
export function Marquee({ items }) {
  const row = <span>{items.map((t, i) => <b key={i}>{t}<em> ·</em></b>)}</span>
  return (
    <div className="marq" aria-hidden="true">
      <div className="marq-t">{row}{row}</div>
    </div>
  )
}
