import {
  applicableLawRows,
  PRIVACY_CONTACT,
  PRIVACY_LAST_UPDATED,
  retentionScheduleRows,
} from '../content/mamlakaPrivacyPolicy';

import { YeraPageFlow } from './YeraPageFlow';

function PolicyList({ items }: { items: string[] }) {
  return (
    <ul className="policy-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function PolicyTable({
  caption,
  headers,
  rows,
}: {
  caption: string;
  headers: [string, string];
  rows: { a: string; b: string }[];
}) {
  return (
    <div className="policy-table-wrap">
      <table className="policy-table">
        <caption>{caption}</caption>
        <thead>
          <tr>
            <th scope="col">{headers[0]}</th>
            <th scope="col">{headers[1]}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={`${row.a}-${row.b}`}>
              <td>{row.a}</td>
              <td>{row.b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function YeraPolicyPage() {
  return (
    <YeraPageFlow className="yera-page-flow--policy">
      <section className="yera-faq-hero yera-policy-hero">
        <div className="container">
          <h1>
            Privacy <em>policy.</em>
          </h1>
          <p className="yera-faq-hero-lede">
            How Mamlaka Hub &amp; Spoke collects, uses, and protects personal data.
          </p>
        </div>
      </section>

      <section className="policy-section yera-flow-section yera-flow-tone-white">
        <div className="container policy-content policy-content--privacy policy-content--solo">
            <article id="privacy">
              <span className="article-number">Privacy</span>
              <h2>Privacy policy</h2>
              <p className="policy-updated">Last updated: {PRIVACY_LAST_UPDATED}</p>

              <section className="policy-block" id="introduction">
                <h3>Introduction</h3>
                <p>
                  Mamlaka Hub &amp; Spoke (&ldquo;Mamlaka&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or
                  &ldquo;our&rdquo;) respects your privacy rights under applicable data protection laws in the
                  countries where we operate (see Applicable laws below), the EU General Data Protection Regulation
                  where it applies, and other relevant privacy provisions tied to our business.
                </p>
                <p>
                  We process personal data in line with those laws. When you engage with us or with third parties
                  through our platforms, including our websites, merchant and partner portals, APIs, dashboards,
                  mobile experiences, and offices, we may process your personal data as described in this Privacy
                  Policy (&ldquo;Policy&rdquo;).
                </p>
                <p>
                  <strong>Data / information</strong> means information relating to you, such as your name,
                  identification details, contact information, location data, online identifiers, photographs,
                  email address, credentials, bank or payment details, business information, device identifiers (for
                  example IP address, IMEI, or similar), and other factors specific to your identity or use of our
                  services.
                </p>
                <p>
                  <strong>Process / processing</strong> means any operation performed on personal data, including
                  collection, storage, use, disclosure, restriction, erasure, or destruction, whether or not by
                  automated means.
                </p>
              </section>

              <section className="policy-block" id="basis-processing">
                <h3>Basis for data processing</h3>
                <p>We process personal data on the following lawful grounds:</p>
                <PolicyList
                  items={[
                    'Contract, to perform our agreements with merchants, partners, and their customers.',
                    'Legitimate interests, including fraud prevention, anti-money laundering, and platform security, balanced against your rights.',
                    'Legal obligation, to meet regulatory, tax, and reporting requirements.',
                    'Consent, where required, for example for certain marketing or optional features.',
                  ]}
                />
                <h4>Consent</h4>
                <p>
                  We ask for personal information when we need it to provide or improve Hub &amp; Spoke products and
                  services. Please read this Policy carefully. Where we request consent, you may withdraw it at any
                  time; withdrawal does not affect processing already carried out on prior consent. Continued use of
                  our platforms after we publish updates may constitute acceptance of those updates, as described
                  under Updates.
                </p>
                <h4>Age</h4>
                <p>
                  You must be at least 18 years old (or the age of majority in your jurisdiction) to use Mamlaka
                  services. Minors may only use our services with a parent or guardian through that person&apos;s
                  account. Any personal data processed in those cases is handled under this Policy and applicable
                  law.
                </p>
              </section>

              <section className="policy-block" id="collection">
                <h3>Collection of personal data</h3>
                <p>We may collect personal data in the following ways:</p>
                <PolicyList
                  items={[
                    'Automatic collection, when you use our platforms via computer, mobile device, or API, including technical logs, device identifiers, and (where permitted) cookies and similar technologies. You may decline non-essential cookies; required cookies may be necessary for security and core functionality.',
                    'Downloads and apps, location and device information where you enable location-based features; you can disable location in device settings.',
                    'Information you provide, when you create or update an account, complete forms, onboarding, KYC, surveys, or correspondence, or send documents and agreements to us.',
                    'Third parties, such as partners, financial institutions, identity providers, or guardians where applicable.',
                    'Social media, when you interact with us on public channels (for example LinkedIn, X, or WhatsApp business channels), including messages and comments directed to us.',
                  ]}
                />
              </section>

              <section className="policy-block" id="using-information">
                <h3>Using your personal information</h3>
                <p>We use personal data to:</p>
                <PolicyList
                  items={[
                    'Provide services, APIs, and customer support;',
                    'Process transactions, payouts, collections, and send related notices;',
                    'Create and manage accounts for merchants, partners, and authorized users;',
                    'Verify identity during onboarding, access control, and password recovery;',
                    'Resolve disputes, troubleshoot issues, and manage risk and fraud;',
                    'Fulfill contractual and legal obligations;',
                    'Improve products, performance, and security of our infrastructure;',
                    'Send service updates and, where permitted, marketing aligned with your preferences;',
                    'Conduct checks for accuracy and compliance;',
                    'Respond to complaints and regulatory enquiries.',
                  ]}
                />
                <p>
                  If we intend to use personal data in a way that is materially different from this Policy, we will
                  tell you when we collect it or before the new use, and obtain consent where required.
                </p>
              </section>

              <section className="policy-block" id="storage-protection">
                <h3>Storage and protection of your data</h3>
                <p>
                  We use physical, technical, and administrative safeguards designed to protect personal data against
                  loss, misuse, unauthorized access, disclosure, and alteration. Sensitive data is encrypted in
                  transit and at rest where appropriate, and access is limited to authorized personnel following
                  least-privilege principles.
                </p>
                <p>
                  You are responsible for keeping passwords, PINs, API keys, and access credentials confidential. Log
                  out on shared devices and contact us promptly if you suspect unauthorized access to your Mamlaka
                  account or data.
                </p>
              </section>

              <section className="policy-block" id="processing-information">
                <h3>Processing your information</h3>
                <p>
                  To complete payments and hub-and-spoke services, we may process names, account identifiers, contact
                  details, billing and settlement information, and other data required for the transaction. We work
                  with banks, mobile money operators, card schemes, partners, and service providers who help operate
                  our platform.
                </p>
                <p>
                  We may disclose information to regulators, courts, or law enforcement when required by law, subpoena,
                  or to protect rights, safety, and integrity of our platform and users. Recipients are expected to
                  treat your data as confidential and use it only for the disclosed purpose.
                </p>
                <h4>Data transfer to third parties</h4>
                <p>
                  We may share data with service providers, affiliates, contractors, and partners who assist with
                  hosting, analytics, KYC, payment routing, support, and product development. Disclosure is limited
                  to lawful purposes and appropriate agreements.
                </p>
                <h4>Data transfer for legal or regulatory compliance</h4>
                <p>
                  We may share personal data with authorities to comply with law, enforce agreements, or protect the
                  rights, property, or safety of Mamlaka, our customers, and the public.
                </p>
              </section>

              <section className="policy-block" id="your-rights">
                <h3>Your rights</h3>
                <p>Depending on your location, you may have the right to:</p>
                <PolicyList
                  items={[
                    'Access personal data we hold about you;',
                    'Receive a copy in a portable format or request transfer to a third party where technically feasible;',
                    'Rectify inaccurate or incomplete data;',
                    'Withdraw consent where processing is consent-based;',
                    'Restrict or object to certain processing;',
                    'Request erasure, subject to legal or contractual retention requirements;',
                    'Lodge a complaint with a supervisory authority;',
                    'Receive information about automated decision-making where applicable.',
                  ]}
                />
                <p>
                  Submit requests to{' '}
                  <a href={`mailto:${PRIVACY_CONTACT.email}`}>{PRIVACY_CONTACT.email}</a>. We may refuse manifestly
                  unfounded or excessive requests or charge a reasonable fee where permitted by law.
                </p>
              </section>

              <section className="policy-block" id="software">
                <h3>Software</h3>
                <p>
                  If you download or use Mamlaka software (including SDKs, dashboards, or plugins), you agree that the
                  software may receive updates and security patches to improve performance, compatibility, and
                  safety.
                </p>
              </section>

              <section className="policy-block" id="cross-border">
                <h3>Cross-border data transfer policy</h3>
                <p>
                  Mamlaka works with partners and infrastructure providers in multiple countries. Your data may be
                  transferred outside your country of residence where necessary to deliver services, always subject to
                  safeguards such as contractual clauses, adequacy decisions where available, or your explicit consent
                  when required.
                </p>
                <p>
                  We transfer data internationally only when appropriate protections are in place, including assessing
                  recipient practices, requiring confidentiality, and limiting use to agreed purposes.
                </p>
              </section>

              <section className="policy-block" id="cookies">
                <h3>Cookie policy</h3>
                <p>
                  Cookies are small text files stored on your device when you visit our sites. We use cookies and
                  similar technologies to operate sessions, remember preferences, secure accounts, measure performance,
                  and (with consent where required) understand how our services are used.
                </p>
                <h4>Types of cookies</h4>
                <PolicyList
                  items={[
                    'Session cookies, temporary and deleted when you close your browser.',
                    'Persistent cookies, remain for a defined period to remember settings and sign-in state.',
                  ]}
                />
                <h4>Why we use cookies</h4>
                <PolicyList
                  items={[
                    'Authentication and security;',
                    'Preferences and feature functionality;',
                    'Analytics and service improvement.',
                  ]}
                />
                <h4>Controlling cookies</h4>
                <p>
                  You can accept or decline non-essential cookies via our cookie banner or browser settings. Blocking
                  required cookies may limit access to parts of the platform. We may update this Cookie policy; material
                  changes will be communicated on our website or by email where appropriate.
                </p>
              </section>

              <section className="policy-block" id="data-retention">
                <h3>Data retention</h3>
                <p>
                  We retain records as long as needed for operations, contracts, audit, and legal compliance. Our Data
                  Protection Officer (or designated privacy lead) oversees retention practices with risk and compliance
                  teams. Records may be encrypted, access-controlled, and backed up according to internal standards.
                </p>
                <p>
                  When retention periods end, records may be deleted, anonymized, or archived unless litigation,
                  investigation, or law requires longer storage.
                </p>
                <PolicyTable
                  caption="Data retention schedule (summary)"
                  headers={['Record type', 'Retention period']}
                  rows={retentionScheduleRows.map((r) => ({ a: r.type, b: r.period }))}
                />
              </section>

              <section className="policy-block" id="third-party-links">
                <h3>Links to third-party websites or services</h3>
                <p>
                  Our sites and dashboards may link to partner banks, telcos, or other services we do not control. This
                  Policy applies only to Mamlaka-controlled properties. Review the privacy practices of any third-party
                  site you visit from our platform.
                </p>
              </section>

              <section className="policy-block" id="security-shared">
                <h3>Security of shared information</h3>
                <p>
                  Before sharing your information with subprocessors, we seek commitments to appropriate security,
                  confidentiality, compliance with applicable data protection law, and use limited to authorized
                  purposes. We review third-party practices as part of ongoing vendor management.
                </p>
              </section>

              <section className="policy-block" id="exceptions">
                <h3>Exceptions</h3>
                <p>
                  This Policy does not apply to information that is lawfully in the public domain through no act of
                  Mamlaka.
                </p>
              </section>

              <section className="policy-block" id="violation">
                <h3>Violation</h3>
                <p>
                  If you breach this Policy or create risk or legal exposure for Mamlaka or other users, we may
                  restrict or suspend access to our platforms and will notify you where reasonable.
                </p>
              </section>

              <section className="policy-block" id="dispute-resolution">
                <h3>Dispute resolution</h3>
                <p>
                  Contact us first with any privacy concern using the details below. We aim to acknowledge complaints
                  within 48 hours and resolve them promptly. Disputes should be addressed through good-faith
                  negotiation, then mediation where required by applicable law.
                </p>
              </section>

              <section className="policy-block" id="updates">
                <h3>Updates</h3>
                <p>
                  We may update this Policy from time to time. We will post the revised version on our website and
                  update the &ldquo;Last updated&rdquo; date. Continued use of our services after changes take effect
                  constitutes acceptance of the revised Policy, unless applicable law requires a different form of
                  notice or consent.
                </p>
              </section>

              <section className="policy-block" id="contact">
                <h3>Contact us</h3>
                <p>
                  For privacy questions or to exercise your rights, contact:
                </p>
                <address className="policy-address">
                  <strong>{PRIVACY_CONTACT.company}</strong>
                  <br />
                  {PRIVACY_CONTACT.location}
                  <br />
                  Email:{' '}
                  <a href={`mailto:${PRIVACY_CONTACT.email}`}>{PRIVACY_CONTACT.email}</a>
                  <br />
                  Phone: {PRIVACY_CONTACT.phone}
                </address>
                <p>
                  Please allow up to {PRIVACY_CONTACT.responseDays} for us to process requests. We may charge a
                  reasonable fee for repetitive or excessive requests where permitted by law.
                </p>
              </section>

              <section className="policy-block" id="applicable-laws">
                <h3>Applicable data protection laws</h3>
                <p>
                  This Policy is designed to align with privacy frameworks in markets where Mamlaka Hub &amp; Spoke
                  operates or serves customers, including but not limited to:
                </p>
                <PolicyTable
                  caption="Applicable data privacy regulations (selected)"
                  headers={['Regulation', 'Country']}
                  rows={applicableLawRows.map((r) => ({ a: r.law, b: r.country }))}
                />
              </section>
            </article>
        </div>
      </section>
    </YeraPageFlow>
  );
}
