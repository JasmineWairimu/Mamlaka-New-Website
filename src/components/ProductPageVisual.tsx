import type { ReactNode } from 'react';
import type { ProductKey } from '../productTypes';

type Props = { productKey: ProductKey };

function ChartShell({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return (
    <div className="yera-product-chart" role="img" aria-label={title}>
      <div className="yera-product-chart-head">
        <span className="yera-product-chart-title">{title}</span>
        <span className="yera-product-chart-sub">{subtitle}</span>
      </div>
      <div className="yera-product-chart-body">{children}</div>
    </div>
  );
}

function VirtualCardsChart() {
  const bars = [
    { label: 'Ads', h: 72 },
    { label: 'Ops', h: 54 },
    { label: 'Travel', h: 41 },
    { label: 'SaaS', h: 63 },
  ];
  return (
    <ChartShell title="Spend by category" subtitle="Last 30 days · virtual cards">
      <div className="yera-chart-bars">
        {bars.map((b) => (
          <div key={b.label} className="yera-chart-bar-col">
            <div className="yera-chart-bar" style={{ height: `${b.h}%` }} />
            <span>{b.label}</span>
          </div>
        ))}
      </div>
    </ChartShell>
  );
}

function QrFlowChart() {
  const steps = ['Scan QR', 'Choose method', 'Paid'];
  return (
    <ChartShell title="Checkout flow" subtitle="Average 3s scan-to-pay">
      <div className="yera-chart-flow">
        {steps.map((label, i) => (
          <div key={label} className="yera-chart-flow-step">
            <span className="yera-chart-flow-num">{i + 1}</span>
            <span>{label}</span>
            {i < steps.length - 1 && <span className="yera-chart-flow-line" aria-hidden="true" />}
          </div>
        ))}
      </div>
    </ChartShell>
  );
}

function CardVolumeChart() {
  return (
    <ChartShell title="Authorization volume" subtitle="Today · card rails">
      <svg className="yera-chart-line" viewBox="0 0 320 140" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="cardLine" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(91,44,131,0.35)" />
            <stop offset="100%" stopColor="rgba(91,44,131,0)" />
          </linearGradient>
        </defs>
        <path
          fill="url(#cardLine)"
          d="M0,100 L40,88 L80,92 L120,70 L160,75 L200,48 L240,52 L280,30 L320,38 L320,140 L0,140 Z"
        />
        <path
          fill="none"
          stroke="var(--purple)"
          strokeWidth="2.5"
          d="M0,100 L40,88 L80,92 L120,70 L160,75 L200,48 L240,52 L280,30 L320,38"
        />
      </svg>
      <div className="yera-chart-legend">
        <span><i className="dot visa" /> Visa</span>
        <span><i className="dot mc" /> Mastercard</span>
      </div>
    </ChartShell>
  );
}

function MobileMoneyFunnel() {
  const rows = [
    { label: 'STK sent', pct: 100 },
    { label: 'Customer approved', pct: 91 },
    { label: 'Settled', pct: 88 },
  ];
  return (
    <ChartShell title="Collection funnel" subtitle="Mobile money · live status">
      <div className="yera-chart-funnel">
        {rows.map((r) => (
          <div key={r.label} className="yera-chart-funnel-row">
            <span className="yera-chart-funnel-label">{r.label}</span>
            <div className="yera-chart-funnel-track">
              <div className="yera-chart-funnel-fill" style={{ width: `${r.pct}%` }} />
            </div>
            <span className="yera-chart-funnel-pct">{r.pct}%</span>
          </div>
        ))}
      </div>
    </ChartShell>
  );
}

function PayLinkChart() {
  const channels = [
    { name: 'WhatsApp', w: 88 },
    { name: 'SMS', w: 62 },
    { name: 'Email', w: 44 },
  ];
  return (
    <ChartShell title="Link conversions" subtitle="Paid vs opened">
      <div className="yera-chart-hbars">
        {channels.map((c) => (
          <div key={c.name} className="yera-chart-hbar-row">
            <span>{c.name}</span>
            <div className="yera-chart-hbar-track">
              <div className="yera-chart-hbar-fill" style={{ width: `${c.w}%` }} />
            </div>
          </div>
        ))}
      </div>
    </ChartShell>
  );
}

function WhatsAppChatVisual() {
  return (
    <ChartShell title="In-chat payment" subtitle="No redirect checkout">
      <div className="yera-chart-chat">
        <div className="yera-chart-chat-bubble them">Hi, I&apos;d like to order the blue set.</div>
        <div className="yera-chart-chat-bubble me">Great, here&apos;s your payment request for KSh 4,500.</div>
        <div className="yera-chart-chat-pay">
          <span className="yera-chart-chat-pay-label">Pay now</span>
          <span className="yera-chart-chat-pay-status">Paid · just now</span>
        </div>
      </div>
    </ChartShell>
  );
}

function ApiChart() {
  return (
    <ChartShell title="API traffic" subtitle="Sandbox · requests per minute">
      <svg className="yera-chart-line" viewBox="0 0 320 140" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="apiLine" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(61,79,212,0.3)" />
            <stop offset="100%" stopColor="rgba(61,79,212,0)" />
          </linearGradient>
        </defs>
        <path
          fill="url(#apiLine)"
          d="M0,110 L30,105 L60,98 L90,102 L120,80 L150,85 L180,55 L210,60 L240,40 L270,48 L300,35 L320,42 L320,140 L0,140 Z"
        />
        <path
          fill="none"
          stroke="var(--brand-blue)"
          strokeWidth="2.5"
          d="M0,110 L30,105 L60,98 L90,102 L120,80 L150,85 L180,55 L210,60 L240,40 L270,48 L300,35 L320,42"
        />
      </svg>
      <div className="yera-chart-webhooks">
        <span>payment.success</span>
        <span>payout.completed</span>
        <span>refund.created</span>
      </div>
    </ChartShell>
  );
}

export function ProductPageVisual({ productKey }: Props) {
  switch (productKey) {
    case 'virtual-cards':
      return <VirtualCardsChart />;
    case 'qr-payments':
      return <QrFlowChart />;
    case 'card-payments':
      return <CardVolumeChart />;
    case 'mobile-money':
      return <MobileMoneyFunnel />;
    case 'pay-by-link':
      return <PayLinkChart />;
    case 'pay-by-whatsapp':
      return <WhatsAppChatVisual />;
    case 'api-integrations':
      return <ApiChart />;
    default:
      return <ApiChart />;
  }
}
