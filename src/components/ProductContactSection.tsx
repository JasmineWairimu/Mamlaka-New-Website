import { ArrowRight, Check, Clock3, MessageCircle, ShieldCheck } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { Reveal } from './Reveal';

type ProductContactProduct = {
  name: string;
};

type Props = {
  product: ProductContactProduct;
};

const trustPoints = [
  { icon: MessageCircle, text: 'Talk to a real person on our team' },
  { icon: Clock3, text: 'A response within one business day' },
  { icon: ShieldCheck, text: 'Your details stay private and secure' },
] as const;

export function ProductContactSection({ product }: Props) {
  const [sent, setSent] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <section
      className="yera-product-contact yera-flow-section yera-flow-tone-cream"
      id="product-contact"
      aria-labelledby="yera-product-contact-title"
    >
      <div className="container">
        <Reveal>
          <div className="yera-product-contact-panel">
            <div className="yera-product-contact-copy">
              <h2 id="yera-product-contact-title">
                Get started with <span className="yera-product-contact-accent">{product.name}</span>
              </h2>
              <p className="yera-product-contact-lede">
                Tell us about your business and we will connect you with a Mamlaka specialist who knows{' '}
                {product.name.toLowerCase()} inside out.
              </p>
              <ul className="yera-product-contact-trust">
                {trustPoints.map(({ icon: Icon, text }) => (
                  <li key={text}>
                    <span className="yera-product-contact-trust-icon" aria-hidden="true">
                      <Icon size={17} strokeWidth={2.2} />
                    </span>
                    {text}
                  </li>
                ))}
              </ul>
            </div>

            <div className="yera-product-contact-form-wrap">
              {sent ? (
                <div className="yera-product-contact-success">
                  <span className="yera-product-contact-success-icon" aria-hidden="true">
                    <Check size={22} strokeWidth={2.5} />
                  </span>
                  <h3>We have got it.</h3>
                  <p>
                    Thanks for your interest in {product.name}. Someone from our team will be in touch soon.
                  </p>
                  <a className="yera-product-contact-back" href="#home">
                    Back to home <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </div>
              ) : (
                <form className="yera-product-contact-form" onSubmit={submit}>
                  <header className="yera-product-contact-form-head">
                    <span className="yera-product-contact-form-step">01</span>
                    <div>
                      <h3>Tell us about you</h3>
                      <p>We will follow up on {product.name.toLowerCase()} next steps.</p>
                    </div>
                  </header>
                  <label className="yera-product-contact-field">
                    Your name
                    <input required name="name" autoComplete="name" placeholder="e.g. Amina Wanjiku" />
                  </label>
                  <label className="yera-product-contact-field">
                    Work email
                    <input required type="email" name="email" autoComplete="email" placeholder="you@company.com" />
                  </label>
                  <label className="yera-product-contact-field">
                    Company name
                    <input required name="company" autoComplete="organization" placeholder="Your business name" />
                  </label>
                  <label className="yera-product-contact-field">
                    Anything else? <span className="yera-product-contact-optional">Optional</span>
                    <textarea name="message" placeholder="Tell us what you are building…" rows={3} />
                  </label>
                  <button type="submit" className="yera-btn yera-btn-primary yera-product-contact-submit">
                    Send enquiry <ArrowRight size={16} aria-hidden="true" />
                  </button>
                  <p className="yera-product-contact-note">
                    By submitting, you agree to our{' '}
                    <a href="#policy">privacy policy</a>.
                  </p>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
