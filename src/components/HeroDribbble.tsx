import { ArrowRight, ChevronDown, CreditCard, Send, Smartphone } from 'lucide-react';
import { MAMLAKA_LOGO_ALT, MAMLAKA_LOGO_SRC } from '../brandAssets';

export function HeroDribbble() {
  return (
    <section className="hero-dribbble" aria-label="Introduction">
      <div className="container hero-dribbble-inner">
        <div className="hero-showcase">
          <div className="hero-showcase-grid">
            <div className="hero-showcase-col hero-showcase-left">
              <div className="eyebrow eyebrow-hero">
                <span className="eyebrow-dot eyebrow-dot-magenta" /> Hub &amp; spoke trade network
              </div>
              <h1>
                Find the <span className="hero-accent">perfect</span>
                <br />
                payment stack
              </h1>
              <p className="hero-showcase-lede">
                Virtual cards, mobile money, QR, and APIs,  one platform for aggregators and bold businesses across
                Africa.
              </p>
              <img className="hero-logo-mark" src={MAMLAKA_LOGO_SRC} alt={MAMLAKA_LOGO_ALT} width={56} height={56} />
            </div>

            <div className="hero-showcase-col hero-phone-col">
              <div className="hero-phone">
                <div className="hero-phone-notch" />
                <div className="hero-phone-screen">
                  <div className="hero-phone-brand">
                    <img src={MAMLAKA_LOGO_SRC} alt="" width={22} height={22} aria-hidden />
                    <p className="hero-phone-label">Mamlaka Wallet</p>
                  </div>
                  <div className="hero-virtual-card">
                    <div className="hero-virtual-card-top">
                      <span>Virtual</span>
                      <CreditCard size={18} />
                    </div>
                    <p className="hero-card-number">•••• •••• •••• 4289</p>
                    <div className="hero-virtual-card-bottom">
                      <span>HUB &amp; SPOKE</span>
                      <strong>VISA</strong>
                    </div>
                  </div>
                  <div className="hero-phone-actions">
                    <button type="button" className="hero-phone-action">
                      <Smartphone size={16} /> Collect
                    </button>
                    <button type="button" className="hero-phone-action">
                      <Send size={16} /> Payout
                    </button>
                  </div>
                  <div className="hero-phone-total">
                    <span>Total volume</span>
                    <strong>KES 1.05M</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="hero-showcase-col hero-showcase-right">
              <span className="hero-scribble" aria-hidden="true" />
              <h2>
                Easy way to <span className="hero-accent">manage your</span>
                <br />
                payments
              </h2>
              <p className="hero-showcase-lede hero-showcase-lede-right">
                Onboard merchants, route collections, and settle faster,  built for the pace of Kenya and beyond.
              </p>
              <a className="hero-pill-cta" href="#onboarding">
                <span>Start onboarding</span>
                <span className="hero-pill-cta-icon">
                  <ArrowRight size={18} />
                </span>
              </a>
            </div>
          </div>

          <div className="hero-showcase-foot">
            <div className="hero-social-proof">
              <div className="hero-avatars" aria-hidden="true">
                <span>M</span>
                <span>A</span>
                <span>K</span>
              </div>
              <p>
                <strong>10k+</strong> transactions powered across East Africa
              </p>
            </div>
            <a
              className="hero-scroll-down"
              href="#home"
              aria-label="Scroll to explore"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('.partner-strip')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <ChevronDown size={20} />
            </a>
            <dl className="hero-stats">
              <div>
                <dt>7</dt>
                <dd>Payment products</dd>
              </div>
              <div>
                <dt>250+</dt>
                <dd>Partner rails</dd>
              </div>
              <div>
                <dt>8+</dt>
                <dd>Countries</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
