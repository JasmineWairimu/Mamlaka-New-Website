import { ReactNode, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import type { ProductKey } from '../productTypes';
import { ProductHeroDark } from './ProductHeroDark';
import { ProductUseCasesSection } from './ProductUseCasesSection';
import { YeraPageFlow } from './YeraPageFlow';
import { Reveal } from './Reveal';

type IconComponent = React.ComponentType<{ size?: number; strokeWidth?: number }>;

export type YeraProduct = {
  key: ProductKey;
  name: string;
  eyebrow: string;
  description: string;
  detail: string;
  icon: IconComponent;
  highlights: string[];
  image: string;
  sceneImage: string;
  howItWorks: { title: string; description: string }[];
  benefits: { icon: IconComponent; title: string; description: string }[];
  audienceBenefits: { audience: string; icon: IconComponent; benefits: string[] }[];
  stats: { value: string; label: string }[];
  useCases: string[];
};

type Props = {
  product: YeraProduct;
  onStart: () => void;
  contactSection: ReactNode;
};

export function YeraProductPage({ product, onStart, contactSection }: Props) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product.key]);

  const scrollToContact = () => {
    document.getElementById('product-contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <YeraPageFlow className="yera-product-page">
      <section className="yera-product-hero yera-product-hero--dark">
        <div className="container">
          <ProductHeroDark product={product} onStart={onStart} onTalkToSales={scrollToContact} />
        </div>
      </section>

      <ProductUseCasesSection
        productKey={product.key}
        productName={product.name}
        heroImage={product.image}
        sceneImage={product.sceneImage}
      />

      <section
        className="yera-product-steps-section yera-flow-section yera-flow-tone-cream"
        id="yera-product-how-it-works"
      >
        <div className="container">
          <Reveal>
            <header className="yera-product-section-head">
              <h2>
                {product.name} in <span className="yera-gradient-text">three steps</span>
              </h2>
            </header>
          </Reveal>
          <div className="yera-product-steps-journey">
            {product.howItWorks.map((step, i) => (
              <Reveal key={step.title} delay={i * 100}>
                <article className={`yera-product-step-card yera-product-step-card--${i + 1}`}>
                  <div className="yera-product-step-node">
                    <span>{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <div className="yera-product-step-card-inner">
                    <span className="yera-product-step-watermark" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        className="yera-product-why-section yera-flow-section yera-flow-tone-white"
        id="flow-why"
        aria-labelledby="yera-product-why-heading"
      >
        <div className="container">
          <Reveal>
            <div className="yera-product-why-split">
              <div className="yera-product-why-lead">
                <h2 id="yera-product-why-heading">
                  {product.name} at scale.{' '}
                  <span className="yera-gradient-text">One hub.</span>
                </h2>
                <p className="yera-product-why-lead-copy">{product.detail}</p>
                <button type="button" className="yera-btn yera-btn-primary yera-product-why-lead-cta" onClick={scrollToContact}>
                  Talk to sales <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
              <ul className="yera-product-why-features">
                {product.benefits.map((benefit, i) => (
                  <li key={benefit.title} className="yera-product-why-feature">
                    <span className="yera-product-why-feature-index" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="yera-product-why-feature-body">
                      <h3>{benefit.title}</h3>
                      <p>{benefit.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="yera-product-stats yera-flow-section" id="flow-stats">
        <div className="container yera-product-stats-grid">
          {product.stats.map((stat) => (
            <div key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="yera-product-contact-wrap yera-flow-section">{contactSection}</div>
    </YeraPageFlow>
  );
}
