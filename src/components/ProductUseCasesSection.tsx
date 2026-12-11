import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { ProductKey } from '../productTypes';
import { productUseCasesByKey } from '../productUseCases';
import { Reveal } from './Reveal';

type Props = {
  productKey: ProductKey;
  productName: string;
  heroImage: string;
  sceneImage: string;
};

export function ProductUseCasesSection({ productKey, productName, heroImage, sceneImage }: Props) {
  const useCases = productUseCasesByKey[productKey];
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const slideImages = useCases.map((_, i) => (i % 2 === 0 ? heroImage : sceneImage));

  const scrollToSlide = useCallback(
    (index: number) => {
      const track = carouselRef.current;
      if (!track) return;
      const clamped = Math.max(0, Math.min(index, useCases.length - 1));
      const slide = track.children[clamped] as HTMLElement | undefined;
      slide?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
      setActiveSlide(clamped);
    },
    [useCases.length],
  );

  const scrollBySlide = useCallback(
    (delta: number) => {
      scrollToSlide(activeSlide + delta);
    },
    [activeSlide, scrollToSlide],
  );

  const onCarouselScroll = useCallback(() => {
    const track = carouselRef.current;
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
    setActiveSlide(nearest);
  }, []);

  useEffect(() => {
    setActiveSlide(0);
    carouselRef.current?.scrollTo({ left: 0 });
  }, [productKey]);

  return (
    <section
      className="yera-product-usecases-section yera-flow-section yera-flow-tone-white"
      id="yera-product-usecases"
      aria-labelledby="yera-product-usecases-title"
    >
      <div className="yera-product-usecases-split">
        <aside className="yera-product-usecases-intro">
          <Reveal>
            <h2 id="yera-product-usecases-title" className="yera-product-usecases-intro-title">
              Real workflows for{' '}
              <span className="yera-product-usecases-intro-accent">{productName.toLowerCase()}</span>
            </h2>
            <p className="yera-product-usecases-intro-body">
              From day-to-day operations to growth experiments, here is how teams put {productName.toLowerCase()} to
              work with Mamlaka Hub &amp; Spoke.
            </p>
            <nav className="yera-product-usecases-pills" aria-label="Jump to a use case">
              {useCases.map((useCase, index) => (
                <button
                  key={useCase.title}
                  type="button"
                  className={`yera-product-usecases-pill ${activeSlide === index ? 'yera-product-usecases-pill--active' : ''}`}
                  onClick={() => scrollToSlide(index)}
                >
                  {useCase.title}
                </button>
              ))}
            </nav>
          </Reveal>
        </aside>

        <div className="yera-product-usecases-carousel-pane">
          <div className="yera-product-usecases-carousel-shell">
            <div
              className="yera-product-usecases-carousel"
              ref={carouselRef}
              onScroll={onCarouselScroll}
              aria-label={`${productName} use case previews`}
            >
              {useCases.map((useCase, index) => (
                <article key={useCase.title} className="yera-product-usecases-carousel-slide">
                  <img src={slideImages[index]} alt="" loading="lazy" decoding="async" />
                  <div className="yera-product-usecases-carousel-overlay">
                    <h3 className="yera-product-usecases-carousel-title">{useCase.title}</h3>
                    <p className="yera-product-usecases-carousel-blurb">{useCase.summary}</p>
                    <ul className="yera-product-usecases-carousel-list">
                      {useCase.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>

            <button
              type="button"
              className="yera-product-usecases-carousel-arrow yera-product-usecases-carousel-arrow--prev"
              aria-label="Previous use case"
              disabled={activeSlide <= 0}
              onClick={() => scrollBySlide(-1)}
            >
              <ChevronLeft size={22} strokeWidth={2.25} />
            </button>
            <button
              type="button"
              className="yera-product-usecases-carousel-arrow yera-product-usecases-carousel-arrow--next"
              aria-label="Next use case"
              disabled={activeSlide >= useCases.length - 1}
              onClick={() => scrollBySlide(1)}
            >
              <ChevronRight size={22} strokeWidth={2.25} />
            </button>
          </div>

          <div className="yera-product-usecases-carousel-dots" aria-hidden="true">
            {useCases.map((useCase, index) => (
              <button
                key={useCase.title}
                type="button"
                className={activeSlide === index ? 'is-active' : undefined}
                tabIndex={-1}
                onClick={() => scrollToSlide(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
