import { Fragment, useState } from 'react'
import { Reveal } from './Shell.jsx'
import { IArrow } from './Icons.jsx'

/* Single-open accordion.

   Accessibility: each question is a real <button> inside its own heading, so
   screen-reader users can jump between questions by heading as well as by
   tab. The button owns aria-expanded and points at its panel with
   aria-controls; the panel is a labelled region. Collapsed panels use the
   `hidden` attribute rather than height:0, so their text is out of the
   accessibility tree and their links are out of the tab order — a panel
   clipped with overflow:hidden would still be reachable by keyboard while
   invisible. The open animation is therefore on the content, not the box. */
export default function Faq({ items, idBase = 'faq' }) {
  const [open, setOpen] = useState(0)

  return (
    <div className="faq">
      {items.map(([q, a], i) => {
        const isOpen = open === i
        return (
          <div className="faq-i" key={q}>
            <h3>
              <button
                type="button"
                className="faq-q"
                id={`${idBase}-b${i}`}
                aria-expanded={isOpen}
                aria-controls={`${idBase}-p${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                {q}
                <span className="faq-x" aria-hidden="true" />
              </button>
            </h3>
            <div
              className="faq-a"
              id={`${idBase}-p${i}`}
              role="region"
              aria-labelledby={`${idBase}-b${i}`}
              hidden={!isOpen}
            >
              <p>{a}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* The offer drawn left to right. The people step is deliberately the same
   size as the AI step — the shape of the diagram is part of the argument. */
export function Flow({ steps }) {
  return (
    <Reveal className="flow">
      {steps.map(([Icon, title, body, ai], i) => (
        <Fragment key={title}>
          {i > 0 && (
            <span className="flow-x" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                   strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 12h15M13 6l6 6-6 6" />
              </svg>
            </span>
          )}
          <div className={'flow-s' + (ai ? ' flow-s--ai' : '')}>
            <span className="flow-i"><Icon size={19} /></span>
            <b>{title}</b>
            <span>{body}</span>
          </div>
        </Fragment>
      ))}
    </Reveal>
  )
}

/* Icon-led version of the numbered step card. */
export function Trio({ items }) {
  return (
    <div className="steps">
      {items.map(([Icon, t, b], i) => (
        <Reveal className="step rv--card" key={t} delay={i * 110}>
          <span className="step-i"><Icon size={20} /></span>
          <h3>{t}</h3><p>{b}</p>
        </Reveal>
      ))}
    </div>
  )
}

/* Headline held on the left, detail as a two-column list on the right. Lets a
   section carry six points without becoming six cards. */
export function FeatureCard({ eyebrow, title, muted, items, more, dark = false }) {
  return (
    <Reveal className={'featcard rv--card' + (dark ? ' featcard--dark' : '')}>
      <div className="fc-side">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2 className="d2 fc-h">{title}{muted && <> <span className="muted">{muted}</span></>}</h2>
        {more && <a className="fc-more" href={more[1]}>{more[0]} <IArrow /></a>}
      </div>
      <div className="fc-list">
        {items.map(([Icon, t, b]) => (
          <div key={t}>
            <span className="fc-i"><Icon size={19} /></span>
            <span><b>{t}</b><span>{b}</span></span>
          </div>
        ))}
      </div>
    </Reveal>
  )
}

/* A dated run down the page. Each row carries its own rule so the set reads
   as one span of time rather than five separate cards. */
export function Timeline({ rows }) {
  return (
    <div className="tl">
      {rows.map(([when, title, body], i) => (
        <Reveal className="tl-row" key={when} delay={i * 70}>
          <span className="tl-when">{when}</span>
          <div className="tl-b"><h3>{title}</h3><p>{body}</p></div>
        </Reveal>
      ))}
    </div>
  )
}
