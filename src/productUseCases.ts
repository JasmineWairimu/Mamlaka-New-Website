import type { ProductKey } from './productTypes';

export type ProductUseCaseDetail = {
  title: string;
  summary: string;
  bullets: string[];
};

export const productUseCasesByKey: Record<ProductKey, ProductUseCaseDetail[]> = {
  'virtual-cards': [
    {
      title: 'Team expenses',
      summary:
        'Give every department or trip its own card with limits, so petty cash and shared cards stop leaking spend.',
      bullets: ['Per-user or per-project limits', 'Instant freeze when someone leaves', 'Export-ready transaction history'],
    },
    {
      title: 'Customer payouts',
      summary: 'Send refunds, rewards, or gig payouts to cards customers can spend immediately, without bank delays.',
      bullets: ['Issue single-use or reloadable cards', 'Track payout status in one dashboard', 'Reduce support tickets on “where is my money?”'],
    },
    {
      title: 'Online advertising',
      summary: 'Isolate ad spend on dedicated cards tied to Meta, Google, or agency accounts with hard monthly caps.',
      bullets: ['Separate cards per campaign or channel', 'Stop runaway billing before it hits your main account', 'Match ad invoices to card lines automatically'],
    },
    {
      title: 'Subscription management',
      summary: 'Put SaaS and media subscriptions on virtual cards you can rotate, cap, or cancel without touching core banking.',
      bullets: ['One card per vendor for clean audit trails', 'Alerts when a subscription retries payment', 'Turn off a vendor in one click'],
    },
    {
      title: 'Vendor payments',
      summary: 'Pay suppliers and contractors through controlled virtual cards instead of sharing long-lived company credentials.',
      bullets: ['MCC and merchant locks where you need them', 'Approval-friendly spend policies', 'Reconcile vendor payments with your ERP'],
    },
  ],
  'qr-payments': [
    {
      title: 'In-store retail',
      summary: 'Display a QR at checkout so customers pay with mobile money or card without a traditional POS lease.',
      bullets: ['Works on a tablet, sticker, or receipt', 'Same QR for every payment method you enable', 'End-of-day totals without manual tallies'],
    },
    {
      title: 'Market stalls',
      summary: 'Vendors without fixed locations can print one code and accept digital payments all day.',
      bullets: ['Low setup, no terminal rental', 'Customer chooses wallet at scan time', 'Seller sees paid/unpaid on phone'],
    },
    {
      title: 'Restaurants and cafes',
      summary: 'Table tents and counter QR codes speed up turnover during rush hours.',
      bullets: ['Optional tip-friendly checkout copy', 'Split bills via separate QR sessions', 'Kitchen and floor stay in sync with live status'],
    },
    {
      title: 'Events and pop-ups',
      summary: 'Temporary venues get reliable checkout for high-volume, short-window sales.',
      bullets: ['Spin up codes per stall or day', 'Handle peak traffic without extra hardware', 'Reconcile per vendor after the event'],
    },
    {
      title: 'Social sellers',
      summary: 'Creators and Instagram shops drop a QR in stories or DMs and close sales on the spot.',
      bullets: ['Share QR image anywhere you post', 'No custom app for buyers', 'Payment proof you can screenshot and archive'],
    },
  ],
  'card-payments': [
    {
      title: 'E-commerce stores',
      summary: 'Accept Visa and Mastercard online with a checkout experience customers already trust.',
      bullets: ['Tokenize cards for returning shoppers', '3DS when you need stronger authentication', 'Settlements you can map to orders'],
    },
    {
      title: 'In-app payments',
      summary: 'Embed card capture inside your mobile or web app without sending users to a clunky redirect.',
      bullets: ['PCI scope reduced with hosted fields', 'Webhooks for auth, capture, and refund', 'Sandbox that mirrors production'],
    },
    {
      title: 'Call centres',
      summary: 'Agents can take card details securely over the phone with clear approval and receipt flows.',
      bullets: ['MOTO-friendly flows where permitted', 'Agent notes tied to transaction IDs', 'Fraud rules you control centrally'],
    },
    {
      title: 'Service businesses',
      summary: 'Deposits, milestones, and final invoices on card with predictable settlement timing.',
      bullets: ['Partial capture for staged projects', 'Email receipts customers expect', 'Refunds without finance desk bottlenecks'],
    },
    {
      title: 'Subscription billing',
      summary: 'Recurring card billing with retry logic and visibility when a renewal fails.',
      bullets: ['Store payment methods with consent', 'Dunning-friendly retry windows', 'Churn analytics from decline codes'],
    },
  ],
  'mobile-money': [
    {
      title: 'Retail and wholesale',
      summary: 'Collect from M-Pesa and other wallets at the counter with STK push and instant confirmation.',
      bullets: ['STK prompt on the customer handset', 'Paybill and till options where you need them', 'Live success/fail on your screen'],
    },
    {
      title: 'Bill payments',
      summary: 'Let customers pay utilities, rent, or memberships from your app or USSD bridge with wallet rails.',
      bullets: ['Reference fields that match your ledger', 'Automatic matching to customer accounts', 'Fewer manual reconciliation entries'],
    },
    {
      title: 'School fees',
      summary: 'Parents pay term fees via STK with student ID captured in the reference.',
      bullets: ['Bulk reminders with consistent pay instructions', 'Real-time posted status for bursars', 'Reports by class or campus'],
    },
    {
      title: 'Micro-businesses',
      summary: 'SMEs accept mobile money without a full merchant banking relationship upfront.',
      bullets: ['Simple onboarding path', 'Daily summaries in plain language', 'Escalation to cards or links when you grow'],
    },
    {
      title: 'Sacco collections',
      summary: 'Member contributions and loan repayments with traceable mobile money references.',
      bullets: ['Member ID in every transaction', 'Exception lists for failed STK', 'Audit trails regulators expect'],
    },
  ],
  'pay-by-link': [
    {
      title: 'Invoices',
      summary: 'Email or SMS a branded link that opens checkout on any device, no portal login required.',
      bullets: ['Amount and due date on the link', 'Partial payments if you allow them', 'Paid status synced to your CRM'],
    },
    {
      title: 'Social selling',
      summary: 'Drop a payment link in WhatsApp, Instagram, or Facebook and collect before you ship.',
      bullets: ['Short URLs that work on mobile data', 'Your logo and colours on checkout', 'Share again without regenerating SKU data'],
    },
    {
      title: 'Freelancers',
      summary: 'Send professional payment requests for projects, retainers, or expenses without building a storefront.',
      bullets: ['One-off and reusable links', 'Card and wallet on the same page', 'PDF-friendly receipt emails'],
    },
    {
      title: 'Service businesses',
      summary: 'Quotes convert to paid jobs when the customer taps your link and completes checkout.',
      bullets: ['Attach line items or a single total', 'Expiry dates on sensitive quotes', 'Team inbox sees who paid when'],
    },
    {
      title: 'Pre-orders',
      summary: 'Secure commitment before stock arrives with clear refund rules on the checkout page.',
      bullets: ['Capture demand without card terminals in store', 'Waitlist tied to payment status', 'Bulk notify when you ship'],
    },
  ],
  'pay-by-whatsapp': [
    {
      title: 'Social commerce',
      summary: 'Close sales inside the chat where the customer already decided to buy.',
      bullets: ['Payment request message in thread', 'No redirect to an unknown website', 'Receipt stays in the conversation'],
    },
    {
      title: 'Customer service',
      summary: 'Support agents resolve billing issues and take payment without switching tools.',
      bullets: ['Send a pay request while on chat', 'See paid/unpaid in the same window', 'Reduce “I already paid” disputes'],
    },
    {
      title: 'Personal sellers',
      summary: 'Individual merchants look professional with structured pay requests instead of manual M-Pesa messages.',
      bullets: ['Fixed amount requests cut errors', 'Works alongside your personal number', 'History you can search later'],
    },
    {
      title: 'Small businesses',
      summary: 'Shops with high WhatsApp order volume streamline payment after the catalog chat.',
      bullets: ['Template messages for common SKUs', 'Optional catalog link plus pay button', 'Daily paid-order summary'],
    },
    {
      title: 'Order confirmations',
      summary: 'Automate “please pay to confirm” steps in your fulfilment flow.',
      bullets: ['Trigger pay request when order is packed', 'Auto-cancel unpaid holds after a window', 'Webhook when chat payment succeeds'],
    },
  ],
  'api-integrations': [
    {
      title: 'Aggregators',
      summary: 'Route collections and payouts for many sub-merchants through one hub integration.',
      bullets: ['Split rules and fee logic in API', 'Per-merchant reporting IDs', 'Sandbox merchants for UAT'],
    },
    {
      title: 'Platforms and marketplaces',
      summary: 'Embed payments into onboarding so sellers get paid without leaving your product.',
      bullets: ['Connect-style onboarding hooks', 'Escrow or instant split settlements', 'Dispute and refund APIs'],
    },
    {
      title: 'Fintechs',
      summary: 'Launch wallets, cards, or lending products on regulated rails with webhook-driven cores.',
      bullets: ['Idempotent POSTs for reliability', 'Event catalog for every money movement', 'Environment parity for CI/CD'],
    },
    {
      title: 'SaaS companies',
      summary: 'Bill globally and locally from the same subscription engine with one integration team.',
      bullets: ['Usage plus subscription charge models', 'Customer portal payment method updates', 'Revenue recognition friendly exports'],
    },
    {
      title: 'Loyalty programs',
      summary: 'Pay out points as cash or trigger partner settlements programmatically.',
      bullets: ['Batch payout jobs with status polling', 'Reverse failed payouts safely', 'Member-level audit in API responses'],
    },
  ],
};
