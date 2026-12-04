import { Reveal } from './Shell.jsx'
import { ICheck } from './Icons.jsx'

/* The chained story: one thread down the page, knotted at each step, with
   illustrative product UI on the right of every card.

   This is the quality loop we actually run — a message arrives, a trained
   person answers it, the reply is scored against the client's own rules, and
   the playbook is corrected. Nothing here is automated and nothing claims a
   result: the scorecards carry a verdict and a rubric, never a percentage,
   because a number in a mock reads as a performance claim. */

export function Convo({ who, channel, text, agent = false }) {
  return (
    <div className="cv">
      <div className="cv-top">
        <span className={'cv-av' + (agent ? ' cv-av--ink' : '')} aria-hidden="true" />
        <b>{who}</b>{channel && <em>{channel}</em>}
      </div>
      <p>{text}</p>
    </div>
  )
}

export function Score({ tone = 'warn', rows, verdict, label = 'Quality review' }) {
  return (
    <div className={'sc sc--' + tone}>
      <p className="sc-h">
        <span><ICheck size={13} /></span>{label}
      </p>
      {rows.map(([k, mark]) => (
        <p className="sc-row" key={k}>{k}<i>{mark}</i></p>
      ))}
      <p className="sc-f">
        Verdict<span className="sc-v">{verdict}</span>
      </p>
    </div>
  )
}

/* A short written note — an escalation handed up, or a dispatch logged. Rows
   are label/value only: no timings and no metrics, for the same reason the
   scorecards carry no percentage. */
export function Note({ title, tag, rows }) {
  return (
    <div className="nt">
      <p className="nt-h">
        <span><ICheck size={13} /></span>{title}{tag && <em>{tag}</em>}
      </p>
      {rows.map(([k, v]) => (
        <p className="nt-row" key={k}><b>{k}</b><span>{v}</span></p>
      ))}
    </div>
  )
}

/* `steps` is a list of { title, body, art }. The connector is rendered on the
   link between cards, never before the first or after the last, so the thread
   has no dangling stub at either end. */
export function Chain({ steps }) {
  return (
    <div className="chain">
      {steps.map((s, i) => (
        <div key={s.title}>
          {i > 0 && (
            // `bare`: the link keeps the pre/in state machine but skips the
            // .rv fade — the connector draws itself down instead.
            <Reveal bare className="chain-link" aria-hidden="true">
              <span className="chain-node">{i + 1}</span>
            </Reveal>
          )}
          <Reveal className="chain-card rv--card">
            <div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
            <div className="chain-art">{s.art}</div>
          </Reveal>
        </div>
      ))}
    </div>
  )
}
