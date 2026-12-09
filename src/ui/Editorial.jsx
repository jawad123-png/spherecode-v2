/* =====================================================================
   The editorial layout kit.

   Both long industry pages are set the same way: a numbered margin mark, a
   prose column, a narrow column of side notes, and — when a figure needs the
   whole measure — a full-width slot beneath. These two components are that
   system. They were written for the property page and pulled out here the
   day the ecommerce page needed them too, which is why the class prefix is
   still pm-: the stylesheet treats it as the shared editorial namespace.
   ===================================================================== */
import { useEffect, useRef, useState } from 'react'
import { Reveal } from './Shell.jsx'
import { IChevron } from './Icons.jsx'

export function Sec({ id, n, title, children, notes, full, wide = false }) {
  return (
    <section className={'pm-sec' + (wide ? ' pm-sec--wide' : '')} id={id} aria-labelledby={id + '-h'}>
      <div className="wrap pm-grid">
        <Reveal className="pm-n mono" bare>{n}</Reveal>
        <div className="pm-body">
          <Reveal as="h2" className="d2 pm-h" id={id + '-h'}>{title}</Reveal>
          {children}
        </div>
        <div className="pm-notes">
          {(notes || []).map(([label, body, source, url]) => (
            <Reveal className="pm-note" key={label}>
              <span className="pm-note-l mono">[ {label} ]</span>
              <p>{body}</p>
              {source && (
                <p className="pm-note-s mono">
                  {url ? <a href={url} target="_blank" rel="noopener nofollow">{source}</a> : source}
                </p>
              )}
            </Reveal>
          ))}
        </div>
        {/* A figure wants the whole measure, not the prose column: the chart
            and the software wall both died inside 670px. */}
        {full && <div className="pm-full">{full}</div>}
      </div>
    </section>
  )
}

/* A contents pill that tracks the section you are in. It takes its list from
   the page rather than owning one, and stands down over the closing CTA,
   where it would sit on top of the copy instead of beside it. */
export function SectionNav({ sections, endSel = '.pm-cta' }) {
  const [at, setAt] = useState(-1)
  const [open, setOpen] = useState(false)
  const box = useRef(null)

  useEffect(() => {
    let raf = 0
    const read = () => {
      raf = 0
      const line = window.innerHeight * 0.4
      let found = -1
      sections.forEach(([id], i) => {
        const n = document.getElementById(id)
        if (n && n.getBoundingClientRect().top <= line) found = i
      })
      // stand down over the closing CTA and the footer, where it would sit
      // on top of the copy instead of beside it
      const end = document.querySelector(endSel)
      if (end && end.getBoundingClientRect().top < window.innerHeight * 0.85) found = -1
      setAt(found)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(read) }
    read()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const away = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false) }
    const esc = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('pointerdown', away)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('pointerdown', away)
      document.removeEventListener('keydown', esc)
    }
  }, [open])

  // nothing to point at until the first section is behind you
  const cur = at < 0 ? null : sections[at]

  return (
    <div className={'pm-secnav' + (cur ? ' show' : '')} ref={box}>
      <div className={'pm-secnav-list' + (open ? ' open' : '')}>
        {sections.map(([id, n, label]) => (
          <a key={id} href={'#' + id} onClick={() => setOpen(false)}
             aria-current={cur && cur[0] === id ? 'true' : undefined}>
            <i className="mono">{n}</i>{label}
          </a>
        ))}
      </div>
      <button type="button" className="pm-secnav-btn" aria-expanded={open}
              onClick={() => setOpen((v) => !v)}>
        <i className="mono">{cur ? cur[1] : '—'}</i>
        <span>{cur ? cur[2] : 'Contents'}</span>
        <IChevron cls="chev" />
      </button>
    </div>
  )
}
