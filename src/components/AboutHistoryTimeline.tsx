import { type CSSProperties, useCallback, useEffect, useState } from 'react';

export type HistoryMilestone = {
  year: string;
  title: string;
  body: string;
};

type Props = {
  milestones: HistoryMilestone[];
  stepMs?: number;
};

export function AboutHistoryTimeline({ milestones, stepMs = 3200 }: Props) {
  const count = milestones.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [contentKey, setContentKey] = useState(0);

  const goTo = useCallback((index: number) => {
    setActiveIndex((index + count) % count);
    setContentKey((k) => k + 1);
  }, [count]);

  useEffect(() => {
    if (count <= 1) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((i) => (i + 1) % count);
      setContentKey((k) => k + 1);
    }, stepMs);

    return () => window.clearInterval(timer);
  }, [count, stepMs]);

  const active = milestones[activeIndex];

  return (
    <div
      className="yera-about-history-stage is-started"
      style={
        {
          '--milestone-index': activeIndex,
          '--milestone-count': count,
        } as CSSProperties
      }
    >
      <div className="yera-about-history-segment" role="tablist" aria-label="Company milestones by year">
        {milestones.map((item, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={item.year}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`yera-about-history-segment-btn${isActive ? ' is-active' : ''}`}
              onClick={() => goTo(index)}
            >
              {item.year}
            </button>
          );
        })}
      </div>

      <div className="yera-about-history-spotlight" aria-live="polite">
        <span className="yera-about-history-spotlight-watermark" aria-hidden="true">
          {active.year}
        </span>
        <div key={contentKey} className="yera-about-history-spotlight-inner">
          <h3>{active.title}</h3>
          <p>{active.body}</p>
        </div>
        <div className="yera-about-history-spotlight-bar" aria-hidden="true">
          <span className="yera-about-history-spotlight-bar-fill" />
        </div>
      </div>
    </div>
  );
}
