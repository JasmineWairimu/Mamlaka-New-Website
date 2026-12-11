import { Fragment, useCallback, useRef } from 'react';
import { ArrowRight, BarChart3, Globe2, ShieldCheck, Zap } from 'lucide-react';
import type { ProductKey } from '../productTypes';
import { HeroPaymentScene } from './HeroPaymentScene';

type Props = {
  onProduct: (key: ProductKey) => void;
  onStart: () => void;
};

const valueCards = [
  {
    icon: Zap,
    title: 'Real-time settlement',
    text: 'Confirm payments instantly across mobile money, cards, and bank rails,  with clear status for every transaction.',
  },
  {
    icon: Globe2,
    title: 'Multi-country coverage',
    text: 'One hub for East and West Africa with local methods your customers already trust.',
  },
  {
    icon: BarChart3,
    title: 'Built for aggregators',
    text: 'Onboard merchants, route collections, and reconcile from a single operational view.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure by design',
    text: 'PCI-aware flows, encryption, and controls that scale with your partner network.',
  },
];

const platformRows = [
  {
    key: 'in' as const,
    tag: 'Money in',
    title: 'Collect payments across every channel',
    body: 'Accept mobile money, cards, and bank payments through one hub integration. Launch QR, payment links, and hosted checkout for your merchants, with real-time confirmations and reconciliation in one dashboard.',
    image: '/images/hero-payment.jpg',
    imageAlt: 'Merchant accepting a digital payment at checkout',
    mediaFirst: true,
    cta: 'Explore collections',
    product: 'mobile-money' as ProductKey,
    showPartners: true,
  },
  {
    key: 'out' as const,
    tag: 'Money out',
    title: 'Disburse funds with speed and visibility',
    body: 'Send single or bulk payouts to mobile money, bank accounts, and virtual cards across markets. Route disbursements across hub and spoke partner rails with clear status and reporting built for aggregator operations.',
    image: '/images/hero-handshake.jpg',
    imageAlt: 'Partners completing a trusted business agreement',
    mediaFirst: false,
    cta: 'Explore payouts',
    product: 'virtual-cards' as ProductKey,
    showPartners: false,
  },
];

const marketLeaders = ['Safaricom', 'KCB', 'Visa', 'Mastercard', 'Equitel', 'Kopo Kopo'];

export function MamlakaYeraLanding({ onProduct }: Props) {
  const heroRef = useRef<HTMLDivElement>(null);

  const onHeroMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--hero-px', String(x));
    el.style.setProperty('--hero-py', String(y));
  }, []);

  const onHeroLeave = useCallback(() => {
    heroRef.current?.style.setProperty('--hero-px', '0');
    heroRef.current?.style.setProperty('--hero-py', '0');
  }, []);

  return (
    <div className="yera-landing">
      <div
        className="cellulant-hero-wrap"
        id="home-top"
        ref={heroRef}
        onMouseMove={onHeroMove}
        onMouseLeave={onHeroLeave}
      >
        <div className="cellulant-hero-overlay" aria-hidden="true" />

        <section className="cellulant-hero">
          <div className="container cellulant-hero-grid">
            <div className="cellulant-hero-copy">
              <h1>Connecting the world to Africa with seamless digital payments.</h1>
              <p className="cellulant-hero-lede">Accelerate your business with trusted payment innovation.</p>
              <a className="cellulant-ghost-cta" href="#how-it-works">
                Discover our solutions <ArrowRight size={17} />
              </a>
            </div>
            <HeroPaymentScene />
          </div>

          <div className="cellulant-hero-trust" aria-label="Trusted partners">
            <div className="container">
              <p className="cellulant-trust-label">Trusted by market leaders</p>
            </div>
            <div className="cellulant-trust-marquee" aria-hidden="true">
              <div className="cellulant-trust-marquee-track">
                {[...marketLeaders, ...marketLeaders].map((name, index) => (
                  <span key={`${name}-${index}`}>{name}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="cellulant-hero-exit" aria-hidden="true" />
      </div>

      <section className="yera-benefits-band" id="about" aria-labelledby="yera-benefits-heading">
        <div className="yera-benefits-glow" aria-hidden="true" />
        <div className="container yera-benefits-inner">
          <header className="yera-benefits-head">
            <h2 id="yera-benefits-heading">Scale collections and payouts without rebuilding your stack</h2>
            <p className="yera-benefits-sub">
              One hub integration for collections, payouts, and reconciliation,  built for aggregators expanding
              across African markets.
            </p>
          </header>

          <div className="yera-glass-cards">
            {valueCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <Fragment key={card.title}>
                  <article className="yera-glass-card">
                    <span className="yera-glass-card-index" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="yera-glass-card-icon" aria-hidden="true">
                      <Icon size={22} strokeWidth={2.25} />
                    </span>
                    <h3>{card.title}</h3>
                    <p>{card.text}</p>
                  </article>
                  {index < valueCards.length - 1 && (
                    <span className="yera-glass-card-arrow" aria-hidden="true">
                      <ArrowRight size={18} />
                    </span>
                  )}
                </Fragment>
              );
            })}
          </div>
        </div>
      </section>

      <section className="yera-platform-section yera-flow-section" id="how-it-works">
        <div className="container yera-platform-inner">
          <div className="yera-platform-zigzag">
            {platformRows.map((row) => (
              <article
                key={row.key}
                className={`yera-platform-row ${row.mediaFirst ? 'yera-platform-row--media-first' : 'yera-platform-row--copy-first'}`}
              >
                <figure className="yera-platform-row-media">
                  <img src={row.image} alt={row.imageAlt} loading="lazy" decoding="async" />
                </figure>
                <div className="yera-platform-row-copy">
                  <h3 className="yera-platform-row-title">{row.title}</h3>
                  <p className="yera-platform-row-body">{row.body}</p>
                  {row.showPartners && (
                    <div className="yera-platform-row-partners" aria-label="Connected to market leaders">
                      {marketLeaders.slice(0, 5).map((name) => (
                        <span key={name}>{name}</span>
                      ))}
                    </div>
                  )}
                  <button
                    type="button"
                    className="yera-btn yera-btn-primary yera-platform-row-cta"
                    onClick={() => onProduct(row.product)}
                  >
                    {row.cta}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="yera-dashboard-section">
        <div className="container">
          <h2 className="yera-section-title center">
            Every payment, every status,  <span className="yera-gradient-text">one place</span>
          </h2>
          <p className="yera-section-lede center">
            Monitor collections, payouts, and merchant activity from a dashboard built for aggregator operations.
          </p>
          <figure className="yera-dashboard-shot">
            <img
              className="yera-dashboard-img"
              src="/images/mamlaka-dashboard.jpg"
              srcSet="/images/mamlaka-dashboard.jpg 1x"
              alt="Mamlaka Hub dashboard,  All Payments search filters, transactions, and aggregator operations"
              width={1536}
              height={1024}
              decoding="async"
              loading="lazy"
            />
            <figcaption className="yera-dashboard-caption">
              All Payments,  search, filter, and reconcile collections and payouts in one aggregator view.
            </figcaption>
          </figure>
        </div>
      </section>

    </div>
  );
}
