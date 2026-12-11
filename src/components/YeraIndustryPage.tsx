import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { type CSSProperties, useCallback, useEffect, useRef, useState } from 'react';
import type { IndustryPageData } from '../data/industryPageModel';
import type { ProductKey } from '../productTypes';
import { YeraPageFlow } from './YeraPageFlow';
import { Reveal } from './Reveal';

type ProductCard = {
  key: ProductKey;
  name: string;
  eyebrow: string;
  description: string;
};

type Props = {
  industry: IndustryPageData;
  products: ProductCard[];
  onProduct: (key: ProductKey) => void;
  onStart: () => void;
};

export function YeraIndustryPage({ industry, products, onProduct, onStart }: Props) {
  const [activeProductIndex, setActiveProductIndex] = useState(0);
  const [activeUseCaseSlide, setActiveUseCaseSlide] = useState(0);
  const useCasesTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [industry.key]);

  useEffect(() => {
    setActiveProductIndex(0);
    setActiveUseCaseSlide(0);
    useCasesTrackRef.current?.scrollTo({ left: 0 });
  }, [industry.key]);

  const goUseCaseSlide = useCallback(
    (index: number) => {
      const track = useCasesTrackRef.current;
      if (!track) return;
      const clamped = Math.max(0, Math.min(index, industry.scenarios.length - 1));
      const slide = track.children[clamped] as HTMLElement | undefined;
      slide?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
      setActiveUseCaseSlide(clamped);
    },
    [industry.scenarios.length],
  );

  const goUseCaseBy = useCallback(
    (delta: number) => {
      goUseCaseSlide(activeUseCaseSlide + delta);
    },
    [activeUseCaseSlide, goUseCaseSlide],
  );

  const onUseCasesTrackScroll = useCallback(() => {
    const track = useCasesTrackRef.current;
    if (!track || track.children.length === 0) return;
    const trackRect = track.getBoundingClientRect();
    let nearest = 0;
    let nearestDist = Infinity;
    Array.from(track.children).forEach((child, index) => {
      const rect = (child as HTMLElement).getBoundingClientRect();
      const dist = Math.abs(rect.left - trackRect.left);
      if (dist < nearestDist) {
        nearestDist = dist;
        nearest = index;
      }
    });
    setActiveUseCaseSlide(nearest);
  }, []);

  const productName = (key: ProductKey) => products.find((p) => p.key === key)?.name ?? key;

  const scenarioImage = (scenario: (typeof industry.scenarios)[number], index: number) =>
    scenario.image ??
    industry.visuals.productGallery[index % industry.visuals.productGallery.length] ??
    industry.image;

  const activeFit =
    industry.productFits[activeProductIndex] ?? industry.productFits[0];
  const safeActiveIndex = industry.productFits.indexOf(activeFit);

  return (
    <YeraPageFlow className="yera-industry-page">
      <section className="yera-industry-hero">
        <div
          className="yera-industry-hero-bg"
          style={{ backgroundImage: `url(${industry.image})` }}
          aria-hidden="true"
        />
        <div className="yera-industry-hero-overlay" aria-hidden="true" />
        <div className="container yera-industry-hero-layout">
          <Reveal>
            <div className="yera-industry-hero-copy">
              <h1>
                {industry.heroTitle}
                <br />
                <span className="yera-industry-hero-accent">{industry.heroTitleAccent}</span>
              </h1>
              <p className="yera-industry-hero-lede">{industry.heroLede}</p>
              <div className="yera-industry-hero-actions">
                <button type="button" className="yera-btn yera-btn-primary" onClick={onStart}>
                  Start onboarding <ArrowRight size={16} aria-hidden="true" />
                </button>
                <a className="yera-industry-back" href="#home">
                  All industries
                </a>
              </div>
            </div>
          </Reveal>
          <Reveal delay={60}>
            <ul className="yera-industry-hero-stats" aria-label="Highlights">
              {industry.heroStats.map((stat) => (
                <li key={stat.value}>
                  <strong>{stat.value}</strong>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="yera-industry-audience yera-flow-section yera-flow-tone-cream" id="flow-audience">
        <div className="container yera-industry-audience-grid">
          <Reveal>
            <header className="yera-industry-section-head">
              <h2>{industry.audienceHeadline}</h2>
              <p className="yera-industry-section-lede">{industry.audienceBody}</p>
            </header>
          </Reveal>
          <div className="yera-industry-persona-grid">
            {industry.personas.map((persona, i) => (
              <Reveal key={persona.role} delay={i * 50}>
                <article className="yera-industry-persona-card">
                  <h3>{persona.role}</h3>
                  <p>{persona.goal}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="yera-industry-challenges yera-flow-section yera-flow-tone-white" id="flow-challenges">
        <div className="container yera-industry-pain-wrap">
          <Reveal>
            <header className="yera-industry-pain-head">
              <h2>
                What slows {industry.name.toLowerCase()} teams <em>today.</em>
              </h2>
            </header>
          </Reveal>
          <Reveal delay={40}>
            <div className="yera-industry-pain-panel" role="list">
              <div className="yera-industry-pain-panel-cols" aria-hidden="true">
                <span>The problem</span>
                <span />
                <span>How Mamlaka helps</span>
              </div>
              {industry.challenges.map((item, i) => (
                <div key={item.title} className="yera-industry-pain-item" role="listitem">
                  <div className="yera-industry-pain-problem">
                    <span className="yera-industry-pain-num">{String(i + 1).padStart(2, '0')}</span>
                    <div className="yera-industry-pain-problem-copy">
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                      {item.impact ? <p className="yera-industry-pain-impact">{item.impact}</p> : null}
                    </div>
                  </div>
                  <div className="yera-industry-pain-bridge" aria-hidden="true">
                    →
                  </div>
                  <div className="yera-industry-pain-answer">
                    <h3>{item.solution.title}</h3>
                    <p>{item.solution.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section
        className="yera-industry-workflow yera-flow-section yera-flow-tone-cream"
        id="yera-industry-workflow"
      >
        <div className="container yera-industry-flow-wrap">
          <Reveal>
            <header className="yera-industry-flow-head">
              <h2>{industry.workflowTitle}</h2>
              <p className="yera-industry-section-lede">{industry.workflowLede}</p>
            </header>
          </Reveal>
          <Reveal delay={40}>
            <div
              className="yera-industry-flow-chart"
              role="list"
              style={{ '--flow-steps': industry.workflowSteps.length } as CSSProperties}
            >
              <div className="yera-industry-flow-rail" aria-hidden="true">
                {industry.workflowSteps.map((step, i) => (
                  <div key={`rail-${step.title}`} className="yera-industry-flow-rail-segment">
                    <span className="yera-industry-flow-node">{String(i + 1).padStart(2, '0')}</span>
                    {i < industry.workflowSteps.length - 1 ? (
                      <span className="yera-industry-flow-connector" />
                    ) : null}
                  </div>
                ))}
              </div>
              <ol className="yera-industry-flow-columns">
                {industry.workflowSteps.map((step, i) => (
                  <li key={step.title} className="yera-industry-flow-col" role="listitem">
                    <span className="yera-industry-flow-col-num">{String(i + 1).padStart(2, '0')}</span>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="yera-industry-products yera-flow-section yera-flow-tone-white" id="flow-products">
        <div className="container yera-industry-product-wrap">
          <Reveal>
            <header className="yera-industry-product-head">
              <h2>{industry.productSectionTitle}</h2>
              <p className="yera-industry-section-lede">{industry.productSectionLede}</p>
            </header>
          </Reveal>
          <Reveal delay={40}>
            <div className="yera-industry-product-split">
              <label className="yera-industry-product-select-wrap">
                <span className="yera-industry-product-select-label">Hub product</span>
                <select
                  className="yera-industry-product-select"
                  value={safeActiveIndex}
                  aria-label={`Choose a hub product for ${industry.name}`}
                  onChange={(e) => setActiveProductIndex(Number(e.target.value))}
                >
                  {industry.productFits.map((fit, i) => (
                    <option key={fit.productKey} value={i}>
                      {String(i + 1).padStart(2, '0')} · {productName(fit.productKey)}
                    </option>
                  ))}
                </select>
              </label>
              <nav className="yera-industry-product-rail" aria-label={`Hub products for ${industry.name}`}>
                {industry.productFits.map((fit, i) => (
                  <button
                    key={fit.productKey}
                    type="button"
                    className={`yera-industry-product-rail-item${safeActiveIndex === i ? ' is-active' : ''}`}
                    aria-selected={safeActiveIndex === i}
                    onClick={() => setActiveProductIndex(i)}
                  >
                    <span className="yera-industry-product-rail-index">{String(i + 1).padStart(2, '0')}</span>
                    <span className="yera-industry-product-rail-label">{productName(fit.productKey)}</span>
                  </button>
                ))}
              </nav>
              <div
                className="yera-industry-product-panel"
                role="tabpanel"
                aria-labelledby={`industry-product-${activeFit.productKey}`}
              >
                <h3 className="yera-industry-product-panel-title" id={`industry-product-${activeFit.productKey}`}>
                  {productName(activeFit.productKey)}
                </h3>
                <p className="yera-industry-product-panel-summary">{activeFit.summary}</p>
                <ul className="yera-industry-product-panel-points">
                  {activeFit.bullets.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="yera-industry-product-panel-cta"
                  onClick={() => onProduct(activeFit.productKey)}
                >
                  Open {productName(activeFit.productKey)} <ArrowUpRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        className="yera-industry-scenarios yera-industry-usecases yera-flow-section yera-flow-tone-cream"
        id="flow-use-cases"
        aria-labelledby={`industry-usecases-${industry.key}`}
      >
        <div className="container yera-industry-usecases-wrap">
          <Reveal>
            <header className="yera-industry-usecases-head yera-industry-section-head yera-industry-section-head--center">
              <h2 id={`industry-usecases-${industry.key}`}>
                Typical ways {industry.name.toLowerCase()} teams use the hub.
              </h2>
            </header>
          </Reveal>
          <Reveal delay={40}>
            <div className="yera-industry-usecases-shell">
              <div
                className="yera-industry-usecases-track"
                ref={useCasesTrackRef}
                onScroll={onUseCasesTrackScroll}
                aria-label={`Use cases for ${industry.name}`}
              >
                {industry.scenarios.map((scenario, i) => (
                  <article
                    key={scenario.title}
                    className="yera-industry-usecases-panel"
                    aria-roledescription="slide"
                    aria-label={`${i + 1} of ${industry.scenarios.length}: ${scenario.title}`}
                  >
                    <div className="yera-industry-usecases-visual">
                      <img
                        src={scenarioImage(scenario, i)}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                          const img = e.currentTarget;
                          const fallback =
                            industry.visuals.productGallery[i % industry.visuals.productGallery.length] ??
                            industry.image;
                          if (img.src !== fallback) img.src = fallback;
                        }}
                      />
                      <div className="yera-industry-usecases-visual-overlay" aria-hidden="true" />
                    </div>
                    <div className="yera-industry-usecases-content">
                      <h3 className="yera-industry-usecases-copy-title">{scenario.title}</h3>
                      <p className="yera-industry-usecases-copy-lead">What this means</p>
                      <p className="yera-industry-usecases-copy-body">{scenario.body}</p>
                    </div>
                  </article>
                ))}
              </div>
              <button
                type="button"
                className="yera-industry-usecases-arrow yera-industry-usecases-arrow--prev"
                aria-label="Previous use case"
                disabled={activeUseCaseSlide <= 0}
                onClick={() => goUseCaseBy(-1)}
              >
                <ChevronLeft size={20} strokeWidth={2.25} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="yera-industry-usecases-arrow yera-industry-usecases-arrow--next"
                aria-label="Next use case"
                disabled={activeUseCaseSlide >= industry.scenarios.length - 1}
                onClick={() => goUseCaseBy(1)}
              >
                <ChevronRight size={20} strokeWidth={2.25} aria-hidden="true" />
              </button>
            </div>
            <div className="yera-industry-usecases-footer">
              <div
                className="yera-industry-usecases-progress"
                role="progressbar"
                aria-valuemin={1}
                aria-valuemax={industry.scenarios.length}
                aria-valuenow={activeUseCaseSlide + 1}
                aria-label="Use case progress"
              >
                <span
                  style={{
                    width: `${((activeUseCaseSlide + 1) / industry.scenarios.length) * 100}%`,
                  }}
                />
              </div>
              <div className="yera-industry-usecases-dots" role="tablist" aria-label="Use case slides">
                {industry.scenarios.map((scenario, i) => (
                  <button
                    key={scenario.title}
                    type="button"
                    role="tab"
                    className={activeUseCaseSlide === i ? 'is-active' : undefined}
                    aria-selected={activeUseCaseSlide === i}
                    aria-label={scenario.title}
                    onClick={() => goUseCaseSlide(i)}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="yera-industry-faq yera-flow-section yera-flow-tone-white" id="flow-faq">
        <div className="container yera-industry-faq-grid">
          <Reveal>
            <header className="yera-industry-section-head">
              <h2>
                Common questions from {industry.name.toLowerCase()} teams.
              </h2>
            </header>
          </Reveal>
          <div className="yera-industry-faq-list">
            {industry.faqs.map((faq, i) => (
              <Reveal key={faq.question} delay={i * 40}>
                <details className="yera-industry-faq-item">
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </YeraPageFlow>
  );
}
