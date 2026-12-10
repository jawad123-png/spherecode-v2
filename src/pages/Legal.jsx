import { Page, Reveal } from '../ui/Shell.jsx'
import { BRAND, EMAIL, OFFICES } from '../seo.js'

/* Privacy and Terms share a layout. Both describe how this company
   actually operates — notably that client customer data is processed
   inside the client's own systems, which is the material fact for a
   support provider. Have a lawyer review before relying on either. */

function Legal({ current, title, updated, children }) {
  return (
    <Page current={current}>
      <section className="sec sec--tight" style={{ paddingTop: 'clamp(44px,7vw,84px)', paddingBottom: 0 }}>
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="eyebrow">Legal</span>
            <h1 className="d1">{title}</h1>
            <p className="small" style={{ marginTop: 18 }}>Last updated {updated}</p>
          </Reveal>
        </div>
      </section>
      <section className="sec">
        <div className="wrap"><div className="prose">{children}</div></div>
      </section>
    </Page>
  )
}

// `.prose` styles bare h2/p/ul/li, so these only add the scroll reveal.
const H = ({ children }) => <Reveal as="h2">{children}</Reveal>
const P = ({ children }) => <Reveal as="p">{children}</Reveal>

export function Privacy() {
  return (
    <Legal current="privacy" title="Privacy policy" updated="December 2026">
      <P>
        This policy covers {BRAND} — the company behind spherecode.dev — and explains what we collect
        through this website, what we do with it, and how we handle personal data we see while providing
        customer support for our clients.
      </P>

      <H>What this website collects</H>
      <P>
        If you submit the contact form we collect the name, email address, company and message you enter, so
        that we can reply. Those submissions are delivered to us by Formspree, a third-party form service,
        and arrive in our email. We do not sell this information, and we do not use it for anything other
        than responding to you and any follow-up you ask for.
      </P>
      <P>
        We do not run advertising trackers on this site. If we add analytics in future, this policy will be
        updated before it goes live.
      </P>

      <H>Data we handle for clients</H>
      <P>
        When we provide support services, our agents work inside systems belonging to our client — their
        helpdesk, phone system, order platform or property software. In that work we act as a processor on
        the client's instructions. Their customers' or tenants' personal data stays in their systems; we do
        not copy it into systems of our own, and we do not use it for any purpose other than delivering the
        service agreed with that client.
      </P>
      <P>
        Access is granted to named individuals with the narrowest permissions the work requires, and removed
        when someone comes off the account. Specific obligations, retention periods and security commitments
        are set out in the agreement signed with each client, which takes precedence over this page.
      </P>

      <H>How long we keep things</H>
      <P>
        Contact inquiries are kept while we are in conversation and for a reasonable period afterwards so we
        have a record of what was discussed. Ask us to delete yours and we will.
      </P>

      <H>Your rights</H>
      <P>
        You can ask what personal data we hold about you, ask us to correct it, or ask us to delete it. Write
        to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. If the data concerns support work we performed for a
        client, we may need to refer the request to that client, since it is their data and their instructions
        we act on.
      </P>

      <H>Contact</H>
      <P>
        {BRAND}, <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.{' '}
        {OFFICES.length > 1 ? 'Offices' : 'Office'} at{' '}
        {OFFICES.map((o) => o.city).join(' and ')}.
      </P>
    </Legal>
  )
}

export function Terms() {
  return (
    <Legal current="terms" title="Terms of service" updated="December 2026">
      <P>
        These terms cover your use of spherecode.dev. Support services themselves are governed by the
        separate written agreement signed with each client; where that agreement and this page differ, the
        agreement wins.
      </P>

      <H>Using this website</H>
      <P>
        You may read, link to and share this site. The text, design, images and code belong to {BRAND} or to
        their respective licensors, and may not be copied for commercial use without permission. Stock
        photography used here is licensed from third parties and credited in the repository; those licences do
        not transfer to you.
      </P>

      <H>What this site is and is not</H>
      <P>
        Everything here describes services we offer. It is not an offer capable of acceptance, a quotation, or
        a guarantee of any particular result. Nothing on this site creates a contract. Engagements begin when
        both sides sign an agreement setting out scope, hours, rates and responsibilities.
      </P>

      <H>The pilot week</H>
      <P>
        The pilot week is a paid engagement at a reduced rate. What it covers, what it costs
        and what happens at the end are agreed in writing before it starts. Taking a pilot does not commit
        either side to continuing afterwards.
      </P>

      <H>Submissions</H>
      <P>
        Information you send through the contact form should not include passwords, payment details, or the
        personal data of third parties. We handle what you send as described in our privacy policy.
      </P>

      <H>Liability</H>
      <P>
        This site is provided as it is. We take care to keep it accurate but do not warrant that it is free of
        errors or always available. To the extent the law allows, we are not liable for loss arising from
        reliance on the website alone. Liability relating to services we actually perform is dealt with in the
        signed agreement for those services.
      </P>

      <H>Changes</H>
      <P>
        We may update these terms. The date at the top shows when they last changed.
      </P>

      <H>Contact</H>
      <P>{BRAND}, <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</P>
    </Legal>
  )
}
