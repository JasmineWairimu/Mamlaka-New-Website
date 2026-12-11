import { ArrowRight } from 'lucide-react';
import type { YeraProduct } from './YeraProductPage';
import { ProductHeroBento } from './ProductHeroBento';

type Props = {
  product: YeraProduct;
  onStart: () => void;
  onTalkToSales: () => void;
};

function demoSlug(key: string) {
  return key.replace(/-/g, '.');
}

export function ProductHeroDark({ product, onStart, onTalkToSales }: Props) {
  const stat = product.stats[0];

  return (
    <div className="yera-product-hero-dark">
      <div className="yera-product-hero-dark-copy">
        <h1 className="yera-product-hero-dark-title">
          {product.name} for teams that need{' '}
          <span className="yera-product-hero-dark-accent">speed and control.</span>
        </h1>
        <p className="yera-product-hero-dark-lede">
          {product.description} {product.detail}
        </p>
        <div className="yera-product-hero-dark-actions">
          <button type="button" className="yera-btn yera-btn-primary yera-product-hero-dark-btn-primary" onClick={onStart}>
            Start onboarding <ArrowRight size={16} />
          </button>
          <button type="button" className="yera-product-hero-dark-btn-secondary" onClick={onTalkToSales}>
            Talk to sales
          </button>
        </div>
        <ul className="yera-product-hero-dark-features">
          {product.highlights.map((item) => (
            <li key={item}>
              <span className="yera-product-hero-dark-feature-dot" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="yera-product-hero-dark-demo">
        <div className="yera-product-browser">
          <div className="yera-product-browser-chrome">
            <div className="yera-product-browser-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="yera-product-browser-url">hub.mamlaka.com/{demoSlug(product.key)}</div>
          </div>
          <div className="yera-product-browser-viewport">
            <ProductHeroBento productKey={product.key} productName={product.name} poster={product.image} embedded />
          </div>
          <div className="yera-product-browser-float">
            <div className="yera-product-browser-float-copy">
              <p>{product.name} · interactive preview</p>
            </div>
            <div className="yera-product-browser-float-stat" aria-hidden={!stat}>
              <strong>{stat?.value ?? '24h'}</strong>
              <span>{stat?.label ?? 'Go live'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
