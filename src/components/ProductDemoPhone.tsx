import { useCallback, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import type { ProductKey } from '../productTypes';
import { productDemoVideos } from '../productDemoVideos';

type Props = {
  productKey: ProductKey;
  poster: string;
  /** Light iPhone-style frame for bento hero */
  bezelVariant?: 'dark' | 'light';
};

export function ProductDemoPhone({ productKey, poster, bezelVariant = 'dark' }: Props) {
  const demo = productDemoVideos[productKey];
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);
  const togglePlay = useCallback(() => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
      setPlaying(true);
    } else {
      el.pause();
      setPlaying(false);
    }
  }, []);

  const toggleMute = useCallback(() => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
  }, []);

  return (
    <div className={`yera-product-phone-wrap${bezelVariant === 'light' ? ' yera-product-phone-wrap--light' : ''}`}>
      <div className="yera-product-phone-glow" aria-hidden="true" />
      <div className="yera-product-phone">
        <div className={`yera-product-phone-bezel${bezelVariant === 'light' ? ' yera-product-phone-bezel--light' : ''}`}>
          <div className="yera-product-phone-notch" aria-hidden="true" />
          <video
            ref={videoRef}
            className="yera-product-phone-video"
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          >
            <source src={demo.localSrc} type="video/mp4" />
            <source src={demo.remoteSrc} type="video/mp4" />
          </video>
          <div className="yera-product-phone-toolbar">
            <p className="yera-product-phone-caption">{demo.label}</p>
            <div className="yera-product-phone-controls">
              <button
                type="button"
                className="yera-product-phone-btn"
                onClick={togglePlay}
                aria-label={playing ? 'Pause demo' : 'Play demo'}
              >
                {playing ? <Pause size={15} /> : <Play size={15} />}
              </button>
              <button
                type="button"
                className="yera-product-phone-btn"
                onClick={toggleMute}
                aria-label={muted ? 'Unmute demo' : 'Mute demo'}
              >
                {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
