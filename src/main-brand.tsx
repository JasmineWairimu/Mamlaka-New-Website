import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { HeroDribbble } from './components/HeroDribbble.tsx';
import { MAMLAKA_LOGO_ALT, MAMLAKA_LOGO_SRC } from './brandAssets';
import './index.css';
import './brand.css';

/** Keeps header/footer logo in sync when App.tsx cannot be edited. */
function LogoSync() {
  useEffect(() => {
    const apply = () => {
      document.querySelectorAll('.brand-mark img').forEach((node) => {
        if (!(node instanceof HTMLImageElement)) return;
        if (node.src.endsWith('mamlaka-logo.png')) return;
        node.src = MAMLAKA_LOGO_SRC;
        node.alt = MAMLAKA_LOGO_ALT;
      });
    };
    apply();
    const observer = new MutationObserver(apply);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);
  return null;
}

function HeroSwap() {
  const [route, setRoute] = useState(() => window.location.hash);

  useEffect(() => {
    const onHash = () => setRoute(window.location.hash);
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    let root: ReturnType<typeof createRoot> | null = null;
    let mount: HTMLDivElement | null = null;

    const swap = () => {
      const legacy = document.querySelector('.hero-section:not([data-replaced])');
      if (!legacy) return;

      mount = document.createElement('div');
      mount.dataset.replaced = 'true';
      legacy.replaceWith(mount);
      root = createRoot(mount);
      root.render(<HeroDribbble />);
    };

    swap();
    const t1 = window.setTimeout(swap, 0);
    const t2 = window.setTimeout(swap, 150);
    const interval = window.setInterval(swap, 400);
    window.setTimeout(() => window.clearInterval(interval), 3000);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearInterval(interval);
      root?.unmount();
      mount?.remove();
    };
  }, [route]);

  return null;
}

function Root() {
  return (
    <StrictMode>
      <App />
      <LogoSync />
      <HeroSwap />
    </StrictMode>
  );
}

createRoot(document.getElementById('root')!).render(<Root />);
