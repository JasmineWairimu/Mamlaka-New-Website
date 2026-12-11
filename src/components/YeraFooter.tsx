import { ShieldCheck } from 'lucide-react';
import { MAMLAKA_LOGO_SRC } from '../brandAssets.ts';

const complianceBadges = [
  { code: 'ISO 9001', label: 'Quality management' },
  { code: 'ISO 27001', label: 'Information security' },
  { code: 'PCI DSS', label: 'Payment security' },
  { code: 'ISO 27701', label: 'Privacy management' },
];

type Props = {
  onAbout: () => void;
};

export function YeraFooter({ onAbout }: Props) {
  return (
    <footer className="site-footer yera-footer">
      <div className="yera-footer-dark">
        <div className="yera-footer-glow" aria-hidden="true" />

        <div className="container yera-footer-grid">
        <div className="yera-footer-brand">
          <a className="brand brand-logo-only yera-footer-logo" href="#home" aria-label="Mamlaka home">
            <span className="brand-mark">
              <img src={MAMLAKA_LOGO_SRC} alt="" width={52} height={52} decoding="async" />
            </span>
          </a>
          <p className="yera-footer-wordmark">
            mamlaka <span className="yera-footer-wordmark-tag">hub &amp; spoke</span>
          </p>
          <p className="yera-footer-lede">Payments that move business forward.</p>
          <p className="yera-footer-region">Built for the pace of Kenya · East Africa</p>
        </div>

        <nav className="yera-footer-nav" aria-label="Explore">
          <span className="yera-footer-nav-label">Explore</span>
          <a href="#products">Products</a>
          <a href="#blog">Blog</a>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              onAbout();
            }}
          >
            About us
          </a>
          <a href="#faq">FAQs</a>
          <a href="#policy">Policies</a>
        </nav>

        <nav className="yera-footer-nav" aria-label="Get started">
          <span className="yera-footer-nav-label">Get started</span>
          <a href="#onboarding">Start onboarding</a>
          <a href="#onboarding">Contact us</a>
        </nav>

        <div className="yera-footer-trust">
          <span className="yera-footer-nav-label">Compliance certified</span>
          <ul className="yera-footer-badges">
            {complianceBadges.map((badge) => (
              <li key={badge.code}>
                <span className="yera-footer-badge">
                  <ShieldCheck size={14} aria-hidden="true" />
                  <strong>{badge.code}</strong>
                </span>
                <span className="yera-footer-badge-label">{badge.label}</span>
              </li>
            ))}
          </ul>
        </div>
        </div>

        <div className="container yera-footer-bottom">
          <span>© 2024 Mamlaka Hub &amp; Spoke. All rights reserved.</span>
          <div className="yera-footer-bottom-links">
            <a href="#policy">Privacy &amp; policies</a>
            <span aria-hidden="true">·</span>
            <span>Kenya · East Africa</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
