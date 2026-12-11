import type { ProductKey } from '../productTypes';
import { ProductDemoPhone } from './ProductDemoPhone';

type Props = {
  productKey: ProductKey;
  productName: string;
  poster: string;
  /** Fits inside browser mockup on dark hero */
  embedded?: boolean;
};

type BentoConfig = {
  status: { label: string; sync: string; health: number };
  gauge: { label: string; value: number; max: number; hint: string };
  ring: { label: string; value: number; suffix?: string; hint: string };
  feed: { title: string; rows: { name: string; value: string; status: 'ok' | 'warn' | 'pending' }[] };
  toast: { title: string; time: string };
  partner: { name: string; title: string; initials: string; actionA: string; actionB: string };
  feature: { kicker: string; title: string; body: string };
};

const bentoByProduct: Record<ProductKey, BentoConfig> = {
  'mobile-money': {
    status: { label: 'Wallet rails', sync: 'Synced · live', health: 98 },
    gauge: { label: 'Collection success', value: 94, max: 100, hint: 'STK + paybill · 24h' },
    ring: { label: 'STK approval', value: 91, suffix: '%', hint: '3 routes optimized today' },
    feed: {
      title: 'Settlement feed',
      rows: [
        { name: 'M-Pesa STK', value: 'KSh 48,200', status: 'ok' },
        { name: 'Airtel Money', value: 'KSh 12.4k', status: 'ok' },
        { name: 'Paybill ref', value: 'Pending PIN', status: 'pending' },
      ],
    },
    toast: { title: 'Mamlaka · Payment received', time: 'now' },
    partner: { name: 'Safaricom M-Pesa', title: 'Direct aggregator rail', initials: 'MP', actionA: 'View limits', actionB: 'Test STK' },
    feature: { kicker: 'Collections', title: 'Instant confirmation', body: 'Webhook fires when the wallet settles.' },
  },
  'virtual-cards': {
    status: { label: 'Card program', sync: 'Visa · issuing', health: 96 },
    gauge: { label: 'Spend control score', value: 88, max: 100, hint: 'Limits & MCC rules' },
    ring: { label: 'Active cards', value: 124, suffix: '', hint: '12 issued this week' },
    feed: {
      title: 'Spend breakdown',
      rows: [
        { name: 'Ads & media', value: 'USD 18.2k', status: 'ok' },
        { name: 'Travel', value: 'USD 9.4k', status: 'ok' },
        { name: 'SaaS subs', value: 'At limit', status: 'warn' },
      ],
    },
    toast: { title: 'Mamlaka · Card •••• 4821 live', time: '2m ago' },
    partner: { name: 'Visa Issuing', title: 'Program manager', initials: 'VI', actionA: 'Set limits', actionB: 'Issue card' },
    feature: { kicker: 'Control', title: 'One API to issue', body: 'Freeze, cap, and reconcile from the hub.' },
  },
  'qr-payments': {
    status: { label: 'QR terminal', sync: 'Online · NFC', health: 99 },
    gauge: { label: 'Scan-to-pay speed', value: 96, max: 100, hint: 'Median 3.1 seconds' },
    ring: { label: 'QR success', value: 97, suffix: '%', hint: '4 checkout paths' },
    feed: {
      title: 'Method mix',
      rows: [
        { name: 'Mobile money', value: '62%', status: 'ok' },
        { name: 'Card on file', value: '28%', status: 'ok' },
        { name: 'Bank transfer', value: '10%', status: 'ok' },
      ],
    },
    toast: { title: 'Mamlaka · QR paid KSh 2,850', time: '8s checkout' },
    partner: { name: 'Unified checkout', title: 'One QR, every rail', initials: 'QR', actionA: 'Preview QR', actionB: 'Share link' },
    feature: { kicker: 'Checkout', title: 'Pick method after scan', body: 'Wallet, card, or bank in one flow.' },
  },
  'card-payments': {
    status: { label: 'Card acquirer', sync: '3DS · live', health: 97 },
    gauge: { label: 'Authorization rate', value: 92, max: 100, hint: 'Visa & Mastercard · today' },
    ring: { label: '3DS pass rate', value: 89, suffix: '%', hint: 'Frictionless uplift' },
    feed: {
      title: 'Latest auths',
      rows: [
        { name: 'Visa · ecommerce', value: 'USD 420', status: 'ok' },
        { name: 'Mastercard · POS', value: 'USD 1,240', status: 'ok' },
        { name: 'Retry queue', value: 'USD 89', status: 'pending' },
      ],
    },
    toast: { title: 'Mamlaka · Auth approved', time: '1m ago' },
    partner: { name: 'Visa / Mastercard', title: 'Global card rails', initials: 'VC', actionA: 'Tokenize', actionB: 'Capture' },
    feature: { kicker: 'Acceptance', title: 'Global card rails', body: 'Capture, refund, and reconcile in one place.' },
  },
  'pay-by-link': {
    status: { label: 'Payment links', sync: 'SMS · email · WA', health: 95 },
    gauge: { label: 'Link conversion', value: 78, max: 100, hint: 'Opened → paid · 7 days' },
    ring: { label: 'Time to pay', value: 4, suffix: 'm', hint: 'Median across channels' },
    feed: {
      title: 'Channel performance',
      rows: [
        { name: 'WhatsApp', value: '41% paid', status: 'ok' },
        { name: 'SMS', value: '33% paid', status: 'ok' },
        { name: 'Email', value: '22% paid', status: 'ok' },
      ],
    },
    toast: { title: 'Mamlaka · Invoice #884 paid', time: 'via SMS' },
    partner: { name: 'Branded checkout', title: 'No app required', initials: 'PL', actionA: 'Create link', actionB: 'Resend SMS' },
    feature: { kicker: 'Invoices', title: 'Pay on any device', body: 'Share once, collect across channels.' },
  },
  'pay-by-whatsapp': {
    status: { label: 'WhatsApp Pay', sync: 'Business API', health: 94 },
    gauge: { label: 'In-chat completion', value: 85, max: 100, hint: 'Request → paid in thread' },
    ring: { label: 'Same-day payout', value: 94, suffix: '%', hint: 'Settled to float' },
    feed: {
      title: 'Conversation feed',
      rows: [
        { name: 'Order #221', value: 'Paid', status: 'ok' },
        { name: 'Deposit request', value: 'Awaiting', status: 'pending' },
        { name: 'Refund #18', value: 'KSh 800', status: 'ok' },
      ],
    },
    toast: { title: 'Mamlaka · Paid in WhatsApp', time: 'no redirect' },
    partner: { name: 'WhatsApp Business', title: 'In-thread checkout', initials: 'WA', actionA: 'Send request', actionB: 'View thread' },
    feature: { kicker: 'Messaging', title: 'Stay in the chat', body: 'Request, receipt, and support together.' },
  },
  'api-integrations': {
    status: { label: 'API gateway', sync: 'Production · live', health: 99 },
    gauge: { label: 'API success rate', value: 99, max: 100, hint: 'Last hour · all regions' },
    ring: { label: 'Uptime', value: 99.9, suffix: '%', hint: 'Sandbox parity enabled' },
    feed: {
      title: 'Webhook delivery',
      rows: [
        { name: 'payment.success', value: '200 OK', status: 'ok' },
        { name: 'payout.completed', value: '200 OK', status: 'ok' },
        { name: 'refund.created', value: 'Retry 1/3', status: 'warn' },
      ],
    },
    toast: { title: 'Mamlaka · payment.success', time: '142 ms' },
    partner: { name: 'Developer success', title: 'Dedicated integration', initials: 'DS', actionA: 'Open docs', actionB: 'Sandbox key' },
    feature: { kicker: 'Developers', title: 'REST + webhooks', body: 'SDKs, idempotency, and sandbox parity.' },
  },
};

function StatusWidget({ label, sync, health }: BentoConfig['status']) {
  return (
    <div className="yera-bento-widget yera-bento-status">
      <div className="yera-bento-status-row">
        <span className="yera-bento-status-label">{label}</span>
        <span className="yera-bento-status-sync">{sync}</span>
      </div>
      <div className="yera-bento-status-meter" aria-hidden="true">
        <div className="yera-bento-status-meter-fill" style={{ width: `${health}%` }} />
      </div>
      <span className="yera-bento-status-pct">{health}%</span>
    </div>
  );
}

function GaugeWidget({ label, value, max, hint }: BentoConfig['gauge']) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div className="yera-bento-widget yera-bento-gauge">
      <p className="yera-bento-widget-label">{label}</p>
      <div className="yera-bento-gauge-row">
        <div className="yera-bento-gauge-track" aria-hidden="true">
          <div className="yera-bento-gauge-fill" style={{ width: `${pct}%` }} />
        </div>
        <strong className="yera-bento-gauge-score">
          {value}
          <span>/{max}</span>
        </strong>
      </div>
      <p className="yera-bento-widget-hint">{hint}</p>
    </div>
  );
}

function RingWidget({ label, value, suffix = '%', hint }: BentoConfig['ring']) {
  let strokePct: number;
  if (suffix === '%') {
    strokePct = Math.min(100, value);
  } else if (suffix === 'm') {
    strokePct = 72;
  } else {
    strokePct = Math.min(100, (value / 150) * 100);
  }
  const r = 36;
  const c = 2 * Math.PI * r;
  const dash = (strokePct / 100) * c;
  return (
    <div className="yera-bento-widget yera-bento-ring">
      <p className="yera-bento-widget-label">{label}</p>
      <div className="yera-bento-ring-visual">
        <svg viewBox="0 0 88 88" aria-hidden="true">
          <defs>
            <linearGradient id="yera-bento-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3d4fd4" />
              <stop offset="55%" stopColor="#7b2d9e" />
              <stop offset="100%" stopColor="#5b2c83" />
            </linearGradient>
          </defs>
          <circle cx="44" cy="44" r={r} className="yera-bento-ring-bg" />
          <circle
            cx="44"
            cy="44"
            r={r}
            className="yera-bento-ring-progress"
            strokeDasharray={`${dash} ${c}`}
            transform="rotate(-90 44 44)"
          />
        </svg>
        <span className="yera-bento-ring-value">
          {value}
          {suffix}
        </span>
      </div>
      <p className="yera-bento-widget-hint yera-bento-ring-hint">{hint}</p>
    </div>
  );
}

function FeedWidget({ title, rows }: BentoConfig['feed']) {
  return (
    <div className="yera-bento-widget yera-bento-feed">
      <p className="yera-bento-widget-label">{title}</p>
      <ul className="yera-bento-feed-list">
        {rows.map((row) => (
          <li key={row.name}>
            <span className={`yera-bento-feed-dot yera-bento-feed-dot--${row.status}`} aria-hidden="true" />
            <span className="yera-bento-feed-name">{row.name}</span>
            <span className="yera-bento-feed-value">{row.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PartnerWidget({ name, title, initials, actionA, actionB }: BentoConfig['partner']) {
  return (
    <div className="yera-bento-widget yera-bento-partner">
      <div className="yera-bento-partner-head">
        <span className="yera-bento-partner-avatar" aria-hidden="true">
          {initials}
        </span>
        <div>
          <p className="yera-bento-partner-name">{name}</p>
          <p className="yera-bento-partner-title">{title}</p>
        </div>
      </div>
      <div className="yera-bento-partner-actions">
        <span className="yera-bento-partner-btn">{actionA}</span>
        <span className="yera-bento-partner-btn yera-bento-partner-btn--primary">{actionB}</span>
      </div>
    </div>
  );
}

function FeatureWidget({ kicker, title, body }: BentoConfig['feature']) {
  return (
    <div className="yera-bento-widget yera-bento-feature">
      <p className="yera-bento-feature-kicker">{kicker}</p>
      <p className="yera-bento-feature-title">{title}</p>
      <p className="yera-bento-feature-body">{body}</p>
    </div>
  );
}

function ToastWidget({ title, time }: BentoConfig['toast']) {
  return (
    <div className="yera-bento-toast" role="status">
      <span className="yera-bento-toast-mark" aria-hidden="true" />
      <div>
        <p className="yera-bento-toast-title">{title}</p>
        <p className="yera-bento-toast-time">{time}</p>
      </div>
    </div>
  );
}

export function ProductHeroBento({ productKey, productName, poster, embedded = false }: Props) {
  const config = bentoByProduct[productKey];

  return (
    <div
      className={`yera-product-bento-stage${embedded ? ' yera-product-bento-stage--embedded' : ''}`}
      aria-label={`${productName} live preview`}
    >
      <div className="yera-product-bento-canvas">
        <div className="yera-product-bento-col yera-product-bento-col--left">
          <StatusWidget {...config.status} />
          <GaugeWidget {...config.gauge} />
          <RingWidget {...config.ring} />
          <FeedWidget {...config.feed} />
        </div>

        <div className="yera-product-bento-center">
          <ProductDemoPhone productKey={productKey} poster={poster} bezelVariant="light" />
          <ToastWidget {...config.toast} />
        </div>

        <div className="yera-product-bento-col yera-product-bento-col--right">
          <PartnerWidget {...config.partner} />
          <FeatureWidget {...config.feature} />
        </div>
      </div>
    </div>
  );
}
