import { useEffect, useRef, useState } from 'react'

export function useInView(ref) {
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const n = ref.current
    if (!n) return
    if (!('IntersectionObserver' in window)) { setSeen(true); return }
    // threshold is a fraction of the TARGET, so a panel taller than the
    // viewport never reaches 0.25 and the whole panel stays at zero. 0 fires
    // as soon as any part of it is on screen.
    const io = new IntersectionObserver(
      (es) => { if (es[0].isIntersecting) { setSeen(true); io.disconnect() } },
      { threshold: 0 })
    io.observe(n)
    // Last resort: a panel that is never reported visible still has to show
    // real figures rather than a row of zeros.
    const t = setTimeout(() => setSeen(true), 2500)
    return () => { clearTimeout(t); io.disconnect() }
  }, [ref])
  return seen
}

export function useCount(target, run, dur = 1600, dec = 0) {
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!run) return
    // Reduced motion: the number is the point, the count-up is decoration.
    if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) { setV(target); return }
    let raf, st, done = false
    const step = (t) => {
      if (!st) st = t
      const p = Math.min(1, (t - st) / dur)
      setV((1 - Math.pow(1 - p, 3)) * target)
      if (p < 1) raf = requestAnimationFrame(step)
      else done = true
    }
    raf = requestAnimationFrame(step)
    // rAF only ticks when the page gets frames. A backgrounded or throttled tab
    // would otherwise leave this reading 0 forever, so snap to the real figure.
    const snap = setTimeout(() => { if (!done) setV(target) }, dur + 900)
    return () => { cancelAnimationFrame(raf); clearTimeout(snap) }
  }, [run, target, dur])
  return dec ? v.toFixed(dec) : Math.round(v)
}

/* Orders that stream in while you watch — the panel keeps moving instead of
   animating once and freezing, which is what made it feel like a screenshot. */
const ORDERS = [
  { n: 'Where is my order #10482?', q: 'Live chat', v: 'Resolved', c: 'linear-gradient(135deg,var(--cyan),var(--pink))' },
  { n: 'Wrong size arrived', q: 'Email', v: 'Exchange', c: 'linear-gradient(135deg,var(--pink),var(--cyan))' },
  { n: 'Is this back in stock?', q: 'Instagram DM', v: 'Answered', c: 'linear-gradient(135deg,var(--cyan),#3ee6a0)' },
  { n: 'Refund not showing', q: 'Email', v: 'Escalated', c: 'linear-gradient(135deg,#3ee6a0,var(--pink))' },
  { n: 'Discount code failing', q: 'Live chat', v: 'Reissued', c: 'linear-gradient(135deg,var(--pink),#3ee6a0)' },
]

export default function HeroDashboard() {
  const ref = useRef(null)
  const run = useInView(ref)
  const rev0 = useCount(1286, run)
  const conv = useCount(1.2, run, 1600, 1)
  const ord0 = useCount(1243, run)
  const [beat, setBeat] = useState(0)

  // keeps ticking for as long as the panel is on screen
  useEffect(() => {
    if (!run) return
    if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) return
    const id = setInterval(() => setBeat((b) => b + 1), 2600)
    return () => clearInterval(id)
  }, [run])

  const rev = rev0 + beat * 3
  const orders = ord0 + beat * 3
  const top = ORDERS[beat % ORDERS.length]
  const prev = ORDERS[(beat + ORDERS.length - 1) % ORDERS.length]

  return (
    <div className="dash-wrap" ref={ref}>
      <div className="dash">
        <div className="dash-chrome">
          <span className="dc-dots"><i /><i /><i /></span>
          <span className="dc-url mono">🔒 helpdesk · store support</span>
        </div>
        <div className="dash-body">
          <div className="dash-head">
            <span className="dash-title mono">◈ Store Support · Live</span>
            <span className="dash-live mono"><i />LIVE</span>
          </div>

          <div className="dash-metrics">
            <div className="dm"><span className="dm-l mono">Resolved today</span>
              <span className="dm-v" key={rev}>{Number(rev).toLocaleString()}</span>
              <span className="dm-d up">↑ 143%</span></div>
            <div className="dm"><span className="dm-l mono">First reply</span>
              <span className="dm-v">{conv}m</span><span className="dm-d up">↓ 54%</span></div>
            <div className="dm"><span className="dm-l mono">CSAT</span>
              <span className="dm-v">4.9/5</span>
              <span className="dm-d up">↑ 0.6</span></div>
          </div>

          <div className="dash-chart">
            <div className="dc-title mono">Tickets answered — last 4 weeks</div>
            <svg viewBox="0 0 300 80" preserveAspectRatio="none" className={'dc-svg' + (run ? ' go' : '')}>
              <defs>
                <linearGradient id="dg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="var(--cyan)" stopOpacity="0.38" />
                  <stop offset="1" stopColor="var(--cyan)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <line x1="0" y1="20" x2="300" y2="20" /><line x1="0" y1="40" x2="300" y2="40" /><line x1="0" y1="60" x2="300" y2="60" />
              <path className="dc-area" d="M0,72 C40,64 70,58 100,46 C130,34 150,52 180,30 C210,10 240,24 270,10 L300,6 L300,80 L0,80 Z" />
              <path className="dc-line" pathLength="1" d="M0,72 C40,64 70,58 100,46 C130,34 150,52 180,30 C210,10 240,24 270,10 L300,6" />
              <circle className="dc-dot" cx="300" cy="6" r="3.4" />
              <circle className="dc-ping" cx="300" cy="6" r="3.4" />
            </svg>
            <div className="dc-labels mono"><span>Wk 1</span><span>Wk 2</span><span>Wk 3</span><span>Wk 4</span></div>
          </div>

          <div className="dash-feed">
            <div className="df-h mono"><span>Live conversations</span><em>just now</em></div>
            <div className="dp dp--new" key={beat}>
              <span className="dp-sw" style={{ background: top.c }} />
              <span className="dp-info"><b>{top.n}</b><em className="mono">{top.q}</em></span>
              <span className="dp-rev">{top.v}</span>
            </div>
            <div className="dp dp--old">
              <span className="dp-sw" style={{ background: prev.c }} />
              <span className="dp-info"><b>{prev.n}</b><em className="mono">{prev.q}</em></span>
              <span className="dp-rev">{prev.v}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="badge b1"><span className="bi">⚡</span><span className="bt"><b>4.9</b><em className="mono">CSAT</em></span></div>
      <div className="badge b2"><span className="bi">💬</span><span className="bt"><b>5</b><em className="mono">Channels</em></span></div>
      <div className="badge b3"><span className="bi">🕑</span><span className="bt"><b>24/7</b><em className="mono">Coverage</em></span></div>
    </div>
  )
}

/* ============================================================
   BPO DIVISION — live operations panel
   Same .dash shell as the web dashboard, different readout.
   Swap for a real screenshot later: replace <HeroOps/> in Site.jsx
   with <img src="/images/hero-ops.png" alt="…" />
   ============================================================ */
const QUEUE = [
  { t: 'Leak · unit 4B', a: 'Plumber sent', s: 'Dispatched', c: 'ok' },
  { t: 'No heating · floor 3', a: 'Engineer 7am', s: 'Booked', c: 'ok' },
  { t: 'Leasing · 2-bed viewing', a: 'Calendar', s: 'Booked', c: 'now' },
  { t: 'Lobby alarm', a: 'On-call', s: '0:12', c: 'wait' },
]

export function HeroOps() {
  const ref = useRef(null)
  const run = useInView(ref)
  const solved = useCount(612, run)
  const resp = useCount(41, run)
  const csat = useCount(4.9, run, 1600, 1)

  return (
    <div className="dash-wrap" ref={ref}>
      <div className="dash">
        <div className="dash-chrome">
          <span className="dc-dots"><i /><i /><i /></span>
          <span className="dc-url mono">🔒 after-hours line · live</span>
        </div>
        <div className="dash-body">
          <div className="dash-head">
            <span className="dash-title mono">◈ After-Hours Line</span>
            <span className="dash-live mono"><i />ON SHIFT</span>
          </div>

          <div className="dash-metrics">
            <div className="dm"><span className="dm-l mono">Calls handled</span><span className="dm-v">{Number(solved).toLocaleString()}</span><span className="dm-d up">this month</span></div>
            <div className="dm"><span className="dm-l mono">Avg response</span><span className="dm-v">{resp}s</span><span className="dm-d up">↓ 62%</span></div>
            <div className="dm"><span className="dm-l mono">CSAT</span><span className="dm-v">{csat}/5</span><span className="dm-d up">↑ 0.6</span></div>
          </div>

          <div className="dash-chart">
            <div className="dc-title mono">Coverage — nights and weekends, no gaps</div>
            <div className={'cov' + (run ? ' go' : '')}>
              {[62, 48, 40, 44, 58, 76, 92, 100, 96, 88, 80, 66].map((h, i) => (
                <i key={i} style={{ '--h': h + '%', animationDelay: 0.3 + i * 0.055 + 's' }} />
              ))}
            </div>
            <div className="dc-labels mono"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span></div>
          </div>

          <div className="qlist">
            {QUEUE.map((q) => (
              <div className="qrow" key={q.t}>
                <span className="qr-t">{q.t}</span>
                <span className="qr-a mono">{q.a}</span>
                <span className={'qr-s mono ' + q.c}>{q.s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="badge b1"><span className="bi">🛠</span><span className="bt"><b>Triage</b><em className="mono">+ Dispatch</em></span></div>
      <div className="badge b2"><span className="bi">🕑</span><span className="bt"><b>24/7</b><em className="mono">Coverage</em></span></div>
      <div className="badge b3"><span className="bi">🔑</span><span className="bt"><b>Logged</b><em className="mono">In your PMS</em></span></div>
    </div>
  )
}

/* ============================================================
   VA DIVISION — assistant desk panel
   Tasks tick themselves off one by one once in view.
   ============================================================ */
const TASKS = [
  'Clear inbox → 0 unread',
  'Reschedule Thursday calls',
  'Chase 3 unpaid invoices',
  'Draft weekly client report',
  'Book travel · Dubai trip',
]
