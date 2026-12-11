import { ArrowRight, Mail } from 'lucide-react';
import { FormEvent, useState } from 'react';

const topics = ['Product drops', 'Payment rails', 'Merchant playbooks', 'East Africa fintech'];

export function YeraNewsletterSection() {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
  };

  return (
    <section
      className="yera-newsletter yera-newsletter--footer"
      id="newsletter"
      aria-labelledby="yera-newsletter-title"
    >
      <div className="yera-newsletter-bg" aria-hidden="true">
        <span className="yera-newsletter-ring yera-newsletter-ring--a" />
        <span className="yera-newsletter-ring yera-newsletter-ring--b" />
        <span className="yera-newsletter-node yera-newsletter-node--1" />
        <span className="yera-newsletter-node yera-newsletter-node--2" />
        <span className="yera-newsletter-node yera-newsletter-node--3" />
      </div>

      <div className="container yera-newsletter-grid">
        <div className="yera-newsletter-copy">
          <h2 id="yera-newsletter-title">
            Ideas that keep your <span className="yera-newsletter-accent">payments moving.</span>
          </h2>
          <p className="yera-newsletter-lede">
            A short monthly read on products, rails, and how teams across Kenya and East Africa ship money
            without the patchwork.
          </p>
          <ul className="yera-newsletter-topics" aria-label="Newsletter topics">
            {topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        </div>

        <div className="yera-newsletter-panel">
          <div className="yera-newsletter-panel-inner">
            {joined ? (
              <div className="yera-newsletter-success">
                <span className="yera-newsletter-success-icon" aria-hidden="true">
                  <Mail size={22} />
                </span>
                <h3>You&apos;re on the list.</h3>
                <p>Watch for The Hub Brief in your inbox, useful updates, not noise.</p>
              </div>
            ) : (
              <>
                <p className="yera-newsletter-panel-label">Newsletter</p>
                <p className="yera-newsletter-panel-hint">One email a month. Unsubscribe anytime.</p>
                <form className="yera-newsletter-form" onSubmit={submit}>
                  <label className="yera-newsletter-field">
                    <span className="visually-hidden">Email address</span>
                    <input
                      type="email"
                      name="email"
                      required
                      autoComplete="email"
                      placeholder="you@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </label>
                  <button type="submit">
                    Subscribe <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </form>
              </>
            )}
          </div>

          <div className="yera-newsletter-preview" aria-hidden="true">
            <article className="yera-newsletter-preview-card yera-newsletter-preview-card--back">
              <span>Issue · 011</span>
              <strong>Settlement timing</strong>
            </article>
            <article className="yera-newsletter-preview-card yera-newsletter-preview-card--mid">
              <span>Issue · 012</span>
              <strong>Hub &amp; Spoke API</strong>
            </article>
            <article className="yera-newsletter-preview-card yera-newsletter-preview-card--front">
              <span>Latest</span>
              <strong>Mobile money at scale</strong>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
