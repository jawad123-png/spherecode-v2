import { Page, Reveal, Strip, SecHead, Quad, CapGrid, CtaBand, href } from '../ui/Shell.jsx'
import { OFFICES } from '../seo.js'
import { IArrow, IUsers, IShield, IBook, IChart, IGlobe, IClock, IRoute, ITag, IBell, ISpark } from '../ui/Icons.jsx'

const PRINCIPLES = [
  [IUsers, 'We hire for temperament', 'Written and spoken clarity, and calm under pressure — both tested before an offer. Product knowledge can be taught in a fortnight; staying civil with an angry customer cannot.'],
  [IBook, 'We train against your playbook', 'Agents learn your product, your policies and your tone, and are certified on them before they touch a live conversation.'],
  [IChart, 'We score against your rules', 'Not a generic rubric. The scores and the reasoning behind them go into your weekly report, where you can argue with them.'],
  [IShield, 'We plan for absence', 'Holidays and sickness are covered by a trained second agent who already knows your account — not a stranger reading a script.'],
]

const PRACTICE = [
  [IGlobe, 'Our own offices', 'Agents work on site, on equipment we control, not from a kitchen table'],
  [IClock, 'Shifts built around you', 'Rotas are set by the hours each client needs covered'],
  [IShield, 'Narrow access by default', 'Named individuals, least permission, revoked the day someone leaves the account'],
  [ITag, 'Your data stays yours', 'We work inside your systems; we do not copy customer records into ours'],
  [IRoute, 'One lead per account', 'A named person who knows your business and answers to you'],
  [IBell, 'Escalation that reaches a human', 'Out-of-hours paths agreed up front, not improvised'],
  [ISpark, 'Documentation you keep', 'Playbooks and macros we write are yours, during and after'],
  [IUsers, 'Agents stay on the account', 'So what they learn compounds rather than leaving every few months'],
]

export default function About() {
  return (
    <Page current="about">
      <section className="sec sec--tight" style={{ paddingTop: 'clamp(44px,7vw,92px)' }}>
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="eyebrow">About</span>
            <h1 className="d1">We do one thing.</h1>
            <p className="lede">
              SphereCode Solutions is an outsourced customer support company. We answer for
              ecommerce brands and property management companies — from our own offices, with
              agents we train and manage, inside our clients&rsquo; own tools.
            </p>
            <div className="btn-row">
              <a className="btn btn--ink" href={href('contact')}>Talk to us <IArrow /></a>
              <a className="btn btn--ghost" href={href('pilot')}>Pilot week</a>
            </div>
          </Reveal>
        </div>
      </section>

      <Strip />

      <section className="sec">
        <div className="wrap">
          <SecHead
            mid
            eyebrow="How we work"
            title="Four things we will not compromise on"
            lede="There is no clever trick to this work. There is only who you hire, how you train them, and whether you check."
          />
          <Quad items={PRINCIPLES} />
        </div>
      </section>

      <section className="sec sec--soft">
        <div className="wrap">
          <SecHead
            eyebrow="The team"
            title="Real people, on payroll, on your account"
            lede="There are deliberately no stock photographs of smiling agents on this site. These slots are reserved for photographs of the actual team."
          />
          {/* ---- REAL TEAM PHOTOS ----
              Drop files at public/images/team-1.jpg … team-4.jpg and swap each
              .slot for an <img> with the person's name and role. Do not
              substitute stock: this block exists to prove real staff. */}
          <div className="people">
            {['Support agent', 'Team lead', 'Quality & reporting', 'Operations'].map((role) => (
              <Reveal className="person" key={role}>
                <div className="slot"><b>PHOTO</b><span>{role}</span></div>
                <h4>—</h4><p>{role}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SecHead
            eyebrow="In practice"
            title="What that means day to day"
          />
          <CapGrid items={PRACTICE} />
        </div>
      </section>

      <section className="sec sec--soft">
        <div className="wrap">
          <SecHead
            eyebrow="Where we are"
            title="Two offices"
            lede="Agents work on site, on shift patterns arranged around the hours each client needs covered."
          />
          <div className="deets">
            {OFFICES.map((o) => (
              <Reveal className="deet" key={o.city}>
                <h3>{o.city}</h3>
                <p>{o.lines.join(', ')}</p>
              </Reveal>
            ))}
          </div>
          {/* ---- REAL OFFICE PHOTO ----
              Replace with <img src={BASE + 'images/office.jpg'} …>. A photograph
              of the actual floor is worth more here than any sentence on this
              page. No stock interiors. */}
          <Reveal className="slot slot--wide" style={{ marginTop: 40 }}>
            <b>PHOTO</b><span>Our office floor</span>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Work with us"
        title="Start with one queue"
        body="A short call to work out what you need covered and whether we are the right fit."
      />
    </Page>
  )
}
